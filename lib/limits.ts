import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { NEW_REGIONS_PER_DAY } from "./background/daily-limit";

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

export interface Store {
  get(key: string): Promise<number>;
  incr(key: string, ttlSeconds?: number): Promise<number>;
  decr(key: string): Promise<number>;
  /** 雜湊表某欄加一（失敗記帳用，lib/failure-log.ts）。by：一次加多少（上線監控記「還剩幾筆黃」用，lib/paste-monitor.ts） */
  hincr(key: string, field: string, ttlSeconds: number, by?: number): Promise<void>;
  hgetall(key: string): Promise<Record<string, number>>;
  /**
   * 很多個雜湊表一次讀（2026-12-19 使用數字存 13 個月，規則 7.7）：400 天一天一個 HTTP 請求太慢，
   * 這裡全部塞進同一個 pipeline 送一次。Upstash 的指令數照樣一個鍵算一次
   */
  hgetallMany(keys: string[]): Promise<Record<string, number>[]>;
  /** 一次加很多欄位，同一個請求順便設保存期限（分頁漏斗一步要寫 2～3 欄，規則 7.6） */
  hincrMany(key: string, fields: Record<string, number>, ttlSeconds: number): Promise<void>;
  /** 某欄在不在、整張表有幾欄（分頁漏斗的每天上限用，規則 7.6） */
  hhasLen(key: string, field: string): Promise<{ has: boolean; len: number }>;
  /**
   * 回報問題用（2026-12-09 Camilla 選乙）：有分數（時間）的清單。加一筆時順便刪掉分數低於 minScore 的舊資料，
   * 不用另外排程清理；整個鍵 ttlSeconds 沒人寫就整包刪
   */
  zadd(key: string, score: number, member: string, minScore: number, ttlSeconds: number): Promise<void>;
  /** 分數 ≥ minScore 的，新的在前，最多 limit 筆 */
  zlatest(key: string, minScore: number, limit: number): Promise<string[]>;
  /**
   * 文字值（每天比對通票官方頁用，lib/monitor/run.ts，2026-12-16）：指紋、新聞頁看過的連結、每天的報告。
   * 存的是雜湊值與短報告，不存網頁原文
   */
  getText(key: string): Promise<string | null>;
  setText(key: string, value: string, ttlSeconds: number): Promise<void>;
  hgetallText(key: string): Promise<Record<string, string>>;
  /** 一次寫很多欄位（一百多頁的指紋一次送，不要一頁打一次 Upstash） */
  hsetMany(key: string, fields: Record<string, string>): Promise<void>;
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
    async hgetallMany(keys) {
      if (!keys.length) return [];
      const res = await call(keys.map(k => ["HGETALL", k]));
      return res.map(r => {
        const flat = (r?.result ?? []) as string[];
        const out: Record<string, number> = {};
        for (let i = 0; i + 1 < flat.length; i += 2) out[flat[i]] = Number(flat[i + 1]);
        return out;
      });
    },
    async hincrMany(key, fields, ttl) {
      const cmds: (string | number)[][] = Object.entries(fields).map(([f, by]) => ["HINCRBY", key, f, by]);
      if (cmds.length) await call([...cmds, ["EXPIRE", key, ttl]]);
    },
    async hhasLen(key, field) {
      const [a, b] = await call([["HEXISTS", key, field], ["HLEN", key]]);
      return { has: Number(a?.result) === 1, len: Number(b?.result ?? 0) };
    },
    async zadd(key, score, member, minScore, ttl) {
      await call([["ZADD", key, score, member], ["ZREMRANGEBYSCORE", key, "-inf", `(${minScore}`], ["EXPIRE", key, ttl]]);
    },
    async zlatest(key, minScore, limit) {
      return ((await call([["ZREVRANGEBYSCORE", key, "+inf", minScore, "LIMIT", 0, limit]]))[0]?.result ?? []) as string[];
    },
    async getText(key) { return ((await call([["GET", key]]))[0]?.result ?? null) as string | null; },
    async setText(key, value, ttl) { await call([["SET", key, value, "EX", ttl]]); },
    async hgetallText(key) {
      const flat = ((await call([["HGETALL", key]]))[0]?.result ?? []) as string[];
      const out: Record<string, string> = {};
      for (let i = 0; i + 1 < flat.length; i += 2) out[flat[i]] = flat[i + 1];
      return out;
    },
    async hsetMany(key, fields) {
      const flat = Object.entries(fields).flat();
      if (flat.length) await call([["HSET", key, ...flat]]);
    },
  };
}

const memory = new Map<string, number>();
const memoryHash = new Map<string, Record<string, number>>();
const memoryZ = new Map<string, { score: number; member: string }[]>();
const memoryText = new Map<string, string>();
const memoryTextHash = new Map<string, Record<string, string>>();
const memoryStore: Store = {
  async getText(key) { return memoryText.get(key) ?? null; },
  async setText(key, value) { memoryText.set(key, value); },
  async hgetallText(key) { return { ...(memoryTextHash.get(key) ?? {}) }; },
  async hsetMany(key, fields) { memoryTextHash.set(key, { ...(memoryTextHash.get(key) ?? {}), ...fields }); },
  async zadd(key, score, member, minScore) { memoryZ.set(key, [...(memoryZ.get(key) ?? []), { score, member }].filter(x => x.score >= minScore)); },
  async zlatest(key, minScore, limit) {
    return (memoryZ.get(key) ?? []).filter(x => x.score >= minScore).sort((a, b) => b.score - a.score).slice(0, limit).map(x => x.member);
  },
  async hincr(key, field, _ttl, by = 1) { const h = memoryHash.get(key) ?? {}; h[field] = (h[field] ?? 0) + by; memoryHash.set(key, h); },
  async hgetall(key) { return { ...(memoryHash.get(key) ?? {}) }; },
  async hgetallMany(keys) { return keys.map(k => ({ ...(memoryHash.get(k) ?? {}) })); },
  async hincrMany(key, fields) { const h = memoryHash.get(key) ?? {}; for (const [f, by] of Object.entries(fields)) h[f] = (h[f] ?? 0) + by; memoryHash.set(key, h); },
  async hhasLen(key, field) { const h = memoryHash.get(key) ?? {}; return { has: field in h, len: Object.keys(h).length }; },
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

/**
 * 使用者的 IP（Vercel 放在 x-forwarded-for 第一個）。雜湊過才當鍵，不存原本的 IP。
 *
 * 為什麼用「伺服器密鑰＋當天日期」當鑰匙（2026-12-22 Camilla 選甲，隱私權聲明審查）：
 * 以前是固定字串＋IP 的 sha256，同一個 IP 永遠得到同一個編號；IPv4 只有約 43 億個，
 * 拿到編號的人把所有 IP 算一遍就能反推回來，等於沒雜湊。
 * - 鑰匙要是外人不知道的：借用 Upstash 的 token（伺服器才有，不另加環境變數讓她設）
 * - 每天換：同一個 IP 隔天是不同編號，跨天也串不起來。次數本來就是一天一算（鍵裡有日期），換鑰匙不影響上限
 * 本機沒有 token 時退回固定字串，只影響開發環境
 */
export function personKey(headers: Headers, now = new Date()): string {
  const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
  const secret = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN ?? "pass-compare-dev";
  return createHmac("sha256", `${secret}:${today(now)}`).update(ip).digest("hex").slice(0, 16);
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
 * 先佔一次、再讓 AI 讀（2027-01-02 小修）。回 day＝佔到的那天，之後退次數用。
 *
 * 為什麼不再「先查、讀完才記」：查和記中間隔著整段 AI 讀取時間（十幾秒），
 * 同一個人同時送很多份，每一份查到的都是「還有次數」，全部通過，全站每天 3 次的上限等於沒有。
 * 改成先加一再比：同時來幾份都只有前幾份過，超過的馬上把剛加的退回去。
 * 規則沒變：AI 出錯不算次數（route 會呼叫 refundPaste 退回，2026-12-02 資安第 6 條），讀不懂照算。
 * remaining 跟 checkPaste 一樣是「這次讀之前」還能讀幾次
 */
export async function reservePaste(person: string, admin: boolean): Promise<(Extract<LimitCheck, { ok: true }> & { day: string }) | Extract<LimitCheck, { ok: false }>> {
  const store = getStore();
  if (!store) return { ok: false, which: "not_configured" };
  // 這個月的地點搜尋額度用完：管理者也停（2026-12-02 Camilla：絕對不能超過免費額度）
  if (!(await gsearchAllowed("paste"))) return { ok: false, which: "monthly" };
  const day = today();
  const k = keys(person, day);
  const [mine, all] = await Promise.all([store.incr(k.person), store.incr(k.site)]);
  const overSite = all > pasteSiteLimit();
  const overPerson = !admin && mine > PASTE_PER_PERSON;
  if (overSite || overPerson) {
    await Promise.all([store.decr(k.person), store.decr(k.site)]);
    return { ok: false, which: overSite ? "site" : "person" };
  }
  const siteLeft = pasteSiteLimit() - all + 1;
  return { ok: true, admin, day, remaining: admin ? siteLeft : Math.min(PASTE_PER_PERSON - mine + 1, siteLeft) };
}

/**
 * 退回一次（2026-12-07 Camilla 選甲）：Gemini 讀完了，但後面對地點出錯或花太久，使用者什麼都沒拿到。
 * AI 自己出錯也用這個退（次數是讀之前先佔的，見 reservePaste）。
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

// ---------- 讀行程「試了幾次」（規則 1.26，2027-01-02 Camilla 決定，決定 172） ----------

/**
 * 每人每天最多試幾次、全站每天是讀取上限的幾倍。成功、失敗、退回次數的都算一次。
 *
 * 為什麼另外數：失敗不扣次數（規則 1.14）是對旅客公平，但每試一次都已經用過 AI。
 * 只數成功的話，一直失敗的請求（例如地點多到對不完、被退回）可以不停地用 AI。
 * 數字：每人 20 次＝每天能讀 10 份（規則 1.13）再留一倍給重試；全站 5 倍＝一天最多用這麼多次 AI，跟著全站上限變，不另外設環境變數
 */
export const PASTE_TRIES_PER_PERSON = 20;
export const PASTE_TRIES_SITE_FACTOR = 5;
export const pasteTrySiteLimit = () => pasteSiteLimit() * PASTE_TRIES_SITE_FACTOR;

/**
 * 交給 AI 之前記一次嘗試。回 "ok" 才能往下；"person"／"site" 跟次數用完走同一種畫面（明天恢復）。
 * 先加一再比（同時送很多份也只有前幾份過），而且不退：失敗也要算才有意義。
 * 管理者不受每人上限、照算全站（跟規則 1.13 一樣）。沒設記帳的情況留給 reservePaste 去回
 */
export async function takePasteTry(person: string, admin: boolean): Promise<"ok" | "person" | "site"> {
  const store = getStore();
  if (!store) return "ok";
  const day = today();
  const siteKey = `paste:try:${day}:all`;
  const [mine, all] = await Promise.all([store.incr(`paste:try:${day}:p:${person}`, 2 * 86400), store.incr(siteKey, 2 * 86400)]);
  if (!admin && mine > PASTE_TRIES_PER_PERSON) {
    // 自己超過的不佔全站的量：不然一個人一直送，就能把全站今天的嘗試次數用完、害別人不能讀
    await store.decr(siteKey).catch(() => undefined);
    return "person";
  }
  return all > pasteTrySiteLimit() ? "site" : "ok";
}

// ---------- 埋點入口每個來源每天幾筆（規則 7.13，決定 172） ----------

/**
 * 同一個來源一天最多收幾筆事件。一個分頁走完流程約 10～30 筆，2,000 筆留給共用同一個網路出口的很多人。
 * 為什麼要有：事件跟次數上限存在同一個 Upstash，入口沒有上限時，大量假事件會讓數字失真、也排擠次數上限要用的量
 */
export const TRACK_PER_SOURCE_DAILY = 2000;
/**
 * 今天已經超過的來源記在這台伺服器的記憶體裡：之後再來就不用問 Upstash，擋人不花指令數。
 * 鍵每天換（personKey 含日期），舊的留著沒用，超過 5,000 個就整個清掉重記
 */
const trackOver = new Set<string>();
/** 回 false＝這個來源今天送太多了，這筆不記。who 是 personKey 的結果（只有雜湊）。記帳連不上就放行：反正那時也記不進去 */
export async function trackTake(who: string): Promise<boolean> {
  if (trackOver.has(who)) return false;
  const store = getStore();
  if (!store) return true;
  try {
    if ((await store.incr(`track:${today()}:${who}`, 2 * 86400)) <= TRACK_PER_SOURCE_DAILY) return true;
  } catch { return true; }
  if (trackOver.size >= 5000) trackOver.clear();
  trackOver.add(who);
  return false;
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

// ---------- Google 其他 5 種服務的每月免費額度（2026-12-22 Camilla 選甲，功能規格規則 6.16） ----------
/**
 * 為什麼要有：以前只有兩種文字搜尋有全站每月煞車，其他 5 種只有「每人每天」上限。
 * 每人上限擋得住一個人刷，擋不住很多人一起用；她定過 Google 絕不能超過免費額度，所以每一種都要有全站每月煞車。
 * 數字＝Google 每月免費額度（2025-03 起的分級：Essentials 10,000、Pro 5,000）留 5% 給評測腳本與同時進來的請求：
 *  - 自動建議（Autocomplete）：有選地點的那一串其實不收錢，但伺服器分不出使用者最後有沒有選 → 寧可每次都算（規則 3 保守）
 *  - 地點詳情（Place Details Essentials）、地址轉座標（Geocoding）、路線（Compute Routes Essentials）：10,000 → 9,500
 *  - 附近車站（Nearby Search Pro，拿了名稱所以算 Pro）：5,000 → 4,750
 * 記帳連不上或正式網站沒設 Upstash：一樣不打 Google（2026-12-22 Camilla 選甲：記不到帳就停，寧可降級也不收帳單）
 */
export const GOOGLE_MONTHLY = { autocomplete: 9500, details: 9500, stations: 4750, geocode: 9500, routes: 9500 } as const;
export type GoogleKind = keyof typeof GOOGLE_MONTHLY;
const gmKey = (kind: GoogleKind, now = new Date()) => `gmonth:${thisMonth(now)}:${kind}`;
/** 先記再打（同 gsearchTry）：ok＝可以打；used_up＝這個月到了；unavailable＝記帳連不上或沒設 */
export async function googleTry(kind: GoogleKind): Promise<"ok" | "used_up" | "unavailable"> {
  const store = getStore();
  if (!store) return "unavailable";
  try { return (await store.incr(gmKey(kind), 40 * 86400)) <= GOOGLE_MONTHLY[kind] ? "ok" : "used_up"; } catch { return "unavailable"; }
}
/** /admin 看本月用了多少（不記帳） */
export async function googleUsed(kind: GoogleKind): Promise<number | null> {
  const store = getStore();
  if (!store) return null;
  try { return await store.get(gmKey(kind)); } catch { return null; }
}

// ---------- 每個人每天能打幾次 Google（程式審查 中2，2026-12-12 Camilla：「剩下審查裡沒修的也修一修」） ----------

/**
 * 自動建議、地點詳情、附近車站、熱門景點、地址轉座標、路線：每個 IP 每天的上限。
 *
 * 為什麼要有：這幾支以前只靠 Google 主控台的每日配額擋。配額設對就不會收費，但任何人寫個迴圈
 * 就能把全站當天的量刷完（熱門景點是整個月 950 次、NAVITIME 是整個月 500 次），其他人只剩示範資料。
 * 數字怎麼來：正常排一份 8 天行程大約打自動建議 100～200 次、地點詳情 30～60 次、路線 50～300 次（每改一次重查受影響的段），
 * 數字是 Camilla 2026-12-12 定的（Claude 原本估正常用量的 3～5 倍：600／300／200／60／200／1,500，她調低成現在這組）；
 * 管理者登入後不受限（跟貼上行程一樣）。
 * 記帳的 Upstash 沒設或連不上時「放行」：這層只是防一個人刷光大家的量，真正保護帳單的是主控台配額與每月煞車，
 * 不該因為記帳壞了讓搜尋框整個不能用。
 */
// 路線分兩種（2026-12-12）：日本走 NAVITIME，免費方案整個月只有 500 次，一個人一天 500 次就能用光，所以另外設 60（約 3 份 8 天行程打開的量）；
// 其他地區走 Google，排一份行程邊改邊查常要幾百次，維持 500
export const PERSON_DAILY = { autocomplete: 600, details: 200, stations: 100, popular: 50, geocode: 100, routes: 500, navitime: 60 } as const;
export type PersonKind = keyof typeof PERSON_DAILY;
/** 回 false＝這個人今天這一種用完了，不要打外部服務。先記再比，同時很多請求也不會超過太多 */
export const personTake = (kind: PersonKind, request: Request) => takeDaily(kind, PERSON_DAILY[kind], request);

/**
 * 用掉一個「新地區」名額（規則 2.16）；回 false＝今天用完了。
 * 不放進 PERSON_DAILY：那組管的是打外部服務的次數，這個管的是排隊（排隊不花錢，擋的是一個人把隊伍塞滿）
 */
export const newRegionTake = (request: Request) => takeDaily("newRegion", NEW_REGIONS_PER_DAY, request);

async function takeDaily(kind: string, cap: number, request: Request): Promise<boolean> {
  const cookie = request.headers.get("cookie")?.split(";").map(c => c.trim()).find(c => c.startsWith(`${ADMIN_COOKIE}=`))?.slice(ADMIN_COOKIE.length + 1);
  if (isAdmin(cookie)) return true;
  const store = getStore();
  if (!store) return true;
  try {
    return (await store.incr(`person:${today()}:${kind}:${personKey(request.headers)}`, 2 * 86400)) <= cap;
  } catch { return true; }
}

// ---------- 管理者登入猜密碼的次數（程式審查 中6） ----------

/**
 * 每個 IP 每小時最多猜錯幾次。以前猜錯只慢 1 秒、可以同時送很多個，密碼不夠長就猜得到；
 * /admin 看得到使用者回報的內容與留的 email。10 次：自己打錯幾次不會被鎖，機器猜一小時也只有 10 次。
 * 記帳沒設或連不上時「不給登入」（跟上面相反）：這裡保護的是使用者留的資料，寧可管理者暫時進不去
 */
export const ADMIN_TRIES_PER_HOUR = 10;
const adminKey = (headers: Headers, now = new Date()) => `admin-try:${now.toISOString().slice(0, 13)}:${personKey(headers)}`;
/**
 * 試一次密碼：先記再比，回 false＝這小時試太多次（2027-01-02 小修）。
 * 為什麼先記：以前是「先讀次數、猜錯才記」，同時送 60 個請求時每個讀到的都還沒滿，實測有 13 個被拿去比密碼。
 * 先加一再比，同時來幾個都最多只有 10 個過
 */
export async function adminTakeTry(headers: Headers): Promise<boolean> {
  const store = getStore();
  if (!store) return false;
  try { return (await store.incr(adminKey(headers), 2 * 3600)) <= ADMIN_TRIES_PER_HOUR; } catch { return false; }
}
/** 密碼對了，把剛才先記的那次還回去：密碼對的那次不該算進去 */
export async function adminForgiveTry(headers: Headers): Promise<void> {
  try { await getStore()?.decr(adminKey(headers)); } catch { /* 還不回去只是少一次機會，不影響登入 */ }
}
