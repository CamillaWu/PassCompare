import { CHAR_BUCKETS, PASTE_FEW, SOURCE_LABEL, pasteMetrics, type PasteRunRow } from "./paste-monitor-labels";
import { daysAgo, unapprovedModels } from "./paste/model-exam";

/**
 * 讀行程的飄移偵測（功能規格規則 1.17～1.19，2026-12-21；畫面 Camilla 選乙＋丙，以桌機為主）。
 *
 * 規則 1.15 的門檻是固定的，看不出「本來 98%、這週掉到 86%」這種還沒破線、但明顯變差的情況。
 * 業界做法是拿網站自己的過去當標準：這週（最近 7 天）對前 4 週（8～35 天前合起來）。
 *  - 品質（1.18）：規則 1.15 的指標往壞的方向變超過 10 個百分點 → 警報，算進「要處理」
 *  - 輸入（1.19）：來源、地區、字數級距的占比變超過 20 個百分點 → 只提醒，不算「要處理」
 *    （輸入變了本身不是壞事，但常是「讀得變差」的原因，也是黃金集該補什麼題的訊號）
 *  - 模型（1.17）：最近 7 天用到不在考過試清單的模型 → 警報，1 次也列
 * 分母少於 PASTE_FEW（20）不發警報：人少時一次失敗就會掉好幾點，全是假警報。
 * 10 點、20 點是 2026-12-21 先訂的，看到真資料再調。
 * 不引用 node 的東西：/admin 在瀏覽器算
 */

export const QUALITY_DROP = 0.1;
export const INPUT_SHIFT = 0.2;
/** 小長條畫幾週 */
export const WEEKS = 8;

/** 第幾週：0＝最近 7 天，1＝8～14 天前…；未來的時間（時鐘差）算 0 */
const weekOf = (at: string, now: Date) => Math.max(0, Math.floor(daysAgo(at, now) / 7));

export interface WeekCell { value: number | null; few: boolean }
export interface QualityTrend {
  label: string;
  better?: "high" | "low";
  /** WEEKS 格，舊的在前、這週在最後 */
  weeks: WeekCell[];
  prior: WeekCell;
  now: WeekCell;
  /** 往壞的方向變了幾個百分點（負的＝變好） */
  worse: number | null;
  alert: boolean;
}

/** 規則 1.18：每個有好壞方向的指標，8 週小長條＋這週對前 4 週 */
export function qualityTrends(rows: PasteRunRow[], now = new Date()): QualityTrend[] {
  const real = rows.filter(r => !r.admin);
  const inWeek = (w: number) => real.filter(r => weekOf(r.at, now) === w);
  const prior = real.filter(r => { const w = weekOf(r.at, now); return w >= 1 && w <= 4; });
  const cell = (rs: PasteRunRow[]) => pasteMetrics(rs).map(m => ({ value: m.value, few: m.few }));
  const weeks = Array.from({ length: WEEKS }, (_, i) => cell(inWeek(WEEKS - 1 - i)));
  const p = cell(prior);
  return pasteMetrics(real).flatMap((m, i): QualityTrend[] => {
    if (!m.better) return []; // 花費沒有好壞方向，不比
    const n = weeks[WEEKS - 1][i];
    const worse = n.value === null || p[i].value === null ? null : (m.better === "high" ? p[i].value! - n.value : n.value - p[i].value!);
    return [{ label: m.label, better: m.better, weeks: weeks.map(w => w[i]), prior: p[i], now: n, worse,
      // 浮點誤差：剛好 10 點不算超過
      alert: worse !== null && worse > QUALITY_DROP + 1e-9 && !n.few && !p[i].few }];
  });
}

export interface ShareShift { kind: string; label: string; prior: number; now: number; shift: number }
export interface InputDrift {
  kind: string;
  /** 這週、前 4 週各有幾筆（記了這種分類的才算） */
  nNow: number;
  nPrior: number;
  few: boolean;
  /** 每一類的占比，照前 4 週＋這週合計多的排前面 */
  shares: ShareShift[];
  alerts: ShareShift[];
}

/** 規則 1.19：來源、地區、字數級距三種分類，這週對前 4 週的占比 */
export function inputDrifts(rows: PasteRunRow[], now = new Date(), regionName: (key: string) => string = k => k): InputDrift[] {
  const real = rows.filter(r => !r.admin);
  const thisWeek = real.filter(r => weekOf(r.at, now) === 0);
  const prior = real.filter(r => { const w = weekOf(r.at, now); return w >= 1 && w <= 4; });
  const kinds: [string, (r: PasteRunRow) => string | undefined, (k: string) => string][] = [
    ["來源", r => r.source, k => SOURCE_LABEL[k as keyof typeof SOURCE_LABEL] ?? k],
    // 地區 2026-12-21 起才記：之前的紀錄沒有，不放進占比（不然「不明」會一直變少，看起來像飄移）
    ["地區", r => r.region, k => (k === "other" ? "冷門地區" : regionName(k))],
    ["行程大小", r => (r.chars === "0" ? undefined : r.chars), k => `${k} 字`],
  ];
  return kinds.map(([kind, get, name]) => {
    const count = (rs: PasteRunRow[]) => {
      const m = new Map<string, number>();
      for (const r of rs) { const k = get(r); if (k) m.set(k, (m.get(k) ?? 0) + 1); }
      return m;
    };
    const a = count(prior), b = count(thisWeek);
    const nPrior = [...a.values()].reduce((x, y) => x + y, 0), nNow = [...b.values()].reduce((x, y) => x + y, 0);
    const keys = [...new Set([...a.keys(), ...b.keys()])];
    if (kind === "行程大小") keys.sort((x, y) => CHAR_BUCKETS.indexOf(x as never) - CHAR_BUCKETS.indexOf(y as never));
    else keys.sort((x, y) => (a.get(y) ?? 0) + (b.get(y) ?? 0) - (a.get(x) ?? 0) - (b.get(x) ?? 0));
    const shares = keys.map(k => {
      const p = nPrior ? (a.get(k) ?? 0) / nPrior : 0, n = nNow ? (b.get(k) ?? 0) / nNow : 0;
      return { kind, label: name(k), prior: p, now: n, shift: n - p };
    });
    const few = nNow < PASTE_FEW || nPrior < PASTE_FEW;
    return { kind, nNow, nPrior, few, shares, alerts: few ? [] : shares.filter(s => Math.abs(s.shift) > INPUT_SHIFT + 1e-9) };
  });
}

export interface DriftAlert {
  kind: "model" | "quality" | "input";
  text: string;
  /** 算進「要處理」：模型和品質算，輸入只提醒 */
  todo: boolean;
}

const pct = (v: number) => `${Math.round(v * 100)}%`;
const pts = (v: number) => `${Math.round(Math.abs(v) * 100)} 點`;

/** 規則 1.17～1.19：分頁最上面的警報，照「模型 → 品質 → 輸入」排；沒事回空陣列 */
export function driftAlerts(rows: PasteRunRow[], now = new Date(), regionName?: (key: string) => string): DriftAlert[] {
  const out: DriftAlert[] = [];
  for (const u of unapprovedModels(rows, now)) out.push({ kind: "model", todo: true, text: `模型「${u.model}」不在考過試的清單（最近 7 天 ${u.n} 次）。換模型前要照規則 1.16 考試` });
  for (const q of qualityTrends(rows, now)) {
    if (q.alert) out.push({ kind: "quality", todo: true, text: `${q.label}：前 4 週 ${pct(q.prior.value!)} → 這週 ${pct(q.now.value!)}（變差 ${pts(q.worse!)}，門檻 ${pts(QUALITY_DROP)}）` });
  }
  for (const d of inputDrifts(rows, now, regionName)) {
    // 每種分類只列變最多的一類：占比加起來是 100%，「文字少 30 點」和「截圖多 30 點」是同一件事，列兩次像兩件
    const top = [...d.alerts].sort((a, b) => Math.round((Math.abs(b.shift) - Math.abs(a.shift)) * 1000) || b.shift - a.shift).slice(0, 1); // 一樣多時列變多的那類（新出現的東西比較值得看）
    for (const s of top) out.push({ kind: "input", todo: false, text: `${d.kind}變了：${s.label} ${pct(s.prior)} → ${pct(s.now)}（${s.shift > 0 ? "多" : "少"} ${pts(s.shift)}）` });
  }
  return out;
}
