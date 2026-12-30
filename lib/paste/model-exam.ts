/**
 * 讀行程「考過試的模型清單」（功能規格規則 1.16、1.17，2026-12-21 Camilla 選乙）。
 *
 * 為什麼要有這份：換模型（換供應商、新版本、改思考設定）之後，同一份提示詞讀出來的結果會不一樣（模型飄移），
 * 網站畫面看不出來。所以換之前新舊兩個模型考同一份黃金集，考過才放進這裡；/admin 看到實際用的模型不在這裡就標紅。
 *
 * 及格線（決定 89～92，2026-12-29 Camilla 看到分數前定的；考的是盲測集 13 份）：
 *  1. 地點讀對（文字、截圖／PDF 都一樣）：整組錯的個數，要少到有 95% 把握讀對九成；單份低於 90% 要她看過，低於 80% 沒過。
 *     （決定 133，2026-12-31，只用在 GROUP_FROM 起的考試。之前是每份 ≥ 90%：一份只有 20 個左右，會冤枉好的模型）
 *  2. 總天數只有頭尾可以多一天或少一天；中間切錯、整天搬錯就沒過（她最怕一個錯連帶整天都錯）
 *  3. 讀對的地點，放對天 ≥ 95%（相對天數）。不要求 100%：單一地點放錯，使用者拖一下就能改
 *  4. 跟現在的模型比：少 2 點以內可以換；2～5 點她看過讀錯的地點再決定；超過 5 點不換
 *  5. 差距落在 1～3 點：兩個模型都要重讀、重算一次，兩次合起來再判（決定 78，2026-12-23）。
 *     地點少的時候差 1 個就差一兩點，只考一次分不出是模型差還是 Google 搜尋在飄
 *
 * 分數來源：vault《【評測】比價王：貼上行程讀行程》《【評測】比價王：截圖與 PDF 匯入（F12）》的紀錄段，
 * 同一份也抄在【模型卡】第 3 節。這裡只放數字，題目與答案是私人的，不進倉庫。
 * 這個檔案只引用純算式（eval-stats）：/admin（瀏覽器）與驗收腳本都要能直接載入
 */

import { maxMistakes } from "./eval-stats";

export interface Score { ok: number; total: number }
export interface ExamSet extends Score {
  /** 最差那一份的讀對率（低於九成要 Camilla 看過，低於八成沒過） */
  worstDoc?: number;
  /** 讀對的地點裡，放對天的（相對天數，整組合起來算） */
  rightDay?: Score;
  /** 中間切錯天、或整天搬錯的份數，一份都不行。頭尾多一天、少一天不算 */
  brokenDays?: number;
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
   * 考完之後提示詞又改過：寫清楚改了什麼、什麼時候用新提示詞補考。
   * 只寫這欄不夠：現在的提示詞還要在考試紀錄（scripts/prompt-exams.ts）裡考過，或寫了只對這一版有效的原因。
   * 2026-12-31 前只看有沒有寫，寫過一次之後怎麼改都不會再提醒（規則 1.20，決定 135）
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
  /** 有單份低於九成（但八成以上）時，Camilla 看過錯在哪、決定可以的理由（決定 133）。沒寫就不算過 */
  lowDocReviewed?: string;
  /** 比現在的模型少 2～5 點時，Camilla 看過讀錯的地點後決定可以換的理由（決定 92）。沒寫就不算過 */
  reviewed?: string;
}

export const PASS_RATE = 0.9;
/** 單份低於這個就直接沒過，看過也不行（決定 133） */
export const DOC_FLOOR = 0.8;
/** 這天起的考試，地點讀對看整組、單份只當底線（決定 133）。門檻是看過 12-30 的分數後才改的，所以不回頭重判那幾次 */
export const GROUP_FROM = "2026-12-31";
/** 讀對的地點，放對天的及格線（決定 91） */
export const DAY_RATE = 0.95;
/** 少這麼多以內可以直接換（決定 92） */
export const MAX_DROP = 0.02;
/** 少超過這麼多就不換；中間這段由 Camilla 看過再決定（決定 92） */
export const REVIEW_DROP = 0.05;
/** 這天起的考試用正式考卷（盲測集），每份九成、天數都要有分數。之前的紀錄沒量這些，不回頭改 */
export const FORMAL_FROM = "2026-12-30";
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
    promptDrift: "2026-12-16 決定 74 改了規則 5（只合併連續重複的地點，6f2b92f），12-27 補考過文字題；2026-12-28 決定 81 又改了規則 3（「A 或 B」先排第一個）。Camilla 決定先上不重考：等黃金集確認完，用當時的提示詞一次重考。2026-12-30 正式考試沒過，決定 94、95 加規則 11（車站、機場、港口不要漏；只是轉車的站另外標）：第二次考還是沒過，同日規則 4 寫清楚同一行兩個地點都要列（規則 1.24），第三次考文字過、截圖和 PDF 還是沒過；同日規則 3 寫清楚搜尋名稱用當地文字（規則 1.25），第四次考文字過（169／172）、截圖和 PDF 235／249，1 份 15／17 差 1 個，沒過。Camilla 決定先上線（決定 103，2026-12-30）：上線中的舊版第一次考有 5 份沒過，新版比較好；門檻不改，換回 Gemini 前（2027-01-09）用這版提示詞補考",
    // 文字題目 7 是 25／28（89%），差一個沒到每份九成；12-02 Gemini 時期同一題 89% 也是 Camilla 接受過的
    grandfathered: "2026-12-16 Camilla 選甲換上（規則 1.16 之前）：F12 過九成；Gemini 當時沒有截圖／PDF 分數，沒得比",
  },
];

const rate = (s: Score) => (s.total ? s.ok / s.total : 0);

/** 照規則 1.16 判這次考試過不過；回傳沒過的原因（空陣列＝過） */
export function examProblems(e: ModelExam): string[] {
  const out: string[] = [];
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
  const formal = e.date >= FORMAL_FROM;
  for (const [name, s] of [["文字", e.text], ["截圖／PDF", e.files]] as const) {
    // 舊考卷的截圖／PDF 只看合計，沒記最差那份
    const worst = Math.min(s.worstDoc ?? 1, rate(s));
    if (e.date < GROUP_FROM) {
      if (worst < PASS_RATE) out.push(`${name}有一份只有 ${pct(worst)}，沒到每份九成`);
    } else {
      // 考兩次是同一批題重考，不是多了一倍的新題，所以用「每次的上限 × 次數」，不拿加倍的題數去算（那樣會放太寬）
      const n = e.rounds ?? 1, allowed = maxMistakes(s.total / n, 1 - PASS_RATE) * n, wrong = s.total - s.ok;
      if (wrong > allowed) out.push(`${name}錯 ${wrong} 個，最多只能錯 ${Math.max(0, allowed)} 個，證明不了整組有九成`);
      if (worst < DOC_FLOOR) out.push(`${name}有一份只有 ${pct(worst)}，低於八成`);
      else if (worst < PASS_RATE && !e.lowDocReviewed?.trim()) out.push(`${name}有一份只有 ${pct(worst)}，沒到九成，要 Camilla 看過錯在哪再決定`);
    }
    if (!formal) continue;
    if (s.worstDoc === undefined || !s.rightDay || s.brokenDays === undefined) { out.push(`${name}沒記最差那一份、放對天、切錯天的份數，不能判`); continue; }
    if (s.brokenDays > 0) out.push(`${name}有 ${s.brokenDays} 份中間切錯天或整天搬錯`);
    if (rate(s.rightDay) < DAY_RATE) out.push(`${name}放對天 ${pct(rate(s.rightDay))}，沒到 95%`);
  }
  if (e.baseline) {
    for (const [name, now, old] of [["文字", e.text, e.baseline.text], ["截圖／PDF", e.files, e.baseline.files]] as const) {
      const drop = rate(old) - rate(now);
      // 浮點誤差：剛好 2 點要算過
      if ((e.rounds ?? 1) < 2 && drop >= RERUN_BAND[0] - 1e-9 && drop <= RERUN_BAND[1] + 1e-9)
        out.push(`${name}比 ${e.baseline.model} 少 ${(drop * 100).toFixed(1)} 點，落在 1～3 點，一次說不準：兩個模型都要重跑一次，合起來再判`);
      else if (drop > REVIEW_DROP + 1e-9) out.push(`${name}比 ${e.baseline.model} 少 ${(drop * 100).toFixed(1)} 點，超過 5 點，不換`);
      else if (drop > MAX_DROP + 1e-9 && !e.reviewed?.trim()) out.push(`${name}比 ${e.baseline.model} 少 ${(drop * 100).toFixed(1)} 點，在 2～5 點，要 Camilla 看過讀錯的地點再決定`);
    }
  } else if (!e.grandfathered) out.push("沒有跟當時在用的模型比");
  return out;
}

/**
 * 規則 1.20：考過試的模型，考試時的提示詞跟現在網站用的是不是同一份。
 * 回傳對不上的模型（空陣列＝都對得上或有交代）。不一樣時要兩件都有才算交代：寫了 promptDrift，而且現在這版在 known 裡。
 * known＝提示詞考試紀錄裡考過、或寫了先上線原因的版本（「文字版/附檔版」），由呼叫的人傳進來，沒傳就當作都沒有。
 * 現在的指紋由呼叫的人傳進來：這個檔案 /admin 也會載入，不能引用 node:crypto
 */
export function promptMismatch(now: { text: string; files: string }, exams = MODEL_EXAMS, known: string[] = []): string[] {
  const covered = known.includes(`${now.text}/${now.files}`);
  return exams.filter(e => !(e.promptDrift && covered) && (!e.prompt || e.prompt.text !== now.text || e.prompt.files !== now.files)).map(e => e.model);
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
