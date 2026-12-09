/**
 * 讀條款：Gemini 與 Claude 並排比較（2026-12-09 加，看板卡「讀條款可切換 Claude」）
 *
 * 為什麼要有：義大利、首爾、福岡、瑞士、奧地利 F4、F12 都在等「改用 Claude 讀剩下的條款」。
 * 換模型前要先知道 Claude 讀得比 Gemini 好、一樣、還是差，差在哪幾欄；不能只看一張讀起來順眼就換。
 * 做法：同一張票、同一份 prompt（lib.ts 的 buildPrompt，一字不改），各模型各讀 N 次，
 * 用現有的標準合約（grade.ts，函館、首爾，Camilla 2026-11-25 確認）批改，產生一張並排表。
 *
 * 比哪些模型：Camilla 2026-12-09 選甲＝Claude Sonnet 5.5、Haiku 5.5 對 Gemini（不比 Opus）。
 *
 * 執行（在她 Mac 的倉庫根目錄）：
 *   npm run extract:compare -- --dry                         只印計畫與粗估金額，不呼叫 AI
 *   npm run extract:compare -- --gemini-dir=.extract-runs/<舊批次>   Gemini 用舊結果，只跑 Claude（建議：不花 Gemini 額度）
 *   npm run extract:compare -- hakodate seoul --runs=2 --max-usd=3
 *   npm run extract:compare -- --skip-gemini                 完全不比 Gemini
 * 跑完記帳：node scripts/log-cost.mjs "Claude 讀條款評測：Sonnet、Haiku 各讀函館、首爾 N 次"
 *
 * 輸出：.extract-runs/compare-<時間>/比較.md（每個模型一個子資料夾，裡面是 run.ts 的原始輸出）
 */
import { execFileSync } from "child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { basename, join, resolve } from "path";
import { claudeCostUsd, claudePrice, type ClaudeUsage } from "./claude";
import { gradeDir, GRADABLE, scored, type GradeResult } from "./grade";
import { HAS_FREE_GEMINI_KEY, MAX_USD, ROOT, usageSummary } from "./lib";
import type { RunRecord } from "./run";

interface Contender { label: string; provider: "gemini" | "claude"; model?: string }

/** Camilla 12-09 選甲 */
const CLAUDE_MODELS = ["claude-sonnet-5-5", "claude-haiku-5-5"];
/** 只比有單一來源標準合約的兩張；_multi 是「補不確定」實驗，條件不同，要比再明確列出 */
const DEFAULT_TICKETS = ["hakodate", "seoul"];
/**
 * --dry 粗估用的每次讀取 tokens（Gemini 讀函館約 2 萬輸入；Claude 讀 PDF 會把每頁同時當圖片與文字送，輸入通常更多，
 * 思考也算輸出）。只是讓她決定要不要跑的數量級，實際以跑完的紀錄為準
 */
const GUESS = { input: 30000, output: 10000 };

const argv = process.argv.slice(2);
const flag = (k: string) => argv.find(a => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const runs = Number(flag("runs") ?? 1);
const dry = argv.includes("--dry");
const tickets = argv.filter(a => !a.startsWith("--"));
const chosen = tickets.length ? tickets : DEFAULT_TICKETS;
const geminiDir = flag("gemini-dir");
const skipGemini = argv.includes("--skip-gemini");

for (const t of chosen) {
  if (!GRADABLE.includes(t)) { console.error(`${t} 沒有標準合約，不能自動批改。可比：${GRADABLE.join("、")}`); process.exit(1); }
}

const contenders: Contender[] = [
  ...(skipGemini ? [] : [{ label: "gemini", provider: "gemini" as const }]),
  ...CLAUDE_MODELS.map(m => ({ label: m, provider: "claude" as const, model: m })),
];

function plan() {
  const reads = chosen.length * runs;
  console.log(`比較計畫：${chosen.join("、")}，每張各讀 ${runs} 次`);
  let total = 0;
  for (const c of contenders) {
    if (c.provider === "gemini") {
      console.log(`- Gemini：${geminiDir ? `用舊結果 ${geminiDir}（不呼叫 AI）` : "只用免費 key 重跑（不會改用付費）"}`);
      continue;
    }
    const u: ClaudeUsage = { provider: "claude", input_tokens: GUESS.input, output_tokens: GUESS.output, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, web_search_requests: 0 };
    const usd = claudeCostUsd(c.model!, u) * reads;
    total += usd;
    console.log(`- ${c.label}：${reads} 次，粗估 US$${usd.toFixed(2)}（每百萬 tokens 輸入 US$${claudePrice(c.model!).input}、輸出 US$${claudePrice(c.model!).output}）`);
  }
  console.log(`Claude 合計粗估 US$${total.toFixed(2)}；上限 US$${MAX_USD}（--max-usd= 可改），超過就停`);
}

/** 這批已經估計花了多少（從各模型資料夾的紀錄加總），用來把剩下的上限傳給下一個子程序 */
function spentIn(dir: string): number {
  if (!existsSync(dir)) return 0;
  let usd = 0;
  for (const f of readdirSync(dir).filter(f => f.endsWith(".json"))) {
    const r = JSON.parse(readFileSync(join(dir, f), "utf8")) as RunRecord;
    if (r.usage && "provider" in r.usage) usd += claudeCostUsd(r.model, r.usage);
  }
  return usd;
}

function runContender(c: Contender, out: string) {
  const runJs = join(ROOT, ".extract-build/scripts/extract/run.js");
  for (const t of chosen) {
    const spentSoFar = contenders.reduce((s, x) => s + spentIn(join(out, x.label)), 0);
    const left = MAX_USD - spentSoFar;
    if (c.provider === "claude" && left <= 0) { console.log(`已達上限 US$${MAX_USD}，${c.label} ${t} 不跑`); continue; }
    const args = [runJs, t, `--provider=${c.provider}`, `--runs=${runs}`, `--out=${join(out, c.label)}`,
      ...(c.model ? [`--model=${c.model}`] : []),
      ...(c.provider === "claude" ? [`--max-usd=${left.toFixed(4)}`] : [])];
    console.log(`\n▶ ${c.label}：${t}`);
    // 子程序跑：lib.ts 的 PROVIDER、MODEL 在載入時就決定，同一個程序裡不能換
    try { execFileSync(process.execPath, args, { stdio: "inherit", cwd: ROOT }); }
    catch { console.log(`  ${c.label} ${t} 執行失敗，照樣把已有的結果放進比較表`); }
  }
}

/** 同一模型同一張票的 N 次，合成一欄：每個檢查項目「對幾次／共幾次」 */
function column(results: GradeResult[], ticket: string) {
  const mine = results.filter(r => r.ticket === ticket);
  const byName = new Map<string, { ok: number; n: number }>();
  for (const r of mine) for (const c of scored(r)) {
    const s = byName.get(c.name) ?? { ok: 0, n: 0 };
    s.n++; if (c.ok) s.ok++;
    byName.set(c.name, s);
  }
  const graded = mine.filter(r => r.checks);
  const total = graded.reduce((s, r) => s + scored(r).length, 0);
  const ok = graded.reduce((s, r) => s + scored(r).filter(c => c.ok).length, 0);
  const usages = graded.map(r => usageSummary(r.usage)).filter((u): u is NonNullable<typeof u> => !!u);
  const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);
  const usd = graded.reduce((s, r) => s + (r.usage && "provider" in r.usage && r.model ? claudeCostUsd(r.model, r.usage) : 0), 0);
  return {
    byName, ok, total, reads: mine.length, failed: mine.filter(r => !r.checks).map(r => r.problem ?? ""),
    input: avg(usages.map(u => u.input)), output: avg(usages.map(u => u.output)),
    seconds: avg(graded.map(r => (r.ms ?? 0) / 1000)), usdPerRead: graded.length ? usd / graded.length : 0,
  };
}

function report(out: string, dirs: Map<string, string>): string {
  const L: string[] = [`# 讀條款：Gemini 與 Claude 並排比較`, ``,
    `批次：\`${out.replace(ROOT + "/", "")}\`　每張讀 ${runs} 次　prompt 與標準合約都跟 Gemini 評測相同（只換模型）`, ``,
    `格子是「對幾次／讀幾次」。只看分數會漏掉「錯的是哪一欄」，所以逐欄列出。`, ``];
  const graded = new Map<string, GradeResult[]>();
  for (const [label, dir] of dirs) graded.set(label, existsSync(dir) ? gradeDir(dir) : []);
  const labels = [...dirs.keys()];
  for (const t of chosen) {
    const cols = labels.map(l => column(graded.get(l) ?? [], t));
    const names = [...new Set(cols.flatMap(c => [...c.byName.keys()]))];
    L.push(`## ${t}`, ``, `| 檢查項目 | ${labels.join(" | ")} |`, `|---|${labels.map(() => "---").join("|")}|`);
    for (const n of names) {
      const cells = cols.map(c => { const s = c.byName.get(n); return s ? `${s.ok === s.n ? "✅" : s.ok === 0 ? "❌" : "⚠️"} ${s.ok}/${s.n}` : "—"; });
      // 有模型全對、有模型沒全對的欄位，是這次比較真正的差異，加粗方便找
      const differs = new Set(cells.map(x => x.slice(0, 2))).size > 1;
      L.push(`| ${differs ? `**${n}**` : n} | ${cells.join(" | ")} |`);
    }
    L.push(
      `| **合計** | ${cols.map(c => (c.total ? `${c.ok}/${c.total}（${Math.round((c.ok / c.total) * 100)}%）` : "—")).join(" | ")} |`,
      `| 讀取失敗 | ${cols.map(c => (c.failed.length ? `${c.failed.length} 次：${c.failed.map(f => f.slice(0, 30)).join("；")}` : "0")).join(" | ")} |`,
      `| 平均 tokens（輸入／輸出含思考） | ${cols.map(c => (c.input ? `${c.input.toLocaleString("en")}／${c.output.toLocaleString("en")}` : "—")).join(" | ")} |`,
      `| 平均秒數 | ${cols.map(c => (c.seconds ? `${c.seconds}` : "—")).join(" | ")} |`,
      `| 每次估計金額 | ${labels.map((l, i) => (l === "gemini" ? "見成本模型" : cols[i].reads ? `US$${cols[i].usdPerRead.toFixed(3)}` : "—")).join(" | ")} |`,
      ``);
  }
  L.push(`## 怎麼讀這張表`, ``,
    `- ⚠️ 表示同一模型讀幾次結果不一樣（不穩定），比單純錯更麻煩：上線流程讀兩次比對時會一直要人工確認`,
    `- 加粗的列是模型之間有差的欄位，先看這些`,
    `- 金額是依 token 估計，Claude 以 Console 用量頁為準`, ``);
  return L.join("\n");
}

function main() {
  plan();
  if (dry) return;
  if (!skipGemini && !geminiDir && !HAS_FREE_GEMINI_KEY) {
    // 12-09 付費凍結：沒有免費 key 時 run.ts 會直接用付費 key，不能讓比較腳本默默花 Gemini 的錢
    console.error("\n.env.local 沒有 GEMINI_API_KEY_FREE：請加 --gemini-dir=<舊批次> 用舊結果，或 --skip-gemini");
    process.exit(1);
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const out = join(ROOT, ".extract-runs", `compare-${stamp}`);
  mkdirSync(out, { recursive: true });
  execFileSync("npm", ["run", "-s", "extract:build"], { stdio: "inherit", cwd: ROOT });
  const dirs = new Map<string, string>();
  for (const c of contenders) {
    if (c.provider === "gemini" && geminiDir) { dirs.set(c.label, resolve(ROOT, geminiDir)); continue; }
    runContender(c, out);
    dirs.set(c.label, join(out, c.label));
  }
  const md = report(out, dirs);
  writeFileSync(join(out, "比較.md"), md);
  console.log(`\n${md}\n\n寫入 ${join(out, "比較.md").replace(ROOT + "/", "")}（${basename(out)}）`);
}

main();
