/**
 * 讀條款成合約：實驗（跑 3 次對答案）
 *
 * 讓 Gemini 讀一張票的官方條款，照資料契約 v3.3 輸出 JSON（附原文引文），存原始輸出；
 * 對答案是 grade.ts。設計見 vault：【評測】比價王：讀條款成合約（函館）、（首爾）。
 * 實驗只讀一次、不重寫，看的是 AI 本身的表現；上線流程是 pipeline.ts。
 *
 * 執行：npm run extract -- hakodate         跑 3 次
 *       npm run extract -- hakodate --dry   只印 prompt
 */
import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { ROOT, MODEL, RUNS, TICKETS, buildPrompt, readTicket, requireEnv } from "./lib";


async function main() {
  const key = process.argv.slice(2).find(a => !a.startsWith("--"));
  if (!key || !TICKETS[key]) {
    console.error(`用法：npm run extract -- <票>，可選：${Object.keys(TICKETS).join("、")}`);
    process.exit(1);
  }
  if (process.argv.includes("--dry")) {
    console.log(buildPrompt(TICKETS[key]));
    return;
  }
  requireEnv();
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const outDir = join(ROOT, ".extract-runs", stamp);
  mkdirSync(outDir, { recursive: true });
  for (let n = 1; n <= RUNS; n++) {
    const tag = `${key}-${n}`;
    const started = Date.now();
    let record: any;
    try {
      const r = await readTicket(key, 0);
      const a = r.attempts[0];
      record = { tag, ticket: key, run: n, model: MODEL, modelVersion: r.modelVersion, usage: a.usage, ms: Date.now() - started, prompt: r.prompt, raw: a.raw, parsed: r.parsed };
      console.log(`${tag}：${r.parsed ? "完成" : "JSON 解析失敗"}（${record.ms} ms）`);
    } catch (e: any) {
      record = { tag, ticket: key, run: n, model: MODEL, error: String(e.message ?? e) };
      console.log(`${tag}：失敗 ${record.error.slice(0, 120)}`);
    }
    writeFileSync(join(outDir, `${tag}.json`), JSON.stringify(record, null, 2));
    // --no-retry：一次失敗就整批停，不讓後面的次數也撞同一個忙碌的伺服器（2026-11-26 首爾兩次都 503）
    if (record.error && process.argv.includes("--no-retry")) { console.log("--no-retry：失敗就停，剩下的次數不跑"); break; }
  }
  console.log(`\n輸出在 .extract-runs/${stamp}/，批改：npm run extract:grade`);
}

main();
