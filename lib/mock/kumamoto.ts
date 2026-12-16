import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { KUMAMOTO_HANDWRITTEN } from "./kumamoto-transport";
import { WAKUWAKU_1DAY_1 } from "./extracted/wakuwaku-1day-1";
import { WAKUWAKU_1DAY_KENAI } from "./extracted/wakuwaku-1day-kenai";
import { JR_KYUSHU_SOUTH_3 } from "./extracted/jr-kyushu-south-3";
import { SUNQ_SOUTH_3 } from "./extracted/sunq-south-3";
import { FUKUOKA_JR_KYUSHU_NORTH_3 } from "./extracted/fukuoka-jr-kyushu-north-3";
import { FUKUOKA_JR_KYUSHU_NORTH_5 } from "./extracted/fukuoka-jr-kyushu-north-5";
import { FUKUOKA_SUNQ_NORTH_2 } from "./extracted/fukuoka-sunq-north-2";
import { FUKUOKA_SUNQ_NORTH_3 } from "./extracted/fukuoka-sunq-north-3";
import { SSNK } from "./extracted/ssnk";
import { JAPAN_RAIL_PASS_7 } from "./extracted/japan-rail-pass-7";
import { JR_KYUSHU_ALL_3 } from "./extracted/jr-kyushu-all-3";
import { JR_KYUSHU_ALL_5 } from "./extracted/jr-kyushu-all-5";
import { JR_KYUSHU_ALL_7 } from "./extracted/jr-kyushu-all-7";

// ==========================================
// 熊本＋阿蘇
//
// 2026-12-10 新地區（下一批熱門地區 #6，PRD 4.2）。路線：日本用 NAVITIME。
// 通票：4 張由對話中的 Claude（Sonnet 5.5）讀官方條款（わくわく1dayパス 區間①、縣內版、JR 九州南九州 3 日、SUNQ 南部九州 3 日；
//   程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66），熊本市電兩張＋しろめぐりん手寫（kumamoto-transport.ts）。
//   和福岡共用的 JR 九州北部 3／5 日、SUNQ 北部 2／3 日、SSNK（九州新幹線博多～熊本）直接用福岡讀好的檔（12-11 福岡合併後接）。
//   這幾張的 applicableArea 寫的是福岡那批的城市；applicableArea 只管景點涵蓋，這幾張都是交通票，所以不影響熊本的比價。
//   JR 九州全九州、SUNQ 全九州兩區都還沒讀。
// 門票：只收對過各景點自己官網的價（2026-12-11 查，vault《03 驗證/對照表/【對照表】比價王：名古屋熊本門票價格》）。
// 座標：Claude 依地圖估的位置，之後用 Google 地點對一次。
// ==========================================

const CHECKED = "2026-12-11T10:00:00Z";

function official(name: string, url: string): Provenance {
  return { source_name: `${name} 官網`, source_url: url, fetched_at: CHECKED, is_official: true };
}

export const KUMAMOTO_DATA: CityData = {
  locationInfo: {
    cityName: "熊本阿蘇",
    countryName: "日本",
    countryCode: "JP",
    currencyCode: "JPY",
    currencySymbol: "¥",
    utcOffsetMinutes: 540,
    routeProvider: "navitime",
  },
  // 每趟估算用：熊本市電均一價。官網核對前先用 ¥170（估低只會讓交通票看起來比較不划算，保守，CLAUDE.md 規則 3）
  singleRideFare: 170,
  cities: [
    { cityName: "熊本", center: { lat: 32.8031, lng: 130.7079 }, hub: { name: "熊本站", lat: 32.7898, lng: 130.6886 }, singleRideFare: 170 },
    { cityName: "阿蘇", center: { lat: 32.9180, lng: 131.0700 }, hub: { name: "阿蘇站", lat: 32.9497, lng: 131.0863 }, singleRideFare: 170 },
  ],
  hubs: [
    { id: "KMJ", name: "阿蘇熊本機場", lat: 32.8373, lng: 130.8551 },
    { id: "KUMAMOTO_STN", name: "熊本站", lat: 32.7898, lng: 130.6886 },
    { id: "SAKURAMACHI_BT", name: "熊本櫻町巴士總站", lat: 32.8013, lng: 130.7037 },
    { id: "ASO_STN", name: "阿蘇站", lat: 32.9497, lng: 131.0863 },
  ],
  attractions: [
    {
      id: "attr_KMJ_001", googlePlaceIds: ["ChIJWco6Ag70QDURMOTNdshmi14"], name: "熊本城 (Kumamoto Castle)", aliases: ["Kumamoto Castle", "熊本城"], cityName: "熊本", isPopular: true,
      description: "天守閣 2021 年修復完成開放；和熊本城博物館わくわく座有共通券。",
      officialWebsite: "https://castle.kumamoto-guide.jp/",
      location: { lat: 32.8063, lng: 130.7058 },
      ticketOptions: [{ id: "tkt_KUMAMOTO_CASTLE", name: "入園 (高校生以上)", price: 800, description: "熊本城＋わくわく座 2 館共通券 ¥850。", provenance: official("熊本城", "https://castle.kumamoto-guide.jp/info/"), flags: [] }],
    },
    {
      id: "attr_KMJ_002", googlePlaceIds: ["ChIJXwNXserzQDURa0oFRXtvugQ"], name: "水前寺成趣園 (Suizenji Jojuen Garden)", aliases: ["Suizenji Jojuen", "Suizenji Garden", "水前寺成趣園", "水前寺公園"], cityName: "熊本", isPopular: true,
      description: "細川家的桃山式迴遊庭園，市電水前寺公園站旁。",
      officialWebsite: "https://www.suizenji.or.jp/",
      location: { lat: 32.7905, lng: 130.7347 },
      ticketOptions: [{ id: "tkt_SUIZENJI", name: "拜觀 (大人)", price: 500, provenance: official("水前寺成趣園", "https://www.suizenji.or.jp/"), flags: [] }],
    },
    {
      id: "attr_ASO_001", googlePlaceIds: ["ChIJGW7MlcbYQDURwE_RxgUfcpY"], name: "阿蘇火山博物館 (Aso Volcano Museum)", aliases: ["Aso Volcano Museum", "阿蘇火山博物館"], cityName: "阿蘇", isPopular: true,
      description: "草千里旁的火山博物館，可看火山口即時影像。",
      officialWebsite: "https://asomuse.jp/",
      location: { lat: 32.8853, lng: 131.0587 },
      ticketOptions: [{ id: "tkt_ASO_VOLCANO_MUSEUM", name: "入館 (中學生以上)", price: 1300, provenance: official("阿蘇火山博物館", "https://asomuse.jp/guide/"), flags: [] }],
    },
  ],
  passes: [
    ...KUMAMOTO_HANDWRITTEN,
    WAKUWAKU_1DAY_1, WAKUWAKU_1DAY_KENAI, JR_KYUSHU_SOUTH_3, SUNQ_SOUTH_3,
    FUKUOKA_JR_KYUSHU_NORTH_3, FUKUOKA_JR_KYUSHU_NORTH_5, FUKUOKA_SUNQ_NORTH_2, FUKUOKA_SUNQ_NORTH_3, SSNK,
    // 2026-12-16 區域型通票補缺口：JR Pass 全國都能用；全九州 3／5／7 日
    JAPAN_RAIL_PASS_7, JR_KYUSHU_ALL_3, JR_KYUSHU_ALL_5, JR_KYUSHU_ALL_7,
  ],
};
