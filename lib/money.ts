/**
 * 金額顯示：有小數才顯示兩位（2026-12-08 Camilla 選乙）
 *
 * 為什麼：歐元票價常有角（€16.50、€9.70），原本一律取整數，€16.50 顯示成 €17，
 * 三張票加起來對不上總額。一律兩位（€44.00）在手機上太擠，所以整數照舊、有角才補到兩位，
 * 跟歐洲官網的寫法一樣。日圓、韓元、台幣本來就沒有小數，顯示不變。
 * 浮點相加會出現 73.50000001，先四捨五入到分再判斷。
 */
const cents = (n: number) => Math.round(n * 100) / 100;

function digits(n: number): { minimumFractionDigits: number; maximumFractionDigits: number } {
  const d = Number.isInteger(cents(n)) ? 0 : 2;
  return { minimumFractionDigits: d, maximumFractionDigits: d };
}

/** 只有數字（不含符號），給「€」直接接在前面的句子用，例如引擎的說明文字 */
export function amountText(n: number): string {
  return new Intl.NumberFormat("en-US", digits(n)).format(cents(n));
}

/** 帶幣別符號（€、¥、₩），畫面上的金額都用這個 */
export function formatMoney(n: number, currency: string): string {
  // 港幣用「HK$」（2026-12-09 澳門地區）：narrowSymbol 會寫成「$957」，跟台幣、美金分不出來，
  // 澳門頁同時有港幣標價的通票與澳門幣門票時更容易看錯
  // 美金同理（2026-12-11 紐約地區）：narrowSymbol 是「$」，台灣使用者會當成台幣，用「US$」
  const display = currency === "HKD" || currency === "USD" ? "symbol" : "narrowSymbol";
  return new Intl.NumberFormat("zh-TW", { style: "currency", currency, currencyDisplay: display, ...digits(n) }).format(cents(n));
}
