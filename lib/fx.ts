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
  /** 央行沒有、另外補的貨幣（決定見下方 FX_EXTRA_SOURCE）；沒補到就沒有這欄 */
  extra?: { source: string; date: string; codes: string[] };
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

/**
 * 央行 BP01D01 沒有的貨幣，另外向 Frankfurter 補（2026-12-09 Camilla 選乙＝加一個新的匯率來源，為了澳門幣）。
 * Frankfurter 免金鑰、免費、可商用，資料來自各國央行。只拿「1 港幣 = 幾單位」這個比值，
 * 再乘央行同一天的港幣匯率：這樣台幣的錨仍是中央銀行，已上線地區的數字完全不變，
 * 而且澳門幣跟港幣掛鉤（約 1.03），比值很穩，兩邊日期差一天也幾乎沒影響。
 *
 * 瑞士法郎（2026-12-09 新增瑞士，PRD 4.2）用同一個來源、同一種算法：央行也沒有 CHF。
 * 一樣經港幣換算，不另外拿歐元當錨：只要一個錨（央行的港幣），所有補的貨幣跟央行數字同一套
 */
export const FX_EXTRA_SOURCE = { name: "Frankfurter", url: "https://api.frankfurter.dev/v2/rates?base=HKD&quotes=MOP,CHF" };
export const EXTRA_VIA_HKD = ["MOP", "CHF"];

/** 把 Frankfurter 的回應（[{date, base:"HKD", quote, rate}]）補進央行匯率；格式不對或沒有港幣就原樣回傳 */
export function addExtraRates(fx: FxRates, json: unknown): FxRates {
  const twdPerHkd = fx.twdPer.HKD;
  if (!(twdPerHkd > 0) || !Array.isArray(json)) return fx;
  const twdPer = { ...fx.twdPer };
  const codes: string[] = [];
  let date = "";
  for (const r of json as { date?: string; base?: string; quote?: string; rate?: number }[]) {
    if (r?.base !== "HKD" || !r.quote || !EXTRA_VIA_HKD.includes(r.quote)) continue;
    if (!(typeof r.rate === "number" && r.rate > 0)) continue;
    // 央行已經有的貨幣不覆蓋：同一種貨幣只用一個來源
    if (twdPer[r.quote] !== undefined) continue;
    twdPer[r.quote] = twdPerHkd / r.rate;
    codes.push(r.quote);
    date = String(r.date ?? "");
  }
  return codes.length ? { ...fx, twdPer, extra: { source: FX_EXTRA_SOURCE.name, date, codes } } : fx;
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
