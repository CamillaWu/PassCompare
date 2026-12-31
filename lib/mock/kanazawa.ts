import type { Pass, Provenance } from "../types/schema";
import type { CityData } from "./data";
import { KANAZAWA_CITY_1DAY } from "./extracted/kanazawa-city-1day";
import { KANAZAWA_TABIWA } from "./extracted/kanazawa-tabiwa";
import { KANAZAWA_BUNKA_NO_MORI } from "./extracted/kanazawa-bunka-no-mori";
import { KANAZAWA_MUSEUM_1DAY } from "./extracted/kanazawa-museum-1day";
import { KANAZAWA_MUSEUM_3DAY } from "./extracted/kanazawa-museum-3day";
import { KENROKUEN_PLUS1 } from "./extracted/kenrokuen-plus1";
import { GOKAYAMA_SHIRAKAWAGO } from "./extracted/gokayama-shirakawago";
import { GOKAYAMA_FREE } from "./extracted/gokayama-free";
import { NANTO_KANAZAWA_WORLD_HERITAGE } from "./extracted/nanto-kanazawa-world-heritage";
import { NANTO_KANAZAWA } from "./extracted/nanto-kanazawa";
import { IR_ISHIKAWA_KURIKARA_1DAY } from "./extracted/ir-ishikawa-kurikara-1day";
import { IR_ISHIKAWA_DAISHOJI_1DAY } from "./extracted/ir-ishikawa-daishoji-1day";
import { IR_ISHIKAWA_ALL_1DAY } from "./extracted/ir-ishikawa-all-1day";
import { AINOKAZE_IR_1DAY } from "./extracted/ainokaze-ir-1day";
import { HOKURIKU_3KEN_2DAY } from "./extracted/hokuriku-3ken-2day";
import { HOKURIKU_ODEKAKE_TABIWA } from "./extracted/hokuriku-odekake-tabiwa";
import { KANAZAWA_NOTO_TABIWA } from "./extracted/kanazawa-noto-tabiwa";
import { TOYAMA_2DAY_TABIWA } from "./extracted/toyama-2day-tabiwa";
import { HOKURIKU_AREA_PASS } from "./extracted/hokuriku-area-pass";
import { KAGA_CANBUS_1DAY } from "./extracted/kaga-canbus-1day";
import { KAGA_ONSEN_PASSPORT_BUS } from "./extracted/kaga-onsen-passport-bus";
import { TAKAOKA_WIDE } from "./extracted/takaoka-wide";
import { TOYAMA_TRAM_BUS_1DAY } from "./extracted/toyama-tram-bus-1day";
import { JRW_HOKURIKU_ARCH } from "./extracted/jrw-hokuriku-arch";
import { JRW_KANSAI_HOKURIKU } from "./extracted/jrw-kansai-hokuriku";
import { JRW_ALL_AREA } from "./extracted/jrw-all-area";
import { TAKAYAMA_HOKURIKU } from "./extracted/takayama-hokuriku";
import { JAPAN_RAIL_PASS_7 } from "./extracted/japan-rail-pass-7";
import { KANAZAWA_HANDWRITTEN } from "./kanazawa-transport";
import { KANAZAWA_BUS_ROUTES } from "./kanazawa-bus";

// ==========================================
// 金澤＋加賀溫泉＋能登＋高岡、富山＋五箇山、白川鄉（2026-12-30 接上）
//
// 路線：日本用 NAVITIME（同名古屋）。
// 通票：23 張由對話中的 Claude 讀兩次（Sonnet、Opus 各一次，互相看不到），規則只有「哪條線、幾天」的 7 種（8 張）手寫
//   （kanazawa-transport.ts），再加已讀好的 JR 大範圍票 5 張。挑票理由在 vault《【清單】比價王：金澤通票清單》。
// 門票：官方價，2026-12-29～30 查（vault《【對照表】比價王：金澤門票價格》）。一律填外國觀光客價。
//   石川四高記念文化交流館、中谷宇吉郎雪の科学館、相倉民俗館目前休館、沒公布重開日，先不放。
// 座標：金澤市區 23 處用觀光協會頁面地圖上的座標；郊外的 2026-12-30 用 OpenStreetMap（© OpenStreetMap contributors）逐處對過，
//   原本憑印象估的有 7 處差 1～7 公里。伊呂波草庵、九谷燒美術館、深田久彌山之文化館、民家園查不到，仍是估的。
// 別名：條款看得到的寫法都放進來，名稱比對要正規化後完全相同才算（規則 4）。
// ==========================================

/** 景點門票查官網的時間 */
const CHECKED = "2026-12-29T21:00:00Z";

function off(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: CHECKED, is_official: true };
}

// 條款寫「特急列車」「對號座」，NAVITIME 給的線名卻是車名，比不到就會把要加錢的車算成免費，所以把車名補成排除項目。
type Exclusion = NonNullable<Pass["transportCoverage"]>["exclusions"][number];
const withTrains = (pass: Pass, names: string[], rest: Omit<Exclusion, "nameInTerms">): Pass =>
  ({ ...pass, transportCoverage: { ...pass.transportCoverage!, exclusions: [...pass.transportCoverage!.exclusions, ...names.map(nameInTerms => ({ nameInTerms, ...rest }))] } });
// かがやき全車對號，這張票只含自由席；つるぎ、はくたか有自由席，照常算
const HOKURIKU_AREA_PASS_4 = withTrains(HOKURIKU_AREA_PASS, ["かがやき"], { kind: "surcharge", note: "全車對號，要另買特急券", evidence: [{ sourceId: "hoku", quote: "* 3 Separate Express Tickets are required." }] });
// 高山本線（富山～越中八尾、猪谷）的特急ひだ：兩張票的車站清單都對得到，但只含普通車
const TOYAMA_2DAY = withTrains(TOYAMA_2DAY_TABIWA, ["ひだ"], { kind: "surcharge", note: "只含普通車，特急要另買票", evidence: [{ sourceId: "tw_toyama2", quote: "自由周遊区間の普通列車、軌道（市内電車）がセットになった２日乗り放題のフリータイプのきっぷです。" }] });
const HOKURIKU_ODEKAKE = withTrains(HOKURIKU_ODEKAKE_TABIWA, ["ひだ", "しらゆき", "能登かがり火", "花嫁のれん"], { kind: "surcharge", note: "特急要另買特急券（しらゆき完全不能用）", evidence: [{ sourceId: "tw_hokuriku", quote: "別途特急券の購入で一部を除く特急列車にもご乗車いただけます。" }] });

export const KANAZAWA_DATA: CityData = {
  locationInfo: {
    cityName: "金澤",
    countryName: "日本",
    countryCode: "JP",
    currencyCode: "JPY",
    currencySymbol: "¥",
    utcOffsetMinutes: 540,
    routeProvider: "navitime",
  },
  // 金澤市區巴士均一區間大人 ¥220（金澤市觀光協會）。其他城市沒查起跳價，先用同一個數字（只在查不到路線時當估算）
  singleRideFare: 220,
  cities: [
    { cityName: "金澤", center: { lat: 36.5781, lng: 136.6480 }, hub: { name: "金澤站", lat: 36.5781, lng: 136.6480 }, singleRideFare: 220 },
    { cityName: "加賀", center: { lat: 36.3203, lng: 136.3497 }, hub: { name: "加賀溫泉站", lat: 36.3203, lng: 136.3497 }, singleRideFare: 220 },
    // 能登：中心放在和倉與穴水之間，30 公里內含七尾、和倉、穴水
    { cityName: "能登", center: { lat: 37.1500, lng: 136.9100 }, hub: { name: "七尾站", lat: 37.0419, lng: 136.9640 }, singleRideFare: 220 },
    { cityName: "高岡", center: { lat: 36.7412, lng: 137.0152 }, hub: { name: "高岡站", lat: 36.7412, lng: 137.0152 }, singleRideFare: 220 },
    { cityName: "富山", center: { lat: 36.7013, lng: 137.2131 }, hub: { name: "富山站", lat: 36.7013, lng: 137.2131 }, singleRideFare: 220 },
    { cityName: "五箇山・白川鄉", center: { lat: 36.3300, lng: 136.9100 }, hub: { name: "白川鄉巴士總站", lat: 36.2614, lng: 136.9077 }, singleRideFare: 220 },
  ],
  hubs: [
    { id: "KMQ", name: "小松機場", lat: 36.4023, lng: 136.4130 },
    { id: "KANAZAWA_STN", name: "金澤站", lat: 36.5781, lng: 136.6480 },
    { id: "KAGAONSEN_STN", name: "加賀溫泉站", lat: 36.3203, lng: 136.3497 },
    { id: "WAKURA_STN", name: "和倉溫泉站", lat: 37.0747, lng: 136.9259 },
    { id: "TAKAOKA_STN", name: "高岡站", lat: 36.7412, lng: 137.0152 },
    { id: "SHINTAKAOKA_STN", name: "新高岡站", lat: 36.7270, lng: 137.0120 },
    { id: "TOYAMA_STN", name: "富山站", lat: 36.7013, lng: 137.2131 },
    { id: "SHIRAKAWAGO_BT", name: "白川鄉巴士總站", lat: 36.2614, lng: 136.9077 },
  ],
  manualRoutes: KANAZAWA_BUS_ROUTES,
  attractions: [
    {
      id: "attr_KNZ_001", googlePlaceIds: ["ChIJBVmy-YMz-F8R5PID8D17Cpc"], name: "兼六園 (Kenrokuen)", aliases: ["兼六園", "Kenrokuen", "Kenrokuen Garden"], cityName: "金澤", isPopular: true,
      description: "日本三名園之一，在金澤城旁。",
      officialWebsite: "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html", location: { lat: 36.5621, lng: 136.6627 },
      ticketOptions: [{ id: "tkt_KNZ_KENROKUEN", name: "入園 (大人)", price: 320, provenance: off("金澤市觀光協會 折扣券與共通券", "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_002", googlePlaceIds: ["ChIJnXD3Xncz-F8RvIA2E5793fo"], name: "金澤城公園 菱櫓・五十間長屋 (Kanazawa Castle)", aliases: ["金沢城公園", "金沢城", "Kanazawa Castle", "金澤城", "金澤城公園", "金沢城公園（菱櫓・五十間長屋・橋爪門続櫓・橋爪門）", "金沢城公園（菱櫓・五十間長屋・橋付門続櫓・橋爪門）", "菱櫓・五十間長屋・橋爪門続櫓・橋爪門（金沢城公園）"], cityName: "金澤", isPopular: true,
      description: "公園免費；進菱櫓、五十間長屋、橋爪門要買票。",
      officialWebsite: "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html", location: { lat: 36.5658, lng: 136.6596 },
      ticketOptions: [{ id: "tkt_KNZ_KANAZAWA_CASTLE", name: "菱櫓等入館 (大人)", price: 320, provenance: off("金澤市觀光協會 折扣券與共通券", "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_003", googlePlaceIds: ["ChIJAbhT24Az-F8RwWhli9sBKlE"], name: "金澤 21 世紀美術館 (21st Century Museum)", aliases: ["金沢21世紀美術館", "金澤21世紀美術館", "21世紀美術館", "21st Century Museum of Contemporary Art, Kanazawa"], cityName: "金澤", isPopular: true,
      description: "交流區免費。收費展覽的票價每檔不同，這裡沒算；2027-05 起整修長期休館。",
      officialWebsite: "https://www.kanazawa21.jp/", location: { lat: 36.5609, lng: 136.6582 },
      ticketOptions: [{ id: "tkt_KNZ_21C_MUSEUM", name: "交流區 (免費)", price: 0, provenance: off("金澤 21 世紀美術館", "https://www.kanazawa21.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_004", googlePlaceIds: ["ChIJDeyz4IYz-F8R8VbGywT27Js"], name: "石川縣立美術館 (Ishikawa Prefectural Museum of Art)", aliases: ["石川県立美術館", "石川縣立美術館", "Ishikawa Prefectural Museum of Art"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html", location: { lat: 36.5603, lng: 136.6612 },
      ticketOptions: [{ id: "tkt_KNZ_ISHIKAWA_ART", name: "常設展 (大人)", price: 370, provenance: off("金澤市觀光協會 折扣券與共通券", "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_005", googlePlaceIds: ["ChIJQ1TRt4cz-F8RxkcdIAmz2QU"], name: "石川縣立歷史博物館 (Ishikawa Prefectural Museum of History)", aliases: ["石川県立歴史博物館", "石川縣立歷史博物館", "いしかわ赤レンガミュージアム"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html", location: { lat: 36.5587, lng: 136.6627 },
      ticketOptions: [{ id: "tkt_KNZ_ISHIKAWA_HISTORY", name: "常設展 (大人)", price: 300, provenance: off("金澤市觀光協會 折扣券與共通券", "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_006", googlePlaceIds: ["ChIJceSWQXwz-F8RqgLoUxsl4QM"], name: "石川生活工藝博物館 (Ishikawa Museum of Traditional Arts and Crafts)", aliases: ["いしかわ生活工芸ミュージアム", "いしかわ生活工芸ミュージアム(石川県立伝統産業工芸館)", "石川県立伝統産業工芸館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html", location: { lat: 36.5611, lng: 136.6640 },
      ticketOptions: [{ id: "tkt_KNZ_SEIKATSU_KOGEI", name: "入館 (大人)", price: 260, provenance: off("金澤市觀光協會 折扣券與共通券", "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_007", googlePlaceIds: ["ChIJ1xT_pYcz-F8RgqRrR4Z1LiA"], name: "加賀本多博物館 (Kaga Honda Museum)", aliases: ["加賀本多博物館", "Kaga Honda Museum"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html", location: { lat: 36.5585, lng: 136.6624 },
      ticketOptions: [{ id: "tkt_KNZ_KAGA_HONDA", name: "入館 (大人)", price: 400, provenance: off("金澤市觀光協會 折扣券與共通券", "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_008", googlePlaceIds: ["ChIJtVQVn4Yz-F8RaJkTOYa7jEM"], name: "成巽閣 (Seisonkaku Villa)", aliases: ["成巽閣", "Seisonkaku", "Seisonkaku Villa"], cityName: "金澤", isPopular: true,
      description: "兼六園旁，前田家的奧方御殿。",
      officialWebsite: "https://www.seisonkaku.com/", location: { lat: 36.5611, lng: 136.6632 },
      ticketOptions: [{ id: "tkt_KNZ_SEISONKAKU", name: "入館 (大人)", price: 700, priceByDate: [{ from: "2027-02-04", to: "2027-12-31", price: 1000, note: "2027-02-04 起調價" }], provenance: off("VISIT KANAZAWA（金澤市觀光協會）", "https://visitkanazawa.jp/tw/attractions/detail_10160.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_009", googlePlaceIds: ["ChIJF_AqPH4z-F8Rmtm1IKiShVQ"], name: "武家屋敷跡 野村家 (Nomura-ke Samurai Residence)", aliases: ["武家屋敷跡 野村家", "武家屋敷跡　野村家", "野村家", "長町武家屋敷 野村家", "Nomura Samurai House"], cityName: "金澤", isPopular: true,
      description: "長町武家屋敷區。",
      officialWebsite: "https://visitkanazawa.jp/tw/attractions/detail_50073.html", location: { lat: 36.5642, lng: 136.6500 },
      ticketOptions: [{ id: "tkt_KNZ_NOMURA", name: "入場 (大人)", price: 550, priceByDate: [{ from: "2027-04-01", to: "2027-12-31", price: 750, note: "2027-04-01 起調價" }], provenance: off("VISIT KANAZAWA（金澤市觀光協會）", "https://visitkanazawa.jp/tw/attractions/detail_50073.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_010", googlePlaceIds: ["ChIJBb7-vHQz-F8RaVWZhAPyZl0"], name: "懷華樓 (Kaikaro)", aliases: ["懐華樓（ひがし茶屋街）", "懐華樓", "懐華楼", "懷華樓", "Kaikaro"], cityName: "金澤", isPopular: true,
      description: "東茶屋街最大的茶屋建築。",
      officialWebsite: "https://visitkanazawa.jp/tw/restaurants/detail_10039.html", location: { lat: 36.5724, lng: 136.6671 },
      ticketOptions: [{ id: "tkt_KNZ_KAIKARO", name: "入館 (大人)", price: 750, provenance: off("VISIT KANAZAWA（金澤市觀光協會）", "https://visitkanazawa.jp/tw/restaurants/detail_10039.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_011", googlePlaceIds: ["ChIJw51tpHQz-F8R5n-nNQg9TPs"], name: "志摩 (Ochaya Shima)", aliases: ["志摩", "お茶屋 志摩", "国指定重要文化財 志摩", "Ochaya Shima"], cityName: "金澤",
      description: "東茶屋街的茶屋，國家重要文化財。",
      officialWebsite: "https://visitkanazawa.jp/tw/attractions/detail_10094.html", location: { lat: 36.5726, lng: 136.6669 },
      ticketOptions: [{ id: "tkt_KNZ_SHIMA", name: "入館 (大人)", price: 500, provenance: off("VISIT KANAZAWA（金澤市觀光協會）", "https://visitkanazawa.jp/tw/attractions/detail_10094.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_012", googlePlaceIds: ["ChIJuYLrXHs0-F8RGY1Ld3voBB4"], name: "妙立寺（忍者寺） (Myoryuji)", aliases: ["妙立寺", "忍者寺", "Myoryuji", "Ninja Temple"], cityName: "金澤", isPopular: true,
      description: "要先打電話預約。2026-12-01 起調價。",
      officialWebsite: "https://visitkanazawa.jp/tw/attractions/detail_50022.html", location: { lat: 36.5554, lng: 136.6490 },
      ticketOptions: [{ id: "tkt_KNZ_MYORYUJI", name: "拜觀 (大人)", price: 1300, provenance: off("VISIT KANAZAWA（金澤市觀光協會）", "https://visitkanazawa.jp/tw/attractions/detail_50022.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_013", googlePlaceIds: ["ChIJnayWbIMz-F8RSr66tQF4_08"], name: "加賀友禪會館 (Kaga Yuzen Kimono Center)", aliases: ["加賀友禅会館", "加賀友禪會館"], cityName: "金澤",
      officialWebsite: "https://visitkanazawa.jp/tw/attractions/detail_50034.html", location: { lat: 36.5639, lng: 136.6644 },
      ticketOptions: [{ id: "tkt_KNZ_KAGA_YUZEN", name: "入館 (大人)", price: 500, provenance: off("VISIT KANAZAWA（金澤市觀光協會）", "https://visitkanazawa.jp/tw/attractions/detail_50034.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_014", googlePlaceIds: ["ChIJ-bY993Mz-F8RWWux_tPRk7E"], name: "泉鏡花記念館 (Izumi Kyoka Museum)", aliases: ["泉鏡花記念館", "Izumi Kyoka Kinenkan Museum"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5733, lng: 136.6632 },
      ticketOptions: [{ id: "tkt_KNZ_KYOKA", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_015", googlePlaceIds: ["ChIJBRk3CXg0-F8RYaKpk9GoiiE"], name: "鈴木大拙館 (D.T. Suzuki Museum)", aliases: ["鈴木大拙館", "D.T. Suzuki Museum"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5578, lng: 136.6612 },
      ticketOptions: [{ id: "tkt_KNZ_SUZUKI_DAISETZ", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_016", googlePlaceIds: ["ChIJm2u_NXMz-F8RJaruTAOl7jA"], name: "安江金箔工藝館 (Yasue Gold Leaf Museum)", aliases: ["安江金箔工芸館", "金沢市立安江金箔工芸館", "Kanazawa Yasue Gold Leaf Museum"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5737, lng: 136.6658 },
      ticketOptions: [{ id: "tkt_KNZ_KINPAKU", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_017", googlePlaceIds: ["ChIJhWA_VXQz-F8RVNJAZBBsGAU"], name: "德田秋聲記念館 (Tokuda Shusei Museum)", aliases: ["徳田秋聲記念館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5707, lng: 136.6662 },
      ticketOptions: [{ id: "tkt_KNZ_SHUSEI", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_018", googlePlaceIds: ["ChIJ9Y4V-XMz-F8R56RKhcUjh3A"], name: "金澤蓄音器館 (Kanazawa Phonograph Museum)", aliases: ["金沢蓄音器館", "Kanazawa Phonograph Museum"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5712, lng: 136.6628 },
      ticketOptions: [{ id: "tkt_KNZ_CHIKUONKI", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_019", googlePlaceIds: ["ChIJX3tQ9XYz-F8R0KKlqEJ7HfE"], name: "寺島藏人邸 (Terashima Kurando Residence)", aliases: ["寺島蔵人邸"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5693, lng: 136.6636 },
      ticketOptions: [{ id: "tkt_KNZ_TERASHIMA", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_020", googlePlaceIds: ["ChIJI7N8IoA0-F8RBZRII0VJQMY"], name: "前田土佐守家資料館 (Maeda Tosanokami-ke Shiryokan)", aliases: ["前田土佐守家資料館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5624, lng: 136.6509 },
      ticketOptions: [{ id: "tkt_KNZ_MAEDA_TOSA", name: "入館 (大人)", price: 310, priceByDate: [{ from: "2026-12-21", to: "2027-04-30", closed: true, note: "整修休館到 2027 年 4 月底" }], provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_021", googlePlaceIds: ["ChIJBRJi5n00-F8Rn0AYmapnI4g"], name: "室生犀星記念館 (Muro Saisei Museum)", aliases: ["室生犀星記念館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5584, lng: 136.6466 },
      ticketOptions: [{ id: "tkt_KNZ_SAISEI", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_022", googlePlaceIds: ["ChIJa-gE_UU1-F8RgkHg_Egb3DE"], name: "谷口吉郎・吉生記念 金澤建築館 (Museum of Architecture, Kanazawa)", aliases: ["谷口吉郎・吉生記念 金沢建築館", "金沢建築館", "金澤建築館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5558, lng: 136.6507 },
      ticketOptions: [{ id: "tkt_KNZ_KENCHIKU", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_023", googlePlaceIds: ["ChIJa_Syp3g0-F8RjDkdtAuci50"], name: "金澤生活博物館 (Kanazawa Folklore Museum)", aliases: ["金沢くらしの博物館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5553, lng: 136.6638 },
      ticketOptions: [{ id: "tkt_KNZ_KURASHI", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_024", googlePlaceIds: ["ChIJN9T7nYcz-F8RkJvbzkEjB64"], name: "中村記念美術館 (Nakamura Memorial Museum)", aliases: ["中村記念美術館", "金沢市立中村記念美術館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5589, lng: 136.6606 },
      ticketOptions: [{ id: "tkt_KNZ_NAKAMURA", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_025", googlePlaceIds: ["ChIJDSWAn8I5-F8RFBV8OB9CVl8"], name: "金澤湯涌江戶村 (Kanazawa Yuwaku Edomura)", aliases: ["金沢湯涌江戸村"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.4868, lng: 136.7573 },
      ticketOptions: [{ id: "tkt_KNZ_EDOMURA", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_026", googlePlaceIds: ["ChIJG-ebewA5-F8RFWgnbO4Dv90"], name: "金澤湯涌夢二館 (Yumeji-kan)", aliases: ["金沢湯涌夢二館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.4869, lng: 136.7554 },
      ticketOptions: [{ id: "tkt_KNZ_YUMEJI", name: "入館 (大人)", price: 310, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_027", googlePlaceIds: ["ChIJLRH8GnQz-F8RfoAQsJL99ZM"], name: "金澤文藝館 (Kanazawa Literature Hall)", aliases: ["金沢文芸館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5718, lng: 136.6638 },
      ticketOptions: [{ id: "tkt_KNZ_BUNGEI", name: "入館 (大人)", price: 100, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_028", googlePlaceIds: ["ChIJ6aV3JYA0-F8ROobUspQansw"], name: "金澤市老鋪記念館 (Shinise Memorial Hall)", aliases: ["金沢市老舗記念館", "老舗記念館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5627, lng: 136.6503 },
      ticketOptions: [{ id: "tkt_KNZ_SHINISE", name: "入館 (大人)", price: 100, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_029", googlePlaceIds: ["ChIJVdxVpng0-F8Ru5WTsrJmUfA"], name: "金澤故鄉偉人館 (Kanazawa Furusato Ijinkan)", aliases: ["金沢ふるさと偉人館"], cityName: "金澤",
      officialWebsite: "https://www.kanazawa-museum.jp/", location: { lat: 36.5592, lng: 136.6578 },
      ticketOptions: [{ id: "tkt_KNZ_IJINKAN", name: "入館 (免費)", price: 0, provenance: off("金澤文化振興財團", "https://www.kanazawa-museum.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_100", googlePlaceIds: ["ChIJgS4NHYEz-F8RPmCial-GITs"], name: "金澤能樂美術館 (Kanazawa Noh Museum)", aliases: ["金沢能楽美術館","Kanazawa Noh Museum"], cityName: "金澤",
      officialWebsite: "https://visitkanazawa.jp/tw/attractions/detail_10067.html", location: { lat: 36.5616, lng: 136.6581 },
      ticketOptions: [{ id: "tkt_KNZ_NOH", name: "入館 (大人)", price: 310, provenance: off("VISIT KANAZAWA（金澤市觀光協會）", "https://visitkanazawa.jp/tw/attractions/detail_10067.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_030", googlePlaceIds: ["ChIJX8jv_8FZ-F8R5Gdo8WtNda4"], name: "那谷寺 (Natadera)", aliases: ["那谷寺", "Natadera"], cityName: "加賀", isPopular: true,
      description: "奇岩與紅葉有名的古寺。",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3132, lng: 136.4206 },
      ticketOptions: [{ id: "tkt_KNZ_NATADERA", name: "入場 (大人)", price: 1000, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_031", googlePlaceIds: ["ChIJidTTiVlY-F8RkPi_UIUwSZk"], name: "湯之國之森 (Yunokuni no Mori)", aliases: ["加賀 伝統工芸村 ゆのくにの森", "ゆのくにの森", "Yunokuni no Mori"], cityName: "加賀", isPopular: true,
      description: "傳統工藝體驗村，體驗另外收費。",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3236, lng: 136.4375 },
      ticketOptions: [{ id: "tkt_KNZ_YUNOKUNI", name: "入場 (大人)", price: 550, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_032", googlePlaceIds: ["ChIJk72-GUpY-F8ROtqe8XtqSHw"], name: "日本汽車博物館 (Motorcar Museum of Japan)", aliases: ["日本自動車博物館", "日本汽車博物館"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3343, lng: 136.4305 },
      ticketOptions: [{ id: "tkt_KNZ_MOTORCAR", name: "入場 (大人)", price: 1200, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_033", googlePlaceIds: ["ChIJf7hu5xz3-F8RO-YeahYuKhI"], name: "山代溫泉 古總湯 (Yamashiro Kosoyu)", aliases: ["古総湯", "山代温泉 古総湯"], cityName: "加賀", isPopular: true,
      description: "復原明治時代的公共浴場。",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.2890, lng: 136.3615 },
      ticketOptions: [{ id: "tkt_KNZ_KOSOYU", name: "入場 (大人)", price: 700, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_034", googlePlaceIds: ["ChIJzQfiXgD3-F8RB2o3cxctzPs"], name: "山代溫泉 總湯 (Yamashiro Soyu)", aliases: ["山代温泉 総湯"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.2886, lng: 136.3614 },
      ticketOptions: [{ id: "tkt_KNZ_YAMASHIRO_SOYU", name: "入場 (大人)", price: 500, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_035", googlePlaceIds: ["ChIJa5CWrfrz-F8RB2OyzHzKk4o"], name: "山中溫泉 菊之湯 (Kikunoyu)", aliases: ["山中温泉 菊の湯", "山中温泉 総湯 菊の湯"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.2469, lng: 136.3733 },
      ticketOptions: [{ id: "tkt_KNZ_KIKUNOYU", name: "入場 (大人)", price: 500, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_036", name: "片山津溫泉 總湯 (Katayamazu Soyu)", aliases: ["片山津温泉総湯", "片山津温泉 総湯"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3453, lng: 136.3679 },
      ticketOptions: [{ id: "tkt_KNZ_KATAYAMAZU_SOYU", name: "入場 (大人)", price: 500, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_037", googlePlaceIds: ["ChIJedvlqx33-F8R0B_RLL2m-VQ"], name: "魯山人寓居跡 伊呂波草庵 (Iroha Soan)", aliases: ["魯山人寓居跡いろは草庵", "いろは草庵"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.2892, lng: 136.3610 },
      ticketOptions: [{ id: "tkt_KNZ_IROHA", name: "入場 (大人)", price: 560, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_038", googlePlaceIds: ["ChIJtUWqNuH5-F8ROI9TCmuHhl8"], name: "石川縣九谷燒美術館 (Kutaniyaki Art Museum)", aliases: ["石川県九谷焼美術館"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3042, lng: 136.315 },
      ticketOptions: [{ id: "tkt_KNZ_KUTANI_ART", name: "入場 (大人)", price: 560, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_039", googlePlaceIds: ["ChIJVwZB4Qb3-F8R35Tgbl6Io2I"], name: "九谷燒窯跡展示館 (Kutani Kiln Museum)", aliases: ["九谷焼窯跡展示館"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.2940, lng: 136.3662 },
      ticketOptions: [{ id: "tkt_KNZ_KUTANI_KILN", name: "入場 (大人)", price: 350, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_040", googlePlaceIds: ["ChIJfxSh6eP5-F8RE7IBNfYKzrc"], name: "全昌寺 (Zenshoji)", aliases: ["全昌寺"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3015, lng: 136.3086 },
      ticketOptions: [{ id: "tkt_KNZ_ZENSHOJI", name: "入場 (大人)", price: 500, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_041", googlePlaceIds: ["ChIJF_0Co5f4-F8RouYziZZ1vBU"], name: "北前船之里資料館 (Kitamaebune Museum)", aliases: ["北前船の里資料館"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3508, lng: 136.3106 },
      ticketOptions: [{ id: "tkt_KNZ_KITAMAE", name: "入場 (大人)", price: 350, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_042", googlePlaceIds: ["ChIJ1wY3lZb4-F8RZhq1euyVDkQ"], name: "藏六園 (Zorokuen)", aliases: ["蔵六園", "北前船主屋敷蔵六園"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3489, lng: 136.3099 },
      ticketOptions: [{ id: "tkt_KNZ_ZOROKUEN", name: "入場 (大人)", price: 400, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_043", googlePlaceIds: ["ChIJG6P_xqX5-F8R8kDPEkEs4JQ"], name: "加賀市鴨池觀察館 (Kamoike Observation Center)", aliases: ["加賀市鴨池観察館", "鴨池観察館"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3217, lng: 136.2941 },
      ticketOptions: [{ id: "tkt_KNZ_KAMOIKE", name: "入場 (大人)", price: 350, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_044", googlePlaceIds: ["ChIJI0hKccP5-F8R0lYPgLRRGTA"], name: "深田久彌山之文化館", aliases: ["深田久弥山の文化館"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.303, lng: 136.312 },
      ticketOptions: [{ id: "tkt_KNZ_FUKADA", name: "入場 (大人)", price: 350, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_045", googlePlaceIds: ["ChIJ_14TnBD6-F8RGmFq3nl0R5o"], name: "月兔之里 (Tsukiusagi no Sato)", aliases: ["月うさぎの里"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.2949, lng: 136.2757 },
      ticketOptions: [{ id: "tkt_KNZ_TSUKIUSAGI", name: "入場 (大人)", price: 300, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_046", googlePlaceIds: ["ChIJ53HHjWxY-F8ReHRN_G94CNE"], name: "加賀夢之湯", aliases: ["加賀ゆめのゆ"], cityName: "加賀",
      officialWebsite: "https://www.kaga-canbus.jp/index.php", location: { lat: 36.3243, lng: 136.4104 },
      ticketOptions: [{ id: "tkt_KNZ_YUMENOYU", name: "入場 (大人)", price: 700, provenance: off("加賀周遊巴士 CAN BUS 官網（加賀市觀光設施一覽）", "https://www.kaga-canbus.jp/index.php"), flags: [] }],
    },
    {
      id: "attr_KNZ_047", googlePlaceIds: ["ChIJVVXFAqA9918RIUyrF3Kubfg"], name: "花嫁暖簾館 (Hanayome Noren Museum)", aliases: ["花嫁のれん館"], cityName: "能登",
      officialWebsite: "https://www.city.nanao.lg.jp/koryu-s/shisetsu/kankokoryucenter.html", location: { lat: 37.0468, lng: 136.9619 },
      ticketOptions: [{ id: "tkt_KNZ_HANAYOME", name: "入館 (大人)", price: 550, provenance: off("七尾市官網", "https://www.city.nanao.lg.jp/koryu-s/shisetsu/kankokoryucenter.html"), flags: [] }],
    },
    {
      id: "attr_KNZ_048", googlePlaceIds: ["ChIJpxfwXso7918RBR_lWJhzY-E"], name: "和倉溫泉祭典會館 (Wakura Onsen Omatsuri Kaikan)", aliases: ["和倉温泉お祭り会館"], cityName: "能登",
      officialWebsite: "https://www.wakura.or.jp/brochure/brochure-362-2/", location: { lat: 37.0866, lng: 136.9186 },
      ticketOptions: [{ id: "tkt_KNZ_OMATSURI", name: "入館 (大人)", price: 800, provenance: off("和倉溫泉觀光協會", "https://www.wakura.or.jp/brochure/brochure-362-2/"), flags: [] }],
    },
    {
      id: "attr_KNZ_049", googlePlaceIds: ["ChIJud5H4tQl918RkYfWBvfbsac"], name: "能登島水族館 (Notojima Aquarium)", aliases: ["のとじま水族館", "能登島水族館", "Notojima Aquarium"], cityName: "能登", isPopular: true,
      officialWebsite: "https://www.notoaqua.jp/guide", location: { lat: 37.1487, lng: 136.9822 },
      ticketOptions: [{ id: "tkt_KNZ_NOTOJIMA", name: "入館 (大人)", price: 1890, provenance: off("能登島水族館", "https://www.notoaqua.jp/guide"), flags: [] }],
    },
    {
      id: "attr_KNZ_050", googlePlaceIds: ["ChIJJ5Pek-mC918Rtp9Gnp1DLw8"], name: "瑞龍寺 (Zuiryuji)", aliases: ["瑞龍寺", "高岡山瑞龍寺", "Zuiryuji"], cityName: "高岡", isPopular: true,
      description: "富山縣唯一的國寶建築。",
      officialWebsite: "https://www.zuiryuji.jp/", location: { lat: 36.7355, lng: 137.0105 },
      ticketOptions: [{ id: "tkt_KNZ_ZUIRYUJI", name: "拜觀 (大人)", price: 500, provenance: off("瑞龍寺", "https://www.zuiryuji.jp/"), flags: [] }],
    },
    {
      id: "attr_KNZ_051", googlePlaceIds: ["ChIJSU90xaaC918RX-cV13mPXwc"], name: "富山市玻璃美術館 (Toyama Glass Art Museum)", aliases: ["富山市ガラス美術館", "富山玻璃美術館", "富山市玻璃美術館", "Toyama Glass Art Museum"], cityName: "富山", isPopular: true,
      description: "隈研吾設計的 TOYAMA KIRARI 大樓內。",
      officialWebsite: "https://toyama-glass-art-museum.jp/visitor/", location: { lat: 36.6884, lng: 137.2151 },
      ticketOptions: [{ id: "tkt_KNZ_TOYAMA_GLASS", name: "常設展 (一般)", price: 200, provenance: off("富山市玻璃美術館", "https://toyama-glass-art-museum.jp/visitor/"), flags: [] }],
    },
    {
      id: "attr_KNZ_052", googlePlaceIds: ["ChIJvbG208QV-F8RoqDQqIMEjH4"], name: "村上家 (Murakami House)", aliases: ["村上家", "五箇山 村上家"], cityName: "五箇山・白川鄉",
      description: "五箇山上梨的合掌造，國家重要文化財。",
      officialWebsite: "https://gokayama-info.jp/archives/598", location: { lat: 36.4106, lng: 136.9310 },
      ticketOptions: [{ id: "tkt_KNZ_MURAKAMI", name: "入館 (大人)", price: 400, provenance: off("五箇山觀光資訊網", "https://gokayama-info.jp/archives/598"), flags: [] }],
    },
    {
      id: "attr_KNZ_053", googlePlaceIds: ["ChIJZS8K5LBx-F8R3iMSHZ_7Tis"], name: "白川鄉 合掌造民家園 (Gassho-zukuri Minkaen)", aliases: ["合掌造り民家園", "野外博物館 合掌造り民家園", "合掌造民家園", "Gassho-zukuri Minkaen"], cityName: "五箇山・白川鄉", isPopular: true,
      officialWebsite: "https://www.shirakawago-minkaen.jp/guideline", location: { lat: 36.2567, lng: 136.9035 },
      ticketOptions: [{ id: "tkt_KNZ_MINKAEN", name: "入園 (大人)", price: 800, provenance: off("合掌造民家園", "https://www.shirakawago-minkaen.jp/guideline"), flags: [] }],
    },
    {
      id: "attr_KNZ_054", googlePlaceIds: ["ChIJdRv_s75x-F8R94Uw560g-iM"], name: "白川鄉 和田家 (Wada House)", aliases: ["和田家", "白川郷 和田家", "Wada House"], cityName: "五箇山・白川鄉", isPopular: true,
      description: "荻町最大的合掌造。",
      officialWebsite: "https://www.kankou-gifu.jp/spot/detail_3068.html", location: { lat: 36.2599, lng: 136.9076 },
      ticketOptions: [{ id: "tkt_KNZ_WADA", name: "入館 (大人)", price: 400, provenance: off("岐阜縣觀光官網", "https://www.kankou-gifu.jp/spot/detail_3068.html"), flags: [] }],
    },
  ],
  passes: [
    KANAZAWA_CITY_1DAY, KANAZAWA_TABIWA, KANAZAWA_BUNKA_NO_MORI, KANAZAWA_MUSEUM_1DAY, KANAZAWA_MUSEUM_3DAY, KENROKUEN_PLUS1, GOKAYAMA_SHIRAKAWAGO, GOKAYAMA_FREE, NANTO_KANAZAWA_WORLD_HERITAGE, NANTO_KANAZAWA, IR_ISHIKAWA_KURIKARA_1DAY, IR_ISHIKAWA_DAISHOJI_1DAY, IR_ISHIKAWA_ALL_1DAY, AINOKAZE_IR_1DAY, HOKURIKU_3KEN_2DAY, HOKURIKU_ODEKAKE, KANAZAWA_NOTO_TABIWA, TOYAMA_2DAY, HOKURIKU_AREA_PASS_4, KAGA_CANBUS_1DAY, KAGA_ONSEN_PASSPORT_BUS, TAKAOKA_WIDE, TOYAMA_TRAM_BUS_1DAY,
    ...KANAZAWA_HANDWRITTEN,
    JRW_HOKURIKU_ARCH, JRW_KANSAI_HOKURIKU, JRW_ALL_AREA, TAKAYAMA_HOKURIKU, JAPAN_RAIL_PASS_7,
  ],
};
