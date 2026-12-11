import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * 次數上限（資安清單第 1、6 條；看板第 7 張，2026-12-02 Camilla 照建議）。
 *
 * 為什麼要外部儲存：Vercel 上每次請求可能是新的一份程式，記在記憶體裡的次數會不見、也不會互相同步。
 * 用 Upstash Redis（Vercel Marketplace 安裝，免費方案），只存「某天某人用了幾次」的數字，兩天後自動刪掉。
 *
 *  - 每人：用 IP 認（Camilla 選）。不存 IP 本身，存雜湊過的前 16 碼
 *  - 全站：每天總上限，管理者也算（2026-11-25：避免自己測試時意外刷爆）
 *  - 管理者：輸入密碼後瀏覽器記住一個記號（cookie），不受每人上限
 * 本機開發沒有設定 Upstash 時改用記憶體（重開就歸零）；正式網站沒有設定就不讓用，不能讓上限默默失效。
 */

export const PASTE_PER_PERSON = 10;
/**
 * 全站每天讀幾次貼上的行程。2026-12-02 晚上 Camilla 改成 3（原本 5）：Google 文字搜尋絕對不能超過免費額度，
 * 一份行程約搜 40～60 次。要調整改 Vercel 環境變數，不用改程式。
 * 2026-12-09 Camilla 暫時把 Vercel 改成 5、主控台每日配額 160→500（測試時一天就用完 160）：
 * 不會花錢，因為下面每月 4,800 次的煞車還在；代價是一個月的額度可能幾天就測完。設定位置見 vault《上線檢查清單》
 */
export const pasteSiteLimit = () => Number(process.env.PASTE_DAILY_SITE_LIMIT ?? 3);

/** 「每天」照台灣時間換日（使用者在台灣） */
export const today = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(now);
/** 「本月」照台灣時間，例 2026-12 */
export const thisMonth = (now = new Date()) => today(now).slice(0, 7);

interface Store {
  get(key: string): Promise<number>;
  incr(key: string, ttlSeconds?: number): Promise<number>;
  decr(key: string): Promise<number>;
  /** 雜湊表某欄加一（失敗記帳用，lib/failure-log.ts）。by：一次加多少（上線監控記「還剩幾筆黃」用，lib/paste-monitor.ts） */
  hincr(key: string, field: string, ttlSeconds: number, by?: number): Promise<void>;
  hgetall(key: string): Promise<Record<string, number>>;
  /**
   * 回報問題用（2026-12-09 Camilla 選乙）：有分數（時間）的清單。加一筆時順便刪掉分數低於 minScore 的舊資料，
   * 不用另外排程清理；整個鍵 ttlSeconds 沒人寫就整包刪
   */
  zadd(key: string, score: number, member: string, minScore: number, ttlSeconds: number): Promise<void>;
  /** 分數 ≥ minScore 的，新的在前，最多 limit 筆 */
  zlatest(key: string, minScore: number, limit: number): Promise<string[]>;
}

function upstash(url: string, token: string): Store {
  const call = async (cmds: (string | number)[][]) => {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(cmds),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Upstash HTTP ${res.status}`);
    return (await res.json()) as { result: unknown }[];
  };
  return {
    async get(key) { return Number((await call([["GET", key]]))[0]?.result ?? 0); },
    // 兩天後自動刪掉：只需要今天的數字
    async incr(key, ttl = 172800) { return Number((await call([["INCR", key], ["EXPIRE", key, ttl]]))[0]?.result ?? 0); },
    async decr(key) { return Number((await call([["DECR", key]]))[0]?.result ?? 0); },
    async hincr(key, field, ttl, by = 1) { await call([["HINCRBY", key, field, by], ["EXPIRE", key, ttl]]); },
    async hgetall(key) {
      // Upstash 回的是攤平的陣列：[欄位, 值, 欄位, 值, …]
      const flat = ((await call([["HGETALL", key]]))[0]?.result ?? []) as string[];
      const out: Record<string, number> = {};
      for (let i = 0; i + 1 < flat.length; i += 2) out[flat[i]] = Number(flat[i + 1]);
      return out;
    },
    async zadd(key, score, member, minScore, ttl) {
      await call([["ZADD", key, score, member], ["ZREMRANGEBYSCORE", key, "-inf", `(${minScore}`], ["EXPIRE", key, ttl]]);
    },
    async zlatest(key, minScore, limit) {
      return ((await call([["ZREVRANGEBYSCORE", key, "+inf", minScore, "LIMIT", 0, limit]]))[0]?.result ?? []) as string[];
    },
  };
}

const memory = new Map<string, number>();
const memoryHash = new Map<string, Record<string, number>>();
const memoryZ = new Map<string, { score: number; member: string }[]>();
const memoryStore: Store = {
  async zadd(key, score, member, minScore) { memoryZ.set(key, [...(memoryZ.get(key) ?? []), { score, member }].filter(x => x.score >= minScore)); },
  async zlatest(key, minScore, limit) {
    return (memoryZ.get(key) ?? []).filter(x => x.score >= minScore).sort((a, b) => b.score - a.score).slice(0, limit).map(x => x.member);
  },
  async hincr(key, field, _ttl, by = 1) { const h = memoryHash.get(key) ?? {}; h[field] = (h[field] ?? 0) + by; memoryHash.set(key, h); },
  async hgetall(key) { return { ...(memoryHash.get(key) ?? {}) }; },
  async get(key) { return memory.get(key) ?? 0; },
  async incr(key) { const n = (memory.get(key) ?? 0) + 1; memory.set(key, n); return n; },
  async decr(key) { const n = (memory.get(key) ?? 0) - 1; memory.set(key, n); return n; },
};

/** Vercel Marketplace 裝的 Upstash 會放 KV_REST_API_*；自己建的是 UPSTASH_REDIS_REST_*，兩種都收 */
export function getStore(): Store | null {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (url && token) return upstash(url, token);
  return process.env.NODE_ENV === "production" ? null : memoryStore;
}

/** 使用者的 IP（Vercel 放在 x-forwarded-for 第一個）。雜湊過才當鍵，不存原本的 IP */
export function personKey(headers: Headers): string {
  const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
  return createHash("sha256").update(`pass-compare:${ip}`).digest("hex").slice(0, 16);
}

// ---------- 管理者（2026-11-25 Camilla 決定乙：密碼，不用 IP） ----------

export const ADMIN_COOKIE = "pc_admin";
/** cookie 裡放的是密碼算出來的記號，不是密碼本身；換密碼舊記號就失效 */
export function adminToken(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  return pw ? createHmac("sha256", pw).update("pass-compare-admin").digest("hex") : null;
}
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
export function checkPassword(input: string): boolean {
  const pw = process.env.ADMIN_PASSWORD;
  return !!pw && same(createHash("sha256").update(input).digest("hex"), createHash("sha256").update(pw).digest("hex"));
}
export function isAdmin(cookieValue: string | undefined): boolean {
  const t = adminToken();
  return !!t && !!cookieValue && same(cookieValue, t);
}

// ---------- 貼上行程的次數 ----------

export type LimitCheck =
  | { ok: true; remaining: number; admin: boolean }
  | { ok: false; which: "person" | "site" | "monthly" | "not_configured" };

const keys = (person: string, day = today()) => ({ person: `paste:${day}:p:${person}`, site: `paste:${day}:all` });

/** 讀之前檢查還能不能用。remaining 是這個人今天還能讀幾次（管理者是全站剩幾次） */
export async function checkPaste(person: string, admin: boolean): Promise<LimitCheck> {
  const store = getStore();
  if (!store) return { ok: false, which: "not_configured" };
  const k = keys(person);
  // 這個月的地點搜尋額度用完：管理者也停（2026-12-02 Camilla：絕對不能超過免費額度）
  if (!(await gsearchAllowed("paste"))) return { ok: false, which: "monthly" };
  const [mine, all] = await Promise.all([store.get(k.person), store.get(k.site)]);
  const siteLeft = pasteSiteLimit() - all;
  if (siteLeft <= 0) return { ok: false, which: "site" };
  if (!admin && mine >= PASTE_PER_PERSON) return { ok: false, which: "person" };
  return { ok: true, admin, remaining: admin ? siteLeft : Math.min(PASTE_PER_PERSON - mine, siteLeft) };
}

/**
 * Gemini 讀完才記一次（讀不懂也算：Gemini 已經讀過、會收錢；Gemini 出錯不算，2026-12-02 資安第 6 條）。
 * 先查再記，同一秒兩個請求可能都通過；一天多一兩次不影響費用，換來的是 Gemini 出錯不扣次數
 */
export async function recordPaste(person: string): Promise<string> {
  const day = today();
  const store = getStore();
  if (!store) return day;
  const k = keys(person, day);
  await Promise.all([store.incr(k.person), store.incr(k.site)]);
  return day;
}

/**
 * 退回一次（2026-12-07 Camilla 選甲）：Gemini 讀完了，但後面對地點出錯或花太久，使用者什麼都沒拿到。
 * 不退的話，再試一次又扣一次，等於一次都沒成功就被扣。Gemini 的錢已經花了（通常約 US$0.01），這是刻意吃下的成本。
 * day 用記次數當時的日期：跨午夜才退的話，不能退到隔天的帳上（會變成負數、多送一次）
 */
export async function refundPaste(person: string, day: string): Promise<void> {
  const store = getStore();
  if (!store) return;
  const k = keys(person, day);
  await Promise.all([store.decr(k.person), store.decr(k.site)]);
}

/** 頁面打開時顯示「今天還能讀 N 次」用，不記次數 */
export async function pasteRemaining(person: string, admin: boolean): Promise<number | null> {
  const c = await checkPaste(person, admin);
  return c.ok ? c.remaining : c.which === "not_configured" ? null : 0;
}

// ---------- Google 文字搜尋的每月免費額度（2026-12-02 晚上 Camilla 選甲：配額 160＋程式每月記帳） ----------
/**
 * 主控台的每日配額把兩種計費合在一起算，只靠配額保證不了不超過免費額度：
 *  - 貼上行程：一般欄位（Text Search Pro），每月免費 5,000 → 程式在 4,800 停
 *  - 熱門景點：含評論數（Text Search Enterprise），每月免費 1,000 → 程式在 950 停
 * 留一點空間給評測腳本與重試。正式網站沒有 Upstash 時兩者都不打 Google（不能默默失效）
 */
export const GSEARCH_MONTHLY = { paste: 4800, popular: 950 } as const;
export type GSearchKind = keyof typeof GSEARCH_MONTHLY;
const gKey = (kind: GSearchKind, now = new Date()) => `gsearch:${thisMonth(now)}:${kind}`;
/** 本月還能不能打 Google。沒有儲存（正式網站沒設 Upstash）＝不能 */
export async function gsearchAllowed(kind: GSearchKind): Promise<boolean> {
  const store = getStore();
  if (!store) return false;
  // Upstash 連不上時丟出錯誤、不回 false：回 false 會被當成「這個月用完」，畫面說錯原因（2026-12-07 失敗對照表缺口四）。
  // 呼叫的 checkPaste 會往上丟，讀行程那邊回「暫時不能讀行程，請稍後再試」，一樣不打 Google
  return (await store.get(gKey(kind))) < GSEARCH_MONTHLY[kind];
}
/** 真的打了 Google 才記一次；40 天後自動刪掉 */
export async function gsearchRecord(kind: GSearchKind): Promise<number> {
  const store = getStore();
  if (!store) return Infinity;
  return store.incr(gKey(kind), 40 * 86400);
}
/**
 * 先記再打：記完超過上限就不打（同時很多請求時也不會超過太多）。回 false＝這個月用完了
 */
export async function gsearchTake(kind: GSearchKind): Promise<boolean> {
  return (await gsearchTry(kind)) === "ok";
}
/**
 * 同 gsearchTake，但分得出為什麼不能打：used_up＝這個月用完；unavailable＝記帳的 Upstash 連不上或沒設。
 * 兩種都不打 Google（保護帳單），差別只在畫面怎麼說
 */
export async function gsearchTry(kind: GSearchKind): Promise<"ok" | "used_up" | "unavailable"> {
  if (!getStore()) return "unavailable";
  try { return (await gsearchRecord(kind)) <= GSEARCH_MONTHLY[kind] ? "ok" : "used_up"; } catch { return "unavailable"; }
}
