import type { Attraction } from "../types/schema";
import { attractionAliases } from "../algorithm/name-match";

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
  return attractions
    .filter(a => a.location && distM(place, a.location) <= NEAR_M)
    .find(a => [a.name, ...attractionAliases(a)].some(n => similar(place.name, n) >= SIMILAR));
}

/** Google Maps 網址：用地點 ID 組，不呼叫 API、免費（PRD 4.2） */
export const googleMapsUrl = (p: { id: string; name: string }) =>
  `https://www.google.com/maps/search/?api=1&${new URLSearchParams({ query: p.name, query_place_id: p.id })}`;
