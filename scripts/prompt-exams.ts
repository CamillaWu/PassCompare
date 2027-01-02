/**
 * 提示詞的考試紀錄：改了提示詞就提醒重考，並列出跟上次的分數差（功能規格規則 1.20、8.23，決定 135）。
 *
 * 為什麼要有這份：提示詞改一個字，AI 讀出來的就可能不一樣。以前「改了要重考」只靠人記得，讀條款連改 11 版都沒考。
 * 這裡只提醒、不自動開考：考一次要花 AI 費用與 Google 搜尋次數，什麼時候考由 Camilla 決定。
 *
 * 改提示詞之後，二選一：
 *  - 重考：照 howTo 考完，在 runs 最後加一筆（沒過的也要加，下次才有得比）
 *  - 先上線：在 notYet 寫現在的版本和原因。只對那一版有效，再改一個字就要重寫，不會一張通行證用到底
 *
 * 倉庫是公開的：這裡只放分數。題目、答案、盲測題錯在哪都不能寫進來。
 * `npm run prompt-check` 印出現況；驗收題（CI 每次 push 都跑）負責擋下
 */
import { createHash } from "crypto";
import { promptVersion } from "../lib/paste/read";
import { buildPrompt } from "./extract/lib";
import { findPromptText } from "./extract/region";

export interface PartScore { name: string; ok: number; total: number }
export interface ExamRun {
  date: string;
  /** 回應裡的模型代號；模型不同就不比，分不出是模型還是提示詞造成的 */
  model: string;
  prompt: string;
  /** 這一版改了什麼，白話 */
  what: string;
  scores: PartScore[];
  /** 照當時的門檻過了沒；門檻後來改了也不回頭改這裡（決定 133） */
  passed: boolean;
}
export interface PromptExam {
  id: "paste" | "terms" | "find";
  name: string;
  /** 怎麼重考（給人看的一句話） */
  howTo: string;
  runs: ExamRun[];
  notYet?: { prompt: string; why: string };
}

const sha8 = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 8);

/** 現在程式裡的提示詞版本 */
export function promptsNow(): Record<PromptExam["id"], string> {
  // 用固定的假票組出全文：票名、檔名、閱讀重點每張票不同，不算改提示詞。兩級來源都放，MULTI_SOURCE 那段才會算進去
  const fake = { name: "票名", focus: "", files: [{ id: "A", name: "甲", file: "", tier: "terms" }, { id: "B", name: "乙", file: "", tier: "official_other" }] };
  return {
    paste: `${promptVersion(false)}/${promptVersion(true)}`, // 文字版／附檔版，任何一份變了都要重考
    terms: sha8(buildPrompt(fake as unknown as Parameters<typeof buildPrompt>[0])),
    find: sha8(findPromptText()),
  };
}

const paste = (date: string, prompt: string, what: string, text: [number, number], files: [number, number]): ExamRun =>
  ({ date, model: "claude-sonnet-5-5", prompt, what, scores: [{ name: "文字", ok: text[0], total: text[1] }, { name: "截圖／PDF", ok: files[0], total: files[1] }], passed: false });

export const PROMPT_EXAMS: PromptExam[] = [
  {
    id: "paste",
    name: "讀行程",
    howTo: "正式考卷 13 份（規則 1.16）：Mac 的 scripts/private/run-formal-exam.sh，會花 AI 費用和約 800 次 Google 搜尋，先報價",
    // 分數出處：vault《【黃金集】比價王：讀行程》#22 的次數表；版本出處：【模型卡】第 3 節
    runs: [
      paste("2026-12-30", "23ce904f/47378b24", "「A 或 B」先排第一個（規則 1.22）", [147, 158], [226, 249]),
      paste("2026-12-30", "abc5cdd7/d4e0ac2a", "車站、機場、港口不能漏（規則 1.4）", [169, 172], [230, 249]),
      paste("2026-12-30", "ae7db127/bef9de03", "同一行寫兩個地點，兩個都列（規則 1.24）", [170, 172], [231, 249]),
      paste("2026-12-30", "7897e6e4/70600f5f", "搜尋名稱用當地文字（規則 1.25）；沒過，先上線（決定 103）", [169, 172], [235, 249]),
    ],
  },
  {
    id: "terms",
    name: "讀條款",
    howTo: "6 張考題，由沒看過答案的 Claude 在對話中各讀 3 次（決定 122），不花 API；做法見 vault《【資料品管】比價王：讀條款》第 3 段",
    runs: [
      { date: "2026-12-31", model: "claude-sonnet-5-6", prompt: "bf093533", what: "P16：另付訂位費的車種記金額", scores: [{ name: "算錢的", ok: 36, total: 39 }, { name: "說明的", ok: 19, total: 20 }], passed: false },
      { date: "2026-12-31", model: "claude-sonnet-5-6", prompt: "4bf8b05c", what: "P17：輸出前核對三件事（規則 8.18～8.20）；沒過，先上線（決定 126）", scores: [{ name: "算錢的", ok: 38, total: 39 }, { name: "說明的", ok: 20, total: 20 }], passed: false },
    ],
    // P18（規則 8.24，決定 139）、P19（規則 8.25，決定 154）一起補考
    notYet: { prompt: "035aa793", why: "P18 加製作筆記一欄、規定說明欄寫給旅客看，P19 再要求行話、沒講定的事、兩種期限寫清楚；都沒動算錢的欄位。下次讀新地區之前一起補考，確認算錢的沒退步" },
  },
  {
    id: "find",
    name: "自動找票",
    howTo: "沖繩、奧地利各跑 3 次（規則 8.9）：npm run extract:region -- austria --operators --runs=3，要付費，先報價",
    runs: [
      // 三次平均
      { date: "2026-12-28", model: "gemini-3.8-flash", prompt: "9a8c706e", what: "先列營運商（8 類分開問）、再逐家查；只考了奧地利，沖繩還沒考", scores: [{ name: "奧地利全部系列（3 次平均）", ok: 50, total: 57 }, { name: "奧地利主要系列", ok: 12, total: 12 }], passed: true },
      // 達到及格線，但規則 8.9 要 3 次才算過，所以記 false。模型不同，不能跟上面那次比
      { date: "2027-01-01", model: "claude-sonnet-5-5", prompt: "9a8c706e", what: "同一套問法補考沖繩，只跑 1 次（額度只夠 1 次）：達到及格線，次數不夠，不算過", scores: [{ name: "沖繩全部系列（1 次）", ok: 19, total: 21 }, { name: "沖繩主要系列（1 次）", ok: 8, total: 8 }], passed: false },
    ],
  },
];

const pct = (s: PartScore) => (s.total ? (s.ok / s.total) * 100 : 0);
const show = (s: PartScore) => `${s.name} ${s.ok}／${s.total}（${pct(s).toFixed(1)}%）`;
export const showRun = (r: ExamRun) => `${r.date}，${r.model}，${r.scores.map(show).join("、")}，${r.passed ? "過" : "沒過"}`;

/** 一組分數跟上次比。題數不同代表題目換過，差距混了題目的難易，只能參考 */
export function scoreDiff(prev: PartScore[], now: PartScore[]): string[] {
  return now.map(n => {
    const p = prev.find(x => x.name === n.name);
    if (!p) return `${show(n)}，上次沒考這組`;
    const d = pct(n) - pct(p), wrong = (n.total - n.ok) - (p.total - p.ok);
    const move = n.ok === p.ok && n.total === p.total ? "一樣"
      : `${d >= 0 ? "進步" : "退步"} ${Math.abs(d).toFixed(1)} 個百分點，${wrong === 0 ? "錯的個數一樣" : `${wrong > 0 ? "多錯" : "少錯"} ${Math.abs(wrong)} 個`}`;
    return `${show(n)}，上次 ${p.ok}／${p.total}：${move}${p.total !== n.total ? "（題目換過，只能參考）" : ""}`;
  });
}

export interface PromptStatus {
  exam: PromptExam;
  /** examined＝這一版考過；waiting＝沒考過，但寫了只對這一版有效的原因；changed＝改了沒考也沒交代 */
  state: "examined" | "waiting" | "changed";
  now: string;
  /** examined 時是這一版的考試，其他是最近一次考試 */
  run?: ExamRun;
  lines: string[];
}

export function promptStatus(exam: PromptExam, now: string): PromptStatus {
  // 從後面找：同一版考過好幾次時看最近那次；改回以前考過的版本也算考過
  let at = -1;
  exam.runs.forEach((r, i) => { if (r.prompt === now) at = i; });
  if (at >= 0) {
    const run = exam.runs[at];
    const prev = exam.runs.slice(0, at).reverse().find(r => r.model === run.model);
    return { exam, state: "examined", now, run, lines: prev ? scoreDiff(prev.scores, run.scores) : [`${run.scores.map(show).join("、")}（這個模型第一次考，沒有上次可以比）`] };
  }
  const run = exam.runs[exam.runs.length - 1];
  const last = run ? `上次考的是 ${run.prompt}（${showRun(run)}）` : "還沒考過";
  if (exam.notYet?.prompt === now && exam.notYet.why.trim()) return { exam, state: "waiting", now, run, lines: [`先上線的原因：${exam.notYet.why}`, last, `重考：${exam.howTo}`] };
  return { exam, state: "changed", now, run, lines: [last, `重考：${exam.howTo}`, `要先上線：在 scripts/prompt-exams.ts「${exam.name}」寫 notYet: { prompt: "${now}", why: "原因、什麼時候補考" }`] };
}

export const allStatus = (): PromptStatus[] => { const now = promptsNow(); return PROMPT_EXAMS.map(e => promptStatus(e, now[e.id])); };
