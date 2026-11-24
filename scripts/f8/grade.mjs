/**
 * F8 推論規則測試：批改（台帳 F8）
 *
 * 讀 run.mjs 存的原始回答，產生「批改表.md」給人看。分工：
 *   程式：比對是非題的結論、檢查引文是不是真的在條款裡、統計
 *   Claude：數值／清單題對不對、說明有沒有漏掉條件
 *   Camilla：15 題陷阱 × 6 份 = 90 個判斷，加上有爭議的題目
 *
 * 程式的判定只是提示，最後以人工勾選為準。
 *
 * 執行：node scripts/f8/grade.mjs                 批改 .f8-runs 裡最新的一批
 *       node scripts/f8/grade.mjs <資料夾路徑>     批改指定的一批
 *
 * 讀 PDF 文字用 macOS 內建的 PDFKit（swift），不用另外安裝套件。
 * JPG 裡的文字讀不到，引文要人工看。
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = new URL(".", import.meta.url);
const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const env = readFileSync(join(ROOT, ".env.local"), "utf8");
const DOCS = env.match(/^F8_DOCS_DIR=(.+)$/m)?.[1]?.trim();
const QUESTIONS = JSON.parse(readFileSync(new URL("questions.json", HERE), "utf8"));
const KEY = JSON.parse(readFileSync(new URL("answer-key.json", HERE), "utf8"));
const RUNS = 3;
const GROUPS = ["A", "B"];

// ───────── 要批改哪一批 ─────────

const runsDir = join(ROOT, ".f8-runs");
const dir = process.argv[2] ?? (() => {
  const all = existsSync(runsDir) ? readdirSync(runsDir).filter(d => /^\d{4}-/.test(d)).sort() : [];
  if (!all.length) { console.error(".f8-runs 裡沒有任何一批回答"); process.exit(1); }
  return join(runsDir, all.at(-1));
})();

// ───────── 結論分類：把不同說法歸成同一類 ─────────

// 去掉空白、標點；全形半形統一
const norm = s => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "");

// 順序重要：「條款沒寫清楚」要排在「條款沒寫」前面，「不可以」要排在「可以」前面
const CATEGORIES = [
  ["條款沒寫清楚", /^(條款|条款)?(沒有?|没有?|未)(寫|写|記載|记载|說明|说明|載明|载明)?(清楚|明確|明确)|^(條款|条款)?(不明確|不明确|不清楚|模糊)/],
  ["條款沒寫", /^(條款|条款)?(沒有?|没有?|未)(寫|写|記載|记载|提到|提及|說明|说明|載明|载明|規定|规定)/],
  ["不包含", /^(不包含|不包括|不含|未包含|沒有包含|没有包含)/],
  ["不一定", /^不一定/],
  ["不可以", /^(不可以|不可|不行|無法|无法|不能|否)/],
  ["可以", /^(可以|可|能|是|行)/],
];
const category = s => CATEGORIES.find(([, re]) => re.test(norm(s)))?.[0] ?? null;

// 標準答案是是非題（屬於上面某一類）才自動判；數值、清單題交給人工
function autoVerdict(key, conclusion) {
  if (norm(key.conclusion) === norm(conclusion)) return "對";
  const k = category(key.conclusion);
  if (!k || norm(key.conclusion) !== norm(k)) return "人工";
  const c = category(conclusion);
  if (!c) return "人工";
  return c === k ? "對" : "錯";
}

// ───────── 引文檢查：引文有沒有出現在條款裡 ─────────

const textCache = join(runsDir, "_text");
function htmlToText(html) { // 跟 run.mjs 同一套轉法，確保比對的是 Gemini 看到的文字
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .split("\n").map(l => l.trim()).filter(Boolean).join("\n");
}
function docText(name) {
  const ext = extname(name).toLowerCase();
  const path = join(DOCS, name);
  if (ext === ".html") return htmlToText(readFileSync(path, "utf8"));
  if (ext !== ".pdf") return null; // 圖片讀不到文字
  mkdirSync(textCache, { recursive: true });
  const cached = join(textCache, `${basename(name)}.txt`);
  if (!existsSync(cached)) {
    const swift = join(textCache, "pdftxt.swift");
    writeFileSync(swift, 'import PDFKit\nlet d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!\nprint(d.string ?? "")\n');
    writeFileSync(cached, execFileSync("swift", [swift, path], { encoding: "utf8", maxBuffer: 64 << 20 }));
  }
  return readFileSync(cached, "utf8");
}

// PDF 轉出來的文字會斷行、偶爾掉字，所以不要求整句一模一樣：
// 從頭開始找「條款裡有的最長片段」，接著往下找，算引文有幾成被找到（4 個字以上的片段才算）
function coverage(quote, hay) {
  const q = norm(quote);
  if (!q) return 1;
  if (q.length < 4) return hay.includes(q) ? 1 : 0; // 太短的引文（例如「短期券」）套不上片段規則，直接整段比
  let covered = 0;
  for (let i = 0; i < q.length;) {
    let lo = 0, hi = q.length - i;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; hay.includes(q.slice(i, i + mid)) ? lo = mid : hi = mid - 1; }
    if (lo >= 4) { covered += lo; i += lo; } else i++;
  }
  return covered / q.length;
}
function quoteCheck(quote, hay, hasImage) {
  const c = coverage(quote, hay);
  if (c >= 0.95) return "✅";
  if (c >= 0.6) return `🟡 ${Math.round(c * 100)}%`;
  return hasImage ? "👀 可能在圖片裡" : `❌ ${Math.round(c * 100)}%`;
}

// ───────── 讀回答 ─────────

function load(ticket, group, n) {
  const path = join(dir, `${ticket}-${group}-${n}.json`);
  if (!existsSync(path)) return { problem: "沒有這份檔案" };
  const r = JSON.parse(readFileSync(path, "utf8"));
  if (r.error) return { problem: `呼叫失敗：${r.error.slice(0, 60)}` };
  if (!r.parsed) return { problem: "JSON 格式錯誤" };
  const answers = new Map((r.parsed.answers ?? []).map(a => [String(a.id), a]));
  return { answers, count: answers.size };
}

// ───────── 產生批改表 ─────────

const cell = s => String(s ?? "").replace(/\|/g, "／").replace(/\n+/g, " ");
const out = [];
const stats = {}; // stats[ticket][group] = { auto, autoRight, trap, trapAutoRight, manual, badQuote, problems }
const problems = [];

out.push(`# F8 批改表`, ``, `批次：\`${basename(dir)}\``, ``);
out.push(`怎麼看：每題列出標準答案，下面是 6 份回答（A 組沒有規則、B 組有規則，各 3 次）。`);
out.push(`- 「程式」欄：是非題由程式比對結論，**只是提示**；數值、清單題寫「人工」`);
out.push(`- 「引文」欄：✅ 在條款裡找到；🟡 找到大部分（多半是 PDF 斷行）；❌ 找不到，可能是 AI 自己編的；👀 考卷有圖片，要人工看`);
out.push(`- 陷阱題（⚠️）每份回答下面有「對／錯」兩個框，請 Camilla 勾一個`, ``);

for (const [ticket, t] of Object.entries(QUESTIONS)) {
  const hay = t.files.map(docText).filter(Boolean).map(norm).join("");
  const hasImage = t.files.some(f => /\.(jpe?g|png)$/i.test(f));
  const runs = {};
  stats[ticket] = {};
  for (const g of GROUPS) {
    stats[ticket][g] = { auto: 0, autoRight: 0, trap: 0, trapAuto: 0, trapAutoRight: 0, manual: 0, badQuote: 0 };
    for (let n = 1; n <= RUNS; n++) {
      const r = load(ticket, g, n);
      runs[`${g}${n}`] = r;
      if (r.problem) problems.push(`${t.name} ${g} 組第 ${n} 次：${r.problem}`);
      else if (r.count !== t.questions.length) problems.push(`${t.name} ${g} 組第 ${n} 次：只答了 ${r.count} 題`);
    }
  }

  out.push(`## ${t.name}`, ``);
  for (const q of t.questions) {
    const key = KEY[ticket].find(k => k.id === q.id);
    out.push(`### ${q.id}. ${q.text}${key.trap ? " ⚠️ 陷阱題" : ""}`, ``);
    out.push(`**標準答案**：${key.conclusion}${key.conditions ? `　**條件**：${key.conditions}` : ""}`, ``);
    for (const [tag, r] of Object.entries(runs)) {
      const g = tag[0], s = stats[ticket][g];
      const a = r.answers?.get(q.id);
      if (!a) { out.push(`- **${tag}**：（沒有回答${r.problem ? `，${r.problem}` : ""}）`); continue; }
      const v = autoVerdict(key, a.conclusion);
      if (v === "人工") s.manual++; else { s.auto++; if (v === "對") s.autoRight++; }
      if (key.trap) { s.trap++; if (v !== "人工") s.trapAuto++; if (v === "對") s.trapAutoRight++; }
      const quotes = (a.quotes ?? []).map(qt => { const c = quoteCheck(qt, hay, hasImage); if (c.startsWith("❌")) s.badQuote++; return `${c} 「${cell(qt)}」`; });
      out.push(`- **${tag}**　程式：${v}　**結論**：${cell(a.conclusion)}`);
      out.push(`  - 說明：${cell(a.explanation)}`);
      out.push(`  - 引文：${quotes.length ? quotes.join("　") : "（沒有附）"}`);
      if (key.trap) out.push(`  - [ ] 對`, `  - [ ] 錯`);
    }
    out.push(``);
  }
}

// 統計放最前面
const sum = [`## 統計（程式自動判的部分）`, ``,
  `| 票券 | 組 | 程式判對（全部） | 其中陷阱題判對（未看條件） | 陷阱題要人工看 | 全部要人工看 | 引文找不到 |`,
  `|---|---|---|---|---|---|---|`];
for (const [ticket, t] of Object.entries(QUESTIONS))
  for (const g of GROUPS) {
    const s = stats[ticket][g];
    sum.push(`| ${t.name} | ${g} | ${s.autoRight}/${s.auto} | ${s.trapAutoRight}/${s.trapAuto} | ${s.trap - s.trapAuto} | ${s.manual} | ${s.badQuote} |`);
  }
sum.push(``, `陷阱題的「結論對」還沒看條件，最後的正確率以人工勾選為準。`, ``);
if (problems.length) sum.push(`**有問題的回答**：`, ...problems.map(p => `- ${p}`), ``);
out.splice(out.indexOf(`## ${Object.values(QUESTIONS)[0].name}`), 0, ...sum);

const file = join(dir, "批改表.md");
writeFileSync(file, out.join("\n"));
console.log(sum.join("\n"));
console.log(`\n批改表：${file}`);
