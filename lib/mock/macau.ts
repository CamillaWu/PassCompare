import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { KLOOK_PASS_MO_2 } from "./extracted/klook-pass-macau-2";
import { KLOOK_PASS_MO_3 } from "./extracted/klook-pass-macau-3";
import { KLOOK_PASS_MO_4 } from "./extracted/klook-pass-macau-4";

// ==========================================
// 澳門
//
// 2026-12-09 Camilla 選乙＝港澳一起做；香港先上線（PR 63），澳門另開一串接。
// 貨幣：澳門幣（MOP）。央行匯率表沒有澳門幣，換台幣用 Frankfurter 的「1 港幣＝幾澳門幣」× 央行港幣（lib/fx.ts，Camilla 選乙）。
// 通票：Klook Pass 澳門選 2～4 個，AI 讀 Klook 條款產生。Klook 用港幣標零售價（Camilla 12-09 選甲＝用零售價不用折扣價）。
//   港幣標價怎麼跟澳門幣門票一起算：12-09 Camilla 選甲＝比價前照當天匯率換成澳門幣（畫面寫原價）。
// 門票：照香港、釜山的做法，只收通票涵蓋、又查得到景點官網價的 6 個。沒收的和理由：
//   - 新濠影滙滿紛樂園、傳奇英雄科技城：官網沒寫一般票價（只有套票）；收進來只能用代理商價
//   - 開篷巴士夜景遊、隨上隨下觀光巴士：旅行社的行程，沒有官方定價
//   - Q立方王國：官網是「一大一小」套票 MOP 180 起，跟通票一人一張對不起來
//   - 星滙餐廳自助餐：餐廳，行程裡的餐廳不對門票（regions.ts 擋掉餐飲）
//   - 金光飛航船票：港澳之間的船，是交通不是景點，之後跟「跨地區交通」一起做
// 一個景點只放一種票，看不出通票給哪種就放便宜的（通票省的錢少算一點，保守，CLAUDE.md 規則 3）。
// ==========================================

/** 查各景點官網的時間（2026-12-09 台灣晚上） */
const CHECKED = "2026-12-09T15:10:00Z";

function official(source_name: string, source_url: string): Provenance {
  return { source_name, source_url, fetched_at: CHECKED, is_official: true };
}

export const MACAU_DATA: CityData = {
  locationInfo: {
    cityName: "澳門",
    countryName: "中國澳門",
    countryCode: "MO",
    currencyCode: "MOP",
    currencySymbol: "MOP$",
    utcOffsetMinutes: 480,
    // 澳門的公車 Google 查得到，不用 NAVITIME
    routeProvider: "google",
  },
  // 單程填公車現金 MOP 6。澳門沒有交通通票，這個數字只影響「搭一趟車」的估價，不影響哪張通票划算
  singleRideFare: 6,
  cities: [
    // 中心放在半島與路氹中間，半島（大三巴）與路氹（威尼斯人）都在 30 公里內
    { cityName: "澳門", center: { lat: 22.17, lng: 113.553 }, hub: { name: "議事亭前地", lat: 22.1937, lng: 113.5398 }, singleRideFare: 6 },
  ],
  hubs: [
    { id: "MFM", name: "澳門國際機場", lat: 22.1496, lng: 113.5916 },
    { id: "MO_OUTER_HARBOUR", name: "外港客運碼頭", lat: 22.1974, lng: 113.5592 },
    { id: "MO_TAIPA_FERRY", name: "氹仔客運碼頭", lat: 22.1617, lng: 113.5747 },
  ],
  // 別名：Klook 條款寫中文商品名（「【澳門地標】澳門旅遊塔觀景門票」），名稱比對要正規化後完全相同才算，所以條款原名一定要放
  attractions: [
    {
      id: "attr_MFM_001", googlePlaceIds: ["ChIJmw1KeZJ6ATQRsBx1g6xZCjQ"], name: "澳門旅遊塔觀光層", aliases: ["【澳門地標】澳門旅遊塔觀景門票", "Macau Tower Observation Deck", "澳門旅遊塔", "Macau Tower"], cityName: "澳門", isPopular: true,
      description: "南灣的旅遊塔，58、61 樓觀光層。",
      officialWebsite: "https://www.macautower.com.mo/",
      location: { lat: 22.1797, lng: 113.537 },
      ticketOptions: [{ id: "tkt_MACAU_TOWER", name: "觀光層 (成人)", price: 208, description: "3～11 歲、65 歲以上 MOP 138；2 歲以下免費。", provenance: official("澳門旅遊塔官網觀光層票價", "https://www.macautower.com.mo/observation-deck/"), flags: [] }],
    },
    {
      id: "attr_MFM_002", googlePlaceIds: ["ChIJAwQGq6lxATQRtqaT84NoBMQ"], name: "teamLab 超自然空間", aliases: ["澳門 teamLab 超自然空間門票 - 澳門威尼斯人", "teamLab SuperNature Macao", "teamLab SuperNature"], cityName: "澳門", isPopular: true,
      description: "路氹威尼斯人裡的 teamLab 數位藝術館。",
      officialWebsite: "https://venetianmacao.com/entertainment/teamlab.html",
      location: { lat: 22.1475, lng: 113.5603 },
      ticketOptions: [{ id: "tkt_TEAMLAB_MACAO", name: "一般入場 (成人)", price: 288, description: "官網寫 MOP/HKD 288；3～12 歲 208。", provenance: official("澳門威尼斯人官網 teamLab 票價", "https://venetianmacao.com/entertainment/teamlab.html"), flags: [] }],
    },
    {
      id: "attr_MFM_003", googlePlaceIds: ["ChIJQ2eMjBpwATQRGd4O0nWx6eI"], name: "巴黎人巴黎鐵塔觀景台", aliases: ["澳門巴黎人酒店巴黎鐵塔門票", "Eiffel Tower Macao", "巴黎鐵塔"], cityName: "澳門", isPopular: true,
      description: "澳門巴黎人的半比例巴黎鐵塔，7 樓與 37 樓觀景台。",
      officialWebsite: "https://www.parisianmacao.com/amenities/eiffel-tower.html",
      location: { lat: 22.1433, lng: 113.5627 },
      // 只上 6、7 樓 MOP 20：通票給的是 37 樓觀景台，放 37 樓
      ticketOptions: [{ id: "tkt_EIFFEL_MACAO", name: "6、7、37 樓觀景台 (每人)", price: 98, description: "只上 6、7 樓 MOP 20；身高 1.2 公尺以下免費。", provenance: official("澳門巴黎人官網巴黎鐵塔票價", "https://www.parisianmacao.com/amenities/eiffel-tower.html"), flags: [] }],
    },
    {
      id: "attr_MFM_004", googlePlaceIds: ["ChIJMwL_PBpwATQRjb2G16_Y5zg"], name: "新濠影滙之星 8 字摩天輪", aliases: ["【俯瞰澳門美景】新濠影滙之星8字形摩天輪門票", "Golden Reel", "影滙之星"], cityName: "澳門",
      description: "新濠影滙兩棟樓中間的 8 字形摩天輪。",
      officialWebsite: "https://www.studiocity-macau.com/en/attractions/golden-reel",
      location: { lat: 22.1414, lng: 113.564 },
      ticketOptions: [{ id: "tkt_GOLDEN_REEL", name: "標準票 (每人)", price: 100, description: "2 歲以下免費。", provenance: official("新濠影滙官網影滙之星票價", "https://www.studiocity-macau.com/en/attractions/golden-reel"), flags: [] }],
    },
    {
      id: "attr_MFM_005", name: "威尼斯人貢多拉船", aliases: ["澳門威尼斯人貢多拉船體驗", "Gondola Rides The Venetian Macao", "貢多拉"], cityName: "澳門",
      description: "威尼斯人室內運河的貢多拉船（戶外湖區暫停）。",
      officialWebsite: "https://venetianmacao.com/hotel/amenities/gondola-rides.html",
      location: { lat: 22.1478, lng: 113.56 },
      // 平日 165、週末與暑假 175、公眾假期 195。依日期價只能寫日期區間、寫不出「週末」，放最便宜的平日價（保守）
      ticketOptions: [{ id: "tkt_VENETIAN_GONDOLA", name: "室內運河 (成人 12 歲以上，平日)", price: 165, description: "週末與暑假 MOP 175、公眾假期 MOP 195；12 歲以下平日 MOP 130。", provenance: official("澳門威尼斯人官網貢多拉票價", "https://venetianmacao.com/hotel/amenities/gondola-rides.html"), flags: [] }],
    },
    {
      id: "attr_MFM_006", googlePlaceIds: ["ChIJ6fiPZgRwATQRHjnhBEeJf4g"], name: "水舞間", aliases: ["澳門水舞間水上匯演門票 House of Dancing Water", "House of Dancing Water", "The House of Dancing Water"], cityName: "澳門", isPopular: true,
      description: "新濠天地的水上表演秀。",
      officialWebsite: "https://www.cityofdreamsmacau.com/en/house-of-dancing-water",
      location: { lat: 22.149, lng: 113.5636 },
      // 座位分 Gallery 698 到 Golden Circle 1,598。看不出通票給哪一區，放最便宜的 Gallery
      ticketOptions: [{ id: "tkt_HOUSE_DANCING_WATER", name: "Gallery 座位 (每人)", price: 698, description: "Signature MOP 898、Grand 1,098、Premium 1,298、Golden Circle 1,598。", provenance: official("新濠天地官網水舞間票價", "https://www.cityofdreamsmacau.com/en/house-of-dancing-water"), flags: [] }],
    },
  ],
  passes: [
    // Klook Pass 澳門：價格是港幣零售價（Camilla 12-09 選甲：折扣常變，用原價寧可低估）。
    // 通票 currency 是 HKD（pipeline 設定），組比價段時照當天匯率換成澳門幣（v3.25，決定 61）
    KLOOK_PASS_MO_2, KLOOK_PASS_MO_3, KLOOK_PASS_MO_4,
  ],
};
