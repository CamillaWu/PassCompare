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
 * 再乘央行同一天的港幣匯率：這樣台幣的錨仍是中央銀行，已上線地區的數字完全不變。
 * 澳門幣跟港幣掛鉤（約 1.03），比值很穩，兩邊日期差一天也幾乎沒影響。
 *
 * 2026-12-11 改成一次拿 Frankfurter 全部貨幣（Camilla 問「不能每加一個地區都改程式補幣別吧」）：
 * - 原本只要 MOP，後來為了布達佩斯、布拉格、瑞士要再加 HUF、CZK、CHF，每個新地區都得回來改這裡，容易忘
 * - 現在不帶 quotes，Frankfurter 有的貨幣全部補進來（多幾 KB），新地區只要 currencyCode 寫對就有約 NT$
 * - 央行已經有的貨幣不覆蓋（addExtraRates），日圓、韓元、歐元這些已上線地區的數字完全不變
 * - 港幣錨對歐洲貨幣的差距在千分之幾以內（Frankfurter 也是從各國央行交叉算），畫面本來就寫「約」
 */
export const FX_EXTRA_SOURCE = { name: "Frankfurter", url: "https://api.frankfurter.dev/v2/rates?base=HKD" };

/** 央行 BP01D01 本身有的貨幣（含美元）；其他貨幣的匯率都來自 Frankfurter，計算前提要寫兩個出處 */
export const CBC_CODES = ["USD", ...COLUMNS.map(c => c.code)];
export const isCbcCurrency = (code: string) => CBC_CODES.includes(code);

/** 把 Frankfurter 的回應（[{date, base:"HKD", quote, rate}]）補進央行匯率；格式不對或沒有港幣就原樣回傳 */
export function addExtraRates(fx: FxRates, json: unknown): FxRates {
  const twdPerHkd = fx.twdPer.HKD;
  if (!(twdPerHkd > 0) || !Array.isArray(json)) return fx;
  const twdPer = { ...fx.twdPer };
  const codes: string[] = [];
  let date = "";
  for (const r of json as { date?: string; base?: string; quote?: string; rate?: number }[]) {
    // 只收三個大寫字母的貨幣代碼；Frankfurter 也列金屬與加密貨幣，收進來無害（沒有地區用）
    if (r?.base !== "HKD" || !r.quote || !/^[A-Z]{3}$/.test(r.quote)) continue;
    if (!(typeof r.rate === "number" && r.rate > 0)) continue;
    // 央行已經有的貨幣不覆蓋：同一種貨幣只用一個來源
    if (twdPer[r.quote] !== undefined) continue;
    twdPer[r.quote] = twdPerHkd / r.rate;
    codes.push(r.quote);
    // 各貨幣的日期可能差一天（各國央行公布時間不同），記最新的那天
    if (String(r.date ?? "") > date) date = String(r.date);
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

/**
 * 伺服器抓匯率（/api/fx 用；放 lib 是為了驗收題能用假的 fetch 測重試）。2026-12-10 Camilla 選乙：
 * 起因：/admin 出現一筆「匯率／連線失敗或逾時」，但央行和 Frankfurter 失敗都記成同一行，分不出是誰。
 * - 記帳拆成兩個服務：fx＝央行（日圓、韓元、歐元都靠它，失敗使用者就看不到約 NT$）、
 *   fx_extra＝補央行沒有的貨幣（澳門幣、福林、克朗、法郎等；失敗只影響這些地區）
 * - 央行失敗自動重試一次：Vercel 主機在美國，連台灣央行偶爾慢一下，重試通常就好。
 *   重試成功也記一筆 retried，才看得出「其實常常第一次失敗」，不會被重試蓋掉
 * - 每次最多等 10 秒，兩次加起來 20 秒（原本只試一次、等 15 秒），使用者最多多等 5 秒
 */
export type FxFailService = "fx" | "fx_extra";
export type FxFailReason = "network" | "bad_data" | "retried" | `http_${number}`;

/** 抓成功的 12 小時內直接用；Frankfurter 沒補到的只留 10 分鐘，之後重抓一次（不然澳門、匈牙利這些地區 12 小時都沒有約 NT$） */
export const FX_KEEP_MS = 12 * 60 * 60 * 1000;
export const FX_KEEP_NO_EXTRA_MS = 10 * 60 * 1000;
export const fxKeepMs = (rates: FxRates) => (rates.extra ? FX_KEEP_MS : FX_KEEP_NO_EXTRA_MS);

class FxFetchError extends Error {
  constructor(public reason: FxFailReason) { super(reason); }
}

async function getJson(fetchFn: typeof fetch, url: string, ms: number): Promise<unknown> {
  let res: Response;
  try {
    res = await fetchFn(url, { signal: AbortSignal.timeout(ms) });
  } catch {
    throw new FxFetchError("network");
  }
  if (!res.ok) throw new FxFetchError(`http_${res.status}`);
  try {
    return await res.json();
  } catch {
    throw new FxFetchError("bad_data");
  }
}
const reasonOf = (e: unknown): FxFailReason => (e instanceof FxFetchError ? e.reason : "network");

/** 抓央行（失敗重試一次）＋補充貨幣。央行兩次都失敗回 null；補充失敗照樣回央行的匯率 */
export async function loadFxRates(
  fetchFn: typeof fetch,
  fail: (service: FxFailService, reason: FxFailReason) => void,
  timeoutMs = 10000,
): Promise<FxRates | null> {
  let cbc: FxRates | null = null;
  for (let attempt = 1; attempt <= 2 && !cbc; attempt++) {
    try {
      cbc = parseCbcRates(await getJson(fetchFn, FX_SOURCE.url, timeoutMs));
      if (!cbc) throw new FxFetchError("bad_data");
      if (attempt === 2) fail("fx", "retried");
    } catch (e) {
      // 第一次失敗不記，等重試結果：重試成功記 retried，也失敗才記真正的原因
      if (attempt === 2) fail("fx", reasonOf(e));
    }
  }
  if (!cbc) return null;
  try {
    const rates = addExtraRates(cbc, await getJson(fetchFn, FX_EXTRA_SOURCE.url, timeoutMs));
    if (!rates.extra) throw new FxFetchError("bad_data");
    return rates;
  } catch (e) {
    fail("fx_extra", reasonOf(e));
    return cbc;
  }
}
