import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { KANMON_CLOVER } from "./fukuoka-kanmon";
import { SSNK } from "./extracted/ssnk";
import { JRW_ALL_AREA } from "./extracted/jrw-all-area";
import { JRW_HIROSHIMA_YAMAGUCHI } from "./extracted/jrw-hiroshima-yamaguchi";
import { JAPAN_RAIL_PASS_7 } from "./extracted/japan-rail-pass-7";
import { JR_KYUSHU_ALL_3 } from "./extracted/jr-kyushu-all-3";
import { JR_KYUSHU_ALL_5 } from "./extracted/jr-kyushu-all-5";
import { JR_KYUSHU_ALL_7 } from "./extracted/jr-kyushu-all-7";
import { FUKUOKA_CITYPASS_CITY } from "./extracted/fukuoka-citypass-city";
import { FUKUOKA_CITYPASS_DAZAIFU } from "./extracted/fukuoka-citypass-dazaifu";
import { FUKUOKA_SUBWAY_1DAY } from "./extracted/fukuoka-subway-1day";
import { FUKUOKA_NISHITETSU_DAZAIFU_YANAGAWA } from "./extracted/fukuoka-nishitetsu-dazaifu-yanagawa";
import { FUKUOKA_NISHITETSU_1DAY } from "./extracted/fukuoka-nishitetsu-1day";
import { FUKUOKA_JR_KYUSHU_NORTH_3 } from "./extracted/fukuoka-jr-kyushu-north-3";
import { FUKUOKA_JR_KYUSHU_NORTH_5 } from "./extracted/fukuoka-jr-kyushu-north-5";
import { FUKUOKA_SUNQ_NORTH_3 } from "./extracted/fukuoka-sunq-north-3";
import { FUKUOKA_SUNQ_NORTH_2 } from "./extracted/fukuoka-sunq-north-2";
import { FUKUOKA_JR_MOBILE_WIDE } from "./extracted/fukuoka-jr-mobile-wide";
import { FUKUOKA_NISHITETSU_BUS_CITY } from "./extracted/fukuoka-nishitetsu-bus-city";

// ==========================================
// 福岡（含太宰府、柳川、北九州、由布院、別府）
//
// 2026-12-09 Camilla 開串「新增福岡」：範圍選乙＝福岡市＋太宰府＋柳川＋北九州（門司港、小倉）＋由布院、別府；
//   City Pass 的景點小折扣選甲＝先記錄不算；時機照建議＝現在做（PRD 4.2「新增福岡」）。
// 路線：日本只能用 NAVITIME（跟北海道一樣）。12 月額度用完，1 月重置前路段走每趟估算的退路。
// 通票：福岡幾乎沒有景點通票，比的是交通票。Camilla 勾了 6 張要 AI 讀條款（City Pass 兩種、地鐵一日券、
//   西鐵太宰府柳川套票、JR 九州北九州、SUNQ 北部），2026-12-09 她的 Gemini 額度快用完，讀條款暫停約一週。
// 2026-12-10：付費凍結期間，這 11 種票（City Pass 兩種、地鐵一日券、西鐵太宰府柳川數位券、西鐵 1DAY、
//   JR 北九州 3／5 日、SUNQ 北部 2 日電子票與 3 日數位、JR Mobile Pass FUKUOKA WIDE、西鐵巴士福岡市內一日券）由對話中的 Claude（Sonnet 5.5）讀原文並核對後 publish
//   （vault《【評測】比價王：對話中讀條款（福岡）》）。City Pass、SUNQ、JR 的涵蓋範圍原文沒列，規則標「沒寫清楚」，
//   引擎當不確定。額度入帳後建議用 API 獨立重讀。
//   另有：關門海峽幸運草車票（手寫，她選甲）、SSNK（PR 57 已讀好的大範圍通票，含 JR 九州北部）。
//   2026-12-22 座標核對完、拿掉 MOCK_DATA（放進 data.ts REAL_DATA_REGIONS，照「全部官方才拿掉」的做法）。
// 門票：只收對過各景點自己官網的價（vault《03 驗證/【對照表】比價王：福岡門票價格》）。
//   福岡縣觀光網 crossroadfukuoka 常是舊價（柳川川下り 它寫 ¥1,900、官網 ¥2,200），只拿來找官網網址。
// 座標（2026-12-22 核對）：不用 Google 回傳的座標，因為 Google 條款只准永久存地點 ID，不准拿它的座標改我們的資料。
//   改用政府公開資料：景點抄官網寫的住所，用國土地理院地址檢索換成經緯度；車站用國土數值情報 N02（跟 access-coords.ts 同一份）。
//   地理院對到「號／番地」的直接用它的點；只對到「番」（整個街區）的，我們原本的點在 350 m 內就留著（街區的代表點本身就不精確）。
//   每處的住所、地理院結果、距離記在 vault《03 驗證/對照表/【對照表】比價王：福岡景點座標》。
// ==========================================

const CHECKED = "2026-12-09T10:00:00Z";

// 2026-12-16 第二批核對的景點用這個日期，讓畫面上「查價日期」對得上實際看官網的那天
const CHECKED_1216 = "2026-12-16T14:00:00Z";

function official(name: string, url: string, fetchedAt: string = CHECKED): Provenance {
  return { source_name: `${name} 官網`, source_url: url, fetched_at: fetchedAt, is_official: true };
}

export const FUKUOKA_DATA: CityData = {
  locationInfo: {
    cityName: "福岡",
    countryName: "日本",
    countryCode: "JP",
    currencyCode: "JPY",
    currencySymbol: "¥",
    utcOffsetMinutes: 540,
    routeProvider: "navitime",
  },
  // 每趟估算用：福岡市地下鐵起跳 ¥210。其他城市沒有查官方起跳價，先用同一個數字。
  // 估低只會讓交通票看起來比較不划算（保守，CLAUDE.md 規則 3），不會推薦錯
  singleRideFare: 210,
  cities: [
    { cityName: "福岡", center: { lat: 33.5902, lng: 130.4017 }, hub: { name: "博多站", lat: 33.5897, lng: 130.4207 }, singleRideFare: 210 },
    { cityName: "太宰府", center: { lat: 33.5196, lng: 130.5354 }, hub: { name: "西鐵太宰府站", lat: 33.5183, lng: 130.5312 }, singleRideFare: 210 },
    { cityName: "柳川", center: { lat: 33.1631, lng: 130.4058 }, hub: { name: "西鐵柳川站", lat: 33.1651, lng: 130.4192 }, singleRideFare: 210 },
    { cityName: "北九州", center: { lat: 33.9446, lng: 130.9617 }, hub: { name: "門司港站", lat: 33.9441, lng: 130.9605 }, singleRideFare: 210 },
    { cityName: "由布院", center: { lat: 33.2650, lng: 131.3580 }, hub: { name: "由布院站", lat: 33.2632, lng: 131.3555 }, singleRideFare: 210 },
    { cityName: "別府", center: { lat: 33.2846, lng: 131.4914 }, hub: { name: "別府站", lat: 33.2793, lng: 131.5004 }, singleRideFare: 210 },
  ],
  hubs: [
    { id: "FUK", name: "福岡機場", lat: 33.5859, lng: 130.4510 },
    { id: "HAKATA_STN", name: "博多站", lat: 33.5897, lng: 130.4207 },
    { id: "TENJIN_STN", name: "西鐵福岡（天神）站", lat: 33.5895, lng: 130.3994 },
    { id: "KOKURA_STN", name: "小倉站", lat: 33.8869, lng: 130.8826 },
    { id: "MOJIKO_STN", name: "門司港站", lat: 33.9441, lng: 130.9605 },
    { id: "YUFUIN_STN", name: "由布院站", lat: 33.2632, lng: 131.3555 },
    { id: "BEPPU_STN", name: "別府站", lat: 33.2793, lng: 131.5004 },
  ],
  attractions: [
    {
      id: "attr_FUK_001", googlePlaceIds: ["ChIJAQAEI6qTQTURLZF6YTY7dPk"], name: "福岡塔 (Fukuoka Tower)", aliases: ["Fukuoka Tower", "福岡タワー"], cityName: "福岡", isPopular: true,
      description: "百道濱的海濱觀景塔，展望室 123 公尺。",
      officialWebsite: "https://www.fukuokatower.co.jp/",
      location: { lat: 33.5938, lng: 130.3518 },
      // 官網一般價 ¥1,000。City Pass 頁寫「¥800→¥720」對不上官網，讀條款時要對；折扣先只記錄（Camilla 選甲）
      ticketOptions: [{ id: "tkt_FUKUOKA_TOWER", name: "展望室 (成人)", price: 1000, provenance: official("福岡塔", "https://www.fukuokatower.co.jp/charge/"), flags: [] }],
    },
    {
      id: "attr_FUK_002", googlePlaceIds: ["ChIJR4tIGrGNQTURRMLEZ9kNOr8"], name: "海之中道海洋世界 (Marine World Uminonakamichi)", aliases: ["Marine World Uminonakamichi", "マリンワールド海の中道", "海洋世界"], cityName: "福岡", isPopular: true,
      description: "海之中道的水族館。",
      officialWebsite: "https://marine-world.jp/",
      location: { lat: 33.6610, lng: 130.3634 },
      ticketOptions: [{ id: "tkt_MARINE_WORLD", name: "入館 (成人)", price: 2500, provenance: official("海之中道海洋世界", "https://marine-world.jp/general-guide/regular-fees/"), flags: [] }],
    },
    {
      id: "attr_FUK_003", googlePlaceIds: ["ChIJK4ld4qiTQTURnIfmKzchJLs"], name: "九州國立博物館 (Kyushu National Museum)", aliases: ["Kyushu National Museum", "九州国立博物館", "九博"], cityName: "太宰府", isPopular: true,
      description: "太宰府天滿宮旁的國立博物館。",
      officialWebsite: "https://www.kyuhaku.jp/",
      location: { lat: 33.5183, lng: 130.5385 },
      // 常設的文化交流展；特展另收，放常設價（低的那種，保守）
      ticketOptions: [{ id: "tkt_KYUHAKU", name: "文化交流展 (成人)", price: 700, description: "特展另外收費。", provenance: official("九州國立博物館", "https://www.kyuhaku.jp/visit/visit_top.html"), flags: [] }],
    },
    {
      id: "attr_FUK_004", googlePlaceIds: ["ChIJocPJMDezQTURdgidcRRzCuo"], name: "柳川遊船 (Yanagawa River Cruise)", aliases: ["柳川川下り", "Yanagawa River Cruise", "川下り", "柳川観光開発"], cityName: "柳川", isPopular: true,
      description: "柳川觀光開發的乘合船，松月乘船場出發約 60 分鐘。西鐵太宰府・柳川觀光套票含這家的船。",
      officialWebsite: "https://www.yanagawakk.co.jp/",
      location: { lat: 33.1673, lng: 130.4148 },
      ticketOptions: [{ id: "tkt_YANAGAWA_CRUISE", name: "乘合船 (成人)", price: 2200, description: "賞櫻、連假等旺季可能另有價格。", provenance: official("柳川觀光開發", "https://www.yanagawakk.co.jp/"), flags: [] }],
    },
    {
      id: "attr_FUK_005", googlePlaceIds: ["ChIJwy70KCaWQzUR7rQRIOE5DYc"], name: "九州鐵道紀念館 (Kyushu Railway History Museum)", aliases: ["Kyushu Railway History Museum", "九州鉄道記念館"], cityName: "北九州",
      description: "門司港的鐵道博物館，潮風號起點站旁。",
      officialWebsite: "https://www.k-rhm.jp/",
      location: { lat: 33.9431, lng: 130.9618 },
      ticketOptions: [{ id: "tkt_KYUSHU_RAILWAY_MUSEUM", name: "入館 (成人)", price: 500, description: "用 SUGOCA 付 ¥400。", provenance: official("九州鐵道紀念館", "https://www.k-rhm.jp/guide/"), flags: [] }],
    },
    {
      id: "attr_FUK_006", googlePlaceIds: ["ChIJJYAEBIOnRjUR9AeooEwd1ck"], name: "別府血池地獄 (Chinoike Jigoku)", aliases: ["Chinoike Jigoku", "血の池地獄", "血池地獄"], cityName: "別府",
      description: "別府地獄巡禮之一。官網寫每處地獄同價。",
      officialWebsite: "https://chinoike.com/",
      location: { lat: 33.3263, lng: 131.4787 },
      // 2026-12-16 核對別府地獄組合官網：7 處共通觀覽券 ¥2,400（購買日＋隔天共 2 天、每處限一次）。
      // 為什麼只寫進說明、不另開一個票種：其他 6 處地獄還沒建成景點，共通券現在只會被拿來跟「血池一處 ¥500」比，
      // 放成票種會讓只去血池的人看到更貴的選項；之後把 7 處都建進來時再當成景點通票處理。
      ticketOptions: [{ id: "tkt_CHINOIKE_JIGOKU", name: "入場 (成人)", price: 500, description: "7 處地獄共通觀覽券 ¥2,400（購買日與隔天共 2 天，每處限進一次），在任一處地獄售票口買。", provenance: official("血池地獄", "https://chinoike.com/en/ticket"), flags: [] }],
    },
    {
      // 2026-12-10 加：小倉城官網「ご利用案内」寫 一般 ¥500（城＋庭園同價，兩館聯票 ¥700），沒寫改價日期。座標 2026-12-22 核對（見檔頭）
      id: "attr_FUK_007", googlePlaceIds: ["ChIJIwxQlK24QzURaG19997uBxM"], name: "小倉城 (Kokura Castle)", aliases: ["Kokura Castle", "小倉城"], cityName: "北九州",
      description: "北九州小倉的天守閣，旁邊有小倉城庭園。",
      officialWebsite: "https://kokura-castle.jp/",
      location: { lat: 33.8864, lng: 130.8730 },
      ticketOptions: [{ id: "tkt_KOKURA_CASTLE", name: "天守閣 (成人)", price: 500, description: "城與庭園同價；兩館聯票 ¥700。", provenance: official("小倉城", "https://kokura-castle.jp/information/"), flags: [] }],
    },
    // 2026-12-16 加：對照表「還要核對」那幾列，用 Camilla 的 Chrome 開各館官網核對（原文存 Mac scripts/private/sources/）。
    // 座標 2026-12-22 核對（見檔頭）；Google 地點 ID 等 Place ID 腳本補。
    // 這幾處官網都有「福岡市等市民 65 歲以上免費／減免」，只寫進說明，price 放外國觀光客付的一般價（契約 v3.32（居民價））。
    {
      id: "attr_FUK_008", googlePlaceIds: ["ChIJB8WgHamTQTUR5SOmshzL36k"], name: "福岡市博物館 (Fukuoka City Museum)", aliases: ["Fukuoka City Museum", "福岡市博物館"], cityName: "福岡",
      description: "百道濱、福岡塔附近的市立博物館，常設展有國寶金印。",
      officialWebsite: "https://museum.city.fukuoka.jp/",
      location: { lat: 33.5880, lng: 130.3544 },
      // 常設展與企畫展共通 ¥200；特展另收（2026-12 的特展一般 ¥2,500），放常設價（低的那種，保守）
      ticketOptions: [{ id: "tkt_FUKUOKA_CITY_MUSEUM", name: "常設展・企畫展 (成人)", price: 200, description: "特展另外收費。中學生以下免費。", provenance: official("福岡市博物館", "https://museum.city.fukuoka.jp/about/information.html", CHECKED_1216), flags: [] }],
    },
    {
      id: "attr_FUK_009", googlePlaceIds: ["ChIJjQ96VeuRQTURmLx5MJq_Cmw"], name: "福岡亞洲美術館 (Fukuoka Asian Art Museum)", aliases: ["Fukuoka Asian Art Museum", "福岡アジア美術館", "アジ美"], cityName: "福岡",
      description: "川端博多 Riverain 7、8 樓的美術館，專收亞洲近現代美術。",
      officialWebsite: "https://faam.city.fukuoka.lg.jp/",
      location: { lat: 33.5946, lng: 130.4062 },
      // 入館免費，看「亞洲藝廊」才收 ¥200；特展另收
      ticketOptions: [{ id: "tkt_FUKUOKA_ASIAN_ART", name: "亞洲藝廊 (成人)", price: 200, description: "入館免費，亞洲藝廊收費；特展另外收費。中學生以下免費。", provenance: official("福岡亞洲美術館", "https://faam.city.fukuoka.lg.jp/guidance/guide/", CHECKED_1216), flags: [] }],
    },
    {
      id: "attr_FUK_010", googlePlaceIds: ["ChIJ3_jEGcCRQTURSlrd5mjn-I0"], name: "博多町家故鄉館 (Hakata Machiya Folk Museum)", aliases: ["Hakata Machiya Folk Museum", "博多町家ふるさと館", "博多町家"], cityName: "福岡",
      description: "櫛田神社對面，介紹博多老街生活與傳統工藝。",
      officialWebsite: "https://hakatamachiya.com/",
      location: { lat: 33.5935, lng: 130.4114 },
      ticketOptions: [{ id: "tkt_HAKATA_MACHIYA", name: "入館 (成人)", price: 200, description: "小學、中學生免費。", provenance: official("博多町家故鄉館", "https://hakatamachiya.com/access/", CHECKED_1216), flags: [] }],
    },
    {
      id: "attr_FUK_011", googlePlaceIds: ["ChIJaQp6H7KNQTURjzG7SoOP370"], name: "海之中道海濱公園 (Uminonakamichi Seaside Park)", aliases: ["Uminonakamichi Seaside Park", "海の中道海浜公園", "海中道海濱公園"], cityName: "福岡",
      description: "海之中道的國營公園，花田、動物園與遊樂設施；海洋世界在公園旁另外收費。",
      officialWebsite: "https://uminaka-park.jp/",
      location: { lat: 33.6632, lng: 130.3655 },
      // 一般入園 ¥450；官網另有 2 日通票 ¥500，旅客多半只去一天，放一日價
      ticketOptions: [{ id: "tkt_UMINAKA_PARK", name: "入園 (15 歲以上)", price: 450, description: "2 日通票 ¥500。中學生以下免費。園門只收現金。", provenance: official("海之中道海濱公園", "https://uminaka-park.jp/guide/open-hour/", CHECKED_1216), flags: [] }],
    },
    {
      // 館沒有自己的網域，價格以門司港懷舊公式網站（北九州市）為準；對照表上 kanmon.gr.jp 的 ¥500 一致
      id: "attr_FUK_012", googlePlaceIds: ["ChIJ1aE6XYi9QzURp09eMNn_v_w"], name: "關門海峽博物館 (Kanmon Straits Museum)", aliases: ["Kanmon Straits Museum", "関門海峡ミュージアム", "海峡ドラマシップ"], cityName: "北九州",
      description: "門司港懷舊區的海峽博物館，5 樓展望甲板可看關門海峽。",
      officialWebsite: "https://mojiko-retoro9.jp/spot/kanmon_kaikyo_museum/",
      // 座標留原本的點：地理院把住所「西海岸1-3-3」放在門司港站旁 110 m，但官網寫車站步行 9 分、縣觀光網寫 10 分，對不上；
      // 原本的點在海峽廣場北側、離車站約 440 m，跟步行時間一致
      location: { lat: 33.9475, lng: 130.9640 },
      ticketOptions: [{ id: "tkt_KANMON_MUSEUM", name: "付費展區 (成人)", price: 500, description: "小學、中學生 ¥200。", provenance: official("門司港懷舊（關門海峽博物館）", "https://mojiko-retoro9.jp/spot/kanmon_kaikyo_museum/", CHECKED_1216), flags: [] }],
    },
  ],
  passes: [
    KANMON_CLOVER, SSNK,
    FUKUOKA_CITYPASS_CITY, FUKUOKA_CITYPASS_DAZAIFU, FUKUOKA_SUBWAY_1DAY, FUKUOKA_NISHITETSU_DAZAIFU_YANAGAWA, FUKUOKA_NISHITETSU_1DAY,
    FUKUOKA_JR_KYUSHU_NORTH_3, FUKUOKA_JR_KYUSHU_NORTH_5, FUKUOKA_SUNQ_NORTH_2, FUKUOKA_SUNQ_NORTH_3, FUKUOKA_JR_MOBILE_WIDE, FUKUOKA_NISHITETSU_BUS_CITY,
    // 2026-12-16 區域型通票補缺口：JR Pass 全國都能用（博多～關西的新幹線行程要能跟 SSNK 一起比）；全九州 3／5／7 日（福岡＋鹿兒島、宮崎這種跨南北的行程）
    JAPAN_RAIL_PASS_7, JR_KYUSHU_ALL_3, JR_KYUSHU_ALL_5, JR_KYUSHU_ALL_7,
    // JR 西日本：廣島山口票（博多出發往山口、廣島，新幹線三原～博多）、全區票（福岡＋關西）
    JRW_HIROSHIMA_YAMAGUCHI, JRW_ALL_AREA,
  ],
};
