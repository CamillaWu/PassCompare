import { PassSchema, type Pass } from "../types/schema";
import { MUNICH_CARD_1 } from "./extracted/munich-card-1";
import { BERLIN_WELCOMECARD_AB_2D } from "./extracted/berlin-welcomecard-ab-2d";

// ==========================================
// 慕尼黑 MVV、柏林 BVG 交通票（手寫，不讀條款）
//
// 2026-12-10 照規則挑票時定為手寫（PRD 4.2）：規則簡單（某個票價區內交通無限搭），只差效期和價格。
// 價格用 2027-01-01 起的新價（Camilla：MVV、BVG 用 2027 價；兩家都 2027-01-01 漲價）。
//
// 範圍為什麼借通票的站表：「Zone M」「Berlin AB」是票價區，條款不列車站。
// Munich Card（Zone M）與 Berlin WelcomeCard（AB）讀條款時已經把官方站表接進來（MVV 開放資料 Zone M 1,685 站、
// VBB Alle Zielorte 柏林 AB 140 站，後者標不完整），同一個票價區直接共用那條規則，不再抄一份，兩邊才不會對不上。
//
// 本來要手寫 4 張，實際 3 張：BVG／VBB 的 7-Tage-Karte 2026-01-01 起停售（VBB《Tarif kurz und bündig》），
// 官方 2027 價目表也沒有這張，所以柏林只剩 24 小時票。
// ==========================================

const CHECKED = "2026-12-11T13:30:00Z";

/** 共用通票的交通規則，規則引文的出處（站表、票價區頁）一起搬過來 */
function zoneRules(from: Pass, ids: string[]) {
  return { rules: from.transportCoverage!.rules, sources: (from.sources ?? []).filter(s => ids.includes(s.id)) };
}

const MVV = zoneRules(MUNICH_CARD_1, ["mp", "mzp", "mz"]);
const MVV_PRICES_2027 = "https://www.mvv-muenchen.de/en/mvv-im-ueberblick/die-gesellschaft/press/press-releases/neue-fahrpreise-im-mvv-zum-01012027/";

function mvv(key: string, name: string, price: number, validity: Pass["validity"], note: string, validityUrl: string): Pass {
  return PassSchema.parse({
    id: `pass_TRN_MUC_${key}`,
    name,
    category: "transport",
    price,
    validity,
    startTrigger: "specified_date",
    // 單日票「到隔天 6:00」、週票「到第 8 天中午」：只多出一段凌晨或半天，引擎照日曆天算（少算一點，保守），寫在說明
    coverage: [],
    transportCoverage: { rules: MVV.rules, exclusions: [] },
    purchaseNotes: { note },
    provenance: { source_name: "MVV 2027 年票價新聞稿（2027-01-01 起）", source_url: MVV_PRICES_2027, fetched_at: CHECKED, is_official: true },
    sources: [
      { id: "mvvp", tier: "terms", name: "Neue Fahrpreise im MVV zum 01.01.2027｜MVV", url: MVV_PRICES_2027, fetched_at: CHECKED },
      { id: "mvvv", tier: "terms", name: `${name} 效期｜MVV`, url: validityUrl, fetched_at: CHECKED },
      ...MVV.sources,
    ],
    flags: [],
    groupName: "MVV 慕尼黑交通票",
    applicableArea: { cities: ["慕尼黑"] },
    rawTerms: `手寫：慕尼黑 Zone M（市區）內 U-Bahn、S-Bahn、電車、公車無限搭，站表跟 Munich Card（Zone M）共用。價格是 2027-01-01 起的新價。`,
  });
}

/** Single-Tageskarte Zone M：2026 €10.10 → 2027 €10.80（新聞稿「steigt um 0,70 Euro auf künftig 10,80 Euro」） */
export const MVV_DAY = mvv("MVVDAY", "單人一日票 Single-Tageskarte（Zone M）", 10.8, { type: "calendar_days", days: 1 },
  "打票（或手機票選定）那一刻起到隔天早上 6:00。2026 年價 €10.10，2027-01-01 起 €10.80。",
  // 12-16 官網改版：舊網址 /en/tickets-abos-preise/single-ticket-1-2/ 回 404（通票官方頁監控抓到），換成新路徑；效期「到隔天 6:00」與 2026 年價 €10.10 跟新頁一致
  "https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/single-day-ticket/");
/** Wochenkarte Zone M：2026 €23.80 → 2027 €25.80（新聞稿「kostet künftig 25,80 Euro statt bisher 23,80 Euro」） */
export const MVV_WEEK = mvv("MVVWEEK", "週票 Wochenkarte（Zone M）", 25.8, { type: "calendar_days", days: 7 },
  "起始日自己選，連續 7 天，最後一天的隔天 12:00 前也能用。可轉讓（手機票不可）。2026 年價 €23.80，2027-01-01 起 €25.80。",
  "https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/weekly-pass/");

const BVG = zoneRules(BERLIN_WELCOMECARD_AB_2D, ["bz", "bv"]);
const BVG_PRICES_2027 = "https://www.bvg.de/dam/jcr:222a1091-b48d-4efe-abdc-f86b21bcff43/preise-2027.pdf";

/** 24-Stunden-Karte Berlin AB：2026 €11.20 → 2027 €11.50（BVG 2027 價目表、vbb.de 24 小時票頁「ab 01.01.2027」） */
export const BVG_24H = PassSchema.parse({
  id: "pass_TRN_BER_BVG24",
  name: "24 小時票 24-Stunden-Karte（AB 區）",
  category: "transport",
  price: 11.5,
  validity: { type: "continuous_hours", hours: 24 },
  startTrigger: "first_use",
  coverage: [],
  // 站表跟 Berlin WelcomeCard（AB）共用，那份標「不完整」：不在表上的站引擎算不確定（可能再省），不算涵蓋
  transportCoverage: { rules: BVG.rules, exclusions: [] },
  purchaseNotes: { note: "打票起 24 小時，柏林 AB 區 U-Bahn、S-Bahn、電車、公車、渡輪無限搭；BER 機場在 C 區，不含。2026 年價 €11.20，2027-01-01 起 €11.50。" },
  provenance: { source_name: "BVG 2027 年價目表（Regeltarif）", source_url: BVG_PRICES_2027, fetched_at: CHECKED, is_official: true },
  sources: [
    { id: "bvgp", tier: "terms", name: "Preise ab Januar 2027｜BVG", url: BVG_PRICES_2027, fetched_at: CHECKED },
    { id: "vbb24", tier: "terms", name: "24-Stunden-Karte｜VBB", url: "https://www.vbb.de/tickets/tages-und-wochentickets/24-stunden-karte/", fetched_at: CHECKED },
    ...BVG.sources,
  ],
  flags: [],
  groupName: "BVG 柏林交通票",
  applicableArea: { cities: ["柏林"] },
  rawTerms: "手寫：柏林 AB 區交通 24 小時無限搭，站表跟 Berlin WelcomeCard（AB）共用。價格是 2027-01-01 起的新價。",
});
