import { CONTRACT_VERSION } from "../types/schema";
import type { SearchResults, Provenance, TransportCoverage } from "../types/schema";
import { resolveCoverageMatches } from "../algorithm/name-match";
import { HAKODATE_1DAY } from "./extracted/hakodate-1day";
import { HOKKAIDO_RAIL_PASS_5 } from "./extracted/hokkaido-rail-pass-5";
import { JR_EAST_SOUTH_HOKKAIDO } from "./extracted/jr-east-south-hokkaido";
import { JR_TOHOKU_SOUTH_HOKKAIDO } from "./extracted/jr-tohoku-south-hokkaido";
import { JAPAN_RAIL_PASS_7 } from "./extracted/japan-rail-pass-7";
import { HAKODATE_TABI_PASSPORT } from "./extracted/hakodate-tabi-passport";
import { DONICHIKA } from "./extracted/donichika";
import { JOZANKEI_ONSEN_PACK } from "./extracted/jozankei-onsen-pack";
import { AUSTRIA_DATA } from "./austria";
import { DSP_72H } from "./extracted/dsp-72h";
import { DSP_120H } from "./extracted/dsp-120h";
import { DSP_PICK3_BASIC } from "./extracted/dsp-pick3-basic";
import { BUSAN_DATA } from "./busan";
import { HONGKONG_DATA } from "./hongkong";
import { FUKUOKA_DATA } from "./fukuoka";
import { ITALY_DATA } from "./italy";
import { GERMANY_DATA } from "./germany";
import { MACAU_DATA } from "./macau";
import { LONDON_DATA } from "./london";
import { NEWYORK_DATA } from "./newyork";
import { PARIS_DATA } from "./paris";
import { JAPAN_ACCESS, JAPAN_HUB_ACCESS } from "./japan-access";

/**
 * 示範資料（契約 v3，5A 階段）
 *
 * 東京、大阪的通票是人工編造的（價格、來源網址、抓取時間都沒有經過查證），
 * `meta.flags` 會帶 `MOCK_DATA`，一路傳到畫面上顯示警告。
 * 東京、大阪的景點門票 2026-12-09 起是官網價（Camilla 12-10 核對）。
 * 北海道 2026-12-07 起全部是真資料，不帶這個旗標（REAL_DATA_REGIONS）。
 * 奧地利（2026-12-08 起，austria.ts）：門票官網價、6 張通票讀官方條款、長途火車換官方票價，也不帶這個旗標。
 */

const FETCHED = "2026-09-10T22:00:00Z";

/** 產生一筆出處。示範資料統一用同一個抓取時間，除非刻意要放過期的。 */
function src(name: string, url: string, fetched_at = FETCHED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

/**
 * 東京、大阪門票查官網的時間（2026-12-09，台灣晚上）。
 * 只有門票換成官網價；這兩個地區的通票還是示範資料，所以照樣帶 MOCK_DATA（看板「示範資料換成真的」）。
 * 依日期浮動的票（晴空塔、teamLab、空中庭園以外的 Web 價）一律放官網上最低的那個：
 * 門票放低、通票省下的錢就少算，不會算得太樂觀（CLAUDE.md 規則 3，同契約「沒填出發日期用最低」的做法）。
 */
const JP_CHECKED = "2026-12-09T16:30:00Z";

/** 東京、大阪官網查到的門票出處 */
function jp(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: JP_CHECKED, is_official: true };
}

/** 城市資料不帶 meta。meta 是每次查詢的事實，不是資料內容的一部分。cities、hubs 單一城市可以省略 */
export type CityData = Omit<SearchResults, "meta" | "cities" | "hubs"> & Partial<Pick<SearchResults, "cities" | "hubs">>;

/** 東京地鐵通票的交通涵蓋，三種時數共用 */
const TOKYO_SUBWAY: TransportCoverage = {
  rules: [{ operators: [{ nameInTerms: "東京Metro" }, { nameInTerms: "都營地下鐵" }], modes: ["subway"], scope: { kind: "all_lines" } }],
  exclusions: [],
};

// ==========================================
// 東京
// ==========================================

export const TOKYO_DATA: CityData = {
  // 日本的大眾運輸路線 Google 查不到，跟北海道一樣用 NAVITIME（2026-12-02 補座標時一起補）
  locationInfo: { cityName: "東京", countryName: "日本", countryCode: "JP", currencyCode: "JPY", currencySymbol: "¥", utcOffsetMinutes: 540, routeProvider: "navitime" },
  singleRideFare: 210,
  attractions: [
    {
      id: "attr_TYO_001", googlePlaceIds: ["ChIJ35ov0dCOGGARKvdDH7NPHX0", "ChIJiXsyjf-PGGAR3G9iaPQ3tj8", "ChIJAeuPnfuPGGARO2sUV54UZh0"],
      access: JAPAN_ACCESS.attr_TYO_001,
      name: "東京晴空塔 (Tokyo Skytree)",
      // 座標（2026-12-02 補）：拿掉「搭一趟車」後交通全靠路段，沒座標就排不出路段、交通算 0（決定 44）
      location: { lat: 35.7101, lng: 139.8107 },
      isPopular: true,
      description: "東京的天際線地標，高達 634 公尺。在天望甲板可俯瞰關東平原，天氣好時更能遠眺富士山絕景。",
      imageUrl: "https://placehold.co/800x600?text=Tokyo+Skytree",
      officialWebsite: "https://www.tokyo-skytree.jp/",
      ticketOptions: [
        {
          id: "tkt_SKYTREE_01",
          name: "天望甲板 + 天望回廊 (成人)",
          // 2026-12-09 官網：依日期浮動，寫「¥3,000 起」。原本示範值 ¥3,100
          price: 3000,
          description: "包含 350m 天望甲板與 450m 天望回廊的完整體驗套票。依日期浮動，¥3,000 起；當天在 4 樓窗口買每張加 ¥500。",
          buyUrl: "https://en.tokyo-skytree.jp/ticket/",
          provenance: jp("東京晴空塔 官方", "https://en.tokyo-skytree.jp/ticket/"),
          flags: [],
        },
        {
          id: "tkt_SKYTREE_02",
          name: "天望甲板 (成人)",
          // 2026-12-09 官網：依日期浮動，寫「¥1,800 起」。原本示範值 ¥2,100
          price: 1800,
          description: "僅參觀 350m 天望甲板區域。依日期浮動，¥1,800 起；當天在 4 樓窗口買每張加 ¥500。",
          buyUrl: "https://en.tokyo-skytree.jp/ticket/",
          provenance: jp("東京晴空塔 官方", "https://en.tokyo-skytree.jp/ticket/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_TYO_002", googlePlaceIds: ["ChIJCewJkL2LGGAR3Qmk0vCTGkg"],
      access: JAPAN_ACCESS.attr_TYO_002,
      name: "東京鐵塔 (Tokyo Tower)",
      // 座標（2026-12-02 補）：拿掉「搭一趟車」後交通全靠路段，沒座標就排不出路段、交通算 0（決定 44）
      location: { lat: 35.6586, lng: 139.7454 },
      isPopular: true,
      description: "象徵東京的經典紅塔，浪漫與歷史的結合。Main Deck (150m) 提供迷人的城市夜景體驗。",
      officialWebsite: "https://www.tokyotower.co.jp/",
      ticketOptions: [
        {
          id: "tkt_TOWER_01",
          name: "Main Deck (150m)",
          // 2026-12-09 官網料金頁：大人 ¥1,500，網路與窗口同價。原本示範值 ¥1,200
          price: 1500,
          buyUrl: "https://www.tokyotower.co.jp/fee/",
          provenance: jp("東京鐵塔 官方", "https://www.tokyotower.co.jp/fee/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_TYO_003", googlePlaceIds: ["ChIJSeco5wiJGGARItbTS8lQ5G0"],
      access: JAPAN_ACCESS.attr_TYO_003,
      name: "teamLab Planets TOKYO",
      // 座標（2026-12-02 補）：拿掉「搭一趟車」後交通全靠路段，沒座標就排不出路段、交通算 0（決定 44）
      location: { lat: 35.6491, lng: 139.7898 },
      isPopular: true,
      description: "身臨其境的數位藝術展，赤腳走入水中與花朵交織的夢幻世界，是全球最熱門的打卡聖地。",
      officialWebsite: "https://www.teamlab.art/e/planets/",
      ticketOptions: [
        {
          id: "tkt_TEAMLAB_01",
          name: "入場券 (成人)",
          // 2026-12-09 官網售票頁：18 歲以上 ¥3,800 起（浮動定價），跟示範值一樣
          price: 3800,
          description: "18 歲以上。官網採浮動定價，¥3,800 起。",
          buyUrl: "https://teamlabplanets.dmm.com/en/ticket",
          provenance: jp("teamLab Planets 官方", "https://teamlabplanets.dmm.com/en/ticket"),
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
  // 日本的大眾運輸路線 Google 查不到，跟北海道一樣用 NAVITIME（2026-12-02 補座標時一起補）
  locationInfo: { cityName: "大阪", countryName: "日本", countryCode: "JP", currencyCode: "JPY", currencySymbol: "¥", utcOffsetMinutes: 540, routeProvider: "navitime" },
  singleRideFare: 210,
  attractions: [
    {
      id: "attr_OSA_001", googlePlaceIds: ["ChIJXeLVg9DgAGARqlIyMCX-BTY"],
      name: "日本環球影城 (USJ)",
      // 座標（2026-12-02 補）：拿掉「搭一趟車」後交通全靠路段，沒座標就排不出路段、交通算 0（決定 44）
      location: { lat: 34.6654, lng: 135.4323 },
      isPopular: true,
      description: "亞洲首屈一指的主題樂園，盡情探索哈利波特魔法世界與超級任天堂世界的無限樂趣。",
      imageUrl: "https://placehold.co/800x600?text=Universal+Studios+Japan",
      officialWebsite: "https://www.usj.co.jp/web/en/us",
      ticketOptions: [
        {
          id: "tkt_USJ_1DAY",
          name: "1日券 (成人)",
          // 2026-09 起依日期浮動、越早買越便宜，最低 ¥8,400（原本示範值 ¥8,600）。
          // 官網價格日曆 Claude 讀不到，Camilla 2026-12-10 在官網核對過這個價
          price: 8400,
          description: "依日期浮動，¥8,400 起；越早買越便宜。",
          buyUrl: "https://www.usj.co.jp/web/en/us/tickets",
          provenance: jp("日本環球影城 官方", "https://www.usj.co.jp/web/en/us/tickets"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_OSA_002", googlePlaceIds: ["ChIJJ_AZutLgAGARwYqBzSs8DkM"],
      access: JAPAN_ACCESS.attr_OSA_002,
      name: "大阪城天守閣 (Osaka Castle)",
      // 座標（2026-12-02 補）：拿掉「搭一趟車」後交通全靠路段，沒座標就排不出路段、交通算 0（決定 44）
      location: { lat: 34.6873, lng: 135.5262 },
      isPopular: true,
      description: "豐臣秀吉的歷史名城，登上天守閣可一覽大阪公園四季美景，是大阪最具代表性的歷史地標。",
      officialWebsite: "https://www.osakacastle.net/english/",
      ticketOptions: [
        {
          id: "tkt_OSACASTLE",
          name: "入館券",
          // 2026-12-09 官網利用案內：大人 ¥1,200（2025-04-01 改價）。原本示範值 ¥600
          price: 1200,
          buyUrl: "https://www.osakacastle.net/guide/",
          provenance: jp("大阪城天守閣 官方", "https://www.osakacastle.net/guide/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_OSA_003", googlePlaceIds: ["ChIJbyd0kIjmAGAR_crecCbjwlc"],
      access: JAPAN_ACCESS.attr_OSA_003,
      name: "梅田藍天大廈 (Umeda Sky Building)",
      // 座標（2026-12-02 補）：拿掉「搭一趟車」後交通全靠路段，沒座標就排不出路段、交通算 0（決定 44）
      location: { lat: 34.7053, lng: 135.4903 },
      isPopular: true,
      description: "被譽為未來凱旋門的壯觀建築，其空中庭園展望台可享受 360 度無死角的大阪璀璨夜景。",
      officialWebsite: "https://www.skybldg.co.jp/en/observatory/",
      ticketOptions: [
        {
          id: "tkt_UMEDA_SKY",
          name: "空中庭園展望台",
          // 2026-12-09 官網：大人 ¥2,000。原本示範值 ¥1,500。
          // 原本故意放舊抓取時間測「資料可能過期」，那個測法留在驗收題的凍結示範資料（scripts/fixtures）
          price: 2000,
          buyUrl: "https://www.skybldg.co.jp/en/observatory/",
          provenance: jp("梅田藍天大廈 官方", "https://www.skybldg.co.jp/en/observatory/"),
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
 * 座標來自 OpenStreetMap（© OpenStreetMap 貢獻者，ODbL；2026-12-09 從 api.openstreetmap.org 取）。
 * 為什麼換掉：原本用 Google Geocoding 查（2026-11-22，決定 23），但 Google 條款不准長期存它的座標，公開前要換
 * （2026-12-09 Camilla 選甲：OSM＋使用條款頁標示出處）。OSM 允許存與商用，10 個點屬少量擷取（<100 筆、一次性），
 * 只要標示出處，不必把我們的資料也開放（osmfoundation.org 的 Substantial 準則）。
 * 一站有好幾個點（不同路線、不同公司）時，取首爾交通公社（서울교통공사）的地鐵站點：氣候同行卡算的是地鐵；
 * 它也有好幾個點時，取離舊座標最近的，讓比對結果跟以前一樣（新舊差 5～135 公尺，都在比對半徑內）。
 * 後面的數字是 OSM 節點編號，日後要核對或更新時直接查 openstreetmap.org/node/編號。
 * 首爾站很大（多條線、月台出口分散），比對範圍個別加大到 400 公尺（決定 22）。
 */
const SEOUL_STATIONS = [
  { nameInTerms: "명동", aliases: ["明洞", "明洞站", "Myeong-dong"], lat: 37.5609, lng: 126.98638 }, // OSM node 6036160341
  { nameInTerms: "경복궁", aliases: ["景福宮", "景福宮站", "Gyeongbokgung"], lat: 37.57579, lng: 126.97353 }, // OSM node 6033544429
  { nameInTerms: "서울역", aliases: ["首爾站", "首尔站", "Seoul Station"], lat: 37.55607, lng: 126.97236, radiusM: 400 }, // OSM node 8829280690
  { nameInTerms: "시청", aliases: ["市廳", "市厅", "City Hall"], lat: 37.56548, lng: 126.97711 }, // OSM node 5935738063
  { nameInTerms: "종로3가", aliases: ["鍾路3街", "钟路3街"], lat: 37.57044, lng: 126.99232 }, // OSM node 7207442616
  { nameInTerms: "동대문역사문화공원", aliases: ["東大門歷史文化公園", "东大门历史文化公园"], lat: 37.56588, lng: 127.00816 }, // OSM node 13045404512
  { nameInTerms: "홍대입구", aliases: ["弘大入口", "Hongik University"], lat: 37.55663, lng: 126.92345 }, // OSM node 13055976391
  { nameInTerms: "이태원", aliases: ["梨泰院", "Itaewon"], lat: 37.5345, lng: 126.99437 }, // OSM node 6041673081
  { nameInTerms: "강남", aliases: ["江南", "Gangnam"], lat: 37.49804, lng: 127.02798 }, // OSM node 5927529147
  { nameInTerms: "잠실", aliases: ["蠶室", "蚕室", "Jamsil"], lat: 37.51322, lng: 127.10014 }, // OSM node 6033315017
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

/** 首爾景點門票查官網的時間（2026-12-09 台灣凌晨，用 Camilla Mac 上的瀏覽器）。每筆都是當天看官網價格頁查的 */
const SEOUL_CHECKED = "2026-12-08T20:00:00Z";

function seo(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: SEOUL_CHECKED, is_official: true };
}

export const SEOUL_DATA: CityData = {
  locationInfo: {
    cityName: "首爾",
    countryName: "韓國",
    countryCode: "KR",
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
  // 2026-12-09 換成官網價（跟北海道、奧地利同一套：Claude 人工查官網成人價，Camilla 抽查）。
  // 示範資料原本只有 5 個景點，加到 11 個：補 Discover Seoul Pass 免費、旅客常去的，不然通票比不出差別。
  // 官網在雲端打不開（機器人驗證、要跑 JavaScript），是用 Camilla Mac 上的瀏覽器查的。
  // 別名：Discover Seoul Pass 官網的設施寫法（名稱比對要正規化後完全相同，name-match 規則 3）
  attractions: [
    {
      id: "attr_SEL_001", googlePlaceIds: ["ChIJod7tSseifDUR9hXHLFNGMIs"], name: "景福宮 (Gyeongbokgung)", aliases: ["Gyeongbokgung Palace", "경복궁"], isPopular: true,
      description: "朝鮮王朝的正宮，光化門守門將交接儀式是必看行程。週二休。",
      officialWebsite: "https://royal.khs.go.kr/ROYAL/contents/menuInfo-gbg.do?grpCode=gbg",
      location: { lat: 37.5796, lng: 126.977 },
      // 外國人大人（19～64 歲）。穿韓服免費入場（官網免費對象）。2027 年漲價計畫時間未定（韓國時報 2026-10）
      ticketOptions: [{ id: "tkt_GYEONGBOK", name: "入場券 (成人)", price: 3000, description: "外國人 19～64 歲；穿韓服免費。", buyUrl: "https://royal.khs.go.kr/ROYAL/contents/R703000000.do", provenance: seo("宮陵遺跡本部 관람요금", "https://royal.khs.go.kr/ROYAL/contents/R703000000.do"), flags: [] }],
    },
    {
      id: "attr_SEL_002", googlePlaceIds: ["ChIJ4wh0zluifDURaFBW2pdrKf8"], name: "昌德宮 (Changdeokgung)", aliases: ["Changdeokgung Palace", "창덕궁"],
      description: "世界文化遺產。後苑（祕苑）要另買 ₩5,000 的後苑觀覽券。週一休。",
      officialWebsite: "https://royal.khs.go.kr/ROYAL/contents/menuInfo-gbg.do?grpCode=cdg",
      location: { lat: 37.5794, lng: 126.991 },
      ticketOptions: [{ id: "tkt_CHANGDEOK", name: "殿閣觀覽 (成人)", price: 3000, description: "不含後苑；後苑另購 ₩5,000。", buyUrl: "https://royal.khs.go.kr/ROYAL/contents/R703000000.do", provenance: seo("宮陵遺跡本部 관람요금", "https://royal.khs.go.kr/ROYAL/contents/R703000000.do"), flags: [] }],
    },
    {
      id: "attr_SEL_006", googlePlaceIds: ["ChIJMcWZMY2ifDUR2NLv8F3Togc"], name: "德壽宮 (Deoksugung)", aliases: ["Deoksugung Palace", "덕수궁"],
      description: "市廳旁的宮殿，石造殿是西式建築，開到晚上 9 點。週一休。",
      officialWebsite: "https://royal.khs.go.kr/ROYAL/contents/menuInfo-dsg.do?grpCode=dsg",
      location: { lat: 37.5658, lng: 126.9751 },
      ticketOptions: [{ id: "tkt_DEOKSU", name: "入場券 (成人)", price: 1000, description: "德壽宮美術館另外買票。", buyUrl: "https://royal.khs.go.kr/ROYAL/contents/R703000000.do", provenance: seo("宮陵遺跡本部 관람요금", "https://royal.khs.go.kr/ROYAL/contents/R703000000.do"), flags: [] }],
    },
    {
      id: "attr_SEL_007", googlePlaceIds: ["ChIJN9jfPNaifDURz_NR6E1r4Eo"], name: "昌慶宮 (Changgyeonggung)", aliases: ["Changgyeonggung Palace", "창경궁"],
      description: "跟昌德宮相連，有大溫室。週一休。",
      location: { lat: 37.5787, lng: 126.995 },
      ticketOptions: [{ id: "tkt_CHANGGYEONG", name: "入場券 (成人)", price: 1000, buyUrl: "https://royal.khs.go.kr/ROYAL/contents/R703000000.do", provenance: seo("宮陵遺跡本部 관람요금", "https://royal.khs.go.kr/ROYAL/contents/R703000000.do"), flags: [] }],
    },
    {
      id: "attr_SEL_008", googlePlaceIds: ["ChIJz7ocWtiifDURU-HmRwLa3yQ"], name: "宗廟 (Jongmyo)", aliases: ["Jongmyo Shrine", "종묘"],
      description: "世界文化遺產，供奉朝鮮王室牌位。平日要跟導覽，週六日自由參觀。週二休。",
      location: { lat: 37.5744, lng: 126.9941 },
      ticketOptions: [{ id: "tkt_JONGMYO", name: "入場券 (成人)", price: 1000, buyUrl: "https://royal.khs.go.kr/ROYAL/contents/R703000000.do", provenance: seo("宮陵遺跡本部 관람요금", "https://royal.khs.go.kr/ROYAL/contents/R703000000.do"), flags: [] }],
    },
    {
      id: "attr_SEL_003", googlePlaceIds: ["ChIJqWqOqFeifDURpYJ5LnxX-Fw"], name: "N首爾塔 (N Seoul Tower)", aliases: ["N Seoul Tower", "N서울타워", "남산타워"], isPopular: true,
      description: "南山上的地標，展望台可俯瞰整個首爾市區。纜車另外買票。",
      officialWebsite: "https://www.nseoultower.co.kr/",
      location: { lat: 37.5512, lng: 126.9882 },
      // 營運公司官網（nseoultower.co.kr）只有 http，雲端和 Camilla 的瀏覽器都打不開。2026-12-09 Camilla 自己查到現價 ₩29,000
      //（Discover Seoul Pass 比較表寫 ₩26,000，那張表的樂天世界價也是舊的，所以不用）
      ticketOptions: [{ id: "tkt_NTOWER", name: "展望台 (成人)", price: 29000, description: "纜車另外買票。官網只有 http 打不開，價格是 Camilla 2026-12-09 查的。", provenance: { source_name: "N首爾塔（Camilla 2026-12-09 查，官網只有 http 無法附連結）", source_url: "http://www.nseoultower.co.kr/", fetched_at: SEOUL_CHECKED, is_official: true }, flags: [] }],
    },
    {
      id: "attr_SEL_004", googlePlaceIds: ["ChIJgf4OJaelfDURmDvA_sHyPUM"], name: "樂天世界 (Lotte World)", aliases: ["Lotte World Adventure", "Lotte World", "롯데월드"], isPopular: true,
      description: "室內加室外的大型主題樂園，下雨天也能玩。綜合使用券含民俗博物館。",
      officialWebsite: "https://adventure.lotteworld.com/",
      location: { lat: 37.5111, lng: 127.0982 },
      // 綜合使用券 1 Day 大人（19 歲以上）。只玩設施的「樂園通行證」₩64,000 比較便宜，但 Discover Seoul Pass 送的是含民俗博物館的綜合券（Universal Pass）
      ticketOptions: [{ id: "tkt_LOTTEWORLD", name: "綜合使用券 1 Day (成人)", price: 67000, description: "19 歲以上；含民俗博物館。只玩設施的樂園通行證 ₩64,000；下午 4 點後入場 ₩55,000。", buyUrl: "https://adventure.lotteworld.com/price/price", provenance: seo("樂天世界探險世界 票價", "https://adventure.lotteworld.com/price/price"), flags: [] }],
    },
    {
      id: "attr_SEL_005", googlePlaceIds: ["ChIJu7dpc45FezURhLMS5U5eaJk"], name: "樂天世界塔 首爾天空 (Seoul Sky)", aliases: ["Seoul Sky", "Lotte World Tower Seoul Sky", "서울스카이"],
      description: "123 層高樓的展望台，有玻璃地板。",
      officialWebsite: "https://seoulsky.lotteworld.com/",
      location: { lat: 37.5126, lng: 127.1025 },
      ticketOptions: [{ id: "tkt_SEOULSKY", name: "普通票 (成人)", price: 33000, description: "13 歲以上。Fast Pass ₩62,000。", buyUrl: "https://seoulsky.lotteworld.com/price/info/ticket", provenance: seo("SEOUL SKY 票價", "https://seoulsky.lotteworld.com/price/info/ticket"), flags: [] }],
    },
    {
      id: "attr_SEL_009", googlePlaceIds: ["ChIJ72K1TGqkfDURa_ENqoUeeXs"], name: "COEX 水族館 (SEA LIFE COEX)", aliases: ["Sea Life Coex, Seoul Aquarium", "SEA LIFE COEX", "COEX Aquarium", "코엑스 아쿠아리움"],
      description: "江南 COEX 商場地下的水族館。",
      officialWebsite: "https://www.visitsealife.com/coex-seoul/",
      location: { lat: 37.5126, lng: 127.0588 },
      // 官網只列「成人 2 人 ₩70,000（正常價）」，一人 ₩35,000；線上預購最多便宜 20%，價格隨日期變動，所以填正常價
      ticketOptions: [{ id: "tkt_COEXAQUA", name: "入場券 (成人)", price: 35000, description: "正常價；官網線上預購最多便宜 20%，依日期不同。", buyUrl: "https://www.visitsealife.com/coex-seoul/tickets-passes/", provenance: seo("SEA LIFE 코엑스 아쿠아리움 입장권", "https://www.visitsealife.com/coex-seoul/tickets-passes/"), flags: [] }],
    },
    {
      id: "attr_SEL_010", googlePlaceIds: ["ChIJYfNQzIKifDURMkFeEUrf-QE"], name: "西大門刑務所歷史館 (Seodaemun Prison History Hall)", aliases: ["Seodaemun Prison History Hall", "서대문형무소역사관"],
      description: "日治時期關押獨立運動人士的監獄，現在是歷史館。週一休。",
      officialWebsite: "https://sphh.sscmc.or.kr/",
      location: { lat: 37.5744, lng: 126.9563 },
      // 官網從 Camilla 的 Mac 打開一直轉圈。價格用旅遊網站 2026-11-19 對照官網寫的 ₩3,000；2026-12-09 Camilla 另外查也是 ₩3,000
      ticketOptions: [{ id: "tkt_SEODAEMUN", name: "入場券 (成人)", price: 3000, description: "官網打不開，價格來自旅遊網站，Camilla 另外查過一致。", provenance: { source_name: "旅遊網站（2026-11-19 註明對照官網）", source_url: "https://travelmapjourney.com/seodaemun-prison-history-hall-winter-guide/", fetched_at: SEOUL_CHECKED, is_official: false }, flags: [] }],
    },
    {
      id: "attr_SEL_011", googlePlaceIds: ["ChIJ6x48UAGdfDURmnBHA9MWdZQ"], name: "首爾植物園 (Seoul Botanic Park)", aliases: ["Seoul Botanic Park", "서울식물원"],
      description: "麻谷的大型植物園，溫室和主題花園要買票，戶外公園免費。週一休。",
      officialWebsite: "https://botanicpark.seoul.go.kr/",
      location: { lat: 37.5694, lng: 126.835 },
      ticketOptions: [{ id: "tkt_BOTANIC", name: "溫室與主題花園 (成人)", price: 5000, buyUrl: "https://botanicpark.seoul.go.kr/front/introduce/useInfo.do", provenance: seo("서울식물원 이용요금", "https://botanicpark.seoul.go.kr/front/main.do"), flags: [] }],
    },
  ],
  passes: [
    // Discover Seoul Pass（2026-12-09）：AI 讀官方條款（Camilla 選甲）。示範資料的「24小時券 ₩50,000」官網沒有，拿掉。
    // Pick 3 主題樂園票「三選一＋另外兩個」引擎表達不了，先不上線（待 Camilla 決定）
    DSP_72H,
    DSP_120H,
    DSP_PICK3_BASIC,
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
// 2026-12-07 起北海道全部是真資料：通票由 AI 讀官方條款產生，景點門票由 Claude 人工查官網成人價、
// Camilla 抽查（PRD 4.2）。所以北海道不帶 MOCK_DATA（見 REAL_DATA_REGIONS）。
// ==========================================

/** 景點門票查官網的時間（2026-12-07，台灣晚上）。每筆都是當天看官網價格頁查的，不是示範資料的假時間 */
const CHECKED = "2026-12-07T14:30:00Z";

/** 官網查到的門票出處 */
function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

export const HOKKAIDO_DATA: CityData = {
  locationInfo: {
    cityName: "北海道",
    countryName: "日本",
    countryCode: "JP",
    currencyCode: "JPY",
    currencySymbol: "¥",
    utcOffsetMinutes: 540,
    routeProvider: "navitime",
  },
  singleRideFare: 210,
  cities: [
    { cityName: "札幌", center: { lat: 43.0618, lng: 141.3545 }, hub: { name: "札幌站", lat: 43.0687, lng: 141.3508, access: JAPAN_HUB_ACCESS["札幌站"] }, singleRideFare: 210 },
    { cityName: "函館", center: { lat: 41.7687, lng: 140.7288 }, hub: { name: "函館站", lat: 41.7737, lng: 140.7264, access: JAPAN_HUB_ACCESS["函館站"] }, singleRideFare: 210 },
    // 洞爺站座標 2026-11-26 依 NAVITIME 車站座標修正（原本差約 2 公里，路線會多走 48 分鐘被濾掉）
    { cityName: "洞爺湖", center: { lat: 42.5654, lng: 140.8187 }, hub: { name: "洞爺站", lat: 42.5506, lng: 140.7636 }, singleRideFare: 340 },
  ],
  hubs: [
    { id: "CTS", name: "新千歲機場", lat: 42.7875, lng: 141.681 },
    { id: "HKD", name: "函館機場", lat: 41.7700, lng: 140.8219 },
    { id: "SAPPORO_STN", name: "札幌站", lat: 43.0687, lng: 141.3508, access: JAPAN_HUB_ACCESS["札幌站"] },
    { id: "HAKODATE_STN", name: "函館站", lat: 41.7737, lng: 140.7264, access: JAPAN_HUB_ACCESS["函館站"] },
    { id: "TOYA_STN", name: "洞爺站", lat: 42.5506, lng: 140.7636 },
  ],
  // NAVITIME 免費版沒有巴士。這兩段是 Camilla 行程裡的觀光巴士，票價照她查的官方來源（2026-11-22 標準答案 B1、B3）。
  // かっぱライナー照門票規則填網路預約價，現場價寫在 fareNote（2026-12-09 F1 抽驗發現畫面沒寫，Camilla 選甲，決定 53）
  manualRoutes: [
    {
      from: { name: "札幌站", lat: 43.0687, lng: 141.3508, radiusKm: 1.5 },
      to: { name: "定山溪溫泉", lat: 42.9669, lng: 141.1625, radiusKm: 2.5 },
      options: [{ minutes: 70, fare: 1460, fareNote: "網路預約價；現場買 ¥1,700", steps: [{ mode: "bus", operatorName: "じょうてつバス", lineName: "かっぱライナー号", minutes: 60, fromStop: { name: "札幌駅前" }, toStop: { name: "定山渓" } }] }],
      provenance: src("じょうてつバス 官方", "https://www.jotetsu.co.jp/bus/global/qlqoi200000002wi-att/qlqoi20000000bd2.pdf"),
    },
    {
      from: { name: "洞爺站", lat: 42.5506, lng: 140.7636, radiusKm: 1.0 },
      to: { name: "洞爺湖溫泉", lat: 42.5654, lng: 140.8187, radiusKm: 1.5 },
      options: [{ minutes: 20, fare: 400, steps: [{ mode: "bus", operatorName: "道南バス", lineName: "洞爺湖温泉線", minutes: 17, fromStop: { name: "洞爺駅" }, toStop: { name: "洞爺湖温泉" } }] }],
      provenance: src("道南バス 官方", "https://www.donanbus.co.jp/map/toyako_toyakoonsen/"),
    },
  ],
  // 2026-12-07 看板 MVP 第 4 張：景點門票換成官網查到的成人價（PRD 4.2「北海道景點門票由 Claude 人工查官網、Camilla 抽查」）。
  // 每筆出處寫官網價格頁與查詢時間（off()）；座標是手動填的大約位置，不是 Google 查的（Google 條款不准存它的座標）。
  // 城市：清單外的地點（小樽、旭川、登別、大沼）寫真正的城市名，不硬塞進札幌、函館：
  // 只限某城市的通票就不會誤算成涵蓋（保守），代價是那天的單程票價退回地區預設值。
  attractions: [
    {
      id: "attr_SPK_001", googlePlaceIds: ["ChIJ6WyfEO7VCl8RITH5sM3AG8M"], name: "藻岩山纜車 (Mt. Moiwa Ropeway)", aliases: ["もいわ山ロープウェイ"], cityName: "札幌", isPopular: true,
      access: JAPAN_ACCESS.attr_SPK_001,
      description: "札幌夜景名所，纜車加迷你纜車上山頂。",
      officialWebsite: "https://mt-moiwa.jp/",
      location: { lat: 43.0336, lng: 141.322 },
      ticketOptions: [{ id: "tkt_MOIWA", name: "纜車＋迷你纜車來回 (成人)", price: 2100, buyUrl: "https://mt-moiwa.jp/guide/", provenance: off("もいわ山ロープウェイ 官方", "https://mt-moiwa.jp/guide/"), flags: [] }],
    },
    {
      id: "attr_SPK_002", googlePlaceIds: ["ChIJjWSHX50pC18RMSAiw3gaBOI"], name: "札幌電視塔 (Sapporo TV Tower)", aliases: ["さっぽろテレビ塔"], cityName: "札幌",
      access: JAPAN_ACCESS.attr_SPK_002,
      description: "大通公園東端的展望台。",
      officialWebsite: "https://www.tv-tower.co.jp/",
      location: { lat: 43.0611, lng: 141.3564 },
      // 原本示範值 ¥1,000，官網一般料金（高校生以上）是 ¥1,200
      ticketOptions: [{ id: "tkt_TVTOWER", name: "展望台 (成人)", price: 1200, buyUrl: "https://www.tv-tower.co.jp/pricetime.html", provenance: off("さっぽろテレビ塔 官方", "https://www.tv-tower.co.jp/pricetime.html"), flags: [] }],
    },
    {
      id: "attr_SPK_004", googlePlaceIds: ["ChIJR3JQJ3YpC18R680ES0qomxs"], name: "札幌市時計台 (Sapporo Clock Tower)", aliases: ["札幌市時計台", "時計台"], cityName: "札幌", isPopular: true,
      access: JAPAN_ACCESS.attr_SPK_004,
      description: "1878 年建的舊札幌農學校演武場，札幌的代表地標。",
      officialWebsite: "https://sapporoshi-tokeidai.jp/",
      location: { lat: 43.0626, lng: 141.3536 },
      ticketOptions: [{ id: "tkt_TOKEIDAI", name: "觀覽 (成人)", price: 350, provenance: off("札幌市時計台 官方", "https://sapporoshi-tokeidai.jp/"), flags: [] }],
    },
    {
      id: "attr_SPK_005", googlePlaceIds: ["ChIJU8vHZBIoC18RkQEK1Lg8HsI"], name: "白色戀人公園 (Shiroi Koibito Park)", aliases: ["白い恋人パーク"], cityName: "札幌", isPopular: true,
      access: JAPAN_ACCESS.attr_SPK_005,
      description: "石屋製菓的白色戀人工廠與觀光設施（2026-07-30 重新開幕）。",
      officialWebsite: "https://www.shiroikoibitopark.jp/",
      location: { lat: 43.0891, lng: 141.2716 },
      ticketOptions: [{ id: "tkt_SHIROIKOIBITO", name: "收費區入館 (成人)", price: 1200, description: "高校生以上。免費區不用門票。", buyUrl: "https://www.shiroikoibitopark.jp/facility/counter.html", provenance: off("白い恋人パーク 官方", "https://www.shiroikoibitopark.jp/facility/counter.html"), flags: [] }],
    },
    // ---- 定山溪溫泉：定鐵溫泉套票可選的 6 家（條款原名放別名，名稱比對才對得到）----
    {
      // 別名：定鐵溫泉套票條款寫「ぬくもりの宿ふる川」（2026-11-30 改讀條款版後，靠別名對到，不再手動對）
      id: "attr_SPK_003", googlePlaceIds: ["ChIJ40psoxjSCl8RD10nqM1X6A0"], name: "定山溪 ふる川 (Jozankei Furukawa)", aliases: ["ぬくもりの宿ふる川"], cityName: "札幌",
      access: JAPAN_ACCESS.attr_SPK_003,
      description: "定山溪溫泉的日歸泡湯。",
      officialWebsite: "https://www.yado-furu.com/",
      location: { lat: 42.9669, lng: 141.1625 },
      ticketOptions: [{ id: "tkt_FURUKAWA", name: "日歸入浴 (成人)", price: 1500, provenance: off("ぬくもりの宿ふる川 官方", "https://www.yado-furu.com/spa/"), flags: [] }],
    },
    {
      id: "attr_SPK_006", googlePlaceIds: ["ChIJRcOfcRjSCl8R4fo1MbuUhdE"], name: "定山溪 萬世閣 Hotel Milione (Jozankei Manseikaku)", aliases: ["定山渓万世閣ホテルミリオーネ"], cityName: "札幌",
      access: JAPAN_ACCESS.attr_SPK_006,
      description: "定山溪溫泉的日歸泡湯（3 樓大浴場）。",
      officialWebsite: "https://www.milione.jp/",
      location: { lat: 42.9665, lng: 141.1655 },
      ticketOptions: [{ id: "tkt_MANSEIKAKU", name: "日歸入浴 (成人)", price: 1500, description: "毛巾另計。早上 7～9 點、週四有 ¥1,300 的優惠時段。", provenance: off("定山渓万世閣ホテルミリオーネ 官方", "https://www.milione.jp/spa/daytrip/"), flags: [] }],
    },
    {
      id: "attr_SPK_007", googlePlaceIds: ["ChIJcdtAnRnSCl8RODJgJgMX52s"], name: "湯之花 定山溪殿 (Yunohana Jozankeiden)", aliases: ["湯の花定山渓殿"], cityName: "札幌",
      description: "定山溪溫泉的日歸溫泉設施。",
      officialWebsite: "https://www.yunohana.org/jyouzankei/",
      location: { lat: 42.9587, lng: 141.1497 },
      ticketOptions: [{ id: "tkt_YUNOHANA", name: "入館 (成人)", price: 1180, description: "中學生以上。", provenance: off("湯の花 定山渓殿 官方", "https://www.yunohana.org/jyouzankei/ryokin/"), flags: [] }],
    },
    {
      id: "attr_SPK_008", googlePlaceIds: ["ChIJ71yZMAvSCl8RY1u0MpwXJXA"], name: "豐平峽溫泉 (Hoheikyo Onsen)", aliases: ["やわらぎの里 豊平峡温泉", "豊平峡温泉"], cityName: "札幌",
      access: JAPAN_ACCESS.attr_SPK_008,
      description: "定山溪更深處的日歸溫泉，有大露天風呂。",
      officialWebsite: "https://hoheikyo.co.jp/",
      location: { lat: 42.949, lng: 141.118 },
      ticketOptions: [{ id: "tkt_HOHEIKYO", name: "入浴 (成人)", price: 1300, provenance: off("豊平峡温泉 官方", "https://hoheikyo.co.jp/"), flags: [] }],
    },
    {
      id: "attr_SPK_009", googlePlaceIds: ["ChIJLU2qoybSCl8RF5dYvy3qdbw"], name: "定山溪豪景飯店 (Jozankei View Hotel)", aliases: ["定山渓ビューホテル"], cityName: "札幌",
      description: "定山溪的大型溫泉飯店，有室內水上樂園。",
      officialWebsite: "https://www.jozankeiview.com/",
      location: { lat: 42.9672, lng: 141.16 },
      // 只放「大浴場」一種：溫泉套票能用的那種，而且只有一種票，條款原名才對得到（有好幾種票就不猜，name-match 規則 2）。
      // 大浴場只在平日開放日歸；加水上樂園平日 ¥2,500、週末 ¥3,000 沒收
      ticketOptions: [{ id: "tkt_VIEWHOTEL", name: "日歸入浴 大浴場 (成人・平日)", price: 1500, description: "週六日、國定假日不開放日歸大浴場（加水上樂園平日 ¥2,500、週末 ¥3,000）。", provenance: off("定山渓ビューホテル 官方", "https://www.jozankeiview.com/dayuse/"), flags: [] }],
    },
    {
      id: "attr_SPK_010", googlePlaceIds: ["ChIJvQo8fyXTCl8RS2RSIVdR85k"], name: "旅籠屋 定山溪商店 (Jozankei Shoten)", aliases: ["旅籠屋 定山渓商店"], cityName: "札幌",
      description: "定山溪的溫泉旅館，13 歲以上才能入館。",
      officialWebsite: "https://jyozankei-shoten.com/",
      location: { lat: 42.968, lng: 141.164 },
      ticketOptions: [{ id: "tkt_HATAGOYA", name: "日歸入浴 (13 歲以上)", price: 1200, description: "含入湯稅。12 歲以下不能入館。", provenance: off("旅籠屋 定山渓商店 官方", "https://jyozankei-shoten.com/onsen/"), flags: [] }],
    },
    // ---- 小樽、旭川（不在城市清單裡，cityName 寫真正的城市）----
    {
      id: "attr_OTR_001", googlePlaceIds: ["ChIJb13VJ03gCl8RCOA9gDK-cUA", "ChIJ0UxVV2ThCl8RIZdpda0H7gQ"], name: "小樽運河遊船 (Otaru Canal Cruise)", aliases: ["小樽運河クルーズ"], cityName: "小樽", isPopular: true,
      access: JAPAN_ACCESS.attr_OTR_001,
      description: "約 40 分鐘的運河遊船，白天與夜間兩種。",
      officialWebsite: "https://otaru.cc/",
      location: { lat: 43.1979, lng: 141.0016 },
      ticketOptions: [
        { id: "tkt_OTARUCRUISE_DAY", name: "白天航班 (成人)", price: 1800, description: "中學生以上，共乘班次。", buyUrl: "https://otaru.cc/price/", provenance: off("小樽運河クルーズ 官方", "https://otaru.cc/price/"), flags: [] },
        { id: "tkt_OTARUCRUISE_NIGHT", name: "夜間航班 (成人)", price: 2000, description: "中學生以上，共乘班次。", buyUrl: "https://otaru.cc/price/", provenance: off("小樽運河クルーズ 官方", "https://otaru.cc/price/"), flags: [] },
      ],
    },
    {
      id: "attr_OTR_002", googlePlaceIds: ["ChIJNZSPr8LgCl8R_ro2ttgpg7U", "ChIJyRFbvMbgCl8Rkb7_i8WykM0"], name: "小樽天狗山纜車 (Mt. Tengu Ropeway)", aliases: ["小樽天狗山ロープウエイ", "小樽天狗山ロープウェイ", "天狗山ロープウェイ"], cityName: "小樽",
      access: JAPAN_ACCESS.attr_OTR_002,
      description: "上天狗山看小樽市區與港灣夜景。",
      officialWebsite: "https://tenguyama.ckk.chuo-bus.co.jp/",
      location: { lat: 43.1785, lng: 140.9795 },
      ticketOptions: [{ id: "tkt_TENGUYAMA", name: "纜車來回 (成人)", price: 2000, provenance: off("小樽天狗山ロープウエイ 官方", "https://tenguyama.ckk.chuo-bus.co.jp/hours-and-fees/"), flags: [] }],
    },
    {
      id: "attr_AKJ_001", googlePlaceIds: ["ChIJyyPgtczgDF8R01OoHb3cJcg"], name: "旭山動物園 (Asahiyama Zoo)", aliases: ["旭川市旭山動物園"], cityName: "旭川", isPopular: true,
      access: JAPAN_ACCESS.attr_AKJ_001,
      description: "以行動展示聞名的動物園，冬天有企鵝散步。",
      officialWebsite: "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/",
      location: { lat: 43.7683, lng: 142.4801 },
      // 官網公告 2027-04-29 夏季開園起漲成 ¥1,400；目前照現行價
      ticketOptions: [{ id: "tkt_ASAHIYAMA", name: "入園 (成人)", price: 1000, description: "2027-04-29 起改為 ¥1,400（官網公告）。", provenance: off("旭山動物園 官方", "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html"), flags: [] }],
    },
    // ---- 函館 ----
    {
      id: "attr_HKD_001", googlePlaceIds: ["ChIJ84yOIgDznl8Rh3C1pTUsFDs"], name: "函館山纜車 (Mt. Hakodate Ropeway)", aliases: ["函館山ロープウェイ"], cityName: "函館", isPopular: true,
      access: JAPAN_ACCESS.attr_HKD_001,
      description: "世界三大夜景之一。",
      officialWebsite: "https://334.co.jp/",
      location: { lat: 41.7598, lng: 140.7104 },
      // 決定 40：去山頂展望台常搭纜車（地點 ID 取自景點召回率的標準答案，Camilla 2026-11-25 確認）
      servesPlaces: [{ placeId: "ChIJ43_MT8vznl8RVq-6L7E6X7k", name: "函館山展望台" }],
      ticketOptions: [{ id: "tkt_HAKODATEYAMA", name: "纜車來回 (成人)", price: 1800, buyUrl: "https://334.co.jp/ropeway/price/", provenance: off("函館山ロープウェイ 官方", "https://334.co.jp/ropeway/price/"), flags: [] }],
    },
    {
      id: "attr_HKD_002", googlePlaceIds: ["ChIJsw48tWv0nl8RnqjxKCD49XU"], name: "五稜郭塔 (Goryokaku Tower)", aliases: ["五稜郭タワー"], cityName: "函館",
      access: JAPAN_ACCESS.attr_HKD_002,
      description: "俯瞰星形要塞五稜郭。",
      officialWebsite: "https://www.goryokaku-tower.co.jp/",
      location: { lat: 41.7943, lng: 140.7569 },
      // 官網公告 2027-04-01 起改價，金額還沒公布
      ticketOptions: [{ id: "tkt_GORYOKAKU", name: "展望台 (成人)", price: 1200, description: "官網公告 2027-04-01 起改價，金額未公布。", buyUrl: "https://www.goryokaku-tower.co.jp/price/", provenance: off("五稜郭タワー 官方", "https://www.goryokaku-tower.co.jp/price/"), flags: [] }],
    },
    {
      id: "attr_HKD_003", googlePlaceIds: ["ChIJ6aQkRqLznl8R1DmP_3dWsX0"], name: "青函連絡船紀念館 摩周丸 (Mashu Maru)", aliases: ["函館市青函連絡船記念館 摩周丸", "函館市青函連絡船記念館摩周丸", "摩周丸"], cityName: "函館",
      description: "停在函館站旁的青函連絡船，可以參觀船橋與無線通信室。",
      officialWebsite: "https://mashumaru.com/",
      location: { lat: 41.7745, lng: 140.7247 },
      // 摩周丸官網的營業案內頁抓不到內容，價格出自函館市官方的設施介紹（同樣是官方）
      ticketOptions: [{ id: "tkt_MASHUMARU", name: "入館 (成人)", price: 500, provenance: off("函館市 官方（摩周丸設施介紹）", "https://www.city.hakodate.hokkaido.jp/docs/2022042500230/file_contents/2022042500230_hk_docs_2022042500230_files_E_19.pdf"), flags: [] }],
    },
    {
      id: "attr_HKD_004", googlePlaceIds: ["ChIJh2FK8m70nl8Rul5Snbaf8AE"], name: "北海道立函館美術館 (Hakodate Museum of Art)", aliases: ["函館美術館"], cityName: "函館",
      access: JAPAN_ACCESS.attr_HKD_004,
      description: "五稜郭公園旁的道立美術館。",
      officialWebsite: "https://artmuseum.pref.hokkaido.lg.jp/hbj",
      location: { lat: 41.793, lng: 140.754 },
      // 只收館藏展：特別展每檔價格不同，沒有固定單買價
      ticketOptions: [{ id: "tkt_HAKODATE_MUSEUM", name: "館藏展 (成人)", price: 260, description: "特別展另外收費，每檔不同。", provenance: off("北海道立函館美術館 官方", "https://artmuseum.pref.hokkaido.lg.jp/hbj/guide/about"), flags: [] }],
    },
    {
      id: "attr_HKD_005", googlePlaceIds: ["ChIJRw_H56vznl8RMNpSnxrOimg"], name: "舊函館區公會堂 (Old Public Hall of Hakodate Ward)", aliases: ["旧函館区公会堂"], cityName: "函館", isPopular: true,
      access: JAPAN_ACCESS.attr_HKD_005,
      description: "元町的西式木造建築，國家重要文化財。",
      officialWebsite: "https://hakodate-kokaido.jp/",
      location: { lat: 41.7656, lng: 140.7128 },
      ticketOptions: [{ id: "tkt_KOKAIDO", name: "觀覽 (成人)", price: 300, provenance: off("旧函館区公会堂 官方", "https://hakodate-kokaido.jp/"), flags: [] }],
    },
    {
      id: "attr_HKD_006", googlePlaceIds: ["ChIJgxZMBJb0nl8RT88YARt3RXI"], name: "函館市熱帶植物園 (Hakodate Tropical Botanical Garden)", aliases: ["函館市熱帯植物園"], cityName: "函館",
      access: JAPAN_ACCESS.attr_HKD_006,
      description: "湯之川溫泉旁，冬天可以看猴子泡溫泉。",
      officialWebsite: "https://hako-eco.com/",
      location: { lat: 41.7795, lng: 140.7957 },
      ticketOptions: [{ id: "tkt_TROPICAL", name: "入園 (成人)", price: 300, provenance: off("函館市熱帯植物園 官方", "https://hako-eco.com/about"), flags: [] }],
    },
    {
      id: "attr_ONM_001", googlePlaceIds: ["ChIJwSojdlxUnl8RO_DgFshzSzk"], name: "大沼公園 島巡遊覽船 (Onuma Cruise)", aliases: ["大沼遊船", "島めぐり遊覧船"], cityName: "大沼",
      description: "繞大沼、小沼小島約 30 分鐘，可看駒岳。",
      officialWebsite: "https://www.onuma-parks.com/",
      location: { lat: 41.9781, lng: 140.6703 },
      // 冬天停航（2026 年航季 11-30 結束，2027-04-10 再開），官網寫 2027-04 改票價
      ticketOptions: [{ id: "tkt_ONUMACRUISE", name: "島巡遊覽船 (成人)", price: 1600, description: "約 4～11 月航行；官網寫 2027 年 4 月改票價。", provenance: off("大沼遊船 官方", "https://www.onuma-parks.com/cruise"), flags: [] }],
    },
    // ---- 洞爺湖、登別 ----
    {
      id: "attr_TOY_001", googlePlaceIds: ["ChIJBWHLUL3in18RLwQRTMlOq1U"], name: "洞爺湖汽船 中島遊覽船 (Lake Toya Cruise)", aliases: ["洞爺湖汽船"], cityName: "洞爺湖", isPopular: true,
      description: "繞湖並登上中島的遊覽船。",
      officialWebsite: "https://www.toyakokisen.com/",
      location: { lat: 42.5664, lng: 140.8195 },
      // 原本示範值 ¥1,500。日文價格頁抓不到，用官網英文版
      ticketOptions: [{ id: "tkt_TOYACRUISE", name: "遊覽船 (成人)", price: 1600, provenance: off("洞爺湖汽船 官方（英文版）", "https://www.toyakokisen.com/en/"), flags: [] }],
    },
    {
      id: "attr_TOY_002", googlePlaceIds: ["ChIJ2RnxURPin18R0KiGTOyTWE4"], name: "有珠山纜車 (Usuzan Ropeway)", aliases: ["有珠山ロープウェイ"], cityName: "洞爺湖",
      description: "昭和新山旁上有珠山，看洞爺湖與火山口。",
      officialWebsite: "https://usuzan.hokkaido.jp/ja/",
      location: { lat: 42.5426, lng: 140.8432 },
      ticketOptions: [{ id: "tkt_USUZAN", name: "纜車來回 (成人)", price: 2000, description: "中學生以上。", provenance: off("有珠山ロープウェイ 官方", "https://usuzan.hokkaido.jp/ja/"), flags: [] }],
    },
    {
      id: "attr_NBT_001", googlePlaceIds: ["ChIJh_5tt8ZmdV8R_Mr6gCtU0pM", "ChIJ4zwJt8ZmdV8RF8vBzMbQObo"], name: "登別熊牧場 (Noboribetsu Bear Park)", aliases: ["のぼりべつクマ牧場"], cityName: "登別",
      description: "登別溫泉搭纜車上山的熊牧場。",
      officialWebsite: "https://bearpark.jp/",
      location: { lat: 42.4963, lng: 141.146 },
      ticketOptions: [{ id: "tkt_BEARPARK", name: "入園含纜車來回 (成人)", price: 3200, provenance: off("のぼりべつクマ牧場 官方", "https://bearpark.jp/information/"), flags: [] }],
    },
  ],
  passes: [
    // 2026-11-26：大範圍通票改由 AI 讀官方條款產生（程式檢查＋AI 核對，PRD 4.2），取代原本手寫的 Hokkaido Rail Pass
    HOKKAIDO_RAIL_PASS_5,
    JR_EAST_SOUTH_HOKKAIDO,
    JR_TOHOKU_SOUTH_HOKKAIDO,
    JAPAN_RAIL_PASS_7,
    HAKODATE_TABI_PASSPORT,
    // 2026-11-30：ドニチカキップ、定鐵溫泉套票也改由 AI 讀官方條款產生，北海道已經沒有手寫的通票
    DONICHIKA,
    // 第一張由 AI 讀官方條款產生的票（2026-11-25），取代原本手寫、沒有出處的「市電1日乗車券 ¥800」
    HAKODATE_1DAY,
    JOZANKEI_ONSEN_PACK,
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
  austria: AUSTRIA_DATA,
  奧地利: AUSTRIA_DATA,
  busan: BUSAN_DATA,
  釜山: BUSAN_DATA,
  hongkong: HONGKONG_DATA,
  香港: HONGKONG_DATA,
  // 福岡 2026-12-09 加入：通票讀條款暫停中，先帶示範資料警告（不在 REAL_DATA_REGIONS）
  fukuoka: FUKUOKA_DATA,
  福岡: FUKUOKA_DATA,
  // 義大利 2026-12-09 加入；通票 12-10 接好後進 REAL_DATA_REGIONS
  italy: ITALY_DATA,
  義大利: ITALY_DATA,
  macau: MACAU_DATA,
  澳門: MACAU_DATA,
  // 倫敦、紐約 2026-12-11 加入（通票讀官方條款、門票官網價、交通照感應卡封頂）
  london: LONDON_DATA,
  倫敦: LONDON_DATA,
  newyork: NEWYORK_DATA,
  紐約: NEWYORK_DATA,
  // 德國（慕尼黑＋新天鵝堡、柏林）2026-12-11 加入
  germany: GERMANY_DATA,
  德國: GERMANY_DATA,
  // 巴黎 2026-12-11 接上（通票對話讀＋手寫交通票、景點官網價）
  paris: PARIS_DATA,
  巴黎: PARIS_DATA,
};

/** 有幾個不重複的來源。畫面上顯示的就是這個數字，所以必須數出來。 */
function countSources(data: CityData): number {
  const urls = [
    ...data.attractions.flatMap(a => a.ticketOptions.map(t => t.provenance.source_url)),
    ...data.passes.map(p => p.provenance.source_url),
  ];
  return new Set(urls).size;
}

/**
 * 已經全部換成真資料的地區（2026-12-07）：通票與景點門票都有官方出處，不再帶 MOCK_DATA。
 * 北海道換完門票就拿掉警告（Camilla 決定，PRD 4.2）；東京、大阪、首爾照舊是示範資料
 */
// 奧地利 2026-12-08 加入：門票官網價、通票讀官方條款、三段長途火車換成 ÖBB、WESTbahn 官方全價（Camilla 選甲：全部官方才拿掉）
// 釜山 2026-12-09 加入：4 張通票讀官方條款、門票是 Visit Busan Pass 官網價、交通用 Google（照奧地利「全部官方才拿掉」的做法）
// 香港 2026-12-09 加入：Go City 13 張＋港鐵遊客一日通讀官方條款、6 個景點官網門票價、交通用 Google（同釜山做法）
// 澳門 2026-12-09 加入：Klook Pass 澳門 3 張讀 Klook 條款（港幣標價，比價前換澳門幣，決定 61）、6 個景點官網門票價、交通用 Google（同香港做法）
// 德國 2026-12-11 加入：27 張通票（24 張對話讀官方條款＋MVV、BVG 手寫）、21 個景點官網門票、交通用 Google（同香港做法；城市間火車沒手寫，見 germany.ts）
// 倫敦、紐約 2026-12-11 加入：通票對話中讀官方條款（程式檢查通過）、門票官網價、封頂數字照 TfL／MTA 官網、倫敦分區用 TfL 開放資料
const REAL_DATA_REGIONS = new Set<CityData>([HOKKAIDO_DATA, AUSTRIA_DATA, BUSAN_DATA, HONGKONG_DATA, MACAU_DATA, ITALY_DATA, LONDON_DATA, NEWYORK_DATA, GERMANY_DATA, PARIS_DATA]);

/** 把城市資料包成查詢結果（加 meta、做名稱比對）。驗收題的凍結示範資料也用這個 */
export function toSearchResults(data: CityData): SearchResults {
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
      // 示範地區的資料是編造的，這個旗標要一路傳到畫面上；真資料的地區不帶
      flags: REAL_DATA_REGIONS.has(data) ? [] : ["MOCK_DATA"],
    },
  };
}

export function getMockData(city: string): SearchResults {
  const normalizedCity = city.toLowerCase().trim();
  return toSearchResults(MOCK_DB[normalizedCity] || TOKYO_DATA);
}
