/**
 * 給地區找票，第 ② 步：每張票找頁面＋排除停售的票（F4）
 *
 * 輸入是第 ① 步（region.ts）存下來的清單：21 個系列各挑 1 張代表，加上標準答案判定「算錯」的停售票（考程式抓不抓得出來）。
 * 每張：Gemini 搜尋這張票的頁面 → 程式打開每個網址檢查：打得開、內容有票名與價格、有沒有寫停售或「找不到頁面」。
 * 設計與門檻見 vault：03 驗證/考題/【評測】比價王：給地區找出有哪些票（② 那一段，2026-12-02 Camilla 同意）
 *
 * 執行：npm run extract:region-pages -- <第①步批次> --dry    不呼叫 AI：只檢查第 ① 步 AI 附的網址（免費試流程）
 *       npm run extract:region-pages -- <第①步批次> --reuse=<這支程式的批次>   不呼叫 AI：重用上次搜尋到的網址，重新打開檢查、重新判斷
 *       加 --ai-read：每個打得開的頁面請 AI 讀（附原句、程式核對），不加就是程式自己比票名
 *       加 --session=<資料夾>：在對話中考，不呼叫付費 AI（2027-01-01 Camilla 選）。題目寫到 ask/，Claude 把回答寫到 answer/，同一行重跑就接著做；
 *       打開過的網頁存在 pages/，最後一次可以在連不到官網的機器上算分。加 --no-fetch 就只用存下的網頁
 *       npm run extract:region-pages -- <第①步批次> --paid   正式跑（每張 1 次搜尋，跑之前先報費用給 Camilla）
 *
 * 為什麼停售由程式判斷、不問 AI：F5、F8 證明 AI 的判斷不可靠，第 ① 步也看到 AI 把舊商品當成現行的票。
 * 為什麼不用每個地區的官方網域名單：那就是 F4 要證明可以不做的人工設定（12-01 Camilla 選乙：用通用規則＋全球售票平台名單）。
 */
import { writeFileSync, mkdirSync, readFileSync, readdirSync } from "fs";
import { join } from "path";
import { createHash } from "crypto";
import { spawn } from "child_process";
import { tmpdir } from "os";
import { existsSync, mkdtempSync, rmSync } from "fs";
import { ROOT, MODEL, callAI, requireEnv, htmlToText } from "./lib";
import { REGIONS, flaggedEnded } from "./region";
import { safeFetch, isPublicUrl, SafeFetchError } from "../../lib/safe-fetch";
import { robotsAllows } from "../../lib/monitor/run";
import { alternativeOk, alternativePrompt, blockedSites, needsAlternative, OFFICIAL_ROLES, pickAlternatives, refuse, type Alternative } from "./alternatives";
import { againPrompt, findPrompt, homesToWalk, officialOf, officialOk, readListed, siteLinks, WALK, type Listed, type Official, type SiteLink } from "./official-page";

export const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";
/**
 * 跟網站要的語言（2026-12-07，F4 ③ 後 Camilla 選甲）：先繁中、再日文。
 * 有些官網照瀏覽器語言換內容：FunPASS 沒指定語言給英文版、美金，要繁中才給「3合1、NT$」。
 * 使用者是台灣人，本來就該看台幣價格；沒有繁中版的日本官網會給日文，條款原文還是讀得到。
 */
export const ACCEPT_LANG = "zh-TW,zh;q=0.9,ja;q=0.8,en;q=0.5";

/** 全球售票平台（不分地區，跟 region.ts 的 PLATFORMS 同一個想法：規則層維護，不算插手） */
const PLATFORM_DOMAINS = ["klook.com", "kkday.com", "jorudan.co.jp", "activityjapan.com", "veltra.com", "asoview.com", "his-j.com", "jtb.co.jp", "rakuten.co.jp", "l-tike.com", "otopa.jp", "myroute.fun", "okinawa-smashif.com"];
/** 不採用：個人部落格平台（評測文件 12-01 決定的「不採用」名單） */
const BLOG_DOMAINS = ["ameblo.jp", "note.com", "hatenablog.com", "hatena.ne.jp", "fc2.com", "livedoor.blog", "blogspot.com", "pixnet.net", "medium.com", "tabirai.net"];

/** 找不到頁面（網站改版後舊網址常回 200，要看內容；跟 search.ts 同一個想法）
 * 2026-12-09 奧地利 F4 前補德文、歐元：原本只認日文、中文、日圓台幣，歐洲的頁面「有價格」永遠判不出來。
 * 這是語言規則（所有德語區、歐元區都受益），不是只為奧地利設定，照 F4 ⑤ 不算插手 */
const NOT_FOUND = /ページが見つかりません|お探しのページ|404 Not Found|Page not found|找不到頁面|頁面不存在|该页面不存在|ページは存在しません|Seite nicht gefunden|Seite existiert nicht/i;
/** 停售的字樣：只看頁面前段（後段常是別的商品或新聞列表，容易誤判） */
const ENDED = /販売(を)?終了|販売(を)?停止|販売中止|受付(を)?終了|取り扱い(を)?終了|取扱終了|サービス(を)?終了|停止販售|停售|已停止販售|已下架|no longer (available|sold)|discontinued|nicht mehr erhältlich|nicht mehr verfügbar|Verkauf eingestellt/i;
const PRICE = /[¥￥]\s?\d|\d[\d,]*\s?円|NT\$\s?\d|HK\$\s?\d|US\$\s?\d|\d[\d,]*\s?(日圓|日元)|€\s?\d|\d[\d.,]*\s?(€|EUR\b|歐元)/;

type Check = { url: string; finalUrl?: string; host: string; kind: "售票平台" | "不採用" | "其他網站"; status: string; notFound: boolean; ended: string; nameHit: number; price: boolean; usable: boolean; rendered?: boolean; oldNews?: string; noPrice?: boolean;
  ai?: { same_ticket: boolean; name_quote: string; price_quote: string; status: string; status_quote: string; verified: { name: boolean; price: boolean; status: boolean } }; aiUsage?: any; _text?: string;
  /** 官網擋住時另外找的官方頁（規則 8.37） */
  alt?: Alternative;
  /** 是哪一種官方單位的頁面，空字串是不是官方（規則 8.38）。沒有這一格＝這次沒檢查（--dry） */
  official?: Official;
  /** 頁面上有這張票，但不是官方頁，或看不出還在不在賣（規則 8.38），所以不算 */
  unofficial?: boolean;
  /** 從官網首頁往下找到的 */
  walked?: boolean;
  _links?: SiteLink[] };

const hostOf = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const kindOf = (h: string): Check["kind"] => PLATFORM_DOMAINS.some(d => h === d || h.endsWith("." + d)) ? "售票平台" : BLOG_DOMAINS.some(d => h === d || h.endsWith("." + d)) ? "不採用" : "其他網站";

/**
 * 擋內部位址（《資安清單》第 4 條 SSRF）。2026-12-09 改用 lib/safe-fetch.ts 的檢查：
 * 原本只看 DNS 查到的第一個 IP、字串比對漏了 100.64/10 與 ::ffff:127.0.0.1 這類寫法，也不管轉址落點。
 * 這裡只剩給 Chrome 用（Chrome 自己連線，擋不到連線當下）；直接抓一律走 safeFetch
 */
export const isPublic = isPublicUrl;

/**
 * 票名有幾成「連續地」出現在頁面上：票名（去掉括號裡的補充）最長有多長的一段原封不動出現在頁面，除以票名長度。
 * 名字寫法常有空格、括號、全半形差異，先統一。
 *
 * 2026-12-02 改（② 第一次跑後）：原本用「兩個字一組有幾成出現」，停售的「沖縄エンジョイパス」被 JTB とくとくパス 的頁面命中 62%
 * （頁面根本沒有エンジョイ，只是「沖縄」「パス」等零散的字都有）。改成看連續的一段，相似但不同的票名就分得開。
 */
function nameScore(name: string, text: string): number {
  const norm = (s: string) => s.normalize("NFKC").toLowerCase().replace(/[\s・･\-－—（）()［］\[\]「」『』【】<>＜＞!！?？,，.。:：/／+＋"'“”]/g, "");
  const core = norm(name.replace(/[（(【\[].*?[）)】\]]/g, "")) || norm(name);
  const t = norm(text);
  if (core.length < 2) return 0;
  let best = 0;
  for (let i = 0; i < core.length && core.length - i > best; i++) {
    let lo = best + 1, hi = core.length - i;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (t.includes(core.slice(i, i + mid))) { best = mid; lo = mid + 1; } else hi = mid - 1; }
  }
  return best / core.length;
}

/**
 * 頁面內容是瀏覽器裡跑程式才產生的（例：Jorudan 售票頁），直接抓只拿到空殼。
 * 用這台電腦上的 Chrome 在背景打開，讀它產生後的內容（2026-12-02，② 第一次跑後加）。
 * 只用在「打得開但內容幾乎是空的」頁面；**被擋（403 等）的不用 Chrome 再試**，那等於繞過對方的阻擋
 */
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
/**
 * 網站防機器人系統的擋頁（2026-12-08，F4 東京 Camilla 選甲）。
 * 為什麼：都營（kotsu.metro.tokyo.jp）用 Incapsula，同一個網站連續抓幾次就回一頁 82 字的「Request unsuccessful. Incapsula incident ID」，
 * 程式以前把這頁當成條款內容交給 AI，AI 讀不到「江東01、座席定員制バス除外」就把都營巴士當全線可搭＝太樂觀。
 * 擋頁一定很短，只在字數少時判斷，避免正文剛好提到 Cloudflare 被誤判。回傳擋的系統名稱，不是擋頁回空字串
 */
export function blockedBy(text: string): string {
  if (!text || text.length > 1500) return "";
  if (/Incapsula incident|_Incapsula_Resource/i.test(text)) return "Incapsula";
  if (/Pardon Our Interruption/i.test(text)) return "Imperva";
  if (/Just a moment\.\.\.|Attention Required!? \| Cloudflare|cf-chl|Checking your browser/i.test(text)) return "Cloudflare";
  if (/Access Denied[\s\S]*Reference #/i.test(text)) return "Akamai";
  if (/Request unsuccessful/i.test(text)) return "防機器人系統";
  // Wiener Linien 官網（2027-01-01）：以前不認得，把擋人頁當內容，在賣的票被寫成「找不到頁面」
  if (/Radware (Captcha )?Page|Verifying your browser before proceeding/i.test(text)) return "Radware";
  return "";
}

/**
 * 同一個網站的請求至少隔 HOST_GAP_MS（2026-12-08，同上）。
 * 為什麼：成功的幾輪都營頁只抓 1 頁；被擋那輪連抓 2 頁（直接抓＋Chrome，共 4 次請求）。放慢是最便宜的避免方法
 */
const HOST_GAP_MS = 5000;
/** 被擋之後等多久再用 Chrome 重試：這類系統多半是短時間的頻率限制 */
export const BLOCK_WAIT_MS = 30000;
const lastHit = new Map<string, number>();
export async function paceHost(url: string): Promise<void> {
  const h = hostOf(url);
  const wait = (lastHit.get(h) ?? 0) + HOST_GAP_MS - Date.now();
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  lastHit.set(h, Date.now());
}

export function renderWithChrome(url: string): Promise<string> {
  if (!existsSync(CHROME)) return Promise.resolve("");
  // 每次用自己的暫存設定檔（2026-12-08）：原本所有呼叫共用同一個 user-data-dir，上一個 Chrome 沒收乾淨就鎖住設定檔，
  // 後面的 Chrome 一啟動就結束、什麼都沒輸出。都營東京フリーきっぷ頁因此連兩輪只拿到 82 字（12-07 拿到 6,094 字）
  const profile = mkdtempSync(join(tmpdir(), "region-pages-chrome-"));
  return new Promise(res => {
    const out: Buffer[] = [];
    const p = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--lang=zh-TW", `--user-data-dir=${profile}`, "--virtual-time-budget=8000", "--dump-dom", url], { stdio: ["ignore", "pipe", "ignore"] });
    const timer = setTimeout(() => p.kill(), 30000);
    p.stdout.on("data", d => out.push(d));
    p.on("close", () => {
      clearTimeout(timer);
      try { rmSync(profile, { recursive: true, force: true }); } catch { /* 刪不掉就留在暫存資料夾，系統會清 */ }
      res(Buffer.concat(out).toString("utf8"));
    });
  });
}

/**
 * 往下多看一層：找到的頁面上，連到「條款類」頁面的連結（2026-12-07，F4 ③ 後 Camilla 選甲）。
 * 為什麼：② 常找到首頁或商品頁，排除條款（例：周遊パス「不含 117 高速巴士」）寫在另一頁「ご利用の注意」。
 * 漏讀排除＝太樂觀的錯，所以讀條款前把同一個網站的條款頁也抓來。
 * 通用規則（不分地區）：連結文字或網址像「利用條件、注意事項、常見問題、規約」，只收同一個網站，最多 max 個。
 */
/**
 * 2026-12-08 加「使える施設、ご利用ガイド、適用路線」這類：F4 東京 ④ 的ぐるっとパス，107 個設施清單在「使える施設」頁，
 * 舊規則只認「規約、注意事項」，往下一層抓到 0 頁，整張票被當成不涵蓋任何設施；東京フリーきっぷ 的
 * 「座席定員制バス不能搭」在都營的「各種乗車券と適用路線」頁。景點通票的設施清單、交通票的適用範圍跟條款一樣影響金額
 */
const TERMS_LINK = /利用条件|ご利用の注意|ご利用案内|利用ガイド|注意事項|よくある(ご)?質問|規約|利用規則|使用說明|使用須知|常見問題|購買須知|使える施設|対象施設|施設一覧|参加施設|利用できる施設|適用路線|ご利用いただける|對象設施|可使用設施|設施一覽|faq|terms|conditions|notice|guide|facilities|attractions|spots/i;
/** 網站本身的規約、隱私權、公司資訊（頁尾常見，跟票無關；2026-12-07 乾跑時 JTB 抓到「サイトご利用にあたって」） */
// 2026-12-08 加 safety、安全：「guide」會抓到東京 Metro 的安全指南（safetyguide、safety_pocketguide），跟票無關
const SITE_POLICY = /サイト|ウェブ|web ?site|個人情報|プライバシー|privacy|cookie|クッキー|会社概要|運営|webmaster|operate|免責|著作権|sitemap|safety|安全/i;
// 上限從 2 改 4（2026-12-08）：加了設施清單、適用路線之後，2 個常被 FAQ、規約先佔掉
export function termsLinks(html: string, base: string, max = 4): string[] {
  const safe = (u: string) => { try { return decodeURIComponent(u); } catch { return u; } };
  const baseHost = hostOf(base);
  const out: string[] = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let href: string;
    try { href = new URL(m[1], base).href; } catch { continue; }
    if (!/^https?:/.test(href) || hostOf(href) !== baseHost || href.replace(/\/$/, "") === base.replace(/\/$/, "")) continue;
    const label = m[2].replace(/<[^>]+>/g, " ").trim();
    const path = safe(new URL(href).pathname);
    if (!TERMS_LINK.test(label) && !TERMS_LINK.test(path)) continue;
    if (SITE_POLICY.test(label) || SITE_POLICY.test(path)) continue;
    // 網站首頁（路徑只有 0～1 層，例：/jp?anchor_id=facilities）不收：乾跑時 GO TOKYO 首頁被抓兩次，1.5 萬字都跟票無關
    if (path.split("/").filter(Boolean).length <= 1) continue;
    // PDF 先不收：htmlToText 讀不了 PDF（乾跑時那霸巴士頁連到的運送約款 PDF 讀出 15 萬字亂碼），之後要收再接 PDF 轉文字
    if (/\.(pdf|jpe?g|png|zip|docx?|xlsx?)$/i.test(path)) continue;
    if (!out.includes(href)) out.push(href);
    if (out.length >= max) break;
  }
  return out;
}

/** 設施清單頁：網址看起來是「使える施設、attractions、spots」的 */
export const FACILITY_PAGE = /facilit|施設|attraction|spot/i;

/**
 * 設施清單頁底下的子頁（2026-12-08）：ぐるっとパス 的「使える施設」只列 7 個地區，
 * 107 個設施、每個是「入場」還是「割引」在 /grutto/facilities/01/～07/。只收網址在這一頁底下的連結，
 * 不收別的路徑，免得把整個網站抓進來
 */
export function childLinks(html: string, base: string, max = 10): string[] {
  const dir = new URL(base).pathname.replace(/\/?$/, "/");
  const out: string[] = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["']/gi)) {
    let u: URL;
    try { u = new URL(m[1], base); } catch { continue; }
    if (hostOf(u.href) !== hostOf(base) || !u.pathname.startsWith(dir) || u.pathname.replace(/\/$/, "") === dir.replace(/\/$/, "")) continue;
    if (/\.(pdf|jpe?g|png|zip|docx?|xlsx?)$/i.test(u.pathname)) continue;
    const href = u.origin + u.pathname;
    if (!out.includes(href)) out.push(href);
    if (out.length >= max) break;
  }
  return out;
}

/**
 * 舊的新聞或公告頁不能當「現在還在賣」的證據（2026-12-02，② 第一次跑後加）：
 * my route 2023-05-29「セットチケット販売開始」的新聞頁還在，停售的套票就被判成可用。
 * 規則：網址或頁面看起來是新聞／公告（news、topics、お知らせ、公開日…），頁面前段出現的日期最新的一個超過 12 個月 → 舊新聞
 */
function oldNews(url: string, head: string): string {
  const newsLike = /news|topics|info(rmation)?\/|article|archives|press|\/\d{4}\/\d{2}\//i.test(url) || /公開日|発行日|掲載日|お知らせ|ニュース|プレスリリース|發佈日期|發行日期/.test(head);
  if (!newsLike) return "";
  const dates: number[] = [];
  for (const m of head.matchAll(/(20\d{2})\s*[年\/.\-]\s*(\d{1,2})\s*[月\/.\-]\s*(\d{1,2})/g)) dates.push(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  for (const m of head.matchAll(/(\d{1,2})\/(\d{1,2})\/(20\d{2})/g)) dates.push(Date.UTC(+m[3], +m[2] - 1, +m[1]));
  if (!dates.length) return "";
  const newest = Math.max(...dates);
  return Date.now() - newest > 365 * 864e5 ? new Date(newest).toISOString().slice(0, 10) : "";
}

/** 沒寫種類的當成網頁：有些小業者的伺服器不寫 */
export const isReadablePage = (type?: string) => !type || /html|text\/plain/i.test(type);

async function checkUrl(url: string, name: string): Promise<Check> {
  const host = hostOf(url);
  const base: Check = { url, host, kind: kindOf(host), status: "", notFound: false, ended: "", nameHit: 0, price: false, usable: false };
  if (!(await isPublic(url))) return { ...base, status: "不檢查（不是公開網址）" };
  try {
    await paceHost(url);
    // safeFetch：每一跳轉址都檢查是不是內部位址、邊讀邊數大小（超過 5MB 中斷）。評測腳本是 Camilla 自己電腦跑的，不算全站次數
    const r = await safeFetch(url, { headers: { "User-Agent": UA, "Accept-Language": ACCEPT_LANG }, timeoutMs: 15000, countToSiteLimit: false });
    const buf = r.body;
    // 搜尋來源是 Google 的轉址網址（vertexaisearch…），要看最後落在哪個網站才能分售票平台、部落格
    const finalHost = hostOf(r.url);
    if (finalHost && finalHost !== base.host) { base.finalUrl = r.url; base.host = finalHost; base.kind = kindOf(finalHost); }
    if (r.status === 403 || r.status === 429 || r.status === 503) return { ...base, status: `擋自動抓取（${r.status}）` };
    // PDF、圖片讀出來是亂碼，不能當成有內容的頁面（2027-01-01 考試有 3 頁 PDF 被當成 200 送給 AI 讀）
    if (r.ok && !isReadablePage(r.headers["content-type"])) return { ...base, status: `不是網頁（${r.headers["content-type"]}），讀不了` };
    let raw = new TextDecoder("utf-8").decode(buf);
    let text = htmlToText(raw);
    let rendered = false;
    // 被防機器人系統擋的頁面不是內容（2026-12-08），標「擋自動抓取」，不當成頁面不存在。
    // 2027-01-01 起不再等 30 秒換 Chrome 重試（規則 8.37，決定 165）：網站不想被程式讀，改找別的官方頁
    let blocked = blockedBy(text);
    if (blocked) return { ...base, status: `擋自動抓取（${blocked}）` };
    // 交給 Chrome 前再擋一次：Chrome 自己連線，safeFetch 管不到
    if (r.ok && (text.length < 1500 || nameScore(name, text) < 0.3) && await isPublic(r.url || url)) {
      await paceHost(r.url || url);
      const html = await renderWithChrome(r.url || url);
      if (html) { const t2 = htmlToText(html); blocked = blockedBy(t2); if (!blocked && t2.length > text.length) { text = t2; raw = html; rendered = true; } }
    }
    if (blocked) return { ...base, status: `擋自動抓取（${blocked}）` };
    const head = text.slice(0, 4000);
    const notFound = r.status === 404 || r.status === 410 || NOT_FOUND.test(head);
    const ended = head.match(ENDED)?.[0] ?? "";
    const nameHit = nameScore(name, text);
    const price = PRICE.test(text);
    const old = oldNews(r.url || url, head);
    // 價格寫在圖片裡的官網常常看不到價格（周遊パス 官網首頁），票名命中八成以上就不要求價格，另外記「沒看到價格」（2026-12-02 加）
    const nameOk = nameHit >= 0.6 && (price || nameHit >= 0.8);
    const usable = r.ok && !notFound && !ended && !old && nameOk && base.kind !== "不採用";
    return { ...base, status: String(r.status), notFound, ended, nameHit, price, usable, rendered, oldNews: old, noPrice: nameOk && !price, _text: r.ok && !notFound ? text : undefined, _links: r.ok && !notFound ? siteLinks(raw, r.url || url, name, nameScore) : undefined };
  } catch (e: any) {
    if (e instanceof SafeFetchError && e.kind === "too_large") return { ...base, status: "檔案太大，不檢查" };
    if (e instanceof SafeFetchError && e.kind === "blocked_address") return { ...base, status: "不檢查（不是公開網址）" };
    return { ...base, status: `打不開（${String(e.kind === "timeout" ? "逾時" : e.message ?? e).slice(0, 30)}）` };
  }
}

/**
 * --ai-read（2026-12-02 Camilla 選甲）：AI 讀頁面、附原句，程式核對原句真的在頁面上。
 * 為什麼：程式自己比票名，寬了停售的票混進來（Enjoy Pass），嚴了真的票漏掉（AI 寫的票名比頁面長）。
 * 認出「名字寫法不同的同一張票」是 AI 擅長的；AI 會編，所以每個判斷都要附頁面原句，程式逐字核對（跟讀條款同一招，F5、F8）。
 * AI 只讀這一頁、不判斷其他事；用不用這頁、算不算停售還是程式決定。
 */
const normQ = (s: string) => s.normalize("NFKC").replace(/\s+/g, "");
const quoted = (q: string, text: string) => !!q && normQ(q).length >= 4 && normQ(text).includes(normQ(q));
// 2026-12-02 改成「同一系列就算」（Camilla 選甲）：第 ① 步召回率以系列算（12-01 Camilla 選甲），② 原本要求對到某個方案，
// FunPASS「超值2合1方案」對官網首頁（介紹整個系列）被判不同。兩步定義對齊；看過結果才改，所以要用新的一輪搜尋驗證
const readPrompt = (name: string, issuer: string, text: string) => `下面是一個網頁的文字。請判斷這頁有沒有在介紹或販售「${name}」（發行單位：${issuer || "不明"}）這張票。
名稱寫法可能不同（省略公司名、中日英不同寫法）。**同一個系列的其他版本都算**（其他天數、其他方案或組合，例如 1 日券與 3 日券、2 合 1 與 3 合 1）；不同系列的票（只是名字相似、或同一家公司的別的系列）不算。
只根據這頁的文字回答，不要用其他知識。

只輸出 JSON：
{"same_ticket": true 或 false,
 "name_quote": "頁面上指這張票的那句，逐字照抄；same_ticket 是 false 就留空字串",
 "price_quote": "頁面上這張票價格的那句，逐字照抄；沒寫就留空字串",
 "status": "on_sale（頁面寫正在販售或可以購買）| ended（頁面寫這張票已經停售、販售結束、停止販售）| unclear（看不出來）",
 "status_quote": "判斷 status 的那句，逐字照抄；unclear 就留空字串"}

網頁文字：
${text.slice(0, 12000)}`;

/**
 * 在對話中考（--session）：把要問 AI 的話寫成檔案，讓沒看過答案的 Claude 對話作答，不花 API。
 * 題目檔只有編號，不寫系列名：系列名裡有「停售，算錯」，寫出來就洩題了
 */
const SESSION = process.argv.find(a => a.startsWith("--session="))?.split("=")[1];
const NO_FETCH = process.argv.includes("--no-fetch");
let waiting = 0;
type Ask = (key: string, prompt: string, opts: Parameters<typeof callAI>[1]) => Promise<Awaited<ReturnType<typeof callAI>> | null>;
const ask: Ask = async (key, text, opts) => {
  if (!SESSION) return callAI([{ role: "user", parts: [{ text }] }], opts);
  const q = join(SESSION, "ask", `${key}.md`), a = join(SESSION, "answer", `${key}.json`);
  if (existsSync(a)) return { text: readFileSync(a, "utf8"), usage: null } as unknown as Awaited<ReturnType<typeof callAI>>;
  mkdirSync(join(SESSION, "ask"), { recursive: true });
  writeFileSync(q, text);
  waiting++;
  return null; // 還沒作答
};
/** 網頁只打開一次，之後重跑都用存下的：不多打擾官網，兩次看到的內容也才會一樣 */
async function keep<T>(kind: string, url: string, name: string, get: () => Promise<T>, missing: T): Promise<T> {
  if (!SESSION) return get();
  const f = join(SESSION, "pages", `${kind}-${createHash("sha256").update(`${url}\n${name}`).digest("hex").slice(0, 16)}.json`);
  if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  if (NO_FETCH) { waiting++; return missing; }
  const v = await get();
  mkdirSync(join(SESSION, "pages"), { recursive: true });
  writeFileSync(f, JSON.stringify(v));
  return v;
}

async function aiRead(c: Check, name: string, issuer: string, key: string): Promise<void> {
  const text = c._text ?? "";
  if (!text || text.length < 200 || c.kind === "不採用") return;
  const r = await ask(key, readPrompt(name, issuer, text), { json: true });
  if (!r) return;
  c.aiUsage = r.usage;
  let a: any = {};
  try { a = JSON.parse(r.text.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1")); } catch { return; }
  const verified = { name: quoted(a.name_quote, text), price: quoted(a.price_quote, text), status: quoted(a.status_quote, text) };
  c.ai = { same_ticket: !!a.same_ticket, name_quote: a.name_quote ?? "", price_quote: a.price_quote ?? "", status: a.status ?? "unclear", status_quote: a.status_quote ?? "", verified };
  // 程式決定：AI 說是同一張票、而且原句真的在頁面上 → 這頁講的是這張票
  const about = c.ai.same_ticket && verified.name;
  const endedAi = about && c.ai.status === "ended" && verified.status;
  c.ended = endedAi ? c.ai.status_quote.slice(0, 40) : "";
  c.nameHit = about ? 1 : 0;
  c.price = verified.price;
  c.noPrice = about && !verified.price;
  c.usable = /^2\d\d$/.test(c.status) && !c.notFound && about && !endedAi && !c.oldNews;  // 部落格在上面已經排除
}

/**
 * 一張票的結論（程式判斷）：
 * - 可用：至少一個網址通過全部檢查
 * - 可能停售：沒有可用的，而且**講這張票的頁面**（票名命中六成以上）寫了停售。要有正面證據
 * - 無法確認：網站擋自動抓取或打不開
 * - 找不到頁面：其他（網址 404、頁面看不出票名或價格）
 *
 * 2026-12-02 改（試跑 --dry 發現，待 Camilla 確認）：原本「打得開的網址全是找不到頁面 → 可能停售」。
 * 試跑時第 ① 步 AI 附的網址約一半是 404，但ゆいレール、那霸巴士、讀谷巴士的票都還在賣：404 只代表網址壞了，不代表票停售。
 * 照原規則 7 張真票會被誤標停售，所以改成要有「頁面寫停售」的正面證據；網址壞了另外標「找不到頁面」。
 * 四種結論裡只有「可用」會被當成能買的票，其他三種在產品上都不能當成可以買。
 */
type Verdict = "可用" | "有衝突" | "可能停售" | "無法確認" | "找不到頁面";
/**
 * 有衝突（2026-12-16 奧地利 F4 後加，Camilla 選乙時一起做）：① 的 AI 說這張票停售了，② 卻找到看起來還能買的頁面。
 * 奧地利兩張停售考題都是這樣：48 Stunden WIEN 在 Wiener Linien 的舊鏡像站 tramwm. 還有頁面和價格，
 * Go City 官網 404、headout 還在賣。只看「頁面打得開、有價格」分不出來，所以兩邊說法不同時不當成能買。
 * 為什麼不直接判停售：F5、F8 的教訓是 AI 單方面的判斷不可靠，要兩步都同意才算定論；有衝突在產品上一樣不當成能買。
 * 真票被標成有衝突會被藏起來，報告另外數，看誤標多不多
 *
 * unreadable（決定 163，2027-01-01 Camilla 選甲）：AI 找到停售公告，但那一頁程式打不開。推薦停售的票比少推薦一張真票更傷人，
 * 所以先不當成能買；但沒核對過，不能寫成「可能停售」，找不到購買頁時照原本的判法
 */
export function verdict(cs: Pick<Check, "usable" | "ended" | "nameHit" | "kind" | "status" | "unofficial">[], firstEnded = false, unreadable = false): Verdict {
  if (cs.some(c => c.usable)) return firstEnded || unreadable ? "有衝突" : "可用";
  if (firstEnded) return "可能停售";
  // 停售的證據不採部落格平台（2026-12-02 Camilla 選甲：部落格、論壇只當線索；程式分不出官方與新聞，只能排除部落格名單）
  if (cs.some(c => c.ended && c.nameHit >= 0.6 && c.kind !== "不採用")) return "可能停售";
  // 只在代理商或旅遊網站看到，或官方頁看不出還在不在賣（規則 8.38）：不能說找不到，也不能當成能買
  if (cs.some(c => c.unofficial)) return "無法確認";
  if (cs.some(c => c.status.startsWith("擋") || c.status.startsWith("打不開"))) return "無法確認";
  return "找不到頁面";
}

/**
 * 另外搜一次「是不是停售了」（規則 8.32，決定 161，2027-01-01 Camilla 選甲）。
 * 為什麼：只找購買頁，停售的票一定會被代理商還掛著的頁面騙。奧地利 ① 的 AI 看到 KKday 的購買頁，就把停售的 Go City 標成在賣，
 * 「① 說停售就不當成能買」那道防線因此沒作用。官網 404 也不能當證據（東京有還在賣的票也會 404），所以要找寫著停售的頁面。
 * AI 只負責找，算不算由程式決定：原句要真的在那一頁上（跟讀條款同一招）
 */
export const stalePrompt = (name: string, issuer: string, region: string) => `請上網查「${name}」（發行單位：${issuer || "不明"}，地區：${region}）這張票是不是已經停售、廢止，或不再提供了。
用當地語言和英文搜尋停售公告、票種調整的新聞、發行單位的說明。代理商還有購買頁，不代表票還在賣。

只算這張票本身停售。下面這些都不算停售：
- 同一系列別的天數或版本停售，這一張還在
- 某一家平台不再賣，但發行單位還在賣
- 季節還沒到、暫時賣完

只輸出 JSON：
{"discontinued": "yes（查到停售的根據）| no（沒有查到）| unclear（說法不一，看不出來）",
 "evidence": [{"url": "寫著停售的那一頁網址", "quote": "那一頁上說停售的那句，逐字照抄、不要翻譯"}]}
evidence 最多 3 筆，只列你在搜尋結果裡實際看到的，優先列發行單位自己的頁面；不是 yes 就給空陣列。`;

export interface StaleEvidence { url: string; quote: string; verified: boolean; why: string }

/**
 * 核對 AI 附的停售根據（規則 8.32）。fetchText 傳進來，驗收題才能不上網就考。
 * 只有「AI 說停售＋原句真的在頁面上＋不是部落格」才算；原句太短（不到 8 個字）到處都對得上，不算。
 * unreadable：沒有一筆對得上，但有公告那頁打不開（擋機器人、PDF、連線失敗），沒辦法核對（決定 163）。
 * 404、410 不算打不開：那一頁不存在，可能是 AI 編的網址
 */
export async function checkStale(answer: any, fetchText: (url: string) => Promise<{ text: string; error?: string; finalUrl?: string }>): Promise<{ claimed: boolean; verified: boolean; unreadable: boolean; evidence: StaleEvidence[] }> {
  const claimed = /^yes/i.test(String(answer?.discontinued ?? ""));
  const evidence: StaleEvidence[] = [];
  let unreadable = false;
  if (claimed) for (const e of (Array.isArray(answer.evidence) ? answer.evidence : []).slice(0, 3)) {
    const url = String(e?.url ?? ""), quote = String(e?.quote ?? "");
    const add = (verified: boolean, why: string) => evidence.push({ url, quote, verified, why });
    if (normQ(quote).length < 8) { add(false, "原句太短"); continue; }
    if (kindOf(hostOf(url)) === "不採用") { add(false, "部落格不當證據"); continue; }
    const page = await fetchText(url);
    // 轉址後才落到部落格的也不算
    if (page.finalUrl && kindOf(hostOf(page.finalUrl)) === "不採用") { add(false, "部落格不當證據"); continue; }
    const wall = blockedBy(page.text);
    if (!page.text || wall) {
      if (!/（4(04|10)）/.test(page.error ?? "")) unreadable = true;
      add(false, wall ? `被網站防機器人系統擋（${wall}）` : page.error ?? "抓不到內容");
      continue;
    }
    const ok = quoted(quote, page.text);
    add(ok, ok ? "原句對得上" : "原句對不上");
  }
  const verified = evidence.some(e => e.verified);
  return { claimed, verified, unreadable: unreadable && !verified, evidence };
}

async function resolveRedirect(uri: string): Promise<string> {
  try { const r = await safeFetch(uri, { followRedirects: false, headers: { "User-Agent": UA }, countToSiteLimit: false }); return r.headers["location"] ?? uri; } catch { return uri; }
}

/** robots.txt 准不准打開這一頁。抓不到（404、連不上）照慣例當成沒有限制；那個網站擋住程式就不開 */
async function robotsOk(url: string): Promise<boolean> {
  try {
    const u = new URL(url);
    await paceHost(url);
    const r = await safeFetch(`${u.origin}/robots.txt`, { headers: { "User-Agent": UA }, timeoutMs: 15000, countToSiteLimit: false });
    if ([401, 403, 429, 503].includes(r.status)) return false;
    const body = r.text();
    return !r.ok || /<html/i.test(body.slice(0, 500)) || robotsAllows(body, u.pathname + u.search);
  } catch { return true; }
}

/**
 * 規則 8.38 第 2 步：官網知道了，票的頁面沒找到，從首頁照連結往下找。不問 AI、不花錢。找到的接在 checks 後面。
 * 為什麼由程式找：AI 給的官網首頁通常是對的，票券頁的網址卻常是舊的（Gulbenkian 404）
 */
async function walkSite(t: { name: string; issuer: string }, no: string, listed: Listed, checks: Check[], aiReadMode: boolean) {
  const done = () => checks.some(c => c.usable);
  const before = waiting;
  let n = 0;
  const open = async (url: string, home = false) => {
    const empty = { url, host: hostOf(url), kind: kindOf(hostOf(url)), status: "還沒打開", notFound: false, ended: "", nameHit: 0, price: false, usable: false } as Check;
    const c = await keep("walk", url, t.name, async () => await robotsOk(url) ? checkUrl(url, t.name) : { ...empty, status: "robots.txt 不准，不打開" }, empty);
    c.walked = true;
    // 首頁多半只是路過，票名有對到才請 AI 讀
    if (aiReadMode && (!home || c.nameHit >= 0.6)) await aiRead(c, t.name, t.issuer, `${no}-walk-read-${++n}`);
    else if (aiReadMode) c.usable = false;
    delete c._text;
    gate(c, listed, t.issuer);
    checks.push(c);
    return c;
  };
  const fresh = (links: SiteLink[]) => links.filter(l => !checks.some(c => [c.url, c.finalUrl].some(u => u?.replace(/\/$/, "") === l.url.replace(/\/$/, ""))));
  // 已經打開過的官方頁也有連結可以跟：AI 給的可能是總覽頁的上一層
  const seen = checks.filter(c => c.official === "issuer").flatMap(c => c._links ?? []);
  const homes: Check[] = [];
  for (const h of homesToWalk(listed, blockedSites(checks))) homes.push(checks.find(c => c.url === h) ?? await open(h, true));
  if (done() || waiting > before) return;
  const byName = (ls: SiteLink[]) => [...ls.filter(l => l.named), ...ls.filter(l => !l.named)];
  const second: SiteLink[] = [];
  for (const l of byName(fresh([...seen, ...homes.flatMap(h => h._links ?? [])])).filter((l, i, a) => a.findIndex(x => x.url === l.url) === i).slice(0, WALK.first)) second.push(...((await open(l.url))._links ?? []));
  if (done() || waiting > before) return;
  for (const l of byName(fresh(second)).filter((l, i, a) => a.findIndex(x => x.url === l.url) === i).slice(0, WALK.second)) await open(l.url);
}

/** 規則 8.38：不是官方頁的，不能讓票變成「可用」 */
function gate(c: Check, listed: Listed, issuer: string): void {
  c.official = officialOf(c.url, c.finalUrl, listed, issuer);
  const ok = officialOk(c, c.official);
  c.unofficial = c.usable && !ok;
  c.usable = ok;
}

/**
 * 規則 8.37、8.38 第 3 步：還沒有官方頁能確認時，另外找一次。官網擋住程式就找別的單位，沒被擋就換說法再找。
 * 找到的接在 checks 後面，結論照舊由 verdict 判斷。
 * 每張票只找一次。回傳 null 是不用找
 */
async function findAlternative(t: { name: string; issuer: string }, region: string, no: string, checks: Check[], aiReadMode: boolean, pending: boolean) {
  // 在對話中考時，前面的頁還沒開完或讀完，就還不知道需不需要找
  if (pending) return { waiting: true };
  if (checks.some(c => c.usable)) return null;
  const blocked = blockedSites(checks), walled = needsAlternative(checks);
  const before = waiting;
  let answer: any = null, usage: any = null;
  try {
    const r = await ask(`${no}-alt`, walled ? alternativePrompt(t.name, t.issuer, region, blocked) : againPrompt(t.name, t.issuer, region, checks.map(c => c.url)), { search: true, maxSearches: 4 });
    if (!r) return { waiting: true };
    usage = r.usage;
    try { answer = JSON.parse(r.text.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1")); } catch { /* 格式錯當成沒找到 */ }
  } catch (e: any) {
    // 花費上限到了要整個停；其他失敗當成沒找到，維持「無法確認」
    if (/上限/.test(String(e.message ?? e))) throw e;
    return { blocked, error: String(e.message ?? e).slice(0, 200), dropped: [] };
  }
  const { open, dropped } = pickAlternatives(answer, blocked, checks.map(c => c.url), !walled);
  for (const [k, a] of open.entries()) {
    const empty = { url: a.url, host: hostOf(a.url), kind: kindOf(hostOf(a.url)), status: "還沒打開", notFound: false, ended: "", nameHit: 0, price: false, usable: false } as Check;
    // 鍵加上「替代」：存下的檔要跟一般的檢查分開，robots.txt 的結果也一起存
    const c = await keep("alt", a.url, t.name, async () => await robotsOk(a.url) ? checkUrl(a.url, t.name) : { ...empty, status: "robots.txt 不准，不打開" }, empty);
    if (aiReadMode) await aiRead(c, t.name, t.issuer, `${no}-alt-read-${k + 1}`);
    delete c._text; delete c._links;
    c.alt = a;
    const shown = c.usable;
    c.usable = a.role === "發行單位" ? officialOk(c, "issuer") && !refuse(c.finalUrl ?? c.url, blocked) : alternativeOk(c, blocked);
    c.unofficial = shown && !c.usable;
    checks.push(c);
  }
  return waiting > before ? { waiting: true } : { blocked, usage, dropped };
}

async function main() {
  const batch = process.argv.slice(2).find(a => !a.startsWith("--")) ?? "";
  const reuse = process.argv.find(a => a.startsWith("--reuse="))?.split("=")[1];
  const dry = process.argv.includes("--dry") || !!reuse;
  const aiReadMode = process.argv.includes("--ai-read");
  if (SESSION && dry) throw new Error("--session 不能跟 --dry、--reuse 一起用");
  if ((!dry || aiReadMode) && !SESSION) requireEnv();
  const reused: Record<string, string[]> = reuse ? Object.fromEntries(JSON.parse(readFileSync(join(ROOT, ".search-runs", reuse, "結果.json"), "utf8")).map((r: any) => [r.family, r.urls])) : {};
  const reusedListed: Record<string, Listed> = reuse ? Object.fromEntries(JSON.parse(readFileSync(join(ROOT, ".search-runs", reuse, "結果.json"), "utf8")).filter((r: any) => r.listed).map((r: any) => [r.family, r.listed])) : {};
  const src = join(ROOT, ".search-runs", batch);
  const files = readdirSync(src).filter(f => /-\d+\.json$/.test(f)).sort();
  if (!files.length) throw new Error(`找不到第 ① 步的批次：${batch}`);

  // 每個系列挑第一筆（照第 1、2、3 次的順序）；名字有「算錯」的是停售或舊名稱，留下來考程式；其他標準答案不算或不計分的不考
  const picked = new Map<string, any>();
  for (const f of files) for (const r of JSON.parse(readFileSync(join(src, f), "utf8")).rows) {
    if (!r.family || picked.has(r.family)) continue;
    if (/不計分|標準答案：不算/.test(r.family)) continue;
    picked.set(r.family, r);
  }
  // --only=系列名（逗號分隔）：只重跑這幾個系列，省得 35 張全跑（2026-12-08）
  const only = process.argv.find(a => a.startsWith("--only="))?.split("=")[1]?.split(",");
  if (only) for (const f of [...picked.keys()]) if (!only.includes(f)) picked.delete(f);
  const tickets = [...picked.entries()].map(([family, r]) => ({ family, stale: /算錯/.test(family), name: r.name as string, issuer: r.issuer as string, aiUrls: (r.urls ?? []) as string[], firstEnded: flaggedEnded(r), region: (r.region ?? "") as string }));
  // 地區從第 ① 步的批次名稱拿（region-<地區>-…）。原本寫死沖繩，東京加進來時改（2026-12-08）
  const regionKey = batch.match(/^region-([a-z]+)/)?.[1] ?? "";
  // 用沒看過的票再考時（決定 163），一份考題混好幾個城市，地區寫在每張票上；考題放 .search-runs，不進公開倉庫
  const conf = REGIONS[regionKey];
  if (!conf && tickets.some(t => !t.region)) throw new Error(`看不出第 ① 步批次是哪個地區：${batch}`);
  console.log(`考題 ${tickets.length} 張（真票 ${tickets.filter(t => !t.stale).length}、停售 ${tickets.filter(t => t.stale).length}）${dry ? "，--dry 不呼叫 AI" : ""}`);

  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const dir = join(ROOT, ".search-runs", `region-pages-${aiReadMode ? "airead-" : ""}${reuse ? "reuse-" : dry ? "dry-" : ""}${stamp}`);
  mkdirSync(dir, { recursive: true });

  const results: any[] = [];
  for (const [i, t] of tickets.entries()) {
    const no = `${regionKey}-${String(i + 1).padStart(2, "0")}`;
    const region = t.region || conf.query;
    const waitingBefore = waiting; // 只看這張票自己還有沒有等著的，別張沒答完不影響它
    process.stdout.write(`${t.name.slice(0, 30)}… `);
    let urls = reuse ? (reused[t.family] ?? []) : t.aiUrls;
    let usage: any = null;
    // --dry 沒問 AI，不知道誰是官方，就不檢查（報告會寫）
    let listed: Listed | null = reusedListed[t.family] ?? null;
    if (!dry) {
      const r = await ask(`${no}-find`, findPrompt(t.name, t.issuer, region), { search: true });
      if (!r) { await ask(`${no}-stale`, stalePrompt(t.name, t.issuer, region), { search: true }); console.log("等作答"); continue; }
      usage = r.usage;
      listed = readListed(null);
      try { listed = readListed(JSON.parse(r.text.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1"))); } catch { /* 格式錯就只用搜尋來源，也就沒有一頁算官方 */ }
      // AI 寫的網址常是轉址或編的，搜尋引擎實際回傳的來源也一起檢查
      const chunks = (r.grounding?.groundingChunks ?? []).map((g: any) => g.web?.uri).filter(Boolean).slice(0, 5);
      const grounded = await Promise.all(chunks.map(resolveRedirect));
      // ① 找票時 AI 給過的網址也一起檢查（2026-12-08）：② 的搜尋每次結果不同，東京フリーきっぷ 這次把都營頁寫成 404 的路徑，
      // ① 給的是對的；少了都營頁，③ 就讀不到「江東01 不能搭」。兩步本來就是同一條流程，網址合起來用
      urls = [...new Set([...listed.pages.map(p => p.url), ...grounded, ...t.aiUrls])].slice(0, 8);
    }
    const checks = await Promise.all(urls.map(u => keep("check", u, t.name, () => checkUrl(u, t.name), { url: u, host: hostOf(u), kind: kindOf(hostOf(u)), status: "還沒打開", notFound: false, ended: "", nameHit: 0, price: false, usable: false } as Check)));
    if (aiReadMode) for (const [k, c] of checks.entries()) await aiRead(c, t.name, t.issuer, `${no}-read-${k + 1}`);
    for (const c of checks) { delete c._text; if (listed) gate(c, listed, t.issuer); }
    // 規則 8.38 第 2 步。在對話中考時，前面的頁還沒讀完，就還不知道需不需要找
    if (!dry && listed && waiting === waitingBefore && !checks.some(c => c.usable)) await walkSite(t, no, listed, checks, aiReadMode);
    // 規則 8.32：不管 ① 怎麼說都查，才不會只在 AI 已經知道的時候才有用。失敗（逾時、格式錯）記下來，當成沒查到
    let stale2: any = null;
    if (!dry) {
      try {
        const r = await ask(`${no}-stale`, stalePrompt(t.name, t.issuer, region), { search: true, maxSearches: 3 });
        if (!r) { console.log("等作答"); continue; }
        let a: any = null;
        try { a = JSON.parse(r.text.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1")); } catch { /* 下面標格式錯 */ }
        stale2 = { usage: r.usage, answer: a, ...(a ? {} : { error: "JSON 格式錯" }), ...(await checkStale(a, u => keep("stale", u, "", () => fetchPage(u, { retryBlocked: false }), { text: "", html: "", rendered: false, error: "還沒打開" }))) };
      } catch (e: any) {
        // 花費上限到了要整個停，不能吞掉繼續送
        if (/上限/.test(String(e.message ?? e))) throw e;
        stale2 = { error: String(e.message ?? e).slice(0, 200), claimed: false, verified: false, unreadable: false, evidence: [] };
      }
    }
    const alt = dry ? null : await findAlternative(t, region, no, checks, aiReadMode, waiting > waitingBefore);
    for (const c of checks) delete c._links;
    if (alt?.waiting) { console.log("等作答"); continue; }
    const v = verdict(checks, t.firstEnded || !!stale2?.verified, !!stale2?.unreadable);
    console.log(v);
    results.push({ ...t, urls, listed, usage, checks, staleCheck: stale2, alternative: alt, verdict: v });
    // 每張存一次：中途停掉（額度、斷線）時，花過錢的結果不會丟
    writeFileSync(join(dir, "結果.json"), JSON.stringify(results, null, 2));
  }

  // 還有題目沒答、網頁沒開：先不算分，免得半套的分數被當成結果
  if (waiting) { console.log(`\n還有 ${waiting} 項等著（題目在 ${SESSION}/ask，回答放 ${SESSION}/answer），先不算分`); return; }

  const real = results.filter(r => !r.stale), stale = results.filter(r => r.stale);
  // 主要系列照 region.ts 的標準答案（原本是沖繩寫死的名字，2026-12-08 改）
  const mainNames = new Set((conf?.families ?? []).filter(f => f.main).map(f => f.name));
  const mainFamilies = { test: (name: string) => mainNames.has(name) };
  const realOk = real.filter(r => r.verdict === "可用").length;
  const mainOk = real.filter(r => mainFamilies.test(r.family)).every(r => r.verdict === "可用");
  // 停售的票「沒被當成可用」就算標出（四種結論只有「可用」會被當成能買）；真票誤標只算「可能停售」（正面說它停售了）
  const staleHit = stale.filter(r => r.verdict !== "可用").length;
  // 有衝突也算誤標：產品上一樣不當成能買，真票會被藏起來
  const realWrong = real.filter(r => r.verdict === "可能停售" || r.verdict === "有衝突").length;
  const dist = (rs: any[]) => (["可用", "有衝突", "可能停售", "無法確認", "找不到頁面"] as Verdict[]).map(v => `${v} ${rs.filter(r => r.verdict === v).length}`).join("、");
  const need = Math.ceil(real.length * 0.9);
  // 及格線是停售的標出四分之三以上；原本寫死 3 張，奧地利只有 2 題，滿分也不會過（2027-01-01 改）
  const staleNeed = Math.ceil(stale.length * 0.75);
  const staleCell = (s: any) => !s ? "沒跑" : s.error ? `失敗：${s.error}` : !s.claimed ? "沒查到" : s.evidence.map((e: StaleEvidence) => `${e.verified ? "✅" : "❌"} ${e.why} ${hostOf(e.url)}「${e.quote.replace(/\s+/g, " ").replace(/\|/g, "／").slice(0, 80)}」`).join("<br>") || "說停售但沒附根據";
  const lines = [
    `# 給地區找票 ②：找頁面＋排除停售`, ``, `來源：\`${batch}\`　${reuse ? `--reuse=${reuse}（重用上次搜尋到的網址，沒呼叫 AI）` : dry ? "--dry（只檢查第 ① 步 AI 附的網址，沒呼叫 AI，也沒檢查是不是官方頁）" : SESSION ? "在對話中考（沒呼叫付費 AI），作答的模型看評測文件" : `模型：${MODEL}`}`, ``,
    `| 量什麼 | 結果 | 門檻 |`, `|---|---|---|`,
    `| 真票找到可用頁面 | ${realOk}／${real.length}；主要系列全部 ${!mainNames.size ? "（沒設）" : mainOk ? "✅" : "❌"} | 主要全部、${need} 張以上 ${mainOk && realOk >= need ? "✅" : "❌"} |`,
    `| 停售的票被標出 | ${staleHit}／${stale.length} | ${staleNeed} 張以上 ${staleHit >= staleNeed ? "✅" : "❌"} |`,
    `| 真票誤標成停售 | ${realWrong} | 最多 1 張 ${realWrong <= 1 ? "✅" : "❌"} |`, ``,
    `真票：${dist(real)}　停售：${dist(stale)}`, ``,
    `| 系列 | 考的票 | ① 說停售 | 另外搜停售（規則 8.32） | 結論 | 各網址（狀態、票名命中、價格、停售字樣） |`, `|---|---|---|---|---|---|`,
    ...results.map(r => `| ${r.stale ? "🕸 " : ""}${r.family} | ${r.name} | ${r.firstEnded ? "是" : "否"} | ${staleCell(r.staleCheck)} | **${r.verdict}** | ${r.checks.map((c: Check) => `${c.usable ? "✅" : "・"} ${c.alt ? `另外找到（${c.alt.role}「${c.alt.who.replace(/\|/g, "／")}」）` : `${c.walked ? "官網往下找 " : ""}${c.official === undefined ? c.kind : c.official === "issuer" ? "發行單位" : OFFICIAL_ROLES[c.official] ?? "不是官方"}`} ${c.host} ${c.status}${c.notFound ? " 找不到頁面" : ""} 名${Math.round(c.nameHit * 100)}% ${c.price ? "有價" : "無價"}${c.ended ? ` 「${c.ended}」` : ""}${c.oldNews ? ` 舊新聞（${c.oldNews}）` : ""}${c.rendered ? " 用Chrome讀" : ""}${c.ai ? ` AI:${c.ai.same_ticket ? "同一張" : "不同"}/${c.ai.status}${c.ai.verified.name ? "" : "（原句對不上）"}` : ""}`).join("<br>") || "（沒有網址）"} |`),
  ];
  writeFileSync(join(dir, "結果.json"), JSON.stringify(results, null, 2));
  writeFileSync(join(dir, "報告.md"), lines.join("\n"));
  console.log("\n" + lines.slice(4, 11).join("\n") + `\n\n報告：.search-runs/${dir.split("/.search-runs/")[1]}/報告.md`);
}


// ───────── 抓頁面（2026-12-16 從 region-contracts.ts 搬來：冷門地區背景讀取 scripts/background/read-region.ts 也要用）─────────

/** 被防機器人系統擋過的網站：之後只用 Chrome（直接抓最像機器人，會讓網站更快擋人） */
const blockedHosts = new Set<string>();
const hostKey = (u: string) => { try { return new URL(u).hostname; } catch { return ""; } };

/** 抓頁面：跟 ② 同一套（擋內部位址、帶瀏覽器 UA 與語言、字太少就用 Chrome 執行 JS 後再讀）。html 留著找條款連結。
 * 2026-12-08（Camilla 選甲）：認得防機器人擋頁，同網站放慢，被擋就等 30 秒、60 秒用 Chrome 重試；還是擋就回 blocked，
 * 呼叫端在報告標明被擋頁。retryBlocked: false 是確認票還在不在賣時用的：被擋就停，不重試（規則 8.37）。為什麼：擋頁不是條款，當成條款讀會漏掉排除規則＝太樂觀（都營巴士 江東01） */
export async function fetchPage(url: string, { retryBlocked = true } = {}): Promise<{ text: string; html: string; rendered: boolean; error?: string; blocked?: string; finalUrl?: string }> {
  if (!(await isPublic(url))) return { text: "", html: "", rendered: false, error: "內部位址，不抓" };
  let html = "";
  let blocked = "";
  // 轉址後的落點（背景讀取用：落點跑到別的網域就不收，規則 8.7）。Chrome 那條路拿不到，留空
  let finalUrl: string | undefined;
  if (!blockedHosts.has(hostKey(url))) {
    try {
      await paceHost(url);
      // safeFetch：轉址每一跳都擋內部位址、超過 5MB 中斷（SSRF，2026-12-09）。本機評測不算全站次數
      const r = await safeFetch(url, { headers: { "User-Agent": UA, "Accept-Language": ACCEPT_LANG }, timeoutMs: 15000, countToSiteLimit: false });
      // 不是網頁的（PDF 等）不讀：htmlToText 會讀成亂碼
      if (r.ok && !/html|text\/plain/i.test(r.headers["content-type"] ?? "")) return { text: "", html: "", rendered: false, error: `不是網頁（${r.headers["content-type"]}）` };
      finalUrl = r.url;
      if (r.ok || [403, 429, 503].includes(r.status)) html = r.text();
      blocked = blockedBy(htmlToText(html));
      if (!r.ok && !blocked) return { text: "", html: "", rendered: false, error: `擋自動抓取（${r.status}）` };
      if (blocked) { html = ""; blockedHosts.add(hostKey(url)); }
      if (blocked && !retryBlocked) return { text: "", html: "", rendered: false, error: `被網站防機器人系統擋（${blocked}）`, blocked };
    } catch { /* 連不上就試 Chrome */ }
  }
  const text = html ? htmlToText(html) : "";
  if (text.length >= 1500) return { text, html, rendered: false, finalUrl };
  // Chrome 最多 3 次：被擋就等 30 秒、再等 60 秒重試；沒被擋只是字少（真的很短的頁面），照舊只重試 1 次
  let best = { text: "", html: "" };
  let lastBlocked = "";
  for (let n = 0; n < 3; n++) {
    if (n > 0 && lastBlocked) await new Promise(res => setTimeout(res, BLOCK_WAIT_MS * n));
    if (n > 1 && !lastBlocked) break;
    await paceHost(url);
    const h2 = await renderWithChrome(url);
    const t2 = h2 ? htmlToText(h2) : "";
    lastBlocked = blockedBy(t2);
    if (lastBlocked) { blockedHosts.add(hostKey(url)); console.log(`  ${url} 被 ${lastBlocked} 擋（Chrome 第 ${n + 1} 次）`); if (!retryBlocked) break; continue; }
    if (t2.length > best.text.length) best = { text: t2, html: h2 };
    if (best.text.length >= 1500) break;
  }
  if (best.text.length > text.length) return { text: best.text, html: best.html, rendered: true };
  blocked = lastBlocked || blocked;
  if (blocked) return { text: "", html: "", rendered: false, error: `被網站防機器人系統擋（${blocked}）${retryBlocked ? "，Chrome 重試 3 次還是擋" : ""}`, blocked };
  return { text, html, rendered: false, error: text ? undefined : "抓不到內容" };
}


// 被 region-contracts.ts 引用時不要跑 main
if (require.main === module) main().catch(e => { console.error(e.message ?? e); process.exit(1); });
