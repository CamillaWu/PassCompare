"""
JR 區域票的地理範圍（PRD 決定 72，2026-12-16 Camilla 選甲）

為什麼這樣做：JR 區域票的官方圖是一大片路網、沒寫路線名，AI 讀兩次只有約六成一致。
這些圖其實都是「從某站一路搭到某幾個端點站為止」，所以照官方圖寫下「端點外的下一站切斷」，
用國土交通省鐵道資料（N02）的車站與路線算出範圍內的所有車站，再把車站周圍畫成一塊地。

做法：
1. 每條路線把軌道線段接起來，車站投影到線上排出順序，相鄰的站連成一條邊；同一個「駅グループ」（N02_005g）的站互相連（轉乘）
2. 從起點站往外走，碰到 cut（官方圖的端點和端點外的下一站）就不過去；exclude_lines 整條不走
3. 範圍內每站畫半徑 STATION_R 的圓聯集，再挖掉範圍外同業者車站周圍 HOLE_R 的圓
   （大阪這種站很密的地方，範圍外的站離範圍內的站可能不到 1 公里，不挖掉就會被算成涵蓋，太樂觀）
4. 檢查：範圍內每站都要判成 inside、範圍外同業者的站都不能是 inside，不然直接報錯

用法：python3 scripts/geo/jr-pass-areas.py <N02 解壓後 UTF-8 資料夾>
輸出：lib/mock/geo-areas-jr.ts（產生的檔，不要手改）＋ 每張票範圍內的站名清單印在畫面上，給人對官方圖
資料：國土交通省「國土數值情報（鐵道資料）」N02-24，可商用，須標出處（使用條款第七段）
"""
import json, os, sys
from collections import defaultdict, deque
from shapely.geometry import Polygon, shape, Point, LineString, MultiLineString, mapping
from shapely.ops import unary_union

SRC = sys.argv[1]
STATION_R = 0.008   # 約 800 公尺
HOLE_R = 0.004      # 約 400 公尺

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from n02_graph import load
st, adj, groups = load(SRC)

def find(name, op=None, line=None):
    hit = [s for s in st.values() if s["name"] == name and (op is None or s["op"] in op) and (line is None or s["line"] == line)]
    assert hit, f"找不到車站：{name} {line or ''}"
    return [s["code"] for s in hit]

def area(spec):
    ops = set(spec["ops"])
    cut = set()
    for a, b in spec["cuts"]:
        for x in find(a, ops):
            for y in find(b, ops):
                cut.add(frozenset((x, y)))
    seen = set(); q = deque(c for n in spec["seeds"] for c in find(n, ops))
    seen.update(q)
    while q:
        c = q.popleft()
        for d in adj[c]:
            if d in seen or frozenset((c, d)) in cut: continue
            s = st[d]
            if s["op"] not in ops or s["line"] in spec.get("exclude_lines", []): continue
            seen.add(d); q.append(d)
    for n in spec.get("add", []):
        seen.update(find(n))
    return seen

def polygon(codes, ops):
    # resolution=2：圓用 8 邊形就夠（範圍本來就是粗估），檔案小很多，網站載入快
    inside = unary_union([st[c]["pt"].buffer(STATION_R, resolution=2) for c in codes])
    inside_pts = [st[c]["pt"] for c in codes]
    outside = [s for s in st.values() if s["op"] in ops and s["code"] not in codes]
    # 範圍外的站若跟範圍內的站在同一個轉乘群組（同一個車站），不挖：那是同一站的別條線
    in_groups = {st[c]["group"] for c in codes}
    # 挖洞的半徑不能大到吃掉範圍內的站：最多到最近的範圍內車站距離的四成
    def hole(s):
        d = min(s["pt"].distance(p) for p in inside_pts)
        return s["pt"].buffer(min(HOLE_R, d * 0.4), resolution=2)
    holes = unary_union([hole(s) for s in outside if s["group"] not in in_groups and inside.contains(s["pt"])] or [Point(0, 0).buffer(1e-9)])
    poly = inside.difference(holes).simplify(0.003)
    bad_in = [st[c]["name"] for c in codes if not poly.contains(st[c]["pt"])]
    bad_out = [s["name"] for s in outside if s["group"] not in in_groups and poly.contains(s["pt"])]
    assert not bad_in, f"範圍內的站判成範圍外：{bad_in[:10]}"
    assert not bad_out, f"範圍外的站判成範圍內：{bad_out[:10]}"
    # 契約的 polygons 只有外框、沒有洞：輸出前再用「只留外框」的形狀檢查一次，洞被填回去的站要列出來
    polys = list(poly.geoms) if poly.geom_type == "MultiPolygon" else [poly]
    shell = unary_union([Polygon(p.exterior) for p in polys])
    filled = [s["name"] for s in outside if s["group"] not in in_groups and shell.contains(s["pt"])]
    assert not filled, f"只留外框後跑進範圍的站：{filled[:10]}"
    return poly

WEST, KYUSHU, EAST = "西日本旅客鉄道", "九州旅客鉄道", "東日本旅客鉄道"
SPECS = [
    {
        "id": "geo_jp_jr_kansai_mini", "name": "JR 關西 Mini Pass 的範圍（京都、大阪、神戶、奈良一帶 JR 西日本）",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansaimini/",
        "ops": [WEST], "seeds": ["大阪"],
        # 官方圖的端點：舞子、宝塚、保津峡、山科、桜島、関西空港、奈良、高田（櫻井線、和歌山線圍成的方框）
        "cuts": [("舞子", "朝霧"), ("宝塚", "生瀬"), ("保津峡", "馬堀"), ("山科", "大津"), ("山科", "大津京"),
                 ("日根野", "長滝"), ("木津", "加茂"), ("高田", "大和新庄"), ("放出", "鴻池新田")],
        # 官方圖有畫 JR 東西線、片町線（京橋～放出）；放出以東的學研都市線沒畫
        "exclude_lines": ["東海道新幹線", "山陽新幹線", "北陸新幹線", "草津線"],
    },
    {
        "id": "geo_jp_jr_kyushu_north", "name": "JR 九州 Rail Pass 北九州的範圍（熊本、三角、大分以北）",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
        "ops": [KYUSHU], "seeds": ["博多"],
        # 官方圖：熊本以南只到三角線（宇土往八代方向切）、大分以南切；新幹線到熊本
        "cuts": [("宇土", "松橋"), ("熊本", "新八代"), ("大分", "牧")],
        "exclude_lines": ["博多南線"],
        "add": ["下関"],
    },
    {
        "id": "geo_jp_jr_kyushu_south", "name": "JR 九州 Rail Pass 南九州的範圍（熊本、大分以南）",
        "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
        "ops": [KYUSHU], "seeds": ["鹿児島中央"],
        # 官方圖：熊本往北切；大分往北（日豐本線）、往西（久大本線）切；熊本到三角、熊本到大分（豐肥本線）在範圍內。
        # 熊本往八代的鹿兒島本線（松橋、有佐、千丁）圖上沒畫，只畫新幹線：拿不準就當不涵蓋（保守），宇土往松橋切
        "cuts": [("宇土", "松橋"), ("熊本", "上熊本"), ("熊本", "新玉名"), ("大分", "西大分"), ("大分", "古国府")],
        "exclude_lines": [],
    },
    {
        "id": "geo_jp_jr_kansai_wide", "name": "JR 關西 Wide Area Pass 的範圍（關西、岡山、鳥取、城崎、天橋立、敦賀、白濱一帶 JR 西日本）",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansaiwide/",
        "ops": [WEST], "seeds": ["大阪"],
        # 官方圖的端點：倉敷、宇野、児島（往高松是 JR 四國，這張票的業者只寫 JR-WEST，不圈）、津山、智頭、由良、
        # 敦賀、近江今津、米原、草津、新宮。智頭急行、京都丹後鐵道、和歌山電鐵不是 JR，本來就不在
        "cuts": [("倉敷", "西阿知"), ("倉敷", "清音"), ("岡山", "備前三門"), ("岡山", "新倉敷"), ("津山", "院庄"),
                 ("東津山", "高野"), ("智頭", "土師"), ("由良", "浦安"), ("草津", "手原"), ("木津", "加茂")],
        "exclude_lines": ["北陸新幹線"],
    },
    {
        "id": "geo_jp_jr_ssnk", "name": "JR 山陽山陰北九州 Pass 的範圍（JR 西日本敦賀、草津以西＋JR 九州北部）",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/sanyo-sanin-northernkyushu/",
        "ops": [WEST, KYUSHU], "seeds": ["大阪", "博多"],
        # 官方圖：JR 西日本畫到敦賀、草津、和歌山（紀勢線往白濱沒畫）；北九州畫到三角、熊本、阿蘇、由布院、大分、佐世保、長崎。
        # 圖上看不出有沒有畫的線（木次線、福塩線、呉線、岩徳線、小野田線）先不圈（規則 3 保守）；北陸的 JR 西日本支線不相連
        "cuts": [("草津", "手原"), ("木津", "加茂"), ("和歌山", "宮前"), ("宇土", "松橋"), ("熊本", "新八代"),
                 ("大分", "牧"), ("阿蘇", "いこいの村"), ("大分", "滝尾")],
        "exclude_lines": ["北陸新幹線", "博多南線", "木次線", "福塩線", "呉線", "岩徳線", "小野田線"],
    },
    {
        "id": "geo_jp_jr_tohoku_south_hokkaido", "name": "JR 東北・南北海道 Rail Pass 的 JR 東日本範圍（東北六縣，南到新白河、勿來、村上）",
        "url": "https://www.jreast.co.jp/multi/en/pass/eastpass_t.html",
        "ops": [EAST], "seeds": ["仙台"],
        # 官方圖的南端：白坂、新白河（新幹線）、勿来、矢祭山、只見、徳沢、小国、村上。北海道段（JR 北海道）另一條規則，不在這塊
        "cuts": [("白坂", "豊原"), ("新白河", "那須塩原"), ("勿来", "大津港"), ("矢祭山", "下野宮"), ("只見", "大白川"),
                 ("徳沢", "豊実"), ("小国", "越後金丸"), ("村上", "岩船町")],
        "exclude_lines": [],
    },
    {
        "id": "geo_jp_jr_east_south_hokkaido", "name": "JR 東日本・南北海道 Rail Pass 的 JR 東日本範圍（輕井澤、熱海、大月以外）",
        "url": "https://www.jreast.co.jp/multi/en/pass/eastpass_s.html",
        "ops": [EAST], "seeds": ["東京"],
        # 官方圖只寫「輕井澤、熱海、大月在範圍外」，其他 JR 東日本路線都畫在淡紫色範圍裡。
        # 切點就是那三站前一站：東海道線湯河原、中央線猿橋、北陸新幹線高崎（往安中榛名切）。
        # 長野、松本一帶的 JR 東日本路線只能經過大月或輕井澤接過去，切掉後自然不在範圍內
        # 北陸新幹線（往輕井澤、長野）整條不走；飯山線在新潟長野縣界（足滝～森宮野原）切：長野縣那段圖上沒有塗色，
        # 不切的話會從飯山站換到北陸新幹線、一路走到長野、松本、甲府
        "cuts": [("湯河原", "熱海"), ("猿橋", "大月"), ("高崎", "安中榛名"), ("足滝", "森宮野原")],
        "exclude_lines": ["北陸新幹線"],
    },
    # ---- 2026-12-16 JR 西日本 4 張（區域型通票補缺口第 3 步）。切點都是看官網地圖圖片抄的端點＋端點外下一站 ----
    {
        "id": "geo_jp_jr_kansai_hiroshima", "name": "JR Kansai-Hiroshima Area Pass 的範圍（關西到廣島、鳥取、城崎一帶 JR 西日本）",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/",
        "ops": [WEST], "seeds": ["大阪"],
        # 官方圖的端點：岩國（山陽線往南岩國、岩徳線往西岩國切）、新幹線到廣島、三次、府中、総社、鳥取、津山、草津、木津。
        # 兒島往高松是 JR 四國，這張票只寫 JR-WEST，不圈（保守）
        "cuts": [("岩国", "南岩国"), ("岩国", "西岩国"), ("広島", "新岩国"), ("三次", "八次"), ("府中", "下川辺"),
                 ("総社", "豪渓"), ("鳥取", "湖山"), ("鳥取", "津ノ井"), ("東津山", "高野"), ("津山", "院庄"),
                 ("草津", "手原"), ("木津", "加茂")],
        "exclude_lines": ["北陸新幹線"],
    },
    {
        "id": "geo_jp_jr_kansai_hokuriku", "name": "JR Kansai-Hokuriku Area Pass 的範圍（關西、岡山到北陸 JR 西日本）",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hokuriku/",
        # 北陸的 JR 西日本支線（七尾線、氷見線、城端線、高山線、大糸線、越美北線）跟關西不相連（中間是 IR、あいの風、ハピライン），
        # 所以每條支線各放一個起點站；北陸新幹線敦賀～上越妙高本身也是 JR 西日本
        "ops": [WEST], "seeds": ["大阪", "金沢", "津幡", "高岡", "新高岡", "富山", "糸魚川", "越前花堂", "福井"],
        "cuts": [("倉敷", "西阿知"), ("倉敷", "清音"), ("総社", "豪渓"), ("岡山", "新倉敷"), ("津山", "院庄"), ("東津山", "高野"),
                 ("鳥取", "湖山"), ("鳥取", "津ノ井"), ("草津", "手原"), ("木津", "加茂")],
        "exclude_lines": [],
    },
    {
        "id": "geo_jp_jr_west_all", "name": "JR-WEST All Area Pass 的範圍（JR 西日本全線）",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/all/",
        # 官方圖是 JR 西日本全路網：每條不相連的路網都放起點（關西＋山陽山陰、博多南線、北陸各支線）
        "ops": [WEST], "seeds": ["大阪", "博多", "金沢", "津幡", "高岡", "新高岡", "富山", "糸魚川", "越前花堂", "福井"],
        "cuts": [],
        "exclude_lines": [],
    },
    {
        "id": "geo_jp_jr_hiroshima_yamaguchi", "name": "JR Hiroshima-Yamaguchi Area Pass 的範圍（廣島、山口一帶 JR 西日本，新幹線到博多）",
        "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/hiroshima_yamaguchi/",
        "ops": [WEST], "seeds": ["広島"],
        # 官方圖的端點：尾道（往東尾道切）、新幹線三原（往新尾道切）、三次、益田（山陰線往島根的石見津田切；往萩、長門、下關那段在範圍內）。
        # 岩徳線、博多南線圖上沒畫，不圈（保守）
        "cuts": [("尾道", "東尾道"), ("三原", "新尾道"), ("三次", "八次"), ("益田", "石見津田")],
        "exclude_lines": ["岩徳線", "博多南線"],
    },
    {
        "id": "geo_jp_jr_hokuriku_arch", "name": "Hokuriku Arch Pass 的範圍（關西經敦賀、北陸、長野到東京一帶的 JR 西日本、JR 東日本）",
        "url": "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html",
        # 照 JR 東日本頁的地圖（map_available-area_en.png，有站名；JR 西日本頁的圖太小看不出端點）。
        # 關西：舞子、三田、和田岬、櫻島、JR 難波、東羽衣、關西機場、日根野、奈良、木津、龜岡、保津峽、綾部→西舞鶴→小濱→敦賀、草津、湖西線。
        # 北陸：越美北線到九頭龍湖、七尾線、冰見線、城端線、高山線到猪谷、大糸線到松本。
        # 東日本：北陸新幹線全線、松本～鹽尻～岡谷（辰野繞行）、中央線新宿～小淵澤、小海線小諸～小淵澤、篠之井線到長野；
        # 東京內圖：高崎、大宮、奧多摩、武藏五日市、八高線、橫濱、大船、久里濱、取手、千葉、蘇我、成田機場。
        # N02 的成田線把空港第2ビル跟久住、下総松崎接成相鄰（線段投影的誤差），不切的話會從機場漏到佐原、外房線
        # 飯山線地圖上只有新幹線的飯山站，整條不走（不排除的話會從飯山一路走到新潟）
        "ops": [WEST, EAST],
        "seeds": ["大阪", "東京", "金沢", "津幡", "高岡", "新高岡", "富山", "糸魚川", "越前花堂", "福井"],
        "cuts": [("舞子", "朝霧"), ("三田", "新三田"), ("綾部", "高津"), ("日根野", "長滝"), ("木津", "加茂"), ("王寺", "畠田"),
                 ("奈良", "京終"), ("草津", "手原"),
                 ("高崎", "高崎問屋町"), ("高崎", "北高崎"), ("高崎", "上毛高原"), ("大宮", "土呂"), ("大宮", "小山"),
                 ("取手", "藤代"), ("我孫子", "東我孫子"), ("佐倉", "南酒々井"), ("成田", "久住"), ("空港第2ビル", "久住"), ("空港第2ビル", "下総松崎"), ("成田", "下総松崎"),
                 ("蘇我", "鎌取"), ("蘇我", "浜野"), ("大船", "藤沢"), ("橋本", "南橋本")],
        "exclude_lines": ["山陽新幹線", "飯山線"],
    },
]

out = []
for spec in SPECS:
    codes = area(spec)
    names = sorted({st[c]["name"] for c in codes})
    print(f"## {spec['id']}：{len(names)} 站\n{'、'.join(names)}\n")
    poly = polygon(codes, set(spec["ops"]))
    polys = list(poly.geoms) if poly.geom_type == "MultiPolygon" else [poly]
    rings = [[[round(x, 4), round(y, 4)] for x, y in p.exterior.coords] for p in polys]
    out.append({"id": spec["id"], "name": spec["name"], "basis": "traced", "edgeBufferM": 200, "polygons": rings,
                "source": {"url": spec["url"], "license": "範圍照官方路線圖的端點；車站位置：國土交通省 國土數值情報（鐵道資料）N02-24，商用可，須標出處"}})

ts = '''import type { GeoArea } from "../types/schema";

/**
 * JR 區域票的地理範圍（PRD 決定 72）。由 scripts/geo/jr-pass-areas.py 產生，不要手改。
 * 範圍內每站周圍約 800 公尺畫成一塊，範圍外同業者的站周圍挖掉約 400 公尺
 */
export const JR_GEO_AREAS: GeoArea[] = ''' + json.dumps(out, ensure_ascii=False) + ";\n"
open("lib/mock/geo-areas-jr.ts", "w").write(ts)
print("寫好 lib/mock/geo-areas-jr.ts", sum(len(r) for o in out for r in o["polygons"]), "點")
