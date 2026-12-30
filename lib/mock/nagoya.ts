import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { ALPINE_TAKAYAMA } from "./extracted/alpine-takayama";
import { TAKAYAMA_HOKURIKU } from "./extracted/takayama-hokuriku";
import { ISE_KUMANO } from "./extracted/ise-kumano";
import { JAPAN_RAIL_PASS_7 } from "./extracted/japan-rail-pass-7";
import { NAGOYA_HANDWRITTEN, TAKAYAMA_HANDWRITTEN } from "./nagoya-transport";
import { NAGOYA_SIGHTSEEING_PASS } from "./extracted/nagoya-sightseeing-pass";
import { HIDA_AREA_FREE_BUS } from "./extracted/hida-area-free-bus";
import { NOHI_TAKAYAMA_SHINHOTAKA_2DAY } from "./extracted/nohi-takayama-shinhotaka-2day";
import { NOHI_OKUHIDA_VALUE } from "./extracted/nohi-okuhida-value";

// ==========================================
// 名古屋＋高山＋奧飛驒（新穗高）
//
// 2026-12-10 Camilla 選乙＝高山加奧飛驒（新穗高纜車）（PRD 4.2）。路線：日本用 NAVITIME（跟北海道、福岡一樣）。
// 通票：8 張由對話中的 Claude（Sonnet 5.5）讀官方條款（這區 4 張：NAGOYA Sightseeing Pass、JR 東海飛驒區域自由券、
//   濃飛高山＆新穗高 2 日、奧飛驒まるごとバリューきっぷ；程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66），
//   名古屋市交通局 4 張＋Me-guru＋名鐵全線＋濃飛高山市內 2 日手寫（nagoya-transport.ts），
//   大範圍固定清單已讀好的阿爾卑斯高山松本、JR 高山北陸一起比。
// 門票：只收對過各景點自己官網的價（2026-12-11 查，vault《03 驗證/對照表/【對照表】比價王：名古屋熊本門票價格》）。
//   NAGOYA Sightseeing Pass 14 處設施裡，挑旅客最常去的 6 處放門票；別名放條款原名，名稱比對才對得到。
// 座標：Claude 依地圖估的位置，跟福岡一樣，之後用 Google 地點對一次。
// ==========================================

/** 景點門票查官網的時間（2026-12-11） */
const CHECKED = "2026-12-11T10:00:00Z";

function official(name: string, url: string): Provenance {
  return { source_name: `${name} 官網`, source_url: url, fetched_at: CHECKED, is_official: true };
}

export const NAGOYA_DATA: CityData = {
  locationInfo: {
    cityName: "名古屋高山",
    countryName: "日本",
    countryCode: "JP",
    currencyCode: "JPY",
    currencySymbol: "¥",
    utcOffsetMinutes: 540,
    routeProvider: "navitime",
  },
  // 每趟估算用：名古屋市營地下鐵、市巴士的起跳價 ¥210（名古屋市交通局）。
  // 高山、奧飛驒是濃飛巴士，沒有查起跳價，先用同一個數字；估低只會讓交通票看起來比較不划算（保守，CLAUDE.md 規則 3）
  singleRideFare: 210,
  cities: [
    { cityName: "名古屋", center: { lat: 35.1709, lng: 136.8815 }, hub: { name: "名古屋站", lat: 35.1709, lng: 136.8815 }, singleRideFare: 210 },
    { cityName: "高山", center: { lat: 36.1408, lng: 137.2517 }, hub: { name: "高山站", lat: 36.1410, lng: 137.2512 }, singleRideFare: 210 },
    // 奧飛驒溫泉鄉（平湯、新穗高）：中心放在兩地中間，30 公里內都歸這區
    { cityName: "奧飛驒", center: { lat: 36.2400, lng: 137.5650 }, hub: { name: "平湯巴士總站", lat: 36.1873, lng: 137.5606 }, singleRideFare: 210 },
  ],
  hubs: [
    { id: "NGO", name: "中部國際機場", lat: 34.8584, lng: 136.8054 },
    { id: "NAGOYA_STN", name: "名古屋站", lat: 35.1709, lng: 136.8815 },
    { id: "TAKAYAMA_STN", name: "高山站（濃飛巴士中心）", lat: 36.1410, lng: 137.2512 },
    { id: "HIRAYU_BT", name: "平湯巴士總站", lat: 36.1873, lng: 137.5606 },
    { id: "SHINHOTAKA", name: "新穗高溫泉（纜車站）", lat: 36.2866, lng: 137.5735 },
  ],
  attractions: [
    {
      id: "attr_NGO_001", googlePlaceIds: ["ChIJse-wx8t2A2ARd6Z1knjp07k"], name: "名古屋城 (Nagoya Castle)", aliases: ["Nagoya Castle", "名古屋城"], cityName: "名古屋", isPopular: true,
      description: "本丸御殿與庭園；天守閣木造復原工程中不開放。",
      officialWebsite: "https://www.nagoyajo.city.nagoya.jp/",
      location: { lat: 35.1856, lng: 136.8992 },
      // 官網：令和 8 年（2026）10 月 1 日起觀覽料改價，大人個人 ¥1,000
      ticketOptions: [{ id: "tkt_NAGOYA_CASTLE", name: "觀覽券 (大人)", price: 1000, provenance: official("名古屋城", "https://www.nagoyajo.city.nagoya.jp/info/fee"), flags: [] }],
    },
    {
      id: "attr_NGO_002", googlePlaceIds: ["ChIJsyTJ06B5A2ARvt6FJ9xiqaE"], name: "名古屋港水族館 (Port of Nagoya Public Aquarium)", aliases: ["Nagoya Port Aquarium", "Port of Nagoya Public Aquarium", "名古屋港水族館"], cityName: "名古屋", isPopular: true,
      description: "名古屋港的大型水族館，有虎鯨、海豚表演。",
      officialWebsite: "https://nagoyaaqua.jp/",
      location: { lat: 35.0908, lng: 136.8783 },
      ticketOptions: [{ id: "tkt_NAGOYA_AQUARIUM", name: "入館 (大人)", price: 2030, provenance: official("名古屋港水族館", "https://nagoyaaqua.jp/guide/fee/"), flags: [] }],
    },
    {
      id: "attr_NGO_003", googlePlaceIds: ["ChIJ9W5bFM94A2ARkrOUnGq06Ew"], name: "磁浮鐵道館 (SCMAGLEV and Railway Park)", aliases: ["SCMAGLEV and Railway Park", "リニア・鉄道館", "磁浮鐵道館"], cityName: "名古屋", isPopular: true,
      description: "JR 東海的鐵道博物館，金城埠頭站旁。",
      officialWebsite: "https://museum.jr-central.co.jp/",
      location: { lat: 35.0466, lng: 136.8517 },
      ticketOptions: [{ id: "tkt_SCMAGLEV", name: "入館 (大人)", price: 1200, provenance: official("リニア・鉄道館", "https://museum.jr-central.co.jp/facilities/index.html"), flags: [] }],
    },
    {
      id: "attr_NGO_004", googlePlaceIds: ["ChIJt7ZD20plA2ARbRV7VnfVBnA"], name: "東山動植物園 (Higashiyama Zoo and Botanical Gardens)", aliases: ["Higashiyama Zoo and Botanical Gardens", "東山動植物園", "東山動物園"], cityName: "名古屋", isPopular: true,
      description: "動物園與植物園共用一張票；東山天空塔另收（共通券 ¥880）。",
      officialWebsite: "https://www.higashiyama.city.nagoya.jp/",
      location: { lat: 35.1567, lng: 136.9757 },
      ticketOptions: [{ id: "tkt_HIGASHIYAMA_ZOO", name: "觀覽券 (大人)", price: 800, description: "含動物園與植物園，不含東山天空塔。", provenance: official("東山動植物園", "https://www.higashiyama.city.nagoya.jp/01_annai/01_01kaien"), flags: [] }],
    },
    {
      id: "attr_NGO_005", googlePlaceIds: ["ChIJRQSoYtZwA2ARwpz475VYYeo"], name: "中部電力 MIRAI TOWER (Chubu Electric Power MIRAI TOWER)", aliases: ["Chubu Electric Power MIRAI TOWER", "MIRAI TOWER", "名古屋テレビ塔", "名古屋電視塔"], cityName: "名古屋", isPopular: true,
      description: "榮的舊名古屋電視塔展望台。",
      officialWebsite: "https://www.nagoya-tv-tower.co.jp/",
      location: { lat: 35.1723, lng: 136.9083 },
      ticketOptions: [{ id: "tkt_MIRAI_TOWER", name: "展望台 (大人)", price: 1300, provenance: official("中部電力 MIRAI TOWER", "https://www.nagoya-tv-tower.co.jp/fee/"), flags: [] }],
    },
    {
      id: "attr_NGO_006", googlePlaceIds: ["ChIJp-eMF_1wA2ARC_ohxjLyXbY"], name: "德川美術館 (Tokugawa Art Museum)", aliases: ["Tokugawa Art Museum", "徳川美術館"], cityName: "名古屋",
      description: "尾張德川家的收藏，與蓬左文庫共用一張票。",
      officialWebsite: "https://www.tokugawa-art-museum.jp/",
      location: { lat: 35.1858, lng: 136.9336 },
      // 跟德川美術館相連、共用一張票
      includedValidDays: 1,
      includedPlaces: [
        { id: "hosa", name: "蓬左文庫 (Hosa Library)", aliases: ["名古屋市蓬左文庫", "Hosa Bunko"] },
      ],
      ticketOptions: [{ id: "tkt_TOKUGAWA_ART", name: "觀覽券 (一般)", price: 2000, description: "含蓬左文庫。", provenance: official("德川美術館", "https://www.tokugawa-art-museum.jp/visit/"), flags: [] }],
    },
    {
      id: "attr_TKY_001", googlePlaceIds: ["ChIJj29EXtm6AmAR4ZH1chH39Zg"], name: "高山陣屋 (Takayama Jinya)", aliases: ["Takayama Jinya", "高山陣屋"], cityName: "高山", isPopular: true,
      description: "江戶時代的代官所，日本唯一留存的郡代役所建築。",
      officialWebsite: "https://jinya.gifu.jp/",
      location: { lat: 36.1393, lng: 137.2572 },
      // 官網公告 2026-04-01 起改定入場料，個人 ¥500
      ticketOptions: [{ id: "tkt_TAKAYAMA_JINYA", name: "入場 (個人)", price: 500, provenance: official("高山陣屋", "https://jinya.gifu.jp/guide/info/"), flags: [] }],
    },
    {
      id: "attr_OKH_001", googlePlaceIds: ["ChIJLUAe875PHWARkR1e5ffwR9k"], name: "新穗高纜車 (Shinhotaka Ropeway)", aliases: ["Shinhotaka Ropeway", "Shin-Hotaka Ropeway", "新穂高ロープウェイ", "新穗高空中纜車"], cityName: "奧飛驒", isPopular: true,
      description: "第 1、第 2 纜車接駁到西穗高口站（海拔 2,156 公尺）的展望台。",
      officialWebsite: "https://shinhotaka-ropeway.jp/",
      location: { lat: 36.2866, lng: 137.5735 },
      // 新穗高溫泉站～西穗高口站全程來回 ¥3,800（官網運賃表沒寫改價日期）
      ticketOptions: [{ id: "tkt_SHINHOTAKA_ROPEWAY", name: "全程來回 (大人)", price: 3800, description: "新穗高溫泉站～西穗高口站；單程 ¥2,400。", provenance: official("新穗高纜車", "https://shinhotaka-ropeway.jp/price/"), flags: [] }],
    },
  ],
  passes: [
    ...NAGOYA_HANDWRITTEN, ...TAKAYAMA_HANDWRITTEN,
    NAGOYA_SIGHTSEEING_PASS,
    // 三段停用期間只寫在條款的排除項目，引擎看不到（2026-12-31 補）。寫成「能用的日期」是因為契約只有這種寫法；
    // 沒填出發日期時不會被標成最省錢（規則 4.15）
    { ...HIDA_AREA_FREE_BUS, usableOn: { extraDateRanges: [{ start: "01-07", end: "04-26" }, { start: "05-07", end: "08-09" }, { start: "08-20", end: "12-27" }] } }, NOHI_TAKAYAMA_SHINHOTAKA_2DAY, NOHI_OKUHIDA_VALUE,
    ALPINE_TAKAYAMA, TAKAYAMA_HOKURIKU,
    // 2026-12-16 區域型通票補缺口：伊勢熊野和歌山是從名古屋出發的票，原本只掛在關西；JR Pass 全國都能用
    ISE_KUMANO, JAPAN_RAIL_PASS_7,
  ],
};
