import type { ItineraryDay, ItineraryItem } from "../types/schema";

/**
 * 推算每天幾點到哪裡（契約 v3.15，決定 50）。純函式，路段與比價引擎共用同一套，兩邊才不會一個說 14:00 一個說 15:00。
 *
 * 只拿來比價（小時票的有效時間），不拿來查路線：查路線的出發時間照舊（NAVITIME 省額度：路段不看時間）。
 *
 * 規則：
 *  - 當天出發時間 startTime，沒填 09:00
 *  - 每個項目「到達＝上一站離開＋30 分」（還不知道車程，先估）、「離開＝到達＋停留」，停留照地點預設（stay.ts，規則 3.5）
 *  - 沒寫午餐的那天，中午多留 1 小時（規則 3.6）
 *  - 當天結束＝最後一站離開＋30 分（回住宿）
 *
 * 推算一定有誤差，所以引擎判斷小時票時另外留 2 小時緩衝（Camilla 選乙）。
 */

export const DEFAULT_START = "09:00";
/** 還不知道路段要多久，先用這個值 */
export const ASSUMED_LEG_MINUTES = 30;

/** 沒寫午餐時多留的時間（規則 3.6，決定 143，2026-12-31 Camilla 選甲） */
export const LUNCH_MINUTES = 60;
const NOON = 12 * 60;
/** 這段時間到的餐廳當成午餐 */
const LUNCH_FROM = 11 * 60, LUNCH_UNTIL = 14 * 60;
/** 待這麼久的地點（樂園、動物園）多半在裡面吃，不另外加 */
const EAT_INSIDE_MINUTES = 180;

/** 「午餐後去…」「吃完午餐」講的是別的時間，那一項本身不是午餐 */
const AFTER_LUNCH = /(吃完|用完|吃過)(午餐|午飯|中餐)|(午餐|午飯|中餐)(之後|以後|後|后)|after lunch/gi;
const LUNCH = /午餐|中午.{0,3}吃|午飯|中餐(?!廳|馆|館)|\blunch\b|\bbrunch\b|昼食|ランチ|점심/i;
const OTHER_MEAL = /早餐|早飯|晚餐|晚飯|宵夜|消夜|breakfast|dinner|supper|朝食|夕食|아침|저녁/i;
const EATERY = /餐廳|餐厅|食堂|レストラン|\brestaurant\b/i;

/**
 * 這天有沒有排午餐。先看有沒有寫明，再看中午前後到的是不是餐廳。
 * 認不出來就當沒有：多留 1 小時會讓小時票少算省錢，比多算保守（CLAUDE.md 規則 3）
 */
function hasLunch(items: ItineraryItem[], arriveAt: (id: string) => number | undefined): boolean {
  return items.some(item => {
    const name = "name" in item ? item.name : "";
    const text = `${name} ${item.pastedText ?? ""}`.replace(AFTER_LUNCH, " ");
    if (LUNCH.test(text)) return true;
    // 寫明是早餐、晚餐的不算午餐，就算推算出來剛好是中午
    if (OTHER_MEAL.test(text)) return false;
    const eatery = (item.type === "place" && item.stayKind === "meal") || EATERY.test(name);
    const at = arriveAt(item.instanceId);
    return eatery && at !== undefined && at >= LUNCH_FROM && at <= LUNCH_UNTIL;
  });
}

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
  const plain = layOut(day.items, start, stayOf, false);
  // 12:00 以後才出發的多半吃過了。先不加午餐排一次，才知道中午前後排的是什麼
  if (start >= NOON || hasLunch(day.items, id => plain.items.get(id)?.arrive)) return plain;
  return layOut(day.items, start, stayOf, true);
}

function layOut(list: ItineraryItem[], start: number, stayOf: (item: ItineraryItem) => number, addLunch: boolean): DayTimeline {
  const items = new Map<string, { arrive: number; leave: number }>();
  let t = start;
  let lunchDue = addLunch;
  for (const item of list) {
    // 「搭一趟車」只給算術驗收題用，沒有地點，不佔時間
    if (item.type === "transport") continue;
    const arrive = t + ASSUMED_LEG_MINUTES;
    const stay = stayOf(item);
    let leave = arrive + stay;
    // 第一個待到 12:00 以後的地點，吃完午餐才離開
    if (lunchDue && leave >= NOON) {
      if (stay < EAT_INSIDE_MINUTES) leave += LUNCH_MINUTES;
      lunchDue = false;
    }
    items.set(item.instanceId, { arrive, leave });
    t = leave;
  }
  return { start, items, end: items.size ? t + ASSUMED_LEG_MINUTES : start };
}
