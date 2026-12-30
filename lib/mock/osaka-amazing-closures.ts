import { PassSchema, type Coverage, type Pass, type Source } from "../types/schema";

// ==========================================
// 大阪周遊卡：設施頁有寫日期的公休與可用日期（決定 64、規則 4.17，2026-12-30 補）
//
// 為什麼要有這份：2026-12-09 存設施頁原文時略過了公休日，讀條款時看不到，
// 所以年底年初休館的地方在那幾天被算成免費，周遊卡看起來比實際划算。
//
// 為什麼不寫進 extracted/：那些檔案由 publish 產生，重跑就會被蓋掉（同 city-card-discounts.ts）。
// 只收寫得出日期的；「New Year holidays」這種沒寫哪幾天的、每週固定公休的不在這裡。
// ==========================================

const SOURCE: Source = {
  id: "osk_free_closures", tier: "official_other", name: "OSAKA AMAZING PASS 免費設施頁：公休日",
  url: "https://osaka-amazing-pass.com/en/service_free.html", fetched_at: "2026-12-30T14:30:00Z",
};

type Closure = { nameInTerms: string; ranges: { start: string; end: string }[]; text: string; quote: string };
const RIVER = [{ start: "07-13", end: "07-13" }, { start: "07-24", end: "07-25" }];

export const OSAKA_CLOSURES: Closure[] = [
  { nameInTerms: "Tombori River Cruise", ranges: RIVER, text: "7/13、7/24、7/25 停駛", quote: "Jul. 13, 24, and 25" },
  { nameInTerms: "WONDER CRUISE", ranges: RIVER, text: "7/13、7/24、7/25 停駛", quote: "Jul. 13, 24, and 25." },
  { nameInTerms: "Osaka Tennoji Zoo", ranges: [{ start: "12-29", end: "01-01" }], text: "12/29～1/1 休園", quote: "Dec. 29 to Jan. 1." },
  { nameInTerms: "Keitakuen Garden", ranges: [{ start: "12-29", end: "01-01" }], text: "12/29～1/1 休園", quote: "Dec. 29 to Jan. 1." },
  { nameInTerms: "Osaka Castle Museum", ranges: [{ start: "12-28", end: "01-01" }], text: "12/28～1/1 休館", quote: "Dec. 28 to Jan. 1." },
  { nameInTerms: "Osaka-jo Gozabune Boat", ranges: [{ start: "12-28", end: "01-03" }], text: "12/28～1/3 停駛", quote: "Dec. 28 to Jan. 3." },
  { nameInTerms: "Peace Osaka", ranges: [{ start: "12-28", end: "01-04" }], text: "12/28～1/4 休館", quote: "Dec. 28 to Jan. 4." },
  { nameInTerms: "Osaka Museum of Natural History", ranges: [{ start: "12-28", end: "01-04" }], text: "12/28～1/4 休館", quote: "Dec. 28 to Jan. 4." },
  { nameInTerms: "Nagai Botanical Garden", ranges: [{ start: "12-28", end: "01-04" }], text: "12/28～1/4 休園", quote: "Dec. 28 to Jan. 4." },
];

// 樂高樂園是反過來「只有這幾天能用」，而且官網只公布到 2 月，契約寫不成日期區間 → 當沒涵蓋並揭露（規則 4.2）
const LEGOLAND = "LEGOLAND® Discovery Center Osaka";
const LEGOLAND_QUOTE = "Days you can enter with the pass.";

const add = (c: Coverage, condition: Coverage["conditions"][number], quote: string): Coverage =>
  ({ ...c, conditions: [...c.conditions, condition], evidence: [...(c.evidence ?? []), { sourceId: SOURCE.id, quote }] });

export const withOsakaClosures = (pass: Pass): Pass => PassSchema.parse({
  ...pass,
  coverage: pass.coverage.map(c => {
    // 以後重讀條款、AI 自己讀到日期時，用條款那筆，不要重複
    if (c.conditions.some(k => k.kind === "unavailable_dates" || k.kind === "other")) return c;
    if (c.nameInTerms === LEGOLAND) return add(c, { kind: "other", text: "只有官網公布的日期能用，每個月不同，去之前先查" }, LEGOLAND_QUOTE);
    const hit = OSAKA_CLOSURES.find(x => x.nameInTerms === c.nameInTerms);
    return hit ? add(c, { kind: "unavailable_dates", ranges: hit.ranges, text: hit.text }, hit.quote) : c;
  }),
  sources: [...(pass.sources ?? []), SOURCE],
});
