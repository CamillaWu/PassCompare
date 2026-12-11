import { PassSchema, type Pass } from "../types/schema";

// ==========================================
// 關西（大阪、京都、奈良、神戶）手寫的一日券
//
// 2026-12-10 選票規則（PRD 4.2 關西那列）：規則只是「某一家公司全線一天」的票手寫、不花錢讀條款；
// 官方票、規則複雜的由對話中的 Claude 讀條款（lib/mock/extracted/ 那 19 張）。
// 原文存 Mac scripts/private/sources/【F8 大阪／京都／奈良／關西】（gitignored，倉庫公開不能放原文），
// 每條規則的 quote 都從那裡逐字抄，網址寫在 sources。
//
// 共同的保守寫法（CLAUDE.md 規則 3）：
//  - 只收「全線」那家公司。條款另外列「某幾條路線」的（京都巴士、京阪巴士指定路線），沒有路線清單，引擎只能當不確定，寧可不收
//  - 優惠設施（出示一日券打折）只記在說明、不算錢
//  - 「當天有效」寫成 calendar_days 1：不是 24 小時（京都市交通局原文特別寫 does not last 24 hours）
// ==========================================

const CHECKED = "2026-12-09T00:00:00Z";

type Src = { id: string; name: string; url: string };

function src(s: Src) {
  return {
    provenance: { source_name: s.name, source_url: s.url, fetched_at: CHECKED, is_official: true },
    sources: [{ id: s.id, tier: "terms" as const, name: s.name, url: s.url, fetched_at: CHECKED }],
  };
}

const OSAKA_METRO: Src = { id: "osaka_metro", name: "Osaka Metro Enjoy Eco Card（英文官網）", url: "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" };
const KYOTO_SUBWAY: Src = { id: "kyoto_subway", name: "京都市交通局 Subway 1-Day Pass（英文官網）", url: "https://www2.city.kyoto.lg.jp/kotsu/webguide/en/ticket/regular_1day_card_tika.html" };
const KYOTO_COMM: Src = { id: "kyoto_comm", name: "京都市交通局 Subway & Bus 1-Day Pass（英文官網）", url: "https://www2.city.kyoto.lg.jp/kotsu/webguide/en/ticket/regular_1day_card_comm.html" };
const RANDEN: Src = { id: "randen", name: "京福電氣鐵道 嵐電 各種運賃（日文官網）", url: "https://www.keifuku.co.jp/cms/randen_ticket/" };
const NARA_KOTSU: Src = { id: "nara_kotsu", name: "奈良交通 Nara Park Nishinokyo 1-Day Pass（Jorudan 官方販售頁）", url: "https://ticket.jorudan.co.jp/narakotsu/nara-1d/en/" };
const HANKYU_HANSHIN: Src = { id: "hankyu_hanshin", name: "阪急電鐵 阪急阪神1dayパス 2026年度（日文官網）", url: "https://www.hankyu.co.jp/ticket/otoku/013806.html" };

// ---- 大阪：Osaka Metro Enjoy Eco Card ----
// 平日 ¥820、週末假日 ¥620 是同一張票。契約的 priceByDate 看日期不看星期幾，所以拆成兩張：
// 平日價那張每天都能用（週末買 ¥820 也能用，只是沒人會這樣買），週末價那張用 usableOn 限週六日、假日。
// 為什麼不只寫 ¥620：平日行程會被算得太便宜（規則 3）
const ECO_RULES = {
  rules: [{
    operators: [{ nameInTerms: "Osaka Metro" }, { nameInTerms: "Osaka City Bus" }],
    modes: ["subway" as const, "bus" as const],
    scope: { kind: "all_lines" as const },
    certainty: "stated" as const,
    evidence: [
      { sourceId: OSAKA_METRO.id, quote: "Unlimited rides on all Osaka Metro (*1) and Osaka City Bus (*2) lines for one day!" },
      { sourceId: OSAKA_METRO.id, quote: "*1 Excluding Yumeshima Station." },
    ],
  }],
  // 夢洲站、IKEA 鶴濱線等指定公車路線、隨選公車不含。我們沒有這些路線清單，路段對不到業者以外的細節，
  // 夢洲站的行程極少；記在這裡讓使用者看得到
  exclusions: [
    { nameInTerms: "夢洲駅", kind: "not_covered" as const, note: "夢洲站進出不能用", evidence: [{ sourceId: OSAKA_METRO.id, quote: "*1 Excluding Yumeshima Station." }] },
    { nameInTerms: "IKEA鶴浜行き等の指定路線、オンデマンドバス", kind: "not_covered" as const, note: "往 IKEA 鶴濱等指定公車路線、隨選公車不能用",
      evidence: [{ sourceId: OSAKA_METRO.id, quote: "*2 Excluding buses bound for IKEA Tsuruhama and other specific routes specified in the Osaka City Bus regulations" }] },
  ],
};
const ECO_NOTE = "車站售票機買；第一次過閘門（或下公車時投入）印上日期，當天無限搭。出示一日券約 20 處設施有優惠（只顯示、不算錢）。直通私鐵轉進地鐵要另外買到接續站的票。";

export const OSAKA_ENJOY_ECO_WEEKDAY: Pass = PassSchema.parse({
  id: "pass_TRN_OSA_ECO",
  name: "Enjoy Eco Card（平日）",
  groupName: "Osaka Metro 一日券",
  category: "transport",
  price: 820,
  validity: { type: "calendar_days", days: 1 },
  startTrigger: "first_use",
  coverage: [],
  transportCoverage: ECO_RULES,
  purchaseNotes: { paymentMethods: ["cash"], note: ECO_NOTE, evidence: [{ sourceId: OSAKA_METRO.id, quote: "(1) Please purchase at a ticket vending machine in a subway station." }] },
  purchaseChannels: [{ kind: "ticket_machine", name: "Osaka Metro 車站售票機", obtain: "physical", evidence: [{ sourceId: OSAKA_METRO.id, quote: "Please purchase at a ticket vending machine in a subway station." }] }],
  ...src(OSAKA_METRO),
  flags: [],
  applicableArea: { cities: ["大阪"] },
  rawTerms: "手寫（2026-12-10 選票規則：某公司全線一日）：Osaka Metro 全線（夢洲站除外）與大阪市營巴士（指定路線除外）當天無限搭。大人 ¥820，週六日假日 ¥620（另一張）。",
});

export const OSAKA_ENJOY_ECO_WEEKEND: Pass = PassSchema.parse({
  ...OSAKA_ENJOY_ECO_WEEKDAY,
  id: "pass_TRN_OSA_ECO_WKND",
  name: "Enjoy Eco Card（週六日、假日）",
  price: 620,
  // 目前沒有假日曆：平日的國定假日會被保守地當成不能用（契約 UsableOn 的說明）
  usableOn: { weekdays: [0, 6], holidays: true },
  rawTerms: "手寫：同平日版，週六、週日、國定假日 ¥620（官網：【Saturdays, Sundays, and holidays 620 yen (20)】）。",
});

// ---- 京都市交通局 ----
export const KYOTO_SUBWAY_1DAY: Pass = PassSchema.parse({
  id: "pass_TRN_KYO_SUBWAY1",
  name: "地下鐵一日券",
  groupName: "京都市營交通一日券",
  category: "transport",
  price: 800,
  validity: { type: "calendar_days", days: 1 },
  startTrigger: "first_use",
  coverage: [],
  transportCoverage: {
    rules: [{
      operators: [{ nameInTerms: "京都市営地下鉄" }],
      modes: ["subway"],
      scope: { kind: "all_lines" },
      certainty: "stated",
      evidence: [
        { sourceId: KYOTO_SUBWAY.id, quote: "With this ticket you can utilize all subway lines for a day." },
        { sourceId: KYOTO_SUBWAY.id, quote: "This ticket does not last 24 hours. It is only usable on the day that it is activated." },
      ],
    }],
    // 直通的近鐵、京阪京津線要另外付錢：業者不同，引擎本來就不會算進去；寫出來讓使用者看到
    exclusions: [{ nameInTerms: "近鉄・京阪京津線への乗り継ぎ", kind: "not_covered", note: "轉乘近鐵或京阪京津線要另外付錢",
      evidence: [{ sourceId: KYOTO_SUBWAY.id, quote: "If you transfer to the Kintetsu or Keihan Otsu line, you will have to pay an seperate additional fee." }] }],
  },
  purchaseNotes: { note: "事先買的第一次過閘門才印日期；當天票只能當天用。出示一日券部分設施有優惠（只顯示、不算錢）。", evidence: [{ sourceId: KYOTO_SUBWAY.id, quote: "The date will be printed on the back of the ticket the first time you put it through the ticket gate." }] },
  purchaseChannels: [{ kind: "ticket_machine", name: "地下鐵車站售票機（當天票）", obtain: "physical", evidence: [{ sourceId: KYOTO_SUBWAY.id, quote: "Subway Station Ticket Machines(Same-day Ticket only)" }] }],
  ...src(KYOTO_SUBWAY),
  flags: [],
  applicableArea: { cities: ["京都"] },
  rawTerms: "手寫：京都市營地下鐵全線（烏丸線、東西線）當天無限搭，大人 ¥800。",
});

export const KYOTO_SUBWAY_BUS_1DAY: Pass = PassSchema.parse({
  id: "pass_TRN_KYO_COMM1",
  name: "地下鐵・巴士一日券",
  groupName: "京都市營交通一日券",
  category: "transport",
  price: 1100,
  validity: { type: "calendar_days", days: 1 },
  startTrigger: "first_use",
  coverage: [],
  transportCoverage: {
    rules: [{
      operators: [{ nameInTerms: "京都市営地下鉄" }, { nameInTerms: "京都市営バス" }],
      modes: ["subway", "bus"],
      scope: { kind: "all_lines" },
      certainty: "stated",
      evidence: [
        { sourceId: KYOTO_COMM.id, quote: "Subway - All Lines(Karasuma Line, Tozai Line)" },
        { sourceId: KYOTO_COMM.id, quote: "Kyoto City Bus - All Routes" },
      ],
    }, {
      // 京都巴士、京阪巴士、JR 巴士只有指定路線，路線清單是文字描述（大原、岩倉…），對不到 NAVITIME 的路線名：
      // 記下來但不算（依路線圖＝當作沒涵蓋並標示，決定 20）
      operators: [{ nameInTerms: "京都バス" }, { nameInTerms: "京阪バス" }, { nameInTerms: "西日本JRバス" }],
      modes: ["bus"],
      scope: { kind: "map_area", note: "京都巴士（大原、岩倉、嵐山嵯峨一帶等，季節線除外）、京阪巴士（山科、醍醐、市中心）、JR 巴士高雄京北線的指定路線" },
      certainty: "stated",
      evidence: [{ sourceId: KYOTO_COMM.id, quote: "Kyoto Bus (excluding certain lines) , Keihan Bus (Yamashina & Daigo Area & others Included *excluding certain routes) and West Japan JR Bus (excluding certain lines)" }],
    }],
    exclusions: [{ nameInTerms: "深夜バス", kind: "surcharge", note: "深夜公車要另外付錢", evidence: [{ sourceId: KYOTO_COMM.id, quote: "An extra sperate fee is required when getting on the late night bus." }] }],
  },
  purchaseNotes: { note: "可事先買，第一次過閘門印日期。市巴士車上也買得到（可能賣完）。出示一日券部分設施有優惠（只顯示、不算錢）。", evidence: [{ sourceId: KYOTO_COMM.id, quote: "Purchase in advance is possible. You do not have to use it on the day of purchase." }] },
  purchaseChannels: [{ kind: "counter", name: "地下鐵車站、市巴士車上、便利商店等", obtain: "physical", evidence: [{ sourceId: KYOTO_COMM.id, quote: "Kyoto City Bus & Subway Information Center / Commuter Pass Sales Booth / Kyoto City Bus Management Center / Subway Station / On Any Kyoto City Bus *1 / Convenience stores, etc *2" }] }],
  ...src(KYOTO_COMM),
  flags: [],
  applicableArea: { cities: ["京都"] },
  rawTerms: "手寫：京都市營地下鐵全線＋市巴士全線當天無限搭，大人 ¥1,100。京都巴士、京阪巴士、JR 巴士只有指定路線，記下不算。",
});

// ---- 嵐電（京福電氣鐵道） ----
const RANDEN_RULE = {
  operators: [{ nameInTerms: "京福電気鉄道" }],
  modes: ["tram" as const, "rail" as const],
  scope: { kind: "all_lines" as const },
  certainty: "stated" as const,
  evidence: [{ sourceId: RANDEN.id, quote: "嵐電嵐山線（嵐山本線・北野線）" }],
};

export const RANDEN_1DAY: Pass = PassSchema.parse({
  id: "pass_TRN_KYO_RANDEN1",
  name: "嵐電1日フリーきっぷ",
  groupName: "嵐電一日券",
  category: "transport",
  price: 700,
  validity: { type: "calendar_days", days: 1 },
  startTrigger: "purchase",
  coverage: [],
  transportCoverage: { rules: [RANDEN_RULE], exclusions: [] },
  purchaseNotes: { note: "只能買當天的（不能事先買），在四条大宮、帷子ノ辻、嵐山、北野白梅町站窗口。附沿線設施優惠券（只顯示、不算錢）。", evidence: [{ sourceId: RANDEN.id, quote: "ご利用日当日分のみ購入可能（事前購入不可）" }] },
  purchaseChannels: [{ kind: "counter", name: "嵐電四条大宮、帷子ノ辻、嵐山、北野白梅町站窗口", obtain: "physical", evidence: [{ sourceId: RANDEN.id, quote: "四条大宮駅	7:00～20:00" }] }],
  ...src(RANDEN),
  flags: [],
  applicableArea: { cities: ["京都"] },
  rawTerms: "手寫：嵐電全線（嵐山本線、北野線）當天無限搭，大人 ¥700。單程全線均一 ¥250，搭 3 趟才划算。",
});

export const KYOTO_SUBWAY_RANDEN_1DAY: Pass = PassSchema.parse({
  id: "pass_TRN_KYO_SUBRANDEN1",
  name: "京都地下鉄・嵐電1dayチケット",
  groupName: "嵐電一日券",
  category: "transport",
  price: 1300,
  validity: { type: "calendar_days", days: 1 },
  startTrigger: "first_use",
  coverage: [],
  transportCoverage: {
    rules: [
      { ...RANDEN_RULE, evidence: [{ sourceId: RANDEN.id, quote: "嵐電（全線）　＋　京都市営地下鉄（全線）" }] },
      { operators: [{ nameInTerms: "京都市営地下鉄" }], modes: ["subway"], scope: { kind: "all_lines" }, certainty: "stated",
        evidence: [{ sourceId: RANDEN.id, quote: "嵐電（全線）　＋　京都市営地下鉄（全線）" }] },
    ],
    exclusions: [],
  },
  // 官網這段只寫價格與範圍，沒寫在哪買、哪天起算；startTrigger 用 first_use 是常見寫法，對比價沒有差別（契約說明）
  ...src(RANDEN),
  flags: [],
  applicableArea: { cities: ["京都"] },
  rawTerms: "手寫：嵐電全線＋京都市營地下鐵全線一天，大人 ¥1,300。官網只寫價格與範圍，購買方式要另查。",
});

// ---- 奈良交通 ----
// 範圍是「奈良公園、西之京一帶的路線公車」，官網的路線圖要點開才看得到、沒存，
// 也不是奈良交通全線：依路線圖（map_area），引擎當沒涵蓋並標示。記錄但不算（規則 3）
export const NARA_PARK_1DAY: Pass = PassSchema.parse({
  id: "pass_TRN_NAR_PARK1",
  name: "奈良公園・西ノ京 1-Day Pass",
  groupName: "奈良交通一日券",
  category: "transport",
  price: 600,
  validity: { type: "calendar_days", days: 1 },
  startTrigger: "first_use",
  coverage: [],
  transportCoverage: {
    rules: [{
      operators: [{ nameInTerms: "奈良交通" }],
      modes: ["bus"],
      scope: { kind: "map_area", note: "奈良公園一帶（東大寺、春日大社、興福寺、元興寺）與西之京一帶（平城宮跡、藥師寺、唐招提寺）的路線公車；路線圖在官網「Valid Routes」" },
      certainty: "stated",
      evidence: [{ sourceId: NARA_KOTSU.id, quote: "Unlimited rides on route buses in the Nara Park / Nishinokyo area for 1-day!" }],
    }],
    exclusions: [],
  },
  purchaseNotes: { note: "只賣手機票，要裝 Jorudan「乗換案内」App 購買、上車出示畫面。", evidence: [{ sourceId: NARA_KOTSU.id, quote: "You need an app to buy and use tickets" }] },
  purchaseChannels: [{ kind: "official_app", name: "Jorudan 乗換案内 App（手機票）", obtain: "digital", evidence: [{ sourceId: NARA_KOTSU.id, quote: "You need an app to buy and use tickets" }] }],
  ...src(NARA_KOTSU),
  flags: [],
  applicableArea: { cities: ["奈良"] },
  rawTerms: "手寫：奈良公園、西之京一帶的奈良交通路線公車一天無限搭，大人 ¥600。範圍依路線圖，比價時當沒涵蓋（記錄但不算）。",
});

// ---- 阪急阪神1dayパス ----
export const HANKYU_HANSHIN_1DAY: Pass = PassSchema.parse({
  id: "pass_TRN_KSI_HKHS1",
  name: "阪急阪神1dayパス",
  groupName: "阪急阪神一日券",
  category: "transport",
  price: 1600,
  validity: { type: "calendar_days", days: 1 },
  // 購買後 3 個月內任選一天（2027-02-02 以後買的到 2027-04-30）
  startTrigger: "specified_date",
  coverage: [],
  transportCoverage: {
    rules: [{
      operators: [{ nameInTerms: "阪急電鉄" }, { nameInTerms: "阪神電気鉄道" }, { nameInTerms: "神戸高速鉄道" }],
      modes: ["rail", "subway"],
      scope: { kind: "all_lines" },
      certainty: "stated",
      evidence: [
        { sourceId: HANKYU_HANSHIN.id, quote: "有効区間\n阪急電車・阪神電車・神戸高速線の全線" },
        { sourceId: HANKYU_HANSHIN.id, quote: "有効期間中のお好きな１日、お１人様に限り阪急電車・阪神電車・神戸高速線の全線が乗り降り自由" },
      ],
    }],
    exclusions: [],
  },
  purchaseNotes: { paymentMethods: ["credit_card"], note: "數位票，要先在「スルッとQRtto」網站註冊會員、信用卡購買（或阪急沿線 App）。購買後 3 個月內任選一天用；2026-04-01～2027-03-31 販售。",
    evidence: [{ sourceId: HANKYU_HANSHIN.id, quote: "※クレジットカード決済のみです" }, { sourceId: HANKYU_HANSHIN.id, quote: "2026年4月1日（水）～2027年4月30日（金）のうち購入日から3か月以内の任意の１日" }] },
  purchaseChannels: [{ kind: "official_site", name: "スルッとQRtto 網站", url: "https://surutto-qrtto.com", obtain: "digital", evidence: [{ sourceId: HANKYU_HANSHIN.id, quote: "スルッとQRtto Webページ（https://surutto-qrtto.com）、または阪急沿線アプリでお求めになれます。" }] }],
  ...src(HANKYU_HANSHIN),
  flags: [],
  applicableArea: { cities: ["大阪", "京都", "神戶"] },
  rawTerms: "手寫：阪急、阪神、神戶高速線全線一天無限搭，大人 ¥1,600（只有大人票、只能信用卡）。",
});

export const KANSAI_DAY_PASSES: Pass[] = [
  OSAKA_ENJOY_ECO_WEEKDAY, OSAKA_ENJOY_ECO_WEEKEND, KYOTO_SUBWAY_1DAY, KYOTO_SUBWAY_BUS_1DAY,
  RANDEN_1DAY, KYOTO_SUBWAY_RANDEN_1DAY, NARA_PARK_1DAY, HANKYU_HANSHIN_1DAY,
];
