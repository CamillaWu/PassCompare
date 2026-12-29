"""
路線圖展開成站清單（PRD 決定 70：AI 只讀「哪條線、從哪站到哪站」，中間站用公開車站資料補）

為什麼：條款與官方圖只畫主要站（京阪圖註明「圖上只畫主要站，有效路線上每一站都能用」），
讀條款只能記到幾個站名、標不完整，引擎就只能當不確定。路線圖讀兩次都一致的區間，
用國土交通省鐵道資料（N02）把兩端之間的每一站補齊，連座標一起寫進清單，引擎就能確定判斷。

做法：在同業者、指定路線的車站網路上，從起點站找到終點站的最短路徑（同一轉乘站可換線，例如鴨東線接京阪本線），
路徑上每一站都列進清單。座標用 N02 的月台中心，引擎用 radiusM 判斷上下車站是不是這一站。

用法：python3 scripts/geo/route-stations.py <N02 解壓後 UTF-8 資料夾>
輸出：lib/mock/route-stations.ts（產生的檔，不要手改）＋站名清單印在畫面上，給人對官方圖
資料：國土交通省「國土數值情報（鐵道資料）」N02-24，可商用，須標出處（使用條款第七段）
"""
import json, os, sys
from collections import deque
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from n02_graph import load

st, adj, groups = load(sys.argv[1])
RADIUS_M = 300  # 月台中心到 NAVITIME 給的站座標，通常在 100～200 公尺內；300 公尺不會碰到隔壁站

# 每一段：業者、可走的路線、起點、終點（N02 的站名）。依據寫在 note，給人對官方圖
SPECS = {
    # 京阪 KYOTO SIGHTSEEING PASS：官方圖兩次讀取都是「京阪本線 出町柳～石清水八幡宮」（灰色的石清水八幡宮以南不能用）
    "keihan_kyoto_main": {"op": "京阪電気鉄道", "lines": ["鴨東線", "京阪本線"], "from": "出町柳", "to": "石清水八幡宮",
                          "note": "京阪本線 出町柳～石清水八幡宮（官方範圍圖）"},
    # 京阪 KYOTO-OSAKA SIGHTSEEING PASS：中之島線全線（兩次讀取都有，天滿橋～中之島）
    "keihan_nakanoshima": {"op": "京阪電気鉄道", "lines": ["中之島線"], "from": "天満橋", "to": "中之島",
                           "note": "京阪中之島線 天滿橋～中之島（官方範圍圖）"},
    # 江之島鎌倉 Freepass：小田急只有藤澤～片瀨江之島（兩次讀取都是 OE 藤澤～片瀨江之島）
    "odakyu_fujisawa_enoshima": {"op": "小田急電鉄", "lines": ["江ノ島線"], "from": "藤沢", "to": "片瀬江ノ島",
                                 "note": "小田急江之島線 藤澤～片瀨江之島（官方範圍圖）"},
    # 鎌倉フリー環境手形（2026-12-30）：市府頁只寫「鎌倉駅から長谷駅」，中間的和田塚、由比ヶ浜照線序補
    "enoden_kamakura_hase": {"op": "江ノ島電鉄", "lines": ["江ノ島電鉄線"], "from": "鎌倉", "to": "長谷",
                             "note": "江之電 鎌倉～長谷（鎌倉市官網寫的區間）"},
    # JR 北海道 Sapporo-Noboribetsu／Sapporo-Furano Area Pass（2026-12-16 區域型通票補缺口）：手冊「Valid area」圖只畫主要站，
    # 照圖上的線段兩端展開。札幌登別：小樽～岩見澤、札幌～北海道醫療大學、札幌～新千歲機場、南千歲～登別（不含洞爺）
    "jrh_otaru_iwamizawa": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "小樽", "to": "岩見沢",
                            "note": "JR 函館線 小樽～岩見澤（JR 北海道 Area Pass 手冊範圍圖）"},
    "jrh_sapporo_iryodaigaku": {"op": "北海道旅客鉄道", "lines": ["函館線", "札沼線"], "from": "札幌", "to": "北海道医療大学",
                                "note": "JR 函館線＋札沼線 札幌～北海道醫療大學（札幌登別 Area Pass 手冊範圍圖）"},
    "jrh_sapporo_airport": {"op": "北海道旅客鉄道", "lines": ["函館線", "千歳線"], "from": "札幌", "to": "新千歳空港",
                            "note": "JR 函館線＋千歲線 札幌～新千歲機場（JR 北海道 Area Pass 手冊範圍圖）"},
    "jrh_minamichitose_noboribetsu": {"op": "北海道旅客鉄道", "lines": ["千歳線", "室蘭線"], "from": "南千歳", "to": "登別",
                                      "note": "JR 千歲線＋室蘭線 南千歲～登別（札幌登別 Area Pass 手冊範圍圖，不含洞爺）"},
    # 札幌富良野：小樽～旭川、札幌～新千歲機場、瀧川～富良野、旭川～美瑛～富良野（不含 TOMAMU）
    "jrh_otaru_asahikawa": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "小樽", "to": "旭川",
                            "note": "JR 函館線 小樽～旭川（札幌富良野 Area Pass 手冊範圍圖）"},
    "jrh_takikawa_furano": {"op": "北海道旅客鉄道", "lines": ["根室線"], "from": "滝川", "to": "富良野",
                            "note": "JR 根室線 瀧川～富良野（札幌富良野 Area Pass 手冊範圍圖）"},
    "jrh_asahikawa_furano": {"op": "北海道旅客鉄道", "lines": ["富良野線"], "from": "旭川", "to": "富良野",
                             "note": "JR 富良野線 旭川～美瑛～富良野（札幌富良野 Area Pass 手冊範圍圖）"},
    # 西鐵 FUKUOKA 1DAY PASS（2026-12-30 重讀核對）：條款文字已寫「天神大牟田線 福岡（天神）～柳川之間每一站、太宰府線、甘木線」，
    # 不用讀圖，只差每一站的站名。柳川以南（到大牟田）條款沒寫，不列
    "nishitetsu_tenjin_yanagawa": {"op": "西日本鉄道", "lines": ["天神大牟田線"], "from": "西鉄福岡（天神）", "to": "西鉄柳川",
                                   "note": "西鐵天神大牟田線 福岡（天神）～柳川"},
    "nishitetsu_dazaifu": {"op": "西日本鉄道", "lines": ["天神大牟田線", "太宰府線"], "from": "西鉄二日市", "to": "太宰府",
                           "note": "西鐵太宰府線 全線"},
    "nishitetsu_amagi": {"op": "西日本鉄道", "lines": ["天神大牟田線", "甘木線"], "from": "宮の陣", "to": "甘木",
                         "note": "西鐵甘木線 全線"},
}

def codes(name, spec):
    c = [s["code"] for s in st.values() if s["name"] == name and s["op"] == spec["op"] and s["line"] in spec["lines"]]
    assert c, f"找不到車站：{name}（{spec['op']} {spec['lines']}）"
    return c

def path(spec):
    ok = lambda c: st[c]["op"] == spec["op"] and st[c]["line"] in spec["lines"]
    goal = set(codes(spec["to"], spec))
    prev = {c: None for c in codes(spec["from"], spec)}
    q = deque(prev)
    while q:
        c = q.popleft()
        if c in goal:
            out = []
            while c is not None: out.append(c); c = prev[c]
            return out[::-1]
        for d in adj[c]:
            if d not in prev and ok(d): prev[d] = c; q.append(d)
    raise AssertionError(f"{spec['from']}→{spec['to']} 走不到")

out = {}
for key, spec in SPECS.items():
    names, stations = [], []
    for c in path(spec):
        s = st[c]
        if names and names[-1] == s["name"]: continue  # 換線的轉乘站只留一次
        names.append(s["name"])
        stations.append({"nameInTerms": s["name"], "lat": round(s["pt"].y, 5), "lng": round(s["pt"].x, 5), "radiusM": RADIUS_M})
    print(f"## {key}：{len(names)} 站\n{'、'.join(names)}\n")
    out[key] = {"note": spec["note"], "stations": stations}

ts = '''/**
 * 路線圖展開的站清單（PRD 決定 70）。由 scripts/geo/route-stations.py 產生，不要手改。
 * 站名與座標：國土交通省 國土數值情報（鐵道資料）N02-24
 */
export const ROUTE_STATIONS: Record<string, { note: string; stations: { nameInTerms: string; lat: number; lng: number; radiusM: number }[] }> = ''' + json.dumps(out, ensure_ascii=False, indent=1) + ";\n"
open("lib/mock/route-stations.ts", "w").write(ts)
print("寫好 lib/mock/route-stations.ts")
