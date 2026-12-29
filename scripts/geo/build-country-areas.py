#!/usr/bin/env python3
"""
產生國家的地理範圍（契約 v3.36，決定 100）→ lib/mock/geo-areas-country.ts

為什麼要有國界：單國鐵路票（Interrail 奧地利、Swiss Travel Pass）是「這個國家的全路網都能搭」，出了國界就不行。
但同一家業者會開到隔壁國家（ÖBB 維也納→慕尼黑、SNCF 巴黎→布魯塞爾），沒有國界會把跨國那段也算成免費，太樂觀。

來源（先下載，檔案太大不進 git）：Natural Earth 10m admin-0（公有領域）
  https://github.com/nvkelso/natural-earth-vector  geojson/ne_10m_admin_0_countries.geojson

用法：python3 scripts/geo/build-country-areas.py <geojson 路徑>   （需要 shapely）
"""
import json, os, sys
from shapely.geometry import shape, box, MultiPolygon
from shapely.ops import unary_union

# 只看歐洲這一塊：拿掉法國海外省、西班牙加那利群島（通票的火車本來就不到）
EUROPE = box(-12, 35, 32, 62)
feats = [(f["properties"]["ADM0_A3"], shape(f["geometry"]).buffer(0).intersection(EUROPE)) for f in json.load(open(sys.argv[1]))["features"]]
land = unary_union([g for _, g in feats])

AREAS = [
    ("geo_at", "奧地利", ["AUT"]), ("geo_de", "德國", ["DEU"]), ("geo_fr", "法國", ["FRA"]), ("geo_it", "義大利", ["ITA"]),
    ("geo_es", "西班牙", ["ESP"]), ("geo_ch", "瑞士", ["CHE"]), ("geo_hu", "匈牙利", ["HUN"]), ("geo_cz", "捷克", ["CZE"]),
    # 荷比盧是一張票，先合成一塊，三國之間的邊界才不會被當成「邊界附近」
    ("geo_benelux", "荷蘭、比利時、盧森堡", ["NLD", "BEL", "LUX"]),
]
TOLERANCE = 0.005   # 度，約 500 公尺
# 邊界附近幾公尺內當範圍外。要比簡化誤差大，又不能大到把巴塞爾（離國界約 2.5 公里）擋掉
BUFFER_M = 800
MIN_AREA = 0.02     # 平方度。小離島丟掉（當範圍外，保守）；西西里、薩丁尼亞、科西嘉、馬約卡都留著

parts = lambda g: list(g.geoms) if isinstance(g, MultiPolygon) else [g]
out = []
for id_, name, codes in AREAS:
    geom = unary_union([g for c, g in feats if c in codes]).buffer(0.003).buffer(-0.003)
    geom = unary_union([p for p in parts(geom) if p.area >= MIN_AREA])
    # 海岸線往海上推約 6 到 9 公里（威尼斯本島離陸地 4 公里）：熱那亞、威尼斯車站就在海邊，但海上沒有別的國家，不該算邊界附近。陸地國界不動
    others = land.difference(geom.buffer(0.002))
    geom = geom.union(geom.buffer(0.08).difference(others)).buffer(0).simplify(TOLERANCE, preserve_topology=True)
    rings = [[[round(x, 3), round(y, 3)] for x, y in p.exterior.coords[:-1]] for p in parts(geom) if p.area >= MIN_AREA]
    assert rings, id_
    out.append({"id": id_, "name": name, "basis": "admin", "polygons": rings, "edgeBufferM": BUFFER_M,
                "source": {"url": "https://www.naturalearthdata.com/", "license": "Natural Earth（公有領域）"}})
    print(id_, len(rings), "塊", sum(map(len, rings)), "點", file=sys.stderr)

body = ",\n".join("  " + json.dumps(a, ensure_ascii=False, separators=(",", ":")) for a in out)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../lib/mock/geo-areas-country.ts"), "w").write(f'''import type {{ GeoArea }} from "../types/schema";

/**
 * 國家的地理範圍（契約 v3.36，決定 100）。由 scripts/geo/build-country-areas.py 產生，不要手改：要更新就重跑。
 * 給「一國全路網」的鐵路票用：出了國界就不涵蓋。出處：Natural Earth（公有領域）
 */
export const COUNTRY_GEO_AREAS: GeoArea[] = [
{body},
];
''')
