import { REGION_INDEX, type Region } from "./region-index";
import { distanceKm } from "./transport/legs";
import { attractionAliases, matchName, normalizeName } from "./algorithm/name-match";
import { matchAttraction, matchIncludedPlace, matchAttractionByName } from "./places/same-place";
import type { ItineraryItem, SearchResults, StayKind } from "./types/schema";

/**
 * 地點 → 地區（PRD 4.2「地點怎麼對到地區」，2026-11-25 Camilla 選乙：照距離）。
 * 現在只有預先讀好的熱門地區；冷門地區排隊、等 Camilla 同意後讀，讀好的資料包由 lib/background/packs.ts 加進這份清單（2026-12-16）。
 */
export const REGION_RADIUS_KM = 30;

export type { Region };

/** 複製一份：冷門地區讀好時會加進來（lib/background/packs.ts），不改到索引本身。這個檔瀏覽器也用，不能引用 lib/mock/data（見 region-index.ts） */
export const REGIONS: Region[] = [...REGION_INDEX];

/** 30 公里內最近的地區；都不在範圍內就是 null */
export function findRegion(at: { lat: number; lng: number }): Region | null {
  let best: { r: Region; d: number } | null = null;
  for (const r of REGIONS) {
    for (const c of r.centers) {
      const d = distanceKm(at, c);
      if (d <= REGION_RADIUS_KM && (!best || d < best.d)) best = { r, d };
    }
  }
  return best?.r ?? null;
}

/** 景點最便宜的票種（跟資源卡片「加入」一樣，寫在計算前提） */
export function cheapestTicket(data: SearchResults, attractionId: string): string | undefined {
  const a = data.attractions.find(x => x.id === attractionId);
  return a ? [...a.ticketOptions].sort((x, y) => x.price - y.price)[0]?.id : undefined;
}

/**
 * 搜到的地點加成行程項目（UJM A 站第一步，2026-11-26）：
 * 對得到景點清單（名稱、別名，或 300 公尺內而且名稱像）就加門票（區域加成地點）；對不到加成「價格未查」的地點（v3.5，決定 39）
 */
export function placeToItem(data: SearchResults, place: { name: string; lat?: number; lng?: number; placeId?: string; foodShop?: boolean; stayKind?: StayKind }): ItineraryItem {
  const coords = place.lat !== undefined && place.lng !== undefined ? { lat: place.lat, lng: place.lng } : {};
  const pid = place.placeId ? { placeId: place.placeId } : {};
  // 餐飲、商店不對門票（2026-12-02 Camilla 選「要擋」）：「札幌電視塔禮品店」名稱包含景點名，不能變成電視塔門票
  if (place.foodShop) return { instanceId: crypto.randomUUID(), type: "place", name: place.name, reason: "unpriced", ...coords, ...pid };
  // 門票裡的其中一個地點（v3.39）：要比景點本身先比，不然「舊猶太墓園」會因為離博物館近、名稱像，變成整張博物館門票，名稱和座標都不對
  const inside = matchIncludedPlace({ id: place.placeId, name: place.name, lat: place.lat, lng: place.lng }, data.attractions);
  const insideTicket = inside && cheapestTicket(data, inside.attraction.id);
  if (inside && insideTicket) return { instanceId: crypto.randomUUID(), type: "ticket", refId: insideTicket, siteId: inside.site.id };
  // 地點 ID 相同最可靠，先比（v3.23，決定 59）：Google 回的名稱是日文、英文或加了分店名時，名稱比對會漏
  const byId = place.placeId ? data.attractions.find(a => a.googlePlaceIds?.includes(place.placeId!)) : undefined;
  const byName = matchName(place.name, data.attractions);
  let attractionId = byId?.id ?? (byName.ticketId ? data.attractions.find(a => a.ticketOptions.some(t => t.id === byName.ticketId))?.id : undefined);
  // 區域沒有票種，名稱比對對不到票：另外比區域的名稱與別名
  if (!attractionId) {
    const target = normalizeName(place.name);
    attractionId = data.attractions.find(a => a.kind === "area" && [a.name, ...attractionAliases(a)].some(n => normalizeName(n) === target))?.id;
  }
  // 名稱互相包含（「東京晴空塔」對「東京晴空塔 (Tokyo Skytree)」），只對到一個才算
  if (!attractionId) attractionId = matchAttractionByName(place.name, data.attractions)?.id;
  // 距離：300 公尺內「而且名稱像」才算（matchAttraction，熱門景點同一套，F10）。
  // 以前只看距離，2026-12-02 貼上行程實測：札幌「市時計台」「大通公園」都在電視塔 300 公尺內，全變成電視塔門票，
  // 全部單買多算 ¥2,000、通票看起來比實際划算。Camilla 選甲：名稱不像就當價格未查，少算比多算保守（CLAUDE.md 規則 3）；
  // 同一個景點名稱寫法差很多（例如日文名）對不到時，補別名
  if (!attractionId && place.lat !== undefined && place.lng !== undefined) {
    attractionId = matchAttraction({ id: place.placeId ?? "", name: place.name, lat: place.lat, lng: place.lng }, data.attractions)?.id;
  }
  const attraction = attractionId ? data.attractions.find(a => a.id === attractionId) : undefined;
  if (attraction?.kind === "area") {
    return { instanceId: crypto.randomUUID(), type: "place", name: attraction.name, reason: "area", ...(attraction.location ?? coords), ...pid };
  }
  const ticket = attractionId ? cheapestTicket(data, attractionId) : undefined;
  return ticket
    ? { instanceId: crypto.randomUUID(), type: "ticket", refId: ticket }
    : { instanceId: crypto.randomUUID(), type: "place", name: place.name, reason: "unpriced", ...coords, ...pid, ...(place.stayKind ? { stayKind: place.stayKind } : {}) };
}
