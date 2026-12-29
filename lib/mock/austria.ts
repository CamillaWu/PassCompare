import { INTERRAIL_AT, INTERRAIL_GLOBAL } from "./interrail";
import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { WIEN_24H } from "./extracted/wien-24h";
import { WIEN_7D } from "./extracted/wien-7d";
import { withViennaDiscountHints } from "./city-card-discounts";
import { VIENNA_CITY_CARD_24H } from "./extracted/vienna-city-card-24h";
import { SALZBURG_CARD_24 } from "./extracted/salzburg-card-24";
import { SALZBURG_CARD_48 } from "./extracted/salzburg-card-48";
import { SALZBURG_CARD_72 } from "./extracted/salzburg-card-72";

// ==========================================
// 奧地利（維也納、哈修塔特、薩爾斯堡＋德國貝希特斯加登一日遊）
//
// 2026-12-08 Camilla 定（PRD 4.2）：下一個給使用者的新地區做奧地利，路線用 Google（跟首爾同一套）。
// 驗收題用她 2025-05 真的去過的行程（私人資料夾），所以挑景點時先挑她去過的，再補熱門的。
//
// 景點門票由 Claude 人工查官網成人價（跟北海道同一套做法），每筆出處寫官網價格頁與查詢時間。
// 通票照 Camilla 選的甲，由 AI 讀官方條款產生（2026-12-08，lib/mock/extracted/）。
// 6 張都上線了（24 小時券重讀一次；Wiener Linien、Obus 規則兩次讀法不同，Camilla 在當地搭過，12-08 回答「不用另外付錢」）。
// 不帶 MOCK_DATA（2026-12-08）：三段長途火車換成 ÖBB、WESTbahn 官方全價後，照 Camilla 的決定拿掉示範資料警告（見 data.ts REAL_DATA_REGIONS）。
//
// 已知的限制（都寫進價格對照表給 Camilla 看）：
//  - 時區只能填一個固定值：填夏令時間 +2（旅遊旺季 4～10 月），冬天實際是 +1，查班表會差一小時
//  - 很多景點分線上價與現場價：一律填官網線上／一般成人價，現場價寫在說明
//  - Salzburg Card 淡旺季價：AI 讀旺季價，淡季價照官網價格頁寫在 pipeline 設定（priceByDate），publish 時寫進去
// ==========================================

/** 景點門票查官網的時間（2026-12-08，台灣凌晨）。每筆都是當天看官網價格頁查的 */
const CHECKED = "2026-12-07T16:40:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

export const AUSTRIA_DATA: CityData = {
  locationInfo: {
    cityName: "奧地利",
    countryName: "奧地利",
    countryCode: "AT",
    currencyCode: "EUR",
    currencySymbol: "€",
    // 夏令時間（UTC+2）。契約只能填一個固定值，旺季的班表比較重要；冬天（UTC+1）查班表會差一小時，
    // 要等契約支援夏令時間才準（猜的，價格對照表標出來）
    utcOffsetMinutes: 120,
    // 奧地利的大眾運輸 Google 查得到（跟首爾一樣），不用 NAVITIME
    routeProvider: "google",
  },
  // 維也納單程（WienMobil 數位票 €3.00，2026-01-01 起；紙本 €3.20）。用數位價：通票也是數位版比較便宜，
  // 而且單程填低一點，通票省下的錢就少算一點（保守，CLAUDE.md 規則 3）
  singleRideFare: 3,
  cities: [
    { cityName: "維也納", center: { lat: 48.2082, lng: 16.3738 }, hub: { name: "維也納中央車站", lat: 48.1852, lng: 16.3762 }, singleRideFare: 3 },
    // 哈修塔特鎮上沒有市內交通，單程填湖對岸火車站的渡輪單程（€4，現金）；只是預設值，實際路段照 Google 與手寫渡輪
    { cityName: "哈修塔特", center: { lat: 47.5622, lng: 13.6493 }, hub: { name: "哈修塔特火車站", lat: 47.5617, lng: 13.6614 }, singleRideFare: 4 },
    // 薩爾斯堡核心區單程（2026-01-01 起）：5 張一組每張 €2.50，跟司機買 €3.00。填 €2.50（線上／預購價，Camilla 2026-12-08 同意）。
    // 出了核心區照區數算（1 區 €2.60、2 區 €3.60…），去溫特山、動物園可能跨區，單程只是查不到票價時的估算值
    { cityName: "薩爾斯堡", center: { lat: 47.8, lng: 13.044 }, hub: { name: "薩爾斯堡中央車站", lat: 47.8128, lng: 13.0456 }, singleRideFare: 2.5 },
    // 德國。RVO 在貝希特斯加登鎮上一趟 €1、國王湖（Schönau）到鎮上 €2（Camilla 給的官網）。填較低的 €1：單程填低，通票省的錢不會算得太樂觀
    { cityName: "貝希特斯加登", center: { lat: 47.63, lng: 13.002 }, hub: { name: "貝希特斯加登中央車站", lat: 47.6271, lng: 13.0018 }, singleRideFare: 1 },
  ],
  hubs: [
    { id: "VIE", name: "維也納機場", lat: 48.1103, lng: 16.5697 },
    { id: "SZG", name: "薩爾斯堡機場", lat: 47.7933, lng: 13.0043 },
    { id: "WIEN_HBF", name: "維也納中央車站", lat: 48.1852, lng: 16.3762 },
    { id: "WIEN_WESTBF", name: "維也納西站", lat: 48.1966, lng: 16.3378 },
    { id: "SALZBURG_HBF", name: "薩爾斯堡中央車站", lat: 47.8128, lng: 13.0456 },
    { id: "HALLSTATT_BF", name: "哈修塔特火車站", lat: 47.5617, lng: 13.6614 },
  ],
  manualRoutes: [
    // ---- 城市之間的長途火車（Camilla 2026-12-08 選甲：手寫固定路線，用 ÖBB 標準全價）----
    // 為什麼手寫：Google 在奧地利多半沒有票價，引擎會用市內單程（€3）估一段 €30～65 的火車，少算太多。
    // 票價一律填全價（Standard／flex），早鳥 Sparschiene 可能便宜一半以上，寫在步驟裡。
    // 長途的排在渡輪前面：splitByManualRoutes 第一個對到的就用，渡輪排前面會把「維也納→哈修塔特」切成「Google 到火車站＋渡輪」，火車又變回 €3。
    // 兩端都要在範圍內才用（bothEndsOnly，v3.12 補）：不然從薩爾斯堡去國王湖，會被拆成「先坐回維也納」。
    // 所以起點也給整個城市的範圍（維也納 6 公里、薩爾斯堡 4 公里），飯店到車站的市內交通算在分鐘數裡，不另外算錢（少算，保守）
    {
      from: { name: "維也納中央車站", lat: 48.1852, lng: 16.3762, radiusKm: 6 },
      to: { name: "薩爾斯堡市區", lat: 47.8, lng: 13.044, radiusKm: 4 },
      options: [
        { minutes: 160, fare: 66.6, steps: [{ mode: "rail", operatorName: "ÖBB", lineName: "Railjet（全價 Standard 二等；早鳥 Sparschiene 約 €24.90，訂位另加 €3）", minutes: 142, fromStop: { name: "Wien Hbf" }, toStop: { name: "Salzburg Hbf" } }] },
        { minutes: 165, fare: 68.9, steps: [{ mode: "rail", operatorName: "WESTbahn", lineName: "WESTbahn（全價 WestFlexpreis，含訂位；WestSuperpreis 約 €38.99 起，限定班次）", minutes: 150, fromStop: { name: "Wien Westbahnhof" }, toStop: { name: "Salzburg Hbf" } }] },
      ],
      // ÖBB €66.60：官方票價表 Relationspreise（2026-12-13 起適用）二等 Standardticket 全價（Online/Mobile、出發前 180～15 天），訂位另加 €3。
      // 為什麼改用票價表、不用購票網站查到的 €63.70：12-08 她查的是 2027 年乘車，但當時網站給的還是 2026 年價；
      // 2026-12-13 新時刻表起 ÖBB 調價，使用者都在之後才出發，所以照新票價表（Camilla 2026-12-12 決定，F2 價格過期）。
      // WESTbahn WestFlexpreis €68.90 仍是 Camilla 2026-12-08 在官網查 2027-05-14 乘車的全價（Salzburg Hbf → Wien Westbahnhof，含訂位）
      bothEndsOnly: true,
      provenance: { source_name: "ÖBB 官方票價表 Relationspreise（2026-12-13 起，二等 Standardticket 全價）；WESTbahn 官方購票網站（Camilla 2026-12-08 查 2027-05-14 乘車）", source_url: "https://www.oebb.at/static/tarife/de/relationspreise/index.html", fetched_at: "2026-12-12T00:00:00.000Z", is_official: true },
    },
    {
      from: { name: "維也納中央車站", lat: 48.1852, lng: 16.3762, radiusKm: 6 },
      to: { name: "哈修塔特", lat: 47.5622, lng: 13.6493, radiusKm: 1.5 },
      // ÖBB 官方票價表 Relationspreise（2026-12-13 起）二等 Standardticket 全價 €63.70（舊值 €61.20 是 12-08 購票網站的 2026 年價，已過期）＋渡輪單程 €4（官方觀光局頁面，不變）
      options: [{ minutes: 270, fare: 67.7, steps: [
        { mode: "rail", operatorName: "ÖBB", lineName: "Railjet＋區域列車（Attnang-Puchheim 轉車；全價 Standard 二等 €63.70，早鳥約 €24.90）", minutes: 230, fromStop: { name: "Wien Hbf" }, toStop: { name: "Hallstatt Bahnhof" } },
        { mode: "ferry", operatorName: "Hallstättersee Schifffahrt", lineName: "Hallstatt Bahnhof – Markt", minutes: 10, fromStop: { name: "Hallstatt Bahnhof" }, toStop: { name: "Hallstatt Markt" } },
      ] }],
      bothEndsOnly: true,
      provenance: { source_name: "ÖBB 官方票價表 Relationspreise（2026-12-13 起，二等 Standardticket 全價）", source_url: "https://www.oebb.at/static/tarife/de/relationspreise/index.html", fetched_at: "2026-12-12T00:00:00.000Z", is_official: true },
    },
    {
      from: { name: "薩爾斯堡中央車站", lat: 47.8128, lng: 13.0456, radiusKm: 4 },
      to: { name: "哈修塔特", lat: 47.5622, lng: 13.6493, radiusKm: 1.5 },
      // ÖBB 官方票價表 Relationspreise（2026-12-13 起）二等 Standardticket 全價 €30.50（舊值 €30.40 已過期）＋渡輪 €4。她 2025 年哈修塔特到薩爾斯堡約 2.5 小時
      options: [{ minutes: 170, fare: 34.5, steps: [
        { mode: "rail", operatorName: "ÖBB", lineName: "區域列車（Attnang-Puchheim 轉車；全價 Standard 二等 €30.50，早鳥約 €9.90）", minutes: 140, fromStop: { name: "Salzburg Hbf" }, toStop: { name: "Hallstatt Bahnhof" } },
        { mode: "ferry", operatorName: "Hallstättersee Schifffahrt", lineName: "Hallstatt Bahnhof – Markt", minutes: 10, fromStop: { name: "Hallstatt Bahnhof" }, toStop: { name: "Hallstatt Markt" } },
      ] }],
      bothEndsOnly: true,
      provenance: { source_name: "ÖBB 官方票價表 Relationspreise（2026-12-13 起，二等 Standardticket 全價）", source_url: "https://www.oebb.at/static/tarife/de/relationspreise/index.html", fetched_at: "2026-12-12T00:00:00.000Z", is_official: true },
    },
    // 哈修塔特火車站在湖的另一邊，要搭渡輪到鎮上（Camilla 2025 年實際搭過：兩人 €16＝每人來回 €8）。
    // Google 不一定排得出渡輪，而且沒有票價，所以手寫（跟北海道巴士同一套做法）
    {
      from: { name: "哈修塔特火車站", lat: 47.5617, lng: 13.6614, radiusKm: 0.6 },
      to: { name: "哈修塔特鎮上", lat: 47.5622, lng: 13.6493, radiusKm: 0.8 },
      options: [{ minutes: 15, fare: 4, steps: [{ mode: "ferry", operatorName: "Hallstättersee Schifffahrt", lineName: "Hallstatt Bahnhof – Markt", minutes: 10, fromStop: { name: "Hallstatt Bahnhof" }, toStop: { name: "Hallstatt Markt" } }] }],
      provenance: off("Hallstättersee Schifffahrt（上奧地利官方觀光局頁面）", "https://dachstein.salzkammergut.at/oesterreich-poi/detail/400387/hallstaettersee-schifffahrt-gmbh.html?type=2026"),
    },
  ],
  // 別名：條款常寫德文或英文原名（Salzburg Card 的英文手冊寫「CABLE CAR UNTERSBERG」「ZOO SALZBURG HELLBRUNN」），
  // 名稱比對要正規化後完全相同才算，所以把官網、條款看得到的寫法都放進來（name-match 規則 3）
  attractions: [
    // ---- 維也納 ----
    {
      id: "attr_VIE_001", googlePlaceIds: ["ChIJv3zAHAmobUcRyYvq5F26aU4"], name: "美泉宮 (Schönbrunn Palace)", aliases: ["Schloss Schönbrunn", "Schönbrunn", "美泉宮"], cityName: "維也納", isPopular: true,
      description: "哈布斯堡王朝的夏宮，世界遺產。",
      officialWebsite: "https://www.schoenbrunn.at/",
      location: { lat: 48.1845, lng: 16.3122 },
      ticketOptions: [
        // 官網價格會隨季節調整（subject to seasonal price changes），寫在說明
        { id: "tkt_SCHOENBRUNN_PALACE", name: "Palace Ticket 宮殿 (成人)", price: 42, description: "語音導覽，約 75 分鐘（原 Grand Tour）。官網註明價格依季節調整。", buyUrl: "https://schoenbrunn.at/en/tickets-and-prices", provenance: off("Schloss Schönbrunn 官方", "https://schoenbrunn.at/en/tickets-and-prices"), flags: [] },
        { id: "tkt_SCHOENBRUNN_STATE", name: "State Apartments 國事廳 (成人)", price: 30, description: "語音導覽，約 40 分鐘（原 Imperial Tour）。", buyUrl: "https://schoenbrunn.at/en/tickets-and-prices", provenance: off("Schloss Schönbrunn 官方", "https://schoenbrunn.at/en/tickets-and-prices"), flags: [] },
      ],
    },
    {
      id: "attr_VIE_002", googlePlaceIds: ["ChIJpYXZnZkHbUcRnACajEL3kTs", "ChIJ3wYgv5kHbUcRX0LEFIAWhYY"], name: "霍夫堡 茜茜博物館 (Sisi Museum Hofburg)", aliases: ["Sisi Museum", "Kaiserappartements", "Imperial Apartments", "茜茜公主博物館"], cityName: "維也納", isPopular: true,
      description: "霍夫堡皇宮的茜茜博物館、皇帝居所與銀器館，一張票。",
      officialWebsite: "https://www.sisimuseum-hofburg.at/",
      location: { lat: 48.2079, lng: 16.3655 },
      ticketOptions: [{ id: "tkt_SISI", name: "日票 (成人)", price: 27, description: "茜茜博物館、皇帝居所、銀器館。官網註明價格依季節調整。", buyUrl: "https://www.sisimuseum-hofburg.at/en/tickets/tickets-prices", provenance: off("Sisi Museum Hofburg 官方", "https://www.sisimuseum-hofburg.at/en/tickets/tickets-prices"), flags: [] }],
    },
    {
      id: "attr_VIE_003", googlePlaceIds: ["ChIJpZ4LAn0HbUcRB3aToFL8ZUo", "ChIJpZ4LAn0HbUcRMNCmNwlXeN8"], name: "上美景宮 (Upper Belvedere)", aliases: ["Oberes Belvedere", "Belvedere", "美景宮"], cityName: "維也納", isPopular: true,
      description: "收藏克林姆《吻》的巴洛克宮殿。",
      officialWebsite: "https://www.belvedere.at/",
      location: { lat: 48.1915, lng: 16.3809 },
      // 官網寫「下面列的是你參觀那天的價格」：可能依日期浮動，填 2026-12-07 看到的
      ticketOptions: [{ id: "tkt_BELVEDERE_UPPER", name: "上美景宮 (成人)", price: 23, description: "官網價格依參觀日期可能不同；上下美景宮聯票 €32。", buyUrl: "https://www.belvedere.at/en/tickets", provenance: off("Belvedere 官方", "https://www.belvedere.at/en/tickets"), flags: [] }],
    },
    {
      id: "attr_VIE_004", googlePlaceIds: ["ChIJ8XfPY5oHbUcRQbimbLVSYG8"], name: "藝術史博物館 (Kunsthistorisches Museum)", aliases: ["Kunsthistorisches Museum Wien", "KHM", "Kunsthistorisches Museum Vienna"], cityName: "維也納", isPopular: true,
      description: "哈布斯堡家族收藏，布勒哲爾、維梅爾。",
      officialWebsite: "https://www.khm.at/",
      location: { lat: 48.2038, lng: 16.3617 },
      ticketOptions: [{ id: "tkt_KHM", name: "入館 (成人)", price: 22, description: "線上價；現場買 €24。19 歲以下免費。", buyUrl: "https://shop.khm.at/en/tickets", provenance: off("Kunsthistorisches Museum 官方", "https://khm.at/en/visit/besucherinformation/hours-admission/"), flags: [] }],
    },
    {
      id: "attr_VIE_005", googlePlaceIds: ["ChIJwVp-8psHbUcRuN43n5iK72Y"], name: "阿爾貝蒂娜博物館 (Albertina)", aliases: ["ALBERTINA", "Albertina Museum"], cityName: "維也納",
      description: "宮殿裡的版畫與現代藝術館。",
      officialWebsite: "https://www.albertina.at/",
      location: { lat: 48.2046, lng: 16.3683 },
      ticketOptions: [{ id: "tkt_ALBERTINA", name: "入館 (成人)", price: 19.9, buyUrl: "https://shop.albertina.at/en/tickets/admission/", provenance: off("ALBERTINA 官方", "https://shop.albertina.at/en/tickets/admission/"), flags: [] }],
    },
    {
      id: "attr_VIE_006", googlePlaceIds: ["ChIJz-w_Ip8HbUcRWTHc-vNXlxc"], name: "聖史蒂芬大教堂 (St. Stephen's Cathedral)", aliases: ["Stephansdom", "St. Stephen's Cathedral", "史蒂芬大教堂"], cityName: "維也納", isPopular: true,
      description: "維也納地標。進教堂免費；登塔、地下墓穴要買票。",
      officialWebsite: "https://www.stephansdom-wien.at/",
      location: { lat: 48.2085, lng: 16.3731 },
      // 單項（南塔、北塔、地下墓穴）只在現場賣、官網沒寫價格，只收全包票
      ticketOptions: [{ id: "tkt_STEPHANSDOM_ALL", name: "All-Inclusive 全包票 (成人)", price: 29, description: "教堂語音導覽、南北兩塔、地下墓穴導覽、兩個博物館，一年內有效。單項票只在現場賣。", buyUrl: "https://tickets.stephansdom-wien.at/tickets/de/", provenance: off("Stephansdom 官方售票", "https://tickets.stephansdom-wien.at/tickets/de/"), flags: [] }],
    },
    {
      id: "attr_VIE_007", googlePlaceIds: ["ChIJJYWNjA8HbUcRBlfleWeh1qw"], name: "普拉特摩天輪 (Wiener Riesenrad)", aliases: ["Wiener Riesenrad", "Riesenrad", "Giant Ferris Wheel", "Vienna Giant Ferris Wheel"], cityName: "維也納",
      description: "1897 年的普拉特公園摩天輪。",
      officialWebsite: "https://wienerriesenrad.com/",
      location: { lat: 48.2166, lng: 16.3958 },
      // 摩天輪官網的價格頁抓不到內容，價格出自維也納官方觀光局（同樣是官方）
      ticketOptions: [{ id: "tkt_RIESENRAD", name: "搭乘 (成人)", price: 14.5, buyUrl: "https://wienerriesenrad.com/en/tickets/", provenance: off("維也納觀光局 官方（wien.info）", "https://wien.info/int/en/giant-ferris-wheel-129398"), flags: [] }],
    },
    {
      id: "attr_VIE_008", googlePlaceIds: ["ChIJ1b8dhpwHbUcRVn03JY0mWf0"], name: "維也納國家歌劇院導覽 (Vienna State Opera Tour)", aliases: ["Wiener Staatsoper", "Vienna State Opera"], cityName: "維也納",
      description: "歌劇院建築導覽。看演出的票每場不同，請用自訂項目填實際金額。",
      officialWebsite: "https://www.wiener-staatsoper.at/",
      location: { lat: 48.2031, lng: 16.3691 },
      ticketOptions: [{ id: "tkt_STAATSOPER_TOUR", name: "導覽 (27 歲以上)", price: 18, provenance: off("Wiener Staatsoper 官方", "https://wiener-staatsoper.at/en/about-us/guided-tours/"), flags: [] }],
    },
    // ---- 哈修塔特、上特勞恩 ----
    {
      id: "attr_HAL_001", googlePlaceIds: ["ChIJP9hpD5I3cUcRac5Ow7lolII"], name: "哈修塔特鹽礦 (Salzwelten Hallstatt)", aliases: ["Salzwelten Hallstatt", "Salzbergwerk Hallstatt", "Hallstatt Salt Mine", "Salzbergbahn Hallstatt", "Skywalk Hallstatt"], cityName: "哈修塔特", isPopular: true,
      description: "世界最古老的鹽礦，搭纜索鐵道上山，山上有 Skywalk 觀景台。",
      officialWebsite: "https://www.salzwelten.at/en/hallstatt/",
      location: { lat: 47.5605, lng: 13.646 },
      ticketOptions: [
        { id: "tkt_SALZWELTEN_COMBO", name: "鹽礦導覽＋纜索鐵道來回 (成人)", price: 49, description: "2026、2027 年價格。", buyUrl: "https://www.salzwelten.at/en/hallstatt/prices-opening-times/", provenance: off("Salzwelten 官方", "https://www.salzwelten.at/en/hallstatt/prices-opening-times/"), flags: [] },
        { id: "tkt_SALZBERGBAHN", name: "纜索鐵道來回・Skywalk (成人)", price: 29, description: "只上山看 Skywalk，不進鹽礦。2026、2027 年價格。", buyUrl: "https://www.salzwelten.at/en/hallstatt/prices-opening-times/", provenance: off("Salzwelten 官方", "https://www.salzwelten.at/en/hallstatt/prices-opening-times/"), flags: [] },
      ],
    },
    {
      id: "attr_OBT_001", googlePlaceIds: ["ChIJg1qJ_7w3cUcRjvj20fAKTww"], name: "達赫施泰因 克里彭施泰因纜車 (Dachstein Krippenstein)", aliases: ["Dachstein Krippenstein", "Krippenstein", "Dachstein Krippenstein Seilbahn"], cityName: "上特勞恩",
      description: "上特勞恩搭纜車上山，有五指觀景台、冰洞。",
      officialWebsite: "https://dachstein-salzkammergut.com/",
      location: { lat: 47.5432, lng: 13.7 },
      ticketOptions: [
        // 官網表頭寫 2027、註腳寫 summer 2026；Camilla 查到的整理是 2026 夏 €46.70、2027 夏 €48.80、2026-27 冬 €47.60（線上）。
        // 填 2027 夏季：現在能買到的最近一個夏季，也是旅遊旺季（季節價怎麼記等 Camilla 決定）
        { id: "tkt_KRIPPENSTEIN_PANORAMA", name: "Panorama 纜車第 1～3 段來回 (成人)", price: 48.8, description: "可到五指觀景台。2027 夏季價（2026-27 冬季線上 €47.60）。", buyUrl: "https://dachstein-salzkammergut.com/en/tickets-offers/tickets-summer/single-tariffs", provenance: off("Dachstein Salzkammergut 官方", "https://dachstein-salzkammergut.com/en/tickets-offers/tickets-summer/single-tariffs"), flags: [] },
        { id: "tkt_DACHSTEIN_CAVE", name: "Cave 纜車第 1 段＋冰洞、猛獁洞導覽 (成人)", price: 52, description: "2027 夏季價格。", buyUrl: "https://dachstein-salzkammergut.com/en/tickets-offers/tickets-summer/single-tariffs", provenance: off("Dachstein Salzkammergut 官方", "https://dachstein-salzkammergut.com/en/tickets-offers/tickets-summer/single-tariffs"), flags: [] },
      ],
    },
    // ---- 薩爾斯堡 ----
    {
      id: "attr_SZG_001", googlePlaceIds: ["ChIJvQMhJ2CQdkcRa1Xs6dO-dys"], name: "薩爾斯堡要塞 (Hohensalzburg Fortress)", aliases: ["Festung Hohensalzburg", "Hohensalzburg Fortress", "HOHENSALZBURG FORTRESS", "薩爾斯堡城堡"], cityName: "薩爾斯堡", isPopular: true,
      description: "山頂的中世紀要塞，搭纜索鐵道上去。",
      officialWebsite: "https://www.festung-hohensalzburg.at/",
      location: { lat: 47.795, lng: 13.0477 },
      ticketOptions: [
        { id: "tkt_FESTUNG_ALL", name: "全包票含纜索鐵道 (成人)", price: 19.2, description: "線上價。走路上山的全包票 €14.50。", buyUrl: "https://www.festung-hohensalzburg.at/en/your-visit/tickets", provenance: off("Festung Hohensalzburg 官方", "https://www.festung-hohensalzburg.at/en/your-visit/tickets"), flags: [] },
        { id: "tkt_FESTUNG_BASIC", name: "基本票含纜索鐵道 (成人)", price: 15.5, description: "線上價。走路上山的基本票 €12。", buyUrl: "https://www.festung-hohensalzburg.at/en/your-visit/tickets", provenance: off("Festung Hohensalzburg 官方", "https://www.festung-hohensalzburg.at/en/your-visit/tickets"), flags: [] },
      ],
    },
    {
      // 不放「莫札特故居」：中文「故居」多半指馬卡特廣場的 Mozart-Wohnhaus（另一棟、另一張票），F9 實測 Google 也會搜錯（2026-12-09 Camilla 選拿掉）
      id: "attr_SZG_002", googlePlaceIds: ["ChIJiYA55GOQdkcRi7885u5bbJ4"], name: "莫札特出生地 (Mozart's Birthplace)", aliases: ["Mozarts Geburtshaus", "Mozart's Birthplace", "MOZART'S BIRTHPLACE"], cityName: "薩爾斯堡", isPopular: true,
      description: "糧食胡同 9 號，莫札特出生的房子。",
      officialWebsite: "https://mozarteum.at/",
      location: { lat: 47.8, lng: 13.0437 },
      ticketOptions: [{ id: "tkt_MOZART_BIRTHPLACE", name: "入館 (成人)", price: 18, description: "加莫札特居所的聯票 €25（48 小時內有效）。", provenance: off("Stiftung Mozarteum 官方", "https://mozarteum.at/en/mozart-museums/mozarts-birthplace"), flags: [] }],
    },
    {
      id: "attr_SZG_003", googlePlaceIds: ["ChIJR5iTmmGQdkcRMhe3zatrdSU", "ChIJR5iTmmGQdkcRxWwXfH58pS8"], name: "主教宮博物館群 (DomQuartier Salzburg)", aliases: ["DomQuartier Salzburg", "DOMQUARTIER SALZBURG", "DomQuartier"], cityName: "薩爾斯堡",
      description: "主教宮、大教堂廊道、聖彼得修道院博物館連成一條參觀路線。",
      officialWebsite: "https://www.domquartier.at/",
      location: { lat: 47.7983, lng: 13.0466 },
      // 官網列的四館，主教宮畫廊（Residenzgalerie）關到 2027 秋天，不放（2026-12-30 查）
      includedValidDays: 1,
      includedPlaces: [
        { id: "cathedral_museum", name: "薩爾斯堡大教堂博物館 (Dommuseum Salzburg)", aliases: ["大教堂博物館", "Cathedral Museum", "Salzburg Cathedral Museum", "Dommuseum"] },
        { id: "st_peter_museum", name: "聖彼得修道院博物館 (Museum St. Peter)", aliases: ["St. Peter's Museum", "Museum Sankt Peter"] },
        { id: "state_rooms", name: "薩爾斯堡主教宮 (Salzburg Residenz)", aliases: ["薩爾斯堡主教官邸", "Residenz zu Salzburg", "Salzburg Residence", "Residenz Salzburg", "Residenz State Rooms"] },
      ],
      ticketOptions: [{ id: "tkt_DOMQUARTIER", name: "入館 (成人)", price: 15, description: "部分區域關閉時 €12。", provenance: off("DomQuartier Salzburg 官方", "https://www.domquartier.at/en/visit/ticket-prices-hours"), flags: [] }],
    },
    {
      id: "attr_SZG_004", googlePlaceIds: ["ChIJ6R6cMzqRdkcRiFyJj2CZ4X0"], name: "海爾布倫宮 (Hellbrunn Palace)", aliases: ["Schloss Hellbrunn", "Hellbrunn Palace", "Wasserspiele Hellbrunn", "Trick Fountains", "Hellbrunn Palace & Trick Fountains"], cityName: "薩爾斯堡",
      description: "以惡作劇噴泉聞名的夏宮，約 3 月底到 11 月初開放。",
      officialWebsite: "https://www.hellbrunn.at/",
      location: { lat: 47.7633, lng: 13.0606 },
      // 冬季休館（v3.12 closed）：2026 年開到 11-01，2027-03-25 重新開放（官網）
      ticketOptions: [{ id: "tkt_HELLBRUNN", name: "宮殿＋惡作劇噴泉 (成人)", price: 16.5, priceByDate: [{ from: "2026-11-02", to: "2027-03-24", closed: true, note: "冬季休館" }], description: "2026 年價格（2027 年還沒公布）。冬季休館，2027-03-25 重新開放。", provenance: off("Hellbrunn 官方", "https://www.hellbrunn.at/en/info/opening-hours-prices-arrival"), flags: [] }],
    },
    {
      id: "attr_SZG_005", googlePlaceIds: ["ChIJf4kAcTSSdkcR9nsF843I4dc"], name: "溫特山纜車 (Untersberg Cable Car)", aliases: ["Untersbergbahn", "CABLE CAR UNTERSBERG", "Untersberg Cable Car", "溫特斯山纜車"], cityName: "薩爾斯堡",
      description: "薩爾斯堡南邊的溫特山，《真善美》開場的山區。",
      officialWebsite: "https://www.untersbergbahn.at/",
      location: { lat: 47.7218, lng: 13.0436 },
      // 官方觀光局頁面同時列了 2026 €34 與 2027 €36；照北海道做法先填現行價、說明寫漲價
      // 依日期的價格（v3.12，決定 46）：2027 年起 €36。只寫到 2027-12-31，之後的價格還沒公布
      ticketOptions: [{ id: "tkt_UNTERSBERG", name: "纜車來回 (成人)", price: 34, priceByDate: [{ from: "2027-01-01", to: "2027-12-31", price: 36, note: "2027 年價格" }], description: "2026 年價格；2027 年 €36（官方觀光局公告）。11 月初起秋季維修停駛。", provenance: off("薩爾斯堡官方觀光局（salzburg.info）", "https://salzburg.info/de/sehenswertes/ausflugsziele/untersbergbahn"), flags: [] }],
    },
    {
      id: "attr_SZG_006", googlePlaceIds: ["ChIJS0KzXzmRdkcRjRs0m7_LUUw"], name: "薩爾斯堡動物園 (Salzburg Zoo)", aliases: ["Zoo Salzburg", "Zoo Salzburg Hellbrunn", "ZOO SALZBURG HELLBRUNN", "Salzburg Zoo", "Salzburg Zoo Hellbrunn"], cityName: "薩爾斯堡",
      description: "海爾布倫宮旁的動物園（Anif）。",
      officialWebsite: "https://www.salzburg-zoo.at/",
      location: { lat: 47.7597, lng: 13.0643 },
      ticketOptions: [{ id: "tkt_SALZBURG_ZOO", name: "日票 (成人)", price: 17, provenance: off("Zoo Salzburg 官方", "https://www.salzburg-zoo.at/en/visit/entrance-fees"), flags: [] }],
    },
    // ---- 德國 貝希特斯加登（一日遊）----
    // 鷹巢（Kehlsteinhaus）2026-10 失火燒毀、整區封閉，官方說會重建但沒有日期（Camilla 2026-12-08 知悉）：
    // 不收門票，免得算出一張現在買不到的票
    {
      id: "attr_BGD_001", googlePlaceIds: ["ChIJYxz_wBDsdkcRnHj6gDhr568"], name: "國王湖遊船 (Königssee Boat)", aliases: ["Königssee", "Schifffahrt Königssee", "Bayerische Seenschifffahrt Königssee", "國王湖"], cityName: "貝希特斯加登", isPopular: true,
      description: "德國國王湖電動船，到聖巴爾多祿茂教堂，或續到上湖 Salet。",
      officialWebsite: "https://www.seenschifffahrt.de/en/koenigssee/",
      location: { lat: 47.5928, lng: 12.9867 },
      ticketOptions: [
        { id: "tkt_KOENIGSSEE_BARTH", name: "到聖巴爾多祿茂 來回 (成人)", price: 22.8, description: "價目表 2025-01-01 起適用。", buyUrl: "https://seenschifffahrt.de/en/koenigssee/prices-offers", provenance: off("Bayerische Seenschifffahrt 官方", "https://www.seenschifffahrt.de/fileadmin/user_upload/Preislisten/KS_prices.pdf"), flags: [] },
        { id: "tkt_KOENIGSSEE_SALET", name: "到 Salet（上湖）來回 (成人)", price: 29, description: "價目表 2025-01-01 起適用。", buyUrl: "https://seenschifffahrt.de/en/koenigssee/prices-offers", provenance: off("Bayerische Seenschifffahrt 官方", "https://www.seenschifffahrt.de/fileadmin/user_upload/Preislisten/KS_prices.pdf"), flags: [] },
      ],
    },
  ],
  passes: [WIEN_24H, WIEN_7D, withViennaDiscountHints(VIENNA_CITY_CARD_24H), SALZBURG_CARD_24, SALZBURG_CARD_48, SALZBURG_CARD_72,
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_AT, ...INTERRAIL_GLOBAL,
  ],
};
