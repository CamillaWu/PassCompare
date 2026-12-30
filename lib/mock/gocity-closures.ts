import { PassSchema, type Coverage, type Pass, type Source } from "../types/schema";

// ==========================================
// London Pass、Go City 紐約：官網景點頁寫得出日期的休館與營業日（決定 64、規則 4.17，2026-12-31 補）
//
// 為什麼要有這份：讀條款時只存了景點清單頁，清單只有「Closed - back in April」這種短標註，
// 所以整年都當不能用（太保守）；倫敦眼的休館日反而只寫進備註，那兩週照樣算免費（太樂觀）。
// 每個景點自己的頁面有寫確切日期，這裡照那一頁填。
//
// 為什麼不寫進 extracted/：那些檔案由 publish 產生，重跑就會被蓋掉（同 osaka-amazing-closures.ts）。
//
// 怎麼填（寧可多擋，不要算得太樂觀，CLAUDE.md 規則 3）：
//  - 每年都會休的季節性休館用「月-日」，不寫年份：只擋到 2027 年重開，隔年冬天就會被算成免費
//  - 官網只寫月份的，整個月都當還沒開
//  - 官網只寫重開日、沒寫哪天收班的，11/1 起當休季
// 不收（維持不算錢）：只寫「Spring」「Seasonal」的（天文台、洋基、溫莎巴士、紐約聖誕行程），
//  以及溫布利（清單寫 9/21 前不能用、景點頁卻列出本週時段，兩頁對不起來）
// ==========================================

type Closure = { nameInTerms: string; ranges: { start: string; end: string; weekdays?: number[] }[]; text: string; quote: string; page: string };

/** 只寫重開日、沒寫哪天收班的，從這天起保守當休季 */
const SEASON_END = "11-01";

export const LONDON_CLOSURES: Closure[] = [
  { nameInTerms: "The London Eye", page: "london-eye", ranges: [{ start: "2027-01-11", end: "2027-01-24" }], text: "2027/1/11～1/24 休館維修", quote: "The London Eye will be closed for maintenance from January 11–24, 2027." },
  { nameInTerms: "The Royal Mews, Buckingham Palace", page: "royal-mews", ranges: [{ start: "11-02", end: "03-03" }], text: "11/2～3/3 冬季休館", quote: "closed from November 2, 2026 to March 3, 2027 for the winter season" },
  { nameInTerms: "Wernher Collection at Ranger’s House", page: "wernher-collection-rangers-house", ranges: [{ start: "09-21", end: "04-30" }, { start: "08-15", end: "08-15" }], text: "9/21～4/30 與 8/15 休館", quote: "Closed from September 21, 2026 – April 30, 2027." },
  { nameInTerms: "Jason’s Original Little Venice Canal Boat Trip", page: "jasons-canal-boat-trip", ranges: [{ start: SEASON_END, end: "04-30" }], text: "11 月～4 月停駛（官網只寫 4 月重開，4 月先當作還沒開）", quote: "Closed for the season – reopening April 2027" },
  { nameInTerms: "Christmas Lights Walking Tour", page: "christmas-lights-walking-tour", ranges: [{ start: "01-01", end: "11-30" }], text: "只有 12/1～12/31 有場次", quote: "This attraction is seasonal and only runs from December 1–31." },
];

export const NYC_CLOSURES: Closure[] = [
  { nameInTerms: "Shake, Rattle & Roll Dueling Pianos Show", page: "shake-rattle-roll-dueling-pianos-show", ranges: [{ start: "01-01", end: "12-31", weekdays: [1, 2, 3, 4, 5] }], text: "只有週六、週日有場次", quote: "Weekends only" },
  { nameInTerms: "Luna Park at Coney Island", page: "luna-park-coney-island-24-ride-pass", ranges: [{ start: SEASON_END, end: "03-27" }], text: "冬季休園，3/28 重開（官網沒寫收班日，11 月起先當作休園）", quote: "Closed for the season – reopens March 28, 2027." },
  { nameInTerms: "Deno's Wonder Wheel at Coney Island", page: "denos-wonder-wheel-coney-island", ranges: [{ start: SEASON_END, end: "03-20" }], text: "冬季休園，3/21 重開（官網沒寫收班日，11 月起先當作休園）", quote: "Closed for the season – reopens March 21, 2027." },
  { nameInTerms: "The Beast Speedboat Ride", page: "beast-speedboat-ride", ranges: [{ start: SEASON_END, end: "05-07" }], text: "冬季停駛，5/8 重開（官網沒寫收班日，11 月起先當作停駛）", quote: "This attraction is closed for the season – reopens May 8, 2027." },
  { nameInTerms: "Surrey Bike Rental on Governors Island", page: "surrey-rental-govenors-island", ranges: [{ start: SEASON_END, end: "03-14" }], text: "冬季停租，3/15 重開（官網沒寫收班日，11 月起先當作停租）", quote: "Closed for the season – reopens March 15, 2027." },
];

const withClosures = (list: Closure[], city: string) => (pass: Pass): Pass => {
  const used = new Map<string, Source>();
  const coverage = pass.coverage.map((c): Coverage => {
    const hit = list.find(x => x.nameInTerms === c.nameInTerms);
    // 以後重讀條款、AI 自己讀到日期時，用條款那筆，不要重複
    if (!hit || c.conditions.some(k => k.kind === "unavailable_dates")) return c;
    const id = `gc_page_${hit.page}`;
    used.set(id, { id, tier: "official_other", name: `Go City 景點頁：${hit.nameInTerms}`, url: `https://gocity.com/en/${city}/attractions/${hit.page}`, fetched_at: "2026-12-30T19:00:00Z" });
    return {
      ...c,
      // 只拿掉「官網標註…」那條短標註，換成日期；別的條件（每處限一次、要預約、其他限制）照留
      conditions: [...c.conditions.filter(k => !(k.kind === "other" && k.text.startsWith("官網標註"))), { kind: "unavailable_dates", ranges: hit.ranges, text: hit.text }],
      evidence: [...(c.evidence ?? []), { sourceId: id, quote: hit.quote }],
    };
  });
  return used.size ? PassSchema.parse({ ...pass, coverage, sources: [...(pass.sources ?? []), ...used.values()] }) : pass;
};

export const withLondonClosures = withClosures(LONDON_CLOSURES, "london");
export const withNycClosures = withClosures(NYC_CLOSURES, "new-york");
