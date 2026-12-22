/**
 * 評測用的統計（功能規格規則 1.16、決定 78，2026-12-23 Camilla 選「全部採用」）。
 * 只有算式，不叫 AI、不打 Google，驗收腳本與 scripts/paste-metrics.ts 共用。
 */

export interface Range { lo: number; hi: number }

/**
 * 正確率的 95% 信賴區間，用 Wilson 法。
 * 為什麼不用一般公式（正確率 ± 1.96 × 標準誤）：題數少、正確率又接近 100% 時會算過頭，
 * 全對時還會算出「誤差是 0」
 */
export function wilson(ok: number, total: number, z = 1.959964): Range {
  if (!total) return { lo: 0, hi: 1 };
  const p = ok / total, d = 1 + (z * z) / total;
  const mid = (p + (z * z) / (2 * total)) / d;
  const half = (z * Math.sqrt((p * (1 - p)) / total + (z * z) / (4 * total * total))) / d;
  return { lo: Math.max(0, mid - half), hi: Math.min(1, mid + half) };
}

/** 一個標準答案地點的結果。key＝題目＋第幾個，兩個模型用同一個 key 才配得起來 */
export interface ItemResult {
  key: string;
  label: string;
  /** 最後算對：AI 有讀出來，而且搜尋第一筆是對的地方 */
  ok: boolean;
  /** AI 讀對字：最後算對，或 AI 給的搜尋名稱跟標準答案的名稱對得上（只是搜尋找錯） */
  nameOk: boolean;
}

export interface Paired {
  both: number;
  neither: number;
  /** 只有 A 對的地點 */
  onlyA: string[];
  /** 只有 B 對的地點 */
  onlyB: string[];
  /** 兩個模型其實一樣好時，光靠運氣差這麼多（或更多）的機率（McNemar 精確檢定，雙尾） */
  p: number;
}

/**
 * 逐題配對比較：只看「一個對、一個錯」的地點。
 * 為什麼：考的是同一份題，兩個都對或都錯的分不出高下，拿總分相減會把題目難易的誤差也算進來
 */
export function pairedCompare(a: ItemResult[], b: ItemResult[]): Paired {
  const mb = new Map(b.map(x => [x.key, x]));
  if (a.length !== b.length || a.some(x => !mb.has(x.key))) throw new Error("兩個模型考的不是同一組題，不能逐題比");
  const onlyA: string[] = [], onlyB: string[] = [];
  let both = 0, neither = 0;
  for (const x of a) {
    const y = mb.get(x.key)!;
    if (x.ok && y.ok) both++;
    else if (!x.ok && !y.ok) neither++;
    else (x.ok ? onlyA : onlyB).push(`${x.key} ${x.label}`);
  }
  return { both, neither, onlyA, onlyB, p: signTest(onlyA.length, onlyB.length) };
}

/** 丟 n 次公平硬幣，至少這麼偏的機率（雙尾） */
function signTest(x: number, y: number): number {
  const n = x + y;
  if (!n) return 1;
  let c = 1, sum = 0;
  for (let k = 0; k <= Math.min(x, y); k++) { sum += c; c = (c * (n - k)) / (k + 1); }
  return Math.min(1, (2 * sum) / 2 ** n);
}

/** 每次都對（pass^k）：同一題跑 k 次，全部都對才算。使用者每次按都會重讀，平均分看不出「時好時壞」 */
export function passAll(runs: ItemResult[][]): { ok: number; total: number; unstable: string[] } {
  if (!runs.length) return { ok: 0, total: 0, unstable: [] };
  const maps = runs.map(r => new Map(r.map(x => [x.key, x.ok])));
  if (runs.some(r => r.length !== runs[0].length) || runs[0].some(x => maps.some(m => !m.has(x.key)))) throw new Error("幾次考的不是同一組題");
  const all = runs[0].filter(x => maps.every(m => m.get(x.key)));
  return {
    ok: all.length, total: runs[0].length,
    unstable: runs[0].filter(x => maps.some(m => m.get(x.key)) && !maps.every(m => m.get(x.key))).map(x => `${x.key} ${x.label}`),
  };
}

const norm = (s: unknown) => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").toLowerCase();

/**
 * AI 寫的名稱跟標準答案的名稱對不對得上（不經過 Google）：完全一樣，或一個包含另一個。
 * 至少 2 個字，而且短的要有長的一半以上：不然「北海道」會對上所有北海道開頭的地點
 */
export function nameMatches(written: (string | null | undefined)[], accepted: (string | null | undefined)[]): boolean {
  const ys = accepted.map(norm).filter(y => y.length >= 2);
  return written.map(norm).filter(x => x.length >= 2).some(x => ys.some(y =>
    x === y || ((x.includes(y) || y.includes(x)) && Math.min(x.length, y.length) * 2 >= Math.max(x.length, y.length))));
}
