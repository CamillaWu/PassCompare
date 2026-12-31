import type { ItineraryItem, SearchResults, StayKind } from "../types/schema";
import { LUNCH_MINUTES } from "./timeline";
import { SITE_STAY_MINUTES } from "./stay-times";
import { PLACE_STAY_MINUTES } from "./place-stay-times";

/**
 * 每個地點待多久：網站估，旅客不用填（規則 3.5，決定 115、120，2026-12-30 Camilla 選乙）。純函式。
 * 順序：① 站上景點查到的建議時間（stay-times.ts）② 熱門景點 10 個裡站上沒收的，用 Google 地點 ID 查（place-stay-times.ts，決定 146）
 * ③ 名稱認得出的樂園、動物園 ④ 自己搜的地點看 Google 種類 ⑤ 90 分鐘。
 *
 * 為什麼還要 ③～⑤：旅客自己搜的地點、新地區的門票、查不到建議時間的景點也要有數字。
 * 為什麼只分幾級：時刻本來就是推算的，小時票另外留 2 小時緩衝，只有待很久的地點會超過緩衝、把小時票算得太划算。
 */
export const DEFAULT_STAY_MINUTES = 90;
const PLACE_STAY = new Map(Object.entries(PLACE_STAY_MINUTES));
const FULL_DAY_MINUTES = 480;
const HALF_DAY_MINUTES = 180;
const MUSEUM_MINUTES = 120;
const KIND_MINUTES: Record<StayKind, number> = { full_day: FULL_DAY_MINUTES, half_day: HALF_DAY_MINUTES, museum: MUSEUM_MINUTES, meal: DEFAULT_STAY_MINUTES };

/** 給旅客看的說明：行程頁、計算前提都用這一句。直接用上面的數字組，改了預設，說明才會跟著對 */
export const STAY_RULE_TEXT = `熱門景點照網路上查到的建議時間，自己搜的美術館、博物館 ${MUSEUM_MINUTES / 60} 小時，動物園、水族館 ${HALF_DAY_MINUTES / 60} 小時，樂園、滑雪場 ${FULL_DAY_MINUTES / 60} 小時，其他地點 ${DEFAULT_STAY_MINUTES} 分鐘；沒寫午餐的那天，中午多留 ${LUNCH_MINUTES / 60} 小時吃飯`;

/** 名稱有樂園、動物園的字，但不是去玩一整天的：車站、站牌、飯店、商店、塔、商場 */
const NOT_THE_PLACE = /站|駅|前\s*[（(]|station|飯店|酒店|旅館|ホテル|hotel|商店|store|\bshop|塔|タワー|tower|商場|購物|\bmall\b|citywalk/i;
/** 半天的先比：「樂天世界水族館」是水族館，LEGOLAND Discovery Centre 是商場裡的室內館，都不是整座樂園 */
const HALF_DAY = /動物園|動植物園|水族館|水族馆|水族園|海洋世界|marine world|legoland discovery|動物公園|\bzoo\b|aquarium|tiergarten|tierpark/i;
const FULL_DAY = /迪士尼|ディズニー|disney|環球影城|ユニバーサル・?スタジオ|universal studios|樂天世界|lotte world|樂高樂園|legoland|海洋公園|ocean park|愛寶樂園|everland|富士急樂園|富士急ハイランド|fuji-?q highland|歐洲主題樂園|europa-?park|主題樂園|遊樂園|theme park|amusement park|滑雪場|スキー場|ski resort/i;

export function defaultStayMinutes(name: string | undefined, kind?: StayKind): number {
  if (!name || NOT_THE_PLACE.test(name)) return DEFAULT_STAY_MINUTES;
  if (HALF_DAY.test(name)) return HALF_DAY_MINUTES;
  if (FULL_DAY.test(name)) return FULL_DAY_MINUTES;
  return kind ? KIND_MINUTES[kind] : DEFAULT_STAY_MINUTES;
}

/**
 * 行程項目待多久。門票項目只有編號，名稱要從資料查；去的是門票裡的某個地點時（siteId），看那個地點的名稱。
 * 路段和比價引擎共用這一支，兩邊的時刻才不會不一樣
 */
export function stayLookup(attractions: SearchResults["attractions"]): (item: ItineraryItem) => number {
  const names = new Map<string, string>();
  const looked = new Map<string, number>();
  for (const a of attractions) for (const t of a.ticketOptions) {
    names.set(t.id, a.name);
    if (SITE_STAY_MINUTES[a.id]) looked.set(t.id, SITE_STAY_MINUTES[a.id]);
    for (const s of a.includedPlaces ?? []) names.set(`${t.id}#${s.id}`, s.name);
  }
  return item => {
    if (item.type === "transport") return 0;
    // 用 ID 不用名稱：Google 的名稱會隨語言變，也不能存。用 Map 是因為 ID 來自存檔的行程，不能碰到物件的內建屬性
    const popular = item.type === "place" && item.placeId ? PLACE_STAY.get(item.placeId) : undefined;
    if (popular) return popular;
    if (item.type !== "ticket") return defaultStayMinutes(item.name, item.type === "place" ? item.stayKind : undefined);
    // 只去門票裡的某一個地點：整張票的建議時間太長，看那個地點自己的名稱
    const site = item.siteId ? names.get(`${item.refId}#${item.siteId}`) : undefined;
    return site ? defaultStayMinutes(site) : looked.get(item.refId) ?? defaultStayMinutes(names.get(item.refId));
  };
}

/**
 * 地點名稱下面那一行最前面的「約 2.5 小時」（決定 128、131，2026-12-31 Camilla 選乙）。
 * 為什麼要顯示：只在 ⓘ 寫規則，看不出哪個地點估錯。數字直接拿推算時刻用的那一個，畫面和計算才不會對不上。
 * 沒算進時刻的不顯示：還沒確認的地點、搭一趟車（跟 dayTimeline、countableDays 同一套）
 */
export function stayLabel(item: ItineraryItem, stayOf: (item: ItineraryItem) => number): string | undefined {
  if (item.pending || item.type === "transport") return undefined;
  const m = stayOf(item);
  return `約 ${m < 60 ? `${m} 分鐘` : `${m / 60} 小時`}`;
}
