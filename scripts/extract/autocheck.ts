/**
 * 程式自動檢查（PRD 4.2，2026-11-26 Camilla 選甲＋乙）
 *
 * 可靠度靠程式檢查與附原文，不靠人工勾選；判斷單位是「每一條規則」。
 * 這裡是不用 AI 的檢查（第一階段）：
 *   ① 讀兩次一致　② 每條都有引文，而且引文真的在官方頁裡
 *   ③ 金額、天數的數字在引文裡找得到　④ 條款寫清楚（不是「沒寫清楚」或不完整的車站清單）
 * 全部通過 → 直接算進排名；沒通過 → 之後轉成中文是非題（第二階段，要用 AI 產生問題與核對）。
 */
import { UNCLEAR_REASON } from "./tolerate";
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "fs";
import { execFileSync } from "child_process";
import { join, extname, basename } from "path";
import { ROOT, DOCS, TICKETS, htmlToText } from "./lib";
import { canonicalOperator } from "../../lib/algorithm/name-match";

export const norm = (s: unknown) => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").toLowerCase();

const textCache = join(ROOT, ".extract-runs", ".pdf-text");
function pdfText(file: string): string {
  mkdirSync(textCache, { recursive: true });
  const cached = join(textCache, `${basename(file)}.txt`);
  if (!existsSync(cached)) {
    const swift = join(textCache, "pdftxt.swift");
    writeFileSync(swift, 'import PDFKit\nlet d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!\nprint(d.string ?? "")\n');
    let text = execFileSync("swift", [swift, join(DOCS, file)], { encoding: "utf8", maxBuffer: 64 << 20 });
    // 截圖存成的 PDF 沒有文字層：改用 macOS 內建的文字辨識（Vision，不用 AI、不花錢），引文才檢查得了（2026-11-30）
    if (text.trim().length < 20) {
      const ocr = join(textCache, "pdfocr.swift");
      writeFileSync(ocr, `import PDFKit
import Vision
let d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!
for i in 0..<d.pageCount {
  let page = d.page(at: i)!
  let box = page.bounds(for: .mediaBox)
  let img = page.thumbnail(of: CGSize(width: box.width * 3, height: box.height * 3), for: .mediaBox)
  guard let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
  let req = VNRecognizeTextRequest()
  req.recognitionLevel = .accurate
  req.recognitionLanguages = ["ja-JP", "en-US"]
  try? VNImageRequestHandler(cgImage: cg).perform([req])
  for o in req.results ?? [] { print(o.topCandidates(1).first?.string ?? "") }
}
`);
      text = execFileSync("swift", [ocr, join(DOCS, file)], { encoding: "utf8", maxBuffer: 64 << 20 });
    }
    writeFileSync(cached, text);
  }
  return readFileSync(cached, "utf8");
}

/** 每個檔案代號的文字（正規化過）；圖片是 null（程式讀不到文字） */
export function sourceTexts(key: string): Map<string, string | null> {
  return new Map(TICKETS[key].files.map(f => {
    const ext = extname(f.file).toLowerCase();
    const t = ext === ".pdf" ? pdfText(f.file) : ext === ".html" ? htmlToText(readFileSync(join(DOCS, f.file), "utf8")) : null;
    return [f.id, t === null ? null : norm(t)];
  }));
}

/** 引文有多少比例在原文裡（連續 4 字以上的片段才算） */
export function coverage(quote: string, hay: string): number {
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

export type Unit = {
  /** 欄位，例：price、rules */
  field: string;
  label: string;
  /** 給人看的一行 */
  text: string;
  value: any;
  evidence: { sourceId: string; quote: string }[];
  /** 這條規則的程式檢查結果 */
  passed: boolean;
  reasons: string[];
};

const FIELD_LABEL: Record<string, string> = { price: "售價", validity: "效期", startTrigger: "起算方式", usableOn: "可用日", coverage: "涵蓋設施", rules: "交通規則", exclusions: "交通排除" };

/** 數字的各種寫法：22000、22,000、２２，０００ 正規化後都一樣；英文寫成單字的（Six consecutive days）也算 */
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "twentyone"];
const KANJI = ["〇", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
// 德文的數字單字（奧地利條款寫「sieben Tage」，2026-12-08）
const WORDS_DE = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn"];
/** 有小數的金額：歐洲寫 9,70、英文寫 9.70，norm 會把標點拿掉變成 970，所以小數另外用原文比（2026-12-08 奧地利 €9.70 被誤判找不到） */
const hasDecimal = (q: string, n: number) => {
  const [int, dec] = String(n).split(".");
  return new RegExp(`(^|[^\\d])${int}[.,]${dec}0*([^\\d]|$)`).test(q.normalize("NFKC"));
};
const hasNumber = (quotes: string[], n: number) => quotes.some(q => {
  const t = norm(q);
  if (!Number.isInteger(n)) return hasDecimal(q, n);
  return t.includes(String(n)) || (WORDS[n] && new RegExp(WORDS[n]).test(t)) || (WORDS_DE[n] && t.includes(WORDS_DE[n])) || (KANJI[n] && t.includes(KANJI[n] + "日"));
});

/** 連續 N 個月最短的天數（含二月）。索引＝月數 */
const MONTH_MIN_DAYS = [0, 28, 59, 89, 120, 150, 181, 212, 242, 273, 303, 334, 365];

/** 兩段文字像不像：其中一個包含另一個，或兩字片段重疊 ≥ 0.5（同一條規則兩次措辭不同） */
function similar(x: string, y: string): boolean {
  const a = norm(x), b = norm(y);
  if (!a || !b) return a === b;
  if (a.includes(b) || b.includes(a)) return true;
  const grams = (t: string) => new Set(Array.from({ length: t.length - 1 }, (_, i) => t.slice(i, i + 2)));
  const ga = grams(a), gb = grams(b);
  let inter = 0; for (const g of ga) if (gb.has(g)) inter++;
  return (2 * inter) / (ga.size + gb.size) >= 0.5;
}

/** 同一條規則：完全一樣，或關鍵欄位一樣、名稱相似 */
function sameElement(field: string, x: any, y: any, canon: (v: any) => string): boolean {
  if (canon([x]) === canon([y])) return true;
  if (field === "exclusions") return x.kind === y.kind && similar(x.nameInTerms, y.nameInTerms);
  if (field === "coverage") return x.mode === y.mode && JSON.stringify(x.discount ?? null) === JSON.stringify(y.discount ?? null) && (x.quota ?? null) === (y.quota ?? null) && (x.quotaGroup ?? "") === (y.quotaGroup ?? "") && (x.quotaSlot ?? "") === (y.quotaSlot ?? "") && similar(x.nameInTerms, y.nameInTerms);
  if (field === "rules") {
    const ops = (r: any) => (r.operators ?? []).map((o: any) => o.nameInTerms).join(" ");
    const modes = (r: any) => [...(r.modes ?? [])].sort().join(",");
    const list = (r: any) => [...(r.scope?.lines ?? []), ...(r.scope?.stations ?? [])].map((l: any) => norm(l.nameInTerms)).sort().join(",");
    // 全線 vs 只列出唯一一條路線（Aoimori Railway Line）視為同一件事
    const scopeOk = x.scope?.kind === y.scope?.kind ? list(x) === list(y) || similar(list(x), list(y))
      : [x, y].every(r => r.scope?.kind === "all_lines" || (r.scope?.kind === "listed_lines" && (r.scope.lines ?? []).length === 1));
    // 業者名稱兩次寫法不同（「東京都交通局」對「都営地下鉄」）時，引了同一頁的同一句原文也算同一個業者。
    // 為什麼：F4 東京 ④ 有 4 條規則只因業者名稱寫法不同被判不一致，整條路線變成不涵蓋（太保守）。
    // 只認「整句一樣」，不認「一句包含另一句」：一段長句常把好幾家業者寫在一起，包含就算會把不同業者混成同一條
    const quotes = (r: any) => new Set((r.evidence ?? []).map((e: any) => `${e.sourceId}|${norm(e.quote)}`).filter((q: string) => q.split("|")[1].length >= 4));
    const qy = quotes(y);
    const sameQuote = [...quotes(x)].some(q => qy.has(q));
    // 業者對照表（2026-12-08 Camilla 選甲）：兩次的業者都對得到表上、而且是同一組業者，就算同一家（「東京Metro」＝「Tokyo Metro」）
    const canon = (r: any) => (r.operators ?? []).map((o: any) => canonicalOperator(o.nameInTerms));
    const cx = canon(x), cy = canon(y);
    const sameCanon = cx.length > 0 && cx.every((c: string | undefined) => c) && cy.every((c: string | undefined) => c)
      && [...new Set(cx)].sort().join() === [...new Set(cy)].sort().join();
    return (similar(ops(x), ops(y)) || sameQuote || sameCanon) && modes(x) === modes(y) && scopeOk && (x.certainty ?? "stated") === (y.certainty ?? "stated")
      // 次數上限（決定 47）影響金額：兩次讀到的次數不同就不算同一條
      && (x.maxRides ?? null) === (y.maxRides ?? null);
  }
  return false;
}

/**
 * 把兩次讀取拆成「每一條規則」，逐條跑程式檢查。
 * show/canon 由呼叫端提供（跟確認清單共用，避免兩份不同的顯示方式）。
 */
export function checkUnits(
  a: any, b: any | undefined, texts: Map<string, string | null>,
  items: { key: string; get: (r: any) => any; canon: (v: any) => string; show: (v: any) => string[] }[],
): Unit[] {
  const units: Unit[] = [];
  const byKey = new Map(items.map(i => [i.key, i]));

  for (const field of ["price", "validity", "startTrigger", "usableOn", "coverage", "rules", "exclusions"]) {
    const item = byKey.get(field)!;
    const va = item.get(a);
    const vb = b ? item.get(b) : undefined;
    // 可用日（2026-11-30 加）：兩次都沒讀到＝每天都能用，不用檢查。只有一次讀到算「兩次不一樣」
    if (field === "usableOn" && va === undefined && vb === undefined) continue;
    const scalar = !Array.isArray(va);
    const elems: any[] = scalar ? [va] : va;
    for (const el of elems) {
      const reasons: string[] = [];
      // ① 讀兩次一致
      if (!b) reasons.push("只有一次讀取合格，沒辦法比對");
      else if (scalar ? item.canon(va) !== item.canon(vb) : !(vb as any[]).some(x => sameElement(field, el, x, item.canon)))
        reasons.push("兩次讀到的不一樣");
      // ② 引文
      const ev: { sourceId: string; quote: string }[] = scalar ? (a.fieldEvidence?.[field] ?? []) : (el?.evidence ?? []);
      if (!ev.length) reasons.push("沒有附原文");
      for (const e of ev) {
        const hay = texts.get(e.sourceId);
        if (hay === undefined) reasons.push(`原文出處 ${e.sourceId} 不存在`);
        else if (hay === null) reasons.push(`原文在圖片裡，程式檢查不了（${e.sourceId}）`);
        else if (coverage(e.quote, hay) < 0.6) reasons.push(`原文在官方頁裡找不到：「${String(e.quote).slice(0, 30)}…」`);
      }
      const qs = ev.map(e => e.quote);
      // ③ 數字
      if (field === "price" && typeof el === "number" && !hasNumber(qs, el)) reasons.push(`原文裡找不到金額 ${el}`);
      // 「N 個月」換成最短天數（決定 49）：引文寫 2 ヶ月、天數 59 也算找得到
      const n = el?.days ?? el?.hours;
      const months = MONTH_MIN_DAYS.indexOf(el?.days);
      const monthsOk = !!el?.days && months > 0 && qs.some(q => new RegExp(`${months}\\s*(ヶ月|か月|カ月|ヵ月|個月|个月|month)`, "i").test(String(q).normalize("NFKC")));
      // 「一天」常寫成文字不寫數字（Bayern-Ticket「An einem Tag Ihrer Wahl」），1 天的票也認這幾種寫法（2026-12-11 慕尼黑接網站時加）
      const oneDayOk = el?.days === 1 && qs.some(q => /\b(einem|ein|one|a)\s+(Tag|day)\b|一日|一天|1日|1天/i.test(String(q).normalize("NFKC")));
      if (field === "validity" && el && n && !hasNumber(qs, n) && !monthsOk && !oneDayOk)
        reasons.push(`原文裡找不到天數或時數 ${n}`);
      // 幾天內任選幾天（v3.20）：「幾天內」的數字也要在原文找得到
      if (field === "validity" && el?.withinDays && !hasNumber(qs, el.withinDays) && !(el.withinDays === 14 && qs.some(q => /two weeks|兩週|两周|2 週/i.test(String(q)))))
        reasons.push(`原文裡找不到「幾天內」的天數 ${el.withinDays}`);
      if (field === "validity" && el?.lastDate && !qs.some(q => norm(q).includes(String(el.lastDate).slice(0, 4))))
        reasons.push(`原文裡找不到最晚日期 ${el.lastDate}`);
      // ④ 寫清楚
      if (field === "rules") {
        // 訊息開頭用 tolerate.ts 的常數：publish 靠這個開頭判斷能不能放行，兩邊寫死各一份的話文案一改就對不上
        if (el.certainty && el.certainty !== "stated") reasons.push(`${el.certainty === "conflicting" ? UNCLEAR_REASON.conflicting : UNCLEAR_REASON.unclear}${el.certaintyNote ? `：${el.certaintyNote}` : ""}`);
        if (el.scope?.kind === "listed_stations" && el.scope.incomplete) reasons.push(`${UNCLEAR_REASON.incompleteStations}（只知道部分車站）`);
      }
      units.push({
        field, label: FIELD_LABEL[field], text: item.show(scalar ? el : [el]).join("；"), value: el,
        evidence: ev, passed: !reasons.length, reasons: [...new Set(reasons)],
      });
    }
    // 第 2 次有、第 1 次沒有的規則：也是不一致
    if (!scalar && b) for (const x of vb as any[]) {
      if ((va as any[]).some(y => sameElement(field, y, x, item.canon))) continue;
      units.push({ field, label: FIELD_LABEL[field], text: item.show([x]).join("；"), value: x, evidence: x?.evidence ?? [],
        passed: false, reasons: ["只有第 2 次讀到這條"] });
    }
  }
  return units;
}
