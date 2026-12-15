import { getStore, today } from "./limits";
import type { FailureReason, FailureRow, FailureService } from "./failure-labels";
export * from "./failure-labels";

/**
 * 外部服務失敗記帳（2026-12-07 Camilla 選乙）。
 *
 * 為什麼要自己記：Vercel 免費方案的執行紀錄只留 1 小時，朋友隔天才說「昨天壞了」就查不到；
 * 而且搜尋框、路線這些 API 出錯時回應碼照樣是 200，Vercel 上只看得到一排成功。
 * 所以每次失敗在 Upstash 記一筆「哪個服務、什麼原因、哪一天」的次數，/admin 看最近 7 天。
 *
 * 只記數字，不記行程內容、地點、IP（資安清單第 7 條：行程是個資）。
 * 原因只用固定的幾種（reason 型別），不把錯誤訊息原文當欄位，避免欄位無限長出來。
 * 記帳本身失敗（Upstash 連不上）就算了，不能讓記帳拖垮正常的回應。Upstash 連不上這件事本身記不進 Upstash，
 * 只會出現在 Vercel 的執行紀錄（下面的 console.log）
 */

/**
 * 打外部服務最多等多久（2026-12-10 Camilla 選乙時一起補的）。原本 Google、NAVITIME 都沒設，
 * 對方卡住就一直等到 Vercel 把整個函式中斷，使用者只看到轉圈、失敗也記不到。
 * 逾時不重試：這些服務每次都算配額或額度（Google 配額不能超、NAVITIME 每月 500 次）
 */
export const EXTERNAL_TIMEOUT_MS = 10000;
export const externalSignal = () => AbortSignal.timeout(EXTERNAL_TIMEOUT_MS);
/** catch 到的錯誤是逾時還是連不上 */
export const netReason = (e: unknown): FailureReason => (e instanceof Error && e.name === "TimeoutError" ? "timeout" : "network");

/** 留 8 天：/admin 看 7 天，多一天避免跨午夜時最舊那天剛好被刪 */
const KEEP_SECONDS = 8 * 86400;
const dayKey = (day: string) => `fail:${day}`;

export async function recordFailure(service: FailureService, reason: FailureReason): Promise<void> {
  console.log(JSON.stringify({ event: "service_failure", at: new Date().toISOString(), service, reason }));
  const store = getStore();
  if (!store) return;
  await store.hincr(dayKey(today()), `${service}:${reason}`, KEEP_SECONDS).catch(() => undefined);
}

/** 最近 days 天（今天在最前面），每種「服務＋原因」每天幾次。沒有任何失敗的種類不列 */
export async function failureSummary(days = 7, now = new Date()): Promise<{ days: string[]; rows: FailureRow[] }> {
  const dates = Array.from({ length: days }, (_, i) => today(new Date(now.getTime() - i * 86400000)));
  const store = getStore();
  if (!store) return { days: dates, rows: [] };
  const perDay = await Promise.all(dates.map(d => store.hgetall(dayKey(d))));
  const fields = [...new Set(perDay.flatMap(h => Object.keys(h)))].sort();
  const rows = fields.map(f => {
    const [service, reason] = f.split(":");
    return { service, reason, counts: perDay.map(h => h[f] ?? 0) };
  });
  return { days: dates, rows };
}
