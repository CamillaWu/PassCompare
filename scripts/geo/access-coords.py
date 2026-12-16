"""
到達路線的下車站補座標（契約 v3.33：地理範圍要看上下車站座標在不在範圍內）。

為什麼不用 Google：Google 條款不准存座標（只准存 place_id）。改用國土交通省公開資料，可商用、須標出處：
  - 鐵道站：國土數值情報 鐵道資料 N02-24（月台中心；同站好幾段月台取平均）
  - 巴士站：國土數值情報 巴士站 P11-22（同名站牌常有對向兩個，取平均）
對法：業者對到資料裡的業者名（OP 表），站名去掉「駅」與括號後完全相同。對不到、或同名站相距超過 1 公里（可能是別的同名站）
的不寫座標，印出來給人看：沒座標的那段引擎照舊當「不確定」（保守，規則 3）

用法：
  npx tsx scripts/geo/dump-access.ts > /tmp/access-stations.json
  python3 scripts/geo/access-coords.py /tmp/access-stations.json <N02 UTF-8 資料夾> <P11 解壓資料夾（各縣 P11-22_xx_GML）>
輸出：lib/mock/access-coords.ts（產生的檔，不要手改）
"""
import json, math, os, re, sys, glob
import xml.etree.ElementTree as ET

stations_needed = json.load(open(sys.argv[1]))
n02_dir, p11_dir = sys.argv[2], sys.argv[3]

# 我們資料的業者名 → N02（鐵道）或 P11（巴士）的業者名。P11 用「包含」比對（P11 寫「京都市交通局」「（株）」等）
OP = {
    "JR北海道": "北海道旅客鉄道", "JR東日本": "東日本旅客鉄道", "JR東海": "東海旅客鉄道", "JR西日本": "西日本旅客鉄道", "JR九州": "九州旅客鉄道",
    "東京メトロ": "東京地下鉄", "東京都交通局": "東京都", "札幌市営地下鉄": "札幌市", "札幌市電": "札幌市交通事業振興公社",
    "函館市電": "函館市",
    # 高速神戸站在 N02 掛在阪急、阪神的「神戸高速線」底下（神戸高速鉄道是第三種業者，不自己開車）
    "神戸高速鉄道": "阪急電鉄", "京都市交通局": "京都市", "名古屋市交通局": "名古屋市", "神戸市交通局": "神戸市", "熊本市電": "熊本市",
    "多摩モノレール": "多摩都市モノレール", "横浜市交通局": "横浜市", "福岡市交通局": "福岡市",
}
# 巴士業者在 P11 的寫法（包含比對）
BUS_OP = {
    "京都市交通局": "京都市", "名古屋市交通局": "名古屋市", "なごや観光ルートバス": "名古屋", "名鉄バス": "名鉄バス",
    "京都バス": "京都バス", "京阪京都交通": "京阪京都交通", "奈良交通": "奈良交通", "濃飛バス": "濃飛乗合",
    "じょうてつバス": "じょうてつ", "JR北海道バス": "ジェイ・アール北海道バス", "北海道中央バス": "北海道中央バス",
    "旭川電気軌道": "旭川電気軌道", "函館バス": "函館バス", "那覇バス": "那覇バス", "東京バス": "東京バス",
    "沖縄バス": "沖縄バス", "琉球バス交通": "琉球バス交通",
    # 東京 GRUTTO：P11 寫「東京都」「京王バス（株）／京王電鉄バス（株）」「国際興業（株）」，用包含比對
    "東京都交通局": "東京都", "東急バス": "東急バス", "京王バス": "京王", "小田急バス": "小田急バス",
    "西武バス": "西武バス", "国際興業バス": "国際興業", "京成バス": "京成", "関東バス": "関東バス",
    "横浜市交通局": "横浜市", "西日本鉄道": "西日本鉄道", "亀の井バス": "亀の井",
}

# 官網寫法跟公開資料寫法不同、但確定是同一站的（同業者、同地點）
NAME_ALIAS = {"なんば": "難波", "琉球村前": "琉球村", "京成千葉中央": "千葉中央", "中央3丁目": "中央三丁目", "西鉄太宰府": "太宰府"}

def norm(name):
    name = re.sub(r"[「」]", "", name)
    name = re.sub(r"[（(〈][^）)〉]*[）)〉]", "", name)
    name = re.sub(r"[\s　・]", "", name)
    name = re.sub(r"駅$", "", name)
    # 官網常寫「千駄ケ谷」，公開資料寫「千駄ヶ谷」：小ヶ與大ケ視為同一字
    name = name.replace("ヶ", "ケ")
    return NAME_ALIAS.get(name, name)

def dist(a, b):
    dy = (a[0] - b[0]) * 111000; dx = (a[1] - b[1]) * 111000 * math.cos(math.radians(a[0]))
    return math.hypot(dx, dy)

def centre(points):
    """好幾個點取平均；彼此相距超過 1 公里回 None（可能是不同地方的同名站）"""
    if not points: return None
    c = (sum(p[0] for p in points) / len(points), sum(p[1] for p in points) / len(points))
    return c if all(dist(c, p) < 1000 for p in points) else None

# ---- 鐵道站：N02
rail = {}
for f in json.load(open(os.path.join(n02_dir, "N02-24_Station.geojson")))["features"]:
    p = f["properties"]
    coords = f["geometry"]["coordinates"]
    pts = [(lat, lng) for lng, lat in coords]
    rail.setdefault((p["N02_004"], norm(p["N02_005"])), []).extend(pts)

# ---- 巴士站：P11
GML = "{http://schemas.opengis.net/gml/3.2.1}"; KSJ = "{http://nlftp.mlit.go.jp/ksj/schemas/ksj-app}"; XL = "{http://www.w3.org/1999/xlink}"
bus = []  # (業者, 站名, (lat,lng))
for path in glob.glob(os.path.join(p11_dir, "P11-22_*_GML", "P11-22_*.xml")):
    root = ET.parse(path).getroot()
    pts = {pt.get(GML + "id"): tuple(map(float, pt.find(GML + "pos").text.split())) for pt in root.iter(GML + "Point")}
    for bs in root.iter(KSJ + "BusStop"):
        ref = bs.find(KSJ + "loc").get(XL + "href").lstrip("#")
        bus.append((bs.findtext(KSJ + "boc") or "", norm(bs.findtext(KSJ + "bsn") or ""), pts[ref]))

out, missing = {}, []
for s in stations_needed:
    key = f'{s["op"]}|{s["station"]}'
    if s["mode"] == "bus":
        want = BUS_OP.get(s["op"], s["op"])
        pts = [p for (op, name, p) in bus if want in op and name == norm(s["station"])]
    else:
        n02op = OP.get(s["op"], s["op"])
        pts = [p for (op, name), ps in rail.items() if (n02op in op) and name == norm(s["station"]) for p in ps]
    c = centre(pts)
    if c: out[key] = [round(c[0], 5), round(c[1], 5)]
    else: missing.append(f'{key}（{s["mode"]}，找到 {len(pts)} 點）')

lines = [
    "// 產生的檔，不要手改：python3 scripts/geo/access-coords.py（說明在腳本開頭）",
    "// 到達路線下車站的座標。資料：國土交通省 國土數值情報 鐵道資料 N02-24、巴士站 P11-22（可商用，須標出處）",
    "// 鍵是「業者|站名」，跟 lib/mock/japan-access.ts 寫的一樣",
    "export const ACCESS_COORDS: Record<string, [number, number]> = {",
    *[f'  {json.dumps(k, ensure_ascii=False)}: [{v[0]}, {v[1]}],' for k, v in sorted(out.items())],
    "};",
    "",
]
open("lib/mock/access-coords.ts", "w").write("\n".join(lines))
print(f"有座標 {len(out)}／{len(stations_needed)}")
print("對不到：\n  " + "\n  ".join(missing))
