/**
 * 行程匯入的附檔限制（2026-12-09 Camilla 選甲：貼上框下加「上傳截圖、PDF」）。
 * 瀏覽器與伺服器共用同一組數字，畫面先擋、伺服器再擋一次（畫面的檢查可以被繞過）。
 *
 * 分工：
 * - 截圖、照片：瀏覽器縮小、重新存成 JPEG 才送。理由：Vercel 一次請求最多 4.5MB，iPhone 一張照片就 3～5MB；
 *   重新存檔也順便去掉照片裡的拍攝地點（EXIF GPS），伺服器因此只需要收 JPEG
 * - PDF：有文字的（旅行社、Funliday 匯出的多半是）在瀏覽器用 pdf.js 取出文字再送（2026-12-09 Camilla 選甲：
 *   旅行社 PDF 3.4MB 超過上傳上限，取文字後只剩幾 KB，也比讓 Gemini 看整份 PDF 便宜）；掃描檔沒有文字，才送原檔給 Gemini 看
 * - Excel／CSV 不收：請使用者複製表格內容貼上，或存成 PDF 再上傳（貼網址匯入 2026-12-29 拿掉後，見功能規格 1.11）
 */

/** 最多幾個附檔。長截圖會被切成好幾張，一張算一個 */
export const MAX_FILES = 15;

/**
 * 所有附檔加起來最多幾 bytes（還沒轉 base64 之前）。base64 會變大約 4/3 倍，
 * 3.2MB → 約 4.3MB，加上文字還在 Vercel 的 4.5MB 以內
 */
export const MAX_FILE_BYTES = 3_200_000;

/** base64 字串換回原本的 bytes 數 */
export const base64Bytes = (b64: string) => Math.floor(b64.length * 3 / 4) - (b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0);

/**
 * 伺服器檢查檔頭（magic bytes）：副檔名、mime 都是瀏覽器說的，可以造假；檔頭對了才交給 Gemini。
 * JPEG 開頭 FF D8 FF，PDF 開頭 %PDF
 */
export function looksLike(mime: "image/jpeg" | "application/pdf", b64: string): boolean {
  let head: string;
  try { head = atob(b64.slice(0, 8)); } catch { return false; }
  if (mime === "image/jpeg") return head.charCodeAt(0) === 0xff && head.charCodeAt(1) === 0xd8 && head.charCodeAt(2) === 0xff;
  return head.startsWith("%PDF");
}

/**
 * 從 PDF 取出的文字最多幾個字（所有 PDF 加起來）。比貼上框的 5,000 字寬：旅行社 PDF 有大量說明文字，
 * 樣本兩份取出來約 8,500～12,500 字。3 萬字約 2 萬 tokens，Gemini 3.8 Flash 約 US$0.015
 */
export const DOC_MAX_CHARS = 30_000;

/**
 * 剪貼簿裡要當附檔的圖片（規則 1.23，2026-12-29）。同時有文字就回空的、照貼文字：
 * 從 Excel、Word 複製會連圖片一起放進剪貼簿，文字比圖片讀得準，也不要同一份內容送兩次
 */
export function clipboardImages<T extends { type: string }>(files: Iterable<T>, text: string): T[] {
  return text.trim() ? [] : Array.from(files).filter(f => f.type.startsWith("image/"));
}

/** 從 PDF 取出的文字 */
export interface PasteDoc { name: string; text: string }
