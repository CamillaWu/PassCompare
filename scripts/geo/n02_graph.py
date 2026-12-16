"""
國土數值情報鐵道資料（N02）的車站網路：哪些站在同一條線上相鄰、哪些站是同一個轉乘站。
JR 區域票的範圍（jr-pass-areas.py）與路線圖展開成站清單（route-stations.py）共用。
"""
import json, os
from collections import defaultdict, deque
from shapely.geometry import shape
from shapely.ops import unary_union

R = lambda c: (round(c[0], 5), round(c[1], 5))

def load(src):
    stations = json.load(open(os.path.join(src, "N02-24_Station.geojson")))["features"]
    sections = json.load(open(os.path.join(src, "N02-24_RailroadSection.geojson")))["features"]
    # ---- 車站：同一個車站代碼（N02_005c）可能有好幾段月台，合成一個點
    st = {}
    for f in stations:
        p = f["properties"]; g = shape(f["geometry"])
        c = p["N02_005c"]
        st.setdefault(c, {"code": c, "name": p["N02_005"], "line": p["N02_003"], "op": p["N02_004"], "group": p["N02_005g"], "geoms": []})["geoms"].append(g)
    for s in st.values():
        s["pt"] = unary_union(s["geoms"]).centroid

    # ---- 路線：同業者同路線的軌道拆成「座標點」的網路，從每個車站沿著軌道往外走，碰到的第一個車站就是相鄰站
    # （以前試過把軌道接成一條線再排序，分岐多的路線會斷掉，大阪站、天王寺站找不到鄰站）
    by_line = defaultdict(list)
    for f in sections:
        p = f["properties"]; by_line[(p["N02_004"], p["N02_003"])].append(f["geometry"])
    adj = defaultdict(set)
    def coords_of(g):
        return [g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]
    for (op, line), geoms in by_line.items():
        net = defaultdict(set)
        for g in geoms:
            for cs in coords_of(g):
                for a, b in zip(cs, cs[1:]):
                    net[R(a)].add(R(b)); net[R(b)].add(R(a))
        nodes = list(net)
        # 車站 → 軌道上的點：車站幾何（月台那段線）的每個座標都算這站的點
        at = defaultdict(set)
        for s in st.values():
            if s["op"] != op or s["line"] != line: continue
            for g in s["geoms"]:
                for c in g.coords:
                    if R(c) in net: at[R(c)].add(s["code"])
            if not any(s["code"] in v for v in at.values()):
                # 月台座標沒落在軌道點上（資料偶爾差一點）：找最近的軌道點
                x, y = s["pt"].x, s["pt"].y
                best = min(nodes, key=lambda n: (n[0] - x) ** 2 + (n[1] - y) ** 2)
                if (best[0] - x) ** 2 + (best[1] - y) ** 2 < 0.002 ** 2: at[best].add(s["code"])
        start_nodes = defaultdict(set)
        for n, cs in at.items():
            for c in cs: start_nodes[c].add(n)
        for code, starts in start_nodes.items():
            seen = set(starts); q = deque(starts)
            while q:
                n = q.popleft()
                for m in net[n]:
                    if m in seen: continue
                    seen.add(m)
                    others = at.get(m, set()) - {code}
                    if others:
                        for o in others: adj[code].add(o); adj[o].add(code)
                        continue  # 碰到別的站就停，不再往外
                    if code in at.get(m, set()): q.append(m); continue
                    q.append(m)
    groups = defaultdict(list)
    for s in st.values(): groups[s["group"]].append(s["code"])
    for codes in groups.values():
        for a in codes:
            for b in codes:
                if a != b: adj[a].add(b)


    return st, adj, groups
