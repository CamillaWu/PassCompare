/**
 * 背景讀取：抓回來的頁算不算「讀到官網」（功能規格規則 8.30，2027-01-01 決定 159）。
 * 起因：5 城測試時，赫爾辛基交通局的防機器人頁（中文版 202 字）、札格雷布的 404 頁都被當成讀到，
 * 程式就不會再去找別的官方頁面。純文字規則，不用 AI，驗收腳本可以直接測
 */
import { blockedBy, looksNotFound, PRICE_RE } from "../monitor/fingerprint";

/** 少於這個字數又沒有價格，多半只有標題或外框（哥本哈根英文頁只有 40 字） */
const MIN_CHARS = 300;
/** PRICE_RE 沒有的幣別寫法：北歐 kr、各國代碼。代碼要大寫，免得把一般單字當幣別 */
const MORE_PRICE = /\d[\d\s.,]*\s?(?:kr\b|DKK\b|NOK\b|SEK\b|PLN\b|zł|RON\b|lei\b|RSD\b|BGN\b)|\b(?:kr\.?|DKK|NOK|SEK|PLN|RON|RSD|BGN)\s?\d/;
/** 表格把幣別寫在表頭、格子裡只有數字（奧斯陸卡：NOK … Adult 610 885 1040）：幣別後面 200 字內有單獨一行的數字，或不是年份的三、四位數 */
const TABLE_PRICE = /\b(?:NOK|DKK|SEK|EUR|CHF|CZK|HUF|PLN|RON|GBP|USD)\b[^]{0,200}?(?:\n\s*\d{1,4}(?:[.,]\d{1,2})?\s*(?:\n|$)|(?<![\d.,])(?!(?:19|20)\d\d\b)[1-9]\d{2,3}(?![\d.,]))/;

export function hasPrice(text: string): boolean {
  return PRICE_RE.test(text) || MORE_PRICE.test(text) || TABLE_PRICE.test(text);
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
