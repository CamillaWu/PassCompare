import { getStore, today } from "./limits";
import { CLIENT_EVENTS, type CallService, type TrackSummary } from "./track-labels";
export * from "./track-labels";

/**
 * 埋點記帳（2026-12-08 Camilla 選甲）：每件事每天一個次數，存在跟失敗記帳同一個 Upstash。
 * 不選 Vercel Web Analytics：免費方案不能送自訂事件；不選 PostHog：4 位主持式受測者用不到漏斗圖，
 * 還要多一個第三方、關掉自動抓取才不會記到行程內容。
 *
 * 只記次數，不記人、IP、行程內容。所以看不到「某一個人」走了哪幾步，只看得到每步有幾次；
 * 每個人的路徑靠主持人現場觀察。
 * 記帳失敗（Upstash 連不上）就算了，不能拖垮正常回應。
 */

/** 留 120 天：真人測試會拖幾個禮拜，看完再決定要不要換工具 */
const KEEP_SECONDS = 120 * 86400;
const dayKey = (day: string) => `ev:${day}`;

async function bump(field: string): Promise<void> {
  const store = getStore();
  if (!store) return;
  await store.hincr(dayKey(today()), field, KEEP_SECONDS).catch(() => undefined);
}

/** 瀏覽器送來的事件：不在固定清單裡就不記 */
export async function recordClientEvent(name: string): Promise<boolean> {
  if (!CLIENT_EVENTS.includes(name)) return false;
  await bump(name);
  return true;
}

/** 伺服器真的打出去一次外部服務就記一次（成功失敗都算，因為都花了配額） */
export async function recordCall(service: CallService): Promise<void> {
  await bump(`call:${service}`);
}

/** 最近 days 天（今天在最前面），每個事件每天幾次。沒發生過的事件不列 */
export async function trackSummary(days = 30, now = new Date()): Promise<TrackSummary> {
  const dates = Array.from({ length: days }, (_, i) => today(new Date(now.getTime() - i * 86400000)));
  const store = getStore();
  if (!store) return { days: dates, counts: {} };
  const perDay = await Promise.all(dates.map(d => store.hgetall(dayKey(d))));
  const counts: Record<string, number[]> = {};
  for (const f of new Set(perDay.flatMap(h => Object.keys(h)))) counts[f] = perDay.map(h => h[f] ?? 0);
  return { days: dates, counts };
}
