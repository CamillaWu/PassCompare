import type { StayKind } from "../types/schema";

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
 * 是不是餐飲、商店（2026-12-02 Camilla 選「要擋」）：是的話不對門票，加成價格未查的地點。
 * 起因：搜「札幌電視塔」時第二筆是「札幌電視塔禮品店」，名稱包含景點名，以前會被加成電視塔門票。
 * 只看「有餐飲／商店類型」會誤擋：Google 實測五稜郭塔帶 store、白色戀人公園帶 food_store，
 * 所以要「沒有任何觀光類型」才算。少對到一張門票是少算，比多算保守（CLAUDE.md 規則 3）
 */
const FOOD_SHOP = /restaurant|cafe|food|bakery|bar$|meal_|store|shop/;
const SIGHT = new Set([
  "tourist_attraction", "museum", "observation_deck", "amusement_park", "aquarium", "zoo", "art_gallery",
  "historical_landmark", "historical_place", "national_park", "park", "botanical_garden", "garden", "water_park",
  "cultural_landmark", "monument", "castle", "planetarium", "spa", "public_bath", "ferris_wheel", "cable_car",
]);
export function isFoodOrShop(types: string[] | undefined): boolean {
  const t = types ?? [];
  return t.some(x => FOOD_SHOP.test(x)) && !t.some(x => SIGHT.has(x));
}

/** 坐下來吃一餐的種類：restaurant 也包含 japanese_restaurant 這類。meal_takeaway、bakery 多半外帶，不算 */
const MEAL = /restaurant|^cafe$|^coffee_shop$|^food_court$/;
/** Google 把摩天輪、觀景台、纜車、室內遊戲場也標成樂園（amusement_park），這些不會玩一整天 */
const NOT_FULL_DAY = ["ferris_wheel", "observation_deck", "cable_car", "playground", "indoor_playground", "amusement_center", "video_arcade"];
/**
 * 自己搜的地點待多久的級別（規則 3.5 第 3 層，決定 120，2026-12-30 Camilla 問「使用者自己搜尋的景點怎麼辦」）。
 * types 選地點時本來就會查，不多花錢。商店、車站、飯店不算：博物館商店、樂園飯店不是去參觀的
 */
export function stayKindOf(types: string[] | undefined): StayKind | undefined {
  const t = new Set(types ?? []);
  // 餐廳、咖啡店（規則 3.6）：要先於下面的「餐飲商店不算」。便利商店、超市也帶 food，不看 food，免得去買東西被當成吃過午餐
  if (isFoodOrShop(types) && !["hotel", "station"].includes(lodgingKind(types)) && (types ?? []).some(x => MEAL.test(x))) return "meal";
  if (t.has("gift_shop") || isFoodOrShop(types) || ["hotel", "station"].includes(lodgingKind(types))) return undefined;
  const any = (xs: string[]) => xs.some(x => t.has(x));
  if (any(["amusement_park", "water_park", "ski_resort"]) && !any(NOT_FULL_DAY)) return "full_day";
  if (any(["zoo", "aquarium", "wildlife_park"])) return "half_day";
  if (any(["museum", "art_gallery", "art_museum", "history_museum"])) return "museum";
  return undefined;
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
