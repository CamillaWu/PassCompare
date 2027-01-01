import { PassSchema, type Pass } from "../types/schema";

// ==========================================
// 景點聯票（手寫，2027-01-02 Camilla 選「補」，決定 179）
//
// 一張票進同一個單位的幾個館，比分開買便宜。為什麼當成「通票」放：它就是「一張票涵蓋幾個景點」，
// 現有契約裝得下，引擎會自己比「分開買／聯票／大通票」哪個便宜。沒放的時候，單買會被算貴，大通票看起來比實際划算。
//
// 收哪些：官網現在買得到，而且網站裡有的館分開買比較貴。
// 巴黎「聖禮拜堂＋古監獄」不收：古監獄 2027-01-01 起整修，官網暫停賣聯票；重新開賣再補。
// 價格都是成人全票，不含預約費。門票和聯票要一起重查，只改一邊會比錯。
// ==========================================

const CHECKED = "2027-01-01T20:58:00Z";

interface Joint {
  id: string; group: string; name: string; price: number; city: string;
  validity: Pass["validity"]; startTrigger: Pass["startTrigger"];
  /** 條款寫的館名 → 網站的門票。null＝網站沒有這一館，照列但不算錢 */
  places: [string, string | null][];
  source: string; url: string;
  /** 官網寫「含哪幾館、多少錢、多久」的原句 */
  quote: string;
  note: string; rawTerms: string;
}

const joint = (o: Joint): Pass => PassSchema.parse({
  id: o.id, name: o.name, groupName: o.group, category: "attraction", price: o.price,
  validity: o.validity, startTrigger: o.startTrigger,
  coverage: o.places.map(([nameInTerms, ticketId]) => ({
    mode: "full", nameInTerms,
    // 官網沒寫能不能重複進同一館的，也當每館一次（少算，CLAUDE.md 規則 3）
    conditions: [{ kind: "once_per_pass" }],
    evidence: [{ sourceId: "official", quote: o.quote }],
    ...(ticketId ? { match: { ticketId, method: "manual" } } : {}),
  })),
  purchaseNotes: { note: o.note, evidence: [{ sourceId: "official", quote: o.quote }] },
  provenance: { source_name: o.source, source_url: o.url, fetched_at: CHECKED, is_official: true },
  sources: [{ id: "official", tier: "terms", name: o.source, url: o.url, fetched_at: CHECKED }],
  flags: [], applicableArea: { cities: [o.city] }, rawTerms: o.rawTerms,
});

// ---- 慕尼黑 ----
// 官網沒寫有效多久，當成只有當天（最保守）
const RESIDENZ = {
  group: "慕尼黑王宮聯票", city: "慕尼黑", validity: { type: "calendar_days", days: 1 }, startTrigger: "first_use",
  source: "慕尼黑王宮官網票價（2027）", url: "https://www.residenz-muenchen.de/englisch/tourist/admiss.htm",
} as const;
export const MUNICH_RESIDENZ_2 = joint({
  ...RESIDENZ, id: "pass_ATT_MUC_RES2", name: "博物館＋寶物館", price: 15,
  places: [["Residence Museum", "tkt_MUC_RESIDENZ"], ["Treasury", "tkt_MUC_TREASURY"]],
  quote: "Combination ticket Residence Museum + Treasury 15 euros regular",
  note: "王宮售票處或官網買。官網沒寫有效多久，這裡當成只能當天用。",
  rawTerms: "慕尼黑王宮博物館＋寶物館，成人 €15（分開買 €20）。",
});
export const MUNICH_RESIDENZ_3 = joint({
  ...RESIDENZ, id: "pass_ATT_MUC_RES3", name: "博物館＋寶物館＋屈維利埃劇院", price: 20,
  places: [["Residence Museum", "tkt_MUC_RESIDENZ"], ["Treasury", "tkt_MUC_TREASURY"], ["Cuvilliés Theatre", "tkt_MUC_CUVILLIES"]],
  quote: "Combination ticket Residence Museum + Treasury + Cuvilliés Theatre 20 euros regular",
  note: "只在屈維利埃劇院的售票處賣。官網沒寫有效多久，這裡當成只能當天用。",
  rawTerms: "慕尼黑王宮博物館＋寶物館＋屈維利埃劇院，成人 €20（分開買 €25）。",
});

// ---- 柏林 ----
export const BERLIN_MUSEUM_ISLAND_DAY = joint({
  id: "pass_ATT_BER_MI1", group: "柏林博物館島", name: "一日票", price: 24, city: "柏林",
  validity: { type: "calendar_days", days: 1 }, startTrigger: "first_use",
  places: [
    ["Altes Museum", "tkt_BER_ALTES_MUSEUM"], ["Alte Nationalgalerie", "tkt_BER_ALTE_NATIONALGALERIE"], ["Bode-Museum", "tkt_BER_BODE"],
    ["Neues Museum", "tkt_BER_NEUES_MUSEUM"], ["Pergamonmuseum. Das Panorama", "tkt_BER_PERGAMON_PANORAMA"],
    ["Friedrichswerdersche Kirche", null], ["PETRI Berlin", null],
  ],
  source: "柏林國家博物館官網：博物館島票價", url: "https://www.smb.museum/en/museums-institutions/museumsinsel-berlin/plan-your-visit/tickets-admission/",
  quote: "The Museumsinsel Ticket costs €24, is valid for one day, and is worth it if you visit just two venues.",
  note: "含特展；大型特展可能要另外免費預約時段。佩加蒙博物館本館整修中，不含。",
  rawTerms: "柏林博物館島各館一日票，成人 €24，當天有效，含特展。",
});

// ---- 佛羅倫斯 ----
const GAMB = {
  group: "佛羅倫斯學院美術館聯票", city: "佛羅倫斯", startTrigger: "first_use",
  source: "佛羅倫斯學院美術館官網票價（2026-12-15 起）", url: "https://www.galleriaaccademiafirenze.it/en/tickets/",
} as const;
const GAMB_NOTE = "網路預約另收 €4。官網沒寫從哪時起算，這裡從第一次入館算。買之前先看各館開放日。";
export const FLORENCE_GAMB_48H = joint({
  ...GAMB, id: "pass_ATT_FLR_GAMB48", name: "48 小時・2 館", price: 29, validity: { type: "continuous_hours", hours: 48 },
  places: [["Galleria dell’Accademia di Firenze", "tkt_ACCADEMIA_FI"], ["Museo Nazionale del Bargello", "tkt_BARGELLO"]],
  quote: "The ticket costs €29.00 and is valid for 48 hours.",
  note: GAMB_NOTE, rawTerms: "學院美術館＋巴傑羅美術館，48 小時，成人 €29（分開買 €35）。",
});
export const FLORENCE_GAMB_72H = joint({
  ...GAMB, id: "pass_ATT_FLR_GAMB72", name: "72 小時・全部 5 館", price: 41, validity: { type: "continuous_hours", hours: 72 },
  places: [
    ["Galleria dell’Accademia di Firenze", "tkt_ACCADEMIA_FI"], ["Museo Nazionale del Bargello", "tkt_BARGELLO"], ["Museo delle Cappelle Medicee", "tkt_MEDICI_CHAPELS"],
    ["Museo di Palazzo Davanzati", null], ["Complesso di Orsanmichele", null],
  ],
  quote: "The ticket costs €41.00 and is valid for 72 hours.",
  note: GAMB_NOTE, rawTerms: "學院美術館、巴傑羅、麥地奇禮拜堂、達萬紮蒂宮、聖彌額爾教堂，72 小時，成人 €41。",
});

// ---- 威尼斯 ----
// 官網寫 3 個月，沒說從哪天起算；跟 Museum Pass 一樣從購買日算（Camilla 2026-12-10 決定）
const MUVE = { city: "威尼斯", price: 20, validity: { type: "consecutive_days", days: 90 }, startTrigger: "purchase", group: "威尼斯三館聯票" } as const;
const MUVE_QUOTE = "This ticket is valid for 3 months and grants one single admission to each Museum.";
export const VENICE_18C = joint({
  ...MUVE, id: "pass_ATT_VCE_18C", name: "18 世紀博物館",
  places: [["Ca’ Rezzonico – Museum of 18th Century Venice", "tkt_CA_REZZONICO"], ["Museum of Palazzo Mocenigo", "tkt_MOCENIGO"], ["Carlo Goldoni’s House", "tkt_GOLDONI"]],
  source: "雷佐尼科宮官網票價", url: "https://carezzonico.visitmuve.it/en/pianifica-la-tua-visita/tickets/", quote: MUVE_QUOTE,
  note: "3 個月內每館一次。從哪天起算官網沒寫，請從購買日算。",
  rawTerms: "雷佐尼科宮、莫契尼哥宮、哥爾多尼故居各一次，3 個月內，成人 €20（分開買 €37）。",
});
export const VENICE_ISLANDS = joint({
  ...MUVE, id: "pass_ATT_VCE_ISL", name: "島嶼博物館",
  places: [["Glass Museum, Murano", "tkt_MUSEO_VETRO"], ["Lace Museum, Burano", "tkt_MERLETTO"], ["Torcello Museum", "tkt_TORCELLO"]],
  source: "慕拉諾玻璃博物館官網票價", url: "https://museovetro.visitmuve.it/en/pianifica-la-tua-visita/tickets/", quote: MUVE_QUOTE,
  note: "3 個月內每館一次。從哪天起算官網沒寫，請從購買日算。到各島的水上巴士另外付。",
  rawTerms: "慕拉諾玻璃、布拉諾蕾絲、托爾切洛博物館各一次，3 個月內，成人 €20（分開買 €29）。",
});
