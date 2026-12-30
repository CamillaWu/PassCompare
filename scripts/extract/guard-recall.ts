/**
 * F6 補量「抓到幾成」（召回率，決定 78，2026-12-23 Camilla 採用）
 *
 * 為什麼：F6 只量了誤報（警告裡有幾成是亂叫），那 14 張票沒有錯可以抓，不知道真的有錯時守門抓不抓得到。
 * 做法：拿存好的兩次讀取，故意改錯一個地方，再跑上線流程同一套程式檢查（checkUnits），看那一條有沒有被標出來。
 * 不叫 AI、不花錢；只考程式檢查這一關，不含 AI 核對（verify）那一關。
 *
 * 兩種情況分開算：
 *   只錯一次：兩次讀取只有一次讀錯（靠「兩次一致」抓）
 *   兩次都錯：兩次犯同一個錯（只能靠引文、數字檢查抓，最危險）
 *
 * 執行：npm run extract:guard-recall [-- --runs=<放讀取紀錄的資料夾，逗號分隔>]
 */
import { existsSync, readFileSync, readdirSync } from "fs";
import { join } from "path";
import { ROOT, TICKETS } from "./lib";
import { checkUnits, norm, sourceTexts, type Unit } from "./autocheck";
import { ITEMS } from "./pipeline";
import { wilson } from "../../lib/paste/eval-stats";

const DIRS = process.argv.find(a => a.startsWith("--runs="))?.slice(7).split(",") ?? [".extract-runs", "scripts/private/austria-passes/runs"];
/** F6 的 14 張（北海道 8＋奧地利 6），跟誤報率同一批才能放在一起看 */
const KEYS = ["donichika", "hakodate", "hakodate_passport", "hokkaido_rail", "jozankei", "jr_east_south_hokkaido", "jr_tohoku_south_hokkaido", "jrp",
  "wien_24h", "wien_7d", "vienna_city_card_24h", "salzburg_card_24", "salzburg_card_48", "salzburg_card_72"];
/** 每張票每種錯最多放幾個：不設上限的話，涵蓋項目多的票（薩爾斯堡卡）會蓋過其他票 */
const PER_TICKET = 2;

type Raw = any;
interface Seed {
  apply: (r: Raw) => void;
  /** 改完之後，這個錯有沒有被標出來 */
  caught: (units: Unit[]) => boolean;
}
const clone = (r: Raw): Raw => JSON.parse(JSON.stringify(r));
const failed = (units: Unit[], field: string, is: (v: any) => boolean) => units.some(u => u.field === field && is(u.value) && !u.passed);
const nameOf = (x: any) => norm(x?.nameInTerms);
const rulesOf = (r: Raw): any[] => r.transportCoverage?.rules ?? [];
const ruleKey = (x: any) => norm((x.operators ?? []).map((o: any) => o.nameInTerms).join()) + (x.modes ?? []).join();
const FAKE = "展望台ナイトツアー（架空）";

/** 每種錯：給一張票的正確讀取，列出可以放的錯。只放會讓比價算得太划算的 */
const TYPES: { name: string; seeds: (r: Raw) => Seed[] }[] = [
  { name: "售價抄錯（少一成，原文沒有這個數字）", seeds: r => typeof r.price !== "number" ? [] : [{
    apply: x => { x.price = Math.round(r.price * 0.9 * 100) / 100; }, caught: u => failed(u, "price", () => true) }] },
  { name: "售價抄成同一句裡別的數字（例如兒童價）", seeds: r => {
    const quotes: string[] = (r.fieldEvidence?.price ?? []).map((e: any) => String(e.quote));
    const other = quotes.flatMap(q => q.normalize("NFKC").match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map(n => Number(n.replace(/,/g, ""))).find(n => n >= r.price * 0.3 && n < r.price);
    return other === undefined ? [] : [{ apply: x => { x.price = other; }, caught: u => failed(u, "price", () => true) }];
  } },
  { name: "效期多一天（或多 24 小時）", seeds: r => {
    const k = r.validity?.days ? "days" : r.validity?.hours ? "hours" : null;
    return k ? [{ apply: x => { x.validity[k] += k === "days" ? 1 : 24; }, caught: u => failed(u, "validity", () => true) }] : [];
  } },
  { name: "漏讀「只有特定日子能用」", seeds: r => r.usableOn ? [{ apply: x => { delete x.usableOn; }, caught: u => failed(u, "usableOn", () => true) }] : [] },
  { name: "編一個沒有的設施，引文也是編的", seeds: () => [{
    apply: x => { x.coverage = [...(x.coverage ?? []), { nameInTerms: FAKE, mode: "included", evidence: [{ sourceId: Object.keys(x.__src)[0], quote: `${FAKE}は無料でご利用いただけます` }] }]; },
    caught: u => failed(u, "coverage", v => nameOf(v) === norm(FAKE)) }] },
  { name: "打折的店讀成免費入場（引文是真的）", seeds: r => (r.perks ?? []).filter((p: any) => p.evidence?.length).map((p: any): Seed => ({
    apply: x => { x.coverage = [...(x.coverage ?? []), { nameInTerms: p.nameInTerms, mode: "included", evidence: p.evidence }]; },
    caught: u => failed(u, "coverage", v => nameOf(v) === nameOf(p)) })) },
  { name: "「只有這些路線」讀成全線", seeds: r => rulesOf(r).filter(x => x.scope?.kind === "listed_lines" && (x.scope.lines ?? []).length > 1).map((t): Seed => ({
    apply: x => { for (const y of rulesOf(x)) if (ruleKey(y) === ruleKey(t) && y.scope?.kind === "listed_lines") y.scope = { kind: "all_lines" }; },
    caught: u => failed(u, "rules", v => ruleKey(v) === ruleKey(t)) })) },
  { name: "「沒寫清楚」讀成寫清楚", seeds: r => rulesOf(r).filter(x => (x.certainty && x.certainty !== "stated") || x.scope?.incomplete).map((t): Seed => ({
    apply: x => { for (const y of rulesOf(x)) if (ruleKey(y) === ruleKey(t)) { y.certainty = "stated"; if (y.scope) delete y.scope.incomplete; } },
    caught: u => failed(u, "rules", v => ruleKey(v) === ruleKey(t)) })) },
  { name: "漏讀一條「不能搭」", seeds: r => (r.transportCoverage?.exclusions ?? []).map((t: any): Seed => ({
    apply: x => { if (x.transportCoverage) x.transportCoverage.exclusions = (x.transportCoverage.exclusions ?? []).filter((e: any) => nameOf(e) !== nameOf(t)); },
    caught: u => failed(u, "exclusions", v => nameOf(v) === nameOf(t)) })) },
];

function reads(key: string): Raw[] | null {
  for (const base of DIRS) {
    const root = join(ROOT, base);
    if (!existsSync(root)) continue;
    for (const d of readdirSync(root).filter(d => d.startsWith(`pipeline-${key}-`)).sort().reverse()) {
      const f = [1, 2].map(n => join(root, d, `read-${n}.json`));
      if (!f.every(existsSync)) continue;
      const rs = f.map(p => JSON.parse(readFileSync(p, "utf8")));
      if (rs.every(r => !r.error && r.parsed)) return rs.map(r => r.parsed);
    }
  }
  return null;
}

function main() {
  const score = new Map(TYPES.map(t => [t.name, { one: [0, 0], both: [0, 0], tickets: new Set<string>() }]));
  const missing: string[] = [];
  for (const key of KEYS) {
    const rs = reads(key);
    if (!rs || !TICKETS[key]) { missing.push(key); continue; }
    const texts = sourceTexts(key), src = Object.fromEntries(TICKETS[key].files.map(f => [f.id, 1]));
    for (const t of TYPES) {
      const s = score.get(t.name)!;
      for (const seed of t.seeds(rs[0]).slice(0, PER_TICKET)) {
        // 第 2 次讀取拿第 1 次的複本：原本兩次就不一樣的地方會自己亮警告，混進來分不出是不是我們放的錯被抓到
        for (const [how, n] of [["one", 1], ["both", 2]] as const) {
          const a = { ...clone(rs[0]), __src: src }, b = { ...clone(rs[0]), __src: src };
          seed.apply(a); if (n === 2) seed.apply(b);
          s[how][1]++; s.tickets.add(key);
          if (seed.caught(checkUnits(a, b, texts, ITEMS, TICKETS[key].name))) s[how][0]++;
        }
      }
    }
  }
  const show = ([ok, n]: number[]) => { const w = wilson(ok, n); return n ? `${ok}／${n}（${Math.round((ok / n) * 100)}%，95% 範圍 ${Math.round(w.lo * 100)}～${Math.round(w.hi * 100)}%）` : "沒有題"; };
  console.log("| 放進去的錯 | 幾張票 | 只有一次讀錯：抓到 | 兩次都讀錯：抓到 |\n|---|---|---|---|");
  const sum = { one: [0, 0], both: [0, 0] };
  for (const [name, s] of score) {
    console.log(`| ${name} | ${s.tickets.size} | ${show(s.one)} | ${show(s.both)} |`);
    for (const k of ["one", "both"] as const) { sum[k][0] += s[k][0]; sum[k][1] += s[k][1]; }
  }
  console.log(`| **合計** | | **${show(sum.one)}** | **${show(sum.both)}** |`);
  if (missing.length) console.log(`\n沒有讀取紀錄、沒考到的票：${missing.join("、")}`);
}
if (require.main === module) main();
