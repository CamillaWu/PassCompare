import type { ItineraryDay, ItineraryItem } from "../types/schema";

/**
 * 推算每天幾點到哪裡（契約 v3.15，決定 50）。純函式，路段與比價引擎共用同一套，兩邊才不會一個說 14:00 一個說 15:00。
 *
 * 只拿來比價（小時票的有效時間），不拿來查路線：查路線的出發時間照舊（NAVITIME 省額度：路段不看時間）。
 *
 * 規則：
 *  - 當天出發時間 startTime，沒填 09:00
 *  - 每個項目「到達＝上一站離開＋30 分」（還不知道車程，先估）、「離開＝到達＋停留」，停留照地點預設（stay.ts，規則 3.5）
 *  - 當天結束＝最後一站離開＋30 分（回住宿）
 *
 * 推算一定有誤差，所以引擎判斷小時票時另外留 2 小時緩衝（Camilla 選乙）。
 */

export const DEFAULT_START = "09:00";
/** 還不知道路段要多久，先用這個值 */
export const ASSUMED_LEG_MINUTES = 30;

export interface DayTimeline {
  /** 出發時刻：當地時間從那天 0:00 起的分鐘數 */
  start: number;
  /** instanceId → 到達、離開的時刻（同樣是當天 0:00 起的分鐘數） */
  items: Map<string, { arrive: number; leave: number }>;
  /** 最後一站離開＋30 分。沒有項目就等於出發時刻 */
  end: number;
}

export function hhmmToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function minutesToHhmm(minutes: number): string {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

/** stayOf：每個項目待幾分鐘，用 stayLookup（stay.ts）做。門票項目只有編號，要有資料才查得到名稱 */
export function dayTimeline(day: Pick<ItineraryDay, "items" | "startTime">, stayOf: (item: ItineraryItem) => number): DayTimeline {
  const start = hhmmToMinutes(day.startTime ?? DEFAULT_START);
  const items = new Map<string, { arrive: number; leave: number }>();
  let t = start;
  for (const item of day.items) {
    // 「搭一趟車」只給算術驗收題用，沒有地點，不佔時間
    if (item.type === "transport") continue;
    const arrive = t + ASSUMED_LEG_MINUTES;
    const leave = arrive + stayOf(item);
    items.set(item.instanceId, { arrive, leave });
    t = leave;
  }
  return { start, items, end: items.size ? t + ASSUMED_LEG_MINUTES : start };
}
