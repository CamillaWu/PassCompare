/**
 * 住宿搜尋框：Google 地點類型 → 住宿的 kind（資料契約 v3.8 決定 42）。
 *
 * 為什麼要分：區域（すすきの、上野）的中心點可能在公園裡，拿來算交通時間不準，
 * 所以搜到區域時不直接用，先建議附近的車站（UJM D 站，Camilla 2026-11-26 提出）。
 * 順序有意義：飯店最優先（有些飯店也帶 point_of_interest），車站其次，區域再其次。
 */
export type LodgingKind = "hotel" | "station" | "area" | "place";

const HOTEL = ["lodging", "hotel", "hostel", "motel", "resort_hotel", "bed_and_breakfast", "guest_house", "inn", "japanese_inn", "campground"];
const STATION = ["train_station", "subway_station", "light_rail_station", "transit_station", "bus_station"];
const AREA = [
  "sublocality", "sublocality_level_1", "sublocality_level_2", "sublocality_level_3", "sublocality_level_4",
  "neighborhood", "locality", "administrative_area_level_1", "administrative_area_level_2",
  "administrative_area_level_3", "administrative_area_level_4", "postal_code", "colloquial_area", "political",
];

export function lodgingKind(types: string[] | undefined): LodgingKind {
  const t = new Set(types ?? []);
  if (HOTEL.some(x => t.has(x))) return "hotel";
  if (STATION.some(x => t.has(x))) return "station";
  if (AREA.some(x => t.has(x))) return "area";
  return "place";
}

/**
 * 附近車站去重：Google 常把同一站列兩筆（「首爾站」與「Seoul Station」、JR 與地鐵的上野），
 * 相距 250 公尺內當同一站，留排前面（較熱門）的。名稱不比，因為兩筆常是不同語言。
 */
export function dedupeStations<T extends { lat: number; lng: number }>(list: T[], max = 3, withinKm = 0.25): T[] {
  const out: T[] = [];
  for (const s of list) {
    if (out.some(o => km(o, s) < withinKm)) continue;
    out.push(s);
    if (out.length === max) break;
  }
  return out;
}

/** 兩點直線距離（公里）。這裡自己算，不引用 transport/legs，避免地點工具依賴交通模組 */
function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
