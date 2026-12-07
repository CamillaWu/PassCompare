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

/** 那天適用哪一筆：照清單順序，第一筆包含那天的 */
export function entryOn(item: Priced, date: Date): Entry | undefined {
  return item.priceByDate?.find(e => inRange(date, e.from, e.to));
}

/**
 * 那天的價格。沒有日期時取保守值：
 *  - "low"（門票）：所有可能的價格裡最低的，單買少算 → 通票省的錢少算
 *  - "high"（通票）：最高的，通票成本多算 → 一樣是省的錢少算
 * 休館／停售那幾段不算進保守值（那段根本買不到）；那天休館也照基本價或該段價格算，只回報 closed 讓引擎提醒
 */
export function priceOn(item: Priced, date: Date | undefined, conservative: "low" | "high"): { price: number; closed?: Entry; byDate: boolean } {
  const table = item.priceByDate ?? [];
  if (!table.length) return { price: item.price, byDate: false };
  if (!date) {
    const all = [item.price, ...table.filter(e => !e.closed && e.price !== undefined).map(e => e.price!)];
    return { price: conservative === "low" ? Math.min(...all) : Math.max(...all), byDate: true };
  }
  const e = entryOn(item, date);
  if (!e) return { price: item.price, byDate: true };
  return { price: e.price ?? item.price, ...(e.closed ? { closed: e } : {}), byDate: true };
}
