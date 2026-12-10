/**
 * F8 推論規則測試：執行（台帳 F8）
 *
 * 問題：在讀條款的 prompt 加上通用推論規則，陷阱題正確率能不能到八成。
 * 做法：三張沒考過的票 × 兩組 prompt（A 沒有規則、B 有規則）× 各 3 次 = 18 次呼叫。
 *       兩組 prompt 只差「推論規則」那一段，其他一字不改。
 *
 * 考題與標準答案凍結在 questions.json / answer-key.json（2026-11-23 從 vault 的 F8 文件匯出）。
 * 這支腳本只負責跑、存原始回答；批改是另一支（grade.mjs）。
 *
 * 費用：gemini 免費方案。考卷是公開的官方條款，沒有私人資料。
 * 金鑰從 .env.local 讀，不會印出來。
 *
 * 需要 .env.local：
 *   GEMINI_API_KEY=...
 *   GEMINI_MODEL=gemini-3.8-flash
 *   F8_DOCS_DIR=考卷檔案所在的資料夾（Mac 的 scripts/private/sources，gitignored；2026-12-09 從 vault 04 原文搬來）
 *
 * 執行：node scripts/f8/run.mjs          全部 18 次
 *       node scripts/f8/run.mjs --dry    只印出 prompt，不呼叫 API
 *       node scripts/f8/run.mjs --resume=<資料夾名>   只補跑那一批還沒成功的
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
const RESUME = process.argv.find(a => a.startsWith("--resume="))?.split("=")[1];
if (!KEY || !MODEL || !DOCS) {
  console.error("請確認 .env.local 有 GEMINI_API_KEY、GEMINI_MODEL、F8_DOCS_DIR");
  process.exit(1);
}

const QUESTIONS = JSON.parse(readFileSync(new URL("questions.json", HERE), "utf8"));
const RUNS = 3;

// ───────── prompt：A、B 兩組共用的部分 ─────────

const intro = (name, focus) =>
  `你是票券條款的閱讀助手。下面附上「${name}」的官方條款檔案。只根據這些檔案回答，不要用檔案以外的知識。
${focus}
題目裡給的事實（例如某個車站在哪個城市）直接當作正確。`;

const FORMAT = `請回答下列每一題。每題輸出：
- conclusion：一句話的結論。是非題優先用這幾種：可以、不可以、不包含、條款沒寫、條款沒寫清楚。題目問數值、名稱、清單或選項時，直接寫出來
- explanation：說明，包含答案成立的條件或限制
- quotes：支持答案的原文引文，逐字照抄檔案裡的句子，保留原文語言。沒有就給空陣列

用 JSON 回答，格式：{"answers":[{"id":"1","conclusion":"…","explanation":"…","quotes":["…"]}]}
每題一筆，id 照題號，22 題都要答。`;

// ───────── B 組才有：推論規則（2026-11-23 定稿，之後不改） ─────────

const RULES = `讀條款時遵守以下規則：
1. 條款列出完整清單時，沒列出的就是「不包含」，不是「沒寫」。只有「例如…等」舉例式的清單，沒列出才是「條款沒寫」
2. 每個答案都要附原文引文；找不到引文就答「條款沒寫」，不要用常識補
3. 名稱照抄原文，不翻譯、不判斷兩個名稱是不是同一個東西
4. 限制只套用在條款明寫的對象上。例如「特急列車需另購指定席」不能套到快速列車
5. 看意思不看字面。例如「自由乘坐」就是不用另外付費，不需要出現「免費」兩個字`;

function buildPrompt(ticket, group) {
  const qs = ticket.questions.map(q => `${q.id}. ${q.text}`).join("\n");
  const parts = [intro(ticket.name, ticket.focus)];
  if (group === "B") parts.push(RULES);
  parts.push(FORMAT, `題目：\n${qs}`);
  return parts.join("\n\n");
}

// ───────── 考卷檔案：PDF、圖片直接附；HTML 轉成純文字 ─────────

function htmlToText(html) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .split("\n").map(l => l.trim()).filter(Boolean).join("\n");
}

function fileParts(ticket) {
  return ticket.files.flatMap(name => {
    const path = join(DOCS, name);
    if (!existsSync(path)) throw new Error(`找不到考卷檔案：${name}`);
    const label = { text: `【檔案：${name}】` };
    const ext = extname(name).toLowerCase();
    if (ext === ".html") return [label, { text: htmlToText(readFileSync(path, "utf8")) }];
    const mime = { ".pdf": "application/pdf", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png" }[ext];
    return [label, { inline_data: { mime_type: mime, data: readFileSync(path).toString("base64") } }];
  });
}

// ───────── 呼叫 ─────────

// 503（模型忙碌）、429（超過次數上限）是暫時性的：等一下再試，最多 5 次。prompt 不變，不影響 A/B 公平性。
async function callGemini(prompt, files) {
  const waits = [20, 40, 60, 90, 120];
  for (let i = 0; ; i++) {
    try {
      return await callOnce(prompt, files);
    } catch (e) {
      // 每日額度用完（免費方案 gemini-3.8-flash 一天 20 次）：重試沒用，整批停下，留額度給明天
      if (/per day/i.test(e.message)) throw Object.assign(e, { daily: true });
      const retryable = /HTTP (503|429|500)/.test(e.message);
      if (!retryable || i >= waits.length) throw e;
      console.log(`  ${e.message.slice(0, 40)}… ${waits[i]} 秒後重試（第 ${i + 1} 次）`);
      await sleep(waits[i] * 1000);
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

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  const stamp = RESUME ?? new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const outDir = new URL(`../../.f8-runs/${stamp}/`, import.meta.url);
  if (!DRY) mkdirSync(outDir, { recursive: true });

  for (const [key, ticket] of Object.entries(QUESTIONS)) {
    const files = fileParts(ticket);
    for (const group of ["A", "B"]) {
      const prompt = buildPrompt(ticket, group);
      if (DRY) {
        console.log(`\n══════ ${key} ${group} 組 ══════\n${prompt}`);
        continue;
      }
      for (let n = 1; n <= RUNS; n++) {
        const tag = `${key}-${group}-${n}`;
        const done = new URL(`${tag}.json`, outDir);
        if (existsSync(done) && !JSON.parse(readFileSync(done, "utf8")).error) continue; // 補跑時跳過已成功的
        const started = Date.now();
        let record;
        try {
          const r = await callGemini(prompt, files);
          let parsed = null;
          try { parsed = JSON.parse(r.text); } catch { /* 批改時記為格式錯誤 */ }
          record = { tag, ticket: key, group, run: n, model: MODEL, modelVersion: r.modelVersion, usage: r.usage, ms: Date.now() - started, prompt, raw: r.text, parsed };
          console.log(`${tag}：${parsed ? `${parsed.answers?.length ?? 0} 題` : "JSON 解析失敗"}（${record.ms} ms）`);
        } catch (e) {
          record = { tag, ticket: key, group, run: n, model: MODEL, error: String(e.message ?? e), prompt };
          console.log(`${tag}：失敗 ${record.error.slice(0, 120)}`);
          if (e.daily) {
            console.log(`\n每日額度用完，停止。額度重置後執行：node scripts/f8/run.mjs --resume=${stamp}`);
            return;
          }
        }
        writeFileSync(new URL(`${tag}.json`, outDir), JSON.stringify(record, null, 2));
        await sleep(4000); // 免費方案有每分鐘次數上限
      }
    }
  }
  if (!DRY) console.log(`\n原始回答存在 .f8-runs/${stamp}/`);
}

main().catch(e => { console.error(e.message ?? e); process.exit(1); });
