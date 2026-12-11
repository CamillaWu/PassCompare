import { PassSchema, type Pass } from "../types/schema";

// ==========================================
// 巴黎大眾運輸票（手寫，不讀條款）：Paris Visite 1／2／3／5 日、Navigo Jour
//
// 2026-12-10 照下一批熱門地區的做法（PRD 4.2 巴黎那列）：規則簡單、只差天數和價格的交通票手寫，不花錢讀條款。
// 原文：Mac scripts/private/sources/【F8 巴黎】IDFM Paris Visite 與 Navigo Jour（英文官網原文）.html
// （Paris Visite 逐字；Navigo Jour 官網被 Cloudflare 限流，存的是 IDFM 2026 票價頁摘錄）。
// Navigo 週票不收：週一到週日的日曆週、還要另辦 €5 的卡，照德國月票的前例先不納入。
//
// 業者怎麼寫：條款只說「整個大巴黎（Île-de-France）的地鐵、RER、火車、公車、電車」，沒列公司。
// Google 路線給的是實際營運的公司（RATP、SNCF、Transilien、Transdev、Keolis…），所以把它們放進別名，
// 由名稱比對對上（規則 4：對應在比對那邊做，資料只記條款的說法）。
// 同樣是 SNCF 的 TGV、OUIGO、TER、Intercités 不在大巴黎範圍內，用排除擋掉，免得巴黎 → 里昂的高鐵被當成涵蓋（過度樂觀）。
// ==========================================

const CHECKED = "2026-12-09T12:00:00Z";
const VISITE_URL = "https://www.iledefrance-mobilites.fr/en/titres-et-tarifs/detail/forfait-paris-visite";
const TARIF_URL = "https://tzen4.iledefrance-mobilites.fr/en/tarifs-titre-de-transport-en-commun-2026";

const IDFM_OPERATORS = [{
  nameInTerms: "Île-de-France Mobilités",
  aliases: ["IDFM", "RATP", "SNCF", "Transilien", "RER", "Transdev", "Keolis", "Noctilien", "Optile", "Orlyval"],
}];

/** 大巴黎以外的長途火車：同一家 SNCF 在開，但不在通票範圍 */
const LONG_DISTANCE = ["TGV", "INOUI", "OUIGO", "Intercités", "TER", "Eurostar", "Lyria", "Frecciarossa"].map(n => ({
  nameInTerms: n,
  kind: "not_covered" as const,
  note: "大巴黎以外的長途火車，不在大眾運輸通票範圍",
  evidence: [{ sourceId: "idfm", quote: "Zones 1 to 5: explore the entire Île-de-France region" }],
}));

function visite(days: 1 | 2 | 3 | 5, price: number): Pass {
  return PassSchema.parse({
    id: `pass_TRN_PAR_VISITE${days}`,
    name: `Paris Visite ${days} 日`,
    category: "transport",
    price,
    validity: { type: "consecutive_days", days },
    startTrigger: "first_use",
    coverage: [],
    transportCoverage: {
      rules: [{
        operators: IDFM_OPERATORS,
        modes: ["subway", "rail", "bus", "tram", "monorail"],
        scope: { kind: "all_lines" },
        certainty: "stated",
        evidence: [
          { sourceId: "idfm", quote: "Travel throughout the Île-de-France region, including airports" },
          { sourceId: "idfm", quote: "Travel unlimited for 1, 2, 3 or 5 consecutive days" },
        ],
      }],
      exclusions: LONG_DISTANCE,
    },
    purchaseNotes: {
      // 附的景點、商店折扣照福岡的決定只記不算（折扣要不要算錢還沒有規則）
      note: "全區（1～5 區）含戴高樂、奧利機場。連續日曆天，不是滿 24 小時。4～未滿 10 歲半價。另附部分景點、商店折扣，比價沒算進去。2026-01-01 起價格。",
      evidence: [
        { sourceId: "idfm", quote: "Rates applicable as of January 1, 2026" },
        { sourceId: "idfm", quote: "Benefit from cultural and commercial advantages" },
      ],
    },
    provenance: { source_name: "Île-de-France Mobilités 官網 Paris Visite 頁（英文）", source_url: VISITE_URL, fetched_at: CHECKED, is_official: true },
    sources: [{ id: "idfm", tier: "terms", name: "Paris Visit Pass｜Île-de-France Mobilités", url: VISITE_URL, fetched_at: CHECKED }],
    flags: [],
    groupName: "Paris Visite",
    applicableArea: { cities: ["巴黎"] },
    rawTerms: `手寫（2026-12-10）：大巴黎全區地鐵、RER、火車、公車、電車連續 ${days} 天無限搭，含機場。`,
  });
}

export const PARIS_VISITE_1 = visite(1, 30.6);
export const PARIS_VISITE_2 = visite(2, 45.4);
export const PARIS_VISITE_3 = visite(3, 63.8);
export const PARIS_VISITE_5 = visite(5, 78);

/**
 * Navigo Jour：全區一天，但不含機場。
 * 條款沒有「哪些站算機場」的清單，契約也沒有「排除某些站」的寫法，所以：
 *  - 地鐵、公車、電車確定涵蓋，機場專線巴士（Roissybus、Orlybus）、Orlyval 用排除擋掉
 *  - RER、火車標「沒寫清楚」：去戴高樂機場的 RER B 跟市區的 RER B 是同一條線，分不出來。
 *    當不確定 → 引擎保守地自付、列在「可能再省」，不會把機場車資算成免費（規則 3）
 */
export const NAVIGO_JOUR = PassSchema.parse({
  id: "pass_TRN_PAR_NAVIGOJOUR",
  name: "Navigo Jour（一日票）",
  category: "transport",
  price: 12.3,
  validity: { type: "consecutive_days", days: 1 },
  startTrigger: "first_use",
  coverage: [],
  transportCoverage: {
    rules: [
      {
        operators: IDFM_OPERATORS,
        modes: ["subway", "bus", "tram"],
        scope: { kind: "all_lines" },
        certainty: "stated",
        evidence: [{ sourceId: "tarif", quote: "Navigo Day (Navigo Jour): All zones (1-5): €12.30 — valid across Île-de-France except airports" }],
      },
      {
        operators: IDFM_OPERATORS,
        modes: ["rail"],
        scope: { kind: "all_lines" },
        certainty: "unclear",
        certaintyNote: "不含機場，但沒有站名清單：去戴高樂機場的 RER B 跟市區同一條線，分不出來",
        evidence: [{ sourceId: "tarif", quote: "Navigo Day (Navigo Jour): All zones (1-5): €12.30 — valid across Île-de-France except airports" }],
      },
    ],
    exclusions: [
      ...["Roissybus", "Orlybus", "Orlyval"].map(n => ({
        nameInTerms: n,
        kind: "not_covered" as const,
        note: "機場專線，Navigo Jour 不含機場",
        evidence: [{ sourceId: "tarif", quote: "valid across Île-de-France except airports" }],
      })),
      ...LONG_DISTANCE.map(e => ({ ...e, evidence: [{ sourceId: "tarif", quote: "All zones (1-5)" }] })),
    ],
  },
  purchaseNotes: {
    note: "全區（1～5 區）一天，不含機場。官網頁被限流，存的是 IDFM 2026 票價頁摘錄；上線前建議再到官網看一次。",
    evidence: [{ sourceId: "tarif", quote: "Navigo Day (Navigo Jour): All zones (1-5): €12.30 — valid across Île-de-France except airports" }],
  },
  provenance: { source_name: "Île-de-France Mobilités 2026 票價頁（英文，WebFetch 摘錄）", source_url: TARIF_URL, fetched_at: CHECKED, is_official: true },
  sources: [{ id: "tarif", tier: "terms", name: "2026 public transport fares｜Île-de-France Mobilités", url: TARIF_URL, fetched_at: CHECKED }],
  flags: [],
  groupName: "Navigo",
  applicableArea: { cities: ["巴黎"] },
  rawTerms: "手寫（2026-12-10）：大巴黎全區一天，地鐵、公車、電車確定；RER、火車因為不含機場又沒有站名清單，當不確定。",
});
