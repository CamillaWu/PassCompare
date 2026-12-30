/**
 * 讀行程評測的分數怎麼看（功能規格規則 1.16、決定 78）。不叫 AI、不打 Google：只讀 paste-itinerary-eval.mjs 存好的結果檔。
 *
 *   npm run paste-metrics -- <結果檔>                      一次考試：精確率、召回率、AI 讀對字、Google 找對，都附 95% 範圍
 *   npm run paste-metrics -- --vs <現在的模型> <新模型>     逐題配對比較（兩個檔都有的題目才比）
 *   npm run paste-metrics -- --passk <檔1> <檔2> <檔3>     同一個模型跑好幾次，每次都對的比例
 *   npm run paste-metrics -- --formal <結果檔>…            正式考卷（--set=blind）及格沒有：整組九成、單份底線、切錯天、放對天、先後順序，分三欄列
 *   加 --only=A,C 只看某幾題；F12 的檔案放在 file-import/ 底下，會自動用那一份標準答案
 *
 * 會印出地點名稱（私人行程），輸出只給 Camilla 看，不要貼進倉庫
 */
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { nameMatches, nothingScheduled, pairedCompare, passAll, scoreDays, scoreOrder, wilson, maxMistakes, type ItemResult, type Placed } from "../lib/paste/eval-stats";
import { DAY_RATE, DOC_FLOOR, GROUP_FROM, PASS_RATE } from "../lib/paste/model-exam";
import { PROMPT_EXAMS, scoreDiff } from "./prompt-exams";

type GoldenItem = { day: number; label: string; q?: string[]; scored?: boolean };
/** realExtra：標準答案沒列、但 Camilla 看過說「是真的地點」的多讀，不算讀錯 */
type Golden = Record<string, { days: number; items: GoldenItem[]; realExtra?: string[] }>;
type AiItem = { text: string; searchName?: string | null; type: string; optional?: boolean };
type RunCase = { id: string; ai: { undated?: boolean; days: { day: number; items: AiItem[] }[] }; byName: { rows: { day: number; label: string; scored: boolean; found: boolean; col?: string; altDays?: number[]; aiDay?: number; aiIndex?: number; byNameOnly?: boolean; noOrder?: boolean }[]; extra: { day: number; text: string; query: string }[] } };

const args = process.argv.slice(2);
const only = args.find(a => a.startsWith("--only="))?.slice(7).split(",");
const files = args.filter(a => !a.startsWith("--"));
const goldenId = (dir: string, id: string) => {
  // 文字題目 1～4 是同一份行程換格式，共用標準答案「01」；F12 的對照在 cases.json
  if (dir.endsWith("file-import") || dir.endsWith("blind") || dir.endsWith("paste-dev")) return (JSON.parse(readFileSync(join(dir, "cases.json"), "utf8")) as { id: string; golden: string }[]).find(c => c.id === id)!.golden;
  return ["1", "2", "3", "4"].includes(id) ? "01" : id;
};

function load(file: string) {
  const dir = dirname(file);
  const golden = JSON.parse(readFileSync(join(dir, "golden.json"), "utf8")) as Golden;
  const cases = (JSON.parse(readFileSync(file, "utf8")) as RunCase[]).filter(c => c.byName && (!only || only.includes(c.id)));
  const items: ItemResult[] = [], read = new Set<string>(), unlisted: string[] = [];
  let missed = 0, real = 0;
  for (const c of cases) {
    const g = golden[goldenId(dir, c.id)];
    const accepted = (i: number) => [g.items[i].label, ...(g.items[i].q ?? [])];
    c.byName.rows.forEach((r, i) => {
      if (!r.scored) return;
      const day = c.ai.days.find(d => d.day === r.day)?.items ?? [];
      const key = `${c.id}-${i}`;
      // 拿去搜 Google 的是 searchName，所以只看它對不對。原文抄對、搜尋名稱寫錯（筒倉展望台搜「積丹」）是 AI 的錯，不能怪搜尋
      items.push({ key, label: r.label, ok: r.found, nameOk: r.found || day.some(it => nameMatches([it.searchName ?? it.text], accepted(i))) });
      if (day.some(it => nameMatches([it.text], accepted(i)))) read.add(key);
    });
    for (const x of c.byName.extra) {
      const hit = g.items.findIndex((_, i) => nameMatches([x.text, x.query], accepted(i)));
      // 名稱對得上標準答案：AI 讀到的是真的地點（只是沒找對，或同一個地點又列一次），不是無中生有
      if (hit >= 0) { if (!c.byName.rows[hit].found) missed++; else real++; }
      else if ((g.realExtra ?? []).some(n => nameMatches([x.text, x.query], [n]))) real++;
      else unlisted.push(`${c.id} 第 ${x.day} 天「${x.text}」搜「${x.query}」`);
    }
  }
  return { file, ids: cases.map(c => c.id), items, read, unlisted, missed, real };
}

const line = (ok: number, total: number) => {
  const w = wilson(ok, total);
  return `${ok}／${total}（${total ? ((ok / total) * 100).toFixed(1) : "—"}%，95% 範圍 ${(w.lo * 100).toFixed(0)}%～${(w.hi * 100).toFixed(0)}%）`;
};

function one(r: ReturnType<typeof load>) {
  const ok = r.items.filter(x => x.ok).length, name = r.items.filter(x => x.nameOk).length;
  console.log(`\n══ ${r.file.split("/").pop()}（題目 ${r.ids.join("、")}）`);
  console.log(`  召回率（讀到而且找對） ${line(ok, r.items.length)}`);
  console.log(`    ├ AI 給的名稱對       ${line(name, r.items.length)}`);
  console.log(`    └ Google 找對地點     ${line(ok, name)}`);
  for (const x of r.items.filter(x => !x.ok)) console.log(`      ✗ ${x.key} ${x.label}：${x.nameOk ? "AI 名稱對，搜尋找錯" : r.read.has(x.key) ? "AI 有讀到，但給的搜尋名稱不對" : "AI 沒讀到，或原文寫法對不上"}`);
  // 沒列的還沒有人看過是不是真的地點，全當讀錯＝最低可能的精確率
  const listed = ok + r.missed + r.real;
  console.log(`  精確率（讀出來的景點是真的地點），最低 ${line(listed, listed + r.unlisted.length)}；標準答案沒列、要人看的 ${r.unlisted.length} 個`);
  for (const u of r.unlisted) console.log(`      ？ ${u}`);
}

/**
 * 正式考卷及格沒有（決定 89～91、133）。結果檔沒有日期，這裡一律用新門檻判；2026-12-30 的四次照舊門檻記過了，不要拿來重判。
 * 分天算分時一個模型會有好幾個結果檔，全部一起給；同一題出現兩次就停下來，不然會重複計算
 */
function formal(paths: string[]) {
  type Meta = { id: string; golden: string; group: "text" | "files" };
  const dir = dirname(paths[0]);
  const golden = JSON.parse(readFileSync(join(dir, "golden.json"), "utf8")) as Golden;
  const metas = JSON.parse(readFileSync(join(dir, "cases.json"), "utf8")) as Meta[];
  const runs = paths.flatMap(f => JSON.parse(readFileSync(f, "utf8")) as RunCase[]).filter(c => c.byName);
  const twice = runs.map(r => r.id).filter((id, i, a) => a.indexOf(id) !== i);
  if (twice.length) throw new Error(`題目 ${twice.join("、")} 在不只一個檔案裡`);
  const pc = (a: number, b: number) => (b ? `${a}／${b}（${((a / b) * 100).toFixed(1)}%）` : "—");
  const missing = metas.filter(m => !runs.some(r => r.id === m.id)).map(m => m.id);
  if (missing.length) console.log(`還沒考或還沒算分：${missing.join("、")}（下面不是完整成績）`);
  for (const group of ["text", "files"] as const) {
    const t = { ok: 0, total: 0, day: 0, dayTotal: 0, order: 0, orderTotal: 0, broken: 0, worst: 1, byName: 0 };
    const cols = new Map<string, { ok: number; total: number }>();
    console.log(`\n══ ${group === "text" ? "文字" : "截圖／PDF"}`);
    for (const m of metas.filter(x => x.group === group)) {
      const run = runs.find(r => r.id === m.id);
      if (!run) continue;
      const rows = run.byName.rows.filter(r => r.scored);
      if (!rows.length) {
        // 貼的不是行程：讀出 0 個，或全部放「還沒排」才對（規則 1.10、1.16，決定 98）
        const n = run.ai.days.reduce((a, d) => a + d.items.length, 0);
        t.worst = Math.min(t.worst, nothingScheduled(run.ai) ? 1 : 0);
        console.log(`  ${m.id}（不是行程）：讀出 ${n} 個項目，${!n ? "✓" : nothingScheduled(run.ai) ? "全部放還沒排 ✓" : "✗ 有地點排進某天"}`);
        continue;
      }
      const found = rows.filter(r => r.found);
      const placed: Placed[] = found.map(r => ({ goldDay: r.altDays?.includes(r.aiDay!) ? r.aiDay! : r.day, aiDay: r.aiDay!, aiIndex: r.aiIndex! }));
      const d = scoreDays(placed, golden[m.golden].days, run.ai.days.length), o = scoreOrder(placed.filter((_, i) => !found[i].noOrder), d.shift);
      const rate = found.length / rows.length;
      t.ok += found.length; t.total += rows.length; t.day += d.ok; t.dayTotal += d.total; t.order += o.ok; t.orderTotal += o.total;
      t.broken += d.broken.length ? 1 : 0; t.byName += found.filter(r => r.byNameOnly).length; t.worst = Math.min(t.worst, rate);
      for (const r of rows) { const c = cols.get(r.col ?? "?") ?? { ok: 0, total: 0 }; c.total++; if (r.found) c.ok++; cols.set(r.col ?? "?", c); }
      console.log(`  ${m.id}：讀對 ${pc(found.length, rows.length)}${rate < DOC_FLOOR ? " ✗ 低於八成" : rate < PASS_RATE ? " △ 沒到九成，要 Camilla 看" : ""}，放對天 ${pc(d.ok, d.total)}，先後 ${pc(o.ok, o.total)}${d.broken.length ? `　✗ ${d.broken.join("；")}` : ""}`);
    }
    if (!t.total) continue;
    console.log(`  三欄：${[...cols].map(([k, v]) => `${k} ${pc(v.ok, v.total)}`).join("、")}`);
    // 原文沒寫先後的（例如只在「午餐」欄寫店名）標 noOrder，不算順序
    if (t.byName) console.log(`  其中 ${t.byName} 個車站、機場或連鎖店是靠名稱對上的：AI 讀對了，但程式沒在那天的城市找到同一個地點`);
    console.log(`  合計：讀對 ${line(t.ok, t.total)}；放對天 ${pc(t.day, t.dayTotal)}；先後順序 ${pc(t.order, t.orderTotal)}（不設門檻）`);
    const allowed = maxMistakes(t.total, 1 - PASS_RATE), wrong = t.total - t.ok, look = t.worst >= DOC_FLOOR && t.worst < PASS_RATE;
    console.log(`  整組錯 ${wrong} 個，最多可以錯 ${Math.max(0, allowed)} 個（${GROUP_FROM} 起的考試用這條，之前的不重判）`);
    const bad = [wrong > allowed && "整組錯太多", t.worst < DOC_FLOOR && "有一份低於八成", t.broken > 0 && `${t.broken} 份切錯天`, t.day / t.dayTotal < DAY_RATE && "放對天沒到 95%"].filter(Boolean);
    console.log(`  ${bad.length ? `✗ 沒過：${bad.join("、")}` : missing.length ? "目前都過，等全部考完再下結論" : look ? "△ 有單份沒到九成，Camilla 看過錯在哪、寫下理由才算過（lowDocReviewed）" : "✓ 過（換模型還要跟現在的模型比，用 --vs）"}`);
    // 沒考完就比會把沒考的當成沒錯，所以考齊才列（規則 1.20）
    const last = PROMPT_EXAMS.find(e => e.id === "paste")!.runs.slice(-1)[0];
    if (!missing.length) console.log(`  跟上一筆紀錄比（${last.date}，${last.model}，提示詞 ${last.prompt}）：${scoreDiff(last.scores, [{ name: group === "text" ? "文字" : "截圖／PDF", ok: t.ok, total: t.total }])[0]}`);
    console.log(`  寫進考過試的清單：${JSON.stringify({ ok: t.ok, total: t.total, worstDoc: +t.worst.toFixed(4), rightDay: { ok: t.day, total: t.dayTotal }, brokenDays: t.broken })}`);
  }
}

if (args.includes("--formal") && files.length) { formal(files); process.exit(0); }
if (!files.length) { console.log("用法：npm run paste-metrics -- [--formal｜--vs｜--passk] <結果檔>…"); process.exit(1); }
const runs = files.map(load);
runs.forEach(one);
if (args.includes("--vs")) {
  if (runs.length !== 2) throw new Error("--vs 要剛好兩個檔：現在的模型、新模型");
  const common = new Set(runs[0].ids.filter(id => runs[1].ids.includes(id)));
  const [a, b] = runs.map(r => r.items.filter(x => common.has(x.key.split("-")[0])));
  const p = pairedCompare(a, b), drop = (p.onlyA.length - p.onlyB.length) / a.length * 100;
  console.log(`\n══ 逐題配對（題目 ${[...common].join("、")}，${a.length} 個地點）`);
  console.log(`  都對 ${p.both}、都錯 ${p.neither}；只有現在的對 ${p.onlyA.length}、只有新的對 ${p.onlyB.length}`);
  for (const x of p.onlyA) console.log(`    現在對、新的錯：${x}`);
  for (const x of p.onlyB) console.log(`    現在錯、新的對：${x}`);
  console.log(`  新的少 ${drop.toFixed(1)} 點。兩個其實一樣好時，靠運氣也會差這麼多的機率 ${(p.p * 100).toFixed(0)}%`);
}
if (args.includes("--passk")) {
  const k = passAll(runs.map(r => r.items));
  console.log(`\n══ ${runs.length} 次都對 ${line(k.ok, k.total)}`);
  for (const x of k.unstable) console.log(`    時好時壞：${x}`);
}
