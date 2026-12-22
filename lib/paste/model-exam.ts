/**
 * 讀行程「考過試的模型清單」（功能規格規則 1.16、1.17，2026-12-21 Camilla 選乙）。
 *
 * 為什麼要有這份：換模型（換供應商、新版本、改思考設定）之後，同一份提示詞讀出來的結果會不一樣（模型飄移），
 * 網站畫面看不出來。所以換之前新舊兩個模型考同一份黃金集，考過才放進這裡；/admin 看到實際用的模型不在這裡就標紅。
 *
 * 及格線（Camilla 選乙，甲＝只看過門檻、丙＝任何一題都不能變差）：
 *  1. 過原本的門檻：文字每份地點讀對 ≥ 90%；截圖／PDF 地點讀對 ≥ 90%
 *  2. 跟現在的模型比，每一組的讀對率掉不超過 2 個百分點（同一個模型重跑的自然誤差約 1～2 個地點）
 *
 * 分數來源：vault《【評測】比價王：貼上行程讀行程》《【評測】比價王：截圖與 PDF 匯入（F12）》的紀錄段，
 * 同一份也抄在【模型卡】第 3 節。這裡只放數字，題目與答案是私人的，不進倉庫。
 * 這個檔案不引用其他東西：/admin（瀏覽器）與驗收腳本都要能直接載入
 */

export interface Score { ok: number; total: number }
export interface ExamSet extends Score {
  /** 最差那一份的讀對率（文字要每份都過九成；截圖／PDF 門檻看合計，這欄可不填） */
  worstDoc?: number;
}

export interface ModelExam {
  /** 回應裡實際的模型名稱（Claude 的 msg.model、Gemini 的 modelVersion），要一字不差 */
  model: string;
  /** 白話名稱，/admin 用 */
  label: string;
  date: string;
  /** 考的是哪一版程式（提示詞與找地點都會影響分數） */
  code: string;
  text: ExamSet;
  files: ExamSet;
  /** 同一版程式上，當時正在用的模型的分數（不劣性比較的基準） */
  baseline?: { model: string; text: Score; files: Score };
  /**
   * 規則 1.16 之前就上線的模型：沒有照新舊對照考過，寫清楚為什麼還能用。
   * 只准 2026-12-21 之前的（驗收題會擋），新換的模型一律要照規則考
   */
  grandfathered?: string;
}

export const PASS_RATE = 0.9;
/** 不劣性門檻：讀對率最多掉 2 個百分點 */
export const MAX_DROP = 0.02;

export const MODEL_EXAMS: ModelExam[] = [
  {
    model: "claude-sonnet-5-5",
    label: "Claude Sonnet 5.5（effort medium）",
    date: "2026-12-16",
    code: "abd2133（找地點改城市方框）",
    text: { ok: 164, total: 174, worstDoc: 25 / 28 },
    files: { ok: 66, total: 73 },
    // 文字題目 7 是 25／28（89%），差一個沒到每份九成；12-02 Gemini 時期同一題 89% 也是 Camilla 接受過的
    grandfathered: "2026-12-16 Camilla 選甲換上（規則 1.16 之前）：F12 過九成；Gemini 當時沒有截圖／PDF 分數，沒得比",
  },
];

const rate = (s: Score) => (s.total ? s.ok / s.total : 0);

/** 照規則 1.16 判這次考試過不過；回傳沒過的原因（空陣列＝過） */
export function examProblems(e: ModelExam): string[] {
  const out: string[] = [];
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
  if ((e.text.worstDoc ?? rate(e.text)) < PASS_RATE) out.push(`文字有一份只有 ${pct(e.text.worstDoc ?? rate(e.text))}，沒到每份九成`);
  if (rate(e.files) < PASS_RATE) out.push(`截圖／PDF ${pct(rate(e.files))}，沒到九成`);
  if (e.baseline) {
    for (const [name, now, old] of [["文字", e.text, e.baseline.text], ["截圖／PDF", e.files, e.baseline.files]] as const) {
      const drop = rate(old) - rate(now);
      // 浮點誤差：剛好 2 點要算過
      if (drop > MAX_DROP + 1e-9) out.push(`${name}比 ${e.baseline.model} 少 ${(drop * 100).toFixed(1)} 點，超過 2 點`);
    }
  } else if (!e.grandfathered) out.push("沒有跟當時在用的模型比");
  return out;
}

/** 這個模型能不能放心用：考過，或規則之前就上線、寫了理由 */
export function isApprovedModel(model: string | undefined): boolean {
  if (!model) return true; // 舊紀錄沒記模型：不知道，不發警報（不能因為沒資料就一直紅）
  return MODEL_EXAMS.some(e => e.model === model && (examProblems(e).length === 0 || !!e.grandfathered));
}

/** 台灣時間到小時的紀錄時間（例 2026-12-11T21）距離 now 幾天 */
export const daysAgo = (at: string, now: Date) => (now.getTime() - Date.parse(`${at}:00:00+08:00`)) / 86400000;

/**
 * 規則 1.17：最近 7 天實際用到、卻不在考過試清單的模型，各用了幾次（1 次也列，不看次數多少）。
 * 管理者自己測的不算，跟 /admin 其他指標一樣
 */
export function unapprovedModels(runs: { at: string; model?: string; admin: boolean }[], now = new Date()): { model: string; n: number }[] {
  const n = new Map<string, number>();
  for (const r of runs) {
    if (r.admin || !r.model || isApprovedModel(r.model)) continue;
    const d = daysAgo(r.at, now);
    if (d >= 0 && d < 7) n.set(r.model, (n.get(r.model) ?? 0) + 1);
  }
  return [...n].map(([model, k]) => ({ model, n: k })).sort((a, b) => b.n - a.n);
}
