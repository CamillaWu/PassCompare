/**
 * Google 地點資料共用：搜尋、判斷是不是同一個地方（景點召回率、條款名稱對景點共用）
 * Google 條款只允許永久存地點 ID（PRD 4.2，2026-11-25）：呼叫端存檔只能存地點 ID
 */
import { readFileSync } from "node:fs";

export const KEY = readFileSync(".env.local", "utf8").match(/^GOOGLE_MAPS_API_KEY=(.+)$/m)?.[1]?.trim();
if (!KEY) throw new Error("找不到 GOOGLE_MAPS_API_KEY");

export async function searchText(body, fields) {
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": fields },
    body: JSON.stringify(body),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`HTTP ${r.status}: ${j.error?.message}`);
  return j;
}

// 函館附近（含大沼）的範圍，避免查到別的城市的同名地點
export const BIAS = { circle: { center: { latitude: 41.85, longitude: 140.73 }, radius: 30000 } };

// ───────── 同一個地方：ID 相同，或距離很近而且名稱像（第一輪發現同一景點有好幾個地點 ID） ─────────
export const NEAR_M = 300, SIMILAR = 0.5;
export function distM(a, b) {
  const r = d => d * Math.PI / 180, dLa = r(b.latitude - a.latitude), dLo = r(b.longitude - a.longitude);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.latitude)) * Math.cos(r(b.latitude)) * Math.sin(dLo / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}
export const normName = s => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").replace(/^(函館市?|旧|舊)/, "").toLowerCase();
export function similar(a, b) {
  const x = normName(a), y = normName(b);
  if (!x || !y) return 0;
  if (x.includes(y) || y.includes(x)) return 1;
  // 分母用比較長的那個：第一版用短的，「湯の川温泉」對「湯の川観光ホテル祥苑」被算成像（2026-11-25）
  const grams = t => { const g = new Set(); for (let i = 0; i + 1 < t.length; i++) g.add(t.slice(i, i + 2)); return g; };
  const gx = grams(x), gy = grams(y); let hit = 0; for (const g of gx) if (gy.has(g)) hit++;
  return hit / Math.max(gx.size || 1, gy.size || 1);
}
/** 餐飲、商店跟觀光設施類型不同就不是同一個地方：「五島軒 函館カレー EXPRESS 五稜郭タワー店」開在五稜郭塔裡，距離近、名稱又包含「五稜郭タワー」（2026-11-25） */
const FOOD_SHOP = /restaurant|cafe|food|bakery|bar$|meal_|store|shop/;
// 看主要類型（primaryType）：五稜郭塔的 types 裡也有商店、餐廳（塔裡有店），只看 types 會把塔也當成餐飲
const kind = p => !p.primaryType ? "unknown" : FOOD_SHOP.test(p.primaryType) ? "food_shop" : "other";
export const compatible = (p, q) => kind(p) === "unknown" || kind(q) === "unknown" || kind(p) === kind(q);
export const samePlace = (p, q) => p.id === q.id || (!!p.location && !!q.location && compatible(p, q) && distM(p.location, q.location) <= NEAR_M && similar(p.displayName?.text, q.displayName?.text) >= SIMILAR);

/** 景點分類別查詢（召回率第二輪；2026-11-25 加美術館、博物館：條款名稱測試發現北海道立函館美術館不在清單） */
export const CATEGORIES = ["函館 観光スポット", "函館 温泉", "函館 市場 朝市", "函館 神社 寺院 教会 修道院", "函館 公園 自然 景勝地", "函館 近郊 観光 大沼", "函館 美術館 博物館 記念館"];
export const isGolden = (p, g) => g.ids.includes(p.id) || g.locs.some((loc, i) => loc && p.location && distM(loc, p.location) <= NEAR_M && similar(g.names[i], p.displayName?.text) >= SIMILAR);

export async function searchAll(lang, q, fields) {
  const results = [];
  let pageToken;
  for (let page = 0; page < 3; page++) {
    const j = await searchText({ textQuery: q, languageCode: lang, pageSize: 20, locationBias: BIAS, ...(pageToken ? { pageToken } : {}) }, fields + ",nextPageToken");
    results.push(...(j.places ?? []));
    pageToken = j.nextPageToken;
    if (!pageToken) break;
  }
  return results;
}

