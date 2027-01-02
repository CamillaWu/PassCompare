import { pairChanges, type ChangePair } from "./word-diff";
import { safeFetch, SafeFetchError } from "../safe-fetch";
import { getStore, today, type Store } from "../limits";
import { barePrices, passesWithPrice, priceCounts } from "./coverage";
import { monitorTargets, monitorHosts, isAltPage, adHeading, NO_AUTOMATED, type Target, type WatchedPass } from "./targets";
import {
  decodeHtml, htmlToText, fingerprintLines, lineHash, shortText, urlKey, unwatchableReason, isBrowserNotice, diffFingerprint,
  extractLinks, findNewsLink, isTicketNews, ENDED_RE, wholePageLines, isNoiseLine, isTagScrap,
} from "./fingerprint";

/**
 * 每天比對通票官方頁（PRD 4.2，2026-12-16 Camilla 選甲：先只通知、量誤報率，網站不變）。
 *
 * 一天一次（Vercel 排程），做兩件事：
 *  1. 每張通票的官方來源頁：抽價格指紋（lib/monitor/fingerprint.ts）跟上次比，有變就列進報告
 *  2. 每個官方網站的新聞頁：只看「新出現的標題」，標題有運賃、改定、販売終了、パス這類字就列進報告
 *     （為什麼要看新聞頁：業者常提前公告，函館巴士提前 11 天、定鐵 56 天；只看條款頁要等生效那天才知道）
 *
 * 不做的事（甲的範圍）：不改網站上的通票資料、不叫 AI。報告給 /admin 看，由讀條款的串去重讀。
 * 跑兩三週後拿報告算誤報率，再決定要不要升級成乙（網站標核對中）或丙（AI 判斷再重讀）。
 */

export const MONITOR_UA = "PassCompareBot/1.0 (+https://passcompare.vercel.app/about; daily check of official pass pages)";
/**
 * 一次最多抓幾頁。目標是我們自己寫死的官方網址（不是使用者給的），所以不算進全站每天抓網頁的 300 次
 * （那是給使用者觸發的背景抓取用的）；另外自己設上限，網址清單長大時不會無限制抓。改 Vercel 環境變數 MONITOR_MAX_FETCH
 */
export const monitorMaxFetch = () => Number(process.env.MONITOR_MAX_FETCH ?? 600);
/** 每個網站兩次請求之間至少隔幾毫秒（禮貌：不要一秒內打同一個網站好幾次） */
const HOST_GAP_MS = 1500;
/** 報告留 120 天：要拿來算兩三週的誤報率，留長一點方便回頭看 */
const REPORT_TTL = 120 * 86400;
/** 同一天最多跑幾次（排程一次＋管理者手動一次）。防止網址外流後被拿來一直觸發、替別人打官網 */
const RUNS_PER_DAY = 2;

export type PageStatus = "baseline" | "same" | "pending" | "changed" | "unwatchable" | "error" | "robots" | "terms" | "skipped";
export interface PageResult {
  url: string;
  passes: WatchedPass[];
  status: PageStatus;
  /** 原因（抓不到、沒內容、被擋）或變了什麼的一句話 */
  detail?: string;
  added?: string[];
  /** 之前 → 現在的對照（舊句子有存短原文才配得出來；12-18 以前存的指紋沒有舊句子） */
  pairs?: ChangePair[];
  addedCount?: number;
  removedCount?: number;
  /** 新句子有停售、廢止的字 */
  ended?: boolean;
  /** 連續幾天抓不到（第一次失敗是 1） */
  errorDays?: number;
  /** price＝比價格句子；whole＝頁面沒有價格、改比整頁句子；pdf＝整份檔案比雜湊 */
  mode?: "price" | "whole" | "pdf";
  /** 頁面不見了（404／410）的第一天 */
  gone?: boolean;
  /** mac＝伺服器抓不到、由 Camilla 的 Mac 用 Chrome 補抓的（12-16 她選乙） */
  via?: "mac";
  /** 規則 8.3.5：今天拿來比對的句子裡看得到票價的票（passId）。沒有這欄＝沒抓到內容，或 12-31 以前的報告 */
  priceSeen?: string[];
}
export interface NewsResult {
  host: string;
  newsUrl?: string;
  passes: WatchedPass[];
  status: "baseline" | "same" | "new" | "not_found" | "error" | "robots" | "skipped";
  detail?: string;
  /** 新出現、而且標題有關鍵字的（hit），以及新出現但沒關鍵字的數量 */
  items?: { title: string; url: string; ended: boolean }[];
  otherNew?: number;
}
export interface MonitorReport {
  date: string;
  startedAt: string;
  ms: number;
  fetches: number;
  pages: PageResult[];
  news: NewsResult[];
  counts: Record<PageStatus, number> & { newsHits: number; newsNotFound: number };
}

export interface Fetched { status: number; url: string; contentType: string; body: Buffer }
export type Fetcher = (url: string) => Promise<Fetched>;

const defaultFetcher: Fetcher = async url => {
  const r = await safeFetch(url, { headers: { "User-Agent": MONITOR_UA, "Accept-Language": "ja,en;q=0.8,zh-TW;q=0.6" }, timeoutMs: 15000, countToSiteLimit: false });
  return { status: r.status, url: r.url, contentType: r.headers["content-type"] ?? "", body: r.body };
};

// ---------- robots.txt ----------

/** 只看 User-agent: * 與我們自己的名字，Disallow 前綴比對（官網的 robots.txt 都很簡單，不用完整實作） */
export function robotsAllows(robots: string, path: string): boolean {
  let applies = false, inGroup = false;
  const disallow: string[] = [], allow: string[] = [];
  for (const raw of robots.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = line.match(/^([\w-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const [k, v] = [m[1].toLowerCase(), m[2].trim()];
    if (k === "user-agent") {
      if (!inGroup) applies = false;
      inGroup = true;
      if (v === "*" || /passcomparebot/i.test(v)) applies = true;
    } else {
      inGroup = false;
      if (!applies) continue;
      if (k === "disallow" && v) disallow.push(v);
      if (k === "allow" && v) allow.push(v);
    }
  }
  const longest = (xs: string[]) => Math.max(-1, ...xs.filter(x => path.startsWith(x.replace(/\*$/, ""))).map(x => x.length));
  return longest(allow) >= longest(disallow);
}

// ---------- 存的東西 ----------

/**
 * spa：伺服器抓回 404、Mac 的 Chrome 打開卻有正常內容的單頁 App（12-16 Discover Seoul Pass 4 頁）。
 * Mac 補抓成功時記下來，之後伺服器再看到 404 就不當「頁面不見了」通知，直接交給 Mac
 */
export interface PageState {
  h: string[]; first: string; last: string; errs?: number; spa?: boolean; v?: number;
  /**
   * 雜湊 → 句子短原文（每句最多 160 字）。2026-12-18 Camilla 選乙：卡片要「之前 → 現在」對照，
   * 少掉的句子要看得到原文才對照得出來。只存在 Upstash（不進 git），PDF 不存
   */
  t?: Record<string, string>;
  /** 這次用哪種方式比（價格句／整頁句子／PDF）。換方式時少掉的舊句子不算，不然整頁都像不見了 */
  m?: "price" | "whole" | "pdf";
  /**
   * 規則 8.3.4：上次抓到、跟基準不一樣的那一版（只存雜湊），等下一個不同天再看到同樣的變動才通知。
   * 基準（h）在確認前不動，不然今天的假變動會變成明天的基準，隔天恢復正常又通知一次
   */
  pend?: { h: string[]; date: string; m: "price" | "whole" | "pdf" };
  /** 規則 8.3.7：存這份基準時，拿哪些票價去認「數字自己一行」的。沒有這欄＝規則上線前存的 */
  np?: number[];
  /** 規則 8.3.9：這份基準已經拿掉推薦別張票的區塊。沒有這欄＝含推薦區，不能拿來跟拿掉之後的比 */
  cut?: boolean;
}
/** 規則 8.3.4：整頁句子模式，連續兩次抓到的內容彼此差到這個比例就算「每次都不一樣」 */
const UNSTABLE_SHARE = 0.3;
/** 沒在盯的原因：每次打開內容都不一樣（例如 Discover Seoul Pass 景點清單每次隨機列 12 個） */
export const UNSTABLE = "每次打開內容都不一樣，比不出有沒有變";
/**
 * 指紋規則的版本。改了切句或拿掉雜訊的規則（例如 12-18 規則 8.3.1），舊指紋跟新算法比會整頁都像變了，
 * 所以版本不同時只默默重記基準，不通知。
 * 12-22 加「評價整行不算」時刻意不升版：這次只是少算幾行，其他句子的雜湊沒變，舊指紋裡的評價行在 judgePage 拿掉就好。
 * 升版會讓全部官方頁那一天的真變動一起被吃掉
 */
export const FP_VERSION = 2;
interface NewsState { url: string | null; foundAt: string; seen: string[] }
/** 已知單頁 App 的 404，報告上的說明（MAC_RETRY 靠開頭認） */
export const SPA_404 = "伺服器回 404 但瀏覽器看得到（單頁 App），交給 Mac 的 Chrome";
export const FP_KEY = "monitor:fp";
const NEWS_KEY = "monitor:news";
export const reportKey = (date: string) => `monitor:report:${date}`;
export const LATEST_KEY = "monitor:latest";
/** 新聞頁網址 30 天重找一次：網站改版後舊網址會 404，但也不要天天多抓一次首頁 */
const NEWS_REFIND_DAYS = 30;

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
const errText = (e: unknown) => e instanceof SafeFetchError ? ({ timeout: "逾時", too_large: "檔案太大", blocked_address: "不是公開網址", too_many_redirects: "轉址太多次", network: `連不上（${e.message}）`, site_limit: "次數用完" } as const)[e.kind] : String((e as Error)?.message ?? e).slice(0, 80);

/**
 * 一頁抓到之後怎麼判斷（伺服器每天跑、Mac 用 Chrome 補抓共用，2026-12-16）：
 * PDF 比整份雜湊；網頁先比價格句子，沒有價格句子改比整頁句子；內容太少或被擋就是「沒在盯」。
 * 回傳 state＝要存的新指紋（沒在盯時是 null：保留上次的，不覆蓋）
 */
export function judgePage(a: { url: string; passes: WatchedPass[]; body: Buffer; contentType: string; prev: PageState | null; date: string; via?: "mac"; alt?: boolean }): { result: PageResult; state: PageState | null } {
  const { url, passes, body, contentType, date, via } = a;
  if (a.alt ?? isAltPage(url)) return judgeAlt(a);
  const stored = Object.values(a.prev?.t ?? {});
  const prices = [...new Set(passes.flatMap(p => p.prices ?? []))].sort((x, y) => x - y);
  const { lines, mode, why, bare, cut } = readLines(body, contentType, prices, adHeading(url));
  // 基準不能用的三種情況，當成第一次抓：瀏覽器說明頁（規則 8.3.6，KORAIL 12-31）、混到網頁程式碼（規則 8.3.1）、還含推薦區（規則 8.3.9）。
  // 程式碼那種要今天已經沒有了才算，不然本來就把程式碼寫給人看的頁會天天重記、永遠不通知
  const unusable = isBrowserNotice(stored.join("\n")) || (stored.some(isTagScrap) && !lines.some(isTagScrap)) || (cut && !a.prev?.cut);
  const old = unusable ? null : a.prev;
  const prev = old && adoptBare(old, lines, prices);
  if (!why && via !== "mac" && mode === "whole" && prev?.m === "whole" && almostGone(prev.h, lines)) {
    return { result: { url, passes, status: "unwatchable", detail: `內容太少，原本 ${prev.h.length} 句幾乎都不見、只剩 ${lines.length} 句，可能要跑 JavaScript 才看得到`, via }, state: null };
  }
  if (why) return { result: { url, passes, status: "unwatchable", detail: why, via }, state: null };
  const j = compareLines({ url, passes, lines, mode, prev, date, via });
  j.state.np = prices;
  // 還在等確認的時候基準沒換，標記也不能換（標題只有一天沒抓到時，原本的基準要留著）
  if (j.result.status !== "pending" && j.result.status !== "unwatchable") j.state.cut = cut || undefined;
  // 規則 8.3.5：看不看得到票價。PDF 沒有句子可以對，記空的＝看過、沒看到
  return { ...j, result: { ...j.result, priceSeen: mode === "pdf" ? [] : passesWithPrice(lines, passes, bare) } };
}

/**
 * 規則 8.3.8：替代頁只數我們存的票價出現幾次。為什麼不比整頁：觀光局一頁列幾十種票，別的票改價會變成假通知；
 * 也不存別人網站的文字。數次數是因為兩張票可能同價，一張漲了另一張還在
 */
function judgeAlt(a: { url: string; passes: WatchedPass[]; body: Buffer; contentType: string; prev: PageState | null; date: string; via?: "mac" }): { result: PageResult; state: PageState | null } {
  const { url, passes, body, contentType, prev, date, via } = a;
  const prices = [...new Set(passes.flatMap(p => p.prices ?? []))].sort((x, y) => x - y);
  const text = htmlToText(decodeHtml(body, contentType));
  const why = unwatchableReason(text, fingerprintLines(text));
  // 被擋、內容太少＝沒抓到，不能當成票價不見；「沒有價格句子」則是抓到了但看不到，往下比
  if (why && why !== "頁面上沒有價格或票價相關的句子") return { result: { url, passes, status: "unwatchable", detail: why, via }, state: null };
  const n = priceCounts(text, prices);
  if (!prev && ![...n.values()].some(Boolean)) return { result: { url, passes, status: "unwatchable", detail: "替代頁上看不到我們存的票價", via }, state: null };
  // 我們更新了存的票價：要數的數字不一樣了，重記基準，不通知
  const samePrices = prev?.np?.join() === prices.join();
  const lines = prices.map(p => `票價 ${p.toLocaleString("en-US")}：出現 ${n.get(p)} 次`);
  const j = compareLines({ url, passes, lines, mode: "price", prev: samePrices ? prev : null, date, via });
  j.state.np = prices;
  if (j.result.status === "changed") j.result.detail = "替代頁上的票價變了，請回官網確認";
  return { ...j, result: { ...j.result, priceSeen: passes.filter(p => p.prices?.some(x => n.get(x))).map(p => p.passId) } };
}

/** 規則 8.3.7 的句子存成「N:」開頭。單獨的數字存成不含千分位的數值，雜湊才算得回來 */
const bareLine = (v: number) => `N:${v}`;

/**
 * 規則 8.3.7 上線，或我們更新了存的票價，認得的數字都會變，但官網沒有變：舊基準先補上這些數字，不然會整批假通知。
 * 補上的是今天頁面上有、以前沒在認的；拿掉的是我們已經不存的舊價。之後數字不見了（＝官網改價）才會通知
 */
function adoptBare(prev: PageState, lines: string[], prices: number[]): PageState {
  const before = new Set(prev.np ?? []);
  const gone = new Set([...before].filter(v => !prices.includes(v)).map(v => lineHash(bareLine(v))));
  const fresh = prices.filter(v => !before.has(v)).map(bareLine);
  const add = lines.filter(l => l.startsWith("N:") && (!prev.np || fresh.includes(l)));
  if (!gone.size && !add.length) return prev;
  const fix = (h: string[]) => [...new Set([...h.filter(x => !gone.has(x)), ...add.map(lineHash)])];
  return {
    ...prev, h: fix(prev.h), ...(prev.pend ? { pend: { ...prev.pend, h: fix(prev.pend.h) } } : {}),
    ...(prev.t ? { t: { ...prev.t, ...Object.fromEntries(add.map(l => [lineHash(l), shortText(l)])) } } : {}),
  };
}

/**
 * 規則 8.3.6：原本的句子九成以上不見，而且句數剩不到三分之一，多半是沒抓到內容，先交給 Mac 的 Chrome 看。
 * 只擋伺服器這一關：Mac 開也是這樣，就照 8.3.4 走，真的改版不會被藏起來。有停售的字也不擋
 */
function almostGone(prevH: string[], lines: string[]): boolean {
  if (prevH.length < 10 || lines.length * 3 >= prevH.length || lines.some(l => ENDED_RE.test(l))) return false;
  const now = new Set(lines.map(lineHash));
  return prevH.filter(h => now.has(h)).length <= prevH.length * 0.1;
}

type Mode = "price" | "whole" | "pdf";
/**
 * 規則 8.3.9：只留推薦區標題上面的內容。標題下面還有我們這張票的購買按鈕，所以單獨一行的停售字照留；
 * 限 20 字，推薦票的說明文字裡提到停售的不算。找不到標題就整頁比，寧可多通知
 */
function cutAds(text: string, heading?: string): { text: string; cut: boolean } {
  const ls = text.split("\n");
  const at = heading ? ls.indexOf(heading) : -1;
  if (at < 0) return { text, cut: false };
  return { text: [...ls.slice(0, at), ...ls.slice(at + 1).filter(l => l.length <= 20 && ENDED_RE.test(l))].join("\n"), cut: true };
}

/** 這頁要拿哪些句子來比。why 有字＝沒在盯的原因 */
function readLines(body: Buffer, contentType: string, prices: number[], heading?: string): { lines: string[]; mode: Mode; why: string; bare: number[]; cut: boolean } {
  // PDF 不拆句子（伺服器上沒有好用又輕的 PDF 文字工具），整份比雜湊：檔案換了就算有變
  if (/pdf/i.test(contentType) || body.subarray(0, 5).toString() === "%PDF-") return { lines: [`PDF:${lineHash(body.toString("base64"))}`], mode: "pdf", why: "", bare: [], cut: false };
  const full = htmlToText(decodeHtml(body, contentType));
  const { text, cut } = cutAds(full, heading);
  const lines = fingerprintLines(text);
  // 有沒有抓到內容看整頁：拿掉推薦區後字變少，不代表沒抓到
  const why = unwatchableReason(full, lines);
  const b = barePrices(text, prices);
  const extra = [...b.pairs.map(l => `N:${l}`), ...b.values.map(bareLine)];
  // 沒有價格句子但內容夠多：改比整頁句子（設施清單、範圍頁），前面加記號，換模式時不會被當成整頁都變了
  if (why === "頁面上沒有價格或票價相關的句子") {
    const whole = wholePageLines(text);
    if (whole.length >= 3) return { lines: [...extra, ...whole.map(l => `W:${l}`)], mode: "whole", why: "", bare: b.values, cut };
  }
  return { lines: [...extra, ...lines], mode: "price", why, bare: b.values, cut };
}

function compareLines(a: { url: string; passes: WatchedPass[]; lines: string[]; mode: Mode; prev: PageState | null; date: string; via?: "mac" }): { result: PageResult; state: PageState } {
  const { url, passes, lines, mode, prev, date, via } = a;
  // 句子太多的頁（整頁模式）只存前 300 句的短原文，免得一頁就塞爆存放空間
  const t = mode === "pdf" ? undefined : Object.fromEntries(lines.slice(0, 300).map(l => [lineHash(l), shortText(l)]));
  const state: PageState = { h: lines.map(lineHash), first: prev?.first ?? date, last: date, v: FP_VERSION, t, m: mode };
  if (prev && (prev.v ?? 1) !== FP_VERSION) return { result: { url, passes, status: "same", mode, via, detail: "比對規則更新，重記基準" }, state: { ...state, spa: prev.spa } };
  if (!prev) return { result: { url, passes, status: "baseline", mode, via, detail: `第一次抓，記下 ${lines.length} 句當基準${mode === "whole" ? "（這頁沒有價格，比整頁句子）" : ""}` }, state };
  // 舊指紋裡現在算雜訊的行（例如規則 8.3.1 後來加的評價）先拿掉，不然新規則上線那天會全部變成「少了」
  const prevH = prev.h.filter(h => { const old = prev.t?.[h]; return old === undefined || !isNoiseLine(old); });
  const base = new Set(prevH), cur = new Set(state.h);
  const switched = !!prev.m && prev.m !== mode;
  if (!switched && base.size === cur.size && prevH.every(h => cur.has(h))) return { result: { url, passes, status: "same", mode, via }, state };

  // 規則 8.3.4：連續兩次（不同天）都看到同樣的變動才通知。沒確認前基準不動，只記下今天看到的版本
  const wait: PageState = { ...prev, h: prevH, last: date, errs: undefined, spa: undefined, pend: { h: state.h, date, m: mode } };
  const pending = { result: { url, passes, status: "pending" as const, mode, via, detail: "跟上次不一樣，等明天再確認" }, state: wait };
  const pend = prev.pend;
  if (!pend || pend.date >= date || pend.m !== mode) return pending;
  const seen = new Set(pend.h);
  if (mode === "whole") {
    const both = state.h.filter(h => seen.has(h)).length;
    const all = new Set([...state.h, ...pend.h]).size;
    if ((all - both) / all > UNSTABLE_SHARE) return { result: { url, passes, status: "unwatchable", mode, via, detail: UNSTABLE }, state: wait };
  }
  // 只留兩次都有的變動：新句子兩次都在、舊句子兩次都不在。別處天天在變的廣告不會通知，也不會擋住真的改價
  const confirmed = lines.filter(l => { const h = lineHash(l); return base.has(h) || seen.has(h); });
  const d = diffFingerprint(prevH.filter(h => cur.has(h) || !seen.has(h)), confirmed, prev.t);
  // 換比對方式時兩邊的句子本來就對不上：開始有價格就只列價格句，價格不見就只列不見的價格句，不列整頁句子
  if (switched && mode === "whole") { d.added = []; d.addedCount = 0; d.ended = false; }
  else if (switched) { d.removed = []; d.removedCount = 0; }
  if (!d.addedCount && !d.removedCount) return pending;
  // 確認過的併進基準；還沒確認的留在 pend，明天再看
  if (!switched) {
    const kept = new Set(prevH.filter(h => cur.has(h) || seen.has(h)));
    for (const l of confirmed) kept.add(lineHash(l));
    state.h = [...kept];
    if (t) state.t = Object.fromEntries(state.h.flatMap(h => { const s = t[h] ?? prev.t?.[h]; return s === undefined ? [] : [[h, s]]; }));
    if (kept.size !== cur.size || state.h.some(h => !cur.has(h))) state.pend = wait.pend;
  }
  const pdf = mode === "pdf";
  return {
    result: {
      url, passes, status: "changed", mode, via,
      detail: pdf ? "PDF 檔案換了" : `${switched ? (mode === "price" ? "這頁開始出現價格句子：" : "這頁的價格句子連續兩次都不見：") : ""}新增 ${d.addedCount} 句、少了 ${d.removedCount} 句${mode === "whole" && !switched ? "（整頁句子）" : ""}`,
      added: pdf ? [] : d.added, pairs: pdf ? undefined : pairChanges(d.removed, d.added), addedCount: d.addedCount, removedCount: d.removedCount, ended: d.ended,
    },
    state,
  };
}

export interface RunOptions {
  store?: Store;
  fetcher?: Fetcher;
  now?: Date;
  /** 幾毫秒後不再開始新的請求（Vercel 函式最長 300 秒，留 60 秒存檔） */
  budgetMs?: number;
  targets?: Target[];
  hostGapMs?: number;
  concurrency?: number;
}

export async function runMonitor(opts: RunOptions = {}): Promise<MonitorReport | { refused: string }> {
  const store = opts.store ?? getStore();
  if (!store) return { refused: "記錄用的 Upstash 沒設定，不跑（不能比對，也存不了報告）" };
  const now = opts.now ?? new Date();
  const date = today(now);
  if ((await store.incr(`monitor:runs:${date}`)) > RUNS_PER_DAY) return { refused: `今天已經跑過 ${RUNS_PER_DAY} 次` };

  const t0 = Date.now();
  const deadline = t0 + (opts.budgetMs ?? 230_000);
  const fetcher = opts.fetcher ?? defaultFetcher;
  const gap = opts.hostGapMs ?? HOST_GAP_MS;
  const targets = opts.targets ?? monitorTargets();
  const hosts = monitorHosts(targets);
  const fp = await store.hgetallText(FP_KEY);
  const newsState = await store.hgetallText(NEWS_KEY);
  const fpOut: Record<string, string> = {};
  const newsOut: Record<string, string> = {};
  const pages: PageResult[] = [];
  const news: NewsResult[] = [];
  let fetches = 0;
  const maxFetch = monitorMaxFetch();

  /** 每個網站自己排隊：同一網站一次一個、中間隔 gap；不同網站同時抓 */
  const get = async (url: string, lastAt: { t: number }) => {
    if (Date.now() > deadline || fetches >= maxFetch) throw new Error("__skip__");
    const wait = lastAt.t + gap - Date.now();
    if (wait > 0) await sleep(wait);
    fetches++;
    try { return await fetcher(url); } finally { lastAt.t = Date.now(); }
  };

  const doHost = async (host: string) => {
    const lastAt = { t: 0 };
    const hostTargets = targets.filter(t => t.host === host);
    const h = hosts.find(x => x.host === host)!;
    let robots = "";
    try {
      const r = await get(`${new URL(h.home).origin}/robots.txt`, lastAt);
      if (r.status === 200 && !/<html/i.test(r.body.subarray(0, 500).toString())) robots = r.body.toString("utf-8");
    } catch (e) {
      if ((e as Error).message === "__skip__") {
        for (const t of hostTargets) pages.push({ url: t.url, passes: t.passes, status: "skipped", detail: "時間或次數不夠，明天再抓" });
        news.push({ host, passes: h.passes, status: "skipped" });
        return;
      }
      // robots.txt 抓不到＝沒有限制（慣例），照常抓
    }
    const allowed = (u: string) => robots ? robotsAllows(robots, new URL(u).pathname + new URL(u).search) : true;

    for (const t of hostTargets) {
      const k = urlKey(t.url);
      const prev: PageState | null = fp[k] ? JSON.parse(fp[k]) : null;
      if (!allowed(t.url)) { pages.push({ url: t.url, passes: t.passes, status: "robots", detail: "robots.txt 不准自動抓，不盯" }); continue; }
      if (NO_AUTOMATED[host]) { pages.push({ url: t.url, passes: t.passes, status: "terms", detail: `網站條款不允許：${NO_AUTOMATED[host]}` }); continue; }
      try {
        const r = await get(t.url, lastAt);
        if (r.status >= 400) throw new Error(r.status === 404 || r.status === 410 ? `頁面不見了（${r.status}）` : r.status === 403 || r.status === 429 ? `擋自動抓取（${r.status}），不繞過` : `HTTP ${r.status}`);
        const j = judgePage({ url: t.url, passes: t.passes, body: r.body, contentType: r.contentType, prev, date, alt: t.alt ?? false });
        pages.push(j.result);
        if (j.state) fpOut[k] = JSON.stringify(j.state);
      } catch (e) {
        if ((e as Error).message === "__skip__") { pages.push({ url: t.url, passes: t.passes, status: "skipped", detail: "時間或次數不夠，明天再抓" }); continue; }
        const msg0 = errText(e);
        // 已知是單頁 App：伺服器的 404 不算數，留給 Mac 的 Chrome 判斷（指紋與失敗天數都不動）
        if (prev?.spa && /^頁面不見了/.test(msg0)) { pages.push({ url: t.url, passes: t.passes, status: "unwatchable", detail: `${SPA_404}（${msg0}）` }); continue; }
        // 抓不到時保留上次的指紋（不覆蓋），只記連續失敗天數：明天抓到時還能跟最後一次好的比
        const errs = (prev?.errs ?? 0) + 1;
        if (prev) fpOut[k] = JSON.stringify({ ...prev, errs } satisfies PageState);
        const msg = msg0;
        // 頁面不見了（404／410）是很強的訊號：改網址、改版或停售（12-16 實跑：首爾 Discover Seoul Pass 4 頁、MVV 1 頁）。
        // 第一天當「有變」列進要處理，之後幾天只記錯誤，不天天重複通知
        if (/^頁面不見了/.test(msg) && errs === 1) pages.push({ url: t.url, passes: t.passes, status: "changed", detail: `${msg}：可能改網址、改版或停售，要重找來源`, gone: true, errorDays: errs });
        else pages.push({ url: t.url, passes: t.passes, status: "error", detail: msg, errorDays: errs });
      }
    }

    // 規則 8.3.8：只有替代頁的網站不看新聞頁，觀光局的新聞跟這幾張票無關
    if (hostTargets.every(t => t.alt)) return;

    // 新聞頁
    if (NO_AUTOMATED[host]) { news.push({ host, passes: h.passes, status: "robots", detail: "網站條款不允許，不抓" }); return; }
    const ns: NewsState | null = newsState[host] ? JSON.parse(newsState[host]) : null;
    try {
      let newsUrl = ns?.url ?? null;
      const stale = !ns || (Date.parse(date) - Date.parse(ns.foundAt)) / 864e5 >= NEWS_REFIND_DAYS;
      if (stale) {
        if (!allowed(h.home)) { news.push({ host, passes: h.passes, status: "robots", detail: "robots.txt 不准抓首頁" }); return; }
        const home = await get(h.home, lastAt);
        newsUrl = home.status < 400 ? findNewsLink(decodeHtml(home.body, home.contentType), home.url) : null;
      }
      if (!newsUrl) {
        newsOut[host] = JSON.stringify({ url: null, foundAt: stale ? date : ns!.foundAt, seen: [] } satisfies NewsState);
        news.push({ host, passes: h.passes, status: "not_found", detail: "首頁找不到新聞／お知らせ連結" });
        return;
      }
      if (!allowed(newsUrl)) { news.push({ host, newsUrl, passes: h.passes, status: "robots", detail: "robots.txt 不准抓新聞頁" }); return; }
      const r = await get(newsUrl, lastAt);
      if (r.status >= 400) throw new Error(`新聞頁 HTTP ${r.status}`);
      // 標題太短是選單（「一覧」「More」），太長是整段文字，都不是一則新聞
      const items = extractLinks(decodeHtml(r.body, r.contentType), r.url).filter(l => l.title.length >= 6 && l.title.length <= 160);
      const ids = [...new Set(items.map(l => lineHash(l.href)))];
      // 換了新聞頁網址（30 天重找到不同頁）要重新建基準，不然整頁都算新的
      const sameUrl = ns?.url === newsUrl && ns.seen.length > 0;
      const seen = new Set(sameUrl ? ns!.seen : []);
      const fresh = sameUrl ? items.filter(l => !seen.has(lineHash(l.href))) : [];
      const uniqFresh = [...new Map(fresh.map(l => [l.href, l])).values()];
      const hits = uniqFresh.filter(l => isTicketNews(l.title));
      // 看過的連結留最近 500 個：新聞頁通常一頁 20～50 則，夠記好幾個月
      newsOut[host] = JSON.stringify({ url: newsUrl, foundAt: stale ? date : ns!.foundAt, seen: [...new Set([...ids, ...(sameUrl ? ns!.seen : [])])].slice(0, 500) } satisfies NewsState);
      if (!sameUrl) news.push({ host, newsUrl, passes: h.passes, status: "baseline", detail: `第一次抓，記下 ${ids.length} 則當基準` });
      else news.push({
        host, newsUrl, passes: h.passes, status: hits.length ? "new" : "same",
        items: hits.slice(0, 10).map(l => ({ title: l.title.slice(0, 120), url: l.href, ended: ENDED_RE.test(l.title) })),
        otherNew: uniqFresh.length - hits.length,
      });
    } catch (e) {
      if ((e as Error).message === "__skip__") { news.push({ host, passes: h.passes, status: "skipped" }); return; }
      news.push({ host, newsUrl: ns?.url ?? undefined, passes: h.passes, status: "error", detail: errText(e) });
    }
  };

  // 同時跑幾個網站：Vercel 300 秒內要跑完一百多頁；同一網站仍一次一個
  const queue = hosts.map(h => h.host);
  const workers = Array.from({ length: opts.concurrency ?? 8 }, async () => { for (let h; (h = queue.shift()); ) await doHost(h); });
  await Promise.all(workers);

  await store.hsetMany(FP_KEY, fpOut);
  await store.hsetMany(NEWS_KEY, newsOut);

  const counts = { baseline: 0, same: 0, pending: 0, changed: 0, unwatchable: 0, error: 0, robots: 0, terms: 0, skipped: 0, newsHits: 0, newsNotFound: 0 };
  for (const p of pages) counts[p.status]++;
  for (const n of news) { if (n.status === "new") counts.newsHits += n.items?.length ?? 0; if (n.status === "not_found") counts.newsNotFound++; }
  const order: PageStatus[] = ["changed", "pending", "error", "unwatchable", "robots", "terms", "skipped", "baseline", "same"];
  pages.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || a.url.localeCompare(b.url));
  news.sort((a, b) => a.host.localeCompare(b.host));
  const report: MonitorReport = { date, startedAt: new Date(t0).toISOString(), ms: Date.now() - t0, fetches, pages, news, counts };
  await store.setText(reportKey(date), JSON.stringify(report), REPORT_TTL);
  await store.setText(LATEST_KEY, date, REPORT_TTL);
  return report;
}

/** 管理頁用：最近一次的報告 */
export async function latestMonitorReport(store = getStore()): Promise<MonitorReport | null> {
  if (!store) return null;
  const d = await store.getText(LATEST_KEY);
  if (!d) return null;
  const s = await store.getText(reportKey(d));
  return s ? (JSON.parse(s) as MonitorReport) : null;
}
