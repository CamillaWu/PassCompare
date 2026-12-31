import type { Access, Provenance } from "../types/schema";
import type { CityData } from "./data";
import { ACCESS_COORDS } from "./access-coords";
import { OKINAWA_HANDWRITTEN } from "./okinawa-transport";
import { JTB_OKINAWA_TOKUTOKU3 } from "./extracted/jtb-okinawa-tokutoku3";
import { JTB_CHURAUMI_TOKUTOKU5 } from "./extracted/jtb-churaumi-tokutoku5";
import { JTB_JUNGLIA_TOKUTOKU5 } from "./extracted/jtb-junglia-tokutoku5";
import { FUNPASS_CHURAUMI_3 } from "./extracted/funpass-churaumi-3";
import { FUNPASS_CHURAUMI_3_JUNGLIA } from "./extracted/funpass-churaumi-3-junglia";
import { FUNPASS_CHURAUMI_4 } from "./extracted/funpass-churaumi-4";
import { FUNPASS_CHURAUMI_5 } from "./extracted/funpass-churaumi-5";
import { FUNPASS_VALUE_2 } from "./extracted/funpass-value-2";
import { FUNPASS_VALUE_3 } from "./extracted/funpass-value-3";
import { FUNPASS_VALUE_4 } from "./extracted/funpass-value-4";
import { OKINAWA_BUS_PASS_1DAY } from "./extracted/okinawa-bus-pass-1day";
import { OKINAWA_BUS_PASS_3DAY } from "./extracted/okinawa-bus-pass-3day";
import { OKINAWA_BUS_PASS_OFFPEAK } from "./extracted/okinawa-bus-pass-offpeak";
import { OKINAWA_BUS_YUI_1DAY } from "./extracted/okinawa-bus-yui-1day";
import { OKINAWA_BUS_YUI_3DAY } from "./extracted/okinawa-bus-yui-3day";
import { NAHA_BUS_1DAY } from "./extracted/naha-bus-1day";
import { NAHA_BUS_MONOPASS } from "./extracted/naha-bus-monopass";
import { RYUBUS_WEEKEND_1DAY } from "./extracted/ryubus-weekend-1day";

// ==========================================
// 沖繩本島
//
// 2026-12-16 接上網站（PRD 4.2「沖繩接上網站」）。
// 路線：Camilla 選甲＝NAVITIME（單軌）＋手寫幾條巴士主線。為什麼要手寫：NAVITIME 免費版沒有巴士，
//   沖繩除了ゆいレール都是巴士，不補的話去美麗海、玉泉洞都是「查不到」，巴士通票算不出省多少。
//   手寫路線只收景點官網交通頁寫出來的業者、系統、下車站；官網沒寫車資的不填，照單程估算（估低＝保守，規則 3）。
// 通票：18 張由對話中的 Claude（Sonnet 5.5）讀官方條款（2026-12-10，程式檢查通過，決定 66），
//   ゆいレール 2 張手寫（okinawa-transport.ts）。FunPASS 用台幣標價（決定 61），比價時換匯。
//   讀條款的四個預設照 Camilla 12-10 選甲：FunPASS 景點共用清單、JTB ジャングリア票的 JUNGLIA 不算、
//   オフ・ピーク券與周遊パス＋ゆいレール 3 日券的單軌標不確定、周遊パス「1日」當日曆日。
// 門票：只收對過各景點自己官網的價（vault《03 驗證/對照表/【對照表】比價王：沖繩門票價格》）。
//   別名放通票條款原名（JTB 日文、FunPASS 中文），名稱比對才對得到。
//   Neopark、OKINAWA フルーツらんど、Little Universe 官網查不到價，沒收（通票涵蓋它們也算不出錢，只會低估）。
// 座標：Claude 依地圖估的位置，跟福岡一樣，之後用 Google 地點對一次。
// ==========================================

/** 景點門票查官網的時間 */
const CHECKED_1209 = "2026-12-09T10:00:00Z";
const CHECKED = "2026-12-16T03:00:00Z";

function official(name: string, url: string, at = CHECKED): Provenance {
  return { source_name: `${name} 官網`, source_url: url, fetched_at: at, is_official: true };
}

/** 到達路線（契約 v3.29）：只在 NAVITIME 額度用完時用；只收官網交通頁寫得出的 */
function access(mode: Access["mode"], operatorName: string, lineName: string | undefined, station: string, sourceName: string, url: string): Access {
  // 下車站座標：國土交通省公開資料（access-coords.ts，產生的檔），地理範圍要看座標
  const c = ACCESS_COORDS[`${operatorName}|${station}`];
  return { mode, operatorName, ...(lineName ? { lineName } : {}), station: { name: station, ...(c ? { lat: c[0], lng: c[1] } : {}) }, provenance: official(sourceName, url) };
}
const YUI_OP = "沖縄都市モノレール";

export const OKINAWA_DATA: CityData = {
  locationInfo: {
    cityName: "沖繩",
    countryName: "日本",
    countryCode: "JP",
    currencyCode: "JPY",
    currencySymbol: "¥",
    utcOffsetMinutes: 540,
    routeProvider: "navitime",
  },
  // 每趟估算用：ゆいレール最低運賃 ¥250（2025-02-01 起，ゆいレール官方公告）。
  // 巴士起跳價沒查到官方數字，先用同一個；估低只會讓交通票看起來比較不划算（保守，規則 3）
  singleRideFare: 250,
  cities: [
    // 那霸：含首里、豐見城、南城（玉泉洞）。南部景點跟那霸同一個起點出發，分開反而讓只限那霸的巴士票被誤判
    { cityName: "那霸", center: { lat: 26.2124, lng: 127.6792 }, hub: { name: "那霸巴士總站（旭橋站）", lat: 26.2131, lng: 127.6719,
      // 那霸巴士總站在ゆいレール旭橋站旁（おきなわワールド官網交通頁寫的）
      access: [access("monorail", YUI_OP, "ゆいレール", "旭橋", "おきなわワールド 交通（那覇バスターミナル＝ゆいレール旭橋駅隣）", "https://www.gyokusendo.co.jp/okinawaworld/access/")] }, singleRideFare: 250 },
    { cityName: "中部", center: { lat: 26.3700, lng: 127.7900 }, hub: { name: "沖繩市胡屋", lat: 26.3344, lng: 127.8016 }, singleRideFare: 250 },
    { cityName: "北部", center: { lat: 26.6600, lng: 127.9500 }, hub: { name: "名護巴士總站", lat: 26.5919, lng: 127.9772 }, singleRideFare: 250 },
  ],
  hubs: [
    { id: "OKA", name: "那霸機場", lat: 26.2063, lng: 127.6466 },
    { id: "NAHA_BT", name: "那霸巴士總站（旭橋站）", lat: 26.2131, lng: 127.6719 },
    { id: "NAGO_BT", name: "名護巴士總站", lat: 26.5919, lng: 127.9772 },
  ],
  manualRoutes: [
    {
      // 美麗海水族館官網交通頁：那霸機場搭「系統117」到記念公園前，高速巴士約 2 小時 30 分，下車走 10 分鐘。
      // 業者官網沒寫（只寫沖繩巴士協會），車資也沒寫：照單程估算。周遊パス明寫不含 117，所以不管哪家都不會被算成涵蓋
      from: { name: "那霸機場", lat: 26.2063, lng: 127.6466, radiusKm: 2.0 },
      to: { name: "記念公園前（美麗海水族館）", lat: 26.6943, lng: 127.8779, radiusKm: 2.0 },
      options: [{ minutes: 150, fareNote: "官網沒寫車資，照單程估算；117 是高速巴士，周遊パス不能搭",
        steps: [{ mode: "bus", operatorName: "沖縄バス協会（117 共同運行）", lineName: "117番", minutes: 150, fromStop: { name: "那覇空港" }, toStop: { name: "記念公園前" } }] }],
      provenance: official("沖繩美麗海水族館 交通", "https://churaumi.okinawa/guide/access/", CHECKED),
      // 兩端都在範圍內才用：不限定的話，美麗海→古宇利會被拆成「先坐 117 回那霸機場」（12-16 瀏覽器看到）
      bothEndsOnly: true,
    },
    {
      // おきなわワールド官網交通頁：那霸巴士總站搭琉球巴士 83 番「玉泉洞線」到玉泉洞前，走 2 分鐘。
      // 時間與車資官網沒寫：時間是 Claude 依距離估的 60 分（寫在 fareNote），車資照單程估算
      from: { name: "那霸巴士總站", lat: 26.2131, lng: 127.6719, radiusKm: 1.5 },
      to: { name: "玉泉洞前（沖繩世界）", lat: 26.1410, lng: 127.7486, radiusKm: 1.0 },
      options: [{ minutes: 60, fareNote: "官網沒寫時間與車資：時間是估計、車資照單程估算",
        steps: [{ mode: "bus", operatorName: "琉球バス交通", lineName: "83番 玉泉洞線", minutes: 55, fromStop: { name: "那覇バスターミナル" }, toStop: { name: "玉泉洞前" } }] }],
      provenance: official("おきなわワールド 交通", "https://www.gyokusendo.co.jp/okinawaworld/access/", CHECKED),
    },
  ],
  attractions: [
    {
      id: "attr_OKA_001", googlePlaceIds: ["ChIJPZ5hUjH65DQR_p_dD3CmCOo"], name: "沖繩美麗海水族館 (Okinawa Churaumi Aquarium)", aliases: ["Okinawa Churaumi Aquarium", "沖縄美ら海水族館", "美ら海水族館", "美麗海水族館"], cityName: "北部", isPopular: true,
      description: "海洋博公園內，黑潮之海大水槽的鯨鯊。",
      officialWebsite: "https://churaumi.okinawa/",
      location: { lat: 26.6943, lng: 127.8779 },
      ticketOptions: [{ id: "tkt_CHURAUMI", name: "入館 (大人)", price: 2180, provenance: official("沖繩美麗海水族館", "https://churaumi.okinawa/guide/info/", CHECKED_1209), flags: [] }],
    },
    {
      id: "attr_OKA_002", googlePlaceIds: ["ChIJ1UIZCwBr5TQRZOX1l6uqqRc"], name: "首里城公園 (Shurijo Castle Park)", aliases: ["Shurijo Castle", "首里城", "首里城公園"], cityName: "那霸", isPopular: true,
      description: "2026-11-23 正殿重新開放並改價；看正殿內部要先上網預約時段。",
      officialWebsite: "https://oki-park.jp/shurijo/",
      location: { lat: 26.2170, lng: 127.7195 },
      access: [access("monorail", YUI_OP, "ゆいレール", "首里", "首里城公園 官網 交通", "https://oki-park.jp/shurijo/access/")],
      ticketOptions: [{ id: "tkt_SHURIJO", name: "有料區域 (大人)", price: 1000, provenance: official("首里城公園", "https://oki-park.jp/shurijo/ticket_guide/11416", CHECKED_1209), flags: [] }],
    },
    {
      id: "attr_OKA_003", googlePlaceIds: ["ChIJa3ifUYVp5TQR3QZD1tyLml4"], name: "沖繩世界・玉泉洞 (Okinawa World)", aliases: ["Okinawa World", "おきなわワールド", "おきなわワールド・文化王国玉泉洞", "沖繩世界門票(玉泉洞)※新增語音導覽服務", "玉泉洞"], cityName: "那霸", isPopular: true,
      description: "南城市的鐘乳石洞與琉球文化村。",
      officialWebsite: "https://www.gyokusendo.co.jp/okinawaworld/",
      location: { lat: 26.1410, lng: 127.7486 },
      access: [access("bus", "琉球バス交通", "83番 玉泉洞線", "玉泉洞前", "おきなわワールド 官網 交通", "https://www.gyokusendo.co.jp/okinawaworld/access/")],
      ticketOptions: [{ id: "tkt_OKINAWA_WORLD", name: "入園 (15 歲以上)", price: 2000, provenance: official("おきなわワールド", "https://www.gyokusendo.co.jp/okinawaworld/fee/", CHECKED_1209), flags: [] }],
    },
    {
      id: "attr_OKA_004", googlePlaceIds: ["ChIJx5aUc7Rp5TQRd7FStKxoa24"], name: "DMM Kariyushi 水族館 (DMM Kariyushi Aquarium)", aliases: ["DMM Kariyushi Aquarium", "DMMかりゆし水族館", "DMM Kariyushi水族館門票"], cityName: "那霸",
      description: "豐見城 iias 購物中心內。票價依日期 ¥3,100～3,500，比價用最低價計算；前一天網路買 9 折。",
      officialWebsite: "https://kariyushi-aquarium.com/",
      location: { lat: 26.1745, lng: 127.6488 },
      ticketOptions: [{ id: "tkt_DMM_KARIYUSHI", name: "入館 (18 歲以上)", price: 3100, description: "依日期 ¥3,100～3,500。", provenance: official("DMMかりゆし水族館", "https://kariyushi-aquarium.com/fee-ticket/", CHECKED_1209), flags: [] }],
    },
    {
      id: "attr_OKA_005", googlePlaceIds: ["ChIJEx3cOjJY5DQRJM-BcuwWU-g"], name: "古宇利海洋塔 (Kouri Ocean Tower)", aliases: ["Kouri Ocean Tower", "古宇利オーシャンタワー", "古宇利海洋塔門票"], cityName: "北部",
      description: "古宇利島上的展望塔與貝殼博物館。",
      officialWebsite: "https://www.kouri-oceantower.com/",
      location: { lat: 26.6968, lng: 128.0186 },
      ticketOptions: [{ id: "tkt_KOURI_TOWER", name: "入園 (16 歲以上)", price: 1000, provenance: official("古宇利オーシャンタワー", "https://www.kouri-oceantower.com/facility.html", CHECKED_1209), flags: [] }],
    },
    {
      id: "attr_OKA_006", googlePlaceIds: ["ChIJpRkTRFL_5DQRaoYquVrISOQ"], name: "名護鳳梨園 (Nago Pineapple Park)", aliases: ["Nago Pineapple Park", "ナゴパイナップルパーク", "名護鳳梨園門票"], cityName: "北部",
      description: "坐自動鳳梨車逛園區，有試吃。",
      officialWebsite: "https://www.nagopine.com/",
      location: { lat: 26.6170, lng: 127.9706 },
      ticketOptions: [{ id: "tkt_NAGO_PINE", name: "入園 (16 歲以上)", price: 1500, provenance: official("ナゴパイナップルパーク", "https://www.nagopine.com/access"), flags: [] }],
    },
    {
      id: "attr_OKA_007", googlePlaceIds: ["ChIJ12iS29gR5TQRCznHnqmdqpc"], name: "東南植物樂園 (Southeast Botanical Gardens)", aliases: ["Southeast Botanical Gardens", "東南植物楽園", "美らヤシパークオキナワ・東南植物楽園", "東南植物樂園門票"], cityName: "中部",
      description: "沖繩市的熱帶植物園；這裡是白天場（9:30～17:00），夜間燈光秀另收。",
      officialWebsite: "https://www.southeast-botanical.jp/",
      location: { lat: 26.3517, lng: 127.8027 },
      ticketOptions: [{ id: "tkt_SE_BOTANICAL", name: "白天場入園 (15 歲以上)", price: 2000, description: "夜間場 ¥2,500、全日 ¥2,850。", provenance: official("東南植物楽園", "https://www.southeast-botanical.jp/information/"), flags: [] }],
    },
    {
      id: "attr_OKA_008", googlePlaceIds: ["ChIJMdJgznoQ5TQR7jfRwP4C0o0"], name: "琉球村 (Ryukyu Mura)", aliases: ["Ryukyu Mura", "琉球村", "琉球村門票"], cityName: "中部",
      description: "恩納村的琉球古民家與傳統表演。",
      officialWebsite: "https://www.ryukyumura.co.jp/",
      location: { lat: 26.4245, lng: 127.7590 },
      ticketOptions: [{ id: "tkt_RYUKYU_MURA", name: "入村 (大人)", price: 2000, provenance: official("琉球村", "https://www.ryukyumura.co.jp/information/#anchor_admission"), flags: [] }],
    },
    {
      id: "attr_OKA_009", googlePlaceIds: ["ChIJ6QGtahAQ5TQRNzWbOSJf9P8"], name: "BIOS 之丘 (Bios no Oka)", aliases: ["Bios no Oka", "ビオスの丘"], cityName: "中部",
      description: "亞熱帶森林與湖上遊船；官網只賣含遊船的入園票。",
      officialWebsite: "https://www.bios-hill.co.jp/",
      location: { lat: 26.4423, lng: 127.8231 },
      ticketOptions: [{ id: "tkt_BIOS_HILL", name: "入園含湖水遊船 (國中以上)", price: 2200, description: "沖繩縣民價 ¥1,760（外國旅客不適用）。", provenance: official("ビオスの丘", "https://www.bios-hill.co.jp/price/"), flags: [] }],
    },
    {
      id: "attr_OKA_010", googlePlaceIds: ["ChIJDaYAgHMS5TQRC-7ZO_2U5Is"], name: "沖繩兒童王國 (Okinawa Zoo & Museum)", aliases: ["Okinawa Zoo & Museum", "沖縄こどもの国", "沖繩兒童王國門票"], cityName: "中部",
      description: "沖繩市的動物園與兒童科學館；15 歲以下免費。",
      officialWebsite: "https://www.okzm.jp/",
      location: { lat: 26.3366, lng: 127.8085 },
      ticketOptions: [{ id: "tkt_OKZM", name: "入園 (16 歲以上)", price: 1000, provenance: official("沖縄こどもの国", "https://www.okzm.jp/fee/"), flags: [] }],
    },
    {
      id: "attr_OKA_011", googlePlaceIds: ["ChIJk4Nn0Rj55DQRspSwLGXjC18"], name: "JUNGLIA 沖繩 (JUNGLIA OKINAWA)", aliases: ["JUNGLIA OKINAWA", "ジャングリア沖縄", "Junglia Okinawa 一日門票(叢林亞樂園)", "叢林亞樂園"], cityName: "北部", isPopular: true,
      description: "2025 年開幕的主題樂園。外國旅客一日券 ¥8,800（英文官網）；日本國內居住者 ¥6,930。",
      officialWebsite: "https://junglia.jp/",
      location: { lat: 26.6512, lng: 127.9870 },
      // 照契約 v3.32（居民價）：price 填外國觀光客價（英文官網），日本居住者價只寫說明
      ticketOptions: [{ id: "tkt_JUNGLIA", name: "1 Day Ticket (12 歲以上)", price: 8800, description: "日本國內居住者 ¥6,930。", provenance: official("JUNGLIA OKINAWA", "https://junglia.jp/en/ticket/"), flags: [] }],
    },
  ],
  passes: [
    ...OKINAWA_HANDWRITTEN,
    OKINAWA_BUS_PASS_1DAY, OKINAWA_BUS_PASS_3DAY,
    // 讀條款時還沒有時段欄位，時段只寫在說明（2026-12-31 補）。「16:00乗車分まで有効」＝16:00 前上車
    { ...OKINAWA_BUS_PASS_OFFPEAK, hoursOfUse: [{ from: "09:00", until: "16:00", evidence: [{ sourceId: "bus", quote: "利用可能時間：9:00～16:00（16:00乗車分まで有効）" }] }] },
    OKINAWA_BUS_YUI_1DAY, OKINAWA_BUS_YUI_3DAY,
    NAHA_BUS_1DAY, NAHA_BUS_MONOPASS, RYUBUS_WEEKEND_1DAY,
    JTB_OKINAWA_TOKUTOKU3, JTB_CHURAUMI_TOKUTOKU5, JTB_JUNGLIA_TOKUTOKU5,
    FUNPASS_CHURAUMI_3, FUNPASS_CHURAUMI_3_JUNGLIA, FUNPASS_CHURAUMI_4, FUNPASS_CHURAUMI_5,
    FUNPASS_VALUE_2, FUNPASS_VALUE_3, FUNPASS_VALUE_4,
  ],
};
