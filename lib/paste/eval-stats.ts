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

/**
 * 抽 total 個，最多錯幾個還能說「有 95% 把握，錯誤率不超過 maxError」（決定 133）。連全對都證明不了時回 -1。
 * 算法是二項分布：真正的錯誤率剛好等於 maxError 時，錯這麼少的機率不超過 5%，才能排除「其實只是運氣好」。
 * 為什麼不直接看比例：抽 20 個錯 2 個剛好九成，但真正的錯誤率可能到三成
 */
export function maxMistakes(total: number, maxError: number): number {
  const n = Math.floor(total);
  let term = (1 - maxError) ** n, sum = 0, c = -1;
  for (let k = 0; k <= n; k++) {
    sum += term;
    if (sum > 0.05) break;
    c = k;
    term = (term * (n - k) * maxError) / ((k + 1) * (1 - maxError));
  }
  return c;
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

/** 讀對的地點：標準答案是第幾天、AI 放在第幾天、AI 列在整份的第幾個 */
export interface Placed { goldDay: number; aiDay: number; aiIndex: number }

export interface DayScore {
  /** AI 的第幾天＝標準答案的第幾天＋shift。頭一天多切或少切時是 1 或 -1 */
  shift: number;
  ok: number;
  total: number;
  /** 中間切錯天、或整天搬錯（決定 91：一份都不行）；空陣列＝沒有 */
  broken: string[];
}

/**
 * 放對天（決定 90、91，2026-12-29 Camilla）：用相對天數，頭一天切錯、後面整排往後移不算放錯；
 * 總天數只准頭、尾各差一天。
 * 「整天搬錯」＝那天讀對的地點有 2 個以上，而且過半放到別天。只有 1 個地點放錯的，算單一地點放錯（門檻 95%），不算整天
 */
export function scoreDays(placed: Placed[], goldDays: number, aiDays: number): DayScore {
  const right = (s: number) => placed.filter(p => p.aiDay === p.goldDay + s).length;
  // 一樣多時選 0：沒有證據說頭一天切錯，就不要移
  const shift = [0, -1, 1].reduce((best, s) => (right(s) > right(best) ? s : best), 0);
  const broken: string[] = [];
  const tail = aiDays - goldDays - shift;
  if (Math.abs(tail) > 1) broken.push(`標準答案 ${goldDays} 天，AI 切成 ${aiDays} 天`);
  for (const d of [...new Set(placed.map(p => p.goldDay))].sort((a, b) => a - b)) {
    const day = placed.filter(p => p.goldDay === d), wrong = day.filter(p => p.aiDay !== d + shift).length;
    if (wrong >= 2 && wrong * 2 > day.length) broken.push(`第 ${d} 天 ${day.length} 個地點有 ${wrong} 個放到別天`);
  }
  return { shift, ok: right(shift), total: placed.length, broken };
}

/**
 * 同一天的先後順序（決定 89：另外算一欄，先不設門檻）：標準答案裡相鄰的兩個地點，AI 列的先後對不對。
 * placed 要照標準答案的順序傳進來。只看放對天的地點，放錯天已經在上面扣過，不重複算
 */
export function scoreOrder(placed: Placed[], shift: number): { ok: number; total: number } {
  const good = placed.filter(p => p.aiDay === p.goldDay + shift);
  let ok = 0, total = 0;
  for (let i = 1; i < good.length; i++) {
    if (good[i].goldDay !== good[i - 1].goldDay) continue;
    total++;
    if (good[i].aiIndex > good[i - 1].aiIndex) ok++;
  }
  return { ok, total };
}

/**
 * 貼的不是行程（例如旅遊新聞）考得過不過（決定 98、規則 1.10）：讀出 0 個，或讀出的全部會放「還沒排」。
 * 為什麼不要求 0 個：旅客本來就可能只貼想去的地方，還沒排的不算進比價；逼 AI 擋新聞，會連真的想去清單也擋掉。
 * 判法要跟網站（lib/paste/place.ts）一致：整份沒分天（undated），或那一項是備案（optional），才會放還沒排
 */
export function nothingScheduled(ai: { undated?: boolean; days: { items: { optional?: boolean }[] }[] }): boolean {
  return !!ai.undated || ai.days.every(d => d.items.every(it => !!it.optional));
}
