/**
 * 讀條款成合約：執行
 *
 * 讓 Gemini 讀一張票的官方條款，直接照資料契約 v3.3 輸出 JSON（附原文引文）。
 * 這支只負責跑、存原始輸出；對答案是 grade.ts（npm run extract:grade）。
 * 設計與標準合約見 vault：【評測】比價王：讀條款成合約（函館）
 *
 * prompt 只放 F8 推論規則 1（2026-11-24 決定：其他規則看不出效果）。
 * 條款檔案跟 F8 共用，放在 F8_DOCS_DIR。金鑰從 .env.local 讀，不會印出來。
 *
 * 執行：node scripts/extract/run.mjs hakodate        跑 3 次
 *       node scripts/extract/run.mjs hakodate --dry  只印 prompt
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const HERE = new URL(".", import.meta.url);
const env = readFileSync(new URL("../../.env.local", import.meta.url), "utf8");
const get = k => env.match(new RegExp(`^${k}=(.+)$`, "m"))?.[1]?.trim();
const KEY = get("GEMINI_API_KEY");
const MODEL = get("GEMINI_MODEL");
const DOCS = get("F8_DOCS_DIR");
const DRY = process.argv.includes("--dry");
const TICKET = process.argv.slice(2).find(a => !a.startsWith("--"));
const RUNS = 3;

const TICKETS = JSON.parse(readFileSync(new URL("tickets.json", HERE), "utf8"));
const ticket = TICKETS[TICKET];
if (!ticket) {
  console.error(`用法：node scripts/extract/run.mjs <票>，可選：${Object.keys(TICKETS).join("、")}`);
  process.exit(1);
}
if (!KEY || !MODEL || !DOCS) {
  console.error("請確認 .env.local 有 GEMINI_API_KEY、GEMINI_MODEL、F8_DOCS_DIR");
  process.exit(1);
}

// ───────── prompt ─────────

const FORMAT = `只輸出一個 JSON 物件，欄位如下。條款沒寫的欄位直接省略，不要猜（「沒寫」不等於「不限」）。

{
  "name": "票名，照抄原文",
  "price": 大人一張的價格（數字，當地貨幣）,
  "validity": 下列其中一種
    {"type":"continuous_hours","hours":N}   啟用後 N 小時
    {"type":"calendar_days","days":N}       N 個日曆日（例：當天到末班車＝1）
    {"type":"consecutive_days","days":N}    啟用後連續 N 天
    {"type":"date_range","start":"YYYY-MM-DD","end":"YYYY-MM-DD"},
  "startTrigger": "first_use"（開始使用那天）| "specified_date"（買的時候指定日期）| "purchase"（購買或儲值那天）,
  "fieldEvidence": {"price":[引文], "validity":[引文], "startTrigger":[引文]},
  "coverage": [票價已經包含的設施（免費入場，或任選 N 個）。出示票券才打折或送東西的不放這裡
    {"mode":"full"|"quota", "quota":N（quota 才有）, "nameInTerms":"設施名，照抄原文",
     "conditions":[{"kind":"other","text":"限制"}], "evidence":[引文]}],
  "transportCoverage": 不含交通就省略。{
    "rules":[{
      "operators":[{"nameInTerms":"業者名，照抄原文"}]（條款沒寫業者就省略；省略時 scope 只能用 listed_stations）,
      "modes":["subway"|"rail"|"bus"|"tram"|"monorail"|"ferry"|"ropeway"],
      "scope": {"kind":"all_lines"}（全線）
             | {"kind":"listed_lines","lines":[{"nameInTerms":"路線名"}]}
             | {"kind":"listed_stations","label":"section"|"area","stations":[{"nameInTerms":"站名"}],"incomplete":true|false}（條款列出區間或站；只放能用的站。清單有分頁、沒列完，incomplete 填 true）
             | {"kind":"map_area","note":"說明"}（條款只說「指定區間」「依路線圖」，沒列出路線或車站）,
      "certainty": "stated"（條款寫清楚）| "unclear"（有提到但沒寫清楚）| "conflicting"（不同檔案說法不同）,
      "certaintyNote": "unclear 或 conflicting 時，說明哪裡不清楚",
      "evidence":[引文]}],
    "exclusions":[{"nameInTerms":"不能搭或要補費的", "kind":"not_covered"|"surcharge", "note":"…", "evidence":[引文]}]
  },
  "perks": [出示票券才有的折扣或贈品（票價沒包含）
    {"nameInTerms":"店名或設施名，照抄原文",
     "offer": {"kind":"percent","value":折掉幾%（10%割引＝10）} | {"kind":"amount","value":折抵金額} | {"kind":"gift","text":"送什麼"} | {"kind":"other","text":"…"},
     "note":"條件（例：套餐除外、點餐時出示、不可併用）", "evidence":[引文]}],
  "purchaseNotes": {
    "eligibility": "anyone"（條款明寫不限）| "foreign_passport_only" | {"other":"…"},
    "paymentMethods": ["cash"|"credit_card"|"ic_card"|"mobile_pay"],
    "activationDeadline": {"monthsAfterPurchase":N, "latestStartDate":"YYYY-MM-DD"}（購買後多久內要開始用）,
    "note": "上面寫不進去的購買限制",
    "evidence":[引文]},
  "sources": [{"id":"檔案代號", "source_updated_at":"YYYY-MM-DD"（檔案上自己寫的資料日期，沒寫就省略）}]
}

引文的格式：{"sourceId":"檔案代號","quote":"逐字照抄檔案裡的句子，保留原文語言"}。每條交通規則、每個排除、每個設施、每個折扣與優惠、購買須知，至少附一句。`;

const RULE_1 = `讀條款時遵守：條款列出完整清單時，沒列出的就是「不包含」，不是「沒寫」。只有「例如…等」舉例式的清單，沒列出才是「條款沒寫」。`;

function buildPrompt() {
  const files = ticket.files.map(f => `- ${f.id}：${f.name}`).join("\n");
  return [
    `你是票券條款的閱讀助手。下面附上「${ticket.name}」的官方條款檔案。只根據這些檔案填寫，不要用檔案以外的知識。`,
    ticket.focus,
    `檔案代號：\n${files}`,
    RULE_1,
    FORMAT,
  ].join("\n\n");
}

// ───────── 檔案：PDF、圖片直接附 ─────────

function fileParts() {
  return ticket.files.flatMap(f => {
    const path = join(DOCS, f.file);
    if (!existsSync(path)) throw new Error(`找不到條款檔案：${f.file}`);
    const mime = { ".pdf": "application/pdf", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png" }[extname(f.file).toLowerCase()];
    return [{ text: `【檔案代號：${f.id}】` }, { inline_data: { mime_type: mime, data: readFileSync(path).toString("base64") } }];
  });
}

// ───────── 呼叫（跟 F8 同一套重試） ─────────

async function callGemini(prompt, files) {
  const waits = [20, 40, 60, 90, 120];
  for (let i = 0; ; i++) {
    try {
      return await callOnce(prompt, files);
    } catch (e) {
      const retryable = /HTTP (503|429|500)/.test(e.message) && !/per day/i.test(e.message);
      if (!retryable || i >= waits.length) throw e;
      console.log(`  ${e.message.slice(0, 40)}… ${waits[i]} 秒後重試（第 ${i + 1} 次）`);
      await new Promise(r => setTimeout(r, waits[i] * 1000));
    }
  }
}

async function callOnce(prompt, files) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [...files, { text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${body.error?.message ?? "未知錯誤"}`);
  const text = body.candidates?.[0]?.content?.parts?.map(p => p.text ?? "").join("") ?? "";
  return { text, usage: body.usageMetadata, modelVersion: body.modelVersion };
}

// ───────── 主程式 ─────────

const prompt = buildPrompt();
if (DRY) {
  console.log(prompt);
  process.exit(0);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const outDir = new URL(`../../.extract-runs/${stamp}/`, import.meta.url);
mkdirSync(outDir, { recursive: true });
const files = fileParts();
for (let n = 1; n <= RUNS; n++) {
  const tag = `${TICKET}-${n}`;
  const started = Date.now();
  let record;
  try {
    const r = await callGemini(prompt, files);
    let parsed = null;
    try { parsed = JSON.parse(r.text); } catch { /* 批改時記為格式錯誤 */ }
    record = { tag, ticket: TICKET, run: n, model: MODEL, modelVersion: r.modelVersion, usage: r.usage, ms: Date.now() - started, prompt, raw: r.text, parsed };
    console.log(`${tag}：${parsed ? "完成" : "JSON 解析失敗"}（${record.ms} ms）`);
  } catch (e) {
    record = { tag, ticket: TICKET, run: n, model: MODEL, error: String(e.message ?? e), prompt };
    console.log(`${tag}：失敗 ${record.error.slice(0, 120)}`);
  }
  writeFileSync(new URL(`${tag}.json`, outDir), JSON.stringify(record, null, 2));
}
console.log(`\n輸出在 .extract-runs/${stamp}/，批改：npm run extract:grade`);
