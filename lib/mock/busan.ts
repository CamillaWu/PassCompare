import { KORAIL_PASS_2 } from "./extracted/korail-pass-2";
import { KORAIL_PASS_3 } from "./extracted/korail-pass-3";
import { KORAIL_PASS_4 } from "./extracted/korail-pass-4";
import { KORAIL_PASS_5 } from "./extracted/korail-pass-5";
import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { VISIT_BUSAN_PASS_24H } from "./extracted/visit-busan-pass-24h";
import { VISIT_BUSAN_PASS_48H } from "./extracted/visit-busan-pass-48h";
import { VISIT_BUSAN_PASS_BIG3 } from "./extracted/visit-busan-pass-big3";
import { VISIT_BUSAN_PASS_BIG5 } from "./extracted/visit-busan-pass-big5";

// ==========================================
// 釜山
//
// 2026-12-09 Camilla 選甲＝新地區先做釜山（港澳之後），路線用 Google（跟首爾同一套）。
// 通票：Visit Busan Pass 四種，由 AI 讀官方條款產生（lib/mock/extracted/visit-busan-pass-*.ts）。
//   BIG3／BIG5 是「A 組選幾個＋B 組選幾個」，用契約 v3.19 分組額度（決定 54，Camilla 選乙）。
// 門票：只收通票 34 個免費景點裡的熱門 9 個。價格出自 Visit Busan Pass 官網（釜山觀光公社）每個景點標的一般成人價，
//   不是各景點自己的官網；海岸列車另外對過 Blue Line Park 官網，一致。
//   為什麼只收通票裡的景點：這一版是要讓釜山能比通票划不划算；甘川洞、海東龍宮寺這類免費景點不用門票，比價用不到。
// 一個景點只放一種票：名稱比對用景點名對到票，同一景點有兩種票時對不到（name-match 規則），
//   所以放「通票給的那一種」；看不出來是哪一種的，放便宜的那種（通票省的錢少算一點，保守，CLAUDE.md 規則 3）。
// 太宗台 Danubi 小火車不收：官網寫目前停駛、改免費接駁車，收進來等於算一張買不到的票。
// ==========================================

/** 查 Visit Busan Pass 官網景點頁的時間（2026-12-09 台灣清晨） */
const CHECKED = "2026-12-08T20:20:00Z";
const VBP = "https://www.visitbusanpass.com/";

function vbp(fetched_at = CHECKED): Provenance {
  return { source_name: "Visit Busan Pass 官網（釜山觀光公社）景點一般票價", source_url: VBP, fetched_at, is_official: true };
}

export const BUSAN_DATA: CityData = {
  locationInfo: {
    cityName: "釜山",
    countryName: "韓國",
    countryCode: "KR",
    currencyCode: "KRW",
    currencySymbol: "₩",
    utcOffsetMinutes: 540,
    // 韓國的大眾運輸 Google 查得到（跟首爾一樣），不用 NAVITIME
    routeProvider: "google",
  },
  // 交通卡單程：公車 ₩1,550（2023-10-06 起）、地鐵一區 ₩1,600（2024-03 起，釜山市公告的兩階段漲價）。
  // 填較低的公車價：Visit Busan Pass 不含車資，單程只影響「交通費估算」，填低不會讓通票看起來更划算
  singleRideFare: 1550,
  cities: [
    { cityName: "釜山", center: { lat: 35.1796, lng: 129.0756 }, hub: { name: "釜山站", lat: 35.1151, lng: 129.0422 }, singleRideFare: 1550 },
  ],
  hubs: [
    { id: "PUS", name: "金海國際機場", lat: 35.1796, lng: 128.9382 },
    { id: "BUSAN_STN", name: "釜山站", lat: 35.1151, lng: 129.0422 },
    { id: "HAEUNDAE_STN", name: "海雲台站", lat: 35.1631, lng: 129.1635 },
  ],
  // 別名：條款寫英文原名（Visit Busan Pass 免費景點清單），名稱比對要正規化後完全相同才算，所以英文原名一定要放
  attractions: [
    {
      id: "attr_PUS_001", googlePlaceIds: ["ChIJq0OD23TpaDURTv9SBp0VWtI"], name: "釜山塔 (Busan Tower)", aliases: ["Busan Tower", "부산타워", "龍頭山公園 釜山塔"], cityName: "釜山", isPopular: true,
      description: "龍頭山公園上的觀景塔，看港口與南浦洞。",
      location: { lat: 35.1007733, lng: 129.032547 },
      ticketOptions: [{ id: "tkt_BUSAN_TOWER", name: "觀景台 (成人)", price: 12000, provenance: vbp(), flags: [] }],
    },
    {
      id: "attr_PUS_002", googlePlaceIds: ["ChIJnbg-nA2NaDUR3DK_vogcxaI"], name: "釜山 X the Sky", aliases: ["Busan X the Sky", "BUSAN X the SKY", "부산엑스더스카이", "X the Sky"], cityName: "釜山", isPopular: true,
      description: "海雲台 LCT 大樓 100 樓的觀景台。",
      officialWebsite: "https://www.busanxthesky.com/",
      location: { lat: 35.1605444, lng: 129.169631 },
      ticketOptions: [{ id: "tkt_X_THE_SKY", name: "觀景台 (成人)", price: 29000, provenance: vbp(), flags: [] }],
    },
    {
      id: "attr_PUS_003", googlePlaceIds: ["ChIJ8XYSxfKNaDURFuMe6s2K4us"], name: "釜山樂天世界 (Lotte World Busan)", aliases: ["Lotte World Busan", "Lotte World Adventure Busan", "롯데월드 어드벤처 부산", "樂天世界"], cityName: "釜山", isPopular: true,
      description: "機張的樂天世界主題樂園。",
      officialWebsite: "https://adventurebusan.lotteworld.com/",
      location: { lat: 35.1946426, lng: 129.214774 },
      ticketOptions: [{ id: "tkt_LOTTE_WORLD_BUSAN", name: "一日券 (成人)", price: 49000, provenance: vbp(), flags: [] }],
    },
    {
      id: "attr_PUS_004", googlePlaceIds: ["ChIJfdIYWwuNaDURDx-eqtUjCkg", "ChIJswP7EdKNaDURw-a1ZgZ_-Uk"], name: "海雲台海岸列車 (Haeundae Beach Train)", aliases: ["Haeundae Beach Train", "Blue Line Park Beach Train", "해변열차", "海岸列車"], cityName: "釜山", isPopular: true,
      description: "海雲台尾浦到松亭的海邊觀光列車（Blue Line Park）。",
      officialWebsite: "https://www.bluelinepark.com/",
      location: { lat: 35.1611994, lng: 129.19112 },
      // 官網票價：單程 ₩10,000～8,000、兩次 ₩14,000、自由上下車 ₩16,000；Visit Busan Pass 標的是自由上下車
      ticketOptions: [{ id: "tkt_BEACH_TRAIN", name: "自由上下車 (成人)", price: 16000, description: "官網：單程 ₩8,000～10,000、搭兩次 ₩14,000。", buyUrl: "https://www.bluelinepark.com/eng/fare.do", provenance: { source_name: "Blue Line Park 官方票價（與 Visit Busan Pass 官網一致）", source_url: "https://www.bluelinepark.com/eng/fare.do", fetched_at: CHECKED, is_official: true }, flags: [] }],
    },
    {
      id: "attr_PUS_005", googlePlaceIds: ["ChIJQehEaUToaDURU7CTL4IJmZY"], name: "松島海上纜車 (Songdo Marine Cable Car)", aliases: ["Songdo Marine Cable Car", "Busan Air Cruise", "송도해상케이블카", "松島纜車"], cityName: "釜山", isPopular: true,
      description: "松島海水浴場跨海的纜車。",
      officialWebsite: "https://www.busanaircruise.co.kr/",
      location: { lat: 35.0768018, lng: 129.023402 },
      // 官網列兩種：一般車廂 Air 來回 ₩19,000、透明地板 Crystal 來回 ₩24,000。看不出通票給哪一種，放便宜的（保守）
      ticketOptions: [{ id: "tkt_SONGDO_CABLE", name: "一般車廂 Air 來回 (成人)", price: 19000, description: "透明地板 Crystal 來回 ₩24,000。", provenance: vbp(), flags: [] }],
    },
    {
      id: "attr_PUS_006", googlePlaceIds: ["ChIJ-5-zWheNaDUR5_hcfQgCFk8"], name: "Skyline Luge 釜山", aliases: ["Skyline Luge Busan", "스카이라인루지 부산", "釜山斜坡滑車"], cityName: "釜山",
      description: "機張的斜坡滑車。",
      officialWebsite: "https://busan.skylineluge.kr/",
      location: { lat: 35.1947578, lng: 129.218817 },
      // 通票是滑車 2 趟或 Hyfly 1 趟擇一；放滑車 2 趟（便宜的那個，Hyfly ₩45,000）
      ticketOptions: [{ id: "tkt_SKYLINE_LUGE", name: "滑車 2 趟 (成人)", price: 34000, description: "通票也可以改換 Hyfly 1 趟（一般價 ₩45,000），二選一。", provenance: vbp(), flags: [] }],
    },
    {
      id: "attr_PUS_007", googlePlaceIds: ["ChIJDT_5v8aSaDURXW8rEbumGh8"], name: "新世界 Spa Land (Spa Land Centum City)", aliases: ["Spa Land Centum City", "SPA LAND", "스파랜드 센텀시티", "Spa Land"], cityName: "釜山",
      description: "新世界百貨 Centum City 的汗蒸幕溫泉，限 4 小時。",
      location: { lat: 35.1689459, lng: 129.129642 },
      ticketOptions: [{ id: "tkt_SPA_LAND", name: "入場 4 小時 (成人)", price: 26000, provenance: vbp(), flags: [] }],
    },
    {
      id: "attr_PUS_008", googlePlaceIds: ["ChIJvX_SQwDvaDURS28S4RX5ZVM"], name: "Arte Museum 釜山", aliases: ["Arte Museum Busan", "ARTE MUSEUM BUSAN", "아르떼뮤지엄 부산"], cityName: "釜山",
      description: "影島的沉浸式光影展。",
      location: { lat: 35.087253, lng: 129.07633 },
      // 平日 ₩22,000、假日 ₩25,000：契約沒有平日／假日價，放平日價（較低，保守）
      ticketOptions: [{ id: "tkt_ARTE_BUSAN", name: "入場 (成人)", price: 22000, description: "平日價；週末與國定假日 ₩25,000。", provenance: vbp(), flags: [] }],
    },
    {
      id: "attr_PUS_009", googlePlaceIds: ["ChIJ2eNoiHTpaDUROvt2dSyLeI4"], name: "釜山電影體驗博物館 (Busan Museum of Movies)", aliases: ["Busan Museum of Movies", "부산영화체험박물관"], cityName: "釜山",
      description: "中區的電影體驗博物館。週一休館。",
      location: { lat: 35.1019548, lng: 129.033563 },
      ticketOptions: [{ id: "tkt_MUSEUM_OF_MOVIES", name: "入館 (成人)", price: 10000, description: "週一休館。", provenance: vbp(), flags: [] }],
    },
  ],
  // 2026-12-16 KORAIL PASS 2～5 日（全國鐵路，KTX 往首爾等地）；首爾也掛同一組
  passes: [VISIT_BUSAN_PASS_24H, VISIT_BUSAN_PASS_48H, VISIT_BUSAN_PASS_BIG3, VISIT_BUSAN_PASS_BIG5, KORAIL_PASS_2, KORAIL_PASS_3, KORAIL_PASS_4, KORAIL_PASS_5],
};
