import type { MonitorReport, PageResult } from "./run";

/**
 * 規則 8.3.5：看得到我們存的票價，才算「有在盯」（2026-12-31 Camilla 同意，決定 145）。
 * 為什麼：打得開不等於盯得到。阿姆斯特丹卡、薩爾斯堡卡的票價要跑 JavaScript 才出現，頁面每天「沒變」，改價一定漏。
 *
 * 這個檔只做純計算、不引用 node 的東西，/admin 畫面才能直接用。
 */

const CUR = "NT\\$|HK\\$|US\\$|MOP\\$|\\$|¥|￥|€|£|₩|円|원|歐元|日圓|日元|yen\\b|won\\b|Kč|Ft\\b|CHF|JPY|EUR|USD|GBP|KRW|CZK|HUF|HKD|MOP|TWD";
const NUM = "\\d(?:[\\d.,'’ ]*\\d)?";
const BEFORE = new RegExp(`(?:${CUR})\\s?(${NUM})`, "gi");
const AFTER = new RegExp(`(${NUM})(?:[.,][-–—]+)?\\s?(?:${CUR})`, "gi");

/** 「1,200」「1.200」「1 200」是一千二，「8,50」「8.5」是八塊半：最後一組剛好 3 位數當千分位，1～2 位當小數 */
function toNumber(raw: string): number {
  const s = raw.replace(/[\s'’]/g, "");
  const m = s.match(/^(.*)[.,](\d{1,2})$/);
  return m ? Number(`${m[1].replace(/[.,]/g, "")}.${m[2]}`) : Number(s.replace(/[.,]/g, ""));
}

/**
 * 一句話裡跟幣別寫在一起的金額。「24 hours €67」只有 67；24 是時數不是票價。
 * 已知會多認的：「Class 2 CHF 232」夾在中間的幣別分不出屬於哪邊，2 和 232 都會列（「74,000 YEN 37,000 YEN」要兩個都認，所以不擋）
 */
export function amountsIn(line: string): number[] {
  const out = new Set<number>();
  for (const re of [BEFORE, AFTER]) for (const m of line.matchAll(re)) {
    const raw = m[1].trim();
    // 空格可能是千分位（1 200 Kč），也可能只是兩個數字相鄰（7 29 €）：不是千分位寫法就只取靠幣別那個
    const parts = raw.split(" ");
    const grouped = parts.length === 1 || (/^\d{1,3}$/.test(parts[0]) && parts.slice(1).every((p, i) => (i === parts.length - 2 ? /^\d{3}([.,]\d{1,2})?$/ : /^\d{3}$/).test(p)));
    out.add(toNumber(grouped ? raw : re === BEFORE ? parts[0] : parts[parts.length - 1]));
  }
  return [...out];
}

/** 這頁拿來比對的句子裡，看得到哪幾張票的票價。只看比對用的句子：沒拿來比的地方就算有票價，改了也不會通知 */
export function passesWithPrice(lines: string[], passes: { passId: string; prices?: number[] }[]): string[] {
  const seen = new Set(lines.flatMap(amountsIn));
  return passes.filter(p => p.prices?.some(x => seen.has(x))).map(p => p.passId);
}

export interface PassCoverage {
  seen: number;
  total: number;
  /** 看不到票價的，照地區與原因合成一行。names 是「票的系列（天數、天數）」：只寫「2 日」看不出是哪張 */
  missing: { regionName: string; reason: string; count: number; names: string[] }[];
}

const OPENED = new Set<PageResult["status"]>(["baseline", "same", "pending", "changed"]);
const reasonOf = (pages: PageResult[]) =>
  pages.some(p => OPENED.has(p.status) && p.mode === "pdf") ? "票價可能在 PDF，只知道檔案有沒有換"
    : pages.some(p => OPENED.has(p.status) && !p.gone) ? "頁面打得開，但看不到票價"
      : "頁面抓不到";

/** 從一天的報告算每張票有沒有在盯。12-31 以前的報告沒有記票價，回 null（畫面不顯示，不假裝全部看不到） */
export function passCoverage(report: Pick<MonitorReport, "pages">): PassCoverage | null {
  if (!report.pages.some(p => p.priceSeen)) return null;
  const byPass = new Map<string, { name: string; groupName?: string; regionName: string; pages: PageResult[] }>();
  for (const pg of report.pages) for (const p of pg.passes) {
    const e = byPass.get(p.passId) ?? { name: p.name, groupName: p.groupName, regionName: p.regionName ?? p.region, pages: [] };
    e.pages.push(pg);
    byPass.set(p.passId, e);
  }
  const groups = new Map<string, { regionName: string; reason: string; count: number; series: Map<string, string[]> }>();
  let seen = 0;
  for (const [id, e] of byPass) {
    if (e.pages.some(p => p.priceSeen?.includes(id))) { seen++; continue; }
    const reason = reasonOf(e.pages);
    const g = groups.get(`${e.regionName}|${reason}`) ?? { regionName: e.regionName, reason, count: 0, series: new Map() };
    const s = e.groupName ?? "";
    g.count++;
    g.series.set(s, [...(g.series.get(s) ?? []), e.name]);
    groups.set(`${e.regionName}|${reason}`, g);
  }
  const missing = [...groups.values()].sort((a, b) => b.count - a.count).map(({ series, ...g }) => ({
    ...g, names: [...series].map(([s, ns]) => (s ? `${s}（${ns.join("、")}）` : ns.join("、"))),
  }));
  return { seen, total: byPass.size, missing };
}
