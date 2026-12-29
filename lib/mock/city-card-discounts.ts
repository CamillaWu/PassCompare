import { PassSchema, type Coverage, type Pass, type Perk, type Source } from "../types/schema";

// ==========================================
// 城市卡的折扣清單：卡片官網夥伴頁寫明的折扣（決定 105、規則 8.10，2026-12-30）
//
// 為什麼要有這份：WelcomeCard、Vienna City Card 的介紹頁只寫「很多地方有折扣」，明細在另外的分頁或手冊，
// 讀條款時沒存到，所以折扣都沒算，這兩種卡看起來比實際差。
//
// 為什麼不寫進 extracted/：那些檔案由 publish 產生，重跑就會被蓋掉（同 swiss-operator-discounts.ts）。
// ==========================================

const CHECKED = "2026-12-30T05:00:00Z";

const partner = (id: string, name: string, slug: string): Source =>
  ({ id, tier: "official_other", name: `Berlin WelcomeCard 官網夥伴頁：${name}`, url: `https://www.berlin-welcomecard.de/en/partner/${slug}`, fetched_at: CHECKED });
const DDR = partner("wc_ddr", "DDR Museum", "ddr-museum-gdr-museum");
const NATURKUNDE = partner("wc_naturkunde", "Museum für Naturkunde", "museum-fur-naturkunde-berlin-museum-natural-history");
const DHM = partner("wc_dhm", "Deutsches Historisches Museum", "deutsches-historisches-museum-german-history-museum");

const percent = (value: number, nameInTerms: string, sourceId: string, quote: string): Coverage =>
  ({ mode: "discount", discount: { kind: "percent", value }, nameInTerms, conditions: [], evidence: [{ sourceId, quote }] });

/**
 * 經典版與博物館島版，夥伴頁兩種都有寫。all inclusive 是免費入場，不用補。
 * 電視塔不在這裡：25% 只限現場票（€28.50 起），網站收的是線上票 €20，打完折還是線上票便宜，算了反而錯。
 */
const BERLIN: Coverage[] = [
  percent(25, "DDR Museum (GDR Museum)", DDR.id, "on the full fare ticket, 20% on the reduced ticket"),
  percent(27, "Museum für Naturkunde Berlin (Museum of Natural History)", NATURKUNDE.id, "for adults and concessions. Incl. special exhibition"),
  percent(25, "Deutsches Historisches Museum (German History Museum)", DHM.id, "off regular full-paying tickets (single ticket or house ticket) for the temporary exhibition."),
];

const VCC: Source = { id: "vcc_2026", tier: "official_other", name: "Vienna City Card 官方手冊（2026 年 9～12 月）", url: "https://www.wien.info/resource/blob/1052080/2aa99cbe69e651d03f058a386db9357a/vcc-broschuere-2026-data.pdf", fetched_at: CHECKED };

/** 手冊只管到 2026-12，2027 年的折扣還沒公布，算進去等於替旅客保證沒查到的事，所以只提示不算錢 */
const viennaPerk = (nameInTerms: string, euro: string, quote: string): Perk => ({
  nameInTerms,
  offer: { kind: "other", text: `2026 年手冊寫減 €${euro}，2027 年還沒公布` },
  note: "手冊只適用到 2026 年 12 月，所以沒算進省下的錢，買票前先確認。",
  evidence: [{ sourceId: VCC.id, quote }],
});
const VIENNA: Perk[] = [
  viennaPerk("Sisi Museum", "2", "Sisi Museum –€ 2"),
  viennaPerk("Belvedere", "1.5", "–€ 1,50 (Einzelticket / single ticket)"),
  viennaPerk("Kunsthistorisches Museum Wien", "1", "Art History Museum Vienna –€ 1"),
  viennaPerk("Albertina", "2", "Albertina –€ 2 / –10 %"),
  viennaPerk("Riesenrad", "1", "Giant Ferris Wheel –€ 1 / –7 %"),
];

export const withBerlinDiscounts = (pass: Pass): Pass => PassSchema.parse({
  ...pass,
  // 以後重讀條款、AI 自己讀到同一處時，用條款那筆，不要重複
  coverage: [...pass.coverage, ...BERLIN.filter(c => !pass.coverage.some(x => x.nameInTerms === c.nameInTerms))],
  sources: [...(pass.sources ?? []), DDR, NATURKUNDE, DHM],
});

export const withViennaDiscountHints = (pass: Pass): Pass => PassSchema.parse({
  ...pass,
  perks: [...(pass.perks ?? []), ...VIENNA],
  sources: [...(pass.sources ?? []), VCC],
});
