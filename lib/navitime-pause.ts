import { getStore } from "./limits";

/**
 * NAVITIME 額度用完就先停（丙，2026-12-08 Camilla 選）。
 *
 * 為什麼：RapidAPI 免費方案每月 500 次，用完回 429。以前程式不知道「已經用完」，每段路照打一次，
 * 2026-12-08 一天就被擋了 200 多次：不扣額度，但每次都多等一趟網路、/admin 的數字也看不出真正用了多少。
 * 收到一次「額度用完」的 429（只是查太快的不算，見 lib/transport/navitime-429.ts）就在 Upstash 記一筆，之後直接回「本月用完」，路段改用每趟估算（跟真的被擋一樣的退路）。
 *
 * 為什麼停 12 小時、不是停到月底：RapidAPI 的額度期間從訂閱那一刻起算（官方 FAQ 寫每日額度是這樣，
 * 每月的沒寫但看起來同一套），不是每月 1 號，所以算不出「本月」何時結束。
 * 停 12 小時後讓一次真的打出去試試：還在用完就再停 12 小時，一天最多浪費 2 次；額度恢復了最晚半天就會用回來。
 * 記帳連不上（Upstash 掛了）就當作沒停，照常查，不能因為記帳壞掉讓路線全變估算。
 */

// 2026-12-28 換了名字（原本 navitime:paused）：舊記號可能是「只是查太快」誤判留下的，換名就不會再被它擋 12 小時
const KEY = "navitime:quota-paused";
export const NAVITIME_PAUSE_SECONDS = 12 * 3600;

export async function navitimePaused(): Promise<boolean> {
  const store = getStore();
  if (!store) return false;
  return (await store.get(KEY).catch(() => 0)) > 0;
}

export async function pauseNavitime(): Promise<void> {
  const store = getStore();
  if (!store) return;
  await store.incr(KEY, NAVITIME_PAUSE_SECONDS).catch(() => undefined);
}
