/**
 * Google 地點資料共用：搜尋、判斷是不是同一個地方（景點召回率、條款名稱對景點共用）
 * Google 條款只允許永久存地點 ID（PRD 4.2，2026-11-25）：呼叫端存檔只能存地點 ID
 */
import { readFileSync } from "node:fs";

export const KEY = readFileSync(".env.local", "utf8").match(/^GOOGLE_MAPS_API_KEY=(.+)$/m)?.[1]?.trim();
if (!KEY) throw new Error("找不到 GOOGLE_MAPS_API_KEY");

// ───────── 每月免費額度的記帳（2026-12-12 程式審查 高2） ─────────
// 為什麼：網站打 Google 文字搜尋前會先記一次（lib/limits.ts gsearchTake），每月 4,800／950 次就停，離免費額度只留 200／50 次。
// 這裡的評測腳本用同一把金鑰，以前不記數；跑幾次評測加上網站的用量就可能超過免費額度被收費（Camilla：絕對不能超過）。
// 所以腳本也記在同一個 Upstash 計數上：先記再打，超過就停。數字要跟 lib/limits.ts 的 GSEARCH_MONTHLY 一樣（驗收題會對）
export const GSEARCH_MONTHLY = { paste: 4800, popular: 950 };
const env = name => readFileSync(".env.local", "utf8").match(new RegExp(`^${name}=(.+)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "");
const STORE_URL = env("UPSTASH_REDIS_REST_URL") ?? env("KV_REST_API_URL");
const STORE_TOKEN = env("UPSTASH_REDIS_REST_TOKEN") ?? env("KV_REST_API_TOKEN");
/** 這次搜尋算哪一種計費：只要 ID 是免費的不用記；含評論數、評分是最貴那級（每月 1,000 免費）；其他是一般級（每月 5,000 免費） */
export function gsearchKind(fields) {
  const list = fields.split(",").map(f => f.trim()).filter(f => f && f !== "nextPageToken");
  if (list.every(f => f === "places.id")) return null;
  return list.some(f => /userRatingCount|rating|reviews|regularOpeningHours|priceLevel/.test(f)) ? "popular" : "paste";
}
/** 跟網站同一個鍵（gsearch:YYYY-MM:種類，台灣時間的月份）。回傳記完之後本月第幾次 */
async function takeMonthly(kind) {
  if (!STORE_URL || !STORE_TOKEN) {
    throw new Error("找不到 Upstash 設定，不打 Google：這支腳本會用到要計費的文字搜尋，必須跟網站記在同一本帳上。" +
      "請把 Vercel 上的 KV_REST_API_URL、KV_REST_API_TOKEN 兩行加進 .env.local（Vercel 專案 → Settings → Environment Variables）");
  }
  const month = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date()).slice(0, 7);
  const key = `gsearch:${month}:${kind}`;
  const r = await fetch(`${STORE_URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${STORE_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify([["INCR", key], ["EXPIRE", key, 40 * 86400]]),
  });
  if (!r.ok) throw new Error(`記帳的 Upstash 連不上（HTTP ${r.status}），不打 Google`);
  const used = Number((await r.json())[0]?.result);
  if (!(used <= GSEARCH_MONTHLY[kind])) throw new Error(`這個月的 Google 文字搜尋（${kind === "popular" ? "含評論數" : "一般"}）已經用到 ${used} 次，超過 ${GSEARCH_MONTHLY[kind]} 的煞車，停止。下個月再跑`);
  return used;
}

// ───────── Google 其他服務的每月煞車（2026-12-22 規則 6.16） ─────────
// 網站的自動建議、地點詳情、附近車站、地址轉座標、路線也有全站每月煞車（lib/limits.ts GOOGLE_MONTHLY），
// 腳本打同一種 Google 服務時要記在同一個計數上，不然腳本加網站可能超過免費額度。數字要跟網站一樣（驗收題會對）
export const GOOGLE_MONTHLY = { autocomplete: 9500, details: 9500, stations: 4750, geocode: 9500, routes: 9500 };
/** 跟網站同一個鍵（gmonth:YYYY-MM:種類）。先記再打，超過就丟錯誤停下 */
export async function takeGoogle(kind) {
  if (!STORE_URL || !STORE_TOKEN) throw new Error("找不到 Upstash 設定，不打 Google：請把 Vercel 上的 KV_REST_API_URL、KV_REST_API_TOKEN 加進 .env.local");
  const month = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date()).slice(0, 7);
  const key = `gmonth:${month}:${kind}`;
  const r = await fetch(`${STORE_URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${STORE_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify([["INCR", key], ["EXPIRE", key, 40 * 86400]]),
  });
  if (!r.ok) throw new Error(`記帳的 Upstash 連不上（HTTP ${r.status}），不打 Google`);
  const used = Number((await r.json())[0]?.result);
  if (!(used <= GOOGLE_MONTHLY[kind])) throw new Error(`這個月的 Google ${kind} 已經用到 ${used} 次，超過 ${GOOGLE_MONTHLY[kind]} 次的煞車，停止`);
  return used;
}

let announced = false;

export async function searchText(body, fields) {
  const kind = gsearchKind(fields);
  if (kind) {
    const used = await takeMonthly(kind);
    if (!announced) { announced = true; console.error(`Google 文字搜尋（${kind === "popular" ? "含評論數" : "一般"}）本月已用 ${used}／${GSEARCH_MONTHLY[kind]} 次，這支腳本每搜一次都會記帳`); }
  }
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

