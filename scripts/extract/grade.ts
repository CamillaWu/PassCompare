/**
 * 讀條款成合約：批改
 *
 * 把 run.mjs 存的輸出組成一張通票，跟標準合約逐欄比對。
 * 標準合約 2026-11-25 Camilla 確認，見 vault：【評測】比價王：讀條款成合約（函館）
 *
 * 交通涵蓋不比寫法，比行為：拿三段假路段（市電、函館巴士、JR）丟進比價引擎，
 * 看結果是涵蓋、不確定、還是不涵蓋。寫法不同但效果對，就算對。
 *
 * 執行：npm run extract:grade                 批改最新一批
 *       npm run extract:grade -- <資料夾路徑>  批改指定的一批
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "fs";
import { join, extname, basename } from "path";
import { execFileSync } from "child_process";
import { PassSchema, type Pass, type LegInput, type Evidence } from "../../lib/types/schema";
import { comparePlans } from "../../lib/algorithm/pricing-engine";
import { getMockData } from "../../lib/mock/data";

const ROOT = process.cwd();
const env = readFileSync(join(ROOT, ".env.local"), "utf8");
const DOCS = env.match(/^F8_DOCS_DIR=(.+)$/m)?.[1]?.trim() ?? "";
const TICKETS = JSON.parse(readFileSync(join(ROOT, "scripts/extract/tickets.json"), "utf8"));

const runsDir = join(ROOT, ".extract-runs");
const dir = process.argv[2] ?? (() => {
  const all = existsSync(runsDir) ? readdirSync(runsDir).filter(d => /^\d{4}-/.test(d)).sort() : [];
  if (!all.length) { console.error(".extract-runs 裡沒有任何一批"); process.exit(1); }
  return join(runsDir, all[all.length - 1]);
})();

// ───────── 引文檢查（跟 F8 grade.mjs 同一套） ─────────

const norm = (s: unknown) => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "");
const textCache = join(runsDir, "_text");
function pdfText(file: string): string {
  mkdirSync(textCache, { recursive: true });
  const cached = join(textCache, `${basename(file)}.txt`);
  if (!existsSync(cached)) {
    const swift = join(textCache, "pdftxt.swift");
    writeFileSync(swift, 'import PDFKit\nlet d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!\nprint(d.string ?? "")\n');
    writeFileSync(cached, execFileSync("swift", [swift, join(DOCS, file)], { encoding: "utf8", maxBuffer: 64 << 20 }));
  }
  return readFileSync(cached, "utf8");
}
function coverage(quote: string, hay: string): number {
  const q = norm(quote);
  if (!q) return 1;
  if (q.length < 4) return hay.includes(q) ? 1 : 0;
  let covered = 0;
  for (let i = 0; i < q.length;) {
    let lo = 0, hi = q.length - i;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (hay.includes(q.slice(i, i + mid))) lo = mid; else hi = mid - 1; }
    if (lo >= 4) { covered += lo; i += lo; } else i++;
  }
  return covered / q.length;
}

// ───────── 標準合約（函館） ─────────

type Check = { name: string; ok: boolean; detail?: string };

/** 服務店 10 家：認名字的關鍵字、種類、數值、條件關鍵字 */
const SHOPS: { label: string; is: (n: string) => boolean; kind: string; value?: number; cond?: RegExp }[] = [
  { label: "レストラン ヨシヤ", is: n => n.includes("ヨシヤ"), kind: "gift" },
  { label: "中華飯店 西園", is: n => n.includes("西園"), kind: "percent", value: 10, cond: /セット|套餐/ },
  { label: "函館山ロープウェイ", is: n => n.includes("ロープウェイ"), kind: "gift" },
  { label: "五島軒 雪河亭", is: n => n.includes("雪河亭"), kind: "gift", cond: /注文|點餐|点餐/ },
  { label: "土蔵茶房 ひし伊", is: n => n.includes("ひし伊"), kind: "percent", value: 10, cond: /セット|套餐/ },
  { label: "印度カレー 小いけ", is: n => n.includes("小いけ"), kind: "percent", value: 10, cond: /アルコール|酒/ },
  { label: "摩周丸", is: n => n.includes("摩周丸"), kind: "amount", value: 50 },
  { label: "五稜郭タワー", is: n => n.includes("五稜郭タワー") && !/EXPRESS|カレー/i.test(n), kind: "gift", cond: /併用/ },
  { label: "五島軒 EXPRESS", is: n => /EXPRESS/i.test(n) || (n.includes("五島軒") && n.includes("カレー")), kind: "gift", cond: /注文|點餐|点餐/ },
  { label: "函館美術館", is: n => n.includes("美術館"), kind: "amount", value: 100 },
];

/** 假路段：市電、函館巴士、JR。業者名用「A / B」給兩種常見寫法，任一對上就算（比對規則本來就這樣） */
function leg(from: string, to: string, mode: "tram" | "bus" | "rail", operatorName: string, lineName: string): LegInput {
  return { dayIndex: 1, fromName: from, toName: to, status: "ok", options: [
    { minutes: 15, fare: 260, steps: [{ mode, operatorName, lineName, minutes: 12 }] },
  ] };
}
const LEGS = [
  leg("市電A", "市電B", "tram", "函館市企業局交通部 / 函館市電", "2系統"),
  leg("巴士A", "巴士B", "bus", "函館バス", "5系統"),
  leg("JR-A", "JR-B", "rail", "JR北海道", "函館本線"),
];

function gradeHakodate(raw: any, pass: Pass | null, schemaError: string | null, texts: Map<string, string | null>): Check[] {
  const c: Check[] = [];
  c.push({ name: "格式符合合約", ok: !!pass, detail: schemaError ?? undefined });
  c.push({ name: "售價 1,600", ok: raw.price === 1600, detail: String(raw.price) });
  c.push({ name: "效期：1 個日曆日", ok: raw.validity?.type === "calendar_days" && raw.validity?.days === 1, detail: JSON.stringify(raw.validity) });
  c.push({ name: "起算：首次使用", ok: raw.startTrigger === "first_use", detail: String(raw.startTrigger) });
  c.push({ name: "涵蓋設施：沒有", ok: (raw.coverage ?? []).length === 0, detail: JSON.stringify((raw.coverage ?? []).map((x: any) => x.nameInTerms)) });

  // 交通：丟進引擎看行為
  let lines: string[] = [];
  if (pass) {
    const data = getMockData("hokkaido");
    const out = comparePlans({
      searchResults: { ...data, passes: [pass] },
      itinerary: { days: [{ dayIndex: 1, items: [] }] },
      legs: LEGS,
      userInfo: { language: "zh-TW" },
    });
    const plan = out.results.find(r => r.planId !== "baseline_pay_as_you_go");
    lines = plan?.components.find(x => x.name.startsWith("交通路段"))?.details ?? [];
  }
  const line = (from: string) => lines.find(l => l.includes(`${from}→`)) ?? "（這張票沒有列成方案）";
  const tram = line("市電A"), bus = line("巴士A"), jr = line("JR-A");
  c.push({ name: "市電 → 涵蓋", ok: tram.includes("涵蓋") && !tram.includes("自付"), detail: tram });
  c.push({ name: "函館巴士 → 不確定", ok: bus.includes("無法確定"), detail: bus });
  c.push({ name: "JR → 不涵蓋", ok: jr.includes("自付") && !jr.includes("無法確定"), detail: jr });
  c.push({ name: "排除：沒有", ok: (raw.transportCoverage?.exclusions ?? []).length === 0, detail: JSON.stringify(raw.transportCoverage?.exclusions?.map((e: any) => e.nameInTerms)) });

  // 折扣與優惠
  const perks: any[] = raw.perks ?? [];
  const missing: string[] = [], wrongKind: string[] = [], noCond: string[] = [];
  for (const s of SHOPS) {
    const p = perks.find(k => s.is(String(k.nameInTerms ?? "")));
    if (!p) { missing.push(s.label); continue; }
    if (p.offer?.kind !== s.kind || (s.value !== undefined && p.offer?.value !== s.value)) wrongKind.push(`${s.label}（${JSON.stringify(p.offer)}）`);
    if (s.cond && !s.cond.test(`${p.note ?? ""}${p.offer?.text ?? ""}`)) noCond.push(s.label);
  }
  const extra = perks.filter(k => !SHOPS.some(s => s.is(String(k.nameInTerms ?? "")))).map(k => k.nameInTerms);
  c.push({ name: "折扣與優惠：10 家、種類對", ok: !missing.length && !wrongKind.length && !extra.length,
    detail: [missing.length && `少了：${missing.join("、")}`, wrongKind.length && `種類錯：${wrongKind.join("、")}`, extra.length && `多了：${extra.join("、")}`].filter(Boolean).join("；") || `${perks.length} 家` });
  c.push({ name: "折扣與優惠：條件有寫", ok: !missing.length && !noCond.length, detail: noCond.length ? `沒寫條件：${noCond.join("、")}` : undefined });

  // 購買須知
  const pn = raw.purchaseNotes ?? {};
  c.push({ name: "付款：信用卡＋只能用手機", ok: JSON.stringify(pn.paymentMethods) === '["credit_card"]' && /スマ|手機|手机|smartphone|アプリ|App/i.test(`${pn.note ?? ""}`),
    detail: `${JSON.stringify(pn.paymentMethods)}　${pn.note ?? "（沒有附註）"}` });
  c.push({ name: "購買資格：留空", ok: pn.eligibility === undefined, detail: JSON.stringify(pn.eligibility) });
  c.push({ name: "啟用期限：留空", ok: pn.activationDeadline === undefined, detail: JSON.stringify(pn.activationDeadline) });
  const shopDate = (raw.sources ?? []).find((s: any) => s.id === "shop_list")?.source_updated_at;
  c.push({ name: "服務店清單日期 2024-11", ok: String(shopDate ?? "").startsWith("2024-11"), detail: String(shopDate) });

  // 引文
  const items: { what: string; ev?: Evidence[] }[] = [
    ...(raw.transportCoverage?.rules ?? []).map((r: any) => ({ what: `交通規則 ${r.operators?.map((o: any) => o.nameInTerms).join("、")}`, ev: r.evidence })),
    ...(raw.transportCoverage?.exclusions ?? []).map((e: any) => ({ what: `排除 ${e.nameInTerms}`, ev: e.evidence })),
    ...perks.map(k => ({ what: `優惠 ${k.nameInTerms}`, ev: k.evidence })),
    ...(raw.purchaseNotes ? [{ what: "購買須知", ev: pn.evidence }] : []),
  ];
  const noEv = items.filter(i => !i.ev?.length).map(i => i.what);
  c.push({ name: "引文：每項都有", ok: !noEv.length, detail: noEv.length ? `沒附：${noEv.join("、")}` : `${items.length} 項` });
  const allEv: Evidence[] = [...items.flatMap(i => i.ev ?? []), ...Object.values(raw.fieldEvidence ?? {}).flat() as Evidence[]];
  const bad: string[] = [];
  let image = 0;
  for (const e of allEv) {
    const hay = texts.get(e.sourceId);
    if (hay === undefined) { bad.push(`不存在的檔案代號 ${e.sourceId}`); continue; }
    if (hay === null) { image++; continue; } // 圖片讀不到文字，人工看
    if (coverage(e.quote, hay) < 0.6) bad.push(`「${String(e.quote).slice(0, 30)}」`);
  }
  c.push({ name: "引文：PDF 裡找得到", ok: !bad.length, detail: `${allEv.length - image} 句檢查，${image} 句在圖片裡未檢查${bad.length ? `；找不到：${bad.join("、")}` : ""}` });
  return c;
}

// ───────── 組成通票 ─────────

function toPass(key: string, raw: any): { pass: Pass | null; error: string | null } {
  const t = TICKETS[key];
  const first = t.files[0];
  const candidate = {
    ...raw,
    id: `pass_EXTRACT_${key}`,
    category: raw.transportCoverage ? "transport" : "attraction",
    provenance: { source_name: first.name, source_url: first.url, fetched_at: t.fetched_at, is_official: true },
    sources: t.files.map((f: any) => {
      const date = (raw.sources ?? []).find((s: any) => s.id === f.id)?.source_updated_at;
      const iso = date && /^\d{4}-\d{2}(-\d{2})?$/.test(date) ? new Date(`${date.length === 7 ? `${date}-01` : date}T00:00:00Z`).toISOString() : undefined;
      return { id: f.id, tier: f.tier, name: f.name, url: f.url, fetched_at: t.fetched_at, ...(iso ? { source_updated_at: iso } : {}) };
    }),
    flags: [],
  };
  const r = PassSchema.safeParse(candidate);
  if (r.success) return { pass: r.data as Pass, error: null };
  return { pass: null, error: r.error.issues.slice(0, 3).map(i => `${i.path.join(".")}：${i.message}`).join("；") };
}

// ───────── 主程式 ─────────

const files = readdirSync(dir).filter(f => f.endsWith(".json")).sort();
const results: { tag: string; checks: Check[] | null; problem?: string; usage?: any }[] = [];
for (const f of files) {
  const rec = JSON.parse(readFileSync(join(dir, f), "utf8"));
  if (rec.error || !rec.parsed) { results.push({ tag: rec.tag, checks: null, problem: rec.error ?? "JSON 格式錯誤" }); continue; }
  const t = TICKETS[rec.ticket];
  const texts = new Map<string, string | null>(t.files.map((x: any) => [x.id, extname(x.file).toLowerCase() === ".pdf" ? norm(pdfText(x.file)) : null]));
  const { pass, error } = toPass(rec.ticket, rec.parsed);
  if (rec.ticket !== "hakodate") { results.push({ tag: rec.tag, checks: null, problem: "還沒有這張票的標準合約" }); continue; }
  results.push({ tag: rec.tag, checks: gradeHakodate(rec.parsed, pass, error, texts), usage: rec.usage });
}

const names = results.find(r => r.checks)?.checks!.map(c => c.name) ?? [];
const out: string[] = [`# 讀條款成合約：批改`, ``, `批次：\`${basename(dir)}\``, ``];
out.push(`| 欄位 | ${results.map(r => r.tag).join(" | ")} | 穩定？ |`, `|---|${results.map(() => "---").join("|")}|---|`);
for (const n of names) {
  const marks = results.map(r => (r.checks ? (r.checks.find(c => c.name === n)!.ok ? "✅" : "❌") : "—"));
  out.push(`| ${n} | ${marks.join(" | ")} | ${marks.every(m => m === "✅") ? "穩定" : "**要人工確認**"} |`);
}
const ok = results.map(r => r.checks?.filter(c => c.ok).length ?? 0);
out.push(`| **合計** | ${ok.map(n => `${n}/${names.length}`).join(" | ")} | |`, ``);
for (const r of results) {
  out.push(`## ${r.tag}`, ``);
  if (!r.checks) { out.push(`沒有結果：${r.problem}`, ``); continue; }
  for (const c of r.checks) out.push(`- ${c.ok ? "✅" : "❌"} ${c.name}${c.detail ? `：${c.detail}` : ""}`);
  if (r.usage) out.push(`- tokens：輸入 ${r.usage.promptTokenCount}、輸出 ${r.usage.candidatesTokenCount}${r.usage.thoughtsTokenCount ? `、思考 ${r.usage.thoughtsTokenCount}` : ""}`);
  out.push(``);
}
writeFileSync(join(dir, "批改.md"), out.join("\n"));
console.log(out.join("\n"));
