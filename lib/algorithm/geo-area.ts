import type { GeoArea } from "../types/schema";

/**
 * 地理範圍的幾何判斷（v3.33，決定 70）。
 * 只做兩件事：點在不在多邊形裡、離邊界多遠。引擎拿結果決定涵蓋、不涵蓋或不確定。
 * 不用地圖套件：範圍只有幾十塊、每塊幾百個點，自己算夠快，也不會把大套件打包進瀏覽器
 */

type Pt = { lat: number; lng: number };

/** 行政區資料簡化過，誤差約幾百公尺；手描的圖誤差大。數字是 Claude 定的（契約 v3.33），實測後再調 */
export const DEFAULT_EDGE_BUFFER_M = { admin: 500, traced: 2000 } as const;

export function edgeBufferM(area: GeoArea): number {
  return area.edgeBufferM ?? DEFAULT_EDGE_BUFFER_M[area.basis];
}

/** 射線法：點在多邊形外圈裡面嗎（[經度, 緯度]） */
function inRing(pt: Pt, ring: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > pt.lat) !== (yj > pt.lat) && pt.lng < ((xj - xi) * (pt.lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/**
 * 點到線段的距離（公尺）。範圍都在一個地區內（最大像巴伐利亞約 400 公里），
 * 用以該點緯度為準的平面近似就夠，誤差遠小於緩衝距離
 */
function distToSegmentM(pt: Pt, a: [number, number], b: [number, number]): number {
  const kx = 111_320 * Math.cos((pt.lat * Math.PI) / 180);
  const ky = 110_574;
  const ax = (a[0] - pt.lng) * kx, ay = (a[1] - pt.lat) * ky;
  const bx = (b[0] - pt.lng) * kx, by = (b[1] - pt.lat) * ky;
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, -(ax * dx + ay * dy) / len2));
  return Math.hypot(ax + t * dx, ay + t * dy);
}

function distToRingM(pt: Pt, ring: [number, number][]): number {
  let d = Infinity;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) d = Math.min(d, distToSegmentM(pt, ring[j], ring[i]));
  return d;
}

/** 一個點對一組範圍：在裡面、在外面，或在邊界附近（判斷不了） */
export type AreaPlace = "inside" | "outside" | "edge";

/**
 * 好幾塊範圍取聯集：在任何一塊裡面、而且離那塊的邊界夠遠，就是 inside；
 * 不是 inside、但離任何一塊的邊界在緩衝距離內，就是 edge（保守：邊界是簡化過或手描的，差幾百公尺就可能錯）；
 * 其他是 outside。相鄰兩塊（例如兩個市）交界附近會算 edge，寧可少算不要多算（規則 3）
 */
export function placeInAreas(pt: Pt, areas: GeoArea[]): AreaPlace {
  let nearEdge = false;
  for (const area of areas) {
    const buffer = edgeBufferM(area);
    for (const ring of area.polygons) {
      const near = distToRingM(pt, ring) <= buffer;
      if (inRing(pt, ring) && !near) return "inside";
      if (near) nearEdge = true;
    }
  }
  return nearEdge ? "edge" : "outside";
}
