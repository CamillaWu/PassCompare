/**
 * 背景讀取：抓回來的頁算不算「讀到官網」（功能規格規則 8.30，2027-01-01 決定 159）。
 * 起因：5 城測試時，赫爾辛基交通局的防機器人頁（中文版 202 字）、札格雷布的 404 頁都被當成讀到，
 * 程式就不會再去找別的官方頁面。純文字規則，不用 AI，驗收腳本可以直接測
 */
import { createHash } from "crypto";
import { blockedBy, htmlToText, looksNotFound, PRICE_RE } from "../monitor/fingerprint";

/** 少於這個字數又沒有價格，多半只有標題或外框（哥本哈根英文頁只有 40 字） */
const MIN_CHARS = 300;
/** PRICE_RE 沒有的幣別寫法：北歐 kr、各國代碼。代碼要大寫，免得把一般單字當幣別 */
const MORE_PRICE = /\d[\d\s.,]*\s?(?:kr\b|euros?\b|euroa\b|DKK\b|NOK\b|SEK\b|PLN\b|zł|RON\b|lei\b|RSD\b|BGN\b)|\b(?:kr\.?|DKK|NOK|SEK|PLN|RON|RSD|BGN)\s?\d/;
/** 表格把幣別寫在表頭、格子裡只有數字（奧斯陸卡：NOK … Adult 610 885 1040）：幣別後面 200 字內有單獨一行的數字，或不是年份的三、四位數 */
const TABLE_PRICE = /\b(?:NOK|DKK|SEK|EUR|CHF|CZK|HUF|PLN|RON|GBP|USD)\b[^]{0,200}?(?:\n\s*\d{1,4}(?:[.,]\d{1,2})?\s*(?:\n|$)|(?<![\d.,])(?!(?:19|20)\d\d\b)[1-9]\d{2,3}(?![\d.,]))/;

export function hasPrice(text: string): boolean {
  return PRICE_RE.test(text) || MORE_PRICE.test(text) || TABLE_PRICE.test(text);
}

/** 票的天數或時數：24 hours、48t、3 päeva、day ticket…。只認通票常見的時數，免得把營業時間當天數 */
const DURATION = /(?<!\d)(?:24|48|72|96|120|168)\s?-?\s?(?:h\b|t\b|hours?|hrs?\b|stunden|std\b|timer?|timmar|tuntia|tunnin|tundi|sat[ai]?\b|hod|godz|óra|heures|ore\b|horas|小時|時間)|(?<!\d)[1-7]\s?-?\s?(?:days?\b|tage?\b|dage?\b|dagars?\b|døgn|päivä|päeva|dana?\b|dn[íy]|napos|jours?\b|giorn|d[ií]as?\b|日|天)|day (?:ticket|pass)|tageskarte|dagsbillet|dnevna/i;

/** 表格把「Hours」寫在表頭、格子裡只有 24，下一格就是價格（哥本哈根卡的價格頁） */
const TABLE_HOURS = /\b(?:hours?|timer?|timmar|stunden|heures|horas|ore)\b[^]{0,200}?\n\s*(?:24|48|72|96|120|168)\s*\n\s*(?:(?:DKK|NOK|SEK|EUR|CHF|CZK|HUF|PLN|RON|GBP|USD|€|£|kr\.?)\s?\d|\d[\d.,]*\s?(?:DKK|NOK|SEK|EUR|CHF|CZK|HUF|PLN|RON|GBP|USD|€|£|kr\b))/i;

/**
 * 有沒有「這種票」的價格：價格前後 300 字內要有天數或時數。
 * 為什麼不只看有沒有價格：哥本哈根卡的景點清單 17 萬字，裡面有展館加收 DKK 75、機台投 DKK 1，
 * 都不是卡價，卻讓程式以為售價讀到了。判錯成沒有，只是多找一次；判錯成有，正式讀時就缺售價
 */
export function hasPassPrice(text: string): boolean {
  if (TABLE_HOURS.test(text)) return true;
  for (const re of [PRICE_RE, MORE_PRICE, TABLE_PRICE]) {
    for (const m of text.matchAll(new RegExp(re.source, re.flags.replace("g", "") + "g"))) {
      if (DURATION.test(text.slice(Math.max(0, m.index - 300), m.index + m[0].length + 300))) return true;
    }
  }
  return false;
}

/**
 * 寫在圖片替代文字（alt）裡的價格。有些官網把票價做成橫幅圖片，成人價只在 alt 裡；
 * 轉文字時圖片會整個消失，只剩別處的兒童價或舊禮券面額，會讀到錯的價（2027-01-01 紐倫堡）。
 * 只收有價格的，其他圖片說明多半是裝飾
 */
export function imagePrices(html: string): string[] {
  const clean = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/gi, "");
  const alts = [...clean.matchAll(/<img\b[^>]*?\balt=(?:"([^"]*)"|'([^']*)')/gi)].map(m => htmlToText(m[1] ?? m[2] ?? "").replace(/\s+/g, " ").trim());
  return [...new Set(alts)].filter(a => hasPrice(a));
}

const PRICE_LINK = /\b(?:prices?|pricing|fares?|priser|preise?|tarife?|tarifs|hinnat|hinnad|cijen[ea]|cen[ay]|ceník|prezzi|precios)\b|料金|運賃|票價|價格/i;
/** 官網頁上連到「價格」的站內連結。先免費跟著點，還是沒有才花錢搜尋 */
export function priceLinks(html: string, base: string, max = 2): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let u: URL;
    try { u = new URL(m[1].replace(/&amp;/g, "&"), base); } catch { continue; }
    if (u.protocol !== "https:" || u.host !== new URL(base).host || u.href === base || /\.(pdf|jpe?g|png|zip)$/i.test(u.pathname)) continue;
    const label = m[2].replace(/<[^>]+>/g, " ").trim();
    if (!PRICE_LINK.test(u.pathname) && !(label.length < 40 && PRICE_LINK.test(label))) continue;
    if (!out.includes(u.href)) out.push(u.href);
    if (out.length >= max) break;
  }
  return out;
}

/** 這一頁哪裡不能用；可以用回 null。擋機器人要跟網址錯分開：前者整個網站不再試，後者同網站的別頁可以試 */
export function pageProblem(text: string): { kind: "blocked" | "missing" | "short"; why: string } | null {
  const wall = blockedBy(text);
  if (wall) return { kind: "blocked", why: `是防機器人的確認頁（${wall}），不是內容` };
  if (text.length < 1500 && looksNotFound(text)) return { kind: "missing", why: "找不到頁面" };
  if (text.length < MIN_CHARS && !hasPrice(text)) return { kind: "short", why: `只有 ${text.length} 字、沒有價格` };
  return null;
}

/** 抓取失敗的原因是不是「網站不給程式讀」。404 這種網址錯的不算 */
export const refusedByError = (error = ""): boolean => /防機器人|擋自動抓取（(?:401|403|429|503)）/.test(error);

/**
 * 抓回來的頁存成哪個檔名：整個網址的雜湊。以前取網址編碼的前 120 字，只分得出前 90 字，
 * 紐倫堡的舊價頁和它下一層的新票價頁存成同一個檔，打開新價頁拿到的是舊價（2027-01-01）
 */
export const pageFile = (url: string): string => `${createHash("sha256").update(url).digest("hex")}.json`;
