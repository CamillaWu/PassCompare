import { INTERRAIL_BNL, INTERRAIL_GLOBAL } from "./interrail";
import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { AMSTERDAM_REGION_TICKET_1D } from "./extracted/amsterdam-region-ticket-1d";
import { AMSTERDAM_REGION_TICKET_2D } from "./extracted/amsterdam-region-ticket-2d";
import { AMSTERDAM_REGION_TICKET_3D } from "./extracted/amsterdam-region-ticket-3d";
import { AMSTERDAM_TRAVEL_TICKET_1D } from "./extracted/amsterdam-travel-ticket-1d";
import { AMSTERDAM_TRAVEL_TICKET_2D } from "./extracted/amsterdam-travel-ticket-2d";
import { AMSTERDAM_TRAVEL_TICKET_3D } from "./extracted/amsterdam-travel-ticket-3d";
import { GVB_DAY } from "./extracted/gvb-day";
import { GVB_MULTI_2D } from "./extracted/gvb-multi-2d";
import { GVB_MULTI_3D } from "./extracted/gvb-multi-3d";
import { GVB_MULTI_4D } from "./extracted/gvb-multi-4d";
import { GVB_MULTI_5D } from "./extracted/gvb-multi-5d";
import { GVB_MULTI_6D } from "./extracted/gvb-multi-6d";
import { GVB_MULTI_7D } from "./extracted/gvb-multi-7d";
import { IAMSTERDAM_EXPLORER_3 } from "./extracted/iamsterdam-explorer-3";
import { IAMSTERDAM_EXPLORER_5 } from "./extracted/iamsterdam-explorer-5";
import { IAMSTERDAM_EXPLORER_7 } from "./extracted/iamsterdam-explorer-7";
import { IAMSTERDAM_TOTAL_1D } from "./extracted/iamsterdam-total-1d";
import { IAMSTERDAM_TOTAL_2D } from "./extracted/iamsterdam-total-2d";
import { IAMSTERDAM_TOTAL_3D } from "./extracted/iamsterdam-total-3d";
import { IAMSTERDAM_TOTAL_4D } from "./extracted/iamsterdam-total-4d";
import { IAMSTERDAM_TOTAL_5D } from "./extracted/iamsterdam-total-5d";

// ==========================================
// 阿姆斯特丹
//
// 2026-12-10 照下一批熱門地區的規則挑官方票（PRD 4.2 阿姆斯特丹巴塞隆納那列）。路線用 Google（跟巴黎同一套）。
// 通票 21 張（I amsterdam City Card Total Experience 1～5 日、Explorer 3／5／7 項、GVB 1～7 日、
// Amsterdam Travel Ticket 與 Amsterdam & Region Travel Ticket 1～3 日）都由對話中的 Claude 讀官方原文
//（程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66）。2026-12-16 接上網站，API 盲讀核對另跑（批次）。
// 景點門票由 Claude 2026-12-16 查官網成人全價；官網已公布 2027 價的用 2027 價（交通票也用 2027 價，旅客多半明年才去），
// 2026 價寫在 description。每筆出處寫在 provenance。
//
// 已知的限制：
//  - 梵谷美術館、安妮之家、海尼根體驗館不在任何一張通票裡（I amsterdam FAQ 明寫梵谷、安妮之家不含）：放進來是讓使用者看得到要另外買
//  - 國家博物館持卡也要預約時段（官網 FAQ：所有人都要訂入場時間）。照算，描述提醒
//  - 運河遊船、腳踏車租借：Total Experience 各含一次、店家很多，景點清單先不放（名稱對不到單一店家）
//  - 時區只能填一個固定值：填夏令時間 +2（旅遊旺季），冬天 +1 查班表會差一小時（跟巴黎一樣）
// ==========================================

/** 景點門票查官網的時間（2026-12-16，台灣凌晨） */
const CHECKED = "2026-12-15T19:30:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

export const AMSTERDAM_DATA: CityData = {
  locationInfo: {
    cityName: "阿姆斯特丹",
    countryName: "荷蘭",
    countryCode: "NL",
    currencyCode: "EUR",
    currencySymbol: "€",
    // 夏令時間（UTC+2），理由同巴黎
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // GVB 1 小時票 2027 年 €3.70（GVB 2026／2027 票價表原文）。電車、公車、地鐵一小時內可轉乘
  singleRideFare: 3.7,
  cities: [
    { cityName: "阿姆斯特丹", center: { lat: 52.3676, lng: 4.9041 }, hub: { name: "阿姆斯特丹中央車站", lat: 52.3791, lng: 4.9003 }, singleRideFare: 3.7 },
  ],
  hubs: [
    { id: "AMS", name: "史基浦機場", lat: 52.3105, lng: 4.7683 },
    { id: "AMS_CENTRAAL", name: "阿姆斯特丹中央車站", lat: 52.3791, lng: 4.9003 },
  ],
  // 別名：I amsterdam 免費清單用官網活動標題（「Stedelijk Museum - Modern and Contemporary Art and Design」），
  // 名稱比對要正規化後完全相同才算，所以把條款看得到的寫法放進來（規則 4：對應在這裡做，不叫讀條款的 AI 判斷）
  attractions: [
    {
      id: "attr_AMS_001", googlePlaceIds: ["ChIJ5Ra7we4JxkcRhYVAaq5zQ9U"], name: "國家博物館 (Rijksmuseum)", aliases: ["Rijksmuseum", "荷蘭國家博物館", "阿姆斯特丹國家博物館"], cityName: "阿姆斯特丹", isPopular: true,
      description: "林布蘭《夜巡》、維梅爾。所有人都要先訂入場時間（持 City Card 也要）。",
      officialWebsite: "https://www.rijksmuseum.nl/",
      location: { lat: 52.36, lng: 4.8852 },
      ticketOptions: [{ id: "tkt_RIJKS", name: "入館 (成人)", price: 26.5, description: "2027 年 €26.50（2026 年 €25）。18 歲以下免費。要訂入場時間。", buyUrl: "https://www.rijksmuseum.nl/en/tickets", provenance: off("Rijksmuseum 官方", "https://www.rijksmuseum.nl/en/general-information/opening-hours-and-prices"), flags: [] }],
    },
    {
      id: "attr_AMS_002", googlePlaceIds: ["ChIJX1rTlu8JxkcRGsV8-a4oKMI"], name: "梵谷美術館 (Van Gogh Museum)", aliases: ["Van Gogh Museum", "梵高美術館", "梵谷博物館"], cityName: "阿姆斯特丹", isPopular: true,
      description: "不在任何一張通票裡（I amsterdam City Card 官網明寫不含）。只能線上預約時段。",
      officialWebsite: "https://www.vangoghmuseum.nl/",
      location: { lat: 52.3584, lng: 4.8811 },
      ticketOptions: [{ id: "tkt_VANGOGH", name: "入館 (成人)", price: 25, description: "官方售票頁「From €25.00」。18 歲以下免費。只能線上預約。", buyUrl: "https://tickets.vangoghmuseum.nl/en/tickets", provenance: off("Van Gogh Museum 官方售票", "https://tickets.vangoghmuseum.nl/en/tickets"), flags: [] }],
    },
    {
      id: "attr_AMS_003", googlePlaceIds: ["ChIJSRE-IcUJxkcRCltjPmVdmtQ"], name: "安妮之家 (Anne Frank Huis)", aliases: ["Anne Frank House", "Anne Frank Huis", "安妮法蘭克之家"], cityName: "阿姆斯特丹", isPopular: true,
      description: "不在任何一張通票裡（I amsterdam City Card 官網明寫不含）。只能線上買、通常幾週前就賣完。",
      officialWebsite: "https://www.annefrank.org/",
      location: { lat: 52.3752, lng: 4.884 },
      ticketOptions: [{ id: "tkt_ANNEFRANK", name: "入館 (成人)", price: 17, description: "2027 年 €17（含 €1 訂票手續費；2026 年 €16.50）。只能線上買。", buyUrl: "https://www.annefrank.org/en/museum/tickets/", provenance: off("Anne Frank Huis 官方", "https://www.annefrank.org/en/museum/tickets/"), flags: [] }],
    },
    {
      id: "attr_AMS_004", googlePlaceIds: ["ChIJKzDpZ-UJxkcR6tvKHK2aPOw"], name: "市立博物館 (Stedelijk Museum)", aliases: ["Stedelijk Museum", "Stedelijk Museum Amsterdam", "Stedelijk Museum - Modern and Contemporary Art and Design", "阿姆斯特丹市立現代美術館"], cityName: "阿姆斯特丹",
      description: "現代與當代藝術、設計。",
      officialWebsite: "https://www.stedelijk.nl/",
      location: { lat: 52.358, lng: 4.8798 },
      ticketOptions: [{ id: "tkt_STEDELIJK", name: "入館 (成人)", price: 22.5, provenance: off("Stedelijk Museum 官方", "https://www.stedelijk.nl/en/visit"), flags: [] }],
    },
    {
      id: "attr_AMS_005", googlePlaceIds: ["ChIJNR35jYUJxkcRALmB_1MbY54"], name: "林布蘭故居 (Rembrandthuis)", aliases: ["Rembrandt House Museum", "Museum Het Rembrandthuis", "Rembrandthuis", "林布蘭之家"], cityName: "阿姆斯特丹",
      description: "林布蘭住了近 20 年的房子與畫室。",
      officialWebsite: "https://www.rembrandthuis.nl/",
      location: { lat: 52.3694, lng: 4.9012 },
      ticketOptions: [{ id: "tkt_REMBRANDTHUIS", name: "入館 (成人)", price: 24.5, description: "2027 年 €24.50（2026 年 €23.50）。", provenance: off("Museum Het Rembrandthuis 官方", "https://www.rembrandthuis.nl/en/plan-your-visit/visitor-information/opening-hours-fees/"), flags: [] }],
    },
    {
      id: "attr_AMS_006", googlePlaceIds: ["ChIJm7tV_qQJxkcRvM4CYqK9SMc"], name: "NEMO 科學博物館 (NEMO Science Museum)", aliases: ["NEMO Science Museum", "NEMO", "NEMO 科學中心"], cityName: "阿姆斯特丹",
      description: "親子科學館，屋頂廣場免費。",
      officialWebsite: "https://www.nemosciencemuseum.nl/",
      location: { lat: 52.3738, lng: 4.9123 },
      ticketOptions: [{ id: "tkt_NEMO", name: "入館 (4 歲以上同價)", price: 17.5, provenance: off("NEMO Science Museum 官方售票", "https://tickets.nemosciencemuseum.nl/en/date"), flags: [] }],
    },
    {
      id: "attr_AMS_007", googlePlaceIds: ["ChIJX-2rTqEJxkcRhjlIZp4bqFk"], name: "國家海事博物館 (Het Scheepvaartmuseum)", aliases: ["The National Maritime Museum", "Het Scheepvaartmuseum", "National Maritime Museum", "荷蘭海事博物館"], cityName: "阿姆斯特丹",
      description: "東印度公司復刻帆船。",
      officialWebsite: "https://www.hetscheepvaartmuseum.com/",
      location: { lat: 52.3716, lng: 4.9152 },
      ticketOptions: [{ id: "tkt_SCHEEPVAART", name: "入館 (成人)", price: 20, provenance: off("Het Scheepvaartmuseum 官方", "https://hetscheepvaartmuseum.com/visit/opening-hours-and-admission"), flags: [] }],
    },
    {
      id: "attr_AMS_008", googlePlaceIds: ["ChIJYQCs26EJxkcRPUqKm3hTaA4"], name: "ARTIS 動物園 (ARTIS)", aliases: ["ARTIS-Park", "ARTIS", "Artis Royal Zoo", "ARTIS Zoo", "阿提斯動物園"], cityName: "阿姆斯特丹",
      description: "市中心的老動物園。",
      officialWebsite: "https://www.artis.nl/",
      location: { lat: 52.3664, lng: 4.9165 },
      // 線上票是浮動價（官網「from €29,50」），用櫃台價：促銷與浮動價一律用原價（PRD 4.2）
      ticketOptions: [{ id: "tkt_ARTIS", name: "入園 (13 歲以上)", price: 32.5, description: "櫃台價 €32.50；線上浮動價 €29.50 起。", buyUrl: "https://www.artis.nl/en/plan-your-visit", provenance: off("ARTIS 官方", "https://artis.nl/en/plan-your-visit"), flags: [] }],
    },
    {
      id: "attr_AMS_009", googlePlaceIds: ["ChIJSxklPO0JxkcRCqxBkavK008"], name: "海尼根體驗館 (Heineken Experience)", aliases: ["Heineken Experience", "海尼根博物館"], cityName: "阿姆斯特丹", isPopular: true,
      description: "不在任何一張通票裡（I amsterdam 只有折扣，比價沒算進去）。",
      officialWebsite: "https://www.heinekenexperience.com/",
      location: { lat: 52.3578, lng: 4.8918 },
      ticketOptions: [{ id: "tkt_HEINEKEN", name: "Heineken Tour (成人)", price: 24.95, provenance: off("Heineken Experience 官方", "https://heinekenexperience.com/en/discover-our-tours/heineken-tour"), flags: [] }],
    },
  ],
  passes: [GVB_DAY, GVB_MULTI_2D, GVB_MULTI_3D, GVB_MULTI_4D, GVB_MULTI_5D, GVB_MULTI_6D, GVB_MULTI_7D,
    AMSTERDAM_TRAVEL_TICKET_1D, AMSTERDAM_TRAVEL_TICKET_2D, AMSTERDAM_TRAVEL_TICKET_3D,
    AMSTERDAM_REGION_TICKET_1D, AMSTERDAM_REGION_TICKET_2D, AMSTERDAM_REGION_TICKET_3D,
    IAMSTERDAM_TOTAL_1D, IAMSTERDAM_TOTAL_2D, IAMSTERDAM_TOTAL_3D, IAMSTERDAM_TOTAL_4D, IAMSTERDAM_TOTAL_5D,
    IAMSTERDAM_EXPLORER_3, IAMSTERDAM_EXPLORER_5, IAMSTERDAM_EXPLORER_7,
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_BNL, ...INTERRAIL_GLOBAL,
  ],
};
