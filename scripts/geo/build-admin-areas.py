#!/usr/bin/env python3
"""
產生行政區的地理範圍（契約 v3.33，決定 70）→ lib/mock/geo-areas-admin.ts

為什麼用腳本產生、不手寫：邊界有幾百個點，手改一定錯；資料來源更新時重跑就好。
為什麼把相鄰的行政區先合併成一塊：引擎把「離邊界很近」當不確定，
如果福岡縣、佐賀縣各一塊，縣界附近的站都會變不確定，但其實兩邊都能用。

來源（先下載到同一個資料夾再跑；檔案太大不進 git）：
  日本：SmartNews Media Research Institute japan-topography（國土交通省 國土數值情報「行政區域」2021 加工、簡化 1%）
    https://github.com/smartnews-smri/japan-topography  data/municipality/geojson/s0010/
      N03-21_210101.json、N03-21_210101_designated_city.json、prefectures.json
    授權：商用可、免費；要標「國土交通省 國土數值情報（行政區域）」
  德國、匈牙利、捷克：Natural Earth 10m admin-1（公有領域）
    https://github.com/nvkelso/natural-earth-vector  geojson/ne_10m_admin_1_states_provinces.geojson

用法：python3 scripts/geo/build-admin-areas.py <下載資料夾>   （需要 shapely）
"""
import json, sys, os
from shapely.geometry import shape, Polygon, MultiPolygon
from shapely.ops import unary_union

src = sys.argv[1]
load = lambda f: json.load(open(os.path.join(src, f)))["features"]
muni = load("N03-21_210101.json")
city = load("N03-21_210101_designated_city.json")
pref = load("prefectures.json")
ne = load("ne_10m_admin_1_states_provinces.geojson")

def g(feats):
    return unary_union([shape(f["geometry"]).buffer(0) for f in feats])

def prefecture(name):
    return g([f for f in pref if f["properties"]["N03_001"] == name])

def municipality(pref_name, name):
    hit = [f for f in city if f["properties"]["N03_001"] == pref_name and name in (f["properties"]["N03_003"], f["properties"]["N03_004"])]
    hit = hit or [f for f in muni if f["properties"]["N03_001"] == pref_name and name in (f["properties"]["N03_003"], f["properties"]["N03_004"])]
    assert hit, name
    return g(hit)

tokyo23 = g([f for f in muni if f["properties"]["N03_001"] == "東京都" and (f["properties"]["N03_004"] or "").endswith("区")])
bayern = g([f for f in ne if f["properties"].get("name") == "Bayern" and f["properties"].get("adm0_a3") == "DEU"])
# 布達佩斯、布拉格：首都本身就是一個一級行政區（Natural Earth admin-1 有），條款寫「布達佩斯行政區界內」「布拉格市內」
budapest = g([f for f in ne if f["properties"].get("name") == "Budapest" and f["properties"].get("adm0_a3") == "HUN"])
prague = g([f for f in ne if f["properties"].get("name") == "Prague" and f["properties"].get("adm0_a3") == "CZE"])

MLIT = {"url": "https://nlftp.mlit.go.jp/ksj/", "license": "國土交通省 國土數值情報（行政區域），經 SmartNews Media Research Institute japan-topography 簡化；商用可，須標出處"}
NE = {"url": "https://www.naturalearthdata.com/", "license": "Natural Earth（公有領域）"}

# id、名稱、幾何、簡化容許誤差（度）、邊界緩衝（公尺）、最小保留面積（平方度，小離島丟掉＝當範圍外，保守）
AREAS = [
    ("geo_jp_tokyo_23ku", "東京 23 區", tokyo23, 0.001, 300, 0.0005, MLIT),
    ("geo_jp_osaka_nara_kyoto", "大阪府、奈良縣、京都府", unary_union([prefecture(n) for n in ("大阪府", "奈良県", "京都府")]), 0.004, 1000, 0.005, MLIT),
    ("geo_jp_sapporo", "札幌市", municipality("北海道", "札幌市"), 0.002, 500, 0.0005, MLIT),
    ("geo_jp_hakodate_6", "函館市、北斗市、七飯町、鹿部町、森町、木古內町", unary_union([municipality("北海道", n) for n in ("函館市", "北斗市", "七飯町", "鹿部町", "森町", "木古内町")]), 0.002, 500, 0.0005, MLIT),
    ("geo_jp_fukuoka_city", "福岡市", municipality("福岡県", "福岡市"), 0.001, 500, 0.0003, MLIT),
    ("geo_jp_dazaifu", "太宰府市", municipality("福岡県", "太宰府市"), 0.001, 500, 0.0003, MLIT),
    ("geo_jp_kyushu_north_shimonoseki_nagato", "福岡、佐賀、長崎、大分、熊本 5 縣＋下關市、長門市",
     unary_union([prefecture(n) for n in ("福岡県", "佐賀県", "長崎県", "大分県", "熊本県")] + [municipality("山口県", "下関市"), municipality("山口県", "長門市")]), 0.004, 1000, 0.005, MLIT),
    ("geo_jp_kyushu_north_shimonoseki", "福岡、佐賀、長崎、大分、熊本 5 縣＋下關市",
     unary_union([prefecture(n) for n in ("福岡県", "佐賀県", "長崎県", "大分県", "熊本県")] + [municipality("山口県", "下関市")]), 0.004, 1000, 0.005, MLIT),
    ("geo_jp_kyushu_south_3", "熊本、宮崎、鹿兒島 3 縣", unary_union([prefecture(n) for n in ("熊本県", "宮崎県", "鹿児島県")]), 0.004, 1000, 0.005, MLIT),
    ("geo_jp_kumamoto_pref", "熊本縣", prefecture("熊本県"), 0.004, 1000, 0.005, MLIT),
    # 官方只給區域示意圖的（契約 v3.33 的 ②）：用圖上地名對到的市町村當邊界。寫法保守：圖上有、但在這些市町村外的路段當範圍外
    ("geo_jp_hakone_town", "箱根町（箱根周遊券的巴士指定區域）", municipality("神奈川県", "箱根町"), 0.001, 300, 0.0003, MLIT),
    ("geo_jp_kawaguchiko_narusawa", "富士河口湖町、鳴澤村（河口湖、西湖、精進湖、本栖湖一帶）", unary_union([municipality("山梨県", n) for n in ("富士河口湖町", "鳴沢村")]), 0.002, 500, 0.0003, MLIT),
    ("geo_jp_fuji_five_lakes", "富士五湖地區（富士吉田市、富士河口湖町、鳴澤村、山中湖村、忍野村）", unary_union([municipality("山梨県", n) for n in ("富士吉田市", "富士河口湖町", "鳴沢村", "山中湖村", "忍野村")]), 0.002, 500, 0.0003, MLIT),
    # 西鐵 FUKUOKA 1DAY PASS 的巴士：條款寫「福岡、久留米、佐賀、筑豐地區」，沒有北九州。
    # 做法：福岡縣扣掉北九州都市圈與京築（西鐵巴士北九州的營業範圍），再加佐賀縣。扣多了只會變成自付（保守）
    ("geo_jp_nishitetsu_bus_1day", "福岡、久留米、佐賀、筑豐地區（福岡縣扣掉北九州與京築，加佐賀縣）",
     unary_union([prefecture("福岡県").difference(unary_union([municipality("福岡県", n) for n in (
         "北九州市", "中間市", "芦屋町", "水巻町", "岡垣町", "遠賀町", "行橋市", "豊前市", "苅田町", "みやこ町", "吉富町", "上毛町", "築上町")]).buffer(0.002)),
         prefecture("佐賀県")]), 0.003, 1000, 0.003, MLIT),
    ("geo_de_bayern", "巴伐利亞（Bayern）", bayern, 0.004, 1000, 0.005, NE),
    # 城市範圍小、市界附近常有站（布達佩斯的 HÉV 終點站、布拉格的機場），簡化誤差與緩衝都比邦小
    ("geo_hu_budapest", "布達佩斯（行政區界內）", budapest, 0.001, 500, 0.0003, NE),
    ("geo_cz_prague", "布拉格（市界內）", prague, 0.001, 500, 0.0003, NE),
]

# 邊界是「照官方示意圖對到市町村」的：basis 記成 traced，讓人知道不是條款文字寫的行政區
TRACED = {"geo_jp_hakone_town", "geo_jp_kawaguchiko_narusawa", "geo_jp_fuji_five_lakes"}

# 日本全部的陸地：用來分辨「海岸線」跟「跟別的行政區的交界」
japan_land = unary_union([shape(f["geometry"]).buffer(0) for f in pref])

def parts_of(geom):
    return list(geom.geoms) if isinstance(geom, MultiPolygon) else [geom]

out = []
for id_, name, geom, tol, buf, min_area, source in AREAS:
    # 先外擴再內縮：把相鄰行政區簡化後留下的細縫補起來，不然縫的兩邊都會被當成邊界
    geom = geom.buffer(0.003).buffer(-0.003)
    # 小離島先丟掉（當範圍外，保守），免得下一步外擴後變大留下來
    geom = unary_union([p for p in parts_of(geom) if p.area >= min_area])
    if source is MLIT:
        # 海岸線往海上推約 3 公里：港邊的車站（函館站、下關站）離海岸很近，但海上沒有「別的行政區」，不該算邊界附近。
        # 跟其他行政區的陸地交界不動（外擴的部分扣掉別人的陸地）
        others = japan_land.difference(geom.buffer(0.002))
        geom = geom.union(geom.buffer(0.03).difference(others)).buffer(0)
    geom = geom.simplify(tol, preserve_topology=True)
    rings = [[[round(x, 4), round(y, 4)] for x, y in p.exterior.coords[:-1]] for p in parts_of(geom) if p.area >= min_area]
    assert rings, id_
    out.append({"id": id_, "name": name, "basis": "traced" if id_ in TRACED else "admin", "polygons": rings, "edgeBufferM": buf, "source": source})
    print(id_, len(rings), "塊", sum(len(r) for r in rings), "點", file=sys.stderr)

body = ",\n".join("  " + json.dumps(a, ensure_ascii=False, separators=(",", ":")) for a in out)
ts = f'''import type {{ GeoArea }} from "../types/schema";

/**
 * 行政區的地理範圍（契約 v3.33，決定 70）。由 scripts/geo/build-admin-areas.py 產生，不要手改：要更新就重跑。
 * 相鄰的行政區已經合併成一塊（縣界附近不該算不確定）；小離島丟掉了（當範圍外，保守）。
 * 出處：日本＝國土交通省 國土數值情報（行政區域），德國＝Natural Earth。畫面頁尾要標出處
 */
export const ADMIN_GEO_AREAS: GeoArea[] = [
{body},
];
'''
open(os.path.join(os.path.dirname(__file__), "../../lib/mock/geo-areas-admin.ts"), "w").write(ts)
