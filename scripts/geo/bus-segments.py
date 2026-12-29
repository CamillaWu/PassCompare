"""
巴士區間展開成站牌清單（2026-12-30，鎌倉フリー環境手形）

為什麼：官網只寫「鎌倉駅東口から大仏前」這種起訖站，中間站牌沒列，引擎只能當不確定。
鐵道可以用 N02 走最短路徑（route-stations.py），巴士沒有路網，改用國土交通省巴士站牌資料（P11）：
站序由人照路線寫在 SPECS，程式查座標，並檢查相鄰兩站真的有同一條系統經過（寫錯站序或跳到別條線會停下來）。

用法：python3 scripts/geo/bus-segments.py <P11-22_14.xml>
輸出：lib/mock/bus-stations.ts（產生的檔，不要手改）
資料：國土交通省「國土數值情報（巴士停留所資料）」P11-22（2022 年度），須標出處
"""
import json, re, sys

# 站牌比車站密（鎌倉市區約 200 公尺一站），範圍外的下一站「大仏坂」離「大仏前」只有約 210 公尺。
# 100 公尺：容得下公開座標與路線服務的誤差，又不會把範圍外的下一站算成涵蓋
RADIUS_M = 100

# 站名照 P11；同一站兩家業者寫法不同的用「/」並列（京急「鎌倉駅（東口）」、江之電「鎌倉駅」）
KAMAKURA = "鎌倉駅（東口）/鎌倉駅"
SPECS = {
    "bus_kamakura_kitakamakura": {"stops": [KAMAKURA, "若宮大路", "鎌倉八幡宮前", "八幡宮裏", "建長寺", "上町", "明月院", "北鎌倉"],
                                  "note": "巴士 鎌倉站東口～北鎌倉站（鎌倉市官網寫的區間）"},
    "bus_kamakura_jomyoji": {"stops": [KAMAKURA, "若宮大路", "八幡宮", "大学前", "岐れ道", "杉本観音", "浄明寺"],
                             "note": "巴士 鎌倉站東口～淨明寺（鎌倉市官網寫的區間）"},
    "bus_kamakura_daitonomiya": {"stops": [KAMAKURA, "若宮大路", "八幡宮", "大学前", "岐れ道", "天神前", "大塔宮"],
                                 "note": "巴士 鎌倉站東口～大塔宮（鎌倉市官網寫的區間）"},
    # 「鎌倉駅入口」只有江之電巴士停，京急直接到下馬四ツ角
    "bus_kamakura_daibutsu": {"stops": [KAMAKURA, "鎌倉駅入口", "下馬四ツ角", "六地蔵/六地蔵前", "笹目", "長谷東町", "海岸通り", "長谷観音", "大仏前"],
                              "note": "巴士 鎌倉站東口～大佛前（鎌倉市官網寫的區間）"},
    "bus_kamakura_nagoe": {"stops": [KAMAKURA, "ガード下", "大町四ツ角", "名越"],
                           "note": "巴士 鎌倉站東口～名越（鎌倉市官網寫的區間）"},
}
OPERATORS = ("京浜急行バス（株）", "（株）江ノ電バス")
BOX = (35.30, 35.345, 139.52, 139.585)  # 鎌倉市中心：神奈川別處有同名站牌（八幡宮、大学前）

xml = open(sys.argv[1], encoding="utf-8").read()
pts = {m[1]: tuple(map(float, m[2].split())) for m in re.finditer(r'<gml:Point gml:id="([^"]+)">\s*<gml:pos>([^<]+)</gml:pos>', xml)}
stops = []
for m in re.finditer(r"<ksj:BusStop .*?</ksj:BusStop>", xml, re.S):
    pos = pts[re.search(r'xlink:href="#([^"]+)"', m[0])[1]]
    vals = re.findall(r"<ksj:\w+[^>]*>([^<\n]+)</ksj", m[0])
    if vals[1] in OPERATORS and BOX[0] < pos[0] < BOX[1] and BOX[2] < pos[1] < BOX[3]:
        # 欄位是「系統名、種別」交錯，種別（1～5）不是系統名
        stops.append({"name": vals[0], "pos": pos, "routes": {(vals[1], r) for r in vals[2::2]}})

out = {}
for key, spec in SPECS.items():
    rows = []
    for names in spec["stops"]:
        hit = [s for s in stops if s["name"] in names.split("/")]
        assert hit, f"{key}：找不到站牌 {names}"
        assert len({s["pos"] for s in hit}) == 1, f"{key}：{names} 有好幾個座標，請寫清楚"
        rows.append({"name": names.split("/")[0], "pos": hit[0]["pos"], "routes": set().union(*[s["routes"] for s in hit])})
    for a, b in zip(rows, rows[1:]):
        assert a["routes"] & b["routes"], f"{key}：{a['name']}→{b['name']} 沒有同一條系統經過"
    out[key] = {"note": spec["note"], "stations": [
        {"nameInTerms": r["name"], "lat": round(r["pos"][0], 5), "lng": round(r["pos"][1], 5), "radiusM": RADIUS_M} for r in rows]}
    print(key, "、".join(r["name"] for r in rows))

open("lib/mock/bus-stations.ts", "w", encoding="utf-8").write('''/**
 * 巴士區間展開的站牌清單。由 scripts/geo/bus-segments.py 產生，不要手改。
 * 站名與座標：國土交通省 國土數值情報（巴士停留所資料）P11-22
 */
export const BUS_STATIONS = ''' + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
