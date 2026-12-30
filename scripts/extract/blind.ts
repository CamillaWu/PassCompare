/**
 * API 盲讀核對（2026-12-16 Camilla 選甲：用批次 API）
 *
 * 為什麼要有這支：12-10 起付費凍結，144 張票是由「對話中的 Claude」讀條款、程式檢查後就上線（標 claude-session）。
 * 只讀過一次，pipeline 的「讀兩次一致」那一關等於沒過。US$100 Claude API 額度入帳後，
 * 讓 API 在看不到對話讀法的情況下獨立再讀一次（盲讀），兩次比對，不一致的列出來給人看。
 *
 * 為什麼用批次 API：核對不趕時間，批次半價（結果通常一小時內回來，最慢 24 小時），省下的錢可以多讀新地區。
 * prompt、附檔跟 pipeline read 一字不差（buildPrompt＋fileParts），比的只有「誰讀的」。
 *
 * 執行（在 Mac，要有原文與 .extract-runs）：
 *   npm run extract:blind -- list                       列出要核對的票（不花錢）
 *   npm run extract:blind -- submit --dry               算 token、報價，不送出（有金鑰時用免費的 count_tokens 算輸入）
 *   npm run extract:blind -- submit --max-usd=25        送出批次；估價超過上限就不送
 *   npm run extract:blind -- collect                    取回最近一批；還沒好會說還剩幾張
 * 可選：--keys=a,b 只做這幾張；--dev 用 Haiku 試流程（分數不能拿來比）；--runs-dir= 指主資料夾的 .extract-runs（在 worktree 跑時）
 *
 * 結果：.extract-runs/blind-<票>-<時間>/（session.json、api.json、units.json），
 * 總表 scripts/private/blind-batches/<批次>-report.md。不寫 lib/mock/extracted、不改 vault 的【檢查】清單：
 * 要不要照 API 的讀法改資料，看過報告、Camilla 決定後再做。
 */
import Anthropic from "@anthropic-ai/sdk";
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { ROOT, MODEL, CLAUDE_EFFORT, TICKETS, buildPrompt, fileParts, toPass, recordPaidUsage, type RawJson } from "./lib";
import { toMessages, readResponse, extractJson, claudePrice, type Content } from "./claude";
import { checkUnits, sourceTexts } from "./autocheck";
import { ITEMS } from "./pipeline";

const arg = (k: string) => process.argv.find(a => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=");
const env = existsSync(join(ROOT, ".env.local")) ? readFileSync(join(ROOT, ".env.local"), "utf8") : "";
const API_KEY = env.match(/^ANTHROPIC_API_KEY=(.+)$/m)?.[1]?.trim();
const RUNS = arg("runs-dir") ?? join(ROOT, ".extract-runs");
const OUT = join(ROOT, "scripts/private/blind-batches");
/** 批次 API 打五折（Anthropic 官方價目） */
const BATCH_DISCOUNT = 0.5;

interface Target { key: string; runDir: string; mockFile: string }

/**
 * 對話讀的紀錄散在各串自己的 worktree（12-16 她在 Mac 跑：主資料夾只找到 27／144 張），
 * 所以除了 --runs-dir，再到主資料夾旁邊的 pass_compare-*／.claude/worktrees/* 的 .extract-runs 找同名批次
 */
function runsCandidates(): string[] {
  const main = dirname(RUNS);
  const out = [RUNS];
  const sib = (dir: string, pre: string) => existsSync(dir) ? readdirSync(dir).filter(d => d.startsWith(pre)).map(d => join(dir, d, ".extract-runs")) : [];
  out.push(...sib(dirname(main), "pass_compare"), ...sib(join(main, ".claude/worktrees"), ""));
  return [...new Set(out)].filter(d => existsSync(d));
}
let candidates: string[] | null = null;
function findRun(name: string): string {
  candidates ??= runsCandidates();
  return candidates.map(d => join(d, name)).find(d => existsSync(join(d, "read-1.json"))) ?? join(RUNS, name);
}

/**
 * 要核對的票：lib/mock/extracted 裡 model 是 claude-session 的。
 * 從產生檔的註解「批次 .extract-runs/pipeline-…」找到當初那次讀取，拿 read-1.json 當對話讀的結果。
 * 用產生檔而不是掃 .extract-runs：上線的是產生檔，要核對的就是上線的那一份。
 */
function targets(): Target[] {
  const dir = join(ROOT, "lib/mock/extracted");
  const only = arg("keys")?.split(",");
  return readdirSync(dir).filter(f => f.endsWith(".ts")).flatMap(f => {
    const s = readFileSync(join(dir, f), "utf8");
    if (!s.includes("claude-session")) return [];
    const m = s.match(/批次 \.extract-runs\/(pipeline-(.+?)-\d{4}-\d{2}-\d{2}T[\d-]+)/);
    if (!m) { console.log(`  ⚠️ ${f}：找不到當初的讀取批次，跳過`); return []; }
    const key = m[2];
    if (!TICKETS[key]) { console.log(`  ⚠️ ${f}：tickets.json 沒有 ${key}，跳過`); return []; }
    if (only && !only.includes(key)) return [];
    return [{ key, runDir: findRun(m[1]), mockFile: f }];
  });
}

/** 上線產生檔裡的通票 JSON（PassSchema.parse( … ) 中間那段，publish 用 JSON.stringify 寫的） */
function publishedJson(mockFile: string): RawJson | null {
  const s = readFileSync(join(ROOT, "lib/mock/extracted", mockFile), "utf8");
  const i = s.indexOf("PassSchema.parse("), j = s.lastIndexOf(");");
  try { return i >= 0 && j > i ? JSON.parse(s.slice(i + 17, j)) : null; } catch { return null; }
}

/** 跟 pipeline read 同一組內容：附檔在前、prompt 在後 */
function contentsOf(key: string): Content[] {
  return [{ role: "user", parts: [...fileParts(TICKETS[key]), { text: buildPrompt(TICKETS[key]) }] }];
}

function params(key: string): Anthropic.MessageCreateParamsNonStreaming {
  return {
    model: MODEL,
    // 批次不能串流，但批次本身沒有 HTTP 逾時的問題，給足空間，免得長條款被截斷
    max_tokens: 64000,
    thinking: { type: "adaptive" },
    output_config: { effort: CLAUDE_EFFORT },
    messages: toMessages(contentsOf(key)),
  };
}

/**
 * 報價。輸入：有金鑰就用 count_tokens（免費）算準的；沒有就照字數粗估（中日文一字約 1 token，英文約 4 字 1 token，取保守）。
 * 輸出：照對話讀出的 JSON 長度估，再乘 3 當思考（high effort 的思考常比答案長），寧可高估。
 */
async function estimate(list: Target[]) {
  const client = API_KEY ? new Anthropic({ apiKey: API_KEY }) : null;
  const p = claudePrice(MODEL);
  let inTok = 0, outTok = 0;
  for (const t of list) {
    const msg = params(t.key);
    let n: number;
    if (client) n = (await client.messages.countTokens({ model: msg.model, messages: msg.messages, thinking: msg.thinking })).input_tokens;
    else n = Math.ceil(JSON.stringify(msg.messages).length / 2.5);
    const session = existsSync(join(t.runDir, "read-1.json")) ? JSON.stringify(JSON.parse(readFileSync(join(t.runDir, "read-1.json"), "utf8")).parsed ?? {}) : "";
    const out = Math.ceil((session.length || 15000) / 2.5) * 3;
    inTok += n; outTok += out;
  }
  const usd = (inTok * p.input + outTok * p.output) / 1e6 * BATCH_DISCOUNT;
  return { inTok, outTok, usd, exactInput: !!client };
}

async function submit() {
  const list = targets();
  if (!list.length) { console.log("沒有要核對的票"); return; }
  const missing = list.filter(t => !existsSync(join(t.runDir, "read-1.json")));
  if (missing.length) console.log(`⚠️ ${missing.length} 張找不到當初的讀取（${missing.slice(0, 5).map(t => t.key).join("、")}…）：照樣盲讀，但沒得比`);
  const est = await estimate(list);
  const max = Number(arg("max-usd") ?? 2);
  console.log(`${list.length} 張，模型 ${MODEL}（effort ${CLAUDE_EFFORT}），批次半價`);
  console.log(`估計：輸入 ${est.inTok.toLocaleString("en")} tokens${est.exactInput ? "（count_tokens 算的）" : "（粗估）"}、輸出含思考約 ${est.outTok.toLocaleString("en")} → 約 US$${est.usd.toFixed(2)}`);
  if (process.argv.includes("--dry")) return;
  if (!API_KEY) { console.error("請在 .env.local 加 ANTHROPIC_API_KEY"); process.exit(1); }
  // 批次一送出就全部跑完、沒辦法中途停，所以上限要在送出前把關：估價超過就不送
  // 寫成「不是 ≤ 上限就不送」：估價算壞變成 NaN 時，NaN > max 是 false 會直接送出（假伺服器測出來的）
  if (!(est.usd <= max)) { console.error(`估計 US$${est.usd.toFixed(2)} 超過這次上限 US$${max}，沒有送出。要送請加 --max-usd=更高的數字`); process.exit(1); }
  const client = new Anthropic({ apiKey: API_KEY });
  const batch = await client.messages.batches.create({ requests: list.map(t => ({ custom_id: t.key, params: params(t.key) })) });
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, `${batch.id}.json`), JSON.stringify({ batchId: batch.id, model: MODEL, effort: CLAUDE_EFFORT, createdAt: new Date().toISOString(), estimateUsd: est.usd, targets: list }, null, 2));
  console.log(`已送出批次 ${batch.id}。通常一小時內好，之後跑：npm run extract:blind -- collect`);
}

type Manifest = { batchId: string; model: string; effort: string; createdAt: string; estimateUsd: number; targets: Target[] };

function latestManifest(): Manifest {
  const id = arg("batch");
  const files = existsSync(OUT) ? readdirSync(OUT).filter(f => f.startsWith("msgbatch_") && f.endsWith(".json")) : [];
  const pick = id ? `${id}.json` : files.map(f => ({ f, at: JSON.parse(readFileSync(join(OUT, f), "utf8")).createdAt as string })).sort((a, b) => a.at.localeCompare(b.at)).at(-1)?.f;
  if (!pick || !existsSync(join(OUT, pick))) { console.error("找不到送出過的批次"); process.exit(1); }
  return JSON.parse(readFileSync(join(OUT, pick), "utf8"));
}

/** API 讀出來的 JSON → 跟 pipeline read 同形狀（parsed、error），格式不合格的記下錯誤，不在這裡重寫 */
function parseRead(key: string, text: string): { parsed: RawJson | null; error: string | null } {
  try {
    const j: unknown = JSON.parse(extractJson(text));
    if (!j || typeof j !== "object" || Array.isArray(j)) return { parsed: null, error: "輸出不是一個 JSON 物件" };
    return { parsed: j as RawJson, error: toPass(key, j).error };
  } catch { return { parsed: null, error: "輸出不是合法的 JSON" }; }
}

async function collect() {
  if (!API_KEY) { console.error("請在 .env.local 加 ANTHROPIC_API_KEY"); process.exit(1); }
  const man = latestManifest();
  const client = new Anthropic({ apiKey: API_KEY });
  const b = await client.messages.batches.retrieve(man.batchId);
  const c = b.request_counts;
  if (b.processing_status !== "ended") {
    console.log(`批次 ${man.batchId} 還在跑：完成 ${c.succeeded + c.errored}／${man.targets.length}（處理中 ${c.processing}）。晚點再跑 collect`);
    return;
  }
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const byKey = new Map(man.targets.map(t => [t.key, t]));
  const rows: { key: string; status: string; money: string[]; display: string[] }[] = [];
  let usd = 0;
  // 結果在 Anthropic 留 29 天，collect 可以重跑（例如補找基準）；記帳只記第一次，不然開發花費紀錄會重複算
  const chargedMark = join(OUT, `${man.batchId}.charged`);
  const charged = existsSync(chargedMark);
  // 結果順序不固定，一律用 custom_id（＝票的 key）對回去
  for await (const r of await client.messages.batches.results(man.batchId)) {
    const t0 = byKey.get(r.custom_id);
    if (!t0) continue;
    const t = { ...t0, runDir: findRun(t0.runDir.split("/").at(-1)!) };
    if (r.result.type !== "succeeded") { rows.push({ key: t.key, status: `沒讀成（${r.result.type}）`, money: [], display: [] }); continue; }
    const msg = r.result.message;
    const u = msg.usage;
    const input = (u.input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);
    const p = claudePrice(man.model);
    usd += (input * p.input + u.output_tokens * p.output) / 1e6 * BATCH_DISCOUNT;
    // 自動記帳（開發花費紀錄），批次半價記在 discount，log-cost.mjs 會打折
    if (!charged) recordPaidUsage({ provider: "claude", input, output: u.output_tokens, search: false, discount: BATCH_DISCOUNT });

    const api = { ...parseRead(t.key, readResponse(msg.content).text), raw: readResponse(msg.content).text, stop_reason: msg.stop_reason, usage: u, model: msg.model, reader: "api-batch", batchId: man.batchId };
    const dir = join(RUNS, `blind-${t.key}-${stamp}`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "api.json"), JSON.stringify(api, null, 2));
    // 比對的基準：優先用當初對話讀的 read-1.json；找不到（各串 worktree 收掉了，12-16 有 114 張）就用上線的產生檔。
    // 產生檔＝對話讀的結果再經 publish 加工（例如補每處限一次、手續費），所以可能多出幾筆「不一致」，報告會標基準是哪一個
    const sessionPath = join(t.runDir, "read-1.json");
    const session = existsSync(sessionPath) ? JSON.parse(readFileSync(sessionPath, "utf8")) : { parsed: publishedJson(t.mockFile), baseline: "上線資料" };
    if (!session.parsed) { rows.push({ key: t.key, status: "找不到對話讀的結果，沒得比", money: [], display: [] }); continue; }
    writeFileSync(join(dir, "session.json"), JSON.stringify(session, null, 2));
    if (msg.stop_reason !== "end_turn" || !api.parsed) { rows.push({ key: t.key, status: `API 讀的不合格（${msg.stop_reason}：${api.error ?? ""}）`, money: [], display: [] }); continue; }

    // 影響金額的欄位：用 pipeline 同一套程式檢查（①兩次一致 ②引文 ③數字 ④寫清楚），只挑「兩次讀到的不一樣」出來
    const units = checkUnits(session.parsed, api.parsed, sourceTexts(t.key), ITEMS, TICKETS[t.key].name);
    writeFileSync(join(dir, "units.json"), JSON.stringify(units, null, 2));
    // 報告裡兩邊都列出來，人才看得出誰對；逐條的檢查結果另存在 units.json
    const diffFields = new Set(units.filter(x => x.reasons.includes("兩次讀到的不一樣")).map(x => x.field));
    const money = ITEMS.filter(i => i.money && diffFields.has(i.key)).map(i =>
      `${i.label}｜對話讀：${i.show(i.get(session.parsed)).join("；")}｜API 讀：${i.show(i.get(api.parsed)).join("；")}`);
    // 只顯示的欄位：整欄比，不一樣就列出（不影響金額，排在後面）
    const display = ITEMS.filter(i => !i.money && i.canon(i.get(session.parsed)) !== i.canon(i.get(api.parsed))).map(i => i.label);
    if (api.error) money.unshift(`（API 讀的格式不合格：${api.error}）`);
    if (session.baseline) money.length ? money.push("（基準是上線資料，不是當初的讀取紀錄）") : display.length && display.push("基準是上線資料");
    rows.push({ key: t.key, status: money.length ? "金額欄位不一致" : display.length ? "只有顯示欄位不一致" : "一致", money, display });
  }

  // 要人看的排前面：金額不一致 → 沒讀成或沒得比 → 只有顯示欄位不一致 → 一致
  const rank = (s: string) => s === "金額欄位不一致" ? 0 : s === "只有顯示欄位不一致" ? 2 : s === "一致" ? 3 : 1;
  rows.sort((a, b) => rank(a.status) - rank(b.status) || a.key.localeCompare(b.key));
  const count = (s: string) => rows.filter(r => r.status === s).length;
  const report = [
    `# API 盲讀核對：${man.batchId}`, ``,
    `模型 ${man.model}（effort ${man.effort}），批次半價；送出 ${man.createdAt}；實際約 US$${usd.toFixed(2)}（估 US$${Number(man.estimateUsd).toFixed(2)}）`, ``,
    `一致 ${count("一致")}、只有顯示欄位不一致 ${count("只有顯示欄位不一致")}、金額欄位不一致 ${count("金額欄位不一致")}、其他 ${rows.length - count("一致") - count("只有顯示欄位不一致") - count("金額欄位不一致")}（共 ${rows.length} 張）`, ``,
    ...rows.flatMap(r => [`## ${r.key}：${r.status}`, ...r.money.map(m => `- ${m}`), ...(r.display.length ? [`- 顯示欄位：${r.display.join("、")}`] : []), ``]),
  ].join("\n");
  writeFileSync(join(OUT, `${man.batchId}-report.md`), report);
  if (!charged) writeFileSync(chargedMark, new Date().toISOString());
  console.log(report.split("\n").slice(0, 6).join("\n"));
  console.log(`\n完整報告：scripts/private/blind-batches/${man.batchId}-report.md`);
}

async function main() {
  // package.json 固定帶 --provider=claude（MODEL 才會是 Claude 的），所以取第一個不是 -- 開頭的當指令
  const cmd = process.argv.slice(2).find(a => !a.startsWith("--"));
  if (cmd === "list") { const l = targets(); console.log(`${l.length} 張：${l.map(t => t.key).join("、")}`); }
  else if (cmd === "submit") await submit();
  else if (cmd === "collect") await collect();
  else { console.error("用法：npm run extract:blind -- list|submit|collect（submit 先加 --dry 報價）"); process.exit(1); }
}

main().catch(e => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
