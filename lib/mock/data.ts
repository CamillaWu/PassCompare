import { CONTRACT_VERSION } from "../types/schema";
import type { SearchResults, Provenance, TransportCoverage } from "../types/schema";
import { resolveCoverageMatches } from "../algorithm/name-match";
import { HAKODATE_1DAY } from "./extracted/hakodate-1day";

/**
 * 示範資料（契約 v3，5A 階段）
 *
 * 這批資料是人工編造的。價格、來源網址、抓取時間都沒有經過查證。
 * `meta.flags` 會帶 `MOCK_DATA`，一路傳到畫面上顯示警告。
 * 接上真實資料來源之後才移除。
 */

const FETCHED = "2026-09-10T22:00:00Z";

/** 產生一筆出處。示範資料統一用同一個抓取時間，除非刻意要放過期的。 */
function src(name: string, url: string, fetched_at = FETCHED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

/** 城市資料不帶 meta。meta 是每次查詢的事實，不是資料內容的一部分。cities、hubs 單一城市可以省略 */
type CityData = Omit<SearchResults, "meta" | "cities" | "hubs"> & Partial<Pick<SearchResults, "cities" | "hubs">>;

/** 東京地鐵通票的交通涵蓋，三種時數共用 */
const TOKYO_SUBWAY: TransportCoverage = {
  rules: [{ operators: [{ nameInTerms: "東京Metro" }, { nameInTerms: "都營地下鐵" }], modes: ["subway"], scope: { kind: "all_lines" } }],
  exclusions: [],
};

// ==========================================
// 東京
// ==========================================

export const TOKYO_DATA: CityData = {
  locationInfo: { cityName: "東京", countryName: "日本", currencyCode: "JPY", currencySymbol: "¥" },
  singleRideFare: 210,
  attractions: [
    {
      id: "attr_TYO_001",
      name: "東京晴空塔 (Tokyo Skytree)",
      isPopular: true,
      description: "東京的天際線地標，高達 634 公尺。在天望甲板可俯瞰關東平原，天氣好時更能遠眺富士山絕景。",
      imageUrl: "https://placehold.co/800x600?text=Tokyo+Skytree",
      officialWebsite: "https://www.tokyo-skytree.jp/",
      ticketOptions: [
        {
          id: "tkt_SKYTREE_01",
          name: "天望甲板 + 天望回廊 (成人)",
          price: 3100,
          description: "包含 350m 天望甲板與 450m 天望回廊的完整體驗套票。",
          buyUrl: "https://www.tokyo-skytree.jp/en/ticket/",
          provenance: src("東京晴空塔 官方", "https://www.tokyo-skytree.jp/en/ticket/"),
          flags: [],
        },
        {
          id: "tkt_SKYTREE_02",
          name: "天望甲板 (成人)",
          price: 2100,
          description: "僅參觀 350m 天望甲板區域。",
          buyUrl: "https://www.tokyo-skytree.jp/en/ticket/",
          provenance: src("東京晴空塔 官方", "https://www.tokyo-skytree.jp/en/ticket/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_TYO_002",
      name: "東京鐵塔 (Tokyo Tower)",
      isPopular: true,
      description: "象徵東京的經典紅塔，浪漫與歷史的結合。Main Deck (150m) 提供迷人的城市夜景體驗。",
      officialWebsite: "https://www.tokyotower.co.jp/",
      ticketOptions: [
        {
          id: "tkt_TOWER_01",
          name: "Main Deck (150m)",
          price: 1200,
          buyUrl: "https://www.tokyotower.co.jp/en/price/",
          provenance: src("東京鐵塔 官方", "https://www.tokyotower.co.jp/en/price/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_TYO_003",
      name: "teamLab Planets TOKYO",
      isPopular: true,
      description: "身臨其境的數位藝術展，赤腳走入水中與花朵交織的夢幻世界，是全球最熱門的打卡聖地。",
      officialWebsite: "https://www.teamlab.art/e/planets/",
      ticketOptions: [
        {
          id: "tkt_TEAMLAB_01",
          name: "入場券 (成人)",
          price: 3800,
          buyUrl: "https://www.teamlab.art/e/planets/",
          provenance: src("teamLab Planets 官方", "https://www.teamlab.art/e/planets/", "2026-09-09T03:00:00Z"),
          flags: [],
        },
      ],
    },
  ],
  passes: [
    {
      id: "pass_ATT_TYO_01",
      name: "東京樂享周遊券 (Have Fun in Tokyo)",
      category: "attraction",
      price: 5000,
      // 「啟用後連續 7 天內有效，任選 3 個熱門設施」翻成型態就是這兩行。
      validity: { type: "calendar_days", days: 7 },
      startTrigger: "first_use",
      // v3：一個設施一筆，只寫條款上的名稱。對到哪張票由名稱比對步驟決定。
      // 同一張通票裡的 quota 項目共用一個額度（任選 3 個）。
      coverage: [
        { mode: "quota", quota: 3, nameInTerms: "東京晴空塔 天望甲板 + 天望回廊", conditions: [] },
        { mode: "quota", quota: 3, nameInTerms: "東京鐵塔 Main Deck", conditions: [] },
        { mode: "quota", quota: 3, nameInTerms: "teamLab Planets TOKYO 入場券", conditions: [] },
      ],
      rawTerms: "啟用後連續 7 天內有效，任選 3 個熱門設施或體驗 (如晴空塔、teamLab、美食券)。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.havefun-tokyo.com/" }],
      provenance: src("東京樂享周遊券 官方", "https://www.havefun-tokyo.com/"),
      flags: [],
    },
    // 交通通票攤平成三張獨立的票，groupName 保留顯示分組。
    {
      id: "pass_TRN_TYO_24h",
      name: "24小時券",
      groupName: "東京地鐵通票 (Tokyo Subway Ticket)",
      category: "transport",
      price: 800,
      validity: { type: "continuous_hours", hours: 24 },
      startTrigger: "first_use",
      coverage: [],
      transportCoverage: TOKYO_SUBWAY,
      rawTerms: "啟用後 24 小時內，東京 Metro 與都營地下鐵全線不限次數搭乘。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.tokyometro.jp/en/ticket/travel/" }],
      provenance: src("東京地鐵 官方", "https://www.tokyometro.jp/en/ticket/travel/"),
      flags: [],
    },
    {
      id: "pass_TRN_TYO_48h",
      name: "48小時券",
      groupName: "東京地鐵通票 (Tokyo Subway Ticket)",
      category: "transport",
      price: 1200,
      validity: { type: "continuous_hours", hours: 48 },
      startTrigger: "first_use",
      coverage: [],
      transportCoverage: TOKYO_SUBWAY,
      rawTerms: "啟用後 48 小時內，東京 Metro 與都營地下鐵全線不限次數搭乘。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.tokyometro.jp/en/ticket/travel/" }],
      provenance: src("東京地鐵 官方", "https://www.tokyometro.jp/en/ticket/travel/"),
      flags: [],
    },
    {
      id: "pass_TRN_TYO_72h",
      name: "72小時券",
      groupName: "東京地鐵通票 (Tokyo Subway Ticket)",
      category: "transport",
      price: 1500,
      validity: { type: "continuous_hours", hours: 72 },
      startTrigger: "first_use",
      coverage: [],
      transportCoverage: TOKYO_SUBWAY,
      rawTerms: "啟用後 72 小時內，東京 Metro 與都營地下鐵全線不限次數搭乘。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.tokyometro.jp/en/ticket/travel/" }],
      provenance: src("東京地鐵 官方", "https://www.tokyometro.jp/en/ticket/travel/"),
      flags: [],
    },
  ],
};

// ==========================================
// 大阪
// ==========================================

export const OSAKA_DATA: CityData = {
  locationInfo: { cityName: "大阪", countryName: "日本", currencyCode: "JPY", currencySymbol: "¥" },
  singleRideFare: 210,
  attractions: [
    {
      id: "attr_OSA_001",
      name: "日本環球影城 (USJ)",
      isPopular: true,
      description: "亞洲首屈一指的主題樂園，盡情探索哈利波特魔法世界與超級任天堂世界的無限樂趣。",
      imageUrl: "https://placehold.co/800x600?text=Universal+Studios+Japan",
      officialWebsite: "https://www.usj.co.jp/web/en/us",
      ticketOptions: [
        {
          id: "tkt_USJ_1DAY",
          name: "1日券 (成人)",
          price: 8600,
          buyUrl: "https://www.usj.co.jp/web/en/us/tickets",
          provenance: src("日本環球影城 官方", "https://www.usj.co.jp/web/en/us/tickets"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_OSA_002",
      name: "大阪城天守閣 (Osaka Castle)",
      isPopular: true,
      description: "豐臣秀吉的歷史名城，登上天守閣可一覽大阪公園四季美景，是大阪最具代表性的歷史地標。",
      officialWebsite: "https://www.osakacastle.net/english/",
      ticketOptions: [
        {
          id: "tkt_OSACASTLE",
          name: "入館券",
          price: 600,
          buyUrl: "https://www.osakacastle.net/english/",
          provenance: src("大阪城天守閣 官方", "https://www.osakacastle.net/english/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_OSA_003",
      name: "梅田藍天大廈 (Umeda Sky Building)",
      isPopular: true,
      description: "被譽為未來凱旋門的壯觀建築，其空中庭園展望台可享受 360 度無死角的大阪璀璨夜景。",
      officialWebsite: "https://www.skybldg.co.jp/en/observatory/",
      ticketOptions: [
        {
          id: "tkt_UMEDA_SKY",
          name: "空中庭園展望台",
          price: 1500,
          buyUrl: "https://www.skybldg.co.jp/en/observatory/",
          // 故意放一筆抓取時間很舊的資料，讓「資料可能過期」這個機制有東西可驗。
          provenance: src(
            "梅田藍天大廈 官方",
            "https://www.skybldg.co.jp/en/observatory/",
            "2026-07-02T09:00:00Z"
          ),
          flags: [],
        },
      ],
    },
  ],
  passes: [
    {
      id: "pass_ATT_OSA_AMAZING",
      name: "大阪周遊卡 (Osaka Amazing Pass)",
      category: "attraction",
      price: 2800,
      validity: { type: "calendar_days", days: 1 },
      startTrigger: "first_use",
      dayBoundary: "03:00",
      // 條件寫法參考 F5 讀到的真實條款：空中庭園 15:00 前免費、之後 9 折；每處限用一次。
      coverage: [
        { mode: "full", nameInTerms: "大阪城天守閣", conditions: [{ kind: "once_per_pass" }] },
        {
          mode: "full",
          nameInTerms: "梅田藍天大廈 空中庭園展望台",
          conditions: [
            { kind: "time_window", until: "15:00", otherwise: { kind: "percent", value: 10 } },
            { kind: "once_per_pass" },
          ],
        },
      ],
      // 這張卡同時涵蓋景點與交通。地鐵與市營巴士全線；私鐵只有大阪市內的一段，
      // 還沒有站名清單，先用依路線圖（備援，決定 20）：保守當作沒涵蓋並標示。
      transportCoverage: {
        rules: [
          { operators: [{ nameInTerms: "Osaka Metro" }, { nameInTerms: "大阪City Bus" }], modes: ["subway", "bus"], scope: { kind: "all_lines" } },
          {
            operators: ["阪急電鐵", "阪神電車", "京阪電車", "近鐵", "南海電鐵"].map(nameInTerms => ({ nameInTerms })),
            modes: ["rail"],
            scope: { kind: "map_area", note: "私鐵只有大阪市內的指定區間，依官方路線圖" },
          },
        ],
        exclusions: [{ nameInTerms: "指定席特急", kind: "surcharge", note: "需另付特急費用" }],
      },
      purchaseNotes: {
        eligibility: "anyone",
        paymentMethods: ["credit_card"],
        activationDeadline: { monthsAfterPurchase: 3 },
      },
      rawTerms: "1 日無限次搭乘大阪地鐵巴士，並可免費進入 40 個以上觀光景點。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.osp.osaka-info.jp/en/" }],
      provenance: src("大阪周遊卡 官方", "https://www.osp.osaka-info.jp/en/"),
      flags: [],
    },
    {
      id: "pass_TRN_OSA_1DAY",
      name: "1日券",
      groupName: "大阪地鐵巴士乘車券 (Osaka Metro Pass)",
      category: "transport",
      price: 820,
      validity: { type: "calendar_days", days: 1 },
      startTrigger: "first_use",
      coverage: [],
      transportCoverage: {
        rules: [{ operators: [{ nameInTerms: "Osaka Metro" }, { nameInTerms: "大阪City Bus" }], modes: ["subway", "bus"], scope: { kind: "all_lines" } }],
        exclusions: [],
      },
      rawTerms: "使用當日大阪地鐵與巴士全線不限次數搭乘。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco-card.php" }],
      provenance: src("大阪地鐵 官方", "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco-card.php"),
      flags: [],
    },
  ],
};

// ==========================================
// 首爾（5B：交通功能用真實 Routes API 的示範城市）
//
// Routes API 查不到日本的大眾運輸（台帳 F7 補記），所以交通功能先在首爾做。
// 票價、涵蓋範圍參考官網公開資訊大致填寫，未經查證，跟其他城市一樣帶 MOCK_DATA。
// ==========================================

/**
 * 地鐵業者名稱與 Routes API 實際回傳過的寫法（舊名、中文混寫）。F7 首爾量測（2026-11-22）用。
 * 1～4 號線（舊名서울메트로）與 5～8 號線（舊名서울도시철도공사）2017 年合併為서울교통공사，Routes API 還在回傳舊名。
 * 氣候同行卡 2026-10-01 起看「車站在首爾市內」，不看公司，所以涵蓋規則已經不用這份（決定 18）。
 */
export const SEOUL_METRO_OPERATORS = [
  { nameInTerms: "서울교통공사", aliases: ["서울메트로", "首尔Metro", "Seoul Metro", "首爾地鐵", "서울도시철도공사"] },
  { nameInTerms: "9호선", aliases: ["서울9호선운영(주)", "서울9호선운영"] },
];

/**
 * 首爾市內車站清單（區域型，決定 18）。示範：只列行程常用的站，完整清單要等資料管線。
 * 座標用 Google Geocoding 查（2026-11-22，決定 23），不是官方資料；資料管線改用首爾開放資料。
 * 首爾站很大（多條線、月台出口分散），比對範圍個別加大到 400 公尺（決定 22）。
 */
const SEOUL_STATIONS = [
  { nameInTerms: "명동", aliases: ["明洞", "明洞站", "Myeong-dong"], lat: 37.56099, lng: 126.98619 },
  { nameInTerms: "경복궁", aliases: ["景福宮", "景福宮站", "Gyeongbokgung"], lat: 37.57584, lng: 126.97358 },
  { nameInTerms: "서울역", aliases: ["首爾站", "首尔站", "Seoul Station"], lat: 37.55595, lng: 126.97232, radiusM: 400 },
  { nameInTerms: "시청", aliases: ["市廳", "市厅", "City Hall"], lat: 37.5657, lng: 126.97686 },
  { nameInTerms: "종로3가", aliases: ["鍾路3街", "钟路3街"], lat: 37.57044, lng: 126.99215 },
  { nameInTerms: "동대문역사문화공원", aliases: ["東大門歷史文化公園", "东大门历史文化公园"], lat: 37.56568, lng: 127.00895 },
  { nameInTerms: "홍대입구", aliases: ["弘大入口", "Hongik University"], lat: 37.55753, lng: 126.92447 },
  { nameInTerms: "이태원", aliases: ["梨泰院", "Itaewon"], lat: 37.53454, lng: 126.9946 },
  { nameInTerms: "강남", aliases: ["江南", "Gangnam"], lat: 37.49795, lng: 127.02762 },
  { nameInTerms: "잠실", aliases: ["蠶室", "蚕室", "Jamsil"], lat: 37.51326, lng: 127.10013 },
];

/** 氣候同行卡：首爾市內車站的地鐵（不限業者，코레일在首爾市內的站也算）＋首爾市內公車 */
const SEOUL_CITY_TRANSIT: TransportCoverage = {
  rules: [
    {
      modes: ["subway", "rail"],
      scope: { kind: "listed_stations", label: "area", stations: SEOUL_STATIONS, note: "首爾市內的車站（2026-10-01 起）" },
    },
    {
      // 條款寫「首爾市發照的公車」，業者填發照單位（2026-11-25）：Google 回傳的首爾市發照公車業者全是
      // 「서울특별시버스운송사업조합」，包含「서울특별시」所以對得上；紅色廣域、機場巴士業者名稱一樣，靠下面的排除擋掉
      operators: [{ nameInTerms: "서울특별시", aliases: ["首爾市", "Seoul Metropolitan Government"] }],
      modes: ["bus"],
      scope: { kind: "all_lines" },
    },
  ],
  exclusions: [
    { nameInTerms: "광역버스", kind: "not_covered", note: "跨區快速公車不含" },
    { nameInTerms: "공항", kind: "not_covered", note: "機場快線、機場巴士不含" },
  ],
};

/**
 * 氣候同行卡的兩個官方來源（v3.3，決定 27、31）。2026-11-24 Camilla 發現兩邊付款方式說法不同：
 * 政策頁只寫韓國發行的卡，官方新聞說 2026-03 起地鐵 1～8 號線新型售票機可用海外卡。
 * 政策頁沒有標更新日期，所以 source_updated_at 留空。
 */
const CLIMATE_CARD_SOURCES = [
  {
    id: "terms",
    tier: "terms" as const,
    name: "首爾市 氣候同行卡（政策資訊，繁中）",
    url: "https://tchinese.seoul.go.kr/%E6%94%BF%E7%AD%96%E8%B3%87%E8%A8%8A/%E4%BA%A4%E9%80%9A/%E6%B0%A3%E5%80%99%E5%90%8C%E8%A1%8C%E5%8D%A1/",
    fetched_at: "2026-11-24T12:00:00Z",
  },
  {
    id: "news_20261029",
    tier: "official_other" as const,
    name: "首爾市 交通新聞（2026-10-29）",
    url: "https://tchinese.seoul.go.kr/category/%e6%94%bf%e7%ad%96%e8%b3%87%e8%a8%8a/%e4%ba%a4%e9%80%9a/%e4%ba%a4%e9%80%9a%e6%96%b0%e8%81%9e/",
    fetched_at: "2026-11-24T12:00:00Z",
    source_updated_at: "2026-10-29T00:00:00Z",
  },
  {
    // 2026-11-26 補：短期券價格（含 7 日券）與文化設施折扣出自這頁
    id: "policy_en",
    tier: "official_other" as const,
    name: "首爾市 Climate Card（政策資訊，英文）",
    url: "https://english.seoul.go.kr/policy/transportation/climate-card/",
    fetched_at: "2026-11-26T12:00:00Z",
  },
];

/**
 * 短期券的文化設施折扣（2026-11-26 英文政策頁）。打折不是涵蓋，只顯示不算錢（決定 25）。
 * 入場時核對持卡人與使用期間；不得與其他折扣併用。南山、敦化門國樂堂寫 20～30%，填較低的 20%
 */
const CLIMATE_CARD_PERKS = [
  { nameInTerms: "首爾植物園", offer: { kind: "percent" as const, value: 50 }, note: "入場時核對持卡人與使用期間；不得與其他折扣併用", evidence: [{ sourceId: "policy_en", quote: "Seoul Botanic Park 50% off admission" }] },
  { nameInTerms: "首爾大公園", offer: { kind: "percent" as const, value: 50 }, note: "入場時核對持卡人與使用期間；不得與其他折扣併用", evidence: [{ sourceId: "policy_en", quote: "Seoul Grand Park 50% off admission" }] },
  { nameInTerms: "首爾南山國樂堂、敦化門國樂堂", offer: { kind: "percent" as const, value: 20 }, note: "官方寫 20～30%，特別公演除外；不得與其他折扣併用", evidence: [{ sourceId: "policy_en", quote: "Seoul Namsan & Donhwamun Traditional Theaters 20–30% off admission" }] },
  { nameInTerms: "The Painters", offer: { kind: "percent" as const, value: 30 }, note: "京鄉藝術山丘或 NH 藝術廳的演出，含一名同行者；不得與其他折扣併用", evidence: [{ sourceId: "policy_en", quote: "The Painters 30% off admission" }] },
];

/** 起算是儲值那天（決定 30）；付款方式兩個官方來源不一致，兩邊都列 */
const CLIMATE_CARD_PURCHASE = {
  paymentMethods: ["credit_card" as const],
  // v3.4（決定 36）：寫成固定選項，程式才上得了標籤。兩個官方來源說法不同 → conflicting
  cardRestriction: {
    kind: "domestic_cards_only" as const,
    certainty: "conflicting" as const,
    note: "政策頁寫只收韓國發行的卡，首爾市新聞說新型售票機可用海外信用卡，兩邊說法不同，請以現場為準",
    evidence: [
      { sourceId: "terms", quote: "發行於韓國的信用卡與提款卡（不接受公司卡）" },
      { sourceId: "news_20261029", quote: "自2026年3月起，首爾地鐵1至8號線273座車站的440台售票機也開始支援使用海外信用卡及簽帳金融卡購買車票，以及購買或儲值氣候同行卡短期券。" },
    ],
  },
  note: "另需購買實體卡 3,000 韓元",
  evidence: [
    { sourceId: "terms", quote: "發行於韓國的信用卡與提款卡（不接受公司卡）" },
    { sourceId: "news_20261029", quote: "自2026年3月起，首爾地鐵1至8號線273座車站的440台售票機也開始支援使用海外信用卡及簽帳金融卡購買車票，以及購買或儲值氣候同行卡短期券。" },
  ],
};

const CLIMATE_CARD_CHANNELS = [
  { kind: "official_info" as const, name: "首爾市 官方說明", url: "https://news.seoul.go.kr/traffic/archives/510651" },
  {
    kind: "official_app" as const,
    name: "「行動Tmoney」或「三星錢包」App",
    obtain: "digital" as const,
    deviceRestriction: "只限 Android 12 以上",
    evidence: [{ sourceId: "terms", quote: "行動卡片（搭載Android12以上版本的智慧型手機）、實體卡片（iOS用戶與數位弱勢族群）" }],
  },
  {
    kind: "ticket_machine" as const,
    name: "首爾地鐵站售票機",
    obtain: "card_then_charge" as const,
    note: "先買實體卡（3,000 韓元），再儲值短期券",
    evidence: [{ sourceId: "news_20261029", quote: "購買或儲值氣候同行卡短期券" }],
  },
];

export const SEOUL_DATA: CityData = {
  locationInfo: {
    cityName: "首爾",
    countryName: "韓國",
    currencyCode: "KRW",
    currencySymbol: "₩",
    utcOffsetMinutes: 540,
    routeProvider: "google",
  },
  singleRideFare: 1550,
  cities: [{
    cityName: "首爾",
    center: { lat: 37.5665, lng: 126.978 },
    hub: { name: "首爾站", lat: 37.5547, lng: 126.9707 },
    singleRideFare: 1550,
  }],
  hubs: [
    { id: "ICN", name: "仁川國際機場", lat: 37.4602, lng: 126.4407 },
    { id: "GMP", name: "金浦機場", lat: 37.5587, lng: 126.7945 },
    { id: "SEOUL_STN", name: "首爾站", lat: 37.5547, lng: 126.9707 },
  ],
  attractions: [
    {
      id: "attr_SEL_001",
      name: "景福宮 (Gyeongbokgung)",
      isPopular: true,
      description: "朝鮮王朝的正宮，光化門守門將交接儀式是必看行程。",
      location: { lat: 37.5796, lng: 126.977 },
      ticketOptions: [{
        id: "tkt_GYEONGBOK",
        name: "入場券 (成人)",
        price: 3000,
        provenance: src("景福宮 官方", "https://royal.khs.go.kr/"),
        flags: [],
      }],
    },
    {
      id: "attr_SEL_002",
      name: "昌德宮 (Changdeokgung)",
      description: "世界文化遺產，後苑需另外預約導覽。",
      location: { lat: 37.5794, lng: 126.991 },
      ticketOptions: [{
        id: "tkt_CHANGDEOK",
        name: "入場券 (成人)",
        price: 3000,
        provenance: src("昌德宮 官方", "https://royal.khs.go.kr/"),
        flags: [],
      }],
    },
    {
      id: "attr_SEL_003",
      name: "N首爾塔 (N Seoul Tower)",
      isPopular: true,
      description: "南山上的地標，展望台可俯瞰整個首爾市區。",
      location: { lat: 37.5512, lng: 126.9882 },
      ticketOptions: [{
        id: "tkt_NTOWER",
        name: "展望台 (成人)",
        price: 26000,
        provenance: src("N首爾塔 官方", "https://www.seoultower.co.kr/"),
        flags: [],
      }],
    },
    {
      id: "attr_SEL_004",
      name: "樂天世界 (Lotte World)",
      isPopular: true,
      description: "室內加室外的大型主題樂園，下雨天也能玩。",
      location: { lat: 37.5111, lng: 127.0982 },
      ticketOptions: [{
        id: "tkt_LOTTEWORLD",
        name: "一日券 (成人)",
        price: 62000,
        provenance: src("樂天世界 官方", "https://adventure.lotteworld.com/"),
        flags: [],
      }],
    },
    {
      id: "attr_SEL_005",
      name: "樂天世界塔 首爾天空 (Seoul Sky)",
      description: "123 層高樓的展望台，有玻璃地板。",
      location: { lat: 37.5126, lng: 127.1025 },
      ticketOptions: [{
        id: "tkt_SEOULSKY",
        name: "展望台 (成人)",
        price: 31000,
        provenance: src("首爾天空 官方", "https://seoulsky.lotteworld.com/"),
        flags: [],
      }],
    },
  ],
  passes: [
    {
      id: "pass_ATT_SEL_DSP24",
      name: "24小時券",
      groupName: "Discover Seoul Pass",
      category: "attraction",
      price: 50000,
      validity: { type: "continuous_hours", hours: 24 },
      startTrigger: "first_use",
      coverage: [
        { mode: "full", nameInTerms: "景福宮", conditions: [{ kind: "once_per_pass" }] },
        { mode: "full", nameInTerms: "昌德宮", conditions: [{ kind: "once_per_pass" }] },
        { mode: "full", nameInTerms: "N首爾塔 展望台", conditions: [{ kind: "once_per_pass" }] },
        { mode: "full", nameInTerms: "樂天世界 一日券", conditions: [{ kind: "once_per_pass" }] },
      ],
      // 打折不是涵蓋（v3.3，決定 25）
      perks: [{ nameInTerms: "樂天世界塔 首爾天空 展望台", offer: { kind: "percent", value: 30 } }],
      purchaseNotes: { eligibility: "anyone", paymentMethods: ["credit_card"] },
      rawTerms: "啟用後 24 小時內，指定景點各免費入場一次；部分設施為折扣。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.discoverseoulpass.com/" }],
      provenance: src("Discover Seoul Pass 官方", "https://www.discoverseoulpass.com/"),
      flags: [],
    },
    {
      id: "pass_TRN_SEL_CC1",
      name: "1日券",
      groupName: "氣候同行卡 短期券 (Climate Card)",
      category: "transport",
      price: 5000,
      validity: { type: "calendar_days", days: 1 },
      startTrigger: "purchase",
      coverage: [],
      transportCoverage: SEOUL_CITY_TRANSIT,
      perks: CLIMATE_CARD_PERKS,
      purchaseNotes: CLIMATE_CARD_PURCHASE,
      sources: CLIMATE_CARD_SOURCES,
      rawTerms: "使用當日首爾地區內的地鐵與首爾市核發的市內、社區公車不限次數搭乘（不含新盆唐線、GTX、首爾以外的地鐵、廣域與機場巴士）。另需購買實體卡。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: CLIMATE_CARD_CHANNELS,
      provenance: src("首爾市 官方", "https://news.seoul.go.kr/traffic/archives/510651"),
      flags: [],
    },
    {
      id: "pass_TRN_SEL_CC3",
      name: "3日券",
      groupName: "氣候同行卡 短期券 (Climate Card)",
      category: "transport",
      price: 10000,
      validity: { type: "consecutive_days", days: 3 },
      startTrigger: "purchase",
      coverage: [],
      transportCoverage: SEOUL_CITY_TRANSIT,
      perks: CLIMATE_CARD_PERKS,
      purchaseNotes: CLIMATE_CARD_PURCHASE,
      sources: CLIMATE_CARD_SOURCES,
      rawTerms: "連續 3 天首爾地區內的地鐵與首爾市核發的市內、社區公車不限次數搭乘（不含新盆唐線、GTX、首爾以外的地鐵、廣域與機場巴士）。另需購買實體卡。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: CLIMATE_CARD_CHANNELS,
      provenance: src("首爾市 官方", "https://news.seoul.go.kr/traffic/archives/510651"),
      flags: [],
    },
    {
      // 2026-11-26 補：7 日券（英文政策頁）
      id: "pass_TRN_SEL_CC7",
      name: "7日券",
      groupName: "氣候同行卡 短期券 (Climate Card)",
      category: "transport",
      price: 20000,
      validity: { type: "consecutive_days", days: 7 },
      startTrigger: "purchase",
      coverage: [],
      transportCoverage: SEOUL_CITY_TRANSIT,
      perks: CLIMATE_CARD_PERKS,
      purchaseNotes: CLIMATE_CARD_PURCHASE,
      sources: CLIMATE_CARD_SOURCES,
      rawTerms: "連續 7 天首爾地區內的地鐵與首爾市核發的市內、社區公車不限次數搭乘（不含新盆唐線、GTX、首爾以外的地鐵、廣域與機場巴士）。另需購買實體卡。",
      purchaseChannels: CLIMATE_CARD_CHANNELS,
      provenance: src("首爾市 官方", "https://english.seoul.go.kr/policy/transportation/climate-card/"),
      flags: [],
    },
  ],
};

// ==========================================
// 北海道（5C：跨城市、區域型通票、日本用 NAVITIME 查鐵路）
//
// 票價先填大約值，未經查證。Camilla 用官方來源算完北海道驗收題的標準答案後，
// 這裡要改成她查到的數字，驗收才有意義（【測資】比價王：真實行程 01 北海道）。
// ==========================================

export const HOKKAIDO_DATA: CityData = {
  locationInfo: {
    cityName: "北海道",
    countryName: "日本",
    currencyCode: "JPY",
    currencySymbol: "¥",
    utcOffsetMinutes: 540,
    routeProvider: "navitime",
  },
  singleRideFare: 210,
  cities: [
    { cityName: "札幌", center: { lat: 43.0618, lng: 141.3545 }, hub: { name: "札幌站", lat: 43.0687, lng: 141.3508 }, singleRideFare: 210 },
    { cityName: "函館", center: { lat: 41.7687, lng: 140.7288 }, hub: { name: "函館站", lat: 41.7737, lng: 140.7264 }, singleRideFare: 210 },
    { cityName: "洞爺湖", center: { lat: 42.5654, lng: 140.8187 }, hub: { name: "洞爺站", lat: 42.5658, lng: 140.7804 }, singleRideFare: 340 },
  ],
  hubs: [
    { id: "CTS", name: "新千歲機場", lat: 42.7875, lng: 141.681 },
    { id: "HKD", name: "函館機場", lat: 41.7700, lng: 140.8219 },
    { id: "SAPPORO_STN", name: "札幌站", lat: 43.0687, lng: 141.3508 },
    { id: "HAKODATE_STN", name: "函館站", lat: 41.7737, lng: 140.7264 },
    { id: "TOYA_STN", name: "洞爺站", lat: 42.5658, lng: 140.7804 },
  ],
  // NAVITIME 免費版沒有巴士。這兩段是 Camilla 行程裡的觀光巴士，票價照她查的官方來源（2026-11-22 標準答案 B1、B3）。
  manualRoutes: [
    {
      from: { name: "札幌站", lat: 43.0687, lng: 141.3508, radiusKm: 1.5 },
      to: { name: "定山溪溫泉", lat: 42.9669, lng: 141.1625, radiusKm: 2.5 },
      options: [{ minutes: 70, fare: 1460, steps: [{ mode: "bus", operatorName: "じょうてつバス", lineName: "かっぱライナー号", minutes: 60, fromStop: { name: "札幌駅前" }, toStop: { name: "定山渓" } }] }],
      provenance: src("じょうてつバス 官方", "https://www.jotetsu.co.jp/bus/global/qlqoi200000002wi-att/qlqoi20000000bd2.pdf"),
    },
    {
      from: { name: "洞爺站", lat: 42.5658, lng: 140.7804, radiusKm: 1.0 },
      to: { name: "洞爺湖溫泉", lat: 42.5654, lng: 140.8187, radiusKm: 1.5 },
      options: [{ minutes: 20, fare: 400, steps: [{ mode: "bus", operatorName: "道南バス", lineName: "洞爺湖温泉線", minutes: 17, fromStop: { name: "洞爺駅" }, toStop: { name: "洞爺湖温泉" } }] }],
      provenance: src("道南バス 官方", "https://www.donanbus.co.jp/map/toyako_toyakoonsen/"),
    },
  ],
  attractions: [
    {
      id: "attr_SPK_001", name: "藻岩山纜車 (Mt. Moiwa Ropeway)", aliases: ["もいわ山ロープウェイ"], cityName: "札幌", isPopular: true,
      description: "札幌夜景名所，纜車加迷你纜車上山頂。",
      location: { lat: 43.0336, lng: 141.322 },
      ticketOptions: [{ id: "tkt_MOIWA", name: "纜車來回 (成人)", price: 2100, provenance: src("藻岩山 官方", "https://mt-moiwa.jp/"), flags: [] }],
    },
    {
      id: "attr_SPK_002", name: "札幌電視塔 (Sapporo TV Tower)", cityName: "札幌",
      description: "大通公園東端的展望台。",
      location: { lat: 43.0611, lng: 141.3564 },
      ticketOptions: [{ id: "tkt_TVTOWER", name: "展望台 (成人)", price: 1000, provenance: src("札幌電視塔 官方", "https://www.tv-tower.co.jp/"), flags: [] }],
    },
    {
      id: "attr_SPK_003", name: "定山溪 ふる川 (Jozankei Furukawa)", cityName: "札幌",
      description: "定山溪溫泉的日歸泡湯。",
      location: { lat: 42.9669, lng: 141.1625 },
      ticketOptions: [{ id: "tkt_FURUKAWA", name: "日歸入浴 (成人)", price: 1500, provenance: src("ふる川 官方", "https://www.yado-furu.com/spa/"), flags: [] }],
    },
    {
      id: "attr_HKD_001", name: "函館山纜車 (Mt. Hakodate Ropeway)", aliases: ["函館山ロープウェイ"], cityName: "函館", isPopular: true,
      description: "世界三大夜景之一。",
      location: { lat: 41.7598, lng: 140.7104 },
      // 決定 40：去山頂展望台常搭纜車（地點 ID 取自景點召回率的標準答案，Camilla 2026-11-25 確認）
      servesPlaces: [{ placeId: "ChIJ43_MT8vznl8RVq-6L7E6X7k", name: "函館山展望台" }],
      ticketOptions: [{ id: "tkt_HAKODATEYAMA", name: "纜車來回 (成人)", price: 1800, provenance: src("函館山纜車 官方", "https://334.co.jp/cht/"), flags: [] }],
    },
    {
      id: "attr_HKD_002", name: "五稜郭塔 (Goryokaku Tower)", aliases: ["五稜郭タワー"], cityName: "函館",
      description: "俯瞰星形要塞五稜郭。",
      location: { lat: 41.7943, lng: 140.7569 },
      ticketOptions: [{ id: "tkt_GORYOKAKU", name: "展望台 (成人)", price: 1200, provenance: src("五稜郭塔 官方", "https://www.goryokaku-tower.co.jp/"), flags: [] }],
    },
    {
      id: "attr_TOY_001", name: "洞爺湖汽船 中島遊覽船 (Lake Toya Cruise)", cityName: "洞爺湖", isPopular: true,
      description: "繞湖並登上中島的遊覽船。",
      location: { lat: 42.5664, lng: 140.8195 },
      ticketOptions: [{ id: "tkt_TOYACRUISE", name: "遊覽船 (成人)", price: 1500, provenance: src("洞爺湖汽船 官方", "https://www.toyakokisen.com/"), flags: [] }],
    },
  ],
  passes: [
    {
      id: "pass_RAIL_HOKKAIDO5",
      name: "連續5日",
      groupName: "北海道鐵路周遊券 (Hokkaido Rail Pass)",
      category: "transport",
      price: 22000,
      validity: { type: "consecutive_days", days: 5 },
      startTrigger: "specified_date",
      coverage: [],
      transportCoverage: {
        // 原本整張寫「依路線圖」，其實鐵路是「全線＋排除」；巴士只有部分路線，還沒有清單，用備援
        rules: [
          { operators: [{ nameInTerms: "JR北海道", aliases: ["北海道旅客鉄道"] }], modes: ["rail"], scope: { kind: "all_lines" } },
          { operators: [{ nameInTerms: "JR北海道バス" }], modes: ["bus"], scope: { kind: "map_area", note: "只有部分 JR 北海道巴士路線" } },
        ],
        exclusions: [
          { nameInTerms: "北海道新幹線", kind: "not_covered" },
          { nameInTerms: "SL冬の湿原号", kind: "surcharge", note: "需另購指定席券" },
        ],
      },
      purchaseNotes: { eligibility: "foreign_passport_only", paymentMethods: ["cash", "credit_card"], activationDeadline: { monthsAfterPurchase: 3 } },
      applicableArea: { cities: ["札幌", "函館", "洞爺湖"], region: "北海道" },
      rawTerms: "從指定日期起連續 5 天，JR 北海道線所有列車（不含北海道新幹線）的普通車廂指定席、自由席，以及部分 JR 北海道巴士。限持非日本護照的旅客。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.jrhokkaido.co.jp/global/chinese/ticket/railpass/index.html" }],
      provenance: src("JR 北海道 官方", "https://www.jrhokkaido.co.jp/global/chinese/ticket/railpass/index.html"),
      flags: [],
    },
    {
      id: "pass_TRN_SPK_DONICHIKA",
      name: "ドニチカキップ",
      groupName: "札幌市營地鐵",
      category: "transport",
      price: 520,
      validity: { type: "calendar_days", days: 1 },
      usableOn: { weekdays: [0, 6], holidays: true, extraDateRanges: [{ start: "12-29", end: "01-03" }] },
      startTrigger: "first_use",
      coverage: [],
      transportCoverage: {
        rules: [{ operators: [{ nameInTerms: "札幌市交通局" }], modes: ["subway"], scope: { kind: "all_lines" } }],
        exclusions: [],
      },
      purchaseNotes: { eligibility: "anyone", paymentMethods: ["cash"] },
      applicableArea: { cities: ["札幌"] },
      rawTerms: "週六、週日、國定假日及 12/29～1/3 的任一天，札幌市營地鐵全線不限次數搭乘（不含市電、巴士）。只收現金。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://www.city.sapporo.jp/st/josyaken/doni-chika/donichika.html" }],
      provenance: src("札幌市交通局 官方", "https://www.city.sapporo.jp/st/josyaken/doni-chika/donichika.html"),
      flags: [],
    },
    // 第一張由 AI 讀官方條款產生的票（2026-11-25），取代原本手寫、沒有出處的「市電1日乗車券 ¥800」
    HAKODATE_1DAY,
    {
      id: "pass_ATT_JOZANKEI",
      name: "溫泉套票（線上版）",
      groupName: "定鐵巴士 定山溪",
      category: "attraction",
      price: 3500,
      validity: { type: "calendar_days", days: 1 },
      startTrigger: "specified_date",
      // 2026-11-23 依官方購票頁「セット券の詳細」與路線圖確認（vault 3 Resources/PDFs：
      // 【定鐵】温泉日帰りパック 購票頁截圖（2026-11-23）、【定鐵】じょうてつバス 路線図（2026-03-19 版））
      // 溫泉：6 家選 1 家（quota 共用一個額度）。ふる川 只是其中一家，不是固定
      coverage: [
        // 條款名「ぬくもりの宿ふる川」跟景點名「定山溪 ふる川」對不上，手動對
        { mode: "quota", quota: 1, nameInTerms: "ぬくもりの宿ふる川", match: { ticketId: "tkt_FURUKAWA", method: "manual" }, conditions: [] },
        { mode: "quota", quota: 1, nameInTerms: "定山渓万世閣ホテルミリオーネ", conditions: [] },
        { mode: "quota", quota: 1, nameInTerms: "湯の花定山渓殿", conditions: [] },
        { mode: "quota", quota: 1, nameInTerms: "やわらぎの里 豊平峡温泉", conditions: [] },
        { mode: "quota", quota: 1, nameInTerms: "定山渓ビューホテル", conditions: [{ kind: "other", text: "週六、週日、國定假日，以及暑假、寒假等特定期間不能用" }] },
        { mode: "quota", quota: 1, nameInTerms: "旅籠屋 定山渓商店", conditions: [{ kind: "other", text: "12 歲以下不能用" }] },
      ],
      transportCoverage: {
        // 「一日乗車券 全日使用可能」＋「当券はじょうてつバスのみ」：じょうてつバス全部路線都能搭，其他業者不行。
        // 河童號也是じょうてつバス的路線，所以不另列；它要預約（來回各一班、只能在指定站上下車）寫在 rawTerms 提醒
        rules: [{
          operators: [{ nameInTerms: "じょうてつバス", aliases: ["定鉄バス", "定鐵巴士"] }],
          modes: ["bus"],
          scope: { kind: "all_lines" },
        }],
        exclusions: [],
      },
      applicableArea: { cities: ["札幌"] },
      rawTerms: "指定使用日當日：①河童號（かっぱライナー号）札幌⇄定山溪來回各一班，需預約、只能搭券面指定的班次；②じょうてつバス全部路線不限次數搭乘（其他業者不行）；③溫泉日歸入浴一次，6 家選 1 家（定山渓ビューホテル 週末、假日不能用；旅籠屋 定山渓商店 12 歲以下不能用）。網路價 3,500 円，窗口 3,700 円。",
      // v3.4：原本的 buyUrl 多半是說明頁，不假裝是購票頁
      purchaseChannels: [{ kind: "official_info", name: "官方頁面", url: "https://jotetsu.quicktrip.jp/buy" }],
      provenance: src("じょうてつバス 官方", "https://jotetsu.quicktrip.jp/buy"),
      flags: [],
    },
  ],
};

// ==========================================
// 查詢
// ==========================================

const MOCK_DB: Record<string, CityData> = {
  tokyo: TOKYO_DATA,
  東京: TOKYO_DATA,
  osaka: OSAKA_DATA,
  大阪: OSAKA_DATA,
  seoul: SEOUL_DATA,
  首爾: SEOUL_DATA,
  hokkaido: HOKKAIDO_DATA,
  北海道: HOKKAIDO_DATA,
};

/** 有幾個不重複的來源。畫面上顯示的就是這個數字，所以必須數出來。 */
function countSources(data: CityData): number {
  const urls = [
    ...data.attractions.flatMap(a => a.ticketOptions.map(t => t.provenance.source_url)),
    ...data.passes.map(p => p.provenance.source_url),
  ];
  return new Set(urls).size;
}

function withMeta(data: CityData): SearchResults {
  return {
    ...data,
    cities: data.cities ?? [],
    hubs: data.hubs ?? [],
    // 名稱比對是獨立的一步：資料只寫條款原名，這裡才對到票券。
    passes: resolveCoverageMatches(data.passes, data.attractions),
    meta: {
      contract_version: CONTRACT_VERSION,
      generated_at: new Date().toISOString(),
      source_count: countSources(data),
      // 整批資料都是編造的，這個旗標要一路傳到畫面上。
      flags: ["MOCK_DATA"],
    },
  };
}

export function getMockData(city: string): SearchResults {
  const normalizedCity = city.toLowerCase().trim();
  return withMeta(MOCK_DB[normalizedCity] || TOKYO_DATA);
}
