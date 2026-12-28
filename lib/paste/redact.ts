/**
 * 個資遮蔽（2026-12-09 Camilla 選甲：「姓名那些不能只靠用戶」，文字送出前先遮、AI 讀完再過濾一次）。
 *
 * 只遮「有固定格式」的：email、電話、護照／身分證號、卡號、訂位代號。姓名沒有固定格式，程式擋不乾淨，
 * 靠 prompt 規定不輸出、輸出欄位只有地點與天數來擋（見 read.ts FILE_NOTE、AiOutputSchema）。
 * 截圖、PDF 裡的字程式看不到（要在手機上做文字辨識，太慢又不準，乙案沒選），原樣交給 Gemini，只靠付費條款與不存檔。
 *
 * 寧可少遮也不能把行程遮壞：日期（2027-05-22、05/22）、時間、價格（¥12,000）、車次（N700S、BR108）都不能被當成個資。
 * 所以數字串要 9 碼以上才算電話／卡號，英數混合的代號要有關鍵字或同時有 2 個以上字母與數字才算
 */

export const MASK = "［已遮蔽］";

const RULES: RegExp[] = [
  // email
  /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,
  // 訂位代號、訂單編號、預約番號：有關鍵字就把後面的代號遮掉（關鍵字留著，AI 才知道這行不是地點）
  /(?<=(?:訂位代號|訂位代碼|訂單編號|訂單號碼|訂房編號|確認編號|確認碼|預約編號|預約番號|予約番号|確認番号|PNR|[Bb]ooking\s*(?:[Rr]ef(?:erence)?|[Nn]o\.?|[Nn]umber|[Cc]ode|ID)|[Cc]onfirmation\s*(?:[Nn]o\.?|[Nn]umber|[Cc]ode)|[Rr]eservation\s*(?:[Nn]o\.?|[Nn]umber|[Cc]ode))\s*[:：#]?\s*)[A-Za-z0-9][A-Za-z0-9-]{3,}/g,
  // 護照、身分證：1～2 個大寫字母＋7～9 碼數字（台灣身分證 A123456789 是 1＋9、多數國家護照 1～2＋7～8）
  /\b[A-Z]{1,2}\d{7,9}\b/g,
  // 電話、卡號、台灣護照（純數字 9 碼）：可帶 +國碼、括號、空白、橫線，數字加起來 9～19 碼
  /(?<![\w/.:-])\+?\(?\d[\d\s()-]{7,}\d(?![\w/.:])/g,
  // 沒有關鍵字的訂位代號：6～10 碼大寫英數混合，至少 2 個字母、2 個數字（例 X7K9QZ2）
  // 幣別開頭的不算（旅行社 PDF「服務費用 NT3000/人」被誤遮過，2026-12-09 用 Camilla 給的樣本測到）
  /\b(?!(?:NT|NTD|TWD|US|USD|HK|HKD|JPY|EUR|RMB|CNY|KRW|SGD|AUD|CAD)\d)(?=(?:[A-Z0-9]*[A-Z]){2})(?=(?:[A-Z0-9]*\d){2})[A-Z0-9]{6,10}\b/g,
];

/** 數字規則要再檢查一次：真的有 9 碼以上數字，而且不是日期、時間 */
function phoneLike(m: string): boolean {
  const digits = m.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 19) return false;
  // 2027-05-22 10:30 這種日期時間已被前後字元排除；再擋「20270522」這種 8 碼以下的，上面已經 <9
  return true;
}

/** 網址不遮：行程裡附的地圖、訂房連結常有長串編號，遮了會讓「已遮掉 N 處個資」虛報，連結也壞掉。網址不會拿去抓（規則 1.11） */
const URL_RE = /https?:\/\/\S+/g;

export function redact(text: string): { text: string; count: number } {
  let count = 0;
  const urls: string[] = [];
  // 先把網址換成佔位符，遮完再放回去
  let out = text.replace(URL_RE, u => `\u0000${urls.push(u) - 1}\u0000`);
  RULES.forEach((re, i) => {
    out = out.replace(re, m => {
      if (i === 3 && !phoneLike(m)) return m;
      count++;
      return MASK;
    });
  });
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => urls[Number(i)]);
  return { text: out, count };
}

/** AI 讀完的輸出再過濾一次：截圖裡的電話、代號如果被 AI 抄進項目文字，在這裡遮掉，不會進到使用者存的行程 */
export const redactText = (s: string) => redact(s).text;
