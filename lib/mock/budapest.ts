import { INTERRAIL_HU, INTERRAIL_GLOBAL } from "./interrail";
import type { Attraction, Provenance } from "../types/schema";
import type { CityData } from "./data";
import { BUDAPEST_CARD_24H } from "./extracted/budapest-card-24h";
import { BUDAPEST_CARD_48H } from "./extracted/budapest-card-48h";
import { BUDAPEST_CARD_72H } from "./extracted/budapest-card-72h";
import { BUDAPEST_CARD_96H } from "./extracted/budapest-card-96h";
import { BUDAPEST_CARD_72H_PLUS } from "./extracted/budapest-card-72h-plus";
import { BUDAPEST_CARD_72H_FLEXI } from "./extracted/budapest-card-72h-flexi";
import { BKK_24H } from "./extracted/bkk-24h";
import { BKK_72H } from "./extracted/bkk-72h";

// ==========================================
// 布達佩斯
//
// 2026-12-09 照下一批熱門地區的規則挑官方通票（PRD 4.2）：BKK 發行的 Budapest Card 24／48／72／96 小時、72 小時 PLUS、FLEXI，
// 加 BKK 24／72 小時交通票。2026-12-10 由對話中的 Claude（Sonnet 5.5）讀官方條款（程式檢查通過，契約 v3.30 決定 66），
// 2026-12-16 接上網站前另用 Claude API 盲讀核對一次（Camilla：只讀過一次的不直接上線）。路線用 Google（跟巴黎、德國同一套）。
// 景點門票由 Claude 2026-12-16 查官網成人全價，整理在 vault《【對照表】比價王：布達佩斯布拉格門票價格》，每筆出處寫在 provenance。
//
// 為什麼跟布拉格分成兩個地區：兩國不同貨幣（HUF／CZK）、相距 500 公里，沒有一張通票兩邊都能用
//
// 已知的限制：
//  - 國會大廈（Parliament）官網擋自動讀取（要輸入驗證碼），還沒查到官網價，先不放：加進行程會是「價格未查」。
//    國會大廈不在任何一張通票裡，不影響哪張通票比較划算
//  - 溫泉平日、週末不同價：填平日價（較低），單買總額少算＝通票省的錢少算（保守，CLAUDE.md 規則 3），週末價寫在說明
//  - Budapest Card 2026 版用到 2027-04-30，之後的價格官網還沒公布
//  - 時區只能填一個固定值：填夏令時間 +2（跟奧地利一樣）
// ==========================================

/** 景點門票查官網的時間（2026-12-16，台灣凌晨） */
const CHECKED = "2026-12-15T19:30:00Z";

function off(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: CHECKED, is_official: true };
}

/** 一個景點一種票（通票條款一館一行，一館一票名稱比對才對得到，見 name-match.ts） */
function one(a: Omit<Attraction, "ticketOptions" | "isPopular" | "cityName"> & { isPopular?: boolean }, ticket: { id: string; name: string; price: number; description?: string; buyUrl?: string; provenance: Provenance }): Attraction {
  return { isPopular: false, cityName: "布達佩斯", ...a, ticketOptions: [{ ...ticket, flags: [] }] };
}

export const BUDAPEST_DATA: CityData = {
  locationInfo: {
    cityName: "布達佩斯",
    countryName: "匈牙利",
    countryCode: "HU",
    currencyCode: "HUF",
    currencySymbol: "Ft",
    // 夏令時間（UTC+2），理由同奧地利
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // BKK 30 分鐘票 600 Ft（BKK 票價頁，原文【F8 布達佩斯】BKK 24 小時與 72 小時交通票）。90 分鐘票 850 Ft，用便宜的那個（保守）
  singleRideFare: 600,
  cities: [
    { cityName: "布達佩斯", center: { lat: 47.4979, lng: 19.0402 }, hub: { name: "布達佩斯東站", lat: 47.5003, lng: 19.0838 }, singleRideFare: 600 },
  ],
  hubs: [
    { id: "BUD", name: "布達佩斯李斯特機場", lat: 47.4369, lng: 19.2556 },
    { id: "BUD_KELETI", name: "布達佩斯東站", lat: 47.5003, lng: 19.0838 },
    { id: "BUD_NYUGATI", name: "布達佩斯西站", lat: 47.5105, lng: 19.0567 },
  ],
  // 別名：條款原名照抄（含「‒」「–」兩種破折號，名稱比對不會把它們當成一樣），規則 4：對應在這裡做，不叫讀條款的 AI 判斷
  attractions: [
    one({
      id: "attr_BUD_001", googlePlaceIds: ["ChIJR23j6TzcQUcRqF4cE19ukl4"], name: "布達城堡博物館 (Castle Museum)", isPopular: true,
      aliases: ["Budapest History Museum ‒ Castle Museum", "Budapest History Museum – Castle Museum and the St. Stephen’s Hall", "Castle Museum", "Vármúzeum", "Budapest History Museum"],
      description: "布達佩斯歷史博物館的城堡館，在布達皇宮 E 棟。",
      officialWebsite: "https://varmuzeum.hu/",
      location: { lat: 47.4952, lng: 19.0396 },
    }, { id: "tkt_BUD_CASTLE_MUSEUM", name: "全票 (成人)", price: 3800, description: "含所有常設與特展。", provenance: off("BTM Vármúzeum 官方票價頁", "https://varmuzeum.hu/jegyinformaciok/") }),
    one({
      id: "attr_BUD_002", googlePlaceIds: ["ChIJQXp_gTvcQUcRzUXUn2vk4i8"], name: "匈牙利國家美術館 (Hungarian National Gallery)", isPopular: true,
      aliases: ["Hungarian National Gallery", "Magyar Nemzeti Galéria"],
      description: "布達皇宮 A～D 棟。",
      officialWebsite: "https://en.mng.hu/",
      location: { lat: 47.4962, lng: 19.0398 },
    }, { id: "tkt_BUD_MNG", name: "常設展 (成人)", price: 3200, provenance: off("Hungarian National Gallery 官方", "https://en.mng.hu/?p=302") }),
    one({
      id: "attr_BUD_003", googlePlaceIds: ["ChIJU67wUVvcQUcReF8LOW-Dfck"], name: "匈牙利國家博物館 (Hungarian National Museum)",
      aliases: ["Hungarian National Museum", "Magyar Nemzeti Múzeum"],
      description: "匈牙利歷史常設展。",
      officialWebsite: "https://mnm.hu/en",
      location: { lat: 47.4910, lng: 19.0624 },
    }, { id: "tkt_BUD_MNM", name: "常設展 (成人)", price: 3500, provenance: off("Hungarian National Museum 官方票價頁", "https://mnm.hu/en/tickets") }),
    one({
      id: "attr_BUD_004", googlePlaceIds: ["ChIJ-6FvO4jbQUcROeO39pe3Sxs"], name: "布達佩斯美術館 (Museum of Fine Arts)",
      aliases: ["Museum of Fine Arts", "Szépművészeti Múzeum", "Museum of Fine Arts Budapest"],
      description: "英雄廣場旁，歐洲古典大師收藏。",
      officialWebsite: "https://www.mfab.hu/",
      location: { lat: 47.5155, lng: 19.0768 },
    }, { id: "tkt_BUD_MFAB", name: "常設展 (全票)", price: 5800, provenance: off("Museum of Fine Arts Budapest 官方票價頁", "https://www.mfab.hu/tickets/") }),
    one({
      id: "attr_BUD_005", googlePlaceIds: ["ChIJd1VnBYbbQUcREiSNtgjDwMs"], name: "塞切尼溫泉 (Széchenyi Thermal Bath)", isPopular: true,
      aliases: ["Széchenyi Thermal Bath and Swimming Pool", "Széchenyi Thermal Bath", "Széchenyi Bath", "Széchenyi fürdő", "塞切尼浴池"],
      description: "城市公園裡的大型溫泉。Budapest Card 不含門票，出示卡片打 8 折（官網寫 20% Discount）。",
      officialWebsite: "https://www.szechenyibath.hu/",
      location: { lat: 47.5186, lng: 19.0818 },
    }, { id: "tkt_BUD_SZECHENYI", name: "一日票含置物櫃 (平日)", price: 13200, description: "週一到週四 13,200 Ft；週五、週末 14,800 Ft；假日旺季 15,800 Ft。填平日價（較低）。", provenance: off("Széchenyi Thermal Bath 官方 2026 價目", "https://www.szechenyibath.hu/prices-2026") }),
    one({
      id: "attr_BUD_006", googlePlaceIds: ["ChIJxwgSiwHcQUcRP2U4TKdq75A"], name: "盧卡奇溫泉 (Lukács Thermal Bath)",
      aliases: ["St. Lukács Thermal Bath and Swimming Pool", "Lukács Thermal Bath", "Lukács fürdő", "Lukács Bath"],
      description: "布達這側的老溫泉，當地人多。14 歲以上才能進。",
      officialWebsite: "https://www.lukacsfurdo.hu/en",
      location: { lat: 47.5194, lng: 19.0366 },
    }, { id: "tkt_BUD_LUKACS", name: "成人票 (平日)", price: 7000, description: "週一到週四 7,000 Ft；週五到週日、假日 8,000 Ft。填平日價（較低）。", provenance: off("Lukács Thermal Bath 官方價目", "https://www.lukacsfurdo.hu/en/prices") }),
    one({
      id: "attr_BUD_007", googlePlaceIds: ["ChIJcTlgVzzcQUcRPAJYgWfnjCc"], name: "布達城堡纜車 (Buda Castle Funicular)", isPopular: true,
      aliases: ["Buda Castle Funicular", "Budavári Sikló", "Castle Hill Funicular"],
      description: "鏈子橋旁上城堡山的纜車。只有 Budapest Card 72 小時 PLUS 含一趟。",
      officialWebsite: "https://bkv.hu/en/content/buda_castle_funicular",
      location: { lat: 47.4978, lng: 19.0398 },
    }, { id: "tkt_BUD_SIKLO", name: "單程 (成人)", price: 4500, description: "來回 5,500 Ft。持匈牙利地址卡的居民另有便宜價（不適用觀光客）。", provenance: off("BKV 官方", "https://bkv.hu/en/content/buda_castle_funicular") }),
    one({
      id: "attr_BUD_008", googlePlaceIds: ["ChIJu0bfv2znQUcRzGPO9XqR-bc"], name: "紀念公園 (Memento Park)",
      aliases: ["Memento Park ‒ Statue Park Museum", "Memento Park", "Statue Park"],
      description: "共產時期雕像公園，在市區西南郊。",
      officialWebsite: "https://www.mementopark.hu/",
      location: { lat: 47.4271, lng: 18.9963 },
    }, { id: "tkt_BUD_MEMENTO", name: "入園 (成人)", price: 3000, provenance: off("Memento Park 官方", "https://www.mementopark.hu/en/tickets/") }),
    one({
      id: "attr_BUD_009", googlePlaceIds: ["ChIJGbRBHW7cQUcR3db-N5BF4a0"], name: "恐怖之屋 (House of Terror)", isPopular: true,
      aliases: ["House of Terror", "Terror Háza", "House of Terror Museum"],
      description: "納粹與共產時期秘密警察總部改成的博物館。不在 Budapest Card 裡。",
      officialWebsite: "https://www.terrorhaza.hu/en",
      location: { lat: 47.5068, lng: 19.0652 },
    }, { id: "tkt_BUD_TERROR", name: "全票 (成人)", price: 4000, provenance: off("House of Terror 官方票價頁", "https://www.terrorhaza.hu/en/visitor-information/jegyarak") }),
  ],
  passes: [BKK_24H, BKK_72H, BUDAPEST_CARD_24H, BUDAPEST_CARD_48H, BUDAPEST_CARD_72H, BUDAPEST_CARD_96H, BUDAPEST_CARD_72H_PLUS, BUDAPEST_CARD_72H_FLEXI,
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_HU, ...INTERRAIL_GLOBAL,
  ],
};
