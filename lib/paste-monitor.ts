import { getStore } from "./limits";
import { PASTE_EVENTS, PENDING_LEFT, type PasteActions, type PasteEvent, type PasteRun, type PasteRunRow } from "./paste-monitor-labels";
export * from "./paste-monitor-labels";

/**
 * 貼上行程、截圖／PDF 匯入的上線監控（2026-12-11 Camilla 選乙：每次讀行程記一筆數字紀錄）。
 *
 * 為什麼要：離線評測（F12、貼上行程評測）量的是我們挑的題目；上線後碰到的是別人的行程與免費／付費金鑰輪流用，
 * 要知道「真的有人用時還準不準」。原本這些數字只印在 Vercel 執行紀錄，免費方案只留 1 小時。
 * 為什麼一次一筆、不只每天加總：用的人少，加總會把「讀壞的那一次」淹掉，看不出是哪種來源、哪種金鑰讀得差。
 *
 * 存法（跟回報問題同一個 Upstash，不加外部服務；隱私權聲明第三節有寫）：
 *  - `pmon`：依時間排的清單，每筆是 A 段（讀的時候的數字）的 JSON
 *  - `pm:<編號>`：雜湊表，B 段（使用者讀完之後做了什麼）的次數，規劃頁送來就加一
 * 都留 90 天。記帳失敗就算了，不能拖垮讀行程
 */
export const PASTE_MONITOR_KEEP_DAYS = 90;
const DAY = 86400;
const LIST_KEY = "pmon";
const actionsKey = (id: string) => `pm:${id}`;
/** 建立時放進雜湊表的記號：規劃頁送來的編號要有這個才收，亂編的編號不會長出新紀錄 */
const CREATED = "_";
/** 同一次讀行程，每種動作最多記幾次：一份行程最多 300 個項目（lib/paste/read.ts），多的是灌數字 */
const MAX_PER_EVENT = 300;

export async function recordPasteRun(run: PasteRun, now = new Date()): Promise<void> {
  const store = getStore();
  if (!store) return;
  const t = now.getTime();
  await Promise.all([
    store.zadd(LIST_KEY, t, JSON.stringify(run), t - PASTE_MONITOR_KEEP_DAYS * DAY * 1000, (PASTE_MONITOR_KEEP_DAYS + 1) * DAY),
    // 只有成功的才會有後續動作，其他的不用開雜湊表
    run.status === "ok" ? store.hincr(actionsKey(run.id), CREATED, PASTE_MONITOR_KEEP_DAYS * DAY) : undefined,
  ]).catch(() => undefined);
}

const ID = /^[0-9a-f-]{36}$/;

/** 規劃頁送來的動作。名稱不在清單、編號沒建立過、次數到頂就不記。回傳有沒有記 */
export async function recordPasteAction(id: string, event: string, n = 1): Promise<boolean> {
  if (!ID.test(id) || !(event in PASTE_EVENTS)) return false;
  const store = getStore();
  if (!store) return false;
  try {
    const h = await store.hgetall(actionsKey(id));
    if (!h[CREATED] || (h[event] ?? 0) >= MAX_PER_EVENT) return false;
    const ttl = PASTE_MONITOR_KEEP_DAYS * DAY;
    await store.hincr(actionsKey(id), event, ttl);
    // 走到結果時還剩幾筆黃：只記第一次走到結果時的數字
    if (event === "result" && !h.result && n > 0) await store.hincr(actionsKey(id), PENDING_LEFT, ttl, Math.min(n, MAX_PER_EVENT));
    return true;
  } catch {
    return false;
  }
}

/** /admin 用：最近 90 天，新的在前，最多 limit 筆，每筆附上使用者之後做了什麼 */
export async function latestPasteRuns(limit = 100, now = new Date()): Promise<PasteRunRow[]> {
  const store = getStore();
  if (!store) return [];
  const raw = await store.zlatest(LIST_KEY, now.getTime() - PASTE_MONITOR_KEEP_DAYS * DAY * 1000, limit);
  const runs = raw.flatMap(r => { try { return [JSON.parse(r) as PasteRun]; } catch { return []; } });
  const acts = await Promise.all(runs.map(r => (r.status === "ok" ? store.hgetall(actionsKey(r.id)).catch(() => ({})) : Promise.resolve({}))));
  return runs.map((r, i) => {
    const { [CREATED]: _c, ...actions } = acts[i] as Record<string, number>;
    void _c;
    return { ...r, actions: actions as PasteActions };
  });
}

export type { PasteEvent };
