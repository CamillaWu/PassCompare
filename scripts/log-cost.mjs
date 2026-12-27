#!/usr/bin/env node
/**
 * 付費 Gemini 跑完自動記帳（2026-12-09 Camilla 同意）
 *
 * 用法（在她 Mac 的倉庫根目錄，通常寫在 run-*.sh 最後一行）：
 *   node scripts/log-cost.mjs "奧地利 6 張通票讀條款：每張讀 2 次＋AI 核對"
 *   node scripts/log-cost.mjs --dry "說明"   只印出要加的那一列，不寫
 *
 * 做什麼：
 * 1. 讀 scripts/private/cost-pending.jsonl（scripts/extract/lib.ts 每次付費請求成功就記一行）
 * 2. 合成一列，加進 vault《03 驗證/【帳本】比價王：開發花費紀錄》「## 紀錄」表的最後
 * 3. 把金額加進「## 每月累計」那個月的合計（沒有那個月就新增一列）
 * 4. 寫成功才把 pending 改名成 cost-logged-<時間>.jsonl 留底，不會重複記
 *
 * 為什麼要有這支：以前付費步驟由 Camilla 自己貼指令，AI 事後補記帳，容易漏（12 月累計漏過 F6 的 0.44）。
 * 改成腳本自己記，花錢仍然是她親手執行，只是帳不再靠記性。
 *
 * 限制（照實寫進那一列）：金額是依 token 自己算的「估計」，以 AI Studio 為準；失敗的付費請求拿不到用量，不會記到。
 */
import { readFileSync, writeFileSync, existsSync, renameSync } from "fs";
import { join } from "path";
import { homedir } from "os";

const ROOT = process.cwd();
const PENDING = join(ROOT, "scripts/private/cost-pending.jsonl");
const VAULT = process.env.VAULT_PROJECT_DIR
  ?? join(homedir(), "Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王");
// 2026-12-17 Camilla 同意照業界分法：成本模型只放預估，實際花費拆成帳本，所以記帳改寫這份
const COST_DOC = join(VAULT, "03 驗證/【帳本】比價王：開發花費紀錄.md");

/**
 * 每百萬 tokens 的美元價（來源：成本模型「價目」表，2026-11-26 查的官方頁）。
 * 2027-01-01 起加倍，所以依請求日期選價。
 * 不認得的模型（例如 --dev 的 Flash-Lite）照 Flash 價算：寧可高估，不要少記（跟引擎「保守」同一個原則）。
 */
function price(model, at) {
  // Claude（2026-12-09 加，讀條款可切換 Claude）：價目跟 scripts/extract/claude.ts 同一份，
  // 不認得的 Claude 模型照 Opus 價算（寧可高估）。Claude 不會在 2027 加倍，那是 Gemini 的價目
  if (/^claude-/.test(model)) {
    const CLAUDE = { "claude-opus-5-5": [4, 20], "claude-sonnet-5-5": [2, 10], "claude-haiku-5-5": [0.1, 0.5] };
    const [input, output] = CLAUDE[model] ?? CLAUDE["claude-opus-5-5"];
    return { input, output, known: model in CLAUDE };
  }
  const doubled = new Date(at) >= new Date("2027-01-01T00:00:00+08:00");
  const base = { input: 0.75, output: 3.75 };
  const known = /gemini-3\.8-flash$/.test(model);
  const k = doubled ? 2 : 1;
  return { input: base.input * k, output: base.output * k, known };
}

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const what = args.filter(a => a !== "--dry").join(" ").trim();

if (!existsSync(PENDING) || !readFileSync(PENDING, "utf8").trim()) {
  console.log("沒有待記的付費請求（全部用免費 key，或還沒跑）。不用記帳。");
  process.exit(0);
}
if (!what) {
  console.error("請加一句說明，例如：node scripts/log-cost.mjs \"首爾 4 張讀條款：每張讀 2 次＋AI 核對\"");
  process.exit(1);
}

const rows = readFileSync(PENDING, "utf8").trim().split("\n").map(l => JSON.parse(l));
let input = 0, output = 0, usd = 0, search = 0, claudeSearches = 0, guessed = false;
// 舊的 pending 沒有 provider 欄位，都是 Gemini
const isClaude = r => r.provider === "claude";
const anyClaude = rows.some(isClaude);
const allClaude = rows.every(isClaude);
for (const r of rows) {
  const p = price(r.model, r.at);
  input += r.input; output += r.output;
  // 批次 API 半價（2026-12-16 盲讀核對用批次）：blind.ts 記 discount: 0.5，即時呼叫沒有這欄＝原價
  usd += (r.input * p.input + r.output * p.output) / 1e6 * (r.discount ?? 1);
  // Claude 的 web search 沒有免費額度，每 1,000 次 US$10。
  // Gemini 官方寫每月 5,000 次免費，但 2026-12-27 帳單照收（159 個搜尋請求收 NT$156，約 US$4.73）。
  // 回應多半不含搜尋次數，所以一個搜尋請求估 US$0.03，寧可高估
  if (isClaude(r)) { claudeSearches += r.searches ?? 0; usd += (r.searches ?? 0) * 0.01; }
  else if (r.search) { search++; usd += 0.03; }
  if (!p.known) guessed = true;
}

// 台灣時間（帳本的日期欄用台灣時間）
const tw = d => new Date(new Date(d).getTime() + 8 * 3600e3).toISOString();
const first = tw(rows[0].at), last = tw(rows[rows.length - 1].at);
const date = `${first.slice(5, 10)} ${first.slice(11, 16)}`;
const models = [...new Set(rows.map(r => r.model))].join("、");
const cmds = [...new Set(rows.map(r => r.cmd.split(" ").slice(0, 3).join(" ")))].slice(0, 3).join("；");
const amount = usd < 0.1 ? usd.toFixed(3) : usd.toFixed(2);
const note = [
  `估計，腳本自動記：輸入 ${input.toLocaleString("en")}、輸出含思考 ${output.toLocaleString("en")} tokens；${models}${guessed ? "，不認得的模型照較貴的價算" : ""}`,
  search ? `Gemini 搜尋請求 ${search} 個（每個估 US$0.03，已算進金額）` : "",
  claudeSearches ? `Claude 搜尋 ${claudeSearches} 次（每次 US$0.01，已算進金額）` : "",
].filter(Boolean).join("。");
// 付款來源欄：Claude 扣 Max 方案送的 API 額度，跟 Gemini 的 AI Studio 帳是兩本帳
const payer = allClaude ? "Claude API 額度（以 Claude Console 為準）" : anyClaude ? "Gemini 每月額度＋Claude API 額度（各以 AI Studio／Claude Console 為準）" : "每月額度（以 AI Studio 為準）";
const row = `| ${date} | ${what}（指令：${cmds}；到 ${last.slice(11, 16)}） | ${rows.length} | 約 ${amount}（${note}） | ${payer} |`;

console.log("要加進開發花費紀錄的一列：\n" + row);
if (dry) process.exit(0);

if (!existsSync(COST_DOC)) {
  console.error(`找不到開發花費紀錄：${COST_DOC}\n（不在 Camilla 的 Mac 上？可設 VAULT_PROJECT_DIR）。pending 保留，之後再記。`);
  process.exit(1);
}

let doc = readFileSync(COST_DOC, "utf8");

// 1. 紀錄表：加在「## 紀錄」之後第一張表的最後一列後面
const recAt = doc.indexOf("## 紀錄");
const sumAt = doc.indexOf("## 每月累計");
if (recAt < 0 || sumAt < 0) { console.error("開發花費紀錄裡找不到「## 紀錄」或「## 每月累計」，格式變了，請手補。"); process.exit(1); }
const recPart = doc.slice(recAt, sumAt);
const lines = recPart.split("\n");
let lastRow = -1;
lines.forEach((l, i) => { if (l.startsWith("|")) lastRow = i; });
lines.splice(lastRow + 1, 0, row);
doc = doc.slice(0, recAt) + lines.join("\n") + doc.slice(sumAt);

// 2. 每月累計：「| 2026-12…| … | 約 US$10.03（…） |」把金額加上去、括號裡補一筆
const month = first.slice(0, 7);
const sumStart = doc.indexOf("## 每月累計");
const sumLines = doc.slice(sumStart).split("\n");
const mi = sumLines.findIndex(l => l.startsWith(`| ${month}`));
const label = `${first.slice(5, 10)} ${anyClaude ? "Claude " : ""}${what.slice(0, 20)} ${amount}（自動）`;
if (mi >= 0) {
  const cells = sumLines[mi].split("|");
  const total = cells[cells.length - 2];
  const m = total.match(/約 US\$([\d.]+)/);
  if (m) {
    const newTotal = (Number(m[1]) + usd).toFixed(2);
    let t = total.replace(m[0], `約 US$${newTotal}`);
    t = /）\s*$/.test(t) ? t.replace(/）(\s*)$/, `；${label}）$1`) : `${t.trimEnd()}（${label}） `;
    cells[cells.length - 2] = t;
    sumLines[mi] = cells.join("|");
  } else {
    console.log("每月累計那一列找不到「約 US$數字」，累計請手補。");
  }
} else {
  // 新的月份：插在表的最後一列後面
  let lastSum = -1;
  sumLines.forEach((l, i) => { if (l.startsWith("|")) lastSum = i; });
  sumLines.splice(lastSum + 1, 0, `| ${month} | 以 AI Studio 為準 | — | 約 US$${usd.toFixed(2)}（${label}） |`);
}
doc = doc.slice(0, sumStart) + sumLines.join("\n");

// frontmatter 的 updated 跟著改，看板與 _index 才看得出這份動過
doc = doc.replace(/^updated: .*$/m, `updated: ${last.slice(0, 10)} ${last.slice(11, 16)}`);

writeFileSync(COST_DOC, doc);
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
renameSync(PENDING, join(ROOT, `scripts/private/cost-logged-${stamp}.jsonl`));
console.log(`已記進開發花費紀錄，本次約 US$${amount}。`);
