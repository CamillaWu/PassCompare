/**
 * 東京、大阪的舊示範資料（凍結於 2026-12-09，從 lib/mock/data.ts 原樣複製）
 *
 * 為什麼要凍結：驗收題裡很多「引擎規則題」（分組額度、任選幾天、金額上限、限時段免費……）
 * 拿東京、大阪的示範票價當題目，標準答案是 Camilla 定的金額。2026-12-09 東京、大阪門票換成官網價後，
 * 如果題目還讀即時資料，每次官網改價標準答案就跟著變，規則題會被資料更新誤傷。
 * 所以規則題讀這份凍結的副本，真資料的正確性另外用「出處是官網、查詢日期」這類題目驗。
 * 這份檔案只給驗收腳本用，網站不會讀到。
 */
import type { Provenance, TransportCoverage } from "../../lib/types/schema";
import { toSearchResults, type CityData } from "../../lib/mock/data";

const FETCHED = "2026-09-10T22:00:00Z";

function src(name: string, url: string, fetched_at = FETCHED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

/** 東京地鐵通票的交通涵蓋，三種時數共用 */
const TOKYO_SUBWAY: TransportCoverage = {
  rules: [{ operators: [{ nameInTerms: "東京Metro" }, { nameInTerms: "都營地下鐵" }], modes: ["subway"], scope: { kind: "all_lines" } }],
  exclusions: [],
};

// ==========================================
// 東京
// ==========================================

const TOKYO_DATA: CityData = {
  // 日本的大眾運輸路線 Google 查不到，跟北海道一樣用 NAVITIME（2026-12-02 補座標時一起補）
  locationInfo: { cityName: "東京", countryName: "日本", countryCode: "JP", currencyCode: "JPY", currencySymbol: "¥", utcOffsetMinutes: 540, routeProvider: "navitime" },
  singleRideFare: 210,
  attractions: [
    {
      id: "attr_TYO_001", googlePlaceIds: ["ChIJ35ov0dCOGGARKvdDH7NPHX0", "ChIJiXsyjf-PGGAR3G9iaPQ3tj8", "ChIJAeuPnfuPGGARO2sUV54UZh0"],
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
      id: "attr_TYO_002", googlePlaceIds: ["ChIJCewJkL2LGGAR3Qmk0vCTGkg"],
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
          price: 1200,
          buyUrl: "https://www.tokyotower.co.jp/en/price/",
          provenance: src("東京鐵塔 官方", "https://www.tokyotower.co.jp/en/price/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_TYO_003", googlePlaceIds: ["ChIJSeco5wiJGGARItbTS8lQ5G0"],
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

const OSAKA_DATA: CityData = {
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
          price: 8600,
          buyUrl: "https://www.usj.co.jp/web/en/us/tickets",
          provenance: src("日本環球影城 官方", "https://www.usj.co.jp/web/en/us/tickets"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_OSA_002", googlePlaceIds: ["ChIJJ_AZutLgAGARwYqBzSs8DkM"],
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
          price: 600,
          buyUrl: "https://www.osakacastle.net/english/",
          provenance: src("大阪城天守閣 官方", "https://www.osakacastle.net/english/"),
          flags: [],
        },
      ],
    },
    {
      id: "attr_OSA_003", googlePlaceIds: ["ChIJbyd0kIjmAGAR_crecCbjwlc"],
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

/** 規則題用的凍結資料。鍵跟 getMockData 一樣（英文、中文都可以） */
export const DEMO_FIXTURES: Record<string, ReturnType<typeof toSearchResults>> = {
  tokyo: toSearchResults(TOKYO_DATA),
  東京: toSearchResults(TOKYO_DATA),
  osaka: toSearchResults(OSAKA_DATA),
  大阪: toSearchResults(OSAKA_DATA),
};
