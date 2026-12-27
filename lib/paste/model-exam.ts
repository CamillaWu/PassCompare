/**
 * 讀行程「考過試的模型清單」（功能規格規則 1.16、1.17，2026-12-21 Camilla 選乙）。
 *
 * 為什麼要有這份：換模型（換供應商、新版本、改思考設定）之後，同一份提示詞讀出來的結果會不一樣（模型飄移），
 * 網站畫面看不出來。所以換之前新舊兩個模型考同一份黃金集，考過才放進這裡；/admin 看到實際用的模型不在這裡就標紅。
 *
 * 及格線（Camilla 選乙，甲＝只看過門檻、丙＝任何一題都不能變差）：
 *  1. 過原本的門檻：文字每份地點讀對 ≥ 90%；截圖／PDF 地點讀對 ≥ 90%
 *  2. 跟現在的模型比，每一組的讀對率掉不超過 2 個百分點（同一個模型重跑的自然誤差約 1～2 個地點）
 *  3. 差距落在 1～3 點：兩個模型都要重讀、重算一次，兩次合起來再判（決定 78，2026-12-23）。
 *     截圖公開題只有 56 個地點，差 1 個就是 1.8 點，只考一次分不出是模型差還是 Google 搜尋在飄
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
  /**
   * 考試時的提示詞版本（規則 1.20）：文字版、附檔版的 8 碼指紋（lib/paste/read.ts promptVersion）。
   * 為什麼要記：規則 1.16 要求新舊模型考「同一份提示詞」，提示詞改過之後舊分數就不算數了
   */
  prompt?: { text: string; files: string };
  /**
   * 考完之後提示詞又改過、還沒重考：寫清楚改了什麼、什麼時候補考。
   * 驗收題會比對現在的提示詞跟這裡記的，不一樣又沒寫這欄就不過（改提示詞不能默默上線）
   */
  promptDrift?: string;
  text: ExamSet;
  files: ExamSet;
  /** 同一版程式上，當時正在用的模型的分數（不劣性比較的基準） */
  baseline?: { model: string; text: Score; files: Score };
  /** 兩個模型各考了幾次（沒寫＝1 次）。考兩次以上時，text／files／baseline 填幾次合起來的數字 */
  rounds?: number;
  /**
   * 規則 1.16 之前就上線的模型：沒有照新舊對照考過，寫清楚為什麼還能用。
   * 只准 2026-12-21 之前的（驗收題會擋），新換的模型一律要照規則考
   */
  grandfathered?: string;
}

export const PASS_RATE = 0.9;
/** 不劣性門檻：讀對率最多掉 2 個百分點 */
export const MAX_DROP = 0.02;
/** 差距落在這個範圍（含兩端）算「太接近、一次說不準」，要重跑（規則 1.16） */
export const RERUN_BAND: readonly [number, number] = [0.01, 0.03];

export const MODEL_EXAMS: ModelExam[] = [
  {
    model: "claude-sonnet-5-5",
    label: "Claude Sonnet 5.5（effort medium）",
    date: "2026-12-16",
    code: "abd2133（找地點改城市方框）",
    text: { ok: 164, total: 174, worstDoc: 25 / 28 },
    files: { ok: 66, total: 73 },
    // abd2133 的提示詞全文算出的指紋（2026-12-22 用 git show 補算）
    prompt: { text: "32adad34", files: "77855306" },
    promptDrift: "2026-12-16 決定 74 改了規則 5（只合併連續重複的地點，6f2b92f），12-27 補考過文字題；2026-12-28 決定 81 又改了規則 3（「A 或 B」先排第一個）。Camilla 決定先上不重考：等黃金集確認完，用當時的提示詞一次重考",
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
      if ((e.rounds ?? 1) < 2 && drop >= RERUN_BAND[0] - 1e-9 && drop <= RERUN_BAND[1] + 1e-9)
        out.push(`${name}比 ${e.baseline.model} 少 ${(drop * 100).toFixed(1)} 點，落在 1～3 點，一次說不準：兩個模型都要重跑一次，合起來再判`);
      else if (drop > MAX_DROP + 1e-9) out.push(`${name}比 ${e.baseline.model} 少 ${(drop * 100).toFixed(1)} 點，超過 2 點`);
    }
  } else if (!e.grandfathered) out.push("沒有跟當時在用的模型比");
  return out;
}

/**
 * 規則 1.20：考過試的模型，考試時的提示詞跟現在網站用的是不是同一份。
 * 回傳不一樣、又沒寫 promptDrift 的模型（空陣列＝都對得上或有交代）。
 * 現在的指紋由呼叫的人傳進來：這個檔案 /admin 也會載入，不能引用 node:crypto
 */
export function promptMismatch(now: { text: string; files: string }, exams = MODEL_EXAMS): string[] {
  return exams.filter(e => !e.promptDrift && (!e.prompt || e.prompt.text !== now.text || e.prompt.files !== now.files)).map(e => e.model);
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
