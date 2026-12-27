import { getMockData } from "./mock/data";
import { REGIONS, findRegion } from "./regions";
import { normalizeName, attractionAliases } from "./algorithm/name-match";
import type { GooglePlace } from "./places/same-place";
import { distanceKm } from "./transport/legs";

/**
 * Google 地圖配額用完時降級（PRD 4.2「每日配額設在免費額度內，超過就降級但還能用」，2026-11-26）。
 *
 * 配額是 Camilla 在 Google Cloud 主控台設的硬上限：超過 Google 直接拒絕、不收費。
 * 這裡把拒絕變成「還能用的退路」，不讓畫面壞掉：
 *   - 搜尋框、熱門景點：改用示範資料裡的地點（id 前面加 demo-，details 不查 Google 就能回答）
 *   - 交通路段：回 unavailable，引擎本來就會改用每趟估算
 *   - 冷門地區：排隊只用地點詳情本來就查到的地址（不多查 Google）；讀取用 Claude 搜尋＋官網，不吃這裡的配額
 * 回應裡加 degraded，畫面可以據此顯示一句說明（文字在 DEGRADED.message）。
 */
export const DEGRADED = {
  reason: "quota" as const,
  message: "今天的地圖查詢量用完了，先用示範地點與每趟車資估算；明天會恢復",
};

/**
 * NAVITIME（日本的路線）用完時的說明（Camilla 同意，2026-12-07）。
 * RapidAPI 免費方案是每月 500 次的額度，不是每天：沿用 DEGRADED 的「明天會恢復」會誤導使用者。
 * 只影響路線，搜尋框照常，所以也不提示範地點。
 */
export const DEGRADED_NAVITIME = {
  reason: "quota" as const,
  message: "本月的路線查詢量用完了，先用景點官網寫的到達路線與每趟車資估算",
};

/** NAVITIME 額度還有、只是查太快，等過再試還是被擋（規則 6.17）。不能說「本月用完」：重新整理就可能查到 */
export const DEGRADED_NAVITIME_BUSY = {
  reason: "busy" as const,
  message: "日本路線查詢太忙，有幾段先用估算；晚點重新整理會再查",
};

/**
 * 同一個人（IP）今天查太多次（程式審查 中2，lib/limits.ts 的 PERSON_DAILY）。
 * 另外一句話：DEGRADED 說的是「全站今天的配額用完」，這裡是只有這個人被暫停，其他人照常
 */
export const DEGRADED_PERSON = {
  reason: "per_person",
  message: "你今天查詢的次數太多，先暫停一下；明天會恢復。已經加進行程的地點照常比價",
} as const;

/**
 * Google 這個月的免費額度快到了（規則 6.16，lib/limits.ts GOOGLE_MONTHLY）：程式自己停，不是 Google 擋。
 * 跟 DEGRADED 分開寫：那句說「明天會恢復」，這裡要到下個月
 */
export const DEGRADED_MONTHLY = {
  reason: "monthly",
  message: "這個月的地圖查詢量用完了，先用示範地點與每趟車資估算；下個月會恢復",
} as const;

/** 記帳（Upstash）連不上：不知道用了多少，先不打 Google（規則 6.16，2026-12-22 Camilla 選甲） */
export const DEGRADED_STORE = {
  reason: "store",
  message: "地圖查詢暫時停用，先用示範地點與每趟車資估算；請稍後再試",
} as const;

/** 每月煞車沒放行時，回哪一句說明：到了是「下個月恢復」，記帳連不上是「稍後再試」 */
export const brakeDegraded = (can: "used_up" | "unavailable") => (can === "used_up" ? DEGRADED_MONTHLY : DEGRADED_STORE);

/** Google 各 API 表示「配額用完」的方式不同：Places、Routes 用 HTTP 429／RESOURCE_EXHAUSTED，Geocoding 用 status 字串 */
// 只寫出這裡會讀到的欄位：回應的其他內容不管，也可能整個不是物件（所以每層都用 ?.）
type QuotaErrorBody = { error?: { status?: string }; status?: string } | null | undefined;
export function isQuotaError(httpStatus: number, json: QuotaErrorBody): boolean {
  return httpStatus === 429
    || json?.error?.status === "RESOURCE_EXHAUSTED"
    || json?.status === "OVER_QUERY_LIMIT"
    || json?.status === "OVER_DAILY_LIMIT";
}

/** 示範資料裡的所有景點，帶地區 */
function demoPlaces() {
  return REGIONS.flatMap(r => getMockData(r.key).attractions
    .filter(a => a.location)
    .map(a => ({ a, region: r })));
}

export const DEMO_PREFIX = "demo-";

/** 搜尋框退路：名稱或別名包含輸入文字的示範地點，最多 5 個 */
export function demoSuggestions(input: string) {
  const q = normalizeName(input);
  return demoPlaces()
    .filter(({ a }) => [a.name, ...attractionAliases(a)].some(n => normalizeName(n).includes(q)))
    .slice(0, 5)
    .map(({ a, region }) => ({ placeId: `${DEMO_PREFIX}${a.id}`, mainText: a.name, secondaryText: `${region.name}（示範地點）` }));
}

/** details 退路：示範地點不查 Google */
export function demoDetails(placeId: string) {
  const hit = demoPlaces().find(({ a }) => `${DEMO_PREFIX}${a.id}` === placeId);
  if (!hit) return null;
  const at = { lat: hit.a.location!.lat, lng: hit.a.location!.lng };
  const region = findRegion(at);
  return { found: true, ...at, region: region ? { key: region.key, name: region.name } : null };
}

/** 熱門景點退路：這個城市附近（30 公里）示範資料裡的景點，熱門的排前面 */
export function demoPopular(center: { lat: number; lng: number }): GooglePlace[] {
  const region = findRegion(center);
  if (!region) return [];
  return getMockData(region.key).attractions
    .filter(a => a.location && distanceKm(a.location, center) <= 30)
    .sort((x, y) => Number(!!y.isPopular) - Number(!!x.isPopular))
    .slice(0, 10)
    .map(a => ({ id: `${DEMO_PREFIX}${a.id}`, name: a.name, lat: a.location!.lat, lng: a.location!.lng }));
}
