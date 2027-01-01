import { INTERRAIL_ES, INTERRAIL_GLOBAL } from "./interrail";
import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { ARTICKET_BARCELONA } from "./extracted/articket-barcelona";
import { BARCELONA_CARD_120H } from "./extracted/barcelona-card-120h";
import { BARCELONA_CARD_48H } from "./extracted/barcelona-card-48h";
import { BARCELONA_CARD_72H } from "./extracted/barcelona-card-72h";
import { BARCELONA_CARD_96H } from "./extracted/barcelona-card-96h";
import { BARCELONA_CARD_ESSENTIAL_120H } from "./extracted/barcelona-card-essential-120h";
import { BARCELONA_CARD_ESSENTIAL_72H } from "./extracted/barcelona-card-essential-72h";
import { BARCELONA_CARD_ESSENTIAL_96H } from "./extracted/barcelona-card-essential-96h";
import { BARCELONA_CARD_FAMILY_120H } from "./extracted/barcelona-card-family-120h";
import { BARCELONA_CARD_FAMILY_72H } from "./extracted/barcelona-card-family-72h";
import { BARCELONA_CARD_FAMILY_96H } from "./extracted/barcelona-card-family-96h";
import { HOLA_BARCELONA_120H } from "./extracted/hola-barcelona-120h";
import { HOLA_BARCELONA_48H } from "./extracted/hola-barcelona-48h";
import { HOLA_BARCELONA_72H } from "./extracted/hola-barcelona-72h";
import { HOLA_BARCELONA_96H } from "./extracted/hola-barcelona-96h";

// ==========================================
// 巴塞隆納
//
// 2026-12-10 照下一批熱門地區的規則挑官方票（PRD 4.2 阿姆斯特丹巴塞隆納那列）。路線用 Google（跟巴黎同一套）。
// 通票 15 張（Barcelona Card 48～120h、Essential 72～120h、Family 72～120h 大人、Articket、Hola Barcelona 48～120h）
// 都由對話中的 Claude 讀官方原文（程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66）。2026-12-16 接上網站。
// 景點門票由 Claude 2026-12-16 查官網成人全價（線上有折扣的用現場價：促銷價一律用原價）；
// 動物園、水族館、Tibidabo、Sant Pau 用巴塞隆納觀光局官方商店（thisisbarcelona.com）的原價。每筆出處寫在 provenance。
//
// 已知的限制：
//  - Barcelona Card 與 Essential 7 張「用到當年年底」，現在最晚 2027-12-31：2028 年的行程不會算這 7 張，
//    等官網公布 2028 價再更新（Camilla 2026-12-10 選甲；2027 價 2027-01-01 已換）。Family、Hola、Articket 不受影響
//  - 聖家堂、奎爾公園、巴特略之家、米拉之家不在任何一張通票裡：放進來是讓使用者看得到要另外買，而且都要預約時段
//  - 畢卡索美術館、MNAC 官網寫要預約，持卡也一樣（Articket 原文寫 MNAC 要預約）。照算，描述提醒
//  - 時區只能填一個固定值：填夏令時間 +2（旅遊旺季），冬天 +1 查班表會差一小時（跟巴黎一樣）
// ==========================================

/** 景點門票查官網的時間（2026-12-16，台灣凌晨） */
const CHECKED = "2026-12-15T19:30:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}
/** 巴塞隆納觀光局（Turisme de Barcelona）官方商店 */
const TIB = (path: string) => off("This is Barcelona（巴塞隆納觀光局官方商店）", `https://thisisbarcelona.com/tickets/${path}`);

export const BARCELONA_DATA: CityData = {
  locationInfo: {
    cityName: "巴塞隆納",
    countryName: "西班牙",
    countryCode: "ES",
    currencyCode: "EUR",
    currencySymbol: "€",
    // 夏令時間（UTC+2），理由同巴黎
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // 單程票（Bitllet senzill）1 區 €2.90。官方 TMB 頁沒寫金額，取自地鐵票價整理頁；不含機場兩站（機場票 €5.90）
  singleRideFare: 2.9,
  cities: [
    { cityName: "巴塞隆納", center: { lat: 41.3874, lng: 2.1686 }, hub: { name: "巴塞隆納聖哲車站", lat: 41.3792, lng: 2.1402 }, singleRideFare: 2.9 },
  ],
  hubs: [
    { id: "BCN", name: "巴塞隆納機場", lat: 41.2974, lng: 2.0833 },
    { id: "BCN_SANTS", name: "巴塞隆納聖哲車站", lat: 41.3792, lng: 2.1402 },
  ],
  // 別名：同一個館在 Barcelona Card（加泰隆尼亞文原名）、Family（英文）、Articket（英文）寫法不同，
  // 名稱比對要正規化後完全相同才算，所以三份條款看得到的寫法都放進來（規則 4）
  attractions: [
    {
      id: "attr_BCN_001", googlePlaceIds: ["ChIJk_s92NyipBIRUMnDG8Kq2Js"], name: "聖家堂 (Sagrada Família)", aliases: ["Sagrada Família", "Sagrada Familia", "Basílica de la Sagrada Família", "聖家族大教堂"], cityName: "巴塞隆納", isPopular: true,
      description: "不在任何一張通票裡。要先線上預約時段。",
      officialWebsite: "https://sagradafamilia.org/",
      location: { lat: 41.4036, lng: 2.1744 },
      ticketOptions: [
        { id: "tkt_SAGRADA", name: "大教堂＋博物館 (成人)", price: 26, buyUrl: "https://sagradafamilia.org/en/sagrada-familia-ticket", provenance: off("Sagrada Família 官方", "https://sagradafamilia.org/en/sagrada-familia-ticket"), flags: [] },
        { id: "tkt_SAGRADA_TOWERS", name: "含登塔 (成人)", price: 36, buyUrl: "https://sagradafamilia.org/en/sagrada-familia-ticket", provenance: off("Sagrada Família 官方", "https://sagradafamilia.org/en/sagrada-familia-ticket"), flags: [] },
      ],
    },
    {
      id: "attr_BCN_002", googlePlaceIds: ["ChIJq0HUUq6ipBIRWM6qGqALmok"], name: "奎爾公園 (Park Güell)", aliases: ["Park Güell", "Park Guell", "桂爾公園"], cityName: "巴塞隆納", isPopular: true,
      description: "不在任何一張通票裡。古蹟區要預約時段。",
      officialWebsite: "https://parkguell.barcelona/",
      location: { lat: 41.4145, lng: 2.1527 },
      ticketOptions: [{ id: "tkt_PARKGUELL", name: "一般票 (成人)", price: 18, provenance: off("Park Güell 官方", "https://parkguell.barcelona/en/planning-your-visit/prices-and-times"), flags: [] }],
    },
    {
      id: "attr_BCN_003", googlePlaceIds: ["ChIJYUFLSe2ipBIRD04uni940kA"], name: "巴特略之家 (Casa Batlló)", aliases: ["Casa Batlló", "Casa Batllo", "巴特婁之家"], cityName: "巴塞隆納", isPopular: true,
      description: "不在任何一張通票裡（Barcelona Card 只有折扣，比價沒算進去）。",
      officialWebsite: "https://www.casabatllo.es/",
      location: { lat: 41.3916, lng: 2.165 },
      ticketOptions: [{ id: "tkt_BATLLO", name: "General Visit (成人)", price: 29, description: "官網「起價 €29」，越早訂越便宜、旺季較貴。", provenance: off("Casa Batlló 官方", "https://www.casabatllo.es/en/visit/faqs/"), flags: [] }],
    },
    {
      id: "attr_BCN_004", googlePlaceIds: ["ChIJ1eGKmZOipBIRah43T2Kjn8Q"], name: "米拉之家 (La Pedrera)", aliases: ["La Pedrera", "Casa Milà", "La Pedrera-Casa Milà", "米拉公寓"], cityName: "巴塞隆納", isPopular: true,
      description: "不在任何一張通票裡。",
      officialWebsite: "https://www.lapedrera.com/",
      location: { lat: 41.3954, lng: 2.1619 },
      ticketOptions: [{ id: "tkt_PEDRERA", name: "La Pedrera Essential 白天 (成人)", price: 29, description: "官網「起價 €29」（9:00～17:30）。", provenance: off("La Pedrera 官方", "https://www.lapedrera.com/en/plan-your-visit/rates"), flags: [] }],
    },
    {
      id: "attr_BCN_005", googlePlaceIds: ["ChIJa-K8mf6ipBIRY8wAB3EeASc"], name: "畢卡索美術館 (Museu Picasso)", aliases: ["Museu Picasso", "Picasso Museum", "Museu Picasso de Barcelona"], cityName: "巴塞隆納", isPopular: true,
      description: "要先預約時段（持卡也要）。",
      officialWebsite: "https://museupicassobcn.cat/",
      location: { lat: 41.3852, lng: 2.1809 },
      ticketOptions: [{ id: "tkt_PICASSO", name: "館藏＋特展 (成人)", price: 15, description: "現場 €15、線上 €14。", provenance: off("Museu Picasso 官方", "https://museupicassobcn.cat/en/plan-your-visit/buy-tickets-and-opening-hours"), flags: [] }],
    },
    {
      id: "attr_BCN_006", googlePlaceIds: ["ChIJMU59xHGipBIRkdwlcgUWAYY"], name: "加泰隆尼亞國家藝術博物館 (MNAC)", aliases: ["Museu Nacional d'Art de Catalunya", "National Art Museum of Catalonia (MNAC)", "MNAC", "National Art Museum of Catalonia"], cityName: "巴塞隆納",
      description: "羅馬式壁畫，屋頂觀景台看全市。",
      officialWebsite: "https://www.museunacional.cat/",
      location: { lat: 41.3685, lng: 2.1534 },
      ticketOptions: [{ id: "tkt_MNAC", name: "一般票", price: 12, description: "含常設展、特展、屋頂觀景台。", provenance: off("MNAC 官方", "https://www.museunacional.cat/en/opening-hours-and-prices"), flags: [] }],
    },
    {
      id: "attr_BCN_007", googlePlaceIds: ["ChIJLcelLmmipBIRqmlJrcEfypY"], name: "米羅基金會 (Fundació Joan Miró)", aliases: ["Fundació Miró Barcelona", "Joan Miró Foundation", "Fundació Joan Miró"], cityName: "巴塞隆納",
      description: "米羅美術館，蒙特惠奇山上。",
      officialWebsite: "https://www.fmirobcn.org/",
      location: { lat: 41.3685, lng: 2.1597 },
      ticketOptions: [{ id: "tkt_MIRO", name: "一般票 (成人)", price: 18, description: "現場 €18、線上 €17。", provenance: off("Fundació Joan Miró 官方", "https://www.fmirobcn.org/en/accessibility/"), flags: [] }],
    },
    {
      id: "attr_BCN_008", googlePlaceIds: ["ChIJN7FiCkGipBIR1PJn6ohejww"], name: "蒙特惠奇城堡 (Castell de Montjuïc)", aliases: ["Castell de Montjuïc", "Montjuïc Castle", "Montjuic Castle"], cityName: "巴塞隆納",
      description: "山頂要塞，看港口。",
      officialWebsite: "https://ajuntament.barcelona.cat/castelldemontjuic/",
      location: { lat: 41.3634, lng: 2.1661 },
      ticketOptions: [{ id: "tkt_MONTJUIC_CASTLE", name: "一般票", price: 12, provenance: off("Castell de Montjuïc（巴塞隆納市政府）", "https://ajuntament.barcelona.cat/castelldemontjuic/en/node/125"), flags: [] }],
    },
    {
      id: "attr_BCN_009", googlePlaceIds: ["ChIJzdmhJBqYpBIR83dP63GAFSA"], name: "CosmoCaixa 科學博物館", aliases: ["Museu de la Ciència CosmoCaixa", "CosmoCaixa Science Museum", "CosmoCaixa"], cityName: "巴塞隆納",
      description: "親子科學館，室內雨林。16 歲以下免費。",
      officialWebsite: "https://cosmocaixa.org/",
      location: { lat: 41.4128, lng: 2.1315 },
      ticketOptions: [{ id: "tkt_COSMOCAIXA", name: "一般票", price: 8, provenance: TIB("cosmocaixa-science-museum-barcelona"), flags: [] }],
    },
    {
      id: "attr_BCN_010", googlePlaceIds: ["ChIJtWCztVSipBIRYJl5aFMSIDs"], name: "巴塞隆納水族館 (L'Aquàrium)", aliases: ["Barcelona Aquarium", "L'Aquàrium de Barcelona", "Aquarium Barcelona"], cityName: "巴塞隆納",
      description: "舊港的水族館。",
      officialWebsite: "https://www.aquariumbcn.com/",
      location: { lat: 41.3769, lng: 2.1844 },
      ticketOptions: [{ id: "tkt_AQUARIUM_BCN", name: "入館 (成人)", price: 31, provenance: TIB("barcelona-aquarium"), flags: [] }],
    },
    {
      id: "attr_BCN_011", googlePlaceIds: ["ChIJ7_YXNP6ipBIRGZsTMoXFZ3w"], name: "巴塞隆納動物園 (Zoo de Barcelona)", aliases: ["Barcelona Zoo", "Zoo de Barcelona"], cityName: "巴塞隆納",
      description: "城堡公園旁。",
      officialWebsite: "https://www.zoobarcelona.cat/",
      location: { lat: 41.3866, lng: 2.1886 },
      ticketOptions: [{ id: "tkt_ZOO_BCN", name: "入園 (成人)", price: 20.7, description: "原價 €20.70（線上 9 折）。", provenance: TIB("barcelona-zoo"), flags: [] }],
    },
    {
      id: "attr_BCN_012", googlePlaceIds: ["ChIJwYnKYCeYpBIRyz3MKkhZ5C8"], name: "提比達波遊樂園 (Tibidabo)", aliases: ["Tibidabo Amusement Park", "Parc d'Atraccions Tibidabo", "Tibidabo"], cityName: "巴塞隆納",
      description: "山頂百年遊樂園。",
      officialWebsite: "https://www.tibidabo.cat/",
      location: { lat: 41.4225, lng: 2.1194 },
      ticketOptions: [{ id: "tkt_TIBIDABO", name: "全區 (成人)", price: 39, provenance: TIB("parc-d-atraccions-tibidabo"), flags: [] }],
    },
    {
      id: "attr_BCN_013", googlePlaceIds: ["ChIJJ0AB4M-ipBIRj3HSiyLF-gE"], name: "聖保羅醫院 (Sant Pau Recinte Modernista)", aliases: ["Sant Pau Art Nouveau Site", "Sant Pau Recinte Modernista", "Recinte Modernista de Sant Pau"], cityName: "巴塞隆納",
      description: "新藝術風格醫院建築群，世界遺產。",
      officialWebsite: "https://santpaubarcelona.org/",
      location: { lat: 41.4113, lng: 2.1745 },
      ticketOptions: [{ id: "tkt_SANTPAU", name: "入場 (成人)", price: 18, provenance: TIB("sant-pau-modernist-complex"), flags: [] }],
    },
  ],
  passes: [HOLA_BARCELONA_48H, HOLA_BARCELONA_72H, HOLA_BARCELONA_96H, HOLA_BARCELONA_120H,
    BARCELONA_CARD_48H, BARCELONA_CARD_72H, BARCELONA_CARD_96H, BARCELONA_CARD_120H,
    BARCELONA_CARD_ESSENTIAL_72H, BARCELONA_CARD_ESSENTIAL_96H, BARCELONA_CARD_ESSENTIAL_120H,
    BARCELONA_CARD_FAMILY_72H, BARCELONA_CARD_FAMILY_96H, BARCELONA_CARD_FAMILY_120H,
    ARTICKET_BARCELONA,
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_ES, ...INTERRAIL_GLOBAL,
  ],
};
