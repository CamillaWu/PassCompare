import { getStore, today } from "./limits";
import type { FeedbackEntry } from "./feedback-labels";
export * from "./feedback-labels";

/**
 * 回報問題存在哪（2026-12-09 Camilla 選乙）：跟次數上限、埋點同一個 Upstash，一張依時間排的清單。
 * 不寄 email：要多接一家寄信服務、多一個金鑰，而且 Camilla 本來就會上 /admin 看埋點。
 * 隱私權聲明第三段寫明「只有站長看得到、保存 90 天」，這裡的數字改了那頁要一起改
 */
export const FEEDBACK_KEEP_DAYS = 90;
/** 每人每天幾次：正常人一天回報不會超過幾次，擋的是腳本灌爆 */
export const FEEDBACK_PER_PERSON = 5;
/** 全站每天幾次：就算換很多 IP 灌，一天最多也只多這些筆 */
export const FEEDBACK_SITE_DAILY = 100;

const LIST_KEY = "feedback";
const DAY = 86400;

export type FeedbackSave = "ok" | "too_many" | "unavailable";

/** 先記次數再存：超過上限就不存。Upstash 連不上回 unavailable，畫面請使用者改寄信 */
export async function saveFeedback(entry: FeedbackEntry, person: string, now = new Date()): Promise<FeedbackSave> {
  const store = getStore();
  if (!store) return "unavailable";
  try {
    const day = today(now);
    const [mine, all] = await Promise.all([store.incr(`fb:${day}:p:${person}`), store.incr(`fb:${day}:all`)]);
    if (mine > FEEDBACK_PER_PERSON || all > FEEDBACK_SITE_DAILY) return "too_many";
    const t = now.getTime();
    // 成員本身要獨一無二（同一秒兩筆一樣的內容也要都留），所以整筆 JSON 當成員、時間當分數
    await store.zadd(LIST_KEY, t, JSON.stringify(entry), t - FEEDBACK_KEEP_DAYS * DAY * 1000, (FEEDBACK_KEEP_DAYS + 1) * DAY);
    return "ok";
  } catch {
    return "unavailable";
  }
}

/** /admin 用：最近 90 天，新的在前 */
export async function latestFeedback(limit = 200, now = new Date()): Promise<FeedbackEntry[]> {
  const store = getStore();
  if (!store) return [];
  const rows = await store.zlatest(LIST_KEY, now.getTime() - FEEDBACK_KEEP_DAYS * DAY * 1000, limit);
  return rows.flatMap(r => { try { return [JSON.parse(r) as FeedbackEntry]; } catch { return []; } });
}
