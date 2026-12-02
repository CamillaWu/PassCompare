import type { Assumption, Itinerary, ItineraryDay } from "../types/schema";

/**
 * 「先不算」的項目（契約 v3.11，決定 45）。純函式，引擎與前端產生路段共用同一套，兩邊才不會算的不一樣。
 *
 *  - 待確認（pending）：程式搜到的地點可能不對，確認前門票與交通都不算（位置可能搜錯）
 *  - 還沒排（unscheduled）：本來就不在任何一天
 *  - 沒填價格的自訂項目：不算進總額。它不參與通票涵蓋、每個方案都要付，不影響哪個方案最划算
 *
 * 三種都寫進計算前提：記錄但不計算，要讓使用者看得到（CLAUDE.md 規則 3）
 */

/** 拿掉待確認的項目後的每一天。引擎、路段都用這個 */
export function countableDays(days: ItineraryDay[]): ItineraryDay[] {
  return days.map(d => (d.items.some(i => i.pending) ? { ...d, items: d.items.filter(i => !i.pending) } : d));
}

/** 「先不算」的計算前提。每個方案都一樣，不影響排名，所以不加旗標（比照決定 39a、43、44） */
export function notCountedNotes(itinerary: Pick<Itinerary, "days" | "unscheduled">): Assumption[] {
  const out: Assumption[] = [];
  const pending = itinerary.days.flatMap(d => d.items.filter(i => i.pending).map(() => d.dayIndex));
  if (pending.length) {
    out.push({
      key: "pending_items",
      label: "待確認的地點",
      value: `有 ${pending.length} 筆地點還沒確認（第 ${[...new Set(pending)].join("、")} 天），門票與交通都沒算進比價。確認之後會自動算進去`,
    });
  }
  const unscheduled = itinerary.unscheduled ?? [];
  if (unscheduled.length) {
    const alt = unscheduled.filter(i => i.alternative).length;
    out.push({
      key: "unscheduled_items",
      label: "還沒排的項目",
      value: `還沒排的 ${unscheduled.length} 個項目${alt ? `（其中 ${alt} 個是備選）` : ""}沒算進比價，排到某一天才算`,
    });
  }
  const noPrice = itinerary.days.flatMap(d => d.items).filter(i => i.type === "custom" && i.price === undefined && !i.pending);
  if (noPrice.length) {
    out.push({
      key: "custom_no_price",
      label: "沒填價格的自訂項目",
      value: `${noPrice.length} 個自訂項目沒填價格，總額沒算這幾筆。自訂項目每個方案都要付，不影響哪個方案最划算`,
    });
  }
  return out;
}
