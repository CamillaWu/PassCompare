import { createHash } from "node:crypto";

/**
 * 每天比對通票官方頁用的「指紋」（PRD 4.2 熱門通票每天比對官方頁，2026-12-16 Camilla 選甲：先只通知、量誤報率）。
 *
 * 為什麼不整頁比對：官網每天都有會變但跟票價無關的東西（日期、輪播、天氣、亂數），整頁雜湊幾乎天天「有變」，
 * 誤報多到沒人會看。所以只抽出「跟錢或停售有關的句子」：有幣別的價格，或出現運賃、改定、販売終了這類字。
 * 這些句子的集合就是指紋；指紋變了才算這頁有變。
 *
 * 只存每句的雜湊值，不存原文：倉庫公開、原文有版權（12-09 決定原文不進 git、不進 iCloud），
 * 雜湊值夠判斷「有沒有變」，新增的句子在跑的當下就有原文，可以放幾句進報告給人看。
 */

/**
 * 有幣別的價格。2026-12-16 第一次實跑補上英文寫法（50,000 yen、EUR 8.00、KRW 15,000）：日本、歐洲官網的英文頁常這樣寫，
 * 原本只認符號，46 頁被判成「沒有價格句子」
 * 原本：12 種貨幣：現在上線地區用到的（日圓、歐元、瑞郎、英鎊、美元、港幣、澳門幣、韓元、捷克克朗、匈牙利福林）＋台幣 */
export const PRICE_RE = /[¥￥]\s?\d|\d[\d,]*\s?円|(NT|HK|US|MOP)\$\s?\d|\$\s?\d|€\s?\d|\d[\d.,]*\s?(€|EUR\b|歐元)|CHF\s?\d|\d[\d.,']*\s?CHF|£\s?\d|₩\s?\d|\d[\d,]*\s?원|\d[\d\s.,]*\s?(Kč|CZK\b)|\d[\d\s.,]*\s?(Ft|HUF\b)|\d[\d,]*\s?(日圓|日元)|\b(JPY|EUR|USD|GBP|KRW|CZK|HUF|HKD|MOP|TWD)\s?\d|\d[\d,.]*\s?(yen|won|JPY|KRW|USD|GBP|HKD)\b/i;

/** 停售、廢止的字（跟 scripts/extract/region-pages.ts 的 ENDED 同一組，再加德法義韓）。報告裡會另外標「可能停售」 */
export const ENDED_RE = /販売(を)?終了|発売(を)?終了|販売(を)?停止|販売中止|発売中止|受付(を)?終了|取り?扱い?(を)?終了|取扱終了|廃止|停止販售|停售|已停止販售|已下架|no longer (available|sold|on sale)|discontinued|nicht mehr erhältlich|nicht mehr verfügbar|Verkauf eingestellt|n'est plus (disponible|vendu)|non (è|e') più (disponibile|in vendita)|판매\s?(종료|중단)/i;

/** 價格要變的字（PRD 4.2 寫的「運賃、料金、改定、乗車券、フリー、パス」，加各語言的漲價、改價） */
export const CHANGE_RE = /運賃|料金|改定|値上げ|価格変更|票價|漲價|調整|fare (change|increase)|price (change|increase)|new (fares|prices)|Tarifänderung|Preiserhöhung|neue (Preise|Tarife)|hausse des tarifs|nouveaux tarifs|aumento|nuove tariffe|요금\s?(인상|변경)/i;

/** 新聞頁標題要看的字：照 PRD 4.2 的關鍵字，加票、通票的各語言說法 */
/** 講到票本身的字 */
const PASS_WORD = "乗車券|きっぷ|切符|フリー|パス|一日券|1日券|pass\\b|ticket|card\\b|Fahrkarte|Ticket|billet|biglietto|통합권|패스|乘車券|車票|通票";
export const NEWS_RE = new RegExp(`${CHANGE_RE.source}|${ENDED_RE.source}|${PASS_WORD}`, "i");
const PASS_WORD_RE = new RegExp(PASS_WORD, "i");
/**
 * 規則 8.3.3：跟票無關的新聞不列（2026-12-19 Camilla 同意）。
 * 起因：JR 西日本「荷もっシュッ!Quick」載貨服務改價，標題有「料金」就被列進要處理。
 * 標題講的是貨物、行李、人事、財報、徵才這類事，而且沒提到票（きっぷ、パス、pass…），就不列
 */
const UNRELATED_RE = /荷物|荷もつ|荷もっ|貨物|手荷物|宅配|配送|物流|人事|役員|決算|株主|採用|求人|社員|freight|cargo|luggage|baggage|parcel|delivery|personnel|earnings|shareholder|recruit|Gepäck|Fracht|Personal|bagagli|bagages|화물|수하물|인사|채용/i;
export const isTicketNews = (title: string) => NEWS_RE.test(title) && !(UNRELATED_RE.test(title) && !PASS_WORD_RE.test(title));

/** 依 HTTP 標頭或 <meta> 的編碼解碼。日本官網還有不少 Shift_JIS、EUC-JP，一律當 UTF-8 會變亂碼、指紋全錯 */
export function decodeHtml(body: Buffer, contentType = ""): string {
  const fromHeader = contentType.match(/charset=["']?([\w-]+)/i)?.[1];
  const head = body.subarray(0, 4096).toString("latin1");
  const fromMeta = head.match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1];
  const label = (fromHeader || fromMeta || "utf-8").toLowerCase();
  try { return new TextDecoder(label).decode(body); } catch { return new TextDecoder("utf-8").decode(body); }
}

const ENTITIES: Record<string, string> = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", yen: "¥", euro: "€", pound: "£" };

/**
 * 規則 8.3.1：把標籤換成換行。屬性值裡可以有「>」（例如 :class="{'a': n > 0}"），所以要照引號找標籤真正的結尾。
 * 為什麼不用一條正規式：原本的 /<[^>]+>/ 遇到屬性裡的「>」就提早結束，剩下的程式碼會變成「內容」（2027-01-02 翡冷翠卡誤報）；
 * 硬寫成認引號的正規式，遇到壞掉的標籤又會慢到卡住。
 * 引號沒有關的標籤退回找第一個「>」，不會把後面的票價一起吃掉
 */
function stripTags(html: string): string {
  const out: string[] = [];
  /** 這種引號後面已經沒有了，不用再找（不然壞掉的大頁會很慢） */
  const none: Record<string, boolean> = {};
  let i = 0;
  while (i < html.length) {
    const lt = html.indexOf("<", i);
    if (lt < 0) break;
    // 文字裡的「<」（6 歲 < 大人）後面不是字母，不是標籤
    if (!/[a-z/!?]/i.test(html[lt + 1] ?? "")) { out.push(html.slice(i, lt + 1)); i = lt + 1; continue; }
    const first = html.indexOf(">", lt);
    if (first < 0) break;
    let end = -1;
    for (let p = lt + 1, eq = false; p < html.length; p++) {
      const c = html[p];
      if (c === ">") { end = p; break; }
      // 只有等號後面的引號才是屬性值的開頭
      if (eq && (c === '"' || c === "'")) {
        const q = none[c] ? -1 : html.indexOf(c, p + 1);
        if (q < 0) { none[c] = true; break; }
        // 值裡出現另一個標籤，多半是漏了一個引號，不要跨過去
        if (/<[a-z/]/i.test(html.slice(p, q))) break;
        p = q; eq = false; continue;
      }
      if (!/\s/.test(c)) eq = c === "=";
    }
    out.push(html.slice(i, lt), "\n");
    i = (end < 0 ? first : end) + 1;
  }
  return out.join("") + html.slice(i);
}

export function htmlToText(html: string): string {
  const noCode = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n");
  return stripTags(noCode)
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
}

/** 防機器人頁（region-pages 也用這一份）：擋下來的頁不是內容，不能當「沒變」 */
export function blockedBy(text: string): string {
  if (!text || text.length > 1500) return "";
  if (/Incapsula incident|_Incapsula_Resource/i.test(text)) return "Incapsula";
  if (/Pardon Our Interruption/i.test(text)) return "Imperva";
  if (/Just a moment\.\.\.|Attention Required!? \| Cloudflare|cf-chl|Checking your browser/i.test(text)) return "Cloudflare";
  if (/Access Denied[\s\S]*Reference #/i.test(text)) return "Akamai";
  if (/Request unsuccessful/i.test(text)) return "防機器人系統";
  // Wiener Linien 官網（2027-01-01）：以前不認得，把擋人頁當內容，在賣的票被寫成「找不到頁面」
  if (/Radware (Captcha )?Page|Verifying your browser before proceeding/i.test(text)) return "Radware";
  // Cloudflare 的確認頁會照瀏覽器語言翻譯（Camilla 的 Mac 顯示「請稍候...」），只認英文會漏。
  // 各語言都留著 Cloudflare 這個字；頁面很短又沒有價格才算，免得正文剛好提到的被誤判（2027-01-01 赫爾辛基 HSL）
  if (text.length < 800 && /Cloudflare/i.test(text) && !PRICE_RE.test(text)) return "Cloudflare";
  // Anubis：很多市政府、大學網站在用，也會照語言翻譯。根特觀光局的檢查頁 420 字，曾被當成內容（2027-01-01）
  if (/\bAnubis\b|controleren je browser|making sure you(?:'|’)re not a bot|^Toegangscontrole\b/im.test(text)) return "Anubis";
  // 羅馬 ATAC 的 CIS 頁（12-31）：Mac 的 Chrome 拿到這頁，被當成「價格不見了」通知
  if (/made us think that you are a bot|previously detected malicious behavior/i.test(text)) return "防機器人系統";
  return "";
}

/**
 * 正規化：全形半形統一、空白壓成一個。不刪數字：價格本身就是要盯的東西。
 * 一行太長（整段沒換行的說明）先用句號切開，不然一句小字改了整段都算新句子
 */
const norm = (s: string) => s.normalize("NFKC").replace(/\s+/g, " ").trim();

/**
 * 規則 8.3.1：頁面每次載入都會變的字，比對前先拿掉（2026-12-18 Camilla 回報）。
 * 起因：羅馬 ATAC 4 頁每天「有變」，差的只是訪客 IP 和一串 UUID；VBB 多了一行網址。她判不出改了什麼。
 * 拿掉的：IPv4／IPv6、UUID、16 碼以上的十六進位雜湊、24 字以上沒空白的亂碼（token）、網址。
 * 拿掉後剩不到 3 個字母或數字的行，整行不算。
 * 2026-12-22 再加：整行只有評價（星等＋評論數）的也不算，見 RATING_LINE
 */
const NOISE_TOKENS = [
  /\bhttps?:\/\/\S+/gi,
  /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/gi,
  /\b(?:\d{1,3}\.){3}\d{1,3}\b/g,
  /\b(?:[0-9a-f]{1,4}:){4,7}[0-9a-f]{1,4}\b/gi,
  /\b[0-9a-f]{16,}\b/gi,
  /\b[A-Za-z0-9_\-+/=]{24,}\b/g,
];
/**
 * 規則 8.3.1：整行只有評價的不算，例如「3.9 (239)」「4.5/5 (1,234 reviews)」「★ 4.8（2,310件）」。
 * 起因：Go City 紐約每張景點卡都有星等和評論數，有人留新評論就變，2026-12-22 被列進要處理。
 * 為什麼只認「整行」、星等只認 1.0～5.0 一位小數：票價表也會出現小數加括號。
 * 有幣別、有票名、兩位小數（4.50）、括號裡有單位（4.5 (120 min)）都不符合，寧可多問一次，不能漏掉改價
 */
const RATING_LINE = /^[★☆⭐\s]*(?:[1-4]\.\d|5\.0)\s*(?:(?:\/|out of)\s*5(?:\.0)?)?\s*[★☆⭐\s]*\(\s*\d[\d,]*(?:\.\d)?k?\+?\s*(?:reviews?|ratings?|則評論|則評價|件|件の口コミ|件のレビュー|Bewertungen|avis|recensioni|개)?\s*\)$/i;
/**
 * 規則 8.3.1：cookie 同意畫面的句子和按鈕不算。起因：Berner Oberland Pass 12-31 多出 23 句，都是 cookie 設定。
 * 按鈕只認整行一模一樣的固定說法；有寫價格的句子就算提到 cookie 也照留
 */
const COOKIE_BUTTON = /^(allow all|accept all|reject all|deny all|allow selection|always active|consent|only necessary|strictly necessary|save preferences|manage preferences|cookiebot|すべて(許可|受け入れる)|alle akzeptieren|alle ablehnen|tout accepter|tout refuser|accetta tutti?|rifiuta tutti?)$/i;
const COOKIE_TEXT = /\bcookies?\b|クッキー/i;
const isCookieLine = (l: string) => COOKIE_BUTTON.test(l) || (COOKIE_TEXT.test(l) && !PRICE_RE.test(l));
/**
 * 規則 8.3.1：整行是樣式碼的不算，例如「border: 1px solid #000;」「tr th, tr td {」（2027-01-02 翡冷翠卡誤報）。
 * 結尾也認「…」：翡冷翠卡的景點摘要本身混進樣式碼，又被官網截短成「border: 1px solid…」（Camilla 2027-01-02 截圖）。
 * 只認常見的樣式屬性名，有寫價格的一律照留：寧可多問一次，不能漏掉改價
 */
const CSS_LINE = /^(?:(?:--[\w-]+|-(?:webkit|moz|ms)-[\w-]+|(?:border|margin|padding|background|font|text|line|letter|flex|grid|align|justify|overflow|transition|animation|box|list|max|min|white|word|z)(?:-[a-z-]+)?|color|width|height|display|position|top|left|right|bottom|float|clear|opacity|cursor|content|transform|visibility|vertical-align|gap|fill|stroke)\s*:\s*[^;]+(?:;|…|\.\.\.)|.*\{)$/;
const isCssLine = (l: string) => CSS_LINE.test(l) && !PRICE_RE.test(l);
/** 規則 8.3.1：標籤的殘渣，例如「0}" aria-label="Reset">Savings」。用來認出 2027-01-02 以前存下、混到程式碼的基準 */
export const isTagScrap = (l: string) => /[\w:@-]=["']|["']\s*\/?>/.test(l);

export function stripNoise(line: string): string {
  if (RATING_LINE.test(norm(line)) || isCookieLine(norm(line)) || isCssLine(norm(line))) return "";
  let s = line;
  for (const re of NOISE_TOKENS) s = s.replace(re, " ");
  s = norm(s);
  return (s.match(/[\p{L}\p{N}]/gu)?.length ?? 0) < 3 ? "" : s;
}
/** 這行拿掉雜訊後什麼都不剩（例如只有 IP 或只有網址） */
export const isNoiseLine = (line: string) => stripNoise(line) === "";

export function fingerprintLines(text: string): string[] {
  const out = new Set<string>();
  for (const raw of text.split("\n")) {
    for (const piece of raw.length > 200 ? raw.split(/(?<=[。．.!?！？])\s*/) : [raw]) {
      const l = stripNoise(norm(piece));
      if (l.length < 2 || l.length > 400) continue;
      if (PRICE_RE.test(l) || ENDED_RE.test(l) || CHANGE_RE.test(l)) out.add(l);
    }
  }
  return [...out].sort();
}

export const lineHash = (l: string) => createHash("sha256").update(l).digest("hex").slice(0, 16);
export const urlKey = (u: string) => createHash("sha256").update(u).digest("hex").slice(0, 16);

/**
 * 規則 8.3.6：只拿到「請換瀏覽器、請開 JavaScript」的說明頁，不是票的內容。
 * 起因：KORAIL Pass 英文頁要跑 JavaScript，伺服器拿到的是 438 字的韓文連線說明，超過「內容太少」的 300 字，
 * 2026-12-31 被當成「新增 11 句、少了 109 句」通知。
 * 為什麼限短頁：正常的頁尾也常寫推薦瀏覽器，內容多的頁不能因為這句就不盯
 */
const BROWSER_NOTICE = /권장\s?브라우저|推奨ブラウザ|推奨環境|JavaScript\s?を(有効|オン)|(enable|activate|turn on) JavaScript|JavaScript (is )?(required|disabled|turned off|not enabled)|(recommended|supported|unsupported|outdated) browsers?|browser is (not supported|out of date|outdated)|JavaScript (aktivieren|deaktiviert)|activer JavaScript|(attiva|abilita)(re)? JavaScript/i;
export const isBrowserNotice = (text: string) => text.length < 800 && BROWSER_NOTICE.test(text);

/**
 * 這頁能不能盯：文字太少（要跑 JavaScript 才有內容的網站，伺服器抓到的只有空殼）或一句跟錢有關的都沒有。
 * 為什麼要分出來：這種頁每天指紋都一樣（都是空的），不分出來會被當成「沒變」，等於默默沒在盯
 */
export function unwatchableReason(text: string, lines: string[]): string {
  const b = blockedBy(text);
  if (b) return `被防機器人系統擋（${b}）`;
  if (text.length < 300) return "內容太少，可能要跑 JavaScript 才看得到";
  // 開頭一樣寫「內容太少」：MAC_RETRY 靠這個開頭把頁交給 Mac 的 Chrome 補抓
  if (!lines.some(l => PRICE_RE.test(l)) && isBrowserNotice(text)) return "內容太少，只拿到瀏覽器說明頁，要跑 JavaScript 才看得到";
  if (!lines.length) return "頁面上沒有價格或票價相關的句子";
  return "";
}

/**
 * 沒有價格句子的頁改比「整頁句子」（2026-12-16 第一次實跑：46 頁沒有價格句子，多半是設施清單、路線範圍頁）。
 * 這種頁本來就不寫價格，但清單少一個館、範圍少一段一樣影響比價，不能因為沒價格就不盯。
 * 會天天變的拿掉：有日期、時間的句子（更新日、營業時間公告），太短的（選單、按鈕）。誤報率另外看 /admin 的判斷累計
 */
const DATE_LIKE = /(20\d{2})\s*[年\/.\-]\s*\d{1,2}|\d{1,2}\s*[:：]\s*\d{2}|\d{1,2}\/\d{1,2}\/(20)?\d{2}|\b(today|yesterday|updated?)\b|今日|本日|更新/i;
export function wholePageLines(text: string): string[] {
  const out = new Set<string>();
  for (const raw of text.split("\n")) {
    const l = stripNoise(norm(raw));
    if (l.length < 6 || l.length > 400 || DATE_LIKE.test(l)) continue;
    out.add(l);
  }
  return [...out].sort();
}

export interface FingerprintDiff {
  /** 新出現的句子（原文，報告用；最多 5 句、每句 160 字） */
  added: string[];
  addedCount: number;
  removedCount: number;
  /** 少掉的句子（上次存了短原文的才有；最多 5 句） */
  removed: string[];
  /** 新句子裡有停售、廢止的字 */
  ended: boolean;
}

/** 句子存成短原文的長度上限：卡片對照用，只存價格句這類短句，不存整頁（倉庫公開＋原文版權） */
export const SHORT_TEXT = 160;
export const shortText = (l: string, max = SHORT_TEXT) => { const s = l.replace(/^[WN]:/, ""); return s.length > max ? s.slice(0, max) + "…" : s; };
/**
 * 句子很多的頁：前 300 句存 160 字，後面的存 60 字，最多 2,000 句。
 * 為什麼後面的也要存：以前只存前 300 句，後面少一句時卡片只寫「沒存到原文」，沒辦法判斷（Interrail，Camilla 2027-01-02 回報）。
 * 60 字夠認出是哪一句，又不會塞爆存放空間
 */
export const textsOf = (lines: string[]): Record<string, string> =>
  Object.fromEntries(lines.slice(0, 2000).map((l, i) => [lineHash(l), shortText(l, i < 300 ? SHORT_TEXT : 60)]));

export function diffFingerprint(prev: string[], lines: string[], prevText: Record<string, string> = {}): FingerprintDiff {
  const before = new Set(prev);
  const now = new Map(lines.map(l => [lineHash(l), l]));
  const addedAll = [...now].filter(([h]) => !before.has(h)).map(([, l]) => l);
  const removedH = prev.filter(h => !now.has(h));
  return {
    added: addedAll.slice(0, 5).map(l => shortText(l)),
    addedCount: addedAll.length,
    removedCount: removedH.length,
    removed: removedH.map(h => prevText[h]).filter((t): t is string => !!t).slice(0, 5),
    ended: addedAll.some(l => ENDED_RE.test(l)),
  };
}

// ---------- 新聞頁 ----------

export interface Link { href: string; title: string }

/** 頁面上的連結（同網站的才要：新聞頁連到外站的通常是廣告或合作夥伴） */
export function extractLinks(html: string, base: string): Link[] {
  const out: Link[] = [];
  let baseHost = "";
  try { baseHost = new URL(base).hostname.replace(/^www\./, ""); } catch { return out; }
  for (const m of html.matchAll(/<a\b[^>]*href\s*=\s*["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let href: string;
    try { href = new URL(m[1], base).toString(); } catch { continue; }
    if (!/^https?:/.test(href) || new URL(href).hostname.replace(/^www\./, "") !== baseHost) continue;
    const title = norm(htmlToText(m[2]).replace(/\n/g, " "));
    if (title) out.push({ href, title });
  }
  return out;
}

/** 首頁上「お知らせ／ニュース／News」那種連結：選文字最像的一個。找不到回 null，報告寫「找不到新聞頁」 */
const NEWS_LINK = /^(お知らせ|新着情報|ニュース|最新情報|インフォメーション|ニュースリリース|プレスリリース|news|latest news|news ?& ?(updates|events)|topics|information|aktuelles|neuigkeiten|news ?& ?presse|actualités|notizie|novità|최신\s?소식|공지\s?사항|공지|新聞|最新消息|公告)$/i;
export function findNewsLink(html: string, base: string): string | null {
  const links = extractLinks(html, base);
  const exact = links.find(l => NEWS_LINK.test(l.title));
  if (exact) return exact.href;
  const byPath = links.find(l => /\/(news|topics|information|info|notice|oshirase)\/?$/i.test(new URL(l.href).pathname));
  return byPath?.href ?? null;
}

/**
 * Chrome 開出來的頁是不是「找不到頁面」：看標題和正文開頭。
 * 用途：伺服器拿到 404 時 Mac 再開一次，分辨「單頁 App（其實正常）」和「真的不見了」。
 * 只看開頭，免得正常頁面裡某處寫到 404（例如巴士 404 路）就誤判
 */
export function looksNotFound(html: string): boolean {
  const title = /<title[^>]*>([^<]*)/i.exec(html)?.[1] ?? "";
  const head = `${title} ${htmlToText(html).slice(0, 300)}`;
  return /\b404\b|not found|page (?:could not|cannot|can't) be found|ページが見つかりません|お探しのページ|찾을 수 없|존재하지 않는 페이지|seite nicht gefunden|pagina non trovata|page introuvable/i.test(head);
}
