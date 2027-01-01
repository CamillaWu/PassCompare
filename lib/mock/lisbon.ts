import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { BAIRRO_DOS_MUSEUS_DAY } from "./extracted/bairro-dos-museus-day";
import { FEEL_SINTRA_MONSERRATE_BIESTER } from "./extracted/feel-sintra-monserrate-biester";
import { FEEL_SINTRA_PALACE_BIESTER } from "./extracted/feel-sintra-palace-biester";
import { FEEL_SINTRA_PENA_BIESTER } from "./extracted/feel-sintra-pena-biester";
import { FEEL_SINTRA_ROYAL_HERITAGE } from "./extracted/feel-sintra-royal-heritage";
import { FEEL_SINTRA_ROYAL_PALACES } from "./extracted/feel-sintra-royal-palaces";
import { GULBENKIAN_ALL_INCLUSIVE } from "./extracted/gulbenkian-all-inclusive";
import { LISBOA_CARD_24H } from "./extracted/lisboa-card-24h";
import { LISBOA_CARD_48H } from "./extracted/lisboa-card-48h";
import { LISBOA_CARD_72H } from "./extracted/lisboa-card-72h";
import { LISBON_24H_CARRIS_METRO } from "./extracted/lisbon-24h-carris-metro";
import { LISBON_24H_CARRIS_METRO_CP } from "./extracted/lisbon-24h-carris-metro-cp";
import { LISBON_24H_CARRIS_METRO_TRANSTEJO } from "./extracted/lisbon-24h-carris-metro-transtejo";
import { MOBICASCAIS_DAY } from "./extracted/mobicascais-day";
import { MUSEU_DE_LISBOA_JOINT } from "./extracted/museu-de-lisboa-joint";
import { OCEANARIO_TELECABINE } from "./extracted/oceanario-telecabine";
import { SINTRA_PALACE_NATURAL_HISTORY } from "./extracted/sintra-palace-natural-history";
import { SINTRA_PENA_TRAIL } from "./extracted/sintra-pena-trail";
import { VISIT_LISBOA_PACK_2_COD_ARCH } from "./extracted/visit-lisboa-pack-2-cod-arch";
import { VISIT_LISBOA_PACK_2_STORY_COD } from "./extracted/visit-lisboa-pack-2-story-cod";
import { VISIT_LISBOA_PACK_3 } from "./extracted/visit-lisboa-pack-3";

// ==========================================
// 里斯本（含辛特拉、卡斯卡伊斯）
//
// 2026-12-30 接上（Camilla 選先做里斯本）。路線用 Google（跟其他歐洲地區同一套）。
// 通票 21 張都由對話中的 Claude 讀官方原文：Sonnet 5.5、Opus 5.6 各自獨立讀一次，價格與效期全部一致，
// 範圍不同的地方回原文決定後合併（契約 v3.30 決定 66）。挑票理由在 vault《【清單】比價王：里斯本通票清單》。
// 景點門票查官網或官方購票頁的外國觀光客成人價；辛特拉各宮用購票頁 2027-01-13 的價格。每筆出處寫在 provenance。
//
// 已知的限制：
//  - 國家古蹟（熱羅尼莫斯、貝倫塔等）、聖若熱城堡、雷加萊拉官網還沒公布 2027 價，用現價（2027-01-01 再查一次，仍沒有新價）
//  - MobiCascais 一日票官網還是「2026 年可購買的票」，用現價（2027-01-01 再查，同上）
//  - 海洋館依時段浮動，用最低價：寧可少算聯票省的錢，不要算得太樂觀（規則 3）
//  - 辛特拉自然史博物館、皇家珍寶館、MAAT 沒查到官方單買價，沒放進景點清單：行程放了會當「價格未查」
//  - 纜索鐵路、聖胡斯塔電梯含不含在 24 小時票裡，條款沒寫清楚，當不確定
//  - Interrail 全歐票沒接：讀進來的業者名單沒有葡萄牙國鐵，接了也算不到葡萄牙的車
//  - 時區只能填一個固定值：填夏令時間 +1（旅遊旺季），冬天 +0 查班表會差一小時（跟巴黎一樣）
// ==========================================

/** 景點門票查官網的時間 */
const CHECKED = "2026-12-29T20:30:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

export const LISBON_DATA: CityData = {
  locationInfo: {
    cityName: "里斯本",
    countryName: "葡萄牙",
    countryCode: "PT",
    currencyCode: "EUR",
    currencySymbol: "€",
    utcOffsetMinutes: 60,
    routeProvider: "google",
  },
  // Carris／Metro 單程票 2027-01-01 起 €2.00（Carris、Metro 2027 新票價公告）。車上買較貴：公車 €2.35、電車 €3.50
  singleRideFare: 2,
  cities: [
    { cityName: "里斯本", center: { lat: 38.7139, lng: -9.1394 }, hub: { name: "里斯本羅西歐車站", lat: 38.7143, lng: -9.1409 }, singleRideFare: 2 },
    // 辛特拉、卡斯卡伊斯的單程公車價沒查到官方頁，先用里斯本的 €2（只在查不到路線時當估算）
    { cityName: "辛特拉", center: { lat: 38.7976, lng: -9.3907 }, hub: { name: "辛特拉車站", lat: 38.799, lng: -9.3857 }, singleRideFare: 2 },
    { cityName: "卡斯卡伊斯", center: { lat: 38.697, lng: -9.4215 }, hub: { name: "卡斯卡伊斯車站", lat: 38.7002, lng: -9.4177 }, singleRideFare: 2 },
  ],
  hubs: [
    { id: "LIS", name: "里斯本機場", lat: 38.7742, lng: -9.1342 },
    { id: "LIS_ROSSIO", name: "里斯本羅西歐車站", lat: 38.7143, lng: -9.1409 },
    { id: "LIS_SINTRA", name: "辛特拉車站", lat: 38.799, lng: -9.3857 },
    { id: "LIS_CASCAIS", name: "卡斯卡伊斯車站", lat: 38.7002, lng: -9.4177 },
  ],
  // 別名：同一處在 Lisboa Card 清單、Feel Sintra、觀光局組合票的寫法不同，
  // 名稱比對要正規化後完全相同才算，所以條款看得到的寫法都放進來（規則 4）
  attractions: [
    {
      id: "attr_LIS_001", googlePlaceIds: ["ChIJS5zCw0LLHg0R7euWjjRddYc"], name: "熱羅尼莫斯修道院 (Mosteiro dos Jerónimos)", aliases: ["Jerónimos Monastery", "Mosteiro dos Jerónimos", "熱羅尼姆斯修道院", "傑羅尼摩斯修道院"], cityName: "里斯本", isPopular: true,
      description: "迴廊要買票，週一休館。持 Lisboa Card 也要另外預約時段。",
      officialWebsite: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/mosteiro-dos-jeronimos-e-capela-de-sao-jeronimo",
      location: { lat: 38.6979, lng: -9.2068 },
      ticketOptions: [{ id: "tkt_JERONIMOS", name: "入場 (成人)", price: 18, provenance: off("Museus e Monumentos de Portugal（國家博物館與古蹟）", "https://www.museusemonumentos.pt/pt/pagina/bilhetes"), flags: [] }],
    },
    {
      id: "attr_LIS_002", googlePlaceIds: ["ChIJS5zCw0LLHg0RP1FSz63cAjA"], name: "貝倫塔 (Torre de Belém)", aliases: ["Belém Tower", "Belem Tower", "Torre de Belém", "貝倫鐵塔"], cityName: "里斯本", isPopular: true,
      description: "大航海時代的河岸碉堡，週一休館。持 Lisboa Card 也要另外預約時段。",
      officialWebsite: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/torre-de-belem",
      location: { lat: 38.6916, lng: -9.216 },
      ticketOptions: [{ id: "tkt_BELEM_TOWER", name: "入場 (成人)", price: 15, provenance: off("Museus e Monumentos de Portugal（國家博物館與古蹟）", "https://www.museusemonumentos.pt/pt/pagina/bilhetes"), flags: [] }],
    },
    {
      id: "attr_LIS_003", googlePlaceIds: ["ChIJm8MOtHc0GQ0R1zPkmUFwwLQ"], name: "聖若熱城堡 (Castelo de São Jorge)", aliases: ["Saint George Castle", "São Jorge Castle", "Castelo de São Jorge", "聖喬治城堡", "聖喬治古堡"], cityName: "里斯本", isPopular: true,
      description: "山頂城堡，看阿爾法瑪區與太加斯河。",
      officialWebsite: "https://castelodesaojorge.pt/en/",
      location: { lat: 38.7139, lng: -9.1335 },
      ticketOptions: [{ id: "tkt_SAO_JORGE", name: "入場 (成人)", price: 17, provenance: off("Castelo de São Jorge 官方", "https://castelodesaojorge.pt/en/choose-your-ticket/"), flags: [] }],
    },
    {
      id: "attr_LIS_004", googlePlaceIds: ["ChIJCVgOdYMxGQ0RMOFiOmcuP5g"], name: "里斯本海洋館 (Oceanário de Lisboa)", aliases: ["Oceanário de Lisboa", "Lisbon Oceanarium", "里斯本水族館"], cityName: "里斯本", isPopular: true,
      description: "萬國公園的大型水族館。",
      officialWebsite: "https://www.oceanario.pt/en/",
      location: { lat: 38.7635, lng: -9.0937 },
      ticketOptions: [{ id: "tkt_OCEANARIO", name: "入館 (13～64 歲)", price: 27, description: "依入場時段浮動：上午 €33、下午 €29、最便宜的時段 €27（2026-12-30 查）。這裡用最低價，不讓聯票看起來比實際划算。", provenance: off("Oceanário de Lisboa 官方購票頁", "https://tickets.oceanario.pt/en/1548-online/9576-visit-to-oceanario-de-lisboa"), flags: [] }],
    },
    {
      id: "attr_LIS_005", googlePlaceIds: ["ChIJvSdke4MxGQ0R4WGbGZ15fwM"], name: "萬國公園纜車 (Telecabine Lisboa)", aliases: ["Telecabine Lisboa", "Cable Car Parque das Nações", "里斯本纜車"], cityName: "里斯本",
      description: "沿河岸看瓦斯科達伽馬大橋。",
      officialWebsite: "https://www.telecabinelisboa.pt/",
      location: { lat: 38.7645, lng: -9.094 },
      ticketOptions: [{ id: "tkt_TELECABINE", name: "來回 (成人)", price: 9.5, description: "單程 €7.50。", provenance: off("Telecabine Lisboa 官方", "https://www.telecabinelisboa.pt/Prices-Schedules"), flags: [] }],
    },
    {
      id: "attr_LIS_006", googlePlaceIds: ["ChIJNTZ10A0zGQ0ROwhyCh2mkwg"], name: "古爾本基安美術館 (Museu Calouste Gulbenkian)", aliases: ["Calouste Gulbenkian Museum", "Museum/Museo Calouste Gulbenkian", "Museu Calouste Gulbenkian", "Gulbenkian Museum", "古本江美術館"], cityName: "里斯本",
      description: "私人收藏，從古埃及到新藝術。",
      officialWebsite: "https://gulbenkian.pt/museu/en/",
      location: { lat: 38.7371, lng: -9.1545 },
      ticketOptions: [{ id: "tkt_GULBENKIAN", name: "美術館 (成人)", price: 16, description: "含現代藝術中心（CAM）的常設館藏，不含特展。", includesTickets: [{ ticketId: "tkt_CAM", note: "不含特展" }], provenance: off("Gulbenkian 官方", "https://gulbenkian.pt/en/useful-information/tickets/"), flags: [] }],
    },
    {
      id: "attr_LIS_007", googlePlaceIds: ["ChIJVU5dqg0zGQ0RsL9LHPrbOsE"], name: "古爾本基安現代藝術中心 (CAM)", aliases: ["Centro de Arte Moderna", "CAM Gulbenkian", "Centro de Arte Moderna Gulbenkian"], cityName: "里斯本",
      description: "隈研吾改建的當代藝術館。",
      officialWebsite: "https://gulbenkian.pt/cam/en/",
      location: { lat: 38.7356, lng: -9.1541 },
      ticketOptions: [{ id: "tkt_CAM", name: "館藏＋特展 (成人)", price: 12, provenance: off("Gulbenkian 官方", "https://gulbenkian.pt/en/useful-information/tickets/"), flags: [] }],
    },
    {
      id: "attr_LIS_008", googlePlaceIds: ["ChIJScpeDUTLHg0RGeb5iw7wSH8"], name: "發現者紀念碑 (Padrão dos Descobrimentos)", aliases: ["Discoveries Monument", "Padrão dos Descobrimentos", "Monument to the Discoveries", "航海紀念碑"], cityName: "里斯本",
      description: "河岸紀念碑，搭電梯上觀景台。",
      officialWebsite: "https://padraodosdescobrimentos.pt/en/",
      location: { lat: 38.6936, lng: -9.2057 },
      ticketOptions: [{ id: "tkt_PADRAO", name: "觀景台＋展覽＋影片 (成人)", price: 10, provenance: off("Padrão dos Descobrimentos 官方", "https://padraodosdescobrimentos.pt/en/tickets/"), flags: [] }],
    },
    {
      id: "attr_LIS_009", googlePlaceIds: ["ChIJT2UiYkXLHg0RvagnSnJttwE"], name: "國家馬車博物館 (Museu Nacional dos Coches)", aliases: ["National Coach Museum", "Museu Nacional dos Coches", "馬車博物館"], cityName: "里斯本",
      description: "皇室馬車收藏，週一休館。",
      officialWebsite: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/museu-nacional-dos-coches",
      location: { lat: 38.6966, lng: -9.1988 },
      ticketOptions: [{ id: "tkt_COCHES", name: "入館 (成人)", price: 15, provenance: off("Museus e Monumentos de Portugal（國家博物館與古蹟）", "https://www.museusemonumentos.pt/pt/pagina/bilhetes"), flags: [] }],
    },
    {
      id: "attr_LIS_010", googlePlaceIds: ["ChIJy01zcVbLHg0Ri3fV_SDtc20"], name: "阿茹達宮 (Palácio Nacional da Ajuda)", aliases: ["Ajuda National Palace", "Palácio Nacional da Ajuda", "Ajuda Palace"], cityName: "里斯本",
      description: "葡萄牙王室最後的居所。",
      officialWebsite: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/palacio-nacional-da-ajuda",
      location: { lat: 38.7077, lng: -9.1978 },
      ticketOptions: [{ id: "tkt_AJUDA", name: "入場 (成人)", price: 15, provenance: off("Museus e Monumentos de Portugal（國家博物館與古蹟）", "https://www.museusemonumentos.pt/pt/pagina/bilhetes"), flags: [] }],
    },
    {
      id: "attr_LIS_011", googlePlaceIds: ["ChIJfZ_qo4ozGQ0RN07tPE-K274"], name: "國家先賢祠 (Panteão Nacional)", aliases: ["National Pantheon", "Panteão Nacional", "里斯本萬神殿"], cityName: "里斯本",
      description: "白色圓頂教堂，屋頂看河景。",
      officialWebsite: "https://www.museusemonumentos.pt/pt/museus-e-monumentos/panteao-nacional",
      location: { lat: 38.715, lng: -9.1247 },
      ticketOptions: [{ id: "tkt_PANTEAO", name: "入場 (成人)", price: 10, provenance: off("Museus e Monumentos de Portugal（國家博物館與古蹟）", "https://www.museusemonumentos.pt/pt/pagina/bilhetes"), flags: [] }],
    },
    {
      id: "attr_LIS_012", googlePlaceIds: ["ChIJ5fcMh3k0GQ0RsEli_Fck5sQ"], name: "奧古斯塔街拱門 (Arco da Rua Augusta)", aliases: ["Rua Augusta Arch", "Arch in Rua Augusta", "Arco Rua Augusta", "Arco da Rua Augusta", "The Arch in Rua Augusta", "奧古斯塔凱旋門"], cityName: "里斯本",
      description: "商業廣場的凱旋門，上觀景台。",
      officialWebsite: "https://www.visitlisboa.com/en/places/arco-da-rua-augusta",
      location: { lat: 38.7084, lng: -9.1368 },
      ticketOptions: [{ id: "tkt_ARCO", name: "觀景台", price: 5, provenance: off("Lisboa Shop（里斯本觀光局官方商店）", "https://shop.visitlisboa.com/products/the-arch-in-rua-augusta"), flags: [] }],
    },
    {
      id: "attr_LIS_013", googlePlaceIds: ["ChIJZ0MHGXo0GQ0RLMaWtihDkQE"], name: "里斯本故事館 (Lisboa Story Centre)", aliases: ["Lisboa Story Centre", "Lisbon Story Centre", "里斯本故事中心"], cityName: "里斯本",
      description: "用影音講城市歷史與 1755 年大地震。",
      officialWebsite: "https://www.lisboastorycentre.pt/en",
      location: { lat: 38.7079, lng: -9.1358 },
      ticketOptions: [{ id: "tkt_STORY", name: "入館 (成人)", price: 8, provenance: off("Lisboa Shop（里斯本觀光局官方商店）", "https://shop.visitlisboa.com/products/lisbon-story-centre"), flags: [] }],
    },
    {
      id: "attr_LIS_014", googlePlaceIds: ["ChIJFZ6dy2U1GQ0RC9bwJwQcjUQ"], name: "鱈魚歷史館 (Centro Interpretativo da História do Bacalhau)", aliases: ["Interpretive Center of the History of Codfish", "Interpretative Centre of the History of Cod", "History of Cod Fish Visitor Centre", "Centro Interpretativo da História do Bacalhau", "鱈魚博物館"], cityName: "里斯本",
      description: "葡萄牙人與鱈魚的故事。",
      officialWebsite: "https://www.historiabacalhau.pt/en",
      location: { lat: 38.7067, lng: -9.1352 },
      ticketOptions: [{ id: "tkt_BACALHAU", name: "入館 (成人)", price: 4.5, provenance: off("Lisboa Shop（里斯本觀光局官方商店）", "https://shop.visitlisboa.com/products/the-history-of-cod-fish-visitor-centre"), flags: [] }],
    },
    {
      id: "attr_LIS_015", googlePlaceIds: ["ChIJP8YuN380GQ0R7yzgkmX11zI"], name: "卡爾莫修道院遺址 (Museu Arqueológico do Carmo)", aliases: ["Ruins of Igreja do Carmo – Archaeological Museum", "Carmo Archaeological Museum", "Convento do Carmo", "Carmo Convent", "卡爾莫考古博物館"], cityName: "里斯本",
      description: "大地震後沒有屋頂的教堂。週日休館。",
      officialWebsite: "https://museuarqueologicodocarmo.pt/",
      location: { lat: 38.7121, lng: -9.1406 },
      ticketOptions: [{ id: "tkt_CARMO", name: "入館 (成人)", price: 7, description: "葡萄牙居民 €5。", provenance: off("Museu Arqueológico do Carmo 官方", "https://museuarqueologicodocarmo.pt/info_en.html"), flags: [] }],
    },
    {
      id: "attr_LIS_016", googlePlaceIds: ["ChIJeZYlNnQ0GQ0RU4WDGSc3yDg"], name: "法朵博物館 (Museu do Fado)", aliases: ["Fado Museum", "Museu do Fado"], cityName: "里斯本",
      description: "葡萄牙傳統歌謠法朵的歷史。",
      officialWebsite: "https://museudofado.pt/en",
      location: { lat: 38.7111, lng: -9.1276 },
      ticketOptions: [{ id: "tkt_FADO", name: "入館 (成人)", price: 5, provenance: off("Museu do Fado 官方", "https://museudofado.pt/en/visit"), flags: [] }],
    },
    {
      id: "attr_LIS_017", googlePlaceIds: ["ChIJWRVOGHc0GQ0R6ZxQZEW5Ens"], name: "羅馬劇場館 (Museu de Lisboa – Teatro Romano)", aliases: ["Lisbon Museum - Roman Theater", "MUSEU DE LISBOA - TEATRO ROMANO", "Museu de Lisboa - Teatro Romano", "羅馬劇場博物館"], cityName: "里斯本",
      description: "城堡山坡下的羅馬劇場遺址。",
      officialWebsite: "https://www.museudelisboa.pt/en",
      location: { lat: 38.7109, lng: -9.1327 },
      ticketOptions: [{ id: "tkt_TEATRO_ROMANO", name: "入館 (成人)", price: 4, provenance: off("Museu de Lisboa 官方購票頁（BOL）", "https://museudelisboa.bol.pt/?lang=en-US"), flags: [] }],
    },
    {
      id: "attr_LIS_018", googlePlaceIds: ["ChIJZ1qc8r_aHg0RWDtny30aJ3c"], name: "佩納宮 (Palácio Nacional da Pena)", aliases: ["National Palace of Pena", "Pena National Palace and Park", "Pena Palace", "Palácio Nacional da Pena", "Palácio da Pena", "貝納宮"], cityName: "辛特拉", isPopular: true,
      description: "紅黃兩色的山頂宮殿。要先選入宮時段。",
      officialWebsite: "https://www.parquesdesintra.pt/en/parks-monuments/park-and-national-palace-of-pena/",
      location: { lat: 38.7876, lng: -9.3906 },
      ticketOptions: [{ id: "tkt_PENA", name: "宮殿＋公園 (成人)", price: 20, description: "2027 年價。含佩納公園；園內接駁車另計 €5。", includesTickets: [{ ticketId: "tkt_PENA_PARK" }], provenance: off("Parques de Sintra 官方購票頁", "https://bilheteira.parquesdesintra.pt/evento/parque-e-palacio-da-pena-visita-essencial/1169/en"), flags: [] }],
    },
    {
      id: "attr_LIS_019", googlePlaceIds: ["ChIJOTNWa7jaHg0RfWMDMxZauYk"], name: "佩納公園 (Parque da Pena)", aliases: ["Pena Park", "Park of Pena", "Parque da Pena"], cityName: "辛特拉",
      description: "只逛公園與宮殿外觀，不進宮殿。",
      officialWebsite: "https://www.parquesdesintra.pt/en/parks-monuments/park-and-national-palace-of-pena/",
      location: { lat: 38.785, lng: -9.392 },
      ticketOptions: [{ id: "tkt_PENA_PARK", name: "只有公園 (成人)", price: 15, description: "2027 年價。", provenance: off("Parques de Sintra 官方購票頁", "https://bilheteira.parquesdesintra.pt/evento/visita-ao-parque-da-pena/1173/en"), flags: [] }],
    },
    {
      id: "attr_LIS_020", googlePlaceIds: ["ChIJjUNdI8DaHg0RgBanweCmwHQ"], name: "辛特拉宮 (Palácio Nacional de Sintra)", aliases: ["National Palace of Sintra", "Sintra National Palace", "Palace of Sintra", "Palácio Nacional de Sintra", "辛特拉國家宮殿"], cityName: "辛特拉", isPopular: true,
      description: "老城中心的王宮，兩根白色大煙囪。",
      officialWebsite: "https://www.parquesdesintra.pt/en/parks-monuments/national-palace-of-sintra/",
      location: { lat: 38.7976, lng: -9.3907 },
      ticketOptions: [{ id: "tkt_SINTRA_PALACE", name: "入宮 (成人)", price: 20, description: "2027 年價。", provenance: off("Parques de Sintra 官方購票頁", "https://bilheteira.parquesdesintra.pt/evento/palacio-de-sintra-visita-essencial/244/en"), flags: [] }],
    },
    {
      id: "attr_LIS_021", googlePlaceIds: ["ChIJDQfLUsfaHg0R4CODIv779yQ"], name: "摩爾人城堡 (Castelo dos Mouros)", aliases: ["Moorish Castle", "Castelo dos Mouros", "摩爾城堡"], cityName: "辛特拉", isPopular: true,
      description: "山脊上的城牆，看佩納宮。",
      officialWebsite: "https://www.parquesdesintra.pt/en/parks-monuments/the-moorish-castle/",
      location: { lat: 38.7926, lng: -9.3894 },
      ticketOptions: [{ id: "tkt_MOUROS", name: "入場 (成人)", price: 15, description: "2027 年價。", provenance: off("Parques de Sintra 官方購票頁", "https://bilheteira.parquesdesintra.pt/evento/castelo-dos-mouros/243/en"), flags: [] }],
    },
    {
      id: "attr_LIS_022", googlePlaceIds: ["ChIJe9TGZMLaHg0RI2WK1BbF4b8"], name: "雷加萊拉莊園 (Quinta da Regaleira)", aliases: ["Quinta da Regaleira", "雷加萊拉宮"], cityName: "辛特拉", isPopular: true,
      description: "啟蒙之井。不在任何一張通票裡。",
      officialWebsite: "https://www.regaleira.pt/en/",
      location: { lat: 38.7963, lng: -9.396 },
      ticketOptions: [{ id: "tkt_REGALEIRA", name: "入園 (成人)", price: 20, description: "2026 年 1 月起的價格。", provenance: off("Quinta da Regaleira 官方", "https://www.regaleira.pt/en/destaques/2025-entrance-fees-2026/"), flags: [] }],
    },
    {
      id: "attr_LIS_023", googlePlaceIds: ["ChIJcxUeTSLbHg0RNqMm-NKCCTY"], name: "蒙塞拉特宮 (Palácio de Monserrate)", aliases: ["Park and Palace of Monserrate", "Monserrate Park", "Monserrate Palace", "Palácio de Monserrate"], cityName: "辛特拉",
      description: "摩爾風宮殿與植物園。",
      officialWebsite: "https://www.parquesdesintra.pt/en/parks-monuments/park-and-palace-of-monserrate/",
      location: { lat: 38.7943, lng: -9.4196 },
      ticketOptions: [{ id: "tkt_MONSERRATE", name: "宮殿＋公園 (成人)", price: 15, description: "2027 年價。", provenance: off("Parques de Sintra 官方購票頁", "https://bilheteira.parquesdesintra.pt/evento/parque-e-palacio-de-monserrate/245/en"), flags: [] }],
    },
    {
      id: "attr_LIS_024", googlePlaceIds: ["ChIJKUFYGwDbHg0ROa_3Yn5zkNg"], name: "Biester 宮 (Palácio Biester)", aliases: ["Biester Palace and Park", "Biester Palace", "Palácio Biester"], cityName: "辛特拉",
      description: "新哥德風格的私人宮殿與花園。",
      officialWebsite: "https://www.biester.pt/",
      location: { lat: 38.7957, lng: -9.3967 },
      ticketOptions: [{ id: "tkt_BIESTER", name: "宮殿＋花園 (成人)", price: 16, description: "2027 年價。", provenance: off("Parques de Sintra 官方購票頁", "https://bilheteira.parquesdesintra.pt/evento/palacio-e-parque-biester/1252/en"), flags: [] }],
    },
    {
      id: "attr_LIS_025", googlePlaceIds: ["ChIJ0wPnC8rNHg0RuxWOEnEdiwM"], name: "克盧什宮 (Palácio Nacional de Queluz)", aliases: ["National Palace of Queluz", "Queluz National Palace", "Palácio Nacional de Queluz", "奎露絲宮"], cityName: "辛特拉",
      description: "葡萄牙的小凡爾賽，在里斯本與辛特拉之間。",
      officialWebsite: "https://www.parquesdesintra.pt/en/parks-monuments/national-palace-and-gardens-of-queluz/",
      location: { lat: 38.7505, lng: -9.2588 },
      ticketOptions: [{ id: "tkt_QUELUZ", name: "宮殿＋花園 (成人)", price: 20, description: "2027 年價。", provenance: off("Parques de Sintra 官方購票頁", "https://bilheteira.parquesdesintra.pt/evento/palacio-nacional-e-jardins-de-queluz/248/en"), flags: [] }],
    },
    {
      id: "attr_LIS_026", googlePlaceIds: ["ChIJ5-AfEybEHg0RbTld9js-QwI"], name: "寶拉·雷戈故事館 (Casa das Histórias Paula Rego)", aliases: ["Casa das Histórias Paula Rego", "Paula Rego Museum"], cityName: "卡斯卡伊斯",
      description: "紅色金字塔建築的畫家美術館。",
      officialWebsite: "https://bairrodosmuseus.cascais.pt/",
      location: { lat: 38.6952, lng: -9.4237 },
      ticketOptions: [{ id: "tkt_PAULA_REGO", name: "入館 (成人)", price: 5, provenance: off("Fundação D. Luís I（Bairro dos Museus）", "https://bairrodosmuseus.cascais.pt/bilhetica"), flags: [] }],
    },
    {
      id: "attr_LIS_027", googlePlaceIds: ["ChIJzRkNr4LGHg0RGyzyGyzGInA"], name: "卡斯卡伊斯文化中心 (Centro Cultural de Cascais)", aliases: ["Centro Cultural de Cascais", "Cascais Cultural Center"], cityName: "卡斯卡伊斯",
      description: "舊修道院改建的展覽館。",
      officialWebsite: "https://bairrodosmuseus.cascais.pt/",
      location: { lat: 38.6938, lng: -9.4215 },
      ticketOptions: [{ id: "tkt_CC_CASCAIS", name: "入館 (成人)", price: 5, provenance: off("Fundação D. Luís I（Bairro dos Museus）", "https://bairrodosmuseus.cascais.pt/bilhetica"), flags: [] }],
    },
  ],
  passes: [
    LISBON_24H_CARRIS_METRO, LISBON_24H_CARRIS_METRO_TRANSTEJO, LISBON_24H_CARRIS_METRO_CP, MOBICASCAIS_DAY,
    LISBOA_CARD_24H, LISBOA_CARD_48H, LISBOA_CARD_72H,
    FEEL_SINTRA_ROYAL_PALACES, FEEL_SINTRA_ROYAL_HERITAGE, FEEL_SINTRA_PENA_BIESTER, FEEL_SINTRA_PALACE_BIESTER, FEEL_SINTRA_MONSERRATE_BIESTER,
    SINTRA_PALACE_NATURAL_HISTORY, SINTRA_PENA_TRAIL, BAIRRO_DOS_MUSEUS_DAY,
    OCEANARIO_TELECABINE, GULBENKIAN_ALL_INCLUSIVE, MUSEU_DE_LISBOA_JOINT,
    VISIT_LISBOA_PACK_3, VISIT_LISBOA_PACK_2_STORY_COD, VISIT_LISBOA_PACK_2_COD_ARCH,
  ],
};
