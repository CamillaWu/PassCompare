import { INTERRAIL_CZ, INTERRAIL_GLOBAL } from "./interrail";
import type { Attraction, Provenance } from "../types/schema";
import type { CityData } from "./data";
import { PRAGUE_VISITOR_PASS_48H } from "./extracted/prague-visitor-pass-48h";
import { PRAGUE_VISITOR_PASS_72H } from "./extracted/prague-visitor-pass-72h";
import { PRAGUE_VISITOR_PASS_120H } from "./extracted/prague-visitor-pass-120h";
import { PID_24H } from "./extracted/pid-24h";
import { PID_72H } from "./extracted/pid-72h";

// ==========================================
// 布拉格
//
// 2026-12-09 照下一批熱門地區的規則挑官方通票（PRD 4.2）：布拉格市觀光局的 Prague Visitor Pass 48／72／120 小時，
// 加 PID 24／72 小時交通票（App 價）。2026-12-10 由對話中的 Claude（Sonnet 5.5）讀官方條款（程式檢查通過，契約 v3.30 決定 66），
// 2026-12-16 接上網站前另用 Claude API 盲讀核對一次。路線用 Google。
// 景點門票由 Claude 2026-12-16 查官網成人全價，整理在 vault《【對照表】比價王：布達佩斯布拉格門票價格》，每筆出處寫在 provenance。
//
// 已知的限制：
//  - 布拉格市觀光局經營的塔樓、舊市政廳等 2027-03-01 起漲價（例：佩特任瞭望塔樓梯 250 → 280 CZK、火藥塔 200 → 250 CZK）：
//    先填現價，說明寫新價。現價較低＝單買少算、通票省的錢少算（保守）
//  - 塔樓有電梯、樓梯兩種價：填樓梯價（較低），理由同上
//  - 猶太博物館單買填「五座會堂＋舊墓園」600 CZK（不含舊新會堂）；Prague Visitor Pass 的 Prague Jewish Town 路線可能還含舊新會堂，
//    單買實際更貴，這裡少算（保守）
//  - 時區只能填一個固定值：填夏令時間 +2
// ==========================================

/** 景點門票查官網的時間（2026-12-16，台灣凌晨） */
const CHECKED = "2026-12-15T19:30:00Z";

function off(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: CHECKED, is_official: true };
}

/** 布拉格市觀光局（Prague City Tourism）2026 門票價目表（1. 4. 2025 起），塔樓、舊市政廳、克萊門特學院都在這張 */
/** 塔樓、克萊門特學院由市觀光局經營，沒有各自的官網，官網連到市觀光局 */
const PCT_2026 = off("Prague City Tourism 門票價目表（2025-04-01 起）", "https://pct-wp-prod.storage.googleapis.com/2024/05/09091622/Cenik-vstupneho-2026_01-EN.pdf");

function one(a: Omit<Attraction, "ticketOptions" | "isPopular" | "cityName"> & { isPopular?: boolean }, ticket: { id: string; name: string; price: number; description?: string; buyUrl?: string; provenance: Provenance }): Attraction {
  return { isPopular: false, cityName: "布拉格", ...a, ticketOptions: [{ ...ticket, flags: [] }] };
}

export const PRAGUE_DATA: CityData = {
  locationInfo: {
    cityName: "布拉格",
    countryName: "捷克",
    countryCode: "CZ",
    currencyCode: "CZK",
    currencySymbol: "Kč",
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // PID 30 分鐘票 App 價 36 CZK（紙本 39；2026-01-01 新票價，原文【F8 布拉格】PID 24 小時與 72 小時票）。用便宜的 App 價（保守）
  singleRideFare: 36,
  cities: [
    { cityName: "布拉格", center: { lat: 50.0875, lng: 14.4213 }, hub: { name: "布拉格中央車站", lat: 50.0831, lng: 14.4353 }, singleRideFare: 36 },
  ],
  hubs: [
    { id: "PRG", name: "布拉格哈維爾機場", lat: 50.1008, lng: 14.2600 },
    { id: "PRG_HLN", name: "布拉格中央車站", lat: 50.0831, lng: 14.4353 },
  ],
  attractions: [
    one({
      id: "attr_PRG_001", googlePlaceIds: ["ChIJw7ckbB6VC0cRnyUSr4g8zyo"], name: "布拉格城堡 (Prague Castle)", isPopular: true,
      aliases: ["Prague Castle", "Pražský hrad", "布拉格城"],
      description: "基本路線：舊皇宮、聖喬治教堂、聖維特大教堂、黃金巷。票兩天內有效。",
      officialWebsite: "https://www.hrad.cz/en",
      location: { lat: 50.0911, lng: 14.4016 },
      // 官方：基本路線含這四處，2 天有效、每棟一次（2026-12-30 查）。座標：英文維基百科；舊皇宮沒查到，用城堡的
      includedValidDays: 2,
      includedPlaces: [
        { id: "st_vitus", name: "聖維特大教堂 (St. Vitus Cathedral)", aliases: ["聖維特主教座堂", "聖維塔大教堂", "聖維塔教堂", "Cathedral of St Vitus", "Katedrála svatého Víta", "Katedrála sv. Víta"], googlePlaceIds: ["ChIJW08COB6VC0cRoonZ8lA4rWk"], location: { lat: 50.0908, lng: 14.4006 } },
        { id: "old_royal_palace", name: "舊皇宮 (Old Royal Palace)", aliases: ["布拉格舊皇宮", "Starý královský palác"], googlePlaceIds: ["ChIJK6ulKxyVC0cRsRQZ5ZzlOEA"] },
        { id: "st_george", name: "聖喬治教堂 (St. George's Basilica)", aliases: ["聖喬治聖殿", "St George's Basilica", "Bazilika svatého Jiří"], googlePlaceIds: ["ChIJjzZaLB6VC0cRxNlBNtYnc9s"], location: { lat: 50.0912, lng: 14.4026 } },
        { id: "golden_lane", name: "黃金巷 (Golden Lane)", aliases: ["黃金小巷", "Zlatá ulička", "Zlatá ulička u Daliborky"], googlePlaceIds: ["ChIJmefjJOCUC0cR8CgUINxDQm8", "ChIJS7rJFh-VC0cR6yEQX6AGf9U"], location: { lat: 50.0922, lng: 14.4039 } },
      ],
    }, { id: "tkt_PRG_CASTLE", name: "基本路線 (成人)", price: 450, description: "舊皇宮＋聖喬治教堂＋聖維特大教堂＋黃金巷與達利波塔。", provenance: off("Prague City Tourism 官方（布拉格城堡頁）", "https://prague.eu/en/objevujte/prague-castle-prazsky-hrad/") }),
    one({
      id: "attr_PRG_002", googlePlaceIds: ["ChIJVTa4MOmUC0cR1WjVAxfAAws", "ChIJSS_AOemUC0cRlgaiWrJEe_E"], name: "舊市政廳與天文鐘 (Old Town Hall)", isPopular: true,
      aliases: ["Old Town Hall with Astronomical Clock", "Old Town Hall", "Staroměstská radnice", "Astronomical Clock", "天文鐘"],
      description: "登塔看老城廣場。",
      officialWebsite: "https://prague.eu/en/objevujte/old-town-hall/",
      location: { lat: 50.0870, lng: 14.4207 },
    }, { id: "tkt_PRG_OLD_TOWN_HALL", name: "登塔 樓梯 (成人)", price: 350, description: "搭電梯 450 CZK。內部導覽 A 路線另加 150 CZK。2027-03-01 起價格不變。", provenance: PCT_2026 }),
    one({
      id: "attr_PRG_003", googlePlaceIds: ["ChIJMbJV6eWUC0cRZM00zzxyBhA"], name: "查理大橋舊城橋塔 (Old Town Bridge Tower)",
      aliases: ["Old Town Bridge Tower", "Staroměstská mostecká věž"],
      description: "查理大橋舊城端的橋塔。",
      officialWebsite: "https://prague.eu/en/",
      location: { lat: 50.0862, lng: 14.4137 },
    }, { id: "tkt_PRG_OTBT", name: "登塔 (成人)", price: 250, description: "2027-03-01 起價格不變。", provenance: PCT_2026 }),
    one({
      id: "attr_PRG_004", googlePlaceIds: ["ChIJBfIPBeuUC0cRphNG7F-4SZM"], name: "火藥塔 (Powder Gate Tower)",
      aliases: ["Powder Gate", "Powder Tower", "Prašná brána"],
      description: "老城東邊的哥德式城門塔。",
      officialWebsite: "https://prague.eu/en/",
      location: { lat: 50.0874, lng: 14.4275 },
    }, { id: "tkt_PRG_POWDER", name: "登塔 (成人)", price: 200, description: "2027-03-01 起 250 CZK。", provenance: PCT_2026 }),
    one({
      id: "attr_PRG_005", googlePlaceIds: ["ChIJd71LDf2UC0cRkcGvwf8x33E"], name: "佩特任瞭望塔 (Petřín Lookout Tower)", isPopular: true,
      aliases: ["Petrin Lookout Tower", "Petřín Lookout Tower", "Petřínská rozhledna"],
      description: "佩特任山上的小艾菲爾鐵塔。上山纜車在 PID 交通票範圍內。",
      officialWebsite: "https://prague.eu/en/",
      location: { lat: 50.0835, lng: 14.3951 },
    }, { id: "tkt_PRG_PETRIN", name: "登塔 樓梯 (成人)", price: 250, description: "搭電梯 400 CZK。2027-03-01 起樓梯 280、電梯 430 CZK。", provenance: PCT_2026 }),
    one({
      id: "attr_PRG_006", googlePlaceIds: ["ChIJQUBkXf2UC0cRzf9v7ZTvopM"], name: "佩特任鏡子迷宮 (Mirror Maze)",
      aliases: ["Mirror Maze", "Zrcadlové bludiště"],
      description: "佩特任瞭望塔旁。",
      officialWebsite: "https://prague.eu/en/",
      location: { lat: 50.0832, lng: 14.3958 },
    }, { id: "tkt_PRG_MIRROR", name: "入場 (成人)", price: 150, description: "2027-03-01 起 180 CZK。", provenance: PCT_2026 }),
    one({
      id: "attr_PRG_007", googlePlaceIds: ["ChIJNUIyNe-UC0cRnw1-EJKuNLI"], name: "克萊門特學院 (Clementinum)", isPopular: true,
      aliases: ["The Clementinum", "Clementinum", "Klementinum"],
      description: "巴洛克圖書館與天文塔，導覽參觀。",
      officialWebsite: "https://prague.eu/en/",
      location: { lat: 50.0865, lng: 14.4160 },
    }, { id: "tkt_PRG_CLEMENTINUM", name: "導覽 (成人)", price: 380, description: "2027-03-01 起 430 CZK。", provenance: PCT_2026 }),
    one({
      id: "attr_PRG_008", googlePlaceIds: ["ChIJp3yXy-mUC0cRagMumR3r5hU"], name: "猶太博物館 (Jewish Museum in Prague)", isPopular: true,
      aliases: ["Prague Jewish Town Route", "Jewish Museum in Prague", "Židovské muzeum v Praze"],
      description: "平卡斯、麥瑟、西班牙會堂＋舊猶太墓園（不含舊新會堂；克勞森會堂整修中）。",
      officialWebsite: "https://www.jewishmuseum.cz/en/",
      location: { lat: 50.0901, lng: 14.4178 },
      // 官網：基本票進所有開放中的館，3 個開館日內有效、每處一次（2026-12-30 查）。週六休館，換成日曆天放寬到 4 天。
      // 克勞森會堂、禮儀廳整修關閉中（預計最晚 2028 重開），舊新會堂要另外買票，都不放。座標：英文維基百科
      includedValidDays: 4,
      includedPlaces: [
        { id: "pinkas", name: "平卡斯會堂 (Pinkas Synagogue)", aliases: ["平卡斯猶太會堂", "平卡斯猶太教堂", "Pinkasova synagoga", "Pinkas"], googlePlaceIds: ["ChIJhfGaXuiUC0cRLXI5leEqTyk"], location: { lat: 50.0893, lng: 14.417 } },
        { id: "maisel", name: "麥瑟會堂 (Maisel Synagogue)", aliases: ["麥瑟猶太會堂", "梅瑟會堂", "邁瑟爾猶太會堂", "邁瑟爾會堂", "Maiselova synagoga", "Židovské muzeum v Praze - Maiselova synagoga", "Maisel"], googlePlaceIds: ["ChIJZ9pfyumUC0cRPbz9gqFnh7c"], location: { lat: 50.0886, lng: 14.4186 } },
        { id: "spanish", name: "西班牙會堂 (Spanish Synagogue)", aliases: ["西班牙猶太會堂", "西班牙猶太教堂", "Španělská synagoga"], googlePlaceIds: ["ChIJZ9pfyumUC0cR3ZMJBZmRTrc"], location: { lat: 50.0903, lng: 14.4208 } },
        { id: "cemetery", name: "舊猶太墓園 (Old Jewish Cemetery)", aliases: ["舊猶太公墓", "老猶太公墓", "老猶太墓園", "猶太公墓", "Starý židovský hřbitov", "Židovské muzeum v Praze - Starý židovský Hřbitov"], googlePlaceIds: ["ChIJAQAAAOyUC0cR1V8UnwOCrIc"], location: { lat: 50.0897, lng: 14.4172 } },
      ],
    }, { id: "tkt_PRG_JEWISH", name: "基本票 (成人)", price: 600, description: "五座會堂＋舊墓園，不含舊新會堂。", provenance: off("Jewish Museum in Prague 官方票價頁", "https://www.jewishmuseum.cz/en/info/visit/admission/") }),
    one({
      id: "attr_PRG_009", googlePlaceIds: ["ChIJC5zY0RuVC0cRUQlKCL3UIoI"], name: "羅瑞塔 (Loreta)",
      aliases: ["Loreta", "Loreto Prague", "Pražská Loreta"],
      description: "城堡區西邊的朝聖教堂，含寶物館。",
      officialWebsite: "https://loreta.cz/en",
      location: { lat: 50.0890, lng: 14.3917 },
    }, { id: "tkt_PRG_LORETA", name: "入場 (成人)", price: 280, provenance: off("Loreta 官方票價頁", "https://loreta.cz/en/loreto-museum/admission-fee") }),
    one({
      id: "attr_PRG_010", googlePlaceIds: ["ChIJH3y4L-CUC0cRxLvVqnWQK2Q"], name: "羅布科維茲宮 (Lobkowicz Palace)",
      aliases: ["Lobkowicz Palace", "Lobkowiczký palác"],
      description: "城堡裡的私人宮殿博物館，含語音導覽。",
      officialWebsite: "https://www.lobkowicz.cz/",
      location: { lat: 50.0917, lng: 14.4054 },
    }, { id: "tkt_PRG_LOBKOWICZ", name: "博物館 (成人)", price: 380, provenance: off("Prague City Tourism 官方（羅布科維茲宮頁）", "https://prague.eu/en/objevujte/prague-castle-lobkowicz-palace-and-museum-lobkowiczky-palac/") }),
    one({
      id: "attr_PRG_011", googlePlaceIds: ["ChIJweACSJyUC0cRE4gGU06KHKY"], name: "日什科夫電視塔 (Žižkov Television Tower)",
      aliases: ["Prague TV tower Zizkov Television Tower", "Žižkov Television Tower", "Zizkov TV Tower", "Žižkovský vysílač"],
      description: "93 公尺高的觀景台。",
      officialWebsite: "https://www.towerpark.cz/",
      location: { lat: 50.0809, lng: 14.4510 },
    }, { id: "tkt_PRG_ZIZKOV", name: "觀景台 (成人)", price: 350, provenance: off("Prague City Tourism 官方（電視塔頁）", "https://prague.eu/en/objevujte/prague-tv-tower-zizkov-television-tower/") }),
    one({
      id: "attr_PRG_012", googlePlaceIds: ["ChIJmwPb-dTqC0cRvbXrAjxU2ZY"], name: "布拉格動物園 (Prague Zoo)",
      aliases: ["Prague Zoo", "Zoo Praha"],
      description: "北郊特洛伊區。",
      officialWebsite: "https://www.zoopraha.cz/en",
      location: { lat: 50.1170, lng: 14.4060 },
    }, { id: "tkt_PRG_ZOO", name: "入園 (成人)", price: 330, provenance: off("Prague City Tourism 官方（動物園頁）", "https://prague.eu/cs/objevujte/zoologicka-zahrada-hl-m-prahy/") }),
    one({
      id: "attr_PRG_013", googlePlaceIds: ["ChIJua9Ogo2UC0cRpkk9dANajkI"], name: "國家博物館 (National Museum)",
      aliases: ["National Museum", "Národní muzeum", "Museum complex of the National Museum"],
      description: "瓦茨拉夫廣場頂端。不在 Prague Visitor Pass 清單裡。",
      officialWebsite: "https://nm.cz/en",
      location: { lat: 50.0790, lng: 14.4307 },
    }, { id: "tkt_PRG_NM", name: "博物館群 (成人)", price: 360, provenance: off("National Museum 官方", "https://nm.cz/en/visit-us/buildings/museum-complex-of-the-national-museum") }),
  ],
  passes: [PID_24H, PID_72H, PRAGUE_VISITOR_PASS_48H, PRAGUE_VISITOR_PASS_72H, PRAGUE_VISITOR_PASS_120H,
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_CZ, ...INTERRAIL_GLOBAL,
  ],
};
