import { INTERRAIL_IT, INTERRAIL_GLOBAL } from "./interrail";
import type { Pass, Provenance } from "../types/schema";
import type { CityData } from "./data";
import { ACTV_1D } from "./extracted/actv-1d";
import { ACTV_2D } from "./extracted/actv-2d";
import { ACTV_3D } from "./extracted/actv-3d";
import { ACTV_7D } from "./extracted/actv-7d";
import { FIRENZECARD } from "./extracted/firenzecard";
import { ITALIA_IN_TOUR_3 } from "./extracted/italia-in-tour-3";
import { MUVE_MUSEUM_PASS } from "./extracted/muve-museum-pass";
import { OMNIA_72H } from "./extracted/omnia-72h";
import { ROMA_PASS_48 } from "./extracted/roma-pass-48";
import { ROMA_PASS_72 } from "./extracted/roma-pass-72";
import { GOCITY_ROME_EXPLORER_2 } from "./extracted/gocity-rome-explorer-2";
import { GOCITY_ROME_EXPLORER_3 } from "./extracted/gocity-rome-explorer-3";
import { GOCITY_ROME_EXPLORER_4 } from "./extracted/gocity-rome-explorer-4";
import { GOCITY_ROME_EXPLORER_5 } from "./extracted/gocity-rome-explorer-5";
import { GOCITY_ROME_EXPLORER_6 } from "./extracted/gocity-rome-explorer-6";
import { GOCITY_ROME_EXPLORER_7 } from "./extracted/gocity-rome-explorer-7";
import { FLORENCE_GAMB_48H, FLORENCE_GAMB_72H, VENICE_18C, VENICE_ISLANDS } from "./joint-tickets";
import { ATAC_24H, ATAC_48H, ATAC_72H, ATAC_CIS } from "./italy-atac";

// ==========================================
// 義大利（羅馬、佛羅倫斯、威尼斯）
//
// 2026-12-09 Camilla 選 1甲：三城一起做（PRD 4.2）。路線用 Google（跟奧地利同一套）。
// 景點門票由 Claude 查官網成人全價，整理在 vault《【對照表】比價王：義大利門票價格》，每筆出處寫在 provenance。
// 通票：9 張官方通票、7 張商業卡由對話中的 Claude 讀官方條款（程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66），ATAC 4 張手寫（italy-atac.ts）。
//
// 通票 2026-12-10 接好，不帶 MOCK_DATA（放進 REAL_DATA_REGIONS）。API 額度入帳後會再獨立重讀＋核對。
//
// 已知的限制：
//  - 時區只能填一個固定值：填夏令時間 +2（旅遊旺季），冬天 +1 查班表會差一小時（跟奧地利一樣）
//  - 很多景點預約費另收：不加進票價、寫在說明。持通票預約可能也要付，加進去會讓通票看起來多省（保守）
// ==========================================

/** 景點門票查官網的時間（2026-12-09，台灣傍晚） */
const CHECKED = "2026-12-09T10:00:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

/** 威尼斯單館票、MUVE 聯票重查的時間（台灣 2027-01-02 凌晨） */
const CHECKED_MUVE = "2027-01-01T19:20:00Z";

/** 補聯票時重查的門票（台灣 2027-01-02 清晨） */
const CHECKED_JOINT = "2027-01-01T20:58:00Z";

/** Trenitalia 官方購票網站查的全價（2026-12-09 查當天班次，起價＝Base 全價） */
const TRENITALIA = off("Trenitalia 官方購票網站（2026-12-09 查當天班次，Base 全價）", "https://www.trenitalia.com/en.html");

/**
 * 條款的寫法跟門票名稱差太多，自動比對（要完全相同）對不到，由人看過官網後指定（2027-01-02）。
 * 為什麼不加進景點別名：別名也拿來認行程裡的地名，「莫契尼哥宮」「蕾絲博物館」會從聯票裡的那個地點變成整張聯票的景點。
 */
const MANUAL_MATCH: Record<string, string> = {
  // ---- MUVE Museum Pass ----
  // 總督宮、柯雷爾沒有單賣，都對到聖馬可廣場那張聯票；其他館各有單館票，各對各的
  "Doge’s Palace": "tkt_SAN_MARCO_MUSEUMS",
  "combined itinerary of Museo Correr, Museo Archeologico Nazionale, Monumental Rooms of the Biblioteca Nazionale Marciana": "tkt_SAN_MARCO_MUSEUMS",
  "Ca’ Rezzonico – Museum of 18th Century Venice": "tkt_CA_REZZONICO",
  "Museum of Palazzo Mocenigo": "tkt_MOCENIGO",
  "Carlo Goldoni’s House": "tkt_GOLDONI",
  "Glass Museum, Murano": "tkt_MUSEO_VETRO",
  "Lace Museum, Burano": "tkt_MERLETTO",
  "Torcello Museum": "tkt_TORCELLO",
  // ---- Go City 羅馬 Explorer ----
  // 賣的是「門票＋語音導覽或專人帶入場」。對到一般門票，導覽的價值不算進省下的錢（保守，CLAUDE.md 規則 3）。
  // 「Roman Forum and Palatine Hill Experience」不含競技場、卡拉卡拉是「租腳踏車」方案，都不等於那張門票，不對
  "Colosseum, Roman Forum and Palatine Hill with audio tour and multimedia video": "tkt_COLOSSEO_24H",
  "Vatican Museums and Sistine Chapel - reserved entry": "tkt_VATICAN_MUSEUMS",
  "Castel Sant'Angelo hosted entrance & skip the line ticket with audio guide": "tkt_CASTEL_SANTANGELO",
  "Pantheon: Reserved Entrance with Audioguide": "tkt_PANTHEON",
  "Borghese Gallery with Audioguide": "tkt_BORGHESE",
  "Capitoline Museum & Audio Guide of the City of Rome": "tkt_CAPITOLINI",
};

const withManualMatch = (pass: Pass): Pass => ({
  ...pass,
  coverage: pass.coverage.map(c => c.match || !MANUAL_MATCH[c.nameInTerms] ? c : { ...c, match: { ticketId: MANUAL_MATCH[c.nameInTerms], method: "manual" as const } }),
});

export const ITALY_DATA: CityData = {
  locationInfo: {
    cityName: "義大利",
    countryName: "義大利",
    countryCode: "IT",
    currencyCode: "EUR",
    currencySymbol: "€",
    // 夏令時間（UTC+2），理由同奧地利
    utcOffsetMinutes: 120,
    routeProvider: "google",
  },
  // 羅馬 BIT 100 分鐘單程 €1.50（2025-07 漲價時 BIT 沒漲，turismoroma.it）
  singleRideFare: 1.5,
  cities: [
    { cityName: "羅馬", center: { lat: 41.8986, lng: 12.4769 }, hub: { name: "羅馬特米尼車站", lat: 41.9009, lng: 12.5018 }, singleRideFare: 1.5 },
    // 佛羅倫斯 Autolinee Toscane 公車、電車單程 2026-08-01 起 €2（原 €1.70，La Nazione 報導）。
    // 景點多半走路到得了，單程只是查不到票價時的估算值
    { cityName: "佛羅倫斯", center: { lat: 43.7731, lng: 11.2558 }, hub: { name: "佛羅倫斯新聖母瑪利亞車站", lat: 43.7765, lng: 11.2479 }, singleRideFare: 2 },
    // 威尼斯水上巴士單程 €9.50（75 分鐘，veneziaunica.it 2026-12-09 核對）。單程很貴，所以 ACTV 1～7 天卡常常划算
    { cityName: "威尼斯", center: { lat: 45.4372, lng: 12.3346 }, hub: { name: "威尼斯聖露西亞車站", lat: 45.4413, lng: 12.3211 }, singleRideFare: 9.5 },
  ],
  hubs: [
    { id: "FCO", name: "羅馬菲烏米奇諾機場", lat: 41.8003, lng: 12.2389 },
    { id: "ROMA_TERMINI", name: "羅馬特米尼車站", lat: 41.9009, lng: 12.5018 },
    { id: "FIRENZE_SMN", name: "佛羅倫斯新聖母瑪利亞車站", lat: 43.7765, lng: 11.2479 },
    { id: "VENEZIA_SL", name: "威尼斯聖露西亞車站", lat: 45.4413, lng: 12.3211 },
    { id: "VCE", name: "威尼斯馬可波羅機場", lat: 45.5053, lng: 12.3519 },
  ],
  // ---- 城市之間的火車（照奧地利的做法手寫，Trenitalia 官方 Base 全價）----
  // 為什麼手寫：Google 在義大利多半沒有火車票價，引擎會用市內單程（€1.50）估一段 €55 的高鐵，少算太多。
  // 每段放兩個選項：高鐵（快、貴）與區域火車（慢、便宜，Italia in Tour 只能搭這種）。
  // 早買有 Economy／Super Economy 折扣，寫在路線名稱裡；填全價是因為折扣票有名額、不一定買得到。
  // 起點給整個城市的範圍（羅馬 6 公里、佛羅倫斯 3 公里、威尼斯本島 2.5 公里），飯店到車站不另算錢（少算，保守）
  manualRoutes: [
    {
      from: { name: "羅馬市區", lat: 41.8986, lng: 12.4769, radiusKm: 6 },
      to: { name: "佛羅倫斯市區", lat: 43.7731, lng: 11.2558, radiusKm: 3 },
      options: [
        { minutes: 96, fare: 55, steps: [{ mode: "rail", operatorName: "Trenitalia", lineName: "Frecciarossa 高鐵（Base 全價；早買 Economy 更便宜）", minutes: 96, fromStop: { name: "Roma Termini" }, toStop: { name: "Firenze S. M. Novella" } }] },
        { minutes: 268, fare: 25.75, steps: [{ mode: "rail", operatorName: "Trenitalia", lineName: "Regionale Veloce 區域快車（轉 1 次）", minutes: 268, fromStop: { name: "Roma Termini" }, toStop: { name: "Firenze S. M. Novella" } }] },
      ],
      bothEndsOnly: true,
      provenance: TRENITALIA,
    },
    {
      from: { name: "佛羅倫斯市區", lat: 43.7731, lng: 11.2558, radiusKm: 3 },
      to: { name: "威尼斯本島", lat: 45.4372, lng: 12.3346, radiusKm: 2.5 },
      options: [
        { minutes: 134, fare: 59, steps: [{ mode: "rail", operatorName: "Trenitalia", lineName: "Frecciarossa 高鐵（Base 全價；早買 Economy 更便宜）", minutes: 134, fromStop: { name: "Firenze S. M. Novella" }, toStop: { name: "Venezia S. Lucia" } }] },
        { minutes: 251, fare: 22.65, steps: [{ mode: "rail", operatorName: "Trenitalia", lineName: "區域火車（轉 2 次）", minutes: 251, fromStop: { name: "Firenze S. M. Novella" }, toStop: { name: "Venezia S. Lucia" } }] },
      ],
      bothEndsOnly: true,
      provenance: TRENITALIA,
    },
    {
      // 羅馬直達威尼斯只放高鐵：純區域火車要 9 小時左右，沒人會這樣坐（要省錢的人會在佛羅倫斯停）
      from: { name: "羅馬市區", lat: 41.8986, lng: 12.4769, radiusKm: 6 },
      to: { name: "威尼斯本島", lat: 45.4372, lng: 12.3346, radiusKm: 2.5 },
      options: [
        { minutes: 239, fare: 99, steps: [{ mode: "rail", operatorName: "Trenitalia", lineName: "Frecciarossa 高鐵直達（Base 全價；早買 Economy 更便宜）", minutes: 239, fromStop: { name: "Roma Termini" }, toStop: { name: "Venezia S. Lucia" } }] },
      ],
      bothEndsOnly: true,
      provenance: TRENITALIA,
    },
  ],
  // 別名：通票條款寫英文或義大利文原名（Roma Pass 清單「Parco archeologico del Colosseo, Foro Romano & Palatino」、
  // Firenzecard「Gallery of the Academy」），名稱比對要正規化後完全相同才算，所以把條款裡看得到的寫法都放進來
  attractions: [
    // ---- 羅馬 ----
    {
      id: "attr_ROM_001", googlePlaceIds: ["ChIJrRMgU7ZhLxMRxAOFkC7I8Sg","ChIJe9JHwrZhLxMRg8n__8hn8MI"], name: "羅馬競技場 (Colosseum)", aliases: ["Colosseo", "Colosseum", "Parco archeologico del Colosseo", "Parco archeologico del Colosseo, Foro Romano & Palatino", "Colosseum, Roman Forum and Palatine Hill", "古羅馬競技場", "鬥獸場"], cityName: "羅馬", isPopular: true,
      description: "競技場、古羅馬廣場、帕拉提諾山一張票，第一次入場起 24 小時。",
      officialWebsite: "https://colosseo.it/",
      location: { lat: 41.8902, lng: 12.4922 },
      // 官網：競技場一次、古羅馬廣場與帕拉提諾山一次，在競技場預約時間的前後 24 小時內（2026-12-30 查），所以跨 2 天。座標：英文維基百科
      includedValidDays: 2,
      includedPlaces: [
        { id: "forum", name: "古羅馬廣場 (Roman Forum)", aliases: ["羅馬廣場", "古羅馬廣場遺址", "羅馬議事廣場", "Foro Romano"], location: { lat: 41.8922, lng: 12.4852 } },
        { id: "palatine", name: "帕拉提諾山 (Palatine Hill)", aliases: ["帕拉蒂尼山", "帕拉丁山", "帕拉蒂諾山", "Palatine", "Palatino", "Colle Palatino"], location: { lat: 41.8889, lng: 12.4869 } },
      ],
      // 預約費 €2 不加進票價：用 Roma Pass 預約可能也要付，加進去會讓通票看起來多省 €2（保守，CLAUDE.md 規則 3）
      ticketOptions: [{ id: "tkt_COLOSSEO_24H", name: "Colosseum 24h (成人)", price: 16, description: "另收預約費 €2。競技場（不含競技場地面層）、古羅馬廣場、帕拉提諾山，第一次入場起 24 小時。要預約時段。", buyUrl: "https://ticketing.colosseo.it/en/", provenance: off("Parco archeologico del Colosseo 官方", "https://colosseo.it/en/tickets/"), flags: [] }],
    },
    {
      id: "attr_ROM_002", googlePlaceIds: ["ChIJKcGbg2NgLxMRthZkUqDs4M8"], name: "梵蒂岡博物館 (Vatican Museums)", aliases: ["Musei Vaticani", "Vatican Museums", "Vatican Museums and Sistine Chapel", "Sistine Chapel", "西斯汀禮拜堂"], cityName: "羅馬", isPopular: true,
      description: "含西斯汀禮拜堂。不在 Roma Pass。",
      officialWebsite: "https://www.museivaticani.va/",
      location: { lat: 41.9065, lng: 12.4536 },
      // 2027-01-01 起漲到 €22（官網公告）。線上預約費 €5 不是必付（現場排隊可不付），不加進票價，寫在說明
      ticketOptions: [{ id: "tkt_VATICAN_MUSEUMS", name: "入館 (成人)", price: 20, priceByDate: [{ from: "2027-01-01", to: "2027-12-31", price: 22, note: "2027 年起票價" }], description: "現場價；線上預約另加 €5（可免排隊）。2027-01-01 起 €22。", buyUrl: "https://tickets.museivaticani.va/", provenance: off("Musei Vaticani 官方", "https://www.museivaticani.va/content/museivaticani/en/visita-i-musei/orari-e-biglietti.html"), flags: [] }],
    },
    {
      id: "attr_ROM_003", googlePlaceIds: ["ChIJ0aTnEYeKJRMRiUF95xwRbDY"], name: "聖天使堡 (Castel Sant'Angelo)", aliases: ["Castel Sant'Angelo", "Museo Nazionale di Castel Sant'Angelo", "Museo Nazionale di Castel Sant’Angelo", "Castel Sant’Angelo"], cityName: "羅馬", isPopular: true,
      description: "哈德良皇帝陵墓改建的城堡。",
      officialWebsite: "https://direzionemuseiroma.cultura.gov.it/castel-santangelo/",
      location: { lat: 41.9031, lng: 12.4663 },
      ticketOptions: [{ id: "tkt_CASTEL_SANTANGELO", name: "入館 (成人)", price: 18, description: "2026-07-01 起（原 €16）。", provenance: off("文化部 Castel Sant'Angelo 官方", "https://cultura.gov.it/luogo/castel-santangelo"), flags: [] }],
    },
    {
      id: "attr_ROM_004", googlePlaceIds: ["ChIJq-bXVgRhLxMRv3vgOXaktBs"], name: "博格賽美術館 (Galleria Borghese)", aliases: ["Galleria Borghese", "Borghese Gallery", "Villa Borghese Gallery"], cityName: "羅馬", isPopular: true,
      description: "貝尼尼雕塑與卡拉瓦喬，定時入場、記名。",
      officialWebsite: "https://galleriaborghese.cultura.gov.it/",
      location: { lat: 41.9142, lng: 12.4921 },
      ticketOptions: [{ id: "tkt_BORGHESE", name: "入館 (成人)", price: 18, description: "定時入場；最後時段 €13。", buyUrl: "https://galleriaborghese.cultura.gov.it/en/visita/info-biglietti/", provenance: off("Galleria Borghese 官方", "https://galleriaborghese.cultura.gov.it/en/visita/info-biglietti/"), flags: [] }],
    },
    {
      id: "attr_ROM_005", googlePlaceIds: ["ChIJqUCGZ09gLxMRLM42IPpl0co"], name: "萬神殿 (Pantheon)", aliases: ["Pantheon", "Pantheon e Basilica di Santa Maria ad Martyres", "萬神廟"], cityName: "羅馬", isPopular: true,
      description: "2 千年的圓頂神殿。不在 Roma Pass。",
      officialWebsite: "https://cultura.gov.it/luogo/pantheon",
      location: { lat: 41.8986, lng: 12.4769 },
      ticketOptions: [{ id: "tkt_PANTHEON", name: "入場 (成人)", price: 7, description: "2026-07 起（原 €5）。", provenance: off("文化部 Pantheon 官方", "https://cultura.gov.it/luogo/pantheon"), flags: [] }],
    },
    {
      id: "attr_ROM_006", googlePlaceIds: ["ChIJ8-wGeU9gLxMR--zJtnpGod4"], name: "卡比托利歐博物館 (Capitoline Museums)", aliases: ["Musei Capitolini", "Capitoline Museums", "Capitoline Museum"], cityName: "羅馬",
      description: "世界最古老的公共博物館之一，母狼雕像。",
      officialWebsite: "https://www.museicapitolini.org/",
      location: { lat: 41.8933, lng: 12.4828 },
      // 官網「只看卡比托利歐博物館」成人 €15；有特展時非居民 €16.50。填沒特展的價（低的，保守）
      ticketOptions: [{ id: "tkt_CAPITOLINI", name: "入館 (成人)", price: 15, description: "沒有特展時的價格；有特展時非居民 €16.50。羅馬居民免費。", provenance: off("Musei Capitolini 官方", "https://museicapitolini.org/en/node/175"), flags: [] }],
    },
    {
      id: "attr_ROM_007", googlePlaceIds: ["ChIJ1YU-M85hLxMR3Jhb6gZAK2o"], name: "卡拉卡拉浴場 (Baths of Caracalla)", aliases: ["Terme di Caracalla", "Baths of Caracalla"], cityName: "羅馬",
      description: "古羅馬大浴場遺址。",
      officialWebsite: "https://soprintendenzaspecialeroma.it/",
      location: { lat: 41.8792, lng: 12.4924 },
      // 文化部頁面兩處寫法不一（€10 與 e-ticket「Intero € 8,00」），填低的 €8：門票估高會讓通票看起來比實際划算（CLAUDE.md 規則 3）
      ticketOptions: [{ id: "tkt_CARACALLA", name: "入場 (成人)", price: 8, description: "官網兩處價格不一（€8、€10），填低的；有特展加 €2。", provenance: off("文化部 Terme di Caracalla 官方", "https://cultura.gov.it/luogo/terme-di-caracalla"), flags: [] }],
    },
    // ---- 佛羅倫斯 ----
    {
      id: "attr_FLR_001", googlePlaceIds: ["ChIJgZDFjQBUKhMRzcTwm8i33s0"], name: "烏菲茲美術館 (Uffizi Gallery)", aliases: ["Gallerie degli Uffizi", "Uffizi Gallery", "Galleria degli Uffizi", "Uffizi", "烏菲茲"], cityName: "佛羅倫斯", isPopular: true,
      description: "波提切利《維納斯的誕生》。",
      officialWebsite: "https://www.uffizi.it/",
      location: { lat: 43.7678, lng: 11.2553 },
      ticketOptions: [{ id: "tkt_UFFIZI", name: "入館 (成人)", price: 25, description: "當天價；預售 €29。", buyUrl: "https://www.uffizi.it/en/tickets", provenance: off("Gallerie degli Uffizi 官方", "https://www.uffizi.it/en/pages/tickets-fares"), flags: [] }],
    },
    {
      id: "attr_FLR_002", googlePlaceIds: ["ChIJJ7mRvIxVKhMRx6JB-q73TG0"], name: "學院美術館 (Galleria dell'Accademia)", aliases: ["Galleria dell'Accademia", "Galleria dell’Accademia di Firenze", "Gallery of the Academy", "Accademia Gallery", "大衛像"], cityName: "佛羅倫斯", isPopular: true,
      description: "米開朗基羅《大衛》。",
      officialWebsite: "https://www.galleriaaccademiafirenze.it/",
      location: { lat: 43.7768, lng: 11.2586 },
      // 預約費 €4 不加進票價，理由同競技場（保守）
      ticketOptions: [{ id: "tkt_ACCADEMIA_FI", name: "入館 (成人)", price: 23, description: "2026-12-15 起漲價。另收預約費 €4（旺季幾乎一定要預約）。和巴傑羅的 48 小時聯票 €29、全部 5 館 72 小時聯票 €41。", provenance: off("Galleria dell'Accademia di Firenze 官方", "https://www.galleriaaccademiafirenze.it/en/tickets/", CHECKED_JOINT), flags: [] }],
    },
    {
      id: "attr_FLR_003", googlePlaceIds: ["ChIJ8ZnbQVRRKhMRKlDx5uTM0Fw"], name: "碧提宮 (Palazzo Pitti)", aliases: ["Palazzo Pitti", "Pitti Palace", "Palazzo Pitti-Palatine Gallery and Monumental apartments", "Palatine Gallery"], cityName: "佛羅倫斯",
      description: "麥地奇家族宮殿，帕拉提納美術館。",
      officialWebsite: "https://www.uffizi.it/en/pitti-palace",
      location: { lat: 43.7651, lng: 11.25 },
      ticketOptions: [{ id: "tkt_PITTI", name: "入館 (成人)", price: 16, description: "當天價；預售 €19。碧提宮＋波波里花園 €22。", provenance: off("Gallerie degli Uffizi 官方", "https://www.uffizi.it/en/pages/tickets-fares"), flags: [] }],
    },
    {
      id: "attr_FLR_004", googlePlaceIds: ["ChIJl05zkFZRKhMRstkDO_cCDAQ"], name: "波波里花園 (Boboli Gardens)", aliases: ["Giardino di Boboli", "Boboli Gardens", "Palazzo Pitti-Museum of Boboli Garden", "Boboli Garden"], cityName: "佛羅倫斯",
      description: "碧提宮後方的文藝復興庭園。",
      officialWebsite: "https://www.uffizi.it/en/boboli-garden",
      location: { lat: 43.7625, lng: 11.2484 },
      ticketOptions: [{ id: "tkt_BOBOLI", name: "入園 (成人)", price: 10, description: "當天價；預售 €13。", provenance: off("Gallerie degli Uffizi 官方", "https://www.uffizi.it/en/pages/tickets-fares"), flags: [] }],
    },
    {
      id: "attr_FLR_005", googlePlaceIds: ["ChIJ-ZN45QBUKhMRh1fGVOcr4uQ"], name: "舊宮博物館 (Palazzo Vecchio)", aliases: ["Palazzo Vecchio", "Palazzo Vecchio Museum", "Museo di Palazzo Vecchio"], cityName: "佛羅倫斯", isPopular: true,
      description: "領主廣場的市政廳。",
      officialWebsite: "https://cultura.comune.fi.it/",
      location: { lat: 43.7693, lng: 11.2558 },
      // 官方售票網（2026-12-09 用瀏覽器看）：博物館＋特展全票 €17.50、預售另加 €1。報導寫的 €18 不對，照官網
      ticketOptions: [{ id: "tkt_PALAZZO_VECCHIO", name: "博物館 (成人)", price: 17.5, description: "26 歲以上全票（含當期特展）；網路預售另加 €1。阿諾佛塔另售。", buyUrl: "https://ticketsmuseums.comune.fi.it/", provenance: off("佛羅倫斯市立博物館官方售票網", "https://ticketsmuseums.comune.fi.it/30_museo-di-palazzo-mostra/"), flags: [] }],
    },
    {
      id: "attr_FLR_006", googlePlaceIds: ["ChIJeSvB0gZUKhMR7CVehDqbPCE"], name: "巴傑羅美術館 (Bargello)", aliases: ["Museo Nazionale del Bargello", "Bargello", "Bargello Museum"], cityName: "佛羅倫斯",
      description: "文藝復興雕塑。",
      officialWebsite: "https://bargellomusei.it/",
      location: { lat: 43.7704, lng: 11.2581 },
      ticketOptions: [{ id: "tkt_BARGELLO", name: "入館 (成人)", price: 12, description: "2026-02-01 起。", provenance: off("文化部公告", "https://cultura.gov.it/evento/biglietti-cumulativi-e-nuovi-orari-di-apertura-di-tutti-i-musei-della-galleria-dellaccademia-e-musei-del-bargello"), flags: [] }],
    },
    {
      id: "attr_FLR_007", googlePlaceIds: ["ChIJj_nVhwJUKhMRcHH43IISjnI"], name: "麥地奇禮拜堂 (Medici Chapels)", aliases: ["Cappelle Medicee", "Medici Chapels", "Museo delle Cappelle Medicee"], cityName: "佛羅倫斯",
      description: "米開朗基羅設計的新聖器室。",
      officialWebsite: "https://bargellomusei.it/",
      location: { lat: 43.7749, lng: 11.2534 },
      ticketOptions: [{ id: "tkt_MEDICI_CHAPELS", name: "入館 (成人)", price: 11, description: "2026-02-01 起。", provenance: off("文化部公告", "https://cultura.gov.it/evento/biglietti-cumulativi-e-nuovi-orari-di-apertura-di-tutti-i-musei-della-galleria-dellaccademia-e-musei-del-bargello"), flags: [] }],
    },
    {
      id: "attr_FLR_008", googlePlaceIds: ["ChIJ9S_ivwNUKhMR9fGqh4RDkVU"], name: "聖母百花大教堂建築群 (Duomo Complex)", aliases: ["Duomo di Firenze", "Cattedrale di Santa Maria del Fiore", "Brunelleschi's Dome", "Cupola del Brunelleschi", "Florence Cathedral", "聖母百花大教堂", "百花大教堂"], cityName: "佛羅倫斯", isPopular: true,
      description: "教堂本身免費；圓頂、鐘樓、洗禮堂、博物館要買 Pass。Firenzecard 不含。",
      officialWebsite: "https://duomo.firenze.it/",
      location: { lat: 43.7731, lng: 11.2558 },
      // 價格 2026-12-09 用瀏覽器在官方售票網價目頁核對（雲端讀不到，JS 載入）
      ticketOptions: [
        { id: "tkt_DUOMO_BRUNELLESCHI", name: "Brunelleschi Pass (成人)", price: 30, description: "圓頂（要訂時段）、鐘樓、洗禮堂、博物館、地下教堂，3 天內。", buyUrl: "https://tickets.duomo.firenze.it/en/products/tickets/3006", provenance: off("Opera di Santa Maria del Fiore 官方售票網", "https://tickets.duomo.firenze.it/en/support/prices"), flags: [] },
        { id: "tkt_DUOMO_GIOTTO", name: "Giotto Pass (成人)", price: 20, description: "鐘樓、洗禮堂、博物館、地下教堂（不含圓頂），3 天內。", buyUrl: "https://tickets.duomo.firenze.it/en/products/tickets/3006", provenance: off("Opera di Santa Maria del Fiore 官方售票網", "https://tickets.duomo.firenze.it/en/support/prices"), flags: [] },
      ],
    },
    // ---- 威尼斯 ----
    {
      id: "attr_VCE_001", googlePlaceIds: ["ChIJiYRBbtexfkcR0XTK3ATSCbg"], name: "總督宮 (Doge's Palace)", aliases: ["Palazzo Ducale", "Doge's Palace", "I Musei di Piazza San Marco", "St. Mark's Square Museums", "Museo Correr"], cityName: "威尼斯", isPopular: true,
      description: "聖馬可廣場博物館聯票：總督宮、柯雷爾博物館、考古博物館、馬爾恰納圖書館。總督宮不單賣。",
      officialWebsite: "https://palazzoducale.visitmuve.it/",
      location: { lat: 45.4336, lng: 12.3404 },
      // 官網：一張票含這四處，沒寫有效幾天（2026-12-30 查）。三館都在聖馬可廣場旁，座標用總督宮的
      includedPlaces: [
        { id: "correr", name: "柯雷爾博物館 (Museo Correr)", aliases: ["科雷爾博物館", "科雷爾美術館", "Correr Museum"] },
        { id: "archaeological", name: "威尼斯國家考古博物館 (Museo Archeologico Nazionale di Venezia)", aliases: ["國家考古博物館", "National Archaeological Museum of Venice", "National Archaeological Museum"] },
        { id: "marciana", name: "馬爾恰納圖書館 (Biblioteca Nazionale Marciana)", aliases: ["馬爾恰納國家圖書館", "聖馬可圖書館", "聖馬爾谷圖書館", "Biblioteca Marciana", "Marciana Library"] },
      ],
      ticketOptions: [{ id: "tkt_SAN_MARCO_MUSEUMS", name: "聖馬可廣場博物館聯票 (成人)", price: 35, description: "30 天前線上買 €30。2026-01-01 起價格。", buyUrl: "https://www.visitmuve.it/en/tickets", provenance: off("Fondazione Musei Civici di Venezia（MUVE）官方", "https://www.visitmuve.it/en/tickets"), flags: [] }],
    },
    {
      id: "attr_VCE_002", googlePlaceIds: ["ChIJv2xSZNexfkcRBaKsgyfVEgo"], name: "聖馬可大教堂 (St Mark's Basilica)", aliases: ["Basilica di San Marco", "St Mark's Basilica", "St. Mark's Basilica", "聖馬可教堂"], cityName: "威尼斯", isPopular: true,
      description: "拜占庭式金色馬賽克教堂，定時入場。",
      officialWebsite: "https://www.basilicasanmarco.it/",
      location: { lat: 45.4345, lng: 12.3397 },
      ticketOptions: [{ id: "tkt_SAN_MARCO_BASILICA", name: "教堂 (成人)", price: 10, description: "要訂時段。黃金祭壇 €10、博物館＋露台 €14 另售。", buyUrl: "https://tickets.basilicasanmarco.it/en/products/welcome/5937", provenance: off("Procuratoria di San Marco 官方價目表", "https://www.basilicasanmarco.it/wp-content/uploads/2026/04/11-Tariffario-Biglietti.pdf"), flags: [] }],
    },
    {
      id: "attr_VCE_003", googlePlaceIds: ["ChIJ10rFUc6xfkcRXf3NUR_5e78"], name: "雷佐尼科宮 (Ca' Rezzonico)", aliases: ["Ca' Rezzonico", "Ca’ Rezzonico", "Museo del Settecento Veneziano"], cityName: "威尼斯",
      description: "18 世紀威尼斯博物館。",
      officialWebsite: "https://carezzonico.visitmuve.it/",
      location: { lat: 45.4339, lng: 12.3267 },
      // 每一館各有單館票，聯票在 joint-tickets.ts 當通票比（2027-01-02，決定 179）：
      // 以前把另外兩館收在這張門票裡，只去小館會算貴、去兩館以上又少算
      ticketOptions: [{ id: "tkt_CA_REZZONICO", name: "單館票 (成人)", price: 15, description: "和莫契尼哥宮、哥爾多尼故居的三館聯票 €20。", provenance: off("Ca' Rezzonico 官方", "https://carezzonico.visitmuve.it/en/pianifica-la-tua-visita/tickets/", CHECKED_MUVE), flags: [] }],
    },
    {
      id: "attr_VCE_004", googlePlaceIds: ["ChIJk5aq4QOufkcRG_9yVn_-aQU"], name: "慕拉諾玻璃博物館 (Murano Glass Museum)", aliases: ["Museo del Vetro", "Murano Glass Museum", "Glass Museum"], cityName: "威尼斯",
      description: "慕拉諾島上的玻璃博物館。",
      officialWebsite: "https://museovetro.visitmuve.it/",
      location: { lat: 45.4559, lng: 12.3534 },
      // 另外兩座島的博物館各有單館票，聯票在 joint-tickets.ts（同雷佐尼科宮）
      ticketOptions: [{ id: "tkt_MUSEO_VETRO", name: "單館票 (成人)", price: 15, description: "和布拉諾蕾絲、托爾切洛博物館的三館聯票 €20。", provenance: off("Museo del Vetro 官方", "https://museovetro.visitmuve.it/en/pianifica-la-tua-visita/tickets/", CHECKED_MUVE), flags: [] }],
    },
    {
      id: "attr_VCE_005", googlePlaceIds: ["ChIJc8AdAs6xfkcRaxen7t_aOcs"], name: "威尼斯學院美術館 (Gallerie dell'Accademia)", aliases: ["Gallerie dell'Accademia di Venezia", "Gallerie dell'Accademia", "Accademia Galleries Venice"], cityName: "威尼斯",
      description: "威尼斯畫派收藏。不在 MUVE Museum Pass。",
      officialWebsite: "https://www.gallerieaccademia.it/",
      location: { lat: 45.4312, lng: 12.3282 },
      ticketOptions: [{ id: "tkt_ACCADEMIA_VE", name: "入館 (成人)", price: 15, provenance: off("Gallerie dell'Accademia 官方", "https://www.gallerieaccademia.it/en/admission-information"), flags: [] }],
    },
    {
      id: "attr_VCE_006", name: "莫契尼哥宮 (Palazzo Mocenigo)", aliases: ["莫塞尼戈宮", "Museo di Palazzo Mocenigo", "Museum of Palazzo Mocenigo", "Palazzo Mocenigo Museum"], cityName: "威尼斯",
      description: "織品、服裝與香水博物館。",
      officialWebsite: "https://mocenigo.visitmuve.it/",
      location: { lat: 45.4406, lng: 12.3303 },
      ticketOptions: [{ id: "tkt_MOCENIGO", name: "單館票 (成人)", price: 15, provenance: off("Palazzo Mocenigo 官方", "https://mocenigo.visitmuve.it/en/pianifica-la-tua-visita/tickets/", CHECKED_JOINT), flags: [] }],
    },
    {
      id: "attr_VCE_007", name: "哥爾多尼故居 (Casa di Carlo Goldoni)", aliases: ["哥爾多尼之家", "Carlo Goldoni's House", "Casa Goldoni"], cityName: "威尼斯",
      description: "劇作家哥爾多尼出生的房子。",
      officialWebsite: "https://carlogoldoni.visitmuve.it/",
      location: { lat: 45.4364, lng: 12.3283 },
      ticketOptions: [{ id: "tkt_GOLDONI", name: "單館票 (成人)", price: 7, provenance: off("Casa di Carlo Goldoni 官方", "https://carlogoldoni.visitmuve.it/en/pianifica-la-tua-visita/tickets/", CHECKED_JOINT), flags: [] }],
    },
    {
      id: "attr_VCE_008", name: "布拉諾蕾絲博物館 (Museo del Merletto)", aliases: ["蕾絲博物館", "Burano Lace Museum", "Lace Museum"], cityName: "威尼斯",
      description: "布拉諾島上的蕾絲博物館。",
      officialWebsite: "https://museomerletto.visitmuve.it/",
      location: { lat: 45.486, lng: 12.417 },
      ticketOptions: [{ id: "tkt_MERLETTO", name: "單館票 (成人)", price: 7, provenance: off("Museo del Merletto 官方", "https://museomerletto.visitmuve.it/en/visitor-information/", CHECKED_JOINT), flags: [] }],
    },
    {
      id: "attr_VCE_009", name: "托爾切洛博物館 (Museo di Torcello)", aliases: ["Torcello Museum", "Museo Provinciale di Torcello"], cityName: "威尼斯",
      description: "托爾切洛島上的考古與中世紀收藏。",
      officialWebsite: "https://torcello.visitmuve.it/",
      location: { lat: 45.4966, lng: 12.4173 },
      ticketOptions: [{ id: "tkt_TORCELLO", name: "單館票 (成人)", price: 7, provenance: off("Museo di Torcello 官方", "https://torcello.visitmuve.it/en/?p=1196", CHECKED_JOINT), flags: [] }],
    },
  ],
  passes: [ATAC_24H, ATAC_48H, ATAC_72H, ATAC_CIS,
    ACTV_1D, ACTV_2D, ACTV_3D, ACTV_7D, FIRENZECARD, ITALIA_IN_TOUR_3, OMNIA_72H, ROMA_PASS_48, ROMA_PASS_72,
    FLORENCE_GAMB_48H, FLORENCE_GAMB_72H, VENICE_18C, VENICE_ISLANDS,
    // 這 7 張以前涵蓋一項都對不到門票，也沒有交通，永遠算不出省多少
    ...[MUVE_MUSEUM_PASS, GOCITY_ROME_EXPLORER_2, GOCITY_ROME_EXPLORER_3, GOCITY_ROME_EXPLORER_4, GOCITY_ROME_EXPLORER_5, GOCITY_ROME_EXPLORER_6, GOCITY_ROME_EXPLORER_7].map(withManualMatch),
    // 2026-12-16 Interrail 全國鐵路通票（單國＋Global）
    ...INTERRAIL_IT, ...INTERRAIL_GLOBAL,
  ],
};
