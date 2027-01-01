import { INTERRAIL_FR, INTERRAIL_GLOBAL } from "./interrail";
import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { PARIS_CITY_PASS_DISCOVER } from "./extracted/paris-city-pass-discover";
import { PARIS_MUSEUM_PASS_2 } from "./extracted/paris-museum-pass-2";
import { PARIS_MUSEUM_PASS_4 } from "./extracted/paris-museum-pass-4";
import { PARIS_MUSEUM_PASS_6 } from "./extracted/paris-museum-pass-6";
import { NAVIGO_JOUR, PARIS_VISITE_1, PARIS_VISITE_2, PARIS_VISITE_3, PARIS_VISITE_5 } from "./paris-transport";

// ==========================================
// 巴黎（含凡爾賽）
//
// 2026-12-10 照下一批熱門地區的規則挑官方通票（PRD 4.2 巴黎那列）。路線用 Google（跟義大利同一套）。
// 通票：Paris Museum Pass 2／4／6 日、Paris City Pass officiel Discover 由對話中的 Claude 讀官方條款
//（程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66）；Paris Visite 1／2／3／5 日、Navigo Jour 手寫（paris-transport.ts）。
// 景點門票由 Claude 2026-12-11 查官網成人全價，整理在 vault《【對照表】比價王：巴黎門票價格》，每筆出處寫在 provenance。
//
// 不帶 MOCK_DATA（放進 REAL_DATA_REGIONS）。API 額度入帳後會再獨立重讀＋核對。
//
// 已知的限制：
//  - 2026 起羅浮宮、凡爾賽、聖禮拜堂對歐洲經濟區（EEA）以外的旅客收較高的票價。price 填非 EEA 價（使用者多半從台灣來），
//    EEA 價放 residentPrice（契約 v3.32，決定 69），使用者在比價結果上方選身分。2027 起凱旋門、古監獄、萬神殿可能也跟進（還沒公告金額）
//  - Museum Pass 8 處要先免費預約時段（羅浮宮、奧賽、凡爾賽宮、古監獄、聖禮拜堂、聖母院塔樓、橘園、海軍大臣府）：
//    照算，比價結果會顯示「提醒：要先預約」（條款原文寫在每處的 reservation_required）。沒預約可能進不去，引擎不知道
//  - 龐畢度中心 2025-09 起閉館整修，但 Museum Pass 清單還列著：不放進景點清單，使用者加不到，不會算成省錢
//  - 時區只能填一個固定值：填夏令時間 +2（旅遊旺季），冬天 +1 查班表會差一小時（跟義大利一樣）
// ==========================================

/** 景點門票查官網的時間（2026-12-11，台灣晚上） */
const CHECKED = "2026-12-11T13:30:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

/** 法國國家古蹟中心（CMN）2026 費率頁：凱旋門、萬神殿分旺淡季，聖禮拜堂分 EEA 內外 */
const CMN = off("Centre des monuments nationaux 2026 費率（官方）", "https://www.monuments-nationaux.fr/en/groups-tourism-professionals/what-is-advance-ticketing/rates-2026");
/** 奧賽、橘園官網擋自動讀取（robots），改用巴黎觀光局官方售票頁的成人價 */
const PJT = (path: string) => off("Paris je t'aime 巴黎觀光局官方售票頁", `https://ticket.parisjetaime.com/${path}`);

export const PARIS_DATA: CityData = {
  locationInfo: {
    cityName: "巴黎",
    countryName: "法國",
    countryCode: "FR",
    currencyCode: "EUR",
    currencySymbol: "€",
    // 夏令時間（UTC+2），理由同奧地利、義大利
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // 地鐵、RER、火車單程 2025 起全區同價 €2.55（IDFM 2026 票價頁）。不含機場（機場單程 €14）
  singleRideFare: 2.55,
  cities: [
    { cityName: "巴黎", center: { lat: 48.8566, lng: 2.3522 }, hub: { name: "巴黎北站", lat: 48.8809, lng: 2.3553 }, singleRideFare: 2.55 },
  ],
  hubs: [
    { id: "CDG", name: "巴黎戴高樂機場", lat: 49.0097, lng: 2.5479 },
    { id: "ORY", name: "巴黎奧利機場", lat: 48.7262, lng: 2.3652 },
    { id: "PARIS_NORD", name: "巴黎北站", lat: 48.8809, lng: 2.3553 },
    { id: "PARIS_LYON", name: "巴黎里昂車站", lat: 48.8443, lng: 2.3744 },
  ],
  // 別名：Museum Pass 清單是全大寫加「•」（「MUSÉE RODIN • PARIS」），City Pass 是法文原名（「Musée Rodin – Paris」）。
  // 名稱比對要正規化後完全相同才算，所以把兩份條款看得到的寫法都放進來（規則 4：對應在這裡做，不叫讀條款的 AI 判斷）
  attractions: [
    {
      id: "attr_PAR_001", googlePlaceIds: ["ChIJD3uTd9hx5kcR1IQvGfr8dbk"], name: "羅浮宮 (Musée du Louvre)", aliases: ["Musée du Louvre", "MUSÉE DU LOUVRE", "Louvre", "Louvre Museum", "盧浮宮"], cityName: "巴黎", isPopular: true,
      description: "蒙娜麗莎、勝利女神。要預約時段，持 Museum Pass 也要預約。",
      officialWebsite: "https://www.louvre.fr/",
      location: { lat: 48.8606, lng: 2.3376 },
      // 2026-01-14 起分 EEA 內外：非 EEA €32、EEA €22（v3.32 兩種都放，使用者選身分）
      ticketOptions: [{ id: "tkt_LOUVRE", name: "入館 (成人)", price: 32, residentPrice: { zone: "EEA", price: 22 }, description: "2026-01-14 起非歐洲經濟區旅客 €32（歐洲經濟區居民 €22）。要預約時段。未滿 18 歲免費。", buyUrl: "https://ticketing.louvre.fr/", provenance: off("Musée du Louvre 官方", "https://www.louvre.fr/en/visit/hours-admission"), flags: [] }],
    },
    {
      id: "attr_PAR_002", googlePlaceIds: ["ChIJG5Qwtitu5kcR2CNEsYy9cdA"], name: "奧賽美術館 (Musée d'Orsay)", aliases: ["Musée d'Orsay", "MUSÉE D'ORSAY", "Orsay Museum", "奧塞美術館"], cityName: "巴黎", isPopular: true,
      description: "印象派收藏。持 Museum Pass 要先預約時段。",
      officialWebsite: "https://www.musee-orsay.fr/",
      location: { lat: 48.86, lng: 2.3266 },
      ticketOptions: [{ id: "tkt_ORSAY", name: "入館 (成人)", price: 16, description: "官網擋自動讀取，價格取自巴黎觀光局官方售票頁（起價）。", buyUrl: "https://billetterie.musee-orsay.fr/", provenance: PJT("en/museums-c1/musee-dorsay-8"), flags: [] }],
    },
    {
      id: "attr_PAR_003", googlePlaceIds: ["ChIJo6qq6i5u5kcRCpYBp4rQP9w"], name: "橘園美術館 (Musée de l'Orangerie)", aliases: ["Musée de l'Orangerie", "MUSÉE DE L'ORANGERIE", "Orangerie Museum"], cityName: "巴黎", isPopular: true,
      description: "莫內睡蓮。持 Museum Pass 要先預約時段。",
      officialWebsite: "https://www.musee-orangerie.fr/",
      location: { lat: 48.8638, lng: 2.3227 },
      ticketOptions: [{ id: "tkt_ORANGERIE", name: "入館 (成人)", price: 12.5, description: "官網擋自動讀取，價格取自巴黎觀光局官方售票頁（起價）。", provenance: PJT("musees-c1/musee-de-lorangerie-28"), flags: [] }],
    },
    {
      id: "attr_PAR_004", googlePlaceIds: ["ChIJdUyx15R95kcRj85ZX8H8OAU"], name: "凡爾賽宮 (Château de Versailles)", aliases: ["Château de Versailles", "CHÂTEAU DE VERSAILLES ET DE TRIANON", "Palace of Versailles", "Versailles"], cityName: "巴黎", isPopular: true,
      description: "城堡＋特里亞農宮（Passport）。城堡要預約時段，持 Museum Pass 也要。",
      officialWebsite: "https://en.chateauversailles.fr/",
      location: { lat: 48.8049, lng: 2.1204 },
      // 官網：Passport 當天有效，含大小特里亞農宮與王后農莊（2026-12-30 查）。座標：小特里亞農是英文維基百科，另兩處是概略位置
      includedValidDays: 1,
      includedPlaces: [
        { id: "grand_trianon", name: "大特里亞農宮 (Grand Trianon)", aliases: ["大特里亞農", "大翠安儂宮", "大特里阿農宮"], location: { lat: 48.8148, lng: 2.1048 } },
        { id: "petit_trianon", name: "小特里亞農宮 (Petit Trianon)", aliases: ["小特里亞農", "小翠安儂宮", "小特里阿農宮"], location: { lat: 48.8156, lng: 2.1097 } },
        { id: "hamlet", name: "王后農莊 (Hameau de la Reine)", aliases: ["瑪麗安東尼農莊", "王后村莊", "瑪麗·安東妮的農莊", "The Queen's Hamlet", "Queen's Hamlet"], location: { lat: 48.8187, lng: 2.1131 } },
      ],
      // 沒有只含城堡的票，Passport 是最便宜的完整票。旺季（4～10 月）音樂噴泉日的花園另收費含在 Passport 裡，
      // Museum Pass 不含花園：那幾天會讓 Museum Pass 看起來多省一點（寫在說明，金額小、日期不固定，先不拆）
      ticketOptions: [{
        id: "tkt_VERSAILLES_PASSPORT", name: "Passport 城堡＋特里亞農 (成人)", price: 37,
        priceByDate: [{ from: "11-01", to: "03-31", price: 27, note: "淡季（11/1～3/31）" }],
        // 歐洲經濟區居民旺淡季各少 €5（v3.32）
        residentPrice: { zone: "EEA", price: 32, priceByDate: [{ from: "11-01", to: "03-31", price: 22, note: "淡季（11/1～3/31）" }] },
        description: "旺季（4/1～10/31）€37、淡季 €27，歐洲經濟區居民少 €5。旺季音樂噴泉日含花園，Museum Pass 不含花園。",
        buyUrl: "https://billetterie.chateauversailles.fr/", provenance: off("Château de Versailles 官方", "https://en.chateauversailles.fr/pricing"), flags: [],
      }],
    },
    {
      id: "attr_PAR_005", googlePlaceIds: ["ChIJjx37cOxv5kcRPWQuEW5ntdk"], name: "凱旋門 (Arc de Triomphe)", aliases: ["Arc de Triomphe", "ARC DE TRIOMPHE"], cityName: "巴黎", isPopular: true,
      description: "登頂看香榭大道。",
      officialWebsite: "https://www.paris-arc-de-triomphe.fr/",
      location: { lat: 48.8738, lng: 2.295 },
      ticketOptions: [{ id: "tkt_ARC", name: "登頂 (成人)", price: 22, priceByDate: [{ from: "10-01", to: "03-31", price: 16, note: "淡季（10/1～3/31）" }], description: "旺季（4/1～9/30）€22、淡季 €16。2027 起可能對非歐洲經濟區加價（還沒公告）。", provenance: CMN, flags: [] }],
    },
    {
      id: "attr_PAR_006", googlePlaceIds: ["ChIJR3122B9u5kcRaCck3PlB9DM"], name: "聖禮拜堂 (Sainte-Chapelle)", aliases: ["Sainte-Chapelle", "SAINTE-CHAPELLE", "Sainte Chapelle"], cityName: "巴黎", isPopular: true,
      description: "彩繪玻璃禮拜堂。持 Museum Pass 要先預約時段。",
      officialWebsite: "https://www.sainte-chapelle.fr/",
      location: { lat: 48.8554, lng: 2.345 },
      ticketOptions: [{ id: "tkt_SAINTE_CHAPELLE", name: "入場 (成人)", price: 23, residentPrice: { zone: "EEA", price: 16 }, description: "非歐洲經濟區 €23（歐洲經濟區 €16）。和古監獄的聯票（€29）暫停販售，等古監獄重新開放。", provenance: { source_name: "Sainte-Chapelle 官網參觀資訊", source_url: "https://www.sainte-chapelle.fr/en/visit/practical-information", fetched_at: "2027-01-01T20:56:00Z", is_official: true }, flags: [] }],
    },
    {
      id: "attr_PAR_007", googlePlaceIds: ["ChIJR3122B9u5kcRajG2bEZLypA"], name: "古監獄 (Conciergerie)", aliases: ["Conciergerie", "CONCIERGERIE", "巴黎古監獄"], cityName: "巴黎",
      description: "瑪麗皇后最後被關的地方。持 Museum Pass 要先預約時段。",
      officialWebsite: "https://www.paris-conciergerie.fr/",
      location: { lat: 48.856, lng: 2.3459 },
      ticketOptions: [{ id: "tkt_CONCIERGERIE", name: "入場 (成人)", price: 13, description: "巴黎觀光局官方售票頁起價。2027 起可能對非歐洲經濟區加價（還沒公告）。", provenance: PJT("en/monuments-c8/the-conciergerie-paris-68"), flags: [] }],
    },
    {
      id: "attr_PAR_008", googlePlaceIds: ["ChIJATr1n-Fx5kcRjQb6q6cdQDY","ChIJvcVRUwBx5kcRod72V2bB-EI"], name: "聖母院塔樓 (Tours de Notre-Dame)", aliases: ["Tours de Notre-Dame de Paris", "TOURS DE NOTRE-DAME DE PARIS", "Notre-Dame towers", "聖母院鐘樓"], cityName: "巴黎", isPopular: true,
      description: "登塔樓。現場不賣票，一定要先預約（持 Museum Pass 也要）。大教堂本身免費，不用買票。",
      officialWebsite: "https://www.tours-notre-dame-de-paris.fr/",
      location: { lat: 48.853, lng: 2.3499 },
      ticketOptions: [{ id: "tkt_NOTRE_DAME_TOWERS", name: "登塔 (成人)", price: 16, description: "現場不賣票，只能預約。", provenance: off("Visit Paris Region 大巴黎區觀光局（官方）", "https://pro.visitparisregion.com/offre-loisirs-et-affaires/offre-de-la-destination/une-activite/musees-monuments-chateaux/monuments/tours-de-la-cathedrale-notre-dame-de-paris"), flags: [] }],
    },
    {
      id: "attr_PAR_009", googlePlaceIds: ["ChIJc8mX0udx5kcRWKcjTwDr5QA"], name: "先賢祠 (Panthéon)", aliases: ["Panthéon", "PANTHÉON", "Pantheon Paris", "萬神殿"], cityName: "巴黎",
      description: "雨果、居禮夫人長眠處。",
      officialWebsite: "https://www.paris-pantheon.fr/",
      location: { lat: 48.8462, lng: 2.3464 },
      ticketOptions: [{ id: "tkt_PANTHEON_PAR", name: "入場 (成人)", price: 16, priceByDate: [{ from: "10-01", to: "03-31", price: 13, note: "淡季（10/1～3/31）" }], description: "旺季（4/1～9/30）€16、淡季 €13。", provenance: CMN, flags: [] }],
    },
    {
      id: "attr_PAR_010", googlePlaceIds: ["ChIJv-rX7Ndv5kcRJ0IdTc55HnY"], name: "傷兵院軍事博物館 (Musée de l'Armée)", aliases: ["Musée de l'Armée", "MUSÉE DE L'ARMÉE • TOMBEAU DE NAPOLÉON", "Musée de l'Armée – Invalides", "Les Invalides", "Invalides", "拿破崙墓"], cityName: "巴黎", isPopular: true,
      description: "含拿破崙墓。",
      officialWebsite: "https://www.musee-armee.fr/",
      location: { lat: 48.855, lng: 2.3125 },
      // 官網：門票也含院內這兩座博物館，沒寫有效幾天（2026-12-30 查）
      includedPlaces: [
        { id: "liberation", name: "解放勳章博物館 (Musée de l'Ordre de la Libération)", aliases: ["Musée de l'Ordre de la Libération"] },
        { id: "plans_reliefs", name: "立體地圖博物館 (Musée des Plans-Reliefs)", aliases: ["Musée des Plans-Reliefs"] },
      ],
      ticketOptions: [{ id: "tkt_ARMEE", name: "博物館＋特展 (成人)", price: 17, description: "含拿破崙墓。", provenance: off("Musée de l'Armée 官方", "https://www.musee-armee.fr/en/your-visit/opening-times-and-prices-1"), flags: [] }],
    },
    {
      id: "attr_PAR_011", googlePlaceIds: ["ChIJQ9vMHipw5kcRWHC2ESjYaGQ"], name: "羅丹美術館 (Musée Rodin)", aliases: ["Musée Rodin", "MUSÉE RODIN • PARIS", "Musée Rodin – Paris", "Rodin Museum"], cityName: "巴黎",
      description: "沉思者與雕塑花園。",
      officialWebsite: "https://www.musee-rodin.fr/",
      location: { lat: 48.8553, lng: 2.3159 },
      ticketOptions: [{ id: "tkt_RODIN", name: "入館 (成人)", price: 14, provenance: off("Musée Rodin 官方", "https://www.musee-rodin.fr/en"), flags: [] }],
    },
    {
      id: "attr_PAR_012", googlePlaceIds: ["ChIJY8922uBv5kcRJESw9l2dlLc"], name: "布朗利河岸博物館 (Musée du quai Branly)", aliases: ["Musée du quai Branly", "MUSÉE DU QUAI BRANLY", "Musée du quai Branly – Jacques Chirac", "Quai Branly"], cityName: "巴黎",
      description: "非洲、大洋洲、亞洲、美洲原住民藝術，就在鐵塔旁。",
      officialWebsite: "https://www.quaibranly.fr/",
      location: { lat: 48.8609, lng: 2.2977 },
      ticketOptions: [{ id: "tkt_QUAI_BRANLY", name: "常設展＋特展 (成人)", price: 14, provenance: off("Musée du quai Branly 官方", "https://m.quaibranly.fr/en/useful-information/come/schedules-rates-and-access/rates"), flags: [] }],
    },
    {
      id: "attr_PAR_013", googlePlaceIds: ["ChIJLU7jZClu5kcR4PcOOO6p3I0"], name: "艾菲爾鐵塔 (Tour Eiffel)", aliases: ["Tour Eiffel", "Eiffel Tower", "艾菲爾鐵塔", "巴黎鐵塔"], cityName: "巴黎", isPopular: true,
      description: "不在任何一張通票裡。樓梯票 2026-09-29 起要預約。",
      officialWebsite: "https://www.toureiffel.paris/",
      location: { lat: 48.8584, lng: 2.2945 },
      // 2027-01-11 起換新價，官網還沒列金額：先填現價，上線前再看一次
      ticketOptions: [
        { id: "tkt_EIFFEL_TOP_LIFT", name: "電梯到頂樓 (成人)", price: 36.7, description: "2027-01-11 起新價（官網還沒列）。", buyUrl: "https://ticket.toureiffel.paris/", provenance: off("Tour Eiffel 官方", "https://www.toureiffel.paris/en/rates-opening-times"), flags: [] },
        { id: "tkt_EIFFEL_2ND_LIFT", name: "電梯到二樓 (成人)", price: 23.5, description: "2027-01-11 起新價（官網還沒列）。", buyUrl: "https://ticket.toureiffel.paris/", provenance: off("Tour Eiffel 官方", "https://www.toureiffel.paris/en/rates-opening-times"), flags: [] },
        { id: "tkt_EIFFEL_2ND_STAIRS", name: "樓梯到二樓 (成人)", price: 14.8, description: "2026-09-29 起要預約。2027-01-11 起新價（官網還沒列）。", buyUrl: "https://ticket.toureiffel.paris/", provenance: off("Tour Eiffel 官方", "https://www.toureiffel.paris/en/rates-opening-times"), flags: [] },
      ],
    },
  ],
  passes: [PARIS_VISITE_1, PARIS_VISITE_2, PARIS_VISITE_3, PARIS_VISITE_5, NAVIGO_JOUR,
    PARIS_MUSEUM_PASS_2, PARIS_MUSEUM_PASS_4, PARIS_MUSEUM_PASS_6, PARIS_CITY_PASS_DISCOVER,
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_FR, ...INTERRAIL_GLOBAL,
  ],
};
