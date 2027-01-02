/**
 * 背景讀取：門票價是不是「今天」適用的、效期引文怎麼補（功能規格規則 8.34、8.36，2027-01-01 決定 164）。
 * 起因：紐倫堡三個市立博物館的官網還列著舊價 €7.50，新價 €9 放在旁邊的連結裡。舊價真的在頁上，
 * 所以「原句在不在官網」擋不住。純文字規則，不用 AI，驗收腳本可以直接測
 */
import { hasPrice } from "./page-check";

const MONTHS: [RegExp, number][] = [
  [/^(jan|jän|gen|ene|sty|led)/i, 1], [/^(feb|fév|fev|lut|úno)/i, 2], [/^(mar|mär|maa|břez)/i, 3], [/^(apr|avr|abr|kwi|dub)/i, 4],
  [/^(may|mai|mag|mei|maj|kvě)/i, 5], [/^(jun|juin|giu|cze|červn)/i, 6], [/^(jul|juil|lug|lip|červen?c)/i, 7], [/^(aug|août|aoû|ago|sie|srp)/i, 8],
  [/^(sep|set|wrz|zář)/i, 9], [/^(oct|okt|ott|out|paź|říj)/i, 10], [/^(nov|lis)/i, 11], [/^(dec|dez|déc|dic|gru|pros)/i, 12],
];
const monthOf = (w: string) => MONTHS.find(([re]) => re.test(w))?.[1];
const iso = (y: number, m: number, d: number) => m >= 1 && m <= 12 && d >= 1 && d <= 31 ? `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}` : null;

/** 句子裡的日期（ISO），附在句中的位置。只認有年份的：沒年份的多半是每年的季節，不是漲價日 */
function datesIn(text: string): { at: number; date: string }[] {
  const out: { at: number; date: string }[] = [];
  const add = (at: number, d: string | null) => { if (d) out.push({ at, date: d }); };
  for (const m of text.matchAll(/(?<!\d)(\d{1,2})[./]\s?(\d{1,2})[./]\s?(20\d\d)(?!\d)/g)) add(m.index, iso(+m[3], +m[2], +m[1]));
  for (const m of text.matchAll(/(?<!\d)(20\d\d)[-/.年]\s?(\d{1,2})[-/.月]\s?(\d{1,2})(?!\d)/g)) add(m.index, iso(+m[1], +m[2], +m[3]));
  for (const m of text.matchAll(/(?<!\d)(\d{1,2})(?:\.|st|nd|rd|th|er)?\s+(?:de\s+|of\s+)?(\p{L}{3,})\.?,?\s+(?:de\s+)?(20\d\d)(?!\d)/gu)) add(m.index, iso(+m[3], monthOf(m[2]) ?? 0, +m[1]));
  for (const m of text.matchAll(/(\p{L}{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,\s*(20\d\d)(?!\d)/gu)) add(m.index, iso(+m[3], monthOf(m[1]) ?? 0, +m[2]));
  return out;
}

/** 「從…起」「到…為止」。前面緊接著這些字，日期才算生效日或截止日；其他日期（公告日）不管 */
const FROM = /(?:\bab|\bseit|\bfrom|\bas of|\bstarting|\beffective|\bsince|\bà partir du|\bdès le|\bdal|\ba partir del?|\bdesde(?: el)?|\bvanaf|\bfra|\bfrån|\bod|\balates)(?:\s+(?:dem|the|on))?\s*$/i;
const UNTIL = /(?:\bbis(?: zum)?|\buntil|\btill|\bup to|\bthrough|\bvalid to|\bjusqu['’]au|\bfino al|\bhasta(?: el)?|\baté|\btot(?: en met)?|\btil|\bt\.?o\.?m\.?|\bdo|\bkuni)\s*$/i;

type Bound = { kind: "from" | "until"; date: string };
function bounds(text: string): Bound[] {
  const t = text.normalize("NFKC").replace(/\u00AD/g, "").replace(/\s+/g, " ");
  return datesIn(t).flatMap(({ at, date }): Bound[] => {
    const before = t.slice(Math.max(0, at - 24), at);
    const after = t.slice(at, at + 24);
    if (FROM.test(before) || /^[\d./年月日\s-]+(?:から|より|起)/.test(after)) return [{ kind: "from", date }];
    if (UNTIL.test(before) || /^[\d./年月日\s-]+(?:まで|止|為止)/.test(after)) return [{ kind: "until", date }];
    return [];
  });
}

/**
 * 原句自己寫了日期、而今天不適用：回原因；沒問題回 null。
 * 一句裡同時有「到 1/31」和「從 2/1 起」兩欄（動物園的票價表）分不出價格屬於哪一欄，這裡不判，交給看整頁的那一步
 */
export function notValidToday(quote: string, today: string): string | null {
  const b = bounds(quote);
  if (b.length !== 1) return null;
  if (b[0].kind === "from" && b[0].date > today) return `${b[0].date} 才生效`;
  if (b[0].kind === "until" && b[0].date < today) return `只適用到 ${b[0].date}`;
  return null;
}

const PRICE_WORD = /preis|price|fee|admission|fare|tarif|prix|prezz|tariff|precio|preço|prijs|hinta|hinna|cen[ay]|料金|票價|價格/i;
const NEW_WORD = /\bneue?[nrs]?\b|\bnew\b|\bnouveaux?\b|\bnouvelles?\b|\bnuov[aei]\b|\bnuev[oa]s?\b|\bnov[áéýao]s?\b|\bnieuwe?\b|\bny[ae]?\b|\buudet\b|\buued\b|改定|新料金|新票價/i;

/** 頁面上連到「新票價」的站內連結：文字要有票價的字，再加上「新」或生效日。一般的「票價」連結不算，不然每頁都要多看 */
export function newPriceLinks(html: string, base: string, max = 2): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let u: URL;
    try { u = new URL(m[1].replace(/&amp;/g, "&"), base); } catch { continue; }
    if (u.protocol !== "https:" || u.host !== new URL(base).host || u.href === base) continue;
    const label = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (label.length > 120 || !PRICE_WORD.test(label) || !(NEW_WORD.test(label) || bounds(label).length)) continue;
    if (!out.includes(u.href)) out.push(u.href);
    if (out.length >= max) break;
  }
  return out;
}

/** 價格附近 200 字內有沒有寫生效日或截止日（同一頁並列新舊兩張表） */
export function datedPrices(text: string): boolean {
  const t = text.normalize("NFKC").replace(/\u00AD/g, "").replace(/\s+/g, " ");
  return datesIn(t).some(({ at }) => bounds(t.slice(Math.max(0, at - 24), at + 24)).length > 0 && hasPrice(t.slice(Math.max(0, at - 200), at + 200)));
}

/** 附給 AI 看的段落：只留有價格或日期的行和前後兩行。整頁附上去會多花好幾倍，選單和頁尾也沒有用 */
export function priceExcerpt(text: string, max = 5000): string {
  const lines = text.split("\n");
  const keep = new Set<number>();
  lines.forEach((l, i) => { if (hasPrice(l) || datesIn(l).length) for (let k = i - 2; k <= i + 2; k++) keep.add(k); });
  return lines.filter((_, i) => keep.has(i)).join("\n").slice(0, max);
}

/** 官網標明「效期」的寫法。只認有標題字的，內文隨便一個「1 day」可能是別張票 */
const VALIDITY_LABEL = /(?:Geltungsdauer|Gültigkeit(?:sdauer)?|Validity(?: period)?|Valid for|Period of validity|Durée de validité|Validità|Validez|Geldigheid|Gyldighed|Giltighet|Voimassaolo|有効期間|有效期間)\s*:?\s*(\d{1,3})\s*-?\s*(Tage?|days?|jours?|giorn[oi]|d[ií]as?|dagen|dage?|dagar|päivää?|日|天|Stunden|hours?|heures|ore|horas|uur|timer|timmar|tuntia|時間|小時)/gi;

/**
 * 規則 8.36：官網頁上標明效期、而且數字跟讀到的一樣的那一句。
 * 同一批頁面標出不同的天數就回 null：分不出哪個是這張票的
 */
export function validityLine(pages: { id: string; text: string }[], v: { days?: number; hours?: number }): { sourceId: string; quote: string } | null {
  const found = pages.flatMap(p => [...p.text.replace(/\u00AD/g, "").matchAll(VALIDITY_LABEL)].map(m => ({ sourceId: p.id, quote: m[0].replace(/\s+/g, " ").trim(), n: +m[1], hours: /^(Stunden|hours?|heures|ore|horas|uur|timer|timmar|tuntia|時間|小時)$/i.test(m[2]) })));
  if (!found.length || new Set(found.map(f => `${f.n}${f.hours}`)).size > 1) return null;
  const f = found[0];
  return (f.hours ? v.hours : v.days) === f.n ? { sourceId: f.sourceId, quote: f.quote } : null;
}

/** 規則 8.35：第一輪沒收到的景點，分成 AI 沒回答、核對沒過兩種（報告要分開寫，修的地方不一樣） */
export function toAskAgain(names: string[], answered: { nameInTerms: string }[], kept: { nameInTerms: string }[]): { all: string[]; silent: string[]; rejected: string[] } {
  const all = names.filter(n => !kept.some(k => k.nameInTerms === n));
  const silent = all.filter(n => !answered.some(a => a.nameInTerms === n));
  return { all, silent, rejected: all.filter(n => !silent.includes(n)) };
}
