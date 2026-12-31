import type { ItineraryDay, SearchResults } from "../types/schema";
import { distM } from "../places/same-place";
import { findRegion, REGIONS } from "../regions";

export interface PopularCity {
  /** 分頁上顯示的名稱 */
  name: string;
  /** 拿去問 Google 的名稱 */
  query: string;
  center: { lat: number; lng: number };
}

/** 只有方位、看不出在哪裡的城市名。單拿「北部」去查，Google 回的全是台灣景點（2026-12-31 沖繩北部） */
const ONLY_DIRECTION = /^[東西南北中]部$/;

/**
 * 熱門景點要列哪些城市（規則 5.3）：行程裡出現的城市，照地區的城市順序；使用者剛搜的城市排最前面。
 * 行程空的就列第一個城市。有中心點的用城市清單；東京、大阪示範資料沒有城市清單，用地區中心
 */
export function popularCities(data: SearchResults, regionKey: string | undefined, itineraryDays: ItineraryDay[], focus?: { lat: number; lng: number }): PopularCity[] {
  const region = data.locationInfo.cityName;
  const list: PopularCity[] = data.cities.length
    ? data.cities.map(c => ({ name: c.cityName, query: ONLY_DIRECTION.test(c.cityName) ? region + c.cityName : c.cityName, center: c.center }))
    : (REGIONS.find(r => r.key === regionKey)?.centers.slice(0, 1) ?? []).map(center => ({ name: region, query: region, center }));
  const ticketCity = new Map<string, string | undefined>();
  for (const a of data.attractions) for (const t of a.ticketOptions) ticketCity.set(t.id, a.cityName);
  const used = new Set<string>();
  for (const d of itineraryDays) for (const i of d.items) {
    if (i.type === "ticket" && ticketCity.get(i.refId)) used.add(ticketCity.get(i.refId)!);
    if (i.type === "place" && i.reason !== "other_region" && i.lat !== undefined && i.lng !== undefined) {
      const near = [...list].sort((x, y) => distM({ lat: i.lat!, lng: i.lng! }, x.center) - distM({ lat: i.lat!, lng: i.lng! }, y.center))[0];
      // 別區的地點（多地區分頁，2026-12-09）：東京的地點不能把「離它最近的北海道城市」算成要查的城市。
      // 只排除確定在別區的；不在任何地區 30 公里內的（例如小樽）照舊算最近的城市
      const other = findRegion({ lat: i.lat!, lng: i.lng! });
      if (near && (!other || other.key === regionKey)) used.add(near.name);
    }
  }
  const picked = list.filter(c => used.has(c.name));
  // 使用者剛選的城市排最前面，再接行程裡的城市；不用限制幾個：畫面只查打開的那個（控制 Google 費用）
  const focused = focus ? [...list].sort((x, y) => distM(focus, x.center) - distM(focus, y.center))[0] : undefined;
  const ordered = focused ? [focused, ...picked.filter(c => c.name !== focused.name)] : picked;
  return ordered.length ? ordered : list.slice(0, 1);
}
