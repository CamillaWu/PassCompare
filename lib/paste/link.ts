/**
 * 只貼網址時認出來、請使用者改貼文字或上傳（功能規格 1.11，2026-12-29 Camilla 決定拿掉「貼網址匯入行程」）。
 *
 * 為什麼不讀：網頁內容是陌生人寫的，藏指令的風險比使用者自己貼的文字大；每個網站長得不一樣，考題要多好幾倍；
 * 很多網站要登入或擋機器人。以前的讀法（PR 54、59：Funliday、Google 文件／試算表、部落格）在 git 歷史裡。
 * lib/safe-fetch.ts 沒有跟著刪：每天比對通票官方頁、讀條款腳本還在用。
 */

/** 看不見的字元（零寬空白、BOM）不算字：從 App 分享出來的網址前後常夾著 */
const INVISIBLE = /[\u200B-\u200D\u2060\uFEFF]/g;
const URL_RE = /https?:\/\/[^\s<>"'，。、）」』】]+/gi;
/**
 * 分享按鈕複製出來的常是「〇〇行程 https://…」，所以網址以外 40 字以內也算只有網址
 * （跟搜尋框「超過 40 字當行程」同一條線）。更長的是行程文字裡附了參考連結，照一般行程讀
 */
const SHARE_NOTE_MAX = 40;

/** 框裡是不是只有網址。好幾個網址時，網址以外完全沒字才算：短行程每個地點各附一個地圖連結，還是行程 */
export function isLinkOnly(text: string): boolean {
  const t = text.replace(INVISIBLE, "").trim();
  const urls = t.match(URL_RE) ?? [];
  if (!urls.length) return false;
  const rest = [...t.replace(URL_RE, "").replace(/[\s，。、）」』】]/g, "")].length;
  return urls.length === 1 ? rest <= SHARE_NOTE_MAX : rest === 0;
}
