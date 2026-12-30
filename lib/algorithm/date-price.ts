import type { z } from "zod";
import type { PriceByDateSchema } from "../types/schema";

/**
 * 依日期的價格（v3.12，決定 46，2026-12-08 Camilla 選乙）。
 *
 * 為什麼要有：奧地利很多票分季節（Salzburg Card 旺淡季、纜車夏冬）、某天起漲價、冬天休館。
 * 只記一個價格，淡季去的人會算錯。行程本來就有出發日期，引擎查得到那天的價。
 *
 * 純函式，不呼叫任何 AI（CLAUDE.md 規則 3）。
 */
export type PriceByDate = z.infer<typeof PriceByDateSchema>;
type Entry = PriceByDate[number];

/** 有價格表的東西：門票、通票都是 */
interface Priced {
  price: number;
  priceByDate?: PriceByDate;
}

/** 支援 YYYY-MM-DD，以及每年重複的 MM-DD（例如 11-01～03-31，會跨年）。限定日的通票（usableOn）也用這個 */
export function inRange(date: Date, start: string, end: string): boolean {
  const ymd = date.toISOString().slice(0, 10);
  if (start.length === 10 && end.length === 10) return ymd >= start && ymd <= end;
  const md = ymd.slice(5);
  return start <= end ? md >= start && md <= end : md >= start || md <= end;
}

/** 那筆期間包含這天嗎。weekdays 只有休館會填（v3.45） */
const covers = (e: Entry, date: Date) => inRange(date, e.from, e.to) && (!e.weekdays || e.weekdays.includes(date.getUTCDay()));

/**
 * 那天的價格。沒有日期時取保守值：
 *  - "low"（門票）：所有可能的價格裡最低的，單買少算 → 通票省的錢少算
 *  - "high"（通票）：最高的，通票成本多算 → 一樣是省的錢少算
 * 休館／停售那幾段不算進保守值（那段根本買不到）；那天休館也照基本價或該段價格算，只回報 closed 讓引擎提醒。
 * 休館和價格分開找（v3.45）：以前只取第一筆符合的，加了「每週一休館」就會把同一天的旺季價蓋掉。
 * byDate：價格會不會隨日期變。只寫了休館的票不算，才不會被說成「依季節不同價」
 */
export function priceOn(item: Priced, date: Date | undefined, conservative: "low" | "high"): { price: number; closed?: Entry; byDate: boolean } {
  const table = item.priceByDate ?? [];
  const priced = table.filter(e => e.price !== undefined);
  const byDate = priced.length > 0;
  if (!date) {
    const all = [item.price, ...priced.filter(e => !e.closed).map(e => e.price!)];
    return { price: conservative === "low" ? Math.min(...all) : Math.max(...all), byDate };
  }
  const closed = table.find(e => e.closed && covers(e, date));
  return { price: priced.find(e => covers(e, date))?.price ?? item.price, ...(closed ? { closed } : {}), byDate };
}

const dayDate = (startDate: string, dayIndex: number) => new Date(Date.parse(`${startDate}T00:00:00Z`) + (dayIndex - 1) * 86_400_000);

/** 行程第幾天去，那天休館嗎（規則 5.20）。沒填出發日不知道是星期幾，回 undefined、畫面不標 */
export function closureOnDay(item: Priced, startDate: string | undefined, dayIndex: number): Entry | undefined {
  return startDate ? priceOn(item, dayDate(startDate, dayIndex), "low").closed : undefined;
}

/** 三角形點開的說明：「1/5（二）沒開：每週二休館」 */
export function closureText(closed: Entry, startDate: string, dayIndex: number): string {
  const d = dayDate(startDate, dayIndex);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}（${"日一二三四五六"[d.getUTCDay()]}）沒開${closed.note ? `：${closed.note}` : ""}`;
}
