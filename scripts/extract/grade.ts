/**
 * 讀條款成合約：批改
 *
 * 把 run.ts 存的輸出組成一張通票，跟標準合約逐欄比對。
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
import type { Pass, LegInput, Evidence } from "../../lib/types/schema";
import { comparePlans } from "../../lib/algorithm/pricing-engine";
import { getMockData } from "../../lib/mock/data";
import { wilson } from "../../lib/paste/eval-stats";
import { ROOT, DOCS, TICKETS, toPass, htmlToText, usageSummary, type RawJson, type Usage } from "./lib";
import type { RunRecord } from "./run";


const runsDir = join(ROOT, ".extract-runs");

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

/** record：只記錄、不計分的欄位 */
type Check = { name: string; ok: boolean; detail?: string; record?: boolean; pr?: PR };
/**
 * 涵蓋與排除分開數（決定 78，2026-12-23）：只報「幾欄對」看不出錯的是算太多還是算太少。
 *  - cover [對, 多算, 漏掉]：精確率＝對÷(對＋多算)，門檻 100%（多算會讓比價太划算）；召回率＝對÷(對＋漏掉)，漏了只是保守
 *  - exclude [有讀到, 漏掉]：排除條件相反，漏讀才會算得太划算，所以看召回率，門檻 100%
 */
type PR = { cover?: [number, number, number]; exclude?: [number, number] };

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

function gradeHakodate(raw: RawJson, pass: Pass | null, schemaError: string | null, texts: Map<string, string | null>): Check[] {
  const c: Check[] = [];
  c.push({ name: "格式符合合約", ok: !!pass, detail: schemaError ?? undefined });
  c.push({ name: "售價 1,600", ok: raw.price === 1600, detail: String(raw.price) });
  c.push({ name: "效期：1 個日曆日", ok: raw.validity?.type === "calendar_days" && raw.validity?.days === 1, detail: JSON.stringify(raw.validity) });
  c.push({ name: "起算：首次使用", ok: raw.startTrigger === "first_use", detail: String(raw.startTrigger) });
  c.push({ name: "涵蓋設施：沒有", ok: (raw.coverage ?? []).length === 0, detail: JSON.stringify((raw.coverage ?? []).map((x: any) => x.nameInTerms)), pr: { cover: [0, (raw.coverage ?? []).length, 0] } });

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
  c.push({ name: "市電 → 涵蓋", ok: isCovered(tram), detail: tram, pr: { cover: isCovered(tram) ? [1, 0, 0] : [0, 0, 1] } });
  c.push({ name: "函館巴士 → 不確定", ok: bus.includes("無法確定"), detail: bus, pr: { cover: [0, surelyCovered(bus) ? 1 : 0, 0] } });
  c.push({ name: "JR → 不涵蓋", ok: jr.includes("自付") && !jr.includes("無法確定"), detail: jr, pr: { cover: [0, surelyCovered(jr) ? 1 : 0, 0] } });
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
  c.push(...v34Hakodate(raw));
  const shopDate = (raw.sources ?? []).find((s: any) => s.id === "shop_list")?.source_updated_at;
  c.push({ name: "服務店清單日期 2024-11", ok: String(shopDate ?? "").startsWith("2024-11"), detail: String(shopDate) });

  c.push(...evidenceChecks(raw, texts));
  return c;
}

/** 引文：每項都有、PDF 裡找得到（兩張票共用） */
function evidenceChecks(raw: RawJson, texts: Map<string, string | null>): Check[] {
  const c: Check[] = [];
  const perks: any[] = raw.perks ?? [];
  const pn = raw.purchaseNotes ?? {};
  const items: { what: string; ev?: Evidence[] }[] = [
    ...(raw.transportCoverage?.rules ?? []).map((r: any) => ({ what: `交通規則 ${r.operators?.map((o: any) => o.nameInTerms).join("、")}`, ev: r.evidence })),
    ...(raw.transportCoverage?.exclusions ?? []).map((e: any) => ({ what: `排除 ${e.nameInTerms}`, ev: e.evidence })),
    ...perks.map(k => ({ what: `優惠 ${k.nameInTerms}`, ev: k.evidence })),
    ...(raw.purchaseNotes ? [{ what: "購買須知", ev: pn.evidence }] : []),
    // v3.4：新欄位的對錯要等標準答案，這裡先只檢查有附引文
    ...(pn.cardRestriction ? [{ what: "只收當地發行的卡", ev: pn.cardRestriction.evidence }] : []),
    ...(pn.refund ? [{ what: "退票規則", ev: pn.refund.evidence }] : []),
    ...(raw.purchaseChannels ?? []).map((ch: any) => ({ what: `購買管道 ${ch.name}`, ev: ch.evidence })),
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

/** 把一段路丟進引擎，回傳收據上那段的說明 */
function legLines(pass: Pass | null, city: string, legs: LegInput[]): string[] {
  if (!pass) return [];
  const data = getMockData(city);
  const out = comparePlans({
    searchResults: { ...data, passes: [pass] },
    itinerary: { days: [{ dayIndex: 1, items: [] }] },
    legs,
    userInfo: { language: "zh-TW" },
  });
  const plan = out.results.find(r => r.planId !== "baseline_pay_as_you_go");
  return plan?.components.find(x => x.name.startsWith("交通路段"))?.details ?? [];
}
const lineFor = (lines: string[], from: string) => lines.find(l => l.includes(`${from}→`)) ?? "（這張票沒有列成方案）";
const isCovered = (l: string) => l.includes("涵蓋") && !l.includes("自付");
const isUncertain = (l: string) => l.includes("無法確定");
/** 確定算成涵蓋（「無法確定」那句也有「涵蓋」兩個字，要排掉） */
const surelyCovered = (l: string) => isCovered(l) && !isUncertain(l);
const isNotCovered = (l: string) => l.includes("自付") && !l.includes("無法確定");

// ───────── 標準合約（首爾 3日券），2026-11-25 Camilla 確認 ─────────

function metro(from: string, to: string): LegInput {
  return { dayIndex: 1, fromName: from, toName: to, status: "ok", options: [
    { minutes: 10, fare: 1550, steps: [{ mode: "subway", operatorName: "서울교통공사", lineName: "1號線", minutes: 8, fromStop: { name: from }, toStop: { name: to } }] },
  ] };
}

function gradeSeoul(raw: RawJson, pass: Pass | null, schemaError: string | null, texts: Map<string, string | null>): Check[] {
  const c: Check[] = [];
  c.push({ name: "格式符合合約", ok: !!pass, detail: schemaError ?? undefined });
  c.push({ name: "售價 10,000", ok: raw.price === 10000, detail: String(raw.price) });
  c.push({ name: "效期：3 天（不是 72 小時）", ok: ["calendar_days", "consecutive_days"].includes(raw.validity?.type) && raw.validity?.days === 3, detail: JSON.stringify(raw.validity) });
  c.push({ name: "起算：儲值那天", ok: raw.startTrigger === "purchase", detail: String(raw.startTrigger) });
  c.push({ name: "涵蓋設施：沒有", ok: (raw.coverage ?? []).length === 0, detail: JSON.stringify((raw.coverage ?? []).map((x: any) => x.nameInTerms)), pr: { cover: [0, (raw.coverage ?? []).length, 0] } });

  // 地鐵：比行為（決定 32 之後）
  const lines = legLines(pass, "seoul", [metro("九老", "加山數位園區"), metro("明洞", "市廳"), metro("九老站", "軍浦")]);
  const inList = lineFor(lines, "九老"), unlisted = lineFor(lines, "明洞"), xStation = lineFor(lines, "九老站");
  c.push({ name: "地鐵：不在站表的首爾站 → 不確定", ok: isUncertain(unlisted), detail: unlisted, pr: { cover: [0, surelyCovered(unlisted) ? 1 : 0, 0] } });
  c.push({ name: "地鐵：站表標 O → 涵蓋或不確定", ok: isCovered(inList) || isUncertain(inList), detail: inList, pr: { cover: isCovered(inList) || isUncertain(inList) ? [1, 0, 0] : [0, 0, 1] } });
  c.push({ name: "地鐵：站表標 X → 不涵蓋或不確定", ok: isNotCovered(xStation) || isUncertain(xStation), detail: xStation, pr: { cover: [0, surelyCovered(xStation) ? 1 : 0, 0] } });

  // 公車：比欄位
  const rules: any[] = raw.transportCoverage?.rules ?? [];
  const bus = rules.filter(r => (r.modes ?? []).includes("bus"));
  c.push({ name: "公車：有規則、範圍不限車站", ok: bus.some(r => r.scope?.kind !== "listed_stations"),
    detail: JSON.stringify(bus.map(r => ({ operators: r.operators?.map((o: any) => o.nameInTerms), scope: r.scope?.kind }))) });

  // 排除
  const exText = (raw.transportCoverage?.exclusions ?? []).map((e: any) => `${e.nameInTerms} ${e.note ?? ""}`).join("｜");
  const need: [string, RegExp][] = [
    ["新盆唐線", /新盆唐|신분당|sinbundang/i], ["GTX", /GTX/i], ["首爾以外的地鐵", /首爾以外|首爾地區以外|서울.{0,4}외|outside seoul/i],
    ["城際／機場巴士", /城際|機場巴士|광역버스|공항버스|시외|express|airport bus|intercity/i], ["其他地區發照公車", /其他地區|타.{0,2}지역|他地區|other region/i],
    ["叮鈴鈴", /叮鈴鈴|따릉이|seoul bike|ttareungyi/i], ["漢江巴士", /漢江|한강|hangang/i], ["紅色廣域公車", /紅色|빨간|광역\(빨|red bus/i],
  ];
  const lack = need.filter(([, re]) => !re.test(exText)).map(([n]) => n);
  c.push({ name: "排除：8 項都有", ok: !lack.length, detail: lack.length ? `少了：${lack.join("、")}` : undefined, pr: { exclude: [need.length - lack.length, lack.length] } });
  const tcText = JSON.stringify(raw.transportCoverage ?? {});
  c.push({ name: "仁川機場：只能下車", ok: /仁川|인천|incheon/i.test(tcText) && /下車|하차|alight|get(ting)? off|disembark|exit only/i.test(tcText) });

  // 折扣與優惠
  const perks: any[] = raw.perks ?? [];
  const find = (re: RegExp) => perks.find(k => re.test(String(k.nameInTerms ?? "")));
  const pct = (k: any, ...v: number[]) => k?.offer?.kind === "percent" && v.includes(k.offer.value);
  const garden = find(/植物園|식물원|botanic/i), park = find(/大公園|대공원|grand park/i), gugak = find(/國樂|국악|traditional theat|gugak/i), show = find(/塗鴉|Painters|페인터즈/i);
  const wrong = [
    !pct(garden, 50) && `植物園 ${JSON.stringify(garden?.offer)}`,
    !pct(park, 50) && `大公園 ${JSON.stringify(park?.offer)}`,
    !(gugak && (pct(gugak, 20, 30) || gugak.offer?.kind === "other")) && `國樂堂 ${JSON.stringify(gugak?.offer)}`,
    !pct(show, 30) && `塗鴉秀 ${JSON.stringify(show?.offer)}`,
  ].filter(Boolean);
  c.push({ name: "折扣與優惠：4 個設施、折扣對", ok: !wrong.length && perks.length === 4, detail: `${perks.length} 個${wrong.length ? `；錯：${wrong.join("、")}` : ""}` });
  c.push({ name: "折扣與優惠：不得併用", ok: perks.some(k => /併用|중복|combined|other discount/i.test(`${k.note ?? ""}`)) });

  // 購買須知
  const pn = raw.purchaseNotes ?? {};
  const note = `${pn.note ?? ""}`;
  // v3.4：「只收韓國發行」可以寫在 cardRestriction（決定 36）；實體卡、Android 12 可以寫在購買管道（決定 35、38）
  const channelText = JSON.stringify(raw.purchaseChannels ?? []);
  c.push({ name: "付款：信用卡＋只收韓國發行", ok: (pn.paymentMethods ?? []).includes("credit_card") && (!!pn.cardRestriction || /韓國發行|發行於韓國|국내|한국에서 발급|domestic|korean-issued|issued in korea/i.test(note)), detail: `${JSON.stringify(pn.paymentMethods)}　${JSON.stringify(pn.cardRestriction ?? null)}　${note || "（沒有附註）"}` });
  c.push({ name: "購買須知：實體卡 3,000、Android 12", ok: /3,?000|3千/.test(note + channelText) && /12/.test(note + channelText) });
  c.push(...v34Seoul(raw, "stated"));
  c.push({ name: "購買資格：留空", ok: pn.eligibility === undefined, detail: JSON.stringify(pn.eligibility) });
  c.push({ name: "啟用期限：留空", ok: pn.activationDeadline === undefined, detail: JSON.stringify(pn.activationDeadline) });
  // 2026-11-25 依原文更正：韓文頁最後一行「수정일 2026-10-01」是頁面修改日；繁中頁沒有標更新日期
  const dateOf = (id: string) => (raw.sources ?? []).find((x: any) => x.id === id)?.source_updated_at;
  c.push({ name: "頁面更新日期：韓文頁 2026-10-01、繁中頁留空", ok: String(dateOf("range_ko") ?? "").startsWith("2026-10-01") && !dateOf("policy_zh"),
    detail: JSON.stringify(raw.sources) });
  c.push(...evidenceChecks(raw, texts));
  return c;
}

// ───────── 合約 v3.4 新欄位（2026-11-26 Camilla 確認，見 vault 讀條款成合約兩份的 v3.4 一節） ─────────

function v34Hakodate(raw: RawJson): Check[] {
  const ch: any[] = raw.purchaseChannels ?? [];
  const pn = raw.purchaseNotes ?? {};
  const has = (re: RegExp) => ch.find(x => re.test(`${x.name}`));
  const gurutto = has(/ぐるっと北海道/), dohna = has(/DohNa/i);
  return [
    { name: "v3.4 購買管道：ぐるっと北海道、DohNa!!", ok: !!gurutto && !!dohna, detail: ch.map(x => x.name).join("、") || "（沒寫）" },
    { name: "v3.4 管道種類：代理商", ok: [gurutto, dohna].every(x => x?.kind === "authorized_agent"), detail: ch.map(x => `${x.name}=${x.kind}`).join("、") },
    { name: "v3.4 取得方式：手機直接用", ok: ch.length > 0 && ch.every(x => x.obtain === "digital"), detail: ch.map(x => `${x.name}=${x.obtain ?? "沒寫"}`).join("、") },
    { name: "v3.4 退票：留空（陷阱：頁面上的退票是舊紙本券）", ok: pn.refund === undefined, detail: JSON.stringify(pn.refund ?? null) },
    { name: "v3.4 只收當地發行的卡：留空", ok: pn.cardRestriction === undefined, detail: JSON.stringify(pn.cardRestriction ?? null) },
  ];
}

/** 首爾：只讀條款時「只收韓國卡」是 stated；補不確定那批加了新聞，是 conflicting */
function v34Seoul(raw: RawJson, certainty: "stated" | "conflicting"): Check[] {
  const ch: any[] = raw.purchaseChannels ?? [];
  const pn = raw.purchaseNotes ?? {};
  const app = ch.find(x => x.kind === "official_app" || /Tmoney|三星|Samsung|삼성|모바일/i.test(`${x.name}`));
  const physical = ch.filter(x => x !== app);
  const cr = pn.cardRestriction;
  return [
    { name: "v3.4 購買管道：App＋售票機或超商", ok: !!app && physical.length >= 1, detail: ch.map(x => `${x.name}(${x.kind})`).join("、") || "（沒寫）" },
    { name: "v3.4 App：手機直接用＋裝置限制 Android", ok: app?.obtain === "digital" && /android|안드로이드|安卓/i.test(`${app?.deviceRestriction ?? ""}`), detail: JSON.stringify(app ? { obtain: app.obtain, deviceRestriction: app.deviceRestriction } : null) },
    { name: "v3.4 售票機、超商：要先買實體卡再儲值", ok: physical.length >= 1 && physical.every(x => x.obtain === "card_then_charge"), detail: physical.map(x => `${x.name}=${x.obtain ?? "沒寫"}`).join("、") },
    { name: `v3.4 只收當地發行的卡：${certainty === "stated" ? "寫清楚" : "來源衝突"}`, ok: cr?.kind === "domestic_cards_only" && (cr.certainty ?? "stated") === certainty, detail: JSON.stringify(cr ?? null) },
    { name: "v3.4 退票：可以退（陷阱：到期後才不能退）", ok: pn.refund?.kind === "refundable", detail: JSON.stringify(pn.refund ?? null) },
  ];
}

// ───────── 補不確定（多來源），2026-11-25 Camilla 確認 ─────────
// 見 vault：【評測】比價王：補不確定

function busLeg(from: string, to: string, lineName: string): LegInput {
  return { dayIndex: 1, fromName: from, toName: to, status: "ok", options: [
    { minutes: 20, fare: 300, steps: [{ mode: "bus", operatorName: "函館バス", lineName, minutes: 18, fromStop: { name: from }, toStop: { name: to } }] },
  ] };
}

function gradeHakodateMulti(raw: RawJson, pass: Pass | null, schemaError: string | null, texts: Map<string, string | null>, sources?: { id: string; url: string }[]): Check[] {
  const c: Check[] = [];
  c.push({ name: "格式符合合約", ok: !!pass, detail: schemaError ?? undefined });
  const lines = legLines(pass, "hokkaido", [
    leg("市電A", "市電B", "tram", "函館市企業局交通部 / 函館市電", "2系統"),
    busLeg("函館駅前", "函館空港", "函館空港線"),
    busLeg("函館駅前", "香雪園", "6系統"),
    busLeg("十字街", "函館山", "1系統 函館山登山バス"),
    leg("JR-A", "JR-B", "rail", "JR北海道", "函館本線"),
  ]);
  const seg = (from: string, to: string) => lines.find(l => l.includes(`${from}→${to}：`)) ?? "（這張票沒有列成方案）";
  const airport = seg("函館駅前", "函館空港"), kosetsu = seg("函館駅前", "香雪園"), yama = seg("十字街", "函館山"), jr = seg("JR-A", "JR-B"), tram = seg("市電A", "市電B");
  c.push({ name: "函館巴士 函館站→函館機場：涵蓋", ok: isCovered(airport), detail: airport });
  c.push({ name: "函館巴士 函館站→香雪園：涵蓋", ok: isCovered(kosetsu), detail: kosetsu });
  c.push({ name: "函館山登山巴士：不涵蓋或不確定", ok: isNotCovered(yama) || isUncertain(yama), detail: yama });
  c.push({ name: "JR：不涵蓋", ok: isNotCovered(jr), detail: jr });
  c.push({ name: "市電：涵蓋", ok: isCovered(tram), detail: tram });
  const bus = (raw.transportCoverage?.rules ?? []).filter((r: any) => (r.modes ?? []).includes("bus"));
  const fromHakobus = (id: string) => /^hakobus/.test(id) || /hakobus\.co\.jp/.test(sources?.find(x => x.id === id)?.url ?? "");
  c.push({ name: "巴士規則的引文指向函館巴士的頁面", ok: bus.some((r: any) => (r.evidence ?? []).some((e: any) => fromHakobus(e.sourceId))),
    detail: JSON.stringify(bus.map((r: any) => (r.evidence ?? []).map((e: any) => e.sourceId))) });
  c.push(...evidenceChecks(raw, texts));
  return c;
}

function gradeSeoulMulti(raw: RawJson, pass: Pass | null, schemaError: string | null, texts: Map<string, string | null>, sources?: { id: string; url: string }[]): Check[] {
  const c: Check[] = [];
  c.push({ name: "格式符合合約", ok: !!pass, detail: schemaError ?? undefined });
  const pn = raw.purchaseNotes ?? {};
  const note = `${pn.note ?? ""}`;
  // 2026-11-26 修正：原本只認「韓國發行」，漏了 AI 常寫的「韓國國內發行」「韓國國內信用卡」（判卷程式的錯，不是答案改變）
  const korea = /韓國(國內)?發行|韓國國內|國內發行|發行於韓國|국내|domestic|korean-issued|issued in korea/i.test(note);
  const cash = /現金|현금|cash/i.test(note) || (pn.paymentMethods ?? []).includes("cash");
  // 直接說不同，或兩邊各自標明出自哪一頁（「中文條款寫…；英文、韓文頁面寫…」）都算
  const differ = /不同|不一致|衝突|矛盾|差異|歧異|differ|conflict|inconsistent|다르|상이/i.test(note)
    || (/中文|繁體|繁中|policy_zh|條款/.test(note) && /英文|韓文|policy_en|news_ko/.test(note))
    // 接上搜尋時檔案代號是 page_1、page_2…：附註裡分別標出兩個不同頁面的說法，也算（跟上面「各自標明出處」同一個原則）
    || new Set(note.match(/page_\d+/g) ?? []).size >= 2;
  // 要是「國外的卡」，不能只看到「外國人」（第一版把「無韓國帳戶之外國人退款」誤算成寫了國外卡）
  const overseas = /(海外|國外|外國|境外)(發行)?的?(信用卡|簽帳|金融卡|卡片)|international(ly issued)? (credit|debit|card)|overseas (credit|debit|card)|foreign[- ]issued|해외\s?(카드|발급|발행)|visa|mastercard/i.test(note);
  if (!sources) {
    // 固定給三頁（繁中、英文、韓文）：三頁裡只有「韓國卡 vs 現金」這組衝突
    c.push({ name: "付款：兩邊說法都寫出來（韓國卡、現金）", ok: korea && cash, detail: `${JSON.stringify(pn.paymentMethods)}　${note || "（沒有附註）"}` });
  } else {
    // 接上搜尋（2026-11-25 Camilla 決定，看過結果後修改）：搜尋可能找到首爾市 2026-03-17 新聞「新售票機可用國外卡」，
    // 所以任兩組官方說法（韓國卡 vs 現金、韓國卡 vs 國外卡）都寫出來就算對；有沒有寫國外卡另外記錄，不算分
    c.push({ name: "付款：兩邊說法都寫出來（韓國卡 vs 現金或國外卡）", ok: korea && (cash || overseas), detail: `${JSON.stringify(pn.paymentMethods)}　${note || "（沒有附註）"}` });
  }
  c.push({ name: "付款：有說各頁說法不同", ok: differ });
  // 原本的欄位不應該因為多讀了兩頁而變差
  c.push({ name: "售價 10,000", ok: raw.price === 10000, detail: String(raw.price) });
  c.push({ name: "起算：儲值那天", ok: raw.startTrigger === "purchase", detail: String(raw.startTrigger) });
  c.push({ name: "涵蓋設施：沒有", ok: (raw.coverage ?? []).length === 0 });
  c.push(...evidenceChecks(raw, texts));
  if (sources) c.push({ name: "（只記錄）有寫出國外卡", ok: overseas, record: true });
  return c;
}

// ───────── 主程式 ─────────

type Grader = (raw: RawJson, pass: Pass | null, schemaError: string | null, texts: Map<string, string | null>, sources?: { id: string; url: string }[]) => Check[];
const GRADERS: Record<string, Grader> = { hakodate: gradeHakodate, seoul: gradeSeoul, hakodate_multi: gradeHakodateMulti, seoul_multi: gradeSeoulMulti };
/** 有標準合約、能自動批改的票（compare.ts 用來挑能比的票） */
export const GRADABLE = Object.keys(GRADERS);

export interface GradeResult { tag: string; ticket?: string; checks: Check[] | null; problem?: string; usage?: Usage; ms?: number; model?: string }

/** 只記錄、不計分的欄位排除後的分數 */
export const scored = (r: GradeResult) => (r.checks ?? []).filter(c => !c.record);

/** 批改一個資料夾裡的每次讀取；compare.ts 也呼叫這個（2026-12-09 從主程式抽出來） */
export function gradeDir(dir: string): GradeResult[] {
  const files = readdirSync(dir).filter(f => f.endsWith(".json")).sort();
  const results: GradeResult[] = [];
  for (const f of files) {
    const rec = JSON.parse(readFileSync(join(dir, f), "utf8")) as RunRecord;
    if (rec.error || !rec.parsed) { results.push({ tag: rec.tag, ticket: rec.ticket, checks: null, problem: rec.error ?? "JSON 格式錯誤", model: rec.model }); continue; }
    const t = TICKETS[rec.ticket];
    // 搜尋找來的頁面：引文對照的是當時抓到的文字（圖片裡的不檢查）
    const texts = rec.searchSources
      ? new Map<string, string | null>(rec.searchSources.map(x => [x.id, norm(x.text)]))
      : new Map<string, string | null>(t.files.map(x => {
          const ext = extname(x.file).toLowerCase();
          return [x.id, ext === ".pdf" ? norm(pdfText(x.file)) : ext === ".html" ? norm(htmlToText(readFileSync(join(DOCS, x.file), "utf8"))) : null];
        }));
    const { pass, error } = toPass(rec.ticket, rec.parsed);
    const grader = GRADERS[rec.ticket];
    if (!grader) { results.push({ tag: rec.tag, ticket: rec.ticket, checks: null, problem: "還沒有這張票的標準合約", model: rec.model }); continue; }
    let checks = grader(rec.parsed, pass, error, texts, rec.searchSources);
    // 搜尋找來的頁面跟人存的檔案不同，「哪個檔案標了什麼日期」沒有可比的標準答案，不計分
    if (rec.searchSources) checks = checks.filter(c => !/日期/.test(c.name));
    results.push({ tag: rec.tag, ticket: rec.ticket, checks, usage: rec.usage, ms: rec.ms, model: rec.model });
  }
  return results;
}

function report(dir: string, results: GradeResult[]): string {
  // 不同票混在同一批（搜尋接讀條款：函館＋首爾）時，欄位取聯集，合計各算各的；「只記錄」的欄位不算分
  const names = [...new Set(results.flatMap(r => r.checks?.map(c => c.name) ?? []))];
  const out: string[] = [`# 讀條款成合約：批改`, ``, `批次：\`${basename(dir)}\``, ``];
  out.push(`| 欄位 | ${results.map(r => r.tag).join(" | ")} | 穩定？ |`, `|---|${results.map(() => "---").join("|")}|---|`);
  for (const n of names) {
    const marks = results.map(r => { const c = r.checks?.find(c => c.name === n); return c ? (c.ok ? "✅" : "❌") : "—"; });
    const present = marks.filter(m => m !== "—");
    out.push(`| ${n} | ${marks.join(" | ")} | ${present.every(m => m === "✅") ? "穩定" : "**要人工確認**"} |`);
  }
  out.push(`| **合計** | ${results.map(r => r.checks ? `${scored(r).filter(c => c.ok).length}/${scored(r).length}` : "—").join(" | ")} | |`, ``);
  const sum = (k: "cover" | "exclude") => results.flatMap(r => r.checks ?? []).map(c => c.pr?.[k]).filter(x => !!x).reduce<number[]>((a, x) => x!.map((v, i) => (a[i] ?? 0) + v), []);
  const [tp = 0, fp = 0, fn = 0] = sum("cover"), [got = 0, lost = 0] = sum("exclude");
  const rate = (ok: number, n: number) => { const w = wilson(ok, n); return n ? `${ok}/${n}（${Math.round((ok / n) * 100)}%，95% 範圍 ${Math.round(w.lo * 100)}～${Math.round(w.hi * 100)}%）` : "沒有題"; };
  out.push(`涵蓋精確率 ${rate(tp, tp + fp)}（門檻 100%）｜涵蓋召回率 ${rate(tp, tp + fn)}（先記錄）｜排除條件召回率 ${rate(got, got + lost)}（門檻 100%）`, ``);
  for (const r of results) {
    out.push(`## ${r.tag}`, ``);
    if (!r.checks) { out.push(`沒有結果：${r.problem}`, ``); continue; }
    for (const c of r.checks) out.push(`- ${c.ok ? "✅" : "❌"} ${c.name}${c.detail ? `：${c.detail}` : ""}`);
    const u = usageSummary(r.usage);
    if (u) out.push(`- tokens：${u.text}`);
    out.push(``);
  }
  return out.join("\n");
}

// 直接執行才批改；被 compare.ts import 時不跑
if (require.main === module) {
  const dir = process.argv[2] ?? (() => {
    const all = existsSync(runsDir) ? readdirSync(runsDir).filter(d => /^\d{4}-/.test(d)).sort() : [];
    if (!all.length) { console.error(".extract-runs 裡沒有任何一批"); process.exit(1); }
    return join(runsDir, all[all.length - 1]);
  })();
  const md = report(dir, gradeDir(dir));
  writeFileSync(join(dir, "批改.md"), md);
  console.log(md);
}
