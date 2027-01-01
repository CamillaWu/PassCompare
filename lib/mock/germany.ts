import { BERLIN_MUSEUM_ISLAND_DAY, MUNICH_RESIDENZ_2, MUNICH_RESIDENZ_3 } from "./joint-tickets";
import { INTERRAIL_DE, INTERRAIL_GLOBAL } from "./interrail";
import type { Attraction, Provenance } from "../types/schema";
import type { CityData } from "./data";
import { MUNICH_CITY_PASS_1 } from "./extracted/munich-city-pass-1";
import { MUNICH_CITY_PASS_2 } from "./extracted/munich-city-pass-2";
import { MUNICH_CITY_PASS_3 } from "./extracted/munich-city-pass-3";
import { MUNICH_CITY_PASS_4 } from "./extracted/munich-city-pass-4";
import { MUNICH_CITY_PASS_5 } from "./extracted/munich-city-pass-5";
import { MUNICH_CARD_1 } from "./extracted/munich-card-1";
import { MUNICH_CARD_2 } from "./extracted/munich-card-2";
import { MUNICH_CARD_3 } from "./extracted/munich-card-3";
import { MUNICH_CARD_4 } from "./extracted/munich-card-4";
import { MUNICH_CARD_5 } from "./extracted/munich-card-5";
import { BAVARIAN_PALACES_14D } from "./extracted/bavarian-palaces-14d";
import { BAYERN_TICKET } from "./extracted/bayern-ticket";
import { BERLIN_WELCOMECARD_AB_2D } from "./extracted/berlin-welcomecard-ab-2d";
import { BERLIN_WELCOMECARD_AB_3D } from "./extracted/berlin-welcomecard-ab-3d";
import { BERLIN_WELCOMECARD_AB_4D } from "./extracted/berlin-welcomecard-ab-4d";
import { BERLIN_WELCOMECARD_AB_5D } from "./extracted/berlin-welcomecard-ab-5d";
import { BERLIN_WELCOMECARD_AB_6D } from "./extracted/berlin-welcomecard-ab-6d";
import { BERLIN_WELCOMECARD_AI_2D } from "./extracted/berlin-welcomecard-all-inclusive-2d";
import { BERLIN_WELCOMECARD_AI_3D } from "./extracted/berlin-welcomecard-all-inclusive-3d";
import { BERLIN_WELCOMECARD_AI_4D } from "./extracted/berlin-welcomecard-all-inclusive-4d";
import { BERLIN_WELCOMECARD_AI_5D } from "./extracted/berlin-welcomecard-all-inclusive-5d";
import { BERLIN_WELCOMECARD_AI_6D } from "./extracted/berlin-welcomecard-all-inclusive-6d";
import { BERLIN_WELCOMECARD_MUSEUM_ISLAND } from "./extracted/berlin-welcomecard-museum-island";
import { withBerlinDiscounts } from "./city-card-discounts";
import { MUSEUM_PASS_BERLIN } from "./extracted/museum-pass-berlin";
import { BVG_24H, MVV_DAY, MVV_WEEK } from "./germany-transit";

// ==========================================
// 德國（慕尼黑＋新天鵝堡、柏林）
//
// 2026-12-10 照規則挑票（PRD 4.2），2026-12-11 接進網站。照義大利的做法：好幾個城市放同一個地區，路線用 Google。
// 景點門票由 Claude 查官網成人全價（2026-12-11），每筆出處寫在 provenance；整理在 vault《【對照表】比價王：德國門票價格》。
// 通票：24 張由對話中的 Claude 讀官方條款（程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66），
// MVV 一日票、週票、BVG 24 小時票手寫（germany-transit.ts，2027 價）。
//
// 已知的限制：
//  - 時區只能填一個固定值：填夏令時間 +2（跟奧地利、義大利一樣）
//  - 城市之間的火車（慕尼黑－福森、慕尼黑－柏林）沒有手寫票價：Google 多半沒有德國火車票價，會用市內單程估，少算。
//    Bayern-Ticket 的範圍原文只寫「巴伐利亞全州區域車」、沒有站表，讀條款時標了「沒寫清楚」，引擎當不確定（可能再省）
//  - 新天鵝堡網購場次另收 €2.50 預約費、不加進票價（持 14 日票網購也要付，加進去會讓通票看起來多省）
// ==========================================

/** 景點門票查官網的時間（2026-12-11，台灣晚上） */
const CHECKED = "2026-12-11T13:30:00Z";

function off(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: CHECKED, is_official: true };
}

const SCHLOSS = off("巴伐利亞城堡管理局 2026 年票價表", "https://www.schloss.bayern.de/englisch/service/tourism/preise2026_engl.pdf");
const SMB = (slug: string) => off("柏林國家博物館（SMB）官網票價頁", `https://www.smb.museum/en/museums-institutions/${slug}/plan-your-visit/prices-tickets/`);

/** 一個景點一種票（通票條款多半一館一行，一館一票名稱比對才對得到，見 name-match.ts 規則 2） */
function one(a: Omit<Attraction, "ticketOptions" | "isPopular"> & { isPopular?: boolean }, ticket: { id: string; name: string; price: number; description?: string; buyUrl?: string; provenance: Provenance }): Attraction {
  return { isPopular: false, ...a, ticketOptions: [{ ...ticket, flags: [] }] };
}

export const GERMANY_DATA: CityData = {
  locationInfo: {
    cityName: "德國",
    countryName: "德國",
    countryCode: "DE",
    currencyCode: "EUR",
    currencySymbol: "€",
    // 夏令時間（UTC+2），理由同奧地利
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // 慕尼黑 MVV Zone M 單程 €4.20（2026 價目表；2027 新聞稿寫單程票價不變）
  singleRideFare: 4.2,
  cities: [
    { cityName: "慕尼黑", center: { lat: 48.1374, lng: 11.5755 }, hub: { name: "慕尼黑中央車站", lat: 48.1402, lng: 11.5600 }, singleRideFare: 4.2 },
    // 福森：新天鵝堡山下的小鎮，景點走路或搭當地公車。單程只是查不到票價時的估算值，用慕尼黑同一個數字（沒查當地票價）
    { cityName: "福森", center: { lat: 47.5696, lng: 10.7004 }, hub: { name: "福森車站", lat: 47.5664, lng: 10.6966 }, singleRideFare: 4.2 },
    // 柏林 AB 單程 €4.00（BVG 2027 價目表：2027 年不變）
    { cityName: "柏林", center: { lat: 52.5200, lng: 13.4050 }, hub: { name: "柏林中央車站", lat: 52.5251, lng: 13.3694 }, singleRideFare: 4 },
  ],
  hubs: [
    { id: "MUC", name: "慕尼黑機場", lat: 48.3538, lng: 11.7861 },
    { id: "MUENCHEN_HBF", name: "慕尼黑中央車站", lat: 48.1402, lng: 11.5600 },
    { id: "FUESSEN", name: "福森車站", lat: 47.5664, lng: 10.6966 },
    { id: "BERLIN_HBF", name: "柏林中央車站", lat: 52.5251, lng: 13.3694 },
    { id: "BER", name: "柏林布蘭登堡機場", lat: 52.3667, lng: 13.5033 },
  ],
  // 別名：通票條款的原名（Munich City Pass「Residence Museum」、城堡 14 日票「Munich Residence」、
  // WelcomeCard「Berlin Television Tower (Fernsehturm)」）。名稱比對要正規化後完全相同（括號內會拿掉），所以把條款寫法都放進來
  attractions: [
    // ---- 慕尼黑 ----
    one({
      id: "attr_MUC_001", googlePlaceIds: ["ChIJD7WRMs11nkcRJhycj-Mr7VU"], name: "慕尼黑王宮博物館 (Residenzmuseum)", aliases: ["Residence Museum", "Munich Residence", "Residenz München", "Residenzmuseum", "慕尼黑王宮", "慕尼黑王宮博物館"], cityName: "慕尼黑", isPopular: true,
      description: "巴伐利亞王室的城市宮殿。寶物館、屈維利埃劇院另外買票。",
      officialWebsite: "https://www.residenz-muenchen.de/", location: { lat: 48.1414, lng: 11.5781 },
    }, { id: "tkt_MUC_RESIDENZ", name: "王宮博物館 (成人)", price: 10, description: "加寶物館聯票 €15、再加屈維利埃劇院 €20。", provenance: SCHLOSS }),
    one({
      id: "attr_MUC_002", googlePlaceIds: ["ChIJD7WRMs11nkcRJhycj-Mr7VU"], name: "王宮寶物館 (Treasury)", aliases: ["Treasury at Residence Museum", "Munich: Treasury", "Schatzkammer der Residenz", "Treasury of the Munich Residence"], cityName: "慕尼黑",
      description: "王宮裡的王冠、珠寶收藏。",
      officialWebsite: "https://www.residenz-muenchen.de/", location: { lat: 48.1414, lng: 11.5781 },
    }, { id: "tkt_MUC_TREASURY", name: "寶物館 (成人)", price: 10, provenance: SCHLOSS }),
    one({
      id: "attr_MUC_003", googlePlaceIds: ["ChIJrWV_DYx1nkcRpcw2bw86x-4"], name: "屈維利埃劇院 (Cuvilliés Theatre)", aliases: ["Cuvilliés Theatre", "Cuvilliés Theatre – the theatre of the Munich Residence", "Cuvilliés-Theater"], cityName: "慕尼黑",
      description: "王宮裡的洛可可劇院。",
      officialWebsite: "https://www.residenz-muenchen.de/", location: { lat: 48.1405, lng: 11.5791 },
    }, { id: "tkt_MUC_CUVILLIES", name: "屈維利埃劇院 (成人)", price: 5, provenance: SCHLOSS }),
    one({
      id: "attr_MUC_004", googlePlaceIds: ["ChIJLWiif8x3nkcRZm0epRZWTCc"], name: "寧芬堡宮 (Nymphenburg Palace)", aliases: ["Nymphenburg Palace", "Schloss Nymphenburg", "寧芬堡"], cityName: "慕尼黑", isPopular: true,
      description: "巴洛克夏宮。馬廄博物館、園中小宮另外買票；夏季聯票 €20、冬季 €16。",
      officialWebsite: "https://www.schloss-nymphenburg.de/", location: { lat: 48.1583, lng: 11.5033 },
    }, { id: "tkt_MUC_NYMPHENBURG", name: "宮殿 (成人)", price: 10, provenance: SCHLOSS }),
    one({
      id: "attr_MUC_005", googlePlaceIds: ["ChIJF1Rr1sp3nkcROPhmeetA96c"], name: "寧芬堡馬廄博物館 (Marstallmuseum)", aliases: ["Marstall Museum in Nymphenburg Palace", "Marstallmuseum / Museum of Nymphenburg Porcelain", "Marstallmuseum"], cityName: "慕尼黑",
      description: "王室馬車與寧芬堡瓷器博物館。",
      officialWebsite: "https://www.schloss-nymphenburg.de/", location: { lat: 48.1567, lng: 11.5022 },
    }, { id: "tkt_MUC_MARSTALL", name: "馬廄博物館 (成人)", price: 8, provenance: SCHLOSS }),
    one({
      id: "attr_MUC_006", googlePlaceIds: ["ChIJ73Aj06zYnUcRFOO8irGMjTk"], name: "名人堂與巴伐利亞雕像 (Bavaria Statue)", aliases: ["Hall of Fame and Bavaria statue", "Hall of Fame and Statue of Bavaria", "Bavaria Statue", "Ruhmeshalle und Bavaria"], cityName: "慕尼黑",
      description: "可爬進雕像頭部看特蕾莎草坪（啤酒節會場）。冬季關閉。",
      officialWebsite: "https://www.schloesser.bayern.de/", location: { lat: 48.1310, lng: 11.5464 },
    }, { id: "tkt_MUC_BAVARIA", name: "雕像登頂 (成人)", price: 5, provenance: SCHLOSS }),
    one({
      id: "attr_MUC_007", googlePlaceIds: ["ChIJ01CaE2PfnUcRUpb8Ylg-UXo"], name: "德意志博物館 (Deutsches Museum)", aliases: ["Deutsches Museum Munich", "Deutsches Museum", "德意志博物館"], cityName: "慕尼黑", isPopular: true,
      description: "博物館島上的本館。交通中心、施萊斯海姆飛機館另外買票（各 €9）。",
      officialWebsite: "https://www.deutsches-museum.de/", location: { lat: 48.1299, lng: 11.5834 },
    }, { id: "tkt_MUC_DEUTSCHES_MUSEUM", name: "本館 (成人)", price: 16, description: "2026-01-28 起 €16。", provenance: off("Deutsches Museum 官網（2026-01-28 起票價）", "https://www.deutsches-museum.de/en/museum/current-news/slight-increase-in-admission-prices") }),
    one({
      id: "attr_MUC_008", googlePlaceIds: ["ChIJ12nAjO51nkcRt8DRlE8kWIE"], name: "老繪畫陳列館 (Alte Pinakothek)", aliases: ["Alte Pinakothek – art museum", "Alte Pinakothek"], cityName: "慕尼黑", isPopular: true,
      description: "歐洲古典繪畫。週日常設展 €1。",
      officialWebsite: "https://www.pinakothek.de/", location: { lat: 48.1482, lng: 11.5700 },
      // 官網同一頁寫兩個價：常設展 €9、上方另寫 €12（含特展）。用常設展 €9：單買價寫低一點，通票不會看起來多省（保守）
    }, { id: "tkt_MUC_ALTE_PINAKOTHEK", name: "常設展 (成人)", price: 9, description: "官網另寫含特展 €12；週日 €1。", provenance: off("Pinakotheken 官網參觀資訊", "https://www.pinakothek.de/en/visit") }),
    one({
      id: "attr_MUC_009", googlePlaceIds: ["ChIJW8LuYO51nkcRZqoW2f9yn8c"], name: "現代藝術陳列館 (Pinakothek der Moderne)", aliases: ["Pinakothek der Moderne – art museum", "Pinakothek der Moderne"], cityName: "慕尼黑",
      description: "現代藝術、設計、建築。週日 €1。",
      officialWebsite: "https://www.pinakothek.de/", location: { lat: 48.1472, lng: 11.5722 },
    }, { id: "tkt_MUC_PINAKOTHEK_MODERNE", name: "入館 (成人)", price: 10, provenance: off("Pinakotheken 官網參觀資訊", "https://www.pinakothek.de/en/visit") }),
    {
      id: "attr_MUC_010", googlePlaceIds: ["ChIJKYyvHoVznkcRDFz1y8Va38o"], name: "拜仁慕尼黑博物館 (FC Bayern Museum)", aliases: ["FC Bayern Museum", "FC Bayern Erlebniswelt"], cityName: "慕尼黑",
      description: "安聯球場裡的球隊博物館（不含球場導覽）。",
      officialWebsite: "https://fcbayern.com/museum/", location: { lat: 48.2188, lng: 11.6247 }, isPopular: false,
      // 官網寫 2027 年 1 月起漲到 €15
      ticketOptions: [{ id: "tkt_MUC_FCB_MUSEUM", name: "博物館 (成人)", price: 12, priceByDate: [{ from: "2027-01-01", to: "2027-12-31", price: 15, note: "2027 年起票價" }], description: "14 歲以上。2027 年 1 月起 €15。", provenance: off("FC Bayern Museum 官網票價", "https://fcbayern.com/museum/en/visitor-information/prices"), flags: [] }],
    },
    // ---- 福森（新天鵝堡）----
    one({
      id: "attr_FUS_001", googlePlaceIds: ["ChIJXaNOxMr3nEcRo7ud02uGpsg","ChIJBRioGcv3nEcRKCTYxPBkaC0"], name: "新天鵝堡 (Neuschwanstein Castle)", aliases: ["Neuschwanstein Castle", "Schloss Neuschwanstein", "Neuschwanstein", "新天鵝城堡"], cityName: "福森", isPopular: true,
      description: "只能跟導覽、定時入場。網購或預約每張另收 €2.50。",
      officialWebsite: "https://www.neuschwanstein.de/", location: { lat: 47.5576, lng: 10.7498 },
      // 網購預約費 €2.50 不加進票價：持城堡 14 日票網購場次也要付，加進去會讓通票看起來多省（保守）
    }, { id: "tkt_FUS_NEUSCHWANSTEIN", name: "導覽入場 (成人)", price: 21, description: "另收網購／預約費 €2.50。", buyUrl: "https://www.hohenschwangau.de/en/tours-tickets/official-tickets", provenance: off("Ticket-Center Hohenschwangau 官方票價（2026-01-01 起）", "https://www.hohenschwangau.de/tickets-fuehrung/ticketpreise-1-1") }),
    one({
      id: "attr_FUS_002", googlePlaceIds: ["ChIJh24YuUn2nEcRGNZJt6DvLDE"], name: "高天鵝堡 (Hohenschwangau Castle)", aliases: ["Hohenschwangau Castle", "Schloss Hohenschwangau", "舊天鵝堡"], cityName: "福森",
      description: "新天鵝堡對面的城堡，屬維特爾斯巴赫家族基金會，城堡 14 日票不含。",
      officialWebsite: "https://www.hohenschwangau.de/", location: { lat: 47.5554, lng: 10.7364 },
    }, { id: "tkt_FUS_HOHENSCHWANGAU", name: "導覽入場 (成人)", price: 23.5, description: "另收網購／預約費 €2.50。", buyUrl: "https://www.hohenschwangau.de/en/tours-tickets/official-tickets", provenance: off("Ticket-Center Hohenschwangau 官方票價（2026-01-01 起）", "https://www.hohenschwangau.de/tickets-fuehrung/ticketpreise-1-1") }),
    // ---- 柏林 ----
    one({
      id: "attr_BER_001", googlePlaceIds: ["ChIJ6_8UkB9OqEcRoeRJQ0j8-sg"], name: "柏林電視塔 (Fernsehturm)", aliases: ["Berlin Television Tower (Fernsehturm)", "Berlin TV Tower", "Berliner Fernsehturm", "Fernsehturm Berlin", "Berlin Television Tower"], cityName: "柏林", isPopular: true,
      description: "觀景台。官網標「起價」，熱門時段可能更貴。",
      officialWebsite: "https://tv-turm.de/", location: { lat: 52.5208, lng: 13.4094 },
    }, { id: "tkt_BER_TV_TOWER", name: "Standard ticket (成人)", price: 20, description: "官網寫「from 20.00€」，照起價算（少算，保守）。", buyUrl: "https://tv-turm.de/en/tickets", provenance: off("Berlin TV Tower 官網票種頁", "https://tv-turm.de/en/tickets") }),
    one({
      id: "attr_BER_002", googlePlaceIds: ["ChIJVzpGU95RqEcRZJgnyr-ZDC0"], name: "東德博物館 (DDR Museum)", aliases: ["DDR Museum (GDR Museum)", "DDR Museum", "GDR Museum"], cityName: "柏林", isPopular: true,
      description: "東德日常生活博物館。",
      officialWebsite: "https://www.ddr-museum.de/", location: { lat: 52.5194, lng: 13.4027 },
    }, { id: "tkt_BER_DDR_MUSEUM", name: "入館 (成人)", price: 13.9, provenance: off("DDR Museum 官網參觀資訊", "https://www.ddr-museum.de/en/visit") }),
    one({
      id: "attr_BER_003", googlePlaceIds: ["ChIJS8OUk91RqEcRNauNAPV5P40"], name: "新博物館 (Neues Museum)", aliases: ["Neues Museum", "Neues Museum Berlin"], cityName: "柏林", isPopular: true,
      description: "博物館島。埃及館的娜芙蒂蒂胸像。博物館島 1 日聯票 €24。",
      officialWebsite: "https://www.smb.museum/", location: { lat: 52.5200, lng: 13.3978 },
    }, { id: "tkt_BER_NEUES_MUSEUM", name: "入館 (成人)", price: 14, provenance: SMB("neues-museum") }),
    one({
      id: "attr_BER_004", googlePlaceIds: ["ChIJM28dat1RqEcRu_1H_QZRHrY"], name: "舊博物館 (Altes Museum)", aliases: ["Altes Museum"], cityName: "柏林",
      description: "博物館島。希臘羅馬古物。",
      officialWebsite: "https://www.smb.museum/", location: { lat: 52.5195, lng: 13.3985 },
    }, { id: "tkt_BER_ALTES_MUSEUM", name: "入館 (成人)", price: 14, provenance: SMB("altes-museum") }),
    one({
      id: "attr_BER_005", googlePlaceIds: ["ChIJM28dat1RqEcRC0AVNUpwAuk"], name: "舊國家美術館 (Alte Nationalgalerie)", aliases: ["Alte Nationalgalerie"], cityName: "柏林",
      description: "博物館島。19 世紀繪畫雕塑。",
      officialWebsite: "https://www.smb.museum/", location: { lat: 52.5209, lng: 13.3981 },
      // 官網現在只賣含特展的票 €16（2025-10 公告不含特展 €14，但票價頁已經沒有這張）
    }, { id: "tkt_BER_ALTE_NATIONALGALERIE", name: "含特展 (成人)", price: 16, provenance: SMB("alte-nationalgalerie") }),
    one({
      id: "attr_BER_006", googlePlaceIds: ["ChIJM28dat1RqEcRTsl_gN7v4jk"], name: "博德博物館 (Bode-Museum)", aliases: ["Bode-Museum", "Bode Museum"], cityName: "柏林",
      description: "博物館島。雕塑、拜占庭藝術、錢幣。",
      officialWebsite: "https://www.smb.museum/", location: { lat: 52.5220, lng: 13.3946 },
    }, { id: "tkt_BER_BODE", name: "入館 (成人)", price: 14, provenance: SMB("bode-museum") }),
    one({
      id: "attr_BER_007", googlePlaceIds: ["ChIJQ18KmuVRqEcR1FOxCIqMflU"], name: "佩加蒙全景館 (Pergamonmuseum. Das Panorama)", aliases: ["Pergamonmuseum. Das Panorama", "Pergamonmuseum - Das Panorama", "Pergamon Panorama"], cityName: "柏林",
      description: "佩加蒙博物館本館整修中（2027 起分段開放），這是對面的 360 度全景館。",
      officialWebsite: "https://www.smb.museum/", location: { lat: 52.5212, lng: 13.3955 },
    }, { id: "tkt_BER_PERGAMON_PANORAMA", name: "入館 (成人)", price: 12, provenance: SMB("pergamonmuseum-das-panorama") }),
    one({
      id: "attr_BER_008", googlePlaceIds: ["ChIJnZP4HtxRqEcRw0epcRGQ-_k"], name: "德國歷史博物館 (Deutsches Historisches Museum)", aliases: ["Deutsches Historisches Museum (German History Museum)", "Deutsches Historisches Museum", "German History Museum", "DHM"], cityName: "柏林",
      description: "軍械庫本館與常設展關閉整修，只開貝聿銘新館的特展。全部特展聯票 €10。",
      officialWebsite: "https://www.dhm.de/", location: { lat: 52.5178, lng: 13.3962 },
    }, { id: "tkt_BER_DHM", name: "單一特展 (成人)", price: 7, provenance: off("Deutsches Historisches Museum 官網票價", "https://www.dhm.de/en/visit/admission-and-tickets") }),
    one({
      id: "attr_BER_009", googlePlaceIds: ["ChIJ3eWqqpRRqEcRjILZ3j4y0Hs"], name: "自然史博物館 (Museum für Naturkunde)", aliases: ["Museum für Naturkunde Berlin (Museum of Natural History)", "Museum für Naturkunde Berlin", "Museum für Naturkunde", "Natural History Museum Berlin"], cityName: "柏林",
      description: "恐龍骨架。",
      officialWebsite: "https://www.museumfuernaturkunde.berlin/", location: { lat: 52.5305, lng: 13.3792 },
    }, { id: "tkt_BER_NATURKUNDE", name: "入館 (成人)", price: 11, provenance: off("Museum für Naturkunde 官網參觀資訊", "https://www.museumfuernaturkunde.berlin/en/plan-your-visit/") }),
  ],
  passes: [MVV_DAY, MVV_WEEK, BVG_24H, MUNICH_RESIDENZ_2, MUNICH_RESIDENZ_3, BERLIN_MUSEUM_ISLAND_DAY,
    MUNICH_CITY_PASS_1, MUNICH_CITY_PASS_2, MUNICH_CITY_PASS_3, MUNICH_CITY_PASS_4, MUNICH_CITY_PASS_5,
    MUNICH_CARD_1, MUNICH_CARD_2, MUNICH_CARD_3, MUNICH_CARD_4, MUNICH_CARD_5,
    BAVARIAN_PALACES_14D, BAYERN_TICKET,
    // 折扣清單在官網夥伴頁，介紹頁沒寫（規則 8.10）
    ...[BERLIN_WELCOMECARD_AB_2D, BERLIN_WELCOMECARD_AB_3D, BERLIN_WELCOMECARD_AB_4D, BERLIN_WELCOMECARD_AB_5D, BERLIN_WELCOMECARD_AB_6D].map(withBerlinDiscounts),
    BERLIN_WELCOMECARD_AI_2D, BERLIN_WELCOMECARD_AI_3D, BERLIN_WELCOMECARD_AI_4D, BERLIN_WELCOMECARD_AI_5D, BERLIN_WELCOMECARD_AI_6D,
    withBerlinDiscounts(BERLIN_WELCOMECARD_MUSEUM_ISLAND), MUSEUM_PASS_BERLIN,
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_DE, ...INTERRAIL_GLOBAL,
  ],
};
