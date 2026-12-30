import type { FareCap, Provenance } from "../types/schema";
import type { CityData } from "./data";
import { GOCITY_NYC_AI1 } from "./extracted/gocity-nyc-all-inclusive-1";
import { GOCITY_NYC_AI2 } from "./extracted/gocity-nyc-all-inclusive-2";
import { GOCITY_NYC_AI3 } from "./extracted/gocity-nyc-all-inclusive-3";
import { GOCITY_NYC_AI4 } from "./extracted/gocity-nyc-all-inclusive-4";
import { GOCITY_NYC_AI5 } from "./extracted/gocity-nyc-all-inclusive-5";
import { GOCITY_NYC_AI6 } from "./extracted/gocity-nyc-all-inclusive-6";
import { GOCITY_NYC_AI7 } from "./extracted/gocity-nyc-all-inclusive-7";
import { GOCITY_NYC_AI8 } from "./extracted/gocity-nyc-all-inclusive-8";
import { GOCITY_NYC_AI9 } from "./extracted/gocity-nyc-all-inclusive-9";
import { GOCITY_NYC_AI10 } from "./extracted/gocity-nyc-all-inclusive-10";
import { GOCITY_NYC_EX2 } from "./extracted/gocity-nyc-explorer-2";
import { GOCITY_NYC_EX3 } from "./extracted/gocity-nyc-explorer-3";
import { GOCITY_NYC_EX4 } from "./extracted/gocity-nyc-explorer-4";
import { GOCITY_NYC_EX5 } from "./extracted/gocity-nyc-explorer-5";
import { GOCITY_NYC_EX6 } from "./extracted/gocity-nyc-explorer-6";
import { GOCITY_NYC_EX7 } from "./extracted/gocity-nyc-explorer-7";
import { GOCITY_NYC_EX10 } from "./extracted/gocity-nyc-explorer-10";
import { GOCITY_NYC_ES } from "./extracted/gocity-nyc-essentials";
import { withNycClosures } from "./gocity-closures";
import { NYC_CITYPASS } from "./extracted/nyc-citypass";
import { NYC_C3 } from "./extracted/nyc-c3";
import { NYC_C_ALL } from "./extracted/nyc-c-all";

// ==========================================
// 紐約
//
// 2026-12-10 Camilla 選乙＝封頂（契約 v3.27，決定 63）；2026-12-11 接上網站。路線用 Google。
// 通票：Go City 紐約全包 1～10 天、Explorer 選 2～7／10 個、Essentials，CityPASS、C3、C-All，共 21 張，
//   對話中的 Sonnet 讀官網原文（決定 66）。CityPASS 系列每張另收 US$2 手續費，已加進售價（pipeline 設定 fee）。
// 交通：觀光通票都不含地鐵公車。OMNY 刷卡第一次起 7 天最多 $35（地鐵＋市區公車），引擎照這個封頂。
//   MTA 週票 2026-01 起停賣，所以沒有交通通票。
// 門票：照香港的做法，只收通票涵蓋、又查得到景點官網價的 8 個。9/11 博物館、無畏號、古根漢、Circle Line 官網在雲端讀不到價格，先不收。
//   觀景台官網是浮動價，只寫「from $X」：放起價（單買少算，通票省的錢少算，保守）。
//
// 已知的限制：
//  - 時區只能填一個：填夏令時間 −4（旅遊旺季），冬天查班表會差一小時
//  - 快速公車（express bus，單程 $7.25、另有 $67 上限）沒分開：Google 回的 MTA 公車都進 $35 上限。
//    觀光行程很少搭快速公車，真的搭了會少算幾塊錢
//  - PATH、NJ Transit、LIRR、Metro-North 不是 MTA 地鐵公車，不進封頂（整段照付）
// ==========================================

const CHECKED = "2026-12-11T13:30:00Z";

function off(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: CHECKED, is_official: true };
}

// ---- OMNY 7 天封頂（MTA 官網 2026-12-10 擷取，原文存 scripts/private/sources/【F8 紐約】MTA 地鐵公車票價與 OMNY 七日封頂）----
const MTA_EV = (quote: string) => ({ sourceId: "mta", quote });
const NYC_CAPS: FareCap[] = [
  {
    id: "omny_7d", name: "OMNY 7 天上限",
    operators: [{ nameInTerms: "MTA", aliases: ["MTA New York City Transit", "New York City Transit", "NYC Subway", "MTA Bus Company", "MTA New York City Bus", "Metropolitan Transportation Authority"] }],
    modes: ["subway", "bus"],
    period: "rolling_7_days",
    tiers: [{ amount: 35 }],
    evidence: [
      MTA_EV("Tap and ride and you'll only pay for the subway and local bus rides you take up to a cap of $35 in a 7-day period, as long as you use the same OMNY Card, credit or debit card, or mobile device."),
      MTA_EV("Your first tap starts a new seven-day cap. If you spend $35 on subways and local buses or $67 on subways, local, and express buses within seven days, you ride free for the rest of the cap period. If you spend less, you only pay for the rides you take."),
    ],
  },
];

export const NEWYORK_DATA: CityData = {
  locationInfo: {
    cityName: "紐約",
    countryName: "美國",
    countryCode: "US",
    currencyCode: "USD",
    currencySymbol: "US$",
    // 夏令時間（UTC−4），理由同奧地利
    utcOffsetMinutes: -240,
    routeProvider: "google",
  },
  // 地鐵、市區公車單程 $3（MTA 官網原文）
  singleRideFare: 3,
  cities: [
    {
      cityName: "紐約", center: { lat: 40.758, lng: -73.9855 }, hub: { name: "Grand Central", lat: 40.7527, lng: -73.9772 }, singleRideFare: 3,
      fareCaps: NYC_CAPS,
    },
  ],
  hubs: [
    { id: "JFK", name: "甘迺迪國際機場", lat: 40.6413, lng: -73.7781 },
    { id: "EWR", name: "紐華克機場", lat: 40.6895, lng: -74.1745 },
    { id: "NYC_GCT", name: "中央車站 (Grand Central)", lat: 40.7527, lng: -73.9772 },
    { id: "NYC_PENN", name: "賓州車站 (Penn Station)", lat: 40.7506, lng: -73.9935 },
  ],
  // 別名：Go City 與 CityPASS 條款的原名寫法不一樣（「Top of the Rock Observatory」「Top of the Rock® Observation Deck」），兩種都放
  attractions: [
    {
      id: "attr_NYC_001", googlePlaceIds: ["ChIJaXQRs6lZwokRY6EFpJnhNNE"], name: "帝國大廈 (Empire State Building)", aliases: ["Empire State Building Observation Deck", "Empire State Building", "帝國大廈"], cityName: "紐約", isPopular: true,
      description: "86 樓觀景台。",
      officialWebsite: "https://www.esbnyc.com/",
      location: { lat: 40.7484, lng: -73.9857 },
      ticketOptions: [{ id: "tkt_ESB_86", name: "86 樓觀景台 (起價)", price: 46, description: "官網浮動價，從 $46 起；102 樓另加價。", buyUrl: "https://www.esbnyc.com/buy-tickets", provenance: off("Empire State Building 官網購票", "https://www.esbnyc.com/buy-tickets"), flags: [] }],
    },
    {
      id: "attr_NYC_002", googlePlaceIds: ["ChIJe7vKMf9YwokRIMYfDz7iF9o"], name: "洛克斐勒中心峭石之巔 (Top of the Rock)", aliases: ["Top of the Rock Observatory", "Top of the Rock® Observation Deck", "Top of the Rock Observation Deck", "Top of the Rock"], cityName: "紐約", isPopular: true,
      description: "洛克斐勒中心 70 樓觀景台。",
      officialWebsite: "https://www.rockefellercenter.com/attractions/top-of-the-rock-observation-deck/",
      location: { lat: 40.7593, lng: -73.9794 },
      ticketOptions: [{ id: "tkt_TOTR", name: "定時入場 (起價)", price: 42, description: "官網浮動價，從 $42 起。", provenance: off("Rockefeller Center 官網 Top of the Rock", "https://www.rockefellercenter.com/attractions/top-of-the-rock-observation-deck/"), flags: [] }],
    },
    {
      id: "attr_NYC_003", googlePlaceIds: ["ChIJ3aqq5Q1ZwokRb9hLO7Gyxgw"], name: "Edge 觀景台", aliases: ["Edge Immersive Observation Deck", "Edge Observation Deck & Immersive Experience", "Edge NYC", "Edge"], cityName: "紐約", isPopular: true,
      description: "哈德遜城市廣場 100 樓戶外觀景台。",
      officialWebsite: "https://www.edgenyc.com/",
      location: { lat: 40.7539, lng: -74.0011 },
      ticketOptions: [{ id: "tkt_EDGE", name: "一般入場 (起價)", price: 44, description: "官網浮動價，從 $44 起。", buyUrl: "https://www.edgenyc.com/en/tickets/", provenance: off("Edge 官網購票", "https://www.edgenyc.com/en/tickets/"), flags: [] }],
    },
    {
      id: "attr_NYC_004", googlePlaceIds: ["ChIJTWE_0BtawokRVJNGH5RS448"], name: "一世貿觀景台 (One World Observatory)", aliases: ["One World Observatory"], cityName: "紐約",
      description: "世貿中心一號大樓 100～102 樓。",
      officialWebsite: "https://www.oneworldobservatory.com/",
      location: { lat: 40.7127, lng: -74.0134 },
      // 官網另收手續費 $3.50＋稅：不加進票價（加了會讓通票看起來多省，保守）
      ticketOptions: [{ id: "tkt_OWO", name: "一般入場 (起價)", price: 44, description: "官網從 $44 起，另收手續費 $3.50 加稅。", buyUrl: "https://www.oneworldobservatory.com/tickets/", provenance: off("One World Observatory 官網購票", "https://www.oneworldobservatory.com/tickets/"), flags: [] }],
    },
    {
      id: "attr_NYC_005", googlePlaceIds: ["ChIJCXoPsPRYwokRsV1MYnKBfaI"], name: "美國自然史博物館 (AMNH)", aliases: ["American Museum of Natural History", "AMNH", "自然史博物館"], cityName: "紐約", isPopular: true,
      description: "中央公園西側的自然史博物館。",
      officialWebsite: "https://www.amnh.org/",
      location: { lat: 40.7813, lng: -73.974 },
      ticketOptions: [{ id: "tkt_AMNH", name: "一般入場 (成人，紐約州外)", price: 37, description: "特展、IMAX 另加價。紐約州居民可自由付費。", provenance: off("AMNH 官網參觀資訊", "https://www.amnh.org/plan-your-visit"), flags: [] }],
    },
    {
      id: "attr_NYC_006", googlePlaceIds: ["ChIJKxDbe_lYwokRVf__s8CPn-o"], name: "現代藝術博物館 (MoMA)", aliases: ["Museum of Modern Art (MoMA)", "The Museum of Modern Art (MoMA)", "Museum of Modern Art", "MoMA"], cityName: "紐約", isPopular: true,
      description: "中城 53 街的現代藝術博物館。",
      officialWebsite: "https://www.moma.org/",
      location: { lat: 40.7614, lng: -73.9776 },
      ticketOptions: [{ id: "tkt_MOMA", name: "入館 (成人)", price: 30, provenance: off("MoMA 官網參觀資訊", "https://www.moma.org/visit"), flags: [] }],
    },
    {
      id: "attr_NYC_007", googlePlaceIds: ["ChIJN3MJ6pRYwokRiXg91flSP8Y"], name: "惠特尼美術館 (Whitney)", aliases: ["The Whitney Museum of American Art", "Whitney Museum of American Art", "Whitney Museum"], cityName: "紐約",
      description: "肉品包裝區的美國藝術博物館。",
      officialWebsite: "https://whitney.org/",
      location: { lat: 40.7396, lng: -74.0089 },
      ticketOptions: [{ id: "tkt_WHITNEY", name: "入館 (成人)", price: 30, provenance: off("Whitney 官網參觀資訊", "https://whitney.org/visit"), flags: [] }],
    },
    {
      id: "attr_NYC_008", googlePlaceIds: ["ChIJ6-LMlJlRwokRx4dmfGjWc9M","ChIJPTacEpBQwokRKwIlDXelxkA","ChIJex6ai6pbwokRbh3cz6wKQ0w"], name: "自由女神像與艾利斯島渡輪", aliases: ["Statue of Liberty and Ellis Island Ferry", "Statue of Liberty Grounds and Ellis Island", "Statue of Liberty", "自由女神像"], cityName: "紐約", isPopular: true,
      description: "從砲台公園搭官方渡輪上自由島與艾利斯島。",
      officialWebsite: "https://www.nps.gov/stli/",
      location: { lat: 40.6892, lng: -74.0445 },
      // 官方：渡輪票停兩座島，島上博物館不另收（2026-12-30 查）。座標：英文維基百科
      includedValidDays: 1,
      includedPlaces: [
        { id: "ellis", name: "艾利斯島 (Ellis Island)", aliases: ["愛麗絲島", "埃利斯島", "艾利斯島移民博物館", "愛麗絲島移民博物館", "Ellis Island National Museum of Immigration", "Ellis Island Immigration Museum"], location: { lat: 40.6994, lng: -74.0397 } },
      ],
      // 國家公園管理局公布的官方渡輪票價；上皇冠、基座要另買
      ticketOptions: [{ id: "tkt_STATUE_FERRY", name: "渡輪＋上島 (成人 13 歲以上)", price: 26, description: "官方渡輪 Statue City Cruises；上基座、皇冠另加價。", provenance: off("National Park Service 自由女神像費用", "https://www.nps.gov/stli/planyourvisit/fees.htm"), flags: [] }],
    },
  ],
  passes: [
    // 官網有寫日期的休季與只開週末的（2026-12-31 補）
    ...[
      GOCITY_NYC_AI1, GOCITY_NYC_AI2, GOCITY_NYC_AI3, GOCITY_NYC_AI4, GOCITY_NYC_AI5, GOCITY_NYC_AI6, GOCITY_NYC_AI7, GOCITY_NYC_AI8, GOCITY_NYC_AI9, GOCITY_NYC_AI10,
      GOCITY_NYC_EX2, GOCITY_NYC_EX3, GOCITY_NYC_EX4, GOCITY_NYC_EX5, GOCITY_NYC_EX6, GOCITY_NYC_EX7, GOCITY_NYC_EX10,
    ].map(withNycClosures),
    GOCITY_NYC_ES,
    NYC_CITYPASS, NYC_C3, NYC_C_ALL,
  ],
};
