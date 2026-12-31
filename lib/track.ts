import { getStore, today } from "./limits";
import { CLIENT_EVENTS, MAX_TAB_FIELDS, SID_RE, STEP_BITS, TIMED_STEPS, type CallService, type Step, type TabSession, type TrackSummary } from "./track-labels";
import { OWN_PREFIX } from "./track-own";
export * from "./track-labels";

/**
 * 埋點記帳（2026-12-08 Camilla 選甲）：每件事每天一個次數，存在跟失敗記帳同一個 Upstash。
 * 不選 Vercel Web Analytics：免費方案不能送自訂事件；不選 PostHog：4 位主持式受測者用不到漏斗圖，
 * 還要多一個第三方、關掉自動抓取才不會記到行程內容。
 *
 * 2026-12-19 Camilla 選乙（規則 7.6～7.8）：漏斗每步再帶一個只活在這個分頁的隨機編號，
 * 才算得出「同一個分頁」的轉換率與卡點；仍不記人、IP、行程內容，認不出同一個人隔天回來。
 * 記帳失敗（Upstash 連不上）就算了，不能拖垮正常回應。
 */

/**
 * 留 400 天（約 13 個月，規則 7.7）：業界習慣，才比得到去年同一個月。
 * 一天只有幾 KB，13 個月也才幾 MB，Upstash 免費版 250 MB 放得下（2026-12-19 前是 120 天）
 */
export const TRACK_KEEP_DAYS = 400;
const KEEP_SECONDS = TRACK_KEEP_DAYS * 86400;
const dayKey = (day: string) => `ev:${day}`;
const tabKey = (day: string) => `fs:${day}`;
/** 分頁走到超過 6 小時的不算時間（開著分頁過夜），免得一筆把中位數之外的東西也弄亂 */
const MAX_SEC = 6 * 3600;

async function bump(field: string): Promise<void> {
  const store = getStore();
  if (!store) return;
  await store.hincr(dayKey(today()), field, KEEP_SECONDS).catch(() => undefined);
}

/**
 * 漏斗一步的分頁紀錄（規則 7.6）。欄位：編號＝走到哪幾步（位元相加）、編號:n／編號:w＝窄／寬螢幕、
 * 編號:t:步驟＝從第一次送埋點到這一步幾秒
 */
async function recordTab(step: Step | "result_sample", sid: string, dev: string | undefined, sec: number): Promise<void> {
  const store = getStore();
  if (!store) return;
  const key = tabKey(today());
  try {
    const { has, len } = await store.hhasLen(key, sid);
    // 今天沒出現過的新分頁，表滿了就不收（舊分頁的下一步照收，不然漏斗會斷在一半）
    if (!has && len >= MAX_TAB_FIELDS) { await bump("tabs:capped"); return; }
    const fields: Record<string, number> = { [sid]: STEP_BITS[step] };
    if (dev === "n" || dev === "w") fields[`${sid}:${dev}`] = 1;
    if ((TIMED_STEPS as string[]).includes(step) && Number.isFinite(sec) && sec >= 0 && sec <= MAX_SEC) fields[`${sid}:t:${step}`] = Math.round(sec);
    await store.hincrMany(key, fields, KEEP_SECONDS);
  } catch { /* 記帳失敗不影響使用 */ }
}

/**
 * 瀏覽器送來的事件：「名稱」或「名稱|分頁編號|n或w|秒數」。名稱不在固定清單裡就整筆不記；
 * 編號格式不對就只記次數、不記分頁（舊版頁面送的沒有編號，照舊收）。
 * 自己人（規則 7.11）：伺服器認出來的（own）或瀏覽器自己加了 own: 的，次數記在 own:名稱、不記分頁，
 * 所以漏斗、每天的小漏斗、次數表都不用另外過濾
 */
export async function recordClientEvent(raw: string, own = false): Promise<boolean> {
  const marked = raw.startsWith(OWN_PREFIX);
  const [name, sid, dev, sec] = (marked ? raw.slice(OWN_PREFIX.length) : raw).split("|");
  if (!CLIENT_EVENTS.includes(name)) return false;
  if (own || marked) { await bump(OWN_PREFIX + name); return true; }
  await bump(name);
  const step = name.startsWith("step:") ? (name.slice(5) as Step | "result_sample") : undefined;
  if (step && step in STEP_BITS && sid && SID_RE.test(sid)) await recordTab(step, sid, dev, Number(sec));
  return true;
}

/** 伺服器真的打出去一次外部服務就記一次（成功失敗都算，因為都花了配額） */
export async function recordCall(service: CallService): Promise<void> {
  await bump(`call:${service}`);
}

/**
 * 把每天的分頁紀錄解開、跨日合併（規則 7.8：跨過半夜的分頁算同一個）。perDay[0] 是今天。
 * 同一個編號在兩天都出現時，步驟取聯集、時間取有的那個、第一次出現取比較早的那天
 */
export function decodeTabs(perDay: Record<string, number>[]): TabSession[] {
  const byId = new Map<string, { day: number; bits: number; n: number; w: number; sec: Partial<Record<Step, number>> }>();
  perDay.forEach((h, day) => {
    for (const [field, v] of Object.entries(h)) {
      const [sid, kind, step] = field.split(":");
      if (!SID_RE.test(sid)) continue;
      const s = byId.get(sid) ?? { day, bits: 0, n: 0, w: 0, sec: {} };
      s.day = Math.max(s.day, day);
      if (kind === undefined) s.bits |= v;
      else if (kind === "n") s.n += v;
      else if (kind === "w") s.w += v;
      else if (kind === "t" && (TIMED_STEPS as string[]).includes(step)) s.sec[step as Step] ??= v;
      byId.set(sid, s);
    }
  });
  const names = Object.keys(STEP_BITS) as (Step | "result_sample")[];
  return [...byId.values()].map(s => ({
    day: s.day,
    steps: names.filter(n => s.bits & STEP_BITS[n]),
    // 同一個分頁可能轉過手機方向：哪種送得多就算哪種
    narrow: s.n > s.w,
    sec: s.sec,
  }));
}

/** 最近 days 天（今天在最前面），每個事件每天幾次，加上分頁紀錄。最多 400 天 */
export async function trackSummary(days = 30, now = new Date()): Promise<TrackSummary> {
  const n = Math.min(Math.max(1, Math.floor(days)), TRACK_KEEP_DAYS);
  const dates = Array.from({ length: n }, (_, i) => today(new Date(now.getTime() - i * 86400000)));
  const store = getStore();
  if (!store) return { days: dates, counts: {}, tabs: [], cappedDays: [] };
  // 一個請求讀完兩種表；Upstash 指令數＝天數 × 2（規則 7.7：長的範圍按了才讀）
  const all = await store.hgetallMany([...dates.map(dayKey), ...dates.map(tabKey)]);
  const perDay = all.slice(0, n), tabDays = all.slice(n);
  const counts: Record<string, number[]> = {};
  for (const f of new Set(perDay.flatMap(h => Object.keys(h)))) counts[f] = perDay.map(h => h[f] ?? 0);
  return { days: dates, counts, tabs: decodeTabs(tabDays), cappedDays: dates.filter((_, i) => (perDay[i]["tabs:capped"] ?? 0) > 0) };
}
