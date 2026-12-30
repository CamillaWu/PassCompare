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

/** 「兩次讀取一致」這一關的兩種訊息。decide.ts 靠它判斷「是不是只卡在這一關」，所以用同一組常數 */
export const READ_ONCE = { differ: "兩次讀到的不一樣", second: "只有第 2 次讀到這條" } as const;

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
  /** 採用第 2 次的寫法時，第 1 次那條的原值（規則 8.15）：上線前要換掉，兩條都留的話範圍會變大 */
  replaces?: any;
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

/**
 * 引文寫「N 個月」，這個天數就是照規則換算的最短天數（1 個月＝28 天，決定 49）。
 * 程式檢查、最後採不採用（decide.ts）、上線（pipeline publish）共用：這是我們自己訂的換算，三邊認的寫法要一樣
 */
export function isMonthMinimum(days: number | undefined, quotes: string[]): boolean {
  const m = MONTH_MIN_DAYS.indexOf(days ?? -1);
  if (m < 1) return false;
  // 前面不能是別的數字或字母，不然「11 months」會被當成 1 個月
  const re = new RegExp(`(^|[^\\da-z])(${m}|${WORDS[m]})\\s*(ヶ月|か月|カ月|ヵ月|個月|个月|months?)${m === 12 ? "|(^|[^\\da-z])(1|one)\\s*year" : ""}`, "i");
  return quotes.some(q => re.test(String(q).normalize("NFKC")));
}

/** 票名寫的天數（「All-Inclusive Pass 5 days」）。單位一定要是天：「5 choice」是選 5 個景點 */
const nameHasDays = (name: string | undefined, n: number) => new RegExp(`(^|\\D)${n}[\\s-]*(days?\\b|日|天)`, "i").test((name ?? "").normalize("NFKC"));

/** 比價引擎把「連續 N 天」和「N 個日曆日」算成一樣，所以兩次讀取比對時也當成一樣（規則 8.13） */
const sameDayKind = (v: any) => v?.type === "calendar_days" ? { ...v, type: "consecutive_days" } : v;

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

/**
 * 路線號的範圍展開成一條一條：「lines 1-14」「lines 20-28, 31」→ 1、2……。不是這種寫法就回 null（站名、帶條件的不動）。
 * 為什麼：同一句原文，一次讀成「lines 1-14」、一次逐條列，意思一樣卻被當成兩次不一致（F6 誤報）。
 * 上線流程（pipeline publish）也用這一份，比對和上線的拆法才不會兩套
 */
export function expandLineRange(name: unknown): string[] | null {
  const body = String(name ?? "").replace(/^lines?\s+/i, "").trim();
  if (!/^\d+(\s*-\s*\d+)?(\s*,\s*\d+(\s*-\s*\d+)?)*$/.test(body) || !/[-,]/.test(body)) return null;
  return body.split(",").flatMap(part => {
    const [from, to] = part.split("-").map(x => Number(x.trim()));
    return Array.from({ length: Math.max(0, (to ?? from) - from + 1) }, (_, i) => String(from + i));
  });
}

/** 範圍裡列的路線或車站（路線號範圍先展開） */
const scopeNames = (r: any): string[] => [...new Set<string>([...(r.scope?.lines ?? []), ...(r.scope?.stations ?? [])]
  // 遊船起訖同一站會寫兩次站名，重複的只算一個
  .flatMap((l: any) => expandLineRange(l.nameInTerms) ?? [l.nameInTerms]).map(norm))].sort();

/** 兩次列的路線、車站是不是同一批 */
function sameNames(x: any, y: any): boolean {
  const a = scopeNames(x), b = scopeNames(y);
  if (a.join() === b.join()) return true;
  // 全部是路線號時要一模一樣：1～14 和 1～12 只差兩個字元，用「像不像」比會被當成同一條
  if ([...a, ...b].every(n => /^\d+$/.test(n))) return false;
  // 數量不同就是有一次漏列或多列：[甲線、乙線] 和 [甲線] 用「像不像」比會因為一段包含另一段而過關
  if (a.length !== b.length) return false;
  return similar(a.join(), b.join());
}

/** 引了同一頁的同一句原文（整句一樣才算） */
function sameQuote(x: any, y: any): boolean {
  const quotes = (r: any) => new Set((r.evidence ?? []).map((e: any) => `${e.sourceId}|${norm(e.quote)}`).filter((q: string) => q.split("|")[1].length >= 4));
  const qy = quotes(y);
  return [...quotes(x)].some(q => qy.has(q));
}

/**
 * 同一句原文、同業者、同交通工具，只是一次寫成路線、一次寫成車站：是同一件事，併成一題問（規則 8.12）。
 * 併了還是不確定，不會放行。其中一次寫成全線的不併：全線最容易算太多，兩種讀法都要讓人看到
 */
function sameRuleOtherShape(x: any, y: any): boolean {
  const ops = (r: any) => norm((r.operators ?? []).map((o: any) => o.nameInTerms).sort().join());
  const modes = (r: any) => [...(r.modes ?? [])].sort().join();
  return [x, y].every(r => ["listed_lines", "listed_stations", "map_area"].includes(r.scope?.kind)) && x.scope.kind !== y.scope.kind
    && ops(x) === ops(y) && modes(x) === modes(y) && sameQuote(x, y)
    && (x.maxRides ?? null) === (y.maxRides ?? null) && JSON.stringify(x.discount ?? null) === JSON.stringify(y.discount ?? null);
}

/**
 * 拆成「一家業者、一種交通工具、一條路線」的小條（規則 8.14）：引擎只要符合任何一條就算，合寫、分開寫結果一樣。
 * 有次數上限的不拆：次數是整條共用的，拆開會變成每家各有 N 次
 */
function atoms(rule: any): any[] {
  if (rule.maxRides != null) return [rule];
  const ops = rule.operators?.length ? rule.operators.map((o: any) => [o]) : [rule.operators];
  const modes = rule.modes?.length ? rule.modes.map((m: string) => [m]) : [rule.modes];
  const scopes = rule.scope?.kind === "listed_lines" && rule.scope.lines?.length
    ? rule.scope.lines.flatMap((l: any) => (expandLineRange(l.nameInTerms) ?? [l.nameInTerms]).map(nameInTerms => ({ ...rule.scope, lines: [{ nameInTerms }] })))
    : [rule.scope];
  return ops.flatMap((operators: any) => modes.flatMap((m: any) => scopes.map((scope: any) => ({ ...rule, operators, modes: m, scope }))));
}

/**
 * 小條比對要更嚴：範圍寫法要同一種、路線名要一模一樣。
 * 為什麼：整條比對時「全線」和「只列一條路線」算同一件事，拆成小條後每一小條都只剩一條路線，
 * 「只有這些路線」就會全部配到「全線」，抓不到讀成全線的錯（放錯測試從 85／85 掉到 81／85 才發現）
 */
function sameAtom(x: any, y: any): boolean {
  return x.scope?.kind === y.scope?.kind && (x.scope?.kind !== "listed_lines" || norm(x.scope.lines?.[0]?.nameInTerms) === norm(y.scope.lines?.[0]?.nameInTerms));
}

/** 「A - B」路線名拆成站名；不是區間寫法就只有一段 */
const sectionParts = (l: any): string[] => String(l.nameInTerms).split(/\s+[-–—－]\s+|\s*[⇔↔～〜]\s*/).map(norm);

/**
 * 小條的「A - B」區間，另一次拆出去寫成車站（規則 8.15）：兩端都在同業者的車站清單裡，就算讀到同一段。
 * 只放行路線寫法，不放行車站寫法。為什麼：車站寫法範圍比較大（只看站名，同業者別的車也會算免費），
 * 兩邊都放行時，把區間端點當成完整車站清單的錯就漏掉了（ise_kumano 那 2 條）
 */
function sectionInStations(x: any, list: any[]): boolean {
  if (x.scope?.kind !== "listed_lines") return false;
  const parts = sectionParts(x.scope.lines[0]);
  const who = (r: any) => [norm((r.operators ?? []).map((o: any) => o.nameInTerms).join()), [...(r.modes ?? [])].sort().join(), r.certainty ?? "stated", r.maxRides ?? "", JSON.stringify(r.discount ?? null)].join("|");
  return parts.length > 1 && list.some(y => y.scope?.kind === "listed_stations" && !y.scope.incomplete && who(y) === who(x) && parts.every(n => scopeNames(y).includes(n)));
}

/** 「Lauterbrunnen - Grütschalp」這種用車站名組成的路線，拆開後和車站清單是同一批（規則 8.15） */
function sectionsEqualStations(lines: any, stations: any): boolean {
  if (lines.scope?.kind !== "listed_lines" || stations.scope?.kind !== "listed_stations" || stations.scope.incomplete) return false;
  const parts = (lines.scope.lines ?? []).map(sectionParts);
  if (!parts.length || parts.some((p: string[]) => p.length < 2)) return false;
  const list = (stations.scope.stations ?? []).map((x: any) => norm(x.nameInTerms));
  return [...new Set(parts.flat())].sort().join("|") === [...new Set(list)].sort().join("|");
}

/** 兩條是同一段路的兩種寫法時，回傳要採用的車站寫法；不是就回 null（規則 8.15） */
function sectionAsStations(x: any, y: any): any | null {
  if (!sameRuleOtherShape(x, y) || [x, y].some(r => (r.certainty ?? "stated") !== "stated")) return null;
  return sectionsEqualStations(x, y) ? y : sectionsEqualStations(y, x) ? x : null;
}

/** 同一句原文，其中一次沒寫業者：同一件事的兩種讀法，併成一題（規則 8.12） */
function sameQuoteNoOperator(x: any, y: any): boolean {
  const modes = (r: any) => [...(r.modes ?? [])].sort().join();
  return !!x.operators?.length !== !!y.operators?.length && modes(x) === modes(y) && sameQuote(x, y)
    && (x.maxRides ?? null) === (y.maxRides ?? null) && JSON.stringify(x.discount ?? null) === JSON.stringify(y.discount ?? null);
}

/** 第 1 次的讀取，換成檢查後採用的寫法。上線和背景讀取都要先過這一步，不然被換掉的那條會跟著上線 */
export function adoptUnits<T>(parsed: T, units: Pick<Unit, "field" | "value" | "replaces">[]): T {
  const out = JSON.parse(JSON.stringify(parsed));
  for (const u of units) {
    if (u.field !== "rules" || !u.replaces) continue;
    const rules: any[] = out.transportCoverage?.rules ?? [];
    const i = rules.findIndex(x => JSON.stringify(x) === JSON.stringify(u.replaces));
    if (i < 0) throw new Error(`找不到要換掉的規則：${JSON.stringify(u.replaces).slice(0, 80)}`);
    rules[i] = JSON.parse(JSON.stringify(u.value));
  }
  return out;
}

/**
 * 「擇一」群組比成員、不比名稱（規則 8.16）：名稱是 AI 自己取的（「運河遊船」和 canal_cruise），原文沒有這個字。
 * 兩邊的群組要一對一：這組對得到的成員全在對方同一組，反過來也是。一次分兩組、一次合成一組會影響能免費幾次，照樣問
 */
function sameGroup(x: any, y: any, listX: any[], listY: any[]): boolean {
  const gx = x.quotaGroup ?? "", gy = y.quotaGroup ?? "";
  if (gx === gy) return true;
  // 整張票只有一個名額池時，沒寫組名和寫成一組是同一件事（NYC CityPASS「任選 5」）。
  // 要兩邊的任選項目都只有一個池、名額一樣才算；有第二組就會影響能免費幾次，照樣問
  const onePool = (l: any[]) => { const q = l.filter(c => c.mode === "quota"); return new Set(q.map(c => `${c.quotaGroup ?? ""}|${c.quota}`)).size === 1; };
  if ((!gx || !gy) && onePool(listX) && onePool(listY)) return true;
  if (!gx || !gy) return false;
  const oneWay = (from: any[], g: string, to: any[], want: string) => {
    const partners = from.filter(m => m.quotaGroup === g).flatMap(m => to.filter(o => norm(o.nameInTerms) === norm(m.nameInTerms)));
    // 至少兩項對得到才算數：只有一項時看不出是不是同一組
    return partners.length >= 2 && partners.every(o => o.quotaGroup === want);
  };
  return oneWay(listX, gx, listY, gy) && oneWay(listY, gy, listX, gx);
}

/** 同一條規則：完全一樣，或關鍵欄位一樣、名稱相似 */
function sameElement(field: string, x: any, y: any, canon: (v: any) => string, listX: any[], listY: any[]): boolean {
  if (canon([x]) === canon([y])) return true;
  if (field === "exclusions") return x.kind === y.kind && similar(x.nameInTerms, y.nameInTerms);
  if (field === "coverage") return x.mode === y.mode && JSON.stringify(x.discount ?? null) === JSON.stringify(y.discount ?? null) && (x.quota ?? null) === (y.quota ?? null) && sameGroup(x, y, listX, listY) && (x.quotaSlot ?? "") === (y.quotaSlot ?? "") && similar(x.nameInTerms, y.nameInTerms);
  if (field === "rules") {
    const ops = (r: any) => (r.operators ?? []).map((o: any) => o.nameInTerms).join(" ");
    const modes = (r: any) => [...(r.modes ?? [])].sort().join(",");
    // 全線 vs 只列出唯一一條路線（Aoimori Railway Line）視為同一件事
    const scopeOk = x.scope?.kind === y.scope?.kind ? sameNames(x, y) && !!x.scope?.incomplete === !!y.scope?.incomplete
      : [x, y].every(r => r.scope?.kind === "all_lines" || (r.scope?.kind === "listed_lines" && (r.scope.lines ?? []).length === 1));
    // 業者名稱兩次寫法不同（「東京都交通局」對「都営地下鉄」）時，引了同一頁的同一句原文也算同一個業者。
    // 為什麼：F4 東京 ④ 有 4 條規則只因業者名稱寫法不同被判不一致，整條路線變成不涵蓋（太保守）。
    // 只認「整句一樣」，不認「一句包含另一句」：一段長句常把好幾家業者寫在一起，包含就算會把不同業者混成同一條
    // 業者對照表（2026-12-08 Camilla 選甲）：兩次的業者都對得到表上、而且是同一組業者，就算同一家（「東京Metro」＝「Tokyo Metro」）
    const canon = (r: any) => (r.operators ?? []).map((o: any) => canonicalOperator(o.nameInTerms));
    const cx = canon(x), cy = canon(y);
    const sameCanon = cx.length > 0 && cx.every((c: string | undefined) => c) && cy.every((c: string | undefined) => c)
      && [...new Set(cx)].sort().join() === [...new Set(cy)].sort().join();
    // 一句話列好幾家業者、各寫一條時，每一條引的都是同一句。對方也有自己這家業者的規則，就不能靠同一句去配別家：
    // 不然「Connexxion 全線」會配到另一次的「GVB 全線」，Connexxion 其實只限一區的差別就看不到（2026-12-30 阿姆斯特丹 Region Ticket）
    const named = (list: any[], r: any) => list.some(o => similar(ops(o), ops(r)));
    // 有一次沒寫業者的不算配錯家：範圍、交通工具都一樣，只是少寫公司名
    const otherOperator = !!ops(x) && !!ops(y) && (named(listY, x) || named(listX, y));
    const quoteOk = sameQuote(x, y) && !otherOperator;
    return (similar(ops(x), ops(y)) || quoteOk || sameCanon) && modes(x) === modes(y) && scopeOk && (x.certainty ?? "stated") === (y.certainty ?? "stated")
      // 次數上限（決定 47）影響金額：兩次讀到的次數不同就不算同一條
      && (x.maxRides ?? null) === (y.maxRides ?? null);
  }
  return false;
}

/** ② 引文：有沒有附、是不是真的在官方頁裡 */
function evidenceProblems(ev: { sourceId: string; quote: string }[], texts: Map<string, string | null>): string[] {
  const reasons: string[] = [];
  if (!ev.length) reasons.push("沒有附原文");
  for (const e of ev) {
    const hay = texts.get(e.sourceId);
    if (hay === undefined) reasons.push(`原文出處 ${e.sourceId} 不存在`);
    else if (hay === null) reasons.push(`原文在圖片裡，程式檢查不了（${e.sourceId}）`);
    else if (coverage(e.quote, hay) < 0.6) reasons.push(`原文在官方頁裡找不到：「${String(e.quote).slice(0, 30)}…」`);
  }
  return reasons;
}

/**
 * 同一個折扣，一次讀成算錢的折扣（coverage discount）、一次讀成只顯示的優惠（perks）（規則 8.17）。
 * 回 count＝官網那一行只有名字和折扣數字，可以算錢；hint＝有條件，只提示；undefined＝另一次沒有同樣的折扣，照樣問。
 * 為什麼看原文那一行、不看 AI 有沒有寫條件：「-7 € (Entry from 14h)」有一次讀取就漏寫了條件，算進去會高估省下的錢
 */
function discountInPerks(c: any, perks: any[]): "count" | "hint" | undefined {
  if (c?.mode !== "discount") return undefined;
  const p = perks.find(k => norm(k.nameInTerms) === norm(c.nameInTerms) && k.offer?.kind === c.discount?.kind && k.offer?.value === c.discount?.value);
  if (!p) return undefined;
  const plain = (quotes: any[]) => quotes.some(e => {
    const q = String(e.quote).normalize("NFKC"), name = String(c.nameInTerms).normalize("NFKC");
    if (!q.includes(name)) return false;
    const rest = q.replace(name, " ");
    // 拿掉數字和「折扣」這類字之後什麼都不剩，才是沒有附帶條件
    return new RegExp(`(^|[^\\d.,])${c.discount.value}(?![\\d.,]*\\d)`).test(rest) && !norm(rest.replace(String(c.discount.value), " ").replace(/\b(discount|off|EUR)\b|[%€£$¥]|折扣|割引|引き/gi, " "));
  });
  // 只放行「出示這張卡打折」這種等於沒說的註記，其他註記都當有條件
  const noteOk = !p.note || /^出示[^，。；、（]*打折(（[^（）]*另外付錢）)?$/.test(p.note);
  return noteOk && !(c.conditions ?? []).length && plain(c.evidence ?? []) && plain(p.evidence ?? []) ? "count" : "hint";
}

/**
 * 把兩次讀取拆成「每一條規則」，逐條跑程式檢查。
 * show/canon 由呼叫端提供（跟確認清單共用，避免兩份不同的顯示方式）。
 */
export function checkUnits(
  a: any, b: any | undefined, texts: Map<string, string | null>,
  items: { key: string; get: (r: any) => any; canon: (v: any) => string; show: (v: any) => string[] }[],
  /** 票名：引文沒寫天數時，票名寫的天數也算依據（規則 8.13）。背景讀取的票名是 AI 找來的，不傳 */
  ticketName?: string,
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
    const has = (list: any[], x: any, one: (y: any) => boolean) => list.some(one)
      // 規則 8.14：整條對不到時，拆成小條，每一小條都對得到才算
      || (field === "rules" && atoms(x).every(t => sectionInStations(t, list) || list.flatMap(atoms).some(y => sameAtom(t, y) && sameElement(field, t, y, item.canon, elems, vb as any[]))));
    const adopted = new Set<any>();
    for (const first of elems) {
      const reasons: string[] = [];
      let el = first;
      // ① 讀兩次一致
      if (!b) reasons.push("只有一次讀取合格，沒辦法比對");
      else if (scalar ? item.canon(sameDayKind(va)) !== item.canon(sameDayKind(vb)) : !(vb as any[]).some(x => sameElement(field, el, x, item.canon, va, vb as any[]))) {
        // 先試整條換成車站寫法（引擎對得上），不行才拆成小條比
        const other = field === "rules" ? (vb as any[]).find(x => !adopted.has(x) && sectionAsStations(el, x)) : undefined;
        if (other) { adopted.add(other); el = sectionAsStations(el, other); }
        else if (scalar || !(has(vb as any[], el, () => false) || (field === "coverage" && discountInPerks(el, b.perks ?? []) === "count"))) reasons.push(READ_ONCE.differ);
      }
      // ② 引文
      const ev: { sourceId: string; quote: string }[] = scalar ? (a.fieldEvidence?.[field] ?? []) : (el?.evidence ?? []);
      reasons.push(...evidenceProblems(ev, texts));
      const qs = ev.map(e => e.quote);
      // ③ 數字
      if (field === "price" && typeof el === "number" && !hasNumber(qs, el)) reasons.push(`原文裡找不到金額 ${el}`);
      // 「N 個月」換成最短天數（決定 49）：引文寫 2 ヶ月、天數 59 也算找得到
      const n = el?.days ?? el?.hours;
      const monthsOk = isMonthMinimum(el?.days, qs);
      const nameOk = !!el?.days && nameHasDays(ticketName, el.days);
      // 「一天」常寫成文字不寫數字（Bayern-Ticket「An einem Tag Ihrer Wahl」），1 天的票也認這幾種寫法（2026-12-11 慕尼黑接網站時加）
      const oneDayOk = el?.days === 1 && qs.some(q => /\b(einem|ein|one|a)\s+(Tag|day)\b|一日|一天|1日|1天/i.test(String(q).normalize("NFKC")));
      if (field === "validity" && el && n && !hasNumber(qs, n) && !monthsOk && !oneDayOk && !nameOk)
        reasons.push(`原文裡找不到天數或時數 ${n}`);
      // 幾天內任選幾天（v3.20）：「幾天內」的數字也要在原文找得到
      if (field === "validity" && el?.withinDays && !hasNumber(qs, el.withinDays) && !isMonthMinimum(el.withinDays, qs) && !(el.withinDays === 14 && qs.some(q => /two weeks|兩週|两周|2 週/i.test(String(q)))))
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
        ...(el !== first ? { replaces: first } : {}),
      });
    }
    // 第 2 次有、第 1 次沒有的規則：也是不一致
    if (!scalar && b) for (const x of vb as any[]) {
      if (adopted.has(x) || has(va as any[], x, y => sameElement(field, y, x, item.canon, va, vb as any[]))) continue;
      // 規則 8.17：第 1 次把這個折扣放在優惠欄。有條件的留在那裡當提示，不用問；寫明的算錢（publish 會加進涵蓋）
      const perk = field === "coverage" ? discountInPerks(x, a.perks ?? []) : undefined;
      if (perk === "hint") continue;
      // 第 1 次有同一句原文的另一種寫法：併進那一題，不重複問（規則 8.12）
      const twin = field === "rules" && units.find(u => u.field === "rules" && u.reasons.includes(READ_ONCE.differ) && (sameRuleOtherShape(u.value, x) || sameQuoteNoOperator(u.value, x)));
      if (twin) { twin.reasons.push(`另一次寫成：${item.show([x]).join("；")}`); continue; }
      units.push({ field, label: FIELD_LABEL[field], text: item.show([x]).join("；"), value: x, evidence: x?.evidence ?? [],
        // 引文也要查：規則 8.11 會直接採用只讀到一次的排除，不能採用一句編出來的原文
        ...((rs: string[]) => ({ passed: !rs.length, reasons: rs }))([...new Set([...(perk === "count" ? [] : [READ_ONCE.second]), ...evidenceProblems(x?.evidence ?? [], texts)])]) });
    }
  }
  return units;
}
