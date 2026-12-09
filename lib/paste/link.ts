/**
 * 貼連結匯入行程（2026-12-09 Camilla 選甲：同一個框自動判斷，框裡只有一個網址就去讀那一頁）。
 *
 * 做法：伺服器用 lib/safe-fetch.ts 抓頁面（擋內網、限大小與時間、算全站次數）→ 取出文字 → 交給原本的「貼上行程」流程。
 * 這個檔只做「網址要怎麼抓」與「頁面怎麼變成文字」，不呼叫 AI、不碰網路，驗收可以直接測。
 *
 * 各網站（2026-12-09 實測／查證，vault PRD 4.2）：
 *  - Funliday：公開行程是伺服器畫好的頁面，裡面有 schema.org TouristTrip（每天一個清單）。只取天與地點名稱：
 *    整頁文字約 1.4 萬字（選單、地址、電話、「花 N 分鐘到」），超過一次 5,000 字的上限；清單只有約 1,600 字
 *  - Google 文件／試算表：換成官方匯出網址（純文字／CSV）。沒開「知道連結的人都能看」會被轉去登入頁
 *  - Google 我的地圖：換成 KML 匯出，只有圖層（常常是一天一層）與地點名稱，沒有時間
 *  - Notion：公開頁是瀏覽器跑程式才畫出來，伺服器抓到的是空殼 → 不抓，請使用者複製文字（不抓就不扣次數）
 *  - 其他網站：取整頁文字，太長照原本的字數上限擋
 */

/**
 * 框裡只有一個網址就當連結。前後的空白、換行、看不見的字元（零寬空白、BOM）都不算
 * （2026-12-09 Camilla 在正式站回報：網址前面不小心按了 Enter，整串網址被當成一個地點放進「還沒排」）。
 *
 * 也收「一個網址＋一小段說明」：分享按鈕複製出來的常是「〇〇行程 https://…」，或使用者自己在網址前打了幾個字。
 * 網址以外的字不超過 SHARE_NOTE_MAX 字（40，跟搜尋框「超過 40 字當行程」同一條線）、而且只有一個網址才算；更長的照一般行程讀，不去抓：
 * 那多半是行程文字裡附上參考連結，真正的行程就是那段文字
 */
const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF]/g;
const URL_RE = /https?:\/\/[^\s<>"'，。、）」』】]+/gi;
export const SHARE_NOTE_MAX = 40;
export function linkOnly(text: string): URL | null {
  const t = text.replace(INVISIBLE, "").trim();
  const urls = t.match(URL_RE) ?? [];
  if (urls.length !== 1) return null;
  const rest = t.replace(urls[0], "").trim();
  if ([...rest].length > SHARE_NOTE_MAX) return null;
  try { return new URL(urls[0]); } catch { return null; }
}

export type LinkSite = "funliday" | "google_doc" | "google_sheet" | "google_mymaps" | "other";
export type LinkPlan = { ok: true; fetchUrl: string; site: LinkSite } | { ok: false; reason: "notion" };

/** 網址要抓哪裡。Google 的分享網址抓到的是要跑程式的編輯器，換成匯出網址才拿得到內容 */
export function planLink(url: URL): LinkPlan {
  const host = url.hostname.toLowerCase();
  if (host === "notion.so" || host.endsWith(".notion.so") || host.endsWith(".notion.site")) return { ok: false, reason: "notion" };
  if (host === "docs.google.com") {
    const doc = url.pathname.match(/^\/document\/d\/([\w-]+)/);
    if (doc) return { ok: true, site: "google_doc", fetchUrl: `https://docs.google.com/document/d/${doc[1]}/export?format=txt` };
    // 「發布到網路」的試算表：/spreadsheets/d/e/<發布 ID>/pubhtml。要先比對，不然下面會把 "e" 當成試算表 ID
    const pub = url.pathname.match(/^\/spreadsheets\/d\/e\/([\w-]+)\/pub/);
    if (pub) {
      const gid = (url.hash.match(/gid=(\d+)/) ?? url.search.match(/gid=(\d+)/))?.[1];
      return { ok: true, site: "google_sheet", fetchUrl: `https://docs.google.com/spreadsheets/d/e/${pub[1]}/pub?output=csv${gid ? `&gid=${gid}` : ""}` };
    }
    const sheet = url.pathname.match(/^\/spreadsheets\/d\/([\w-]+)/);
    if (sheet) {
      // 分頁編號在 #gid=… 或 ?gid=…；沒寫就是第一個分頁
      const gid = (url.hash.match(/gid=(\d+)/) ?? url.search.match(/gid=(\d+)/))?.[1];
      return { ok: true, site: "google_sheet", fetchUrl: `https://docs.google.com/spreadsheets/d/${sheet[1]}/export?format=csv${gid ? `&gid=${gid}` : ""}` };
    }
  }
  if ((host === "www.google.com" || host === "google.com") && url.pathname.startsWith("/maps/d/")) {
    const mid = url.searchParams.get("mid");
    if (mid && /^[\w-]+$/.test(mid)) return { ok: true, site: "google_mymaps", fetchUrl: `https://www.google.com/maps/d/kml?mid=${mid}&forcekml=1` };
  }
  if (host === "funliday.com" || host.endsWith(".funliday.com")) {
    // App 分享的地圖版網址 maps.funliday.com/p/<作者>/trips/<ID>?token=…：換成公開網頁版，並丟掉網址參數。
    // 參數裡有登入憑證（token、member_id），不能轉送出去，也不需要：公開行程的網頁版不用登入就看得到。
    // /overview 這類子頁也換回行程頁
    const m = url.pathname.match(/^\/(?:p\/)?([\w-]+)\/trips\/([0-9a-f]{24})/i);
    if (m) return { ok: true, site: "funliday", fetchUrl: `https://www.funliday.com/${m[1]}/trips/${m[2]}` };
    return { ok: true, site: "funliday", fetchUrl: `https://${host}${url.pathname}` };
  }
  return { ok: true, site: "other", fetchUrl: url.toString() };
}

/** 抓完被轉去登入頁＝沒開分享。Google 轉去 accounts.google.com；Funliday 私人行程回 404，由呼叫端看狀態碼 */
export function looksPrivate(finalUrl: string): boolean {
  try { return new URL(finalUrl).hostname === "accounts.google.com"; } catch { return false; }
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: "\"", apos: "'", nbsp: " " };
function unescapeHtml(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

/** HTML 變成一行一行的文字：拿掉程式、樣式、選單與頁尾，區塊標籤換行 */
export function htmlToText(html: string): string {
  const body = html
    .replace(/<(script|style|noscript|svg|template|nav|header|footer|aside|form)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6]|tr|section|article)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return unescapeHtml(body).split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
}

type Json = Record<string, unknown>;
const asArr = (v: unknown): unknown[] => (Array.isArray(v) ? v : v == null ? [] : [v]);
const str = (v: unknown) => (typeof v === "string" ? unescapeHtml(v).trim() : "");

/**
 * schema.org TouristTrip（Funliday 等行程網站給搜尋引擎看的資料）→「Day 1 / - 地點」文字。
 * 只取天名與地點名稱，不取地址、電話、座標：讀行程只需要名稱，地點由程式搜 Google 決定（同 read.ts 的分工），
 * 送給 AI 的東西越少越好（隱私、費用）。找不到就回 null，改用整頁文字
 */
export function touristTripText(html: string): string | null {
  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data: unknown;
    try { data = JSON.parse(m[1]); } catch { continue; }
    for (const node of asArr(data).flatMap(d => [d, ...asArr((d as Json)?.["@graph"])])) {
      const trip = node as Json;
      if (trip?.["@type"] !== "TouristTrip" || !Array.isArray(trip.subTrip)) continue;
      const lines: string[] = [];
      const title = str(trip.name).replace(/｜.*$/, "");
      if (title) lines.push(title);
      for (const day of trip.subTrip as Json[]) {
        lines.push("", str(day?.name) || `Day ${lines.length}`);
        const list = (day?.itinerary as Json)?.itemListElement;
        for (const el of asArr(list)) {
          const item = ((el as Json)?.item ?? el) as Json;
          const name = str(item?.name);
          if (name) lines.push(`- ${name}`);
        }
      }
      if (lines.some(l => l.startsWith("- "))) return lines.join("\n").trim();
    }
  }
  return null;
}

/**
 * Funliday 2026-12 起的新版頁面（React Router）沒有 schema.org 清單（2026-12-09 Camilla 貼的新行程整頁讀成 7,914 字，超過上限）。
 * 改從頁面標記讀：每天的標題（class 含 day-tag）、每個地點的名稱（poi-name）與原文名稱（_originalName，常是日文，
 * 給 AI 的 searchName 用，比中文譯名好搜）。不取時間、地址、電話，理由同 touristTripText
 */
export function funlidayDomText(html: string): string | null {
  const firstText = (s: string) => unescapeHtml(s.split(/<[^>]+>/).map(x => x.trim()).filter(Boolean)[0] ?? "").trim();
  const lines: string[] = [];
  for (const m of html.matchAll(/class="([^"]*)"[^>]*>(?=([\s\S]{0,400}))/g)) {
    const cls = ` ${m[1]} `;
    if (cls.includes(" day-tag ")) { const t = firstText(m[2]); if (t) lines.push("", t); }
    else if (cls.includes(" poi-name ")) { const t = firstText(m[2]); if (t) lines.push(`- ${t}`); }
    else if (/ _originalName_/.test(cls) && lines.length && lines[lines.length - 1].startsWith("- ")) {
      const t = firstText(m[2]);
      if (t && !lines[lines.length - 1].includes(t)) lines[lines.length - 1] += `（${t}）`;
    }
  }
  if (!lines.some(l => l.startsWith("- "))) return null;
  const title = (html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "").split("｜")[0].trim();
  return [unescapeHtml(title), ...lines].join("\n").trim();
}

/** KML（我的地圖）→ 圖層名稱當標題、地點名稱一行一個 */
export function kmlToText(kml: string): string {
  const lines: string[] = [];
  for (const tag of kml.matchAll(/<(Folder|Placemark)\b[^>]*>[\s\S]*?<name>([\s\S]*?)<\/name>/gi)) {
    const name = unescapeHtml(tag[2].replace(/<!\[CDATA\[|\]\]>/g, "")).trim();
    if (!name) continue;
    lines.push(tag[1].toLowerCase() === "folder" ? `\n${name}` : `- ${name}`);
  }
  return lines.join("\n").trim();
}

/** 標題像「Day1」「第 2 天」「10/24」「D3」：部落格行程文常把每天寫成小標 */
// 日文部落格寫「１日目」（全形數字也算，2026-12-09 sonmarin.com 那篇）
const DAY_HEADING = /day\s*[\d０-９]|第\s*[一二三四五六七八九十\d０-９]{1,3}\s*[天日]|[\d０-９一二三四五六七八九十]{1,3}\s*日目|\b\d{1,2}\s*[\/.月]\s*\d{1,2}|\bD\d{1,2}\b/i;

/**
 * 只取每天的小標（2026-12-09 Camilla 貼部落格行程文 listentolu.com，整頁 8,045 字超過上限）。
 * 部落格常把「Day1：A / B / C」寫成小標，下面才是心得與照片；整頁太長時改送小標，地點多半都在裡面。
 * 少於 2 個像天的小標就不算（不是分天的行程文），回 null
 */
export function dayHeadings(html: string): string | null {
  const heads = [...html.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi)]
    .map(m => unescapeHtml(m[2].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()).filter(Boolean);
  const days = heads.filter(h => DAY_HEADING.test(h));
  if (days.length < 2) return null;
  const title = unescapeHtml(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "").trim();
  return [title, ...days].filter(Boolean).join("\n");
}

/** 解 CSV（RFC 4180：引號包住的格子可以有逗號、換行，"" 是一個引號） */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

/** 表頭像這些的欄位要留：時間、天、地點、行程、住宿。說明、交通、備註、費用這類長欄位，太長時先拿掉 */
const KEEP_HEADER = /時間|日期|天|day|date|time|地點|景點|活動|行程|地方|place|spot|itinerary|activity|schedule|住宿|hotel|stay/i;
/** 這些欄就算表頭有「時間」也不留：例「交通方式與預估時間」是長說明，不是行程本身 */
const DROP_HEADER = /交通|備註|說明|詳細|費用|價格|預算|note|remark|memo|transport|cost|price|budget/i;
const keepHeader = (c: string) => !!c && KEEP_HEADER.test(c) && !DROP_HEADER.test(c);

/**
 * 試算表 → 文字：空格子拿掉，一列一行、格子用｜隔開。
 * 太長時（2026-12-09 Camilla 的櫻花季試算表約 5,900 字：每列有長長的說明、交通、備註），只留表頭像時間、地點、行程的欄位；
 * 認不出表頭就從左邊留欄位，留到不超過上限為止。地點和天數通常在左邊幾欄，說明在右邊
 */
export function csvToText(csv: string, maxChars = Infinity): string {
  const rows = parseCsv(csv.replace(/^﻿/, "")).map(r => r.map(c => c.replace(/\s+/g, " ").trim()));
  const render = (keep: (i: number) => boolean) => rows
    .map(r => r.filter((c, i) => c && keep(i)).join("｜")).filter(Boolean).join("\n");
  const whole = render(() => true);
  if ([...whole].length <= maxChars) return whole;
  // 表頭：前 5 列裡，第一個有 2 格以上符合 KEEP_HEADER 的列
  const header = rows.slice(0, 5).find(r => r.filter(keepHeader).length >= 2);
  if (header) {
    const keepCols = new Set(header.map((c, i) => (keepHeader(c) ? i : -1)).filter(i => i >= 0));
    // 只有一格有字的列（例：「Day 1｜04/29 抵達函館」整列只寫在第一格）是每天的標題，整列留
    const byHeader = rows.map(r => {
      const filled = r.filter(Boolean);
      return (filled.length === 1 ? filled : r.filter((c, i) => c && keepCols.has(i))).join("｜");
    }).filter(Boolean).join("\n");
    if ([...byHeader].length <= maxChars) return byHeader;
  }
  const width = Math.max(...rows.map(r => r.length));
  for (let n = width - 1; n >= 1; n--) {
    const t = render(i => i < n);
    if ([...t].length <= maxChars) return t;
  }
  return whole;
}

/**
 * 抓回來的內容 → 要給 AI 讀的文字。
 * maxChars：一般網頁整頁文字超過這個字數時，改用每天的小標（dayHeadings）；小標也沒有就照整頁回，由呼叫端擋字數
 */
export function pageToText(body: string, contentType: string, site: LinkSite, maxChars = Infinity): string {
  const type = contentType.toLowerCase();
  if (site === "google_mymaps" || type.includes("kml") || /^\s*<\?xml[\s\S]{0,200}<kml/i.test(body)) return kmlToText(body);
  if (type.includes("text/csv") || site === "google_sheet") return csvToText(body, maxChars);
  if (type.includes("text/plain")) return body.replace(/^﻿/, "").trim();
  const structured = touristTripText(body) ?? (site === "funliday" ? funlidayDomText(body) : null);
  if (structured) return structured;
  const whole = htmlToText(body);
  if ([...whole].length <= maxChars) return whole;
  return dayHeadings(body) ?? whole;
}
