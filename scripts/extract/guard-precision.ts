/**
 * F6 誤報率：被標「不確定」的規則裡，有幾成其實讀對了、原文也寫得清楚（2026-12-30）
 *
 * 為什麼要有：12-09 的 36%、24% 是人工數的，只留下總數，沒留每一條的答案，改了程式沒辦法重算。
 * 做法：拿存好的兩次讀取重跑現在的程式檢查，AI 核對沿用當時存下的結果（verify.json），
 * 再對 scripts/fixtures/f6-labels.json 的標準答案。不叫 AI、不花錢。
 *
 * 執行（要有 .extract-runs、scripts/private/austria-passes/runs 與原文）：npm run extract:guard-precision
 */
import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { ROOT } from "./lib";
import { checkUnits, sourceTexts, type Unit } from "./autocheck";
import { finalOf } from "./decide";
import { ITEMS } from "./pipeline";
import { wilson } from "../../lib/paste/eval-stats";

type Label = { ticket: string; field: string; has: string; label: "讀錯" | "不清楚" | "誤報"; why: string };
const GOLD: { threshold: number; runs: Record<string, string>; labels: Label[] } = JSON.parse(readFileSync(join(ROOT, "scripts/fixtures/f6-labels.json"), "utf8"));
const BASES = [".extract-runs", "scripts/private/austria-passes/runs"];

function main() {
  const rows: { ticket: string; unit: Unit; label?: Label; ai?: string }[] = [];
  const missing: string[] = [];
  const seen = new Set<Label>();
  for (const [key, run] of Object.entries(GOLD.runs)) {
    const dir = BASES.map(b => join(ROOT, b, run)).find(d => existsSync(join(d, "verify.json")));
    if (!dir) { missing.push(key); continue; }
    const json = (f: string) => JSON.parse(readFileSync(join(dir, f), "utf8"));
    const [a, b] = [json("read-1.json").parsed, json("read-2.json").parsed];
    // AI 核對存的是編號，要用當時的 units.json 換回「哪一條」，再對到現在重算的
    const old: Unit[] = json("units.json");
    const verdict = new Map<string, any>(json("verify.json").results.map((r: any) => [`${old[r.id]?.field}|${JSON.stringify(old[r.id]?.value)}`, r]));
    for (const u of checkUnits(a, b, sourceTexts(key), ITEMS)) {
      const ai = verdict.get(`${u.field}|${JSON.stringify(u.value)}`)?.supported;
      if (finalOf(u, ai) === "算進排名") continue;
      const label = GOLD.labels.find(l => l.ticket === key && l.field === u.field && u.text.includes(l.has));
      if (label) seen.add(label);
      rows.push({ ticket: key, unit: u, label, ai });
    }
  }
  for (const r of rows) console.log(`${r.label?.label ?? "❓沒批改"}｜${r.ticket}｜${r.unit.label}：${r.unit.text.slice(0, 60)}｜AI ${r.ai ?? "沒核對"}｜${r.unit.reasons.join("；").slice(0, 90)}`);
  const gone = GOLD.labels.filter(l => !seen.has(l) && !missing.includes(l.ticket));
  console.log(`\n不再問的 ${gone.length} 條：`);
  // 「讀錯」「不清楚」不見了代表少抓，比誤報更糟，所以分開標出來
  for (const l of gone) console.log(`${l.label === "誤報" ? "✅" : "⚠️ 少抓"} ${l.label}｜${l.ticket}｜${l.has || l.field}`);
  const fp = rows.filter(r => r.label?.label === "誤報").length, n = rows.length, un = rows.filter(r => !r.label).length;
  const w = wilson(fp, n);
  console.log(`\n誤報 ${fp}／${n}（${Math.round((fp / n) * 100)}%，95% 範圍 ${Math.round(w.lo * 100)}～${Math.round(w.hi * 100)}%），門檻 ${GOLD.threshold * 100}%：${un ? `有 ${un} 條沒批改，不能下結論` : fp / n <= GOLD.threshold ? "過" : "沒過"}`);
  if (missing.length) console.log(`找不到讀取紀錄：${missing.join("、")}`);
}
if (require.main === module) main();
