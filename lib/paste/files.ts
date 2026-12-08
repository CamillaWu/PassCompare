/**
 * 行程匯入的附檔限制（2026-12-09 Camilla 選甲：貼上框下加「上傳截圖、PDF、Excel」）。
 * 瀏覽器與伺服器共用同一組數字，畫面先擋、伺服器再擋一次（畫面的檢查可以被繞過）。
 *
 * 分工：
 * - 截圖、照片：瀏覽器縮小、重新存成 JPEG 才送。理由：Vercel 一次請求最多 4.5MB，iPhone 一張照片就 3～5MB；
 *   重新存檔也順便去掉照片裡的拍攝地點（EXIF GPS），伺服器因此只需要收 JPEG
 * - PDF：原檔交給 Gemini 讀（它會連頁面上的文字一起讀）
 * - Excel／CSV：在瀏覽器轉成文字放進貼上框，使用者看得到、改得到，之後跟貼文字一樣，不多花 AI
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
