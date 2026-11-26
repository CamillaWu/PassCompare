import { getMockData } from "./mock/data";
import { distanceKm } from "./transport/legs";
import { attractionAliases, matchName, normalizeName } from "./algorithm/name-match";
import { matchAttractionByName } from "./places/same-place";
import type { ItineraryDay, ItineraryItem, SearchResults } from "./types/schema";

/**
 * 地點 → 地區（PRD 4.2「地點怎麼對到地區」，2026-11-25 Camilla 選乙：照距離）。
 * 現在只有預先讀好的熱門地區；冷門地區的背景讀取還沒做（UJM A 站第一步）。
 */
export const REGION_RADIUS_KM = 30;

interface Region { key: string; name: string; centers: { lat: number; lng: number }[] }

/** 城市資料有中心點就用它；東京、大阪的示範資料沒有，補車站座標 */
const EXTRA_CENTERS: Record<string, { lat: number; lng: number }[]> = {
  tokyo: [{ lat: 35.6812, lng: 139.7671 }],
  osaka: [{ lat: 34.7025, lng: 135.4959 }],
};

export const REGIONS: Region[] = ["tokyo", "osaka", "seoul", "hokkaido"].map(key => {
  const data = getMockData(key);
  const centers = [...data.cities.map(c => c.center), ...(EXTRA_CENTERS[key] ?? [])];
  return { key, name: data.locationInfo.cityName, centers };
});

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
function cheapestTicket(data: SearchResults, attractionId: string): string | undefined {
  const a = data.attractions.find(x => x.id === attractionId);
  return a ? [...a.ticketOptions].sort((x, y) => x.price - y.price)[0]?.id : undefined;
}

/**
 * 搜到的地點加成行程項目（UJM A 站第一步，2026-11-26）：
 * 對得到景點清單（名稱、別名，或 300 公尺內）就加門票（區域加成地點）；對不到加成「價格未查」的地點（v3.5，決定 39）
 */
export function placeToItem(data: SearchResults, place: { name: string; lat?: number; lng?: number; placeId?: string }): ItineraryItem {
  const byName = matchName(place.name, data.attractions);
  let attractionId = byName.ticketId ? data.attractions.find(a => a.ticketOptions.some(t => t.id === byName.ticketId))?.id : undefined;
  // 區域沒有票種，名稱比對對不到票：另外比區域的名稱與別名
  if (!attractionId) {
    const target = normalizeName(place.name);
    attractionId = data.attractions.find(a => a.kind === "area" && [a.name, ...attractionAliases(a)].some(n => normalizeName(n) === target))?.id;
  }
  // 名稱互相包含（「東京晴空塔」對「東京晴空塔 (Tokyo Skytree)」），只對到一個才算
  if (!attractionId) attractionId = matchAttractionByName(place.name, data.attractions)?.id;
  if (!attractionId && place.lat !== undefined && place.lng !== undefined) {
    const near = data.attractions
      .filter(a => a.location)
      .map(a => ({ a, d: distanceKm({ lat: place.lat!, lng: place.lng! }, a.location!) * 1000 }))
      .filter(x => x.d <= 300)
      .sort((x, y) => x.d - y.d)[0];
    attractionId = near?.a.id;
  }
  const coords = place.lat !== undefined && place.lng !== undefined ? { lat: place.lat, lng: place.lng } : {};
  const pid = place.placeId ? { placeId: place.placeId } : {};
  const attraction = attractionId ? data.attractions.find(a => a.id === attractionId) : undefined;
  if (attraction?.kind === "area") {
    return { instanceId: crypto.randomUUID(), type: "place", name: attraction.name, reason: "area", ...(attraction.location ?? coords), ...pid };
  }
  const ticket = attractionId ? cheapestTicket(data, attractionId) : undefined;
  return ticket
    ? { instanceId: crypto.randomUUID(), type: "ticket", refId: ticket }
    : { instanceId: crypto.randomUUID(), type: "place", name: place.name, reason: "unpriced", ...coords, ...pid };
}

/** 範例行程（UJM A 站：只用金額人工確認過的地區）：函館一日，住湯の川溫泉 */
export function sampleItinerary(key: string): { region: string; days: ItineraryDay[] } | null {
  if (key !== "hakodate") return null;
  const data = getMockData("hokkaido");
  const id = () => crypto.randomUUID();
  const ticket = (attractionId: string): ItineraryItem => ({ instanceId: id(), type: "ticket", refId: cheapestTicket(data, attractionId)! });
  const ride = (): ItineraryItem => ({ instanceId: id(), type: "transport" });
  // 不在景點清單裡的：價格未查，不影響比價結果（v3.5 地點）
  const place = (name: string): ItineraryItem => ({ instanceId: id(), type: "place", name, reason: "unpriced" });
  return {
    region: "hokkaido",
    days: [
      // 住湯の川溫泉的一天，搭 6 趟（2026-11-26 Camilla 選甲：照實呈現，不為了讓通票贏而多排車程）。
      // 照每趟 ¥210 估算，一日券 ¥1,600 不划算；估算偏低是另一件事（Kanban）
      { dayIndex: 1, items: [
        ride(), place("函館朝市"),
        ride(), ticket("attr_HKD_002"),
        ride(), place("香雪園（見晴公園）"), ride(),
        ride(), place("金森紅磚倉庫"), ticket("attr_HKD_001"),
        ride(),
      ] },
      { dayIndex: 2, items: [] },
    ],
  };
}
