/**
 * 約略台幣（UJM B 站，2026-11-26 Camilla 選乙：「只有自己熟悉的貨幣才知道價值」）。
 * 匯率來源：中央銀行「我國與主要貿易對手通貨對美元之匯率」日資料（BP01D01，政府開放資料）。
 * 各貨幣都是對美元，經美元交叉換算成台幣；同一天的數字一起用，不拿今天的新台幣配上個月的日圓。
 * 是銀行間即期匯率，只供參考：畫面寫「約」、寫日期與「實際依刷卡匯率」
 */
export const FX_SOURCE = { name: "中央銀行", url: "https://cpx.cbc.gov.tw/API/DataAPI/Get?FileName=BP01D01" };

export interface FxRates {
  /** 匯率的日期 YYYY-MM-DD */
  date: string;
  /** 1 單位外幣 = 多少台幣 */
  twdPer: Record<string, number>;
}

/** BP01D01 的欄位順序（structure.Table1）。usdPer：寫成 USD/XXX（1 外幣 = 多少美元），其他是 XXX/USD */
const COLUMNS: { code: string; usdPer?: true }[] = [
  { code: "TWD" }, { code: "JPY" }, { code: "GBP", usdPer: true }, { code: "HKD" }, { code: "KRW" },
  { code: "CAD" }, { code: "SGD" }, { code: "CNY" }, { code: "AUD", usdPer: true }, { code: "IDR" },
  { code: "THB" }, { code: "MYR" }, { code: "PHP" }, { code: "EUR", usdPer: true },
  { code: "DEM" }, { code: "FRF" }, { code: "NLG" }, { code: "VND" },
];

/** 找最近一天、要用的貨幣都有數字的那一列，換算成台幣 */
export function parseCbcRates(json: unknown, need: string[] = ["JPY", "KRW"]): FxRates | null {
  const rows = (json as { data?: { dataSets?: string[][] } })?.data?.dataSets;
  if (!Array.isArray(rows)) return null;
  const col = (code: string) => COLUMNS.findIndex(c => c.code === code) + 1; // 第 0 欄是日期
  for (let i = rows.length - 1; i >= 0; i--) {
    const r = rows[i];
    const twdPerUsd = Number(r[col("TWD")]);
    if (!Number.isFinite(twdPerUsd) || twdPerUsd <= 0) continue;
    if (!need.every(c => Number(r[col(c)]) > 0)) continue;
    const twdPer: Record<string, number> = { TWD: 1, USD: twdPerUsd };
    for (const c of COLUMNS.slice(1)) {
      const v = Number(r[col(c.code)]);
      if (!(v > 0)) continue;
      twdPer[c.code] = c.usdPer ? twdPerUsd * v : twdPerUsd / v;
    }
    const d = String(r[0]);
    return { date: `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`, twdPer };
  }
  return null;
}

/** 換成台幣，取整數；沒有這個貨幣的匯率就是 undefined（畫面就不顯示約 NT$） */
export function toTwd(amount: number, currency: string, fx: FxRates | null | undefined): number | undefined {
  const rate = fx?.twdPer[currency];
  return rate === undefined ? undefined : Math.round(amount * rate);
}

export const formatTwd = (n: number) => `NT$${n.toLocaleString("en-US")}`;

/**
 * 1 單位 from ＝ 幾單位 to（決定 52）。經台幣交叉換算，兩種貨幣用同一天的數字；有一邊沒匯率就是 undefined
 */
export function crossRate(from: string, to: string, fx: FxRates | null | undefined): number | undefined {
  if (from === to) return 1;
  const a = fx?.twdPer[from];
  const b = fx?.twdPer[to];
  return a && b ? a / b : undefined;
}
