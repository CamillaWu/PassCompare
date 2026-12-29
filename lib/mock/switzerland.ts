import { INTERRAIL_GLOBAL } from "./interrail";
import { withHalfFareDiscounts, withTravelPassDiscounts } from "./swiss-operator-discounts";
import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { SWISS_TRAVEL_PASS_3 } from "./extracted/swiss-travel-pass-3";
import { SWISS_TRAVEL_PASS_4 } from "./extracted/swiss-travel-pass-4";
import { SWISS_TRAVEL_PASS_6 } from "./extracted/swiss-travel-pass-6";
import { SWISS_TRAVEL_PASS_8 } from "./extracted/swiss-travel-pass-8";
import { SWISS_TRAVEL_PASS_15 } from "./extracted/swiss-travel-pass-15";
import { SWISS_TRAVEL_PASS_FLEX_3 } from "./extracted/swiss-travel-pass-flex-3";
import { SWISS_TRAVEL_PASS_FLEX_4 } from "./extracted/swiss-travel-pass-flex-4";
import { SWISS_TRAVEL_PASS_FLEX_6 } from "./extracted/swiss-travel-pass-flex-6";
import { SWISS_TRAVEL_PASS_FLEX_8 } from "./extracted/swiss-travel-pass-flex-8";
import { SWISS_TRAVEL_PASS_FLEX_15 } from "./extracted/swiss-travel-pass-flex-15";
import { SWISS_HALF_FARE_CARD } from "./extracted/swiss-half-fare-card";
import { JUNGFRAU_TRAVEL_PASS_3 } from "./extracted/jungfrau-travel-pass-3";
import { JUNGFRAU_TRAVEL_PASS_4 } from "./extracted/jungfrau-travel-pass-4";
import { JUNGFRAU_TRAVEL_PASS_5 } from "./extracted/jungfrau-travel-pass-5";
import { JUNGFRAU_TRAVEL_PASS_6 } from "./extracted/jungfrau-travel-pass-6";
import { JUNGFRAU_TRAVEL_PASS_7 } from "./extracted/jungfrau-travel-pass-7";
import { JUNGFRAU_TRAVEL_PASS_8 } from "./extracted/jungfrau-travel-pass-8";
import { BERNER_OBERLAND_PASS_3 } from "./extracted/berner-oberland-pass-3";
import { BERNER_OBERLAND_PASS_4 } from "./extracted/berner-oberland-pass-4";
import { BERNER_OBERLAND_PASS_6 } from "./extracted/berner-oberland-pass-6";
import { BERNER_OBERLAND_PASS_8 } from "./extracted/berner-oberland-pass-8";
import { BERNER_OBERLAND_PASS_10 } from "./extracted/berner-oberland-pass-10";

// ==========================================
// 瑞士（蘇黎世、琉森、因特拉肯＋少女峰、策馬特，另加鐵力士山所在的英格堡）
//
// 2026-12-09 Camilla 開串「新增瑞士」。通票照她選的 1～5（Swiss Travel Pass、Flex、半價卡、少女峰區域票、Berner Oberland Pass），
// AI 讀官方條款產生；同系列其他天數照官網價格表複製（她選甲，pipeline variantOf）。
// 半價卡、STP 對登山鐵道是「打折」，用契約 v3.22 決定 58（她選乙：折扣算進價格）。
//
// 門票：只收通票有提到、又查得到官方價的登山鐵道。少女峰鐵路的價格用官網價格試算器（Camilla Mac 的瀏覽器，2026-12-09），
// 其他用各家官網價格頁。2027 夏季價還沒公布的，填現在查得到的最近一季，說明寫清楚。
// 雪朗峰、少女峰的 Schynige Platte、Männlichen 官網試算器查不到 2027 年價，先不收（不用代理商價）。
//
// 長途火車（2026-12-09）：Camilla 在 SBB 官網查，兩段有全價；三段只看到 Supersaver，填最高價（少算，保守）。
// 全部有官方出處，照奧地利「全部官方才拿掉」的做法不帶 MOCK_DATA（data.ts REAL_DATA_REGIONS）。
// 市內單程用最便宜的短程票估（見下面），還沒逐城核對
// ==========================================

/** 查官網的時間（2026-12-09 台灣晚上） */
const CHECKED = "2026-12-09T11:30:00Z";

function official(source_name: string, source_url: string): Provenance {
  return { source_name, source_url, fetched_at: CHECKED, is_official: true };
}

const JUNGFRAU_CALC = official("少女峰鐵路官網價格試算器", "https://www.jungfrau.ch/en-gb/prices-and-tickets/");

export const SWITZERLAND_DATA: CityData = {
  locationInfo: {
    cityName: "瑞士",
    countryName: "瑞士",
    countryCode: "CH",
    currencyCode: "CHF",
    currencySymbol: "CHF ",
    // 夏令時間（UTC+2），跟奧地利同一個理由：契約只能填一個固定值，旅遊旺季的班表比較重要
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // 市內單程：先用最便宜的短程票價估（CHF 2.80，蘇黎世 ZVV、琉森 Passepartout 的短程票等級）。
  // 單程填低，交通通票省下的錢就少算，是保守的方向；還沒逐城核對官網，寫在價格對照表
  singleRideFare: 2.8,
  cities: [
    { cityName: "蘇黎世", center: { lat: 47.3769, lng: 8.5417 }, hub: { name: "蘇黎世中央車站", lat: 47.3779, lng: 8.5403 }, singleRideFare: 2.8 },
    { cityName: "琉森", center: { lat: 47.0502, lng: 8.3093 }, hub: { name: "琉森車站", lat: 47.0502, lng: 8.3102 }, singleRideFare: 2.8 },
    { cityName: "因特拉肯", center: { lat: 46.6863, lng: 7.8632 }, hub: { name: "因特拉肯東站", lat: 46.6904, lng: 7.8691 }, singleRideFare: 2.8 },
    // 策馬特鎮上禁行汽車，只有電動巴士；單程只是查不到票價時的估算值
    { cityName: "策馬特", center: { lat: 46.0207, lng: 7.7491 }, hub: { name: "策馬特車站", lat: 46.0244, lng: 7.7476 }, singleRideFare: 2.8 },
    // 鐵力士山在英格堡，離琉森市中心 30 公里以上，不加這個中心點，搜鐵力士會對不到瑞士地區
    { cityName: "英格堡", center: { lat: 46.8196, lng: 8.403 }, hub: { name: "英格堡車站", lat: 46.8196, lng: 8.403 }, singleRideFare: 2.8 },
  ],
  hubs: [
    { id: "ZRH", name: "蘇黎世機場", lat: 47.4502, lng: 8.5618 },
    { id: "ZUERICH_HB", name: "蘇黎世中央車站", lat: 47.3779, lng: 8.5403 },
    { id: "LUZERN", name: "琉森車站", lat: 47.0502, lng: 8.3102 },
    { id: "INTERLAKEN_OST", name: "因特拉肯東站", lat: 46.6904, lng: 7.8691 },
    { id: "ZERMATT", name: "策馬特車站", lat: 46.0244, lng: 7.7476 },
  ],
  manualRoutes: [
    // ---- 城市之間的長途火車（Camilla 2026-12-09 在 SBB 官網查 2027-06-10 前後、二等、成人、無折扣卡）----
    // 為什麼手寫：Google 在瑞士多半沒有票價，沒手寫會用市內單程 CHF 2.80 估一段 CHF 28～66 的火車。
    // 長途排在少女峰山谷鐵路前面、兩端都要在範圍內才用（bothEndsOnly），理由同奧地利（splitByManualRoutes 第一個對到的就用）。
    // 起點給整個城市的範圍，飯店到車站的市內交通算在分鐘數裡，不另外算錢（少算，保守）。
    // 業者名稱要對得到通票條款：Swiss Travel Pass 的業者清單（operator-aliases「Swiss Travel System」）有 SBB、BLS、Zentralbahn、Matterhorn Gotthard Bahn
    {
      from: { name: "蘇黎世中央車站", lat: 47.3779, lng: 8.5403, radiusKm: 6 },
      to: { name: "琉森市區", lat: 47.0502, lng: 8.3093, radiusKm: 4 },
      options: [{ minutes: 50, fare: 28, steps: [{ mode: "rail", operatorName: "SBB", lineName: "IR／IC（全價二等；Supersaver 約 CHF 17.80）", minutes: 45, fromStop: { name: "Zürich HB" }, toStop: { name: "Luzern" } }] }],
      bothEndsOnly: true,
      provenance: { source_name: "SBB 官方購票網站（Camilla 2026-12-09 查 2027-06-10 前後乘車，二等全價）", source_url: "https://www.sbb.ch/en", fetched_at: "2026-12-09T12:00:00Z", is_official: true },
    },
    {
      from: { name: "琉森市區", lat: 47.0502, lng: 8.3093, radiusKm: 4 },
      to: { name: "因特拉肯", lat: 46.6863, lng: 7.8632, radiusKm: 3 },
      options: [{ minutes: 130, fare: 36, steps: [{ mode: "rail", operatorName: "Zentralbahn", lineName: "Luzern–Interlaken Express（全價二等；Supersaver 約 CHF 19）", minutes: 120, fromStop: { name: "Luzern" }, toStop: { name: "Interlaken Ost" } }] }],
      bothEndsOnly: true,
      provenance: { source_name: "SBB 官方購票網站（Camilla 2026-12-09 查 2027-06-10 前後乘車，二等全價）", source_url: "https://www.sbb.ch/en", fetched_at: "2026-12-09T12:00:00Z", is_official: true },
    },
    // 下面三段 Camilla 在 SBB 官網只看到 Supersaver 價、沒有全價，先填 Supersaver 的最高價。
    // Supersaver 一定不高於全價：火車填低，交通通票省下的錢就少算，是保守的方向（CLAUDE.md 規則 3）
    {
      from: { name: "蘇黎世中央車站", lat: 47.3779, lng: 8.5403, radiusKm: 6 },
      to: { name: "因特拉肯", lat: 46.6863, lng: 7.8632, radiusKm: 3 },
      options: [{ minutes: 135, fare: 66, steps: [{ mode: "rail", operatorName: "SBB / BLS", lineName: "IC 經伯恩（全價查不到，填 Supersaver 最高價 CHF 66，實際全價更高）", minutes: 125, fromStop: { name: "Zürich HB" }, toStop: { name: "Interlaken Ost" } }] }],
      bothEndsOnly: true,
      provenance: { source_name: "SBB 官方購票網站（Camilla 2026-12-09 查，只有 Supersaver 價 CHF 49～66）", source_url: "https://www.sbb.ch/en", fetched_at: "2026-12-09T12:00:00Z", is_official: true },
    },
    {
      from: { name: "因特拉肯", lat: 46.6863, lng: 7.8632, radiusKm: 3 },
      to: { name: "策馬特", lat: 46.0207, lng: 7.7491, radiusKm: 1.5 },
      options: [{ minutes: 140, fare: 66, steps: [
        { mode: "rail", operatorName: "BLS", lineName: "Interlaken Ost – Spiez – Visp（全價查不到，整段填 Supersaver 最高價 CHF 66）", minutes: 70, fromStop: { name: "Interlaken Ost" }, toStop: { name: "Visp" } },
        { mode: "rail", operatorName: "Matterhorn Gotthard Bahn", lineName: "Visp – Zermatt", minutes: 60, fromStop: { name: "Visp" }, toStop: { name: "Zermatt" } },
      ] }],
      bothEndsOnly: true,
      provenance: { source_name: "SBB 官方購票網站（Camilla 2026-12-09 查，只有 Supersaver 價 CHF 52～66）", source_url: "https://www.sbb.ch/en", fetched_at: "2026-12-09T12:00:00Z", is_official: true },
    },
    {
      from: { name: "蘇黎世中央車站", lat: 47.3779, lng: 8.5403, radiusKm: 6 },
      to: { name: "策馬特", lat: 46.0207, lng: 7.7491, radiusKm: 1.5 },
      options: [{ minutes: 200, fare: 66, steps: [
        { mode: "rail", operatorName: "SBB", lineName: "Zürich HB – Visp（全價查不到，整段填 Supersaver 價 CHF 66）", minutes: 135, fromStop: { name: "Zürich HB" }, toStop: { name: "Visp" } },
        { mode: "rail", operatorName: "Matterhorn Gotthard Bahn", lineName: "Visp – Zermatt", minutes: 60, fromStop: { name: "Visp" }, toStop: { name: "Zermatt" } },
      ] }],
      bothEndsOnly: true,
      provenance: { source_name: "SBB 官方購票網站（Camilla 2026-12-09 查，只有 Supersaver 價 CHF 66）", source_url: "https://www.sbb.ch/en", fetched_at: "2026-12-09T12:00:00Z", is_official: true },
    },
    // ---- 少女峰地區的山谷鐵路（Berner Oberland-Bahn）：價格用少女峰鐵路官網試算器，2027-05-20 乘車、單程全價 ----
    // 為什麼手寫：Google 在瑞士多半沒有票價，沒手寫會用市內單程 CHF 2.80 估。
    // 業者名稱寫兩種寫法（「Berner Oberland-Bahn」是 Swiss Travel Pass 條款的寫法，「Berner Oberland Bahn」是 BOP 的寫法），
    // 名稱比對不去掉連字號，兩張票才都對得到
    {
      from: { name: "因特拉肯東站", lat: 46.6904, lng: 7.8691, radiusKm: 0.8 },
      to: { name: "格林德瓦", lat: 46.6242, lng: 8.0414, radiusKm: 1.5 },
      options: [{ minutes: 40, fare: 12.4, steps: [{ mode: "rail", operatorName: "Berner Oberland-Bahn / Berner Oberland Bahn", lineName: "BOB Interlaken Ost – Grindelwald（單程全價）", minutes: 35, fromStop: { name: "Interlaken Ost" }, toStop: { name: "Grindelwald" } }] }],
      provenance: JUNGFRAU_CALC,
    },
    {
      from: { name: "因特拉肯東站", lat: 46.6904, lng: 7.8691, radiusKm: 0.8 },
      to: { name: "勞特布魯嫩", lat: 46.5986, lng: 7.9089, radiusKm: 1 },
      options: [{ minutes: 25, fare: 8.2, steps: [{ mode: "rail", operatorName: "Berner Oberland-Bahn / Berner Oberland Bahn", lineName: "BOB Interlaken Ost – Lauterbrunnen（單程全價）", minutes: 20, fromStop: { name: "Interlaken Ost" }, toStop: { name: "Lauterbrunnen" } }] }],
      provenance: JUNGFRAU_CALC,
    },
    {
      from: { name: "勞特布魯嫩", lat: 46.5986, lng: 7.9089, radiusKm: 1 },
      to: { name: "溫根", lat: 46.6053, lng: 7.9218, radiusKm: 1 },
      // Wengernalpbahn 不在 Swiss Travel Pass 條款列的業者裡（實際上 STP 可搭到溫根），對不到就當沒涵蓋，少算省的錢（保守）
      options: [{ minutes: 20, fare: 7.4, steps: [{ mode: "rail", operatorName: "Wengernalpbahn", lineName: "WAB Lauterbrunnen – Wengen（單程全價）", minutes: 14, fromStop: { name: "Lauterbrunnen" }, toStop: { name: "Wengen" } }] }],
      provenance: JUNGFRAU_CALC,
    },
  ],
  // 別名：通票條款寫的原名（例「Interlaken - Harder Kulm」「Engelberg - Titlis / Jochpass」）一定要放，名稱比對要正規化後完全相同才算
  attractions: [
    {
      id: "attr_CHE_001", googlePlaceIds: ["ChIJD0fyund1j0cRfoQA56PiQpY"], name: "少女峰 (Jungfraujoch – Top of Europe)", aliases: ["Jungfraujoch", "Jungfraujoch - Top of Europe", "Top of Europe", "少女峰車站"], cityName: "因特拉肯", isPopular: true,
      description: "歐洲最高的火車站（海拔 3,454 公尺），從因特拉肯東站搭火車或經格林德瓦搭 Eiger Express 上山。",
      officialWebsite: "https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/",
      location: { lat: 46.5475, lng: 7.9853 },
      ticketOptions: [{
        id: "tkt_JUNGFRAUJOCH", name: "因特拉肯東站來回 (成人)",
        // 官網試算器 2027-05-01 起 CHF 280.40，裡面含 5～10 月必訂的座位 CHF 10。半價卡試算是 CHF 145.20＝(280.40−10)÷2＋10：
        // 座位費不打折。所以票價填不含座位的 270.40，所有方案都一樣少 10 元，比較公平；
        // 填 280.40 會讓半價卡多算省 5 元（算出過度樂觀的結果，CLAUDE.md 規則 3）
        price: 270.4,
        // 冬季（2026-12-13 起到 2027-04-30）試算器 2027-04-15 乘車 CHF 225.60，冬季不用訂位
        priceByDate: [{ from: "2026-12-13", to: "2027-04-30", price: 225.6, note: "冬季價" }],
        description: "2027 夏季價（5 月起）；5～10 月另加必訂座位 CHF 10，各種通票都不折座位費。冬季 CHF 225.60。官網試算：Swiss Travel Pass CHF 196、半價卡 CHF 145.20、少女峰區域票 CHF 93（都含座位）。",
        buyUrl: "https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/", provenance: JUNGFRAU_CALC, flags: [],
      }],
    },
    {
      id: "attr_CHE_002", googlePlaceIds: ["ChIJ4-iBiSyaj0cRFCxn9EvXdoo"], name: "格林德瓦 First (Grindelwald-First)", aliases: ["Grindelwald-First", "Grindelwald First", "First", "Firstbahn", "菲斯特"], cityName: "因特拉肯", isPopular: true,
      description: "從格林德瓦搭纜車上 First，有懸崖步道、可健行到 Bachalpsee。",
      officialWebsite: "https://www.jungfrau.ch/en-gb/grindelwaldfirst/",
      location: { lat: 46.6593, lng: 8.0546 },
      ticketOptions: [{
        id: "tkt_GRINDELWALD_FIRST", name: "格林德瓦來回 (成人)", price: 86.4,
        priceByDate: [{ from: "2026-12-13", to: "2027-04-30", price: 82.4, note: "冬季價" }],
        description: "2027 夏季價（官網試算 2027-05-20 乘車）；冬季 CHF 82.40。官網試算：Swiss Travel Pass、BOP 都是 CHF 40、半價卡 CHF 43.20。",
        buyUrl: "https://www.jungfrau.ch/en-gb/grindelwaldfirst/", provenance: JUNGFRAU_CALC, flags: [],
      }],
    },
    {
      id: "attr_CHE_003", googlePlaceIds: ["ChIJp7eXvbmkj0cROLDEoe4HFGg"], name: "哈德昆 (Harder Kulm)", aliases: ["Harder Kulm", "Interlaken - Harder Kulm", "Harderbahn", "哈德庫爾姆"], cityName: "因特拉肯",
      description: "因特拉肯的小山，搭纜索鐵道 10 分鐘，可看圖恩湖與布里恩茨湖。",
      officialWebsite: "https://www.jungfrau.ch/en-gb/harder-kulm/",
      location: { lat: 46.6974, lng: 7.8612 },
      ticketOptions: [{
        id: "tkt_HARDER_KULM", name: "因特拉肯來回 (成人)", price: 46,
        // 冬季不開：官網寫 2027 年 26.03.2027 – 28.11.2027 營業
        priceByDate: [{ from: "2026-11-29", to: "2027-03-25", closed: true, note: "冬季停駛" }],
        description: "2027 年價格（官網試算 2027-05-20 乘車）。冬季停駛，2027-03-26 起營業。官網試算：Swiss Travel Pass、半價卡、BOP 都是 CHF 23。",
        buyUrl: "https://www.jungfrau.ch/en-gb/harder-kulm/", provenance: JUNGFRAU_CALC, flags: [],
      }],
    },
    {
      id: "attr_CHE_004", googlePlaceIds: ["ChIJ_8pig8dLj0cR8MABICHFFrY"], name: "葛內拉特觀景台 (Gornergrat)", aliases: ["Gornergrat", "Gornergrat Bahn", "Gornergrat round trip"], cityName: "策馬特", isPopular: true,
      description: "從策馬特搭齒軌火車上 3,089 公尺，看馬特洪峰。",
      officialWebsite: "https://www.gornergrat.ch/",
      location: { lat: 45.9833, lng: 7.7845 },
      // 官網只公布 2026-11-28 ～ 2027-04-18 的冬季價；夏季價還沒公布。
      // 夏季通常比冬季貴，先填冬季價：票價填低，通票打折省的錢就少算，是保守的方向
      ticketOptions: [{ id: "tkt_GORNERGRAT", name: "策馬特來回 (成人)", price: 113, description: "2026-11-28 ～ 2027-04-18 冬季價；夏季價官網還沒公布。", buyUrl: "https://www.gornergrat.ch/en/products/gornergrat-rundfahrt", provenance: official("Gornergrat Bahn 官方", "https://www.gornergrat.ch/en/products/gornergrat-rundfahrt"), flags: [] }],
    },
    {
      id: "attr_CHE_005", googlePlaceIds: ["ChIJZauAc3hWhUcRqa2XjSFbHQU"], name: "瑞吉山 (Rigi)", aliases: ["Rigi", "Rigi Kulm", "Mount Rigi", "Rigi Bahnen", "瑞吉峰"], cityName: "琉森", isPopular: true,
      description: "「山中女王」，歐洲最早的登山齒軌鐵路，從 Vitznau 或 Arth-Goldau 上山。",
      officialWebsite: "https://www.rigi.ch/",
      location: { lat: 47.0565, lng: 8.4851 },
      ticketOptions: [{ id: "tkt_RIGI", name: "Vitznau–Rigi Kulm 來回 (成人)", price: 84, description: "2026-06-01 起的價格；Arth-Goldau 來回、一日券也是 CHF 84。", buyUrl: "https://www.rigi.ch/en/inform/prices", provenance: official("Rigi Bahnen 官方", "https://www.rigi.ch/en/inform/prices"), flags: [] }],
    },
    {
      id: "attr_CHE_006", googlePlaceIds: ["ChIJPbgAuhTwj0cREOvEQPqZL3Q"], name: "皮拉圖斯山 (Pilatus)", aliases: ["Pilatus", "Pilatus Kulm", "Mount Pilatus", "Pilatus-Bahnen"], cityName: "琉森", isPopular: true,
      description: "琉森的山，坐空中纜車（Kriens）或全世界最陡的齒軌鐵路（Alpnachstad，夏季）上山。",
      officialWebsite: "https://www.pilatus.ch/",
      location: { lat: 46.9789, lng: 8.255 },
      // 夏季（5～11 月）CHF 84，冬季（12～4 月）CHF 60。冬季只開 Kriens 的纜車
      ticketOptions: [{ id: "tkt_PILATUS", name: "Kriens 纜車來回 (成人)", price: 84, priceByDate: [{ from: "2026-12-01", to: "2027-04-30", price: 60, note: "冬季價" }], description: "夏季 CHF 84（5～11 月）、冬季 CHF 60。黃金環遊（含遊船、齒軌鐵路，5～10 月）CHF 119.80。", buyUrl: "https://pilatus.ch/en/railway-cableways/prices", provenance: official("Pilatus-Bahnen 官方", "https://pilatus.ch/en/railway-cableways/prices"), flags: [] }],
    },
    {
      id: "attr_CHE_007", googlePlaceIds: ["ChIJ10ZILTxhhUcRBWrwTcxh9so"], name: "鐵力士山 (Titlis)", aliases: ["Titlis", "TITLIS", "Engelberg - Titlis / Jochpass", "Engelberg-TITLIS", "Mount Titlis"], cityName: "英格堡", isPopular: true,
      description: "英格堡搭旋轉纜車上 3,020 公尺，有冰川公園、懸索橋。",
      officialWebsite: "https://www.titlis.ch/",
      location: { lat: 46.772, lng: 8.437 },
      ticketOptions: [{ id: "tkt_TITLIS", name: "英格堡來回 (成人)", price: 102, description: "官網線上價，16 歲以上。", buyUrl: "https://www.titlis.ch/en/information/prices", provenance: official("TITLIS 官方", "https://www.titlis.ch/en/information/prices"), flags: [] }],
    },
  ],
  passes: [
    // 總頁沒指名的山，照業者官網補折扣（決定 105）
    ...[
      SWISS_TRAVEL_PASS_3, SWISS_TRAVEL_PASS_4, SWISS_TRAVEL_PASS_6, SWISS_TRAVEL_PASS_8, SWISS_TRAVEL_PASS_15,
      SWISS_TRAVEL_PASS_FLEX_3, SWISS_TRAVEL_PASS_FLEX_4, SWISS_TRAVEL_PASS_FLEX_6, SWISS_TRAVEL_PASS_FLEX_8, SWISS_TRAVEL_PASS_FLEX_15,
    ].map(withTravelPassDiscounts),
    withHalfFareDiscounts(SWISS_HALF_FARE_CARD),
    // 少女峰區域票：官網沒寫連續或任選，2026-12-09 Camilla 選甲＝當連續 N 天（保守）
    JUNGFRAU_TRAVEL_PASS_3, JUNGFRAU_TRAVEL_PASS_4, JUNGFRAU_TRAVEL_PASS_5, JUNGFRAU_TRAVEL_PASS_6, JUNGFRAU_TRAVEL_PASS_7, JUNGFRAU_TRAVEL_PASS_8,
    BERNER_OBERLAND_PASS_3, BERNER_OBERLAND_PASS_4, BERNER_OBERLAND_PASS_6, BERNER_OBERLAND_PASS_8, BERNER_OBERLAND_PASS_10,
    // 2026-12-16 Interrail 全國鐵路通票（Global）
    ...INTERRAIL_GLOBAL,
  ],
};
