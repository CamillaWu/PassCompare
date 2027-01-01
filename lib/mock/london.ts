import { INTERRAIL_GLOBAL } from "./interrail";
import { PassSchema, type FareCap, type Pass, type Provenance } from "../types/schema";
import type { CityData } from "./data";
import { LONDON_ZONES } from "./london-zones";
import { withLondonClosures } from "./gocity-closures";
import { LONDON_PASS_1D } from "./extracted/london-pass-1d";
import { LONDON_PASS_2D } from "./extracted/london-pass-2d";
import { LONDON_PASS_3D } from "./extracted/london-pass-3d";
import { LONDON_PASS_4D } from "./extracted/london-pass-4d";
import { LONDON_PASS_5D } from "./extracted/london-pass-5d";
import { LONDON_PASS_6D } from "./extracted/london-pass-6d";
import { LONDON_PASS_7D } from "./extracted/london-pass-7d";
import { LONDON_PASS_10D } from "./extracted/london-pass-10d";
import { LONDON_PASS_EXPLORER_2 } from "./extracted/london-pass-explorer-2";
import { LONDON_PASS_EXPLORER_3 } from "./extracted/london-pass-explorer-3";
import { LONDON_PASS_EXPLORER_4 } from "./extracted/london-pass-explorer-4";
import { LONDON_PASS_EXPLORER_5 } from "./extracted/london-pass-explorer-5";
import { LONDON_PASS_EXPLORER_6 } from "./extracted/london-pass-explorer-6";
import { LONDON_PASS_EXPLORER_7 } from "./extracted/london-pass-explorer-7";

// ==========================================
// 倫敦
//
// 2026-12-10 Camilla 選乙＝封頂＋倫敦分區（契約 v3.27，決定 63）；2026-12-11 接上網站。路線用 Google。
// 通票：The London Pass 連續 1～7、10 天（credits 上限）與 Explorer 選 2～7 個，共 14 張，對話中的 Sonnet 讀官網原文（決定 66）。
//   沒有市府觀光卡，比照香港讀品牌官網。不讀 London Pass 非連續版（限量）、Travelcard（7 日跟週封頂同價、一日比日封頂貴）、
//   Merlin、English Heritage、Sightseeing Pass。
// 交通：觀光通票都不含地鐵公車，搭車照 TfL 感應卡算，每天、每週自動封頂（fareCaps），車站分區用 TfL 開放資料（london-zones.ts）。
//   Uber Boat 一日／兩日票手寫（下面），河船不進 TfL 封頂（官網原文）。
// 門票：照香港的做法，只收通票涵蓋、又查得到景點官網價的 8 個。西敏寺、碧堂（The Shard）、倫敦塔橋官網在雲端打不開，先不收。
//   一個景點只放一種票，有線上、現場兩種價放便宜的（通票省的錢少算，保守，CLAUDE.md 規則 3）。
//
// 已知的限制：
//  - 時區只能填一個：填夏令時間 +1（旅遊旺季），冬天查班表會差一小時（跟奧地利、義大利一樣）
//  - 國鐵（National Rail）在分區內也能刷卡封頂，但業者太多，先不放進封頂（整段照付，保守）
//  - 7～9 區有尖峰離峰兩種上限，沒收：搭到 7 區以外的日子不封頂（保守）
//  - 尖峰時段單程比較貴：Google 給的票價是什麼就用什麼，封頂只會往下修
// ==========================================

/** 查景點官網的時間（2026-12-11，台灣晚上） */
const CHECKED = "2026-12-11T13:30:00Z";

/** 過期季節價換新的那次（台灣 2027-01-02 凌晨） */
const CHECKED_2027 = "2027-01-01T19:15:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

// ---- TfL 感應卡封頂（官網 2026-12-10 擷取，原文存 scripts/private/sources/【F8 倫敦】TfL 感應卡封頂規則與 2026 票價）----
const TFL_EV = (quote: string) => ({ sourceId: "tfl", quote });
/** TfL 自己經營或發包的路線。Google 的業者名稱可能是線別或公車公司，都列進別名；對不到的段照付（保守） */
const TFL = {
  nameInTerms: "Transport for London",
  aliases: ["TfL", "London Underground", "Underground", "London Overground", "Elizabeth line", "Elizabeth Line", "DLR", "Docklands Light Railway", "London Trams", "Tramlink", "London Buses",
    "Arriva London", "Go-Ahead London", "London General", "London Central", "Metroline", "Stagecoach London", "RATP Dev Transit London", "First Bus London", "Transport UK London Bus"],
};
const ZONE_CAP_QUOTE = "The adult rate caps are the most you'll pay when using contactless or Oyster to pay as you go across all modes, within the zones you travel in.";
const LONDON_CAPS: FareCap[] = [
  // 只搭公車、電車的日子上限比較低；有搭地鐵就併進分區上限（TfL：caps across all modes）
  { id: "tfl_bus_day", name: "TfL 公車電車每日上限", operators: [TFL], modes: ["bus", "tram"], period: "day", dayStartsAt: "04:30",
    tiers: [{ amount: 5.55 }], evidence: [TFL_EV("Adult | £1.85 | £5.55 | £26.10"), TFL_EV("A daily cap is calculated over 24 hours for pay as you go journeys that start at 04:30 and end on 04:29 the next day.")] },
  // 河船（Uber Boat）不進封頂：modes 不放 ferry。纜車（IFS Cloud Cable Car）原文沒列在上限表，也不放
  { id: "tfl_day", name: "TfL 感應卡每日上限", operators: [TFL], modes: ["subway", "rail", "tram", "bus"], period: "day", dayStartsAt: "04:30",
    tiers: [{ maxZone: 2, amount: 8.9 }, { maxZone: 3, amount: 10.5 }, { maxZone: 4, amount: 12.8 }, { maxZone: 5, amount: 15.3 }, { maxZone: 6, amount: 16.3 }],
    evidence: [TFL_EV(ZONE_CAP_QUOTE), TFL_EV("Zone 1 and 2 | £8.90 | £44.70"), TFL_EV("Zone 1, 2, 3, 4, 5 and 6 | £16.30 | £81.60")] },
  { id: "tfl_bus_week", name: "TfL 公車電車每週上限", operators: [TFL], modes: ["bus", "tram"], period: "calendar_week",
    tiers: [{ amount: 26.1 }], evidence: [TFL_EV("Adult | £1.85 | £5.55 | £26.10")] },
  { id: "tfl_week", name: "TfL 感應卡每週上限（週一～週日）", operators: [TFL], modes: ["subway", "rail", "tram", "bus"], period: "calendar_week",
    tiers: [{ maxZone: 2, amount: 44.7 }, { maxZone: 3, amount: 52.5 }, { maxZone: 4, amount: 64.2 }, { maxZone: 5, amount: 76.4 }, { maxZone: 6, amount: 81.6 }],
    evidence: [TFL_EV("A weekly cap limits how much you pay for all your journeys in a fixed Monday to Sunday period."), TFL_EV("Zone 1 and 2 | £8.90 | £44.70")] },
];

// ---- Uber Boat by Thames Clippers 一日、兩日票（手寫，2026-12-10 讀條款串決定不讀、手寫）----
// 為什麼手寫：規則只有一句「全部碼頭一整天無限搭」，官網原文已存，不值得跑讀條款。
// 價格用官網線上價（碼頭現場 1 日 £32.60、2 日現場不賣），跟 London Pass 都用線上價一致。
// 「一日」原文 all-day travel，當日曆日；「兩日」原文只寫 2-day option，當連續 2 個日曆日
const UBER_BOAT_URL = "https://www.thamesclippers.com/plan-your-journey/ticket-information";
const UBER_BOAT_CHECKED = "2026-12-10T09:40:00Z";
function uberBoat(key: string, name: string, price: number, days: number, priceQuote: string): Pass {
  return PassSchema.parse({
    id: `pass_TRN_LON_UBERBOAT_${key}`,
    name,
    category: "transport",
    price,
    validity: { type: "calendar_days", days },
    startTrigger: "first_use",
    coverage: [],
    transportCoverage: {
      rules: [{
        operators: [{ nameInTerms: "Uber Boat by Thames Clippers", aliases: ["Thames Clippers", "Uber Boat", "MBNA Thames Clippers", "Thames Clippers River Bus", "River Bus"] }],
        modes: ["ferry"],
        scope: { kind: "all_lines" },
        certainty: "stated",
        evidence: [
          { sourceId: "uberboat", quote: "Go unlimited with our Hop-on Hop-off tickets, giving you all-day travel across all of our piers, or choose our 2-day option to explore even more of London at your own pace." },
          { sourceId: "uberboat", quote: priceQuote },
        ],
      }],
      exclusions: [],
    },
    purchaseNotes: {
      note: "官網或 App 買的線上價；碼頭現場買一日票 £32.60（兩日票現場不賣）。提早 3 天以上線上買打 85 折。TfL 每日封頂不含河船。",
      evidence: [
        { sourceId: "uberboat", quote: "Save money with our advance purchase offer: Buy your Hop-on Hop-off (1 Day), Single or Return tickets at least 3 days in advance and get 15% off! Offer available online only." },
        { sourceId: "uberboat", quote: "TfL daily cap does not apply to River services." },
      ],
    },
    provenance: { source_name: "Uber Boat by Thames Clippers 票價頁（英文）", source_url: UBER_BOAT_URL, fetched_at: UBER_BOAT_CHECKED, is_official: true },
    sources: [{ id: "uberboat", tier: "terms", name: "Uber Boat by Thames Clippers Prices and Discounts（英文官網）", url: UBER_BOAT_URL, fetched_at: UBER_BOAT_CHECKED }],
    purchaseChannels: [{ kind: "official_info", name: "Uber Boat 票價頁", url: UBER_BOAT_URL }],
    flags: [],
    groupName: "Uber Boat by Thames Clippers",
    applicableArea: { cities: ["倫敦"] },
    rawTerms: "手寫（官網原文一句：全部碼頭整天無限搭）。泰晤士河通勤船 Hop-on Hop-off 票，價格是大人線上價。",
  });
}
export const UBER_BOAT_1D = uberBoat("1D", "Hop-on Hop-off 1 天", 29.3, 1, "Adult: Online/app 1 Day £29.30, 2 Days £48.80; At the pier 1 Day £32.60, 2 Days -");
export const UBER_BOAT_2D = uberBoat("2D", "Hop-on Hop-off 2 天", 48.8, 2, "Adult: Online/app 1 Day £29.30, 2 Days £48.80; At the pier 1 Day £32.60, 2 Days -");

export const LONDON_DATA: CityData = {
  locationInfo: {
    cityName: "倫敦",
    countryName: "英國",
    countryCode: "GB",
    currencyCode: "GBP",
    currencySymbol: "£",
    // 夏令時間（UTC+1），理由同奧地利
    utcOffsetMinutes: 60,
    routeProvider: "google",
  },
  // 單程填公車 £1.85（官網原文，最便宜的一種）：只在查不到票價時估算用，填低是保守的方向
  singleRideFare: 1.85,
  cities: [
    {
      cityName: "倫敦", center: { lat: 51.5074, lng: -0.1278 }, hub: { name: "King's Cross St. Pancras", lat: 51.5308, lng: -0.1238 }, singleRideFare: 1.85,
      fareCaps: LONDON_CAPS,
      fareZones: LONDON_ZONES,
    },
  ],
  hubs: [
    { id: "LHR", name: "希斯洛機場", lat: 51.47, lng: -0.4543 },
    { id: "LON_KGX", name: "國王十字／聖潘克拉斯車站", lat: 51.5308, lng: -0.1238 },
    { id: "LON_PAD", name: "帕丁頓車站", lat: 51.5154, lng: -0.1755 },
    { id: "LON_VIC", name: "維多利亞車站", lat: 51.4952, lng: -0.1441 },
  ],
  // 別名：條款原名（The London Pass 景點清單）一定要放，名稱比對要正規化後完全相同才算
  attractions: [
    {
      id: "attr_LON_001", googlePlaceIds: ["ChIJ3TgfM0kDdkgRZ2TV4d1Jv6g"], name: "倫敦塔 (Tower of London)", aliases: ["Tower of London", "倫敦塔"], cityName: "倫敦", isPopular: true,
      description: "皇冠珠寶、白塔、守衛導覽。",
      officialWebsite: "https://www.hrp.org.uk/tower-of-london/",
      location: { lat: 51.5081, lng: -0.0759 },
      ticketOptions: [{ id: "tkt_TOWER_OF_LONDON", name: "標準入場 (成人 18–64)", price: 38, description: "不含捐款；含捐款 £41.80。", buyUrl: "https://www.hrp.org.uk/tower-of-london/visit/tickets-and-prices/", provenance: off("Historic Royal Palaces 倫敦塔票價", "https://www.hrp.org.uk/tower-of-london/visit/tickets-and-prices/"), flags: [] }],
    },
    {
      id: "attr_LON_002", googlePlaceIds: ["ChIJc2nSALkEdkgRkuoJJBfzkUI"], name: "倫敦眼 (London Eye)", aliases: ["The London Eye", "London Eye", "倫敦眼"], cityName: "倫敦", isPopular: true,
      description: "泰晤士河畔的摩天輪，一圈約 30 分鐘。",
      officialWebsite: "https://www.londoneye.com/",
      location: { lat: 51.5033, lng: -0.1196 },
      // 線上價隨日期時段浮動，官網只寫「from £29」；現場 £39。放線上起價（單買少算，通票省的錢少算，保守）
      ticketOptions: [{ id: "tkt_LONDON_EYE", name: "標準票 (成人，線上起價)", price: 29, description: "線上價隨日期時段浮動，從 £29 起；現場買 £39。", buyUrl: "https://www.londoneye.com/tickets-and-prices/", provenance: off("London Eye 官網票價", "https://www.londoneye.com/tickets-and-prices/"), flags: [] }],
    },
    {
      id: "attr_LON_003", googlePlaceIds: ["ChIJh7wHoqwEdkgR3l-vqQE1HTo"], name: "聖保羅大教堂 (St Paul's Cathedral)", aliases: ["St Paul’s Cathedral", "St Paul's Cathedral", "St. Paul's Cathedral", "聖保羅大教堂"], cityName: "倫敦", isPopular: true,
      description: "雷恩設計的圓頂大教堂，可以爬上圓頂。週一到週六開放參觀。",
      officialWebsite: "https://www.stpauls.co.uk/",
      location: { lat: 51.5138, lng: -0.0984 },
      ticketOptions: [{ id: "tkt_ST_PAULS", name: "參觀票 (成人)", price: 28, description: "2027-01-04 起的價格，不含捐款；含捐款 £30.80。", provenance: off("St Paul's Cathedral 官網參觀票價", "https://www.stpauls.co.uk/visit", CHECKED_2027), flags: [] }],
    },
    {
      id: "attr_LON_004", googlePlaceIds: ["ChIJm-i1NjsRdkgR5eH3xUZIL84"], name: "溫莎城堡 (Windsor Castle)", aliases: ["Windsor Castle", "溫莎城堡"], cityName: "倫敦", isPopular: true,
      description: "倫敦西邊的王室城堡，火車約 1 小時。",
      officialWebsite: "https://www.rct.uk/visit/windsor-castle",
      location: { lat: 51.4839, lng: -0.6044 },
      ticketOptions: [{ id: "tkt_WINDSOR_CASTLE", name: "標準入場 (成人，事先買)", price: 32, priceByDate: [{ from: "2027-01-01", to: "2027-12-31", price: 33, note: "2027 事先買價" }], description: "事先買價；當天買 £36（2027 年 £37）。", buyUrl: "https://www.rct.uk/visit/windsor-castle", provenance: off("Royal Collection Trust 溫莎城堡票價", "https://www.rct.uk/visit/windsor-castle"), flags: [] }],
    },
    {
      id: "attr_LON_005", googlePlaceIds: ["ChIJ7w-V58oNdkgRhz8svCpc5ok"], name: "肯辛頓宮 (Kensington Palace)", aliases: ["Kensington Palace", "肯辛頓宮"], cityName: "倫敦",
      description: "海德公園西邊的王室宮殿。",
      officialWebsite: "https://www.hrp.org.uk/kensington-palace/",
      location: { lat: 51.5058, lng: -0.1877 },
      // 官網分三段價：冬季 £16、1～3 月 £13、3 月底起 £24.70（不含捐款）
      ticketOptions: [{ id: "tkt_KENSINGTON_PALACE", name: "入場 (成人 18–64)", price: 24.7, priceByDate: [
        { from: "2026-11-25", to: "2027-01-03", price: 16, note: "官網冬季價" },
        { from: "2027-01-06", to: "2027-03-24", price: 13, note: "官網 1～3 月價" },
      ], description: "不含捐款。2026-11-25～2027-01-03 £16；2027-01-06～03-24 £13；03-25 起 £24.70。", buyUrl: "https://www.hrp.org.uk/kensington-palace/visit/tickets-and-prices/", provenance: off("Historic Royal Palaces 肯辛頓宮票價", "https://www.hrp.org.uk/kensington-palace/visit/tickets-and-prices/"), flags: [] }],
    },
    {
      id: "attr_LON_006", googlePlaceIds: ["ChIJR4IwDg4LdkgRNVpLiUw0UQ4"], name: "漢普頓宮 (Hampton Court Palace)", aliases: ["Hampton Court Palace", "漢普頓宮"], cityName: "倫敦",
      description: "亨利八世的宮殿與花園迷宮，在倫敦西南郊。",
      officialWebsite: "https://www.hrp.org.uk/hampton-court-palace/",
      location: { lat: 51.4036, lng: -0.3378 },
      // 平日離峰價（週末、國定假日較貴）。放便宜的（保守）
      ticketOptions: [{ id: "tkt_HAMPTON_COURT", name: "入場 (成人 18–64，平日)", price: 30, priceByDate: [{ from: "2026-11-28", to: "2027-01-03", price: 33, note: "官網冬季平日價" }], description: "平日價；週末與國定假日 £33（冬季 £36）。", buyUrl: "https://www.hrp.org.uk/hampton-court-palace/visit/tickets-and-prices/", provenance: off("Historic Royal Palaces 漢普頓宮票價", "https://www.hrp.org.uk/hampton-court-palace/visit/tickets-and-prices/"), flags: [] }],
    },
    {
      id: "attr_LON_007", googlePlaceIds: ["ChIJ53DRz08DdkgRrg8CSNPPXws"], name: "貝爾法斯特號 (HMS Belfast)", aliases: ["HMS Belfast"], cityName: "倫敦",
      description: "停在倫敦塔橋旁的二戰巡洋艦博物館。",
      officialWebsite: "https://www.iwm.org.uk/visits/hms-belfast",
      location: { lat: 51.5066, lng: -0.0813 },
      ticketOptions: [{ id: "tkt_HMS_BELFAST", name: "入場 (成人)", price: 26.8, description: "官網寫「Adults from £26.80」。", provenance: off("Imperial War Museums HMS Belfast", "https://www.iwm.org.uk/visits/hms-belfast"), flags: [] }],
    },
    {
      id: "attr_LON_008", googlePlaceIds: ["ChIJQzRbYMUNdkgRfvuRYk-Rb9E"], name: "邱園 (Kew Gardens)", aliases: ["Royal Botanic Gardens, Kew", "Kew Gardens", "邱園"], cityName: "倫敦",
      description: "世界遺產植物園，在倫敦西南。",
      officialWebsite: "https://www.kew.org/kew-gardens",
      location: { lat: 51.4787, lng: -0.2956 },
      // 官網（2027-01-02 查）：離峰 11～1 月線上 £17、旺季 2～10 月線上 £25，沒寫年份，所以用月-日、每年都適用
      ticketOptions: [{ id: "tkt_KEW_GARDENS", name: "入園 (成人，線上離峰)", price: 17, priceByDate: [{ from: "02-01", to: "10-31", price: 25, note: "官網旺季線上價" }], description: "線上買、不含捐款；現場 £20（旺季 £28）。", buyUrl: "https://www.kew.org/kew-gardens/visit-kew-gardens/tickets", provenance: off("Kew Gardens 官網門票", "https://www.kew.org/kew-gardens/visit-kew-gardens/tickets", CHECKED_2027), flags: [] }],
    },
  ],
  passes: [
    // 官網有寫日期的休館（倫敦眼 1/11～1/24 等，2026-12-31 補）
    ...[
      LONDON_PASS_1D, LONDON_PASS_2D, LONDON_PASS_3D, LONDON_PASS_4D, LONDON_PASS_5D, LONDON_PASS_6D, LONDON_PASS_7D, LONDON_PASS_10D,
      LONDON_PASS_EXPLORER_2, LONDON_PASS_EXPLORER_3, LONDON_PASS_EXPLORER_4, LONDON_PASS_EXPLORER_5, LONDON_PASS_EXPLORER_6, LONDON_PASS_EXPLORER_7,
    ].map(withLondonClosures),
    UBER_BOAT_1D, UBER_BOAT_2D,
    // 2026-12-16 Interrail 全國鐵路通票（Global）
    ...INTERRAIL_GLOBAL,
  ],
};
