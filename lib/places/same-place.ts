import type { Attraction, SearchResults } from "../types/schema";
import { attractionAliases } from "../algorithm/name-match";
import { coverageLabel } from "../recommend/pass-picks";
import { amountText } from "../money";

/**
 * 是不是同一個地方（F10，2026-11-25，函館 10/10）：地點 ID 相同，或 300 公尺內、名稱像、主要類型相容。
 * 跟 scripts/places-lib.mjs 同一套規則；這裡給產品用（C 站 C2：Google 熱門景點對到我們的景點）。
 */
export const NEAR_M = 300;
export const SIMILAR = 0.5;

export interface GooglePlace { id: string; name: string; lat: number; lng: number; primaryType?: string }

export function distM(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const r = (d: number) => (d * Math.PI) / 180;
  const dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

const norm = (s: string) => s.normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").replace(/^(函館市?|旧|舊)/, "").toLowerCase();

/** 名稱像不像：包含就算像；不然算兩字一組重疊的比例，分母用比較長的（短的會把「湯の川温泉」對成飯店） */
export function similar(a: string, b: string): number {
  const x = norm(a), y = norm(b);
  if (!x || !y) return 0;
  if (x.includes(y) || y.includes(x)) return 1;
  const grams = (t: string) => { const g = new Set<string>(); for (let i = 0; i + 1 < t.length; i++) g.add(t.slice(i, i + 2)); return g; };
  const gx = grams(x), gy = grams(y);
  let hit = 0;
  for (const g of gx) if (gy.has(g)) hit++;
  return hit / Math.max(gx.size || 1, gy.size || 1);
}

/** 餐飲、商店跟觀光設施不是同一個地方（店開在五稜郭塔裡，距離近、名稱又像） */
const FOOD_SHOP = /restaurant|cafe|food|bakery|bar$|meal_|store|shop/;
const kind = (t?: string) => (!t ? "unknown" : FOOD_SHOP.test(t) ? "food_shop" : "other");
export const compatible = (a?: string, b?: string) => kind(a) === "unknown" || kind(b) === "unknown" || kind(a) === kind(b);

export function samePlace(a: GooglePlace, b: GooglePlace): boolean {
  return a.id === b.id || (compatible(a.primaryType, b.primaryType) && distM(a, b) <= NEAR_M && similar(a.name, b.name) >= SIMILAR);
}

/** Google 的地點對到我們的景點（我們的景點沒有地點 ID，用距離＋名稱或別名；我們沒存類型，所以不比類型） */
export function matchAttraction(place: GooglePlace, attractions: Attraction[]): Attraction | undefined {
  const near = attractions
    .filter(a => a.location && distM(place, a.location) <= NEAR_M)
    .find(a => [a.name, ...attractionAliases(a)].some(n => similar(place.name, n) >= SIMILAR));
  if (near) return near;
  return matchAttractionByName(place.name, attractions.filter(a => !a.location));
}

/**
 * 只比名稱：要互相包含（「東京晴空塔」⊂「東京晴空塔 (Tokyo Skytree)」）、至少 3 個字，而且只對到一個才算，
 * 避免「東京」這種短名稱亂對。給沒有座標的景點（東京、大阪示範資料）、或地點沒有座標時用
 */
export function matchAttractionByName(name: string, attractions: Attraction[]): Attraction | undefined {
  const byName = attractions.filter(a => [a.name, ...attractionAliases(a)]
    .some(n => Math.min(norm(n).length, norm(name).length) >= 3 && similar(name, n) === 1));
  return byName.length === 1 ? byName[0] : undefined;
}

/** Google Maps 網址：用地點 ID 組，不呼叫 API、免費（PRD 4.2） */
export const googleMapsUrl = (p: { id: string; name: string }) =>
  `https://www.google.com/maps/search/?api=1&${new URLSearchParams({ query: p.name, query_place_id: p.id })}`;

/** 去這個地點常會用到哪個景點的票（v3.6，決定 40）：只提示，不自動加 */
export function servingAttraction(placeId: string | undefined, attractions: Attraction[]): Attraction | undefined {
  if (!placeId) return undefined;
  return attractions.find(a => a.ticketOptions.length > 0 && (a.servesPlaces ?? []).some(p => p.placeId === placeId));
}

/** 提示文字：「可搭函館山纜車前往・門票 ¥1,800・○○券涵蓋」 */
export function servingHint(data: SearchResults, a: Attraction): { text: string; ticketId: string } {
  const t = [...a.ticketOptions].sort((x, y) => x.price - y.price)[0];
  const label = coverageLabel(data, a);
  const name = a.name.replace(/\s*\(.*\)$/, "");
  const sym = data.locationInfo.currencySymbol;
  return { text: `可搭${name}前往・門票 ${sym}${amountText(t.price)}${label ? `・${label}` : ""}`, ticketId: t.id };
}

/**
 * 景點的官網（2026-11-27 Camilla 選甲：標題一律連 Google Maps，同一個位置永遠代表同一件事；
 * 有官網的另外在價格後面放小字「官網 ↗」）。官網欄位優先；沒有就用門票資料來自官方頁面的那一頁（來源名稱寫「官方」「官網」）
 */
export function attractionLink(a: Attraction): { url: string; label: "官網" } | undefined {
  if (a.officialWebsite) return { url: a.officialWebsite, label: "官網" };
  const prov = [...a.ticketOptions].sort((x, y) => x.price - y.price)[0]?.provenance;
  if (prov && /官方|官網/.test(prov.source_name)) return { url: prov.source_url, label: "官網" };
  return undefined;
}

/** 沒有地點 ID 時（我們自己的景點資料）：用名稱查 Google Maps，不呼叫 API、免費 */
export const googleMapsSearchUrl = (name: string) =>
  `https://www.google.com/maps/search/?api=1&${new URLSearchParams({ query: name })}`;
