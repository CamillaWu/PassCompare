import { PassSchema, type Coverage, type Pass, type Perk, type Source } from "../types/schema";

// ==========================================
// 瑞士登山鐵道：業者官網寫明的通票折扣（決定 105、規則 8.10，2026-12-30）
//
// 為什麼要有這份：Swiss Travel System 總頁對大部分的山只寫「Up to 50%」，AI 照規則不能當成確定的折扣，
// 所以只有總頁指名的山有算錢，First、哈德昆、皮拉圖斯、鐵力士都被當成全票，半價卡和 STP 少算很多。
// 業者自己的官網寫得更具體，這裡照業者寫的補上。
//
// 為什麼不寫進 extracted/：那些檔案由 publish 產生，重跑就會被蓋掉。放在這裡，兩邊的來源也分得清楚。
// ==========================================

const CHECKED = "2026-12-30T04:40:00Z";

const JUNGFRAU: Source = { id: "op_jungfrau", tier: "official_other", name: "少女峰鐵路官網價格試算器", url: "https://www.jungfrau.ch/en-gb/prices-and-tickets/", fetched_at: CHECKED };
const PILATUS: Source = { id: "op_pilatus", tier: "official_other", name: "Pilatus-Bahnen 官網票券說明", url: "https://pilatus.ch/en/railway-cableways/tickets", fetched_at: CHECKED };
const TITLIS: Source = { id: "op_titlis", tier: "official_other", name: "TITLIS 官網票價", url: "https://www.titlis.ch/en/information/prices", fetched_at: CHECKED };

const half = (nameInTerms: string, sourceId: string, quote: string): Coverage =>
  ({ mode: "discount", discount: { kind: "percent", value: 50 }, nameInTerms, conditions: [], evidence: [{ sourceId, quote }] });

const PILATUS_QUOTE = "Swiss Travel Pass (50%), Swiss Half Fare Card (50%)";

/** 半價卡。試算器的選項名就叫「Swiss Half Fare Card / Half Fare Travelcard」，所以確定旅客版也適用 */
const HALF_FARE: Coverage[] = [
  half("Grindelwald-First", JUNGFRAU.id, "Swiss Half Fare Card / Half Fare Travelcard"), // 2026-12-09 試算：86.40 → 43.20
  half("Harder Kulm", JUNGFRAU.id, "Swiss Half Fare Card / Half Fare Travelcard"), // 46 → 23
  half("Pilatus", PILATUS.id, PILATUS_QUOTE),
];

/**
 * 鐵力士只寫「SBB half-fare travelcard」，那是瑞士居民的年卡，沒寫旅客買的 Swiss Half Fare Card。
 * 看不出來就不算錢（CLAUDE.md 規則 3），只提示旅客買票前先問
 */
const HALF_FARE_TITLIS: Perk = {
  nameInTerms: "Titlis",
  offer: { kind: "other", text: "可能打 5 折，買票前先問售票處" },
  note: "鐵力士官網只寫瑞士居民的半價卡（SBB half-fare travelcard）打 5 折，沒寫旅客版也可以，所以沒算進省下的錢。",
  evidence: [{ sourceId: TITLIS.id, quote: "SBB half-fare travelcard / GA travelcard (excl. Daily Card and SBB travelpasses)" }],
};

/** Swiss Travel Pass 與 Flex。First 試算是 CHF 40（比 5 折的 43.20 再便宜一點），填 5 折，寧可少算 */
const TRAVEL_PASS: Coverage[] = [
  half("Grindelwald-First", JUNGFRAU.id, "Swiss Travel Pass"),
  half("Harder Kulm", JUNGFRAU.id, "Swiss Travel Pass"),
  half("Pilatus", PILATUS.id, PILATUS_QUOTE),
  half("Titlis", TITLIS.id, "Swiss Travel Pass"),
];

/** 鐵力士在英格堡。這幾張是全瑞士的票，適用城市沒列英格堡的話，引擎會把整座山當成範圍外 */
const ENGELBERG = "英格堡";

function add(pass: Pass, coverage: Coverage[], perks: Perk[] = []): Pass {
  const cities = pass.applicableArea?.cities;
  return PassSchema.parse({
    ...pass,
    // 以後重讀條款、AI 自己讀到同一座山時，用條款那筆，不要重複
    coverage: [...pass.coverage, ...coverage.filter(c => !pass.coverage.some(x => x.nameInTerms === c.nameInTerms))],
    perks: [...(pass.perks ?? []), ...perks],
    sources: [...(pass.sources ?? []), JUNGFRAU, PILATUS, TITLIS],
    ...(cities ? { applicableArea: { ...pass.applicableArea, cities: cities.includes(ENGELBERG) ? cities : [...cities, ENGELBERG] } } : {}),
  });
}

export const withHalfFareDiscounts = (pass: Pass): Pass => add(pass, HALF_FARE, [HALF_FARE_TITLIS]);
export const withTravelPassDiscounts = (pass: Pass): Pass => add(pass, TRAVEL_PASS);
