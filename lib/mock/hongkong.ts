import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { GOCITY_HK_AI1 } from "./extracted/gocity-hk-all-inclusive-1";
import { GOCITY_HK_AI2 } from "./extracted/gocity-hk-all-inclusive-2";
import { GOCITY_HK_AI3 } from "./extracted/gocity-hk-all-inclusive-3";
import { GOCITY_HK_AI4 } from "./extracted/gocity-hk-all-inclusive-4";
import { GOCITY_HK_AI5 } from "./extracted/gocity-hk-all-inclusive-5";
import { GOCITY_HK_AI6 } from "./extracted/gocity-hk-all-inclusive-6";
import { GOCITY_HK_AI7 } from "./extracted/gocity-hk-all-inclusive-7";
import { GOCITY_HK_EX3 } from "./extracted/gocity-hk-explorer-3";
import { GOCITY_HK_EX4 } from "./extracted/gocity-hk-explorer-4";
import { GOCITY_HK_EX5 } from "./extracted/gocity-hk-explorer-5";
import { GOCITY_HK_EX6 } from "./extracted/gocity-hk-explorer-6";
import { GOCITY_HK_EX7 } from "./extracted/gocity-hk-explorer-7";
import { GOCITY_HK_ES } from "./extracted/gocity-hk-essentials";
import { MTR_TOURIST_DAY_PASS } from "./extracted/mtr-tourist-day-pass";
import { KLOOK_PASS_HK_2 } from "./extracted/klook-pass-hk-2";
import { KLOOK_PASS_HK_3 } from "./extracted/klook-pass-hk-3";
import { KLOOK_PASS_HK_4 } from "./extracted/klook-pass-hk-4";
import { KLOOK_PASS_HK_5 } from "./extracted/klook-pass-hk-5";

// ==========================================
// 香港
//
// 2026-12-09 Camilla 選乙＝釜山之後港澳一起做，路線用 Google（香港 Google 大眾運輸查得到）。
// 通票：Go City 香港三種（全包 1～7 天、Explorer 選 3～7 個、Essentials）＋港鐵遊客一日通＋Klook Pass 香港選 2～5 個，AI 讀官方條款產生。
//   Klook 的條款原名是中文商品名（「香港杜莎夫人蠟像館門票」），別名照抄才對得到。
//   全包票「14 天內任選 N 天」與 purse value 用契約 v3.20（決定 55、56，Camilla 選乙）。
// 門票：照釜山的做法，只收通票涵蓋、又查得到景點官網價的 6 個。挪亞方舟、大富翁夢想世界官網找不到價格，先不收
//   （收進來只能用代理商價，不是官方）。Legend Heroes Park 在澳門路氹，不屬於香港。
// 一個景點只放一種票，看不出通票給哪種就放便宜的（通票省的錢少算一點，保守，CLAUDE.md 規則 3）。
// ==========================================

/** 查各景點官網的時間（2026-12-09 台灣下午） */
const CHECKED = "2026-12-09T07:50:00Z";

function official(source_name: string, source_url: string): Provenance {
  return { source_name, source_url, fetched_at: CHECKED, is_official: true };
}

export const HONGKONG_DATA: CityData = {
  locationInfo: {
    cityName: "香港",
    countryName: "中國香港",
    countryCode: "HK",
    currencyCode: "HKD",
    currencySymbol: "HK$",
    utcOffsetMinutes: 480,
    // 香港的大眾運輸 Google 查得到，不用 NAVITIME
    routeProvider: "google",
  },
  // 單程填電車成人八達通 HK$3.3（最便宜的一種）。港鐵遊客一日通是交通票：單程填低，它只會看起來比較不划算，是保守的方向
  singleRideFare: 3.3,
  cities: [
    { cityName: "香港", center: { lat: 22.2988, lng: 114.1722 }, hub: { name: "香港站", lat: 22.2849, lng: 114.1581 }, singleRideFare: 3.3 },
  ],
  hubs: [
    { id: "HKG", name: "香港國際機場", lat: 22.308, lng: 113.9185 },
    { id: "HK_STN", name: "香港站", lat: 22.2849, lng: 114.1581 },
    { id: "TST_STN", name: "尖沙咀站", lat: 22.2975, lng: 114.1722 },
  ],
  // 別名：Go City 條款寫英文原名，名稱比對要正規化後完全相同才算，所以條款原名一定要放
  attractions: [
    {
      id: "attr_HKG_001", googlePlaceIds: ["ChIJlaxMVqXiAzQRYAIkJvyTITw", "ChIJ4SnpOvRYATQRIu8FxYC5wW0", "ChIJkb1YJrviAzQRkYSVuDQ3QWY"], name: "昂坪 360 纜車", aliases: ["Ngong Ping 360: Cable Car & Ngong Ping Village Experiences", "昂坪360纜車門票", "Ngong Ping 360", "昂坪360"], cityName: "香港", isPopular: true,
      description: "東涌到昂坪（天壇大佛）的纜車。",
      officialWebsite: "https://www.np360.com.hk/",
      location: { lat: 22.2893, lng: 113.9416 },
      // 官網來回：標準車廂 HK$295、水晶車廂 HK$365、一程水晶一程標準 HK$330。看不出通票給哪種，放最便宜的標準車廂
      ticketOptions: [{ id: "tkt_NP360_STANDARD", name: "標準車廂來回 (成人)", price: 295, description: "水晶車廂來回 HK$365；一程水晶一程標準 HK$330。", provenance: official("昂坪 360 官網纜車票價", "https://www.np360.com.hk/en/tickets-promotions/tickets-tours/cable-car-tickets/"), flags: [] }],
    },
    {
      id: "attr_HKG_002", googlePlaceIds: ["ChIJx_WyiXMABDQRJnFIJdc19Kw"], name: "山頂纜車＋凌霄閣摩天台 428", aliases: ["Peak Tram Special Combo (Peak Tram & Sky Terrace 428)", "香港太平山頂纜車車票", "Peak Tram", "The Peak Tram", "山頂纜車"], cityName: "香港", isPopular: true,
      description: "花園道搭纜車上太平山頂，加凌霄閣頂樓觀景台。",
      officialWebsite: "https://www.thepeak.com.hk/",
      location: { lat: 22.278, lng: 114.1593 },
      ticketOptions: [{ id: "tkt_PEAK_TRAM_COMBO", name: "纜車來回＋摩天台 (成人)", price: 182, description: "只搭纜車來回 HK$116；摩天台單獨 HK$80。", provenance: official("山頂纜車官網票價", "https://www.thepeak.com.hk/en/node/69"), flags: [] }],
    },
    {
      id: "attr_HKG_003", googlePlaceIds: ["ChIJZcvy3piqBjQRpPH7HYUzUo4"], name: "海洋公園", aliases: ["Ocean Park Hong Kong", "Ocean Park"], cityName: "香港", isPopular: true,
      description: "南區的主題樂園與水族館。",
      officialWebsite: "https://www.oceanpark.com.hk/",
      location: { lat: 22.2486, lng: 114.1745 },
      ticketOptions: [{ id: "tkt_OCEAN_PARK", name: "一日入場 (成人 12 歲以上)", price: 538, provenance: official("海洋公園官網門票", "https://cdn.oceanpark.com.hk/en/tickets-and-offers"), flags: [] }],
    },
    {
      id: "attr_HKG_004", googlePlaceIds: ["ChIJ7U59iXMABDQR52es-GT2dGY"], name: "杜莎夫人蠟像館", aliases: ["Madame Tussauds Hong Kong", "香港杜莎夫人蠟像館門票", "Madame Tussauds"], cityName: "香港",
      description: "山頂凌霄閣裡的蠟像館。",
      officialWebsite: "https://www.madametussauds.com/hong-kong/en/",
      location: { lat: 22.2711, lng: 114.1499 },
      ticketOptions: [{ id: "tkt_MADAME_TUSSAUDS_HK", name: "標準入場 (成人)", price: 300, description: "官網線上價；官網沒有列現場價。", provenance: official("杜莎夫人蠟像館官網門票", "https://www.madametussauds.com/hong-kong/en/tickets-offers"), flags: [] }],
    },
    {
      id: "attr_HKG_005", googlePlaceIds: ["ChIJYybr9GEABDQRgapbcPD2Gq8"], name: "香港海事博物館", aliases: ["Hong Kong Maritime Museum"], cityName: "香港",
      description: "中環 8 號碼頭的海事博物館。",
      officialWebsite: "https://hkmaritimemuseum.org/",
      location: { lat: 22.287, lng: 114.1617 },
      ticketOptions: [{ id: "tkt_HK_MARITIME", name: "入場 (成人)", price: 30, provenance: official("香港海事博物館官網票價", "https://hkmaritimemuseum.org/ticket-and-visits"), flags: [] }],
    },
    {
      id: "attr_HKG_006", googlePlaceIds: ["ChIJSZ7XM7wBBDQRUHS7ta7_qt0"], name: "LEGOLAND Discovery Centre 香港", aliases: ["LEGOLAND® Discovery Centre Hong Kong", "香港樂高®探索中心Legoland門票", "LEGOLAND Discovery Centre Hong Kong"], cityName: "香港",
      description: "尖沙咀 K11 MUSEA 地庫的樂高室內樂園。",
      officialWebsite: "https://www.legolanddiscoverycentre.com/hong-kong/en",
      location: { lat: 22.2946, lng: 114.1747 },
      // 現場 HK$240、事先訂 HK$199 起：放較低的事先訂價（保守）
      ticketOptions: [{ id: "tkt_LEGOLAND_DC_HK", name: "一般入場 (每人)", price: 199, description: "事先訂票起價；當天現場 HK$240。", provenance: official("LEGOLAND Discovery Centre 香港官網票價", "https://www.legolanddiscoverycentre.com/hong-kong/en/tickets-passes"), flags: [] }],
    },
  ],
  passes: [
    GOCITY_HK_AI1, GOCITY_HK_AI2, GOCITY_HK_AI3, GOCITY_HK_AI4, GOCITY_HK_AI5, GOCITY_HK_AI6, GOCITY_HK_AI7,
    GOCITY_HK_EX3, GOCITY_HK_EX4, GOCITY_HK_EX5, GOCITY_HK_EX6, GOCITY_HK_EX7,
    GOCITY_HK_ES, MTR_TOURIST_DAY_PASS,
    // Klook Pass 香港：價格用零售價（Camilla 12-09 選甲：折扣常變，用原價寧可低估）
    KLOOK_PASS_HK_2, KLOOK_PASS_HK_3, KLOOK_PASS_HK_4, KLOOK_PASS_HK_5,
  ],
};
