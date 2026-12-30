import type { ItineraryItem, SearchResults } from "../types/schema";

/**
 * 每個地點待多久：網站照地點名稱預設，旅客不用填（規則 3.5，決定 115，2026-12-30 Camilla 選乙）。純函式。
 *
 * 為什麼看名稱、不逐張門票填：旅客自己搜的地點、新地區的門票也要適用，逐張填一定會漏。
 * 為什麼只分三級：時刻本來就是推算的，小時票另外留 2 小時緩衝，只有待很久的地點會超過緩衝、把小時票算得太划算。
 */
export const DEFAULT_STAY_MINUTES = 90;
const FULL_DAY_MINUTES = 480;
const HALF_DAY_MINUTES = 180;

/** 給旅客看的說明：行程頁、計算前提都用這一句。直接用上面的數字組，改了預設，說明才會跟著對 */
export const STAY_RULE_TEXT = `每個地點停留 ${DEFAULT_STAY_MINUTES} 分鐘，動物園、水族館 ${HALF_DAY_MINUTES / 60} 小時，樂園、滑雪場 ${FULL_DAY_MINUTES / 60} 小時`;

/** 名稱有樂園、動物園的字，但不是去玩一整天的：車站、站牌、飯店、商店、塔、商場 */
const NOT_THE_PLACE = /站|駅|前\s*[（(]|station|飯店|酒店|旅館|ホテル|hotel|商店|store|\bshop|塔|タワー|tower|商場|購物|\bmall\b|citywalk/i;
/** 半天的先比：「樂天世界水族館」是水族館，LEGOLAND Discovery Centre 是商場裡的室內館，都不是整座樂園 */
const HALF_DAY = /動物園|動植物園|水族館|水族馆|水族園|海洋世界|marine world|legoland discovery|動物公園|\bzoo\b|aquarium|tiergarten|tierpark/i;
const FULL_DAY = /迪士尼|ディズニー|disney|環球影城|ユニバーサル・?スタジオ|universal studios|樂天世界|lotte world|樂高樂園|legoland|海洋公園|ocean park|愛寶樂園|everland|歐洲主題樂園|europa-?park|主題樂園|遊樂園|theme park|amusement park|滑雪場|スキー場|ski resort/i;

export function defaultStayMinutes(name: string | undefined): number {
  if (!name || NOT_THE_PLACE.test(name)) return DEFAULT_STAY_MINUTES;
  if (HALF_DAY.test(name)) return HALF_DAY_MINUTES;
  if (FULL_DAY.test(name)) return FULL_DAY_MINUTES;
  return DEFAULT_STAY_MINUTES;
}

/**
 * 行程項目待多久。門票項目只有編號，名稱要從資料查；去的是門票裡的某個地點時（siteId），看那個地點的名稱。
 * 路段和比價引擎共用這一支，兩邊的時刻才不會不一樣
 */
export function stayLookup(attractions: SearchResults["attractions"]): (item: ItineraryItem) => number {
  const names = new Map<string, string>();
  for (const a of attractions) for (const t of a.ticketOptions) {
    names.set(t.id, a.name);
    for (const s of a.includedPlaces ?? []) names.set(`${t.id}#${s.id}`, s.name);
  }
  return item => {
    if (item.type === "transport") return 0;
    if (item.type !== "ticket") return defaultStayMinutes(item.name);
    return defaultStayMinutes((item.siteId ? names.get(`${item.refId}#${item.siteId}`) : undefined) ?? names.get(item.refId));
  };
}
