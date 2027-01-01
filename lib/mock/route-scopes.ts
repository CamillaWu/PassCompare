import type { Pass, TransportRule } from "../types/schema";
import { ROUTE_STATIONS as RAIL_STATIONS } from "./route-stations";
import { BUS_STATIONS } from "./bus-stations";
import { EUROPE_STATIONS } from "./europe-stations";
import { BUS_STATIONS as KANAZAWA_BUS_STATIONS } from "./kanazawa-bus";

/** 火車（N02）與巴士的區間放在一起查，寫對照表時不用管來自哪份資料。巴士：鎌倉是程式從 P11 產生的，金澤在自己的檔案 */
export const ROUTE_STATIONS: Record<string, { note: string; stations: { nameInTerms: string; aliases?: string[]; lat: number; lng: number; radiusM: number }[] }> = { ...RAIL_STATIONS, ...BUS_STATIONS, ...KANAZAWA_BUS_STATIONS, ...EUROPE_STATIONS };

/**
 * 路線圖讀出來的範圍，套回通票規則（PRD 決定 70；2026-12-16 路線圖讀兩次一致的那幾張）。
 *
 * 為什麼另開一張對照表、不改讀條款產生的檔：理由同 geo-scopes.ts（重讀會蓋掉；讀條款的 AI 不判斷地理，規則 4）。
 * 讀條款時只記得到圖上的主要站、標「不完整」，引擎只能當不確定；這裡換成兩端之間每一站都有座標的清單，
 * 或（Greater Tokyo）換成「這幾家全線」，引擎就能確定判斷。
 *
 * was：原本的寫法，防呆用。票重讀後規則順序或寫法變了，整張票不套、記進 problems（驗收題會擋）。
 */
interface RouteScopeFix {
  rule: number;
  was: TransportRule["scope"]["kind"];
  /**
   * 換成 route-stations.ts 的哪一段站清單；不給就是換成全線（all_lines）。
   * 給好幾段（陣列）＝一整片範圍（JR 北海道 Area Pass）：幾段的站合成一份清單、label 寫 area，範圍內任兩站之間都算涵蓋
   */
  stations?: keyof typeof ROUTE_STATIONS | (keyof typeof ROUTE_STATIONS)[];
  /** 交通方式讀漏時補上（2026-12-31）：路線資料把地鐵標 subway、登山纜車標 ropeway，條款讀成 rail 就永遠對不上 */
  modes?: TransportRule["modes"];
  /** 條款的業者寫法對不到公司名時換掉（2026-12-31）：富士山靜岡 Mini 寫「JR Lines」，那幾段都是 JR 東海 */
  operators?: TransportRule["operators"];
  /**
   * 原本那條留著，照它的出處另外加一條（2026-12-31 大阪周遊卡）：條款只寫「大阪市區的電車與巴士」一條，
   * 範圍圖上卻是六家公司、每家的終點站不同，要拆成一家一條，否則分不出同一帶不能搭的 JR
   */
  add?: true;
  /** 範圍不動，只把這條縮到這幾種交通方式：剩下的部分照舊不確定（大阪周遊卡的巴士） */
  keepScope?: true;
  /** 為什麼可以確定：寫給收據與審查看 */
  why: string;
}

/** 箱根登山纜車：讀成 rail，路線資料的「ケーブル」會標成 ropeway */
const hakoneCable = (rule: number): RouteScopeFix => ({ rule, was: "all_lines", modes: ["rail", "ropeway"], why: "條款：箱根登山纜車全線；纜車在路線資料裡是 ropeway" });
const odakyuOdawara: RouteScopeFix = { rule: 0, was: "listed_stations", stations: "odakyu_shinjuku_odawara", why: "條款：新宿～小田原來回；沒說中途能不能上下車，只算兩端" };

type Seg = keyof typeof ROUTE_STATIONS;
/** 大阪周遊卡：官方範圍圖的圖例列出六家電車公司，寫明「沒列的線不能搭」（所以 JR 自付）；私鐵只到圖上的終點站 */
const osakaAmazing = (rule: number): RouteScopeFix[] => {
  const line = (operator: string, modes: TransportRule["modes"], stations?: Seg[]): RouteScopeFix =>
    ({ rule, was: "listed_stations", add: true, operators: [{ nameInTerms: operator }], modes, ...(stations ? { stations } : {}), why: "官方範圍圖（service_about_train）" });
  return [
    line("Osaka Metro", ["subway"]),
    line("Hankyu Railway", ["rail"], ["osk_hankyu_kanzakigawa", "osk_hankyu_mikuni", "osk_hankyu_aikawa", "osk_hankyu_senri"]),
    line("Hanshin Electric Railway", ["rail"], ["osk_hanshin_main", "osk_hanshin_namba"]),
    line("Keihan Electric Railway", ["rail"], ["osk_keihan_main", "keihan_nakanoshima"]),
    line("Kintetsu Railway", ["rail"], ["osk_kintetsu_imazato", "osk_kintetsu_yata"]),
    line("Nankai Electric Railway", ["rail"], ["osk_nankai_sakai", "osk_nankai_nakamozu"]),
    { rule, was: "listed_stations", keepScope: true, modes: ["bus"], why: "電車已經逐家列出，這條只剩巴士；巴士範圍是圖上的灰色區塊，沒有站牌清單，照舊不確定" },
  ];
};
const KEIHAN_KYOTO: Seg[] = ["keihan_kyoto_main", "keihan_uji"];
const KEIHAN_ALL: Seg[] = ["keihan_main", "keihan_uji", "keihan_katano"];
const keihanCable = (rule: number): RouteScopeFix => ({ rule, was: "listed_lines", stations: "keihan_cable", why: "條款：石清水八幡宮參道纜車" });
/** 富士山靜岡 Mini：東海道、御殿場、身延三條線在沼津、富士相連，特急ふじかわ會跨兩條線，合成一片 */
const MINI_JR: Seg[] = ["jrc_atami_toyohashi", "jrc_numazu_matsuda", "jrc_fuji_shimobe"];

/** 神戶街道漫遊：神戶高速線沒有自己的車，路線資料寫的是開車的阪急、阪神，條款的「神戸高速線」對不到，另外各加一條 */
const kobeKosoku = (operator: string, stations: Seg): RouteScopeFix => ({ rule: 2, was: "all_lines", add: true, operators: [{ nameInTerms: operator }], stations: [stations], why: "條款：神戶高速線全線（含阪急、阪神神戶三宮）" });
const KOBE_CITY: RouteScopeFix[] = [
  { rule: 0, was: "listed_stations", stations: "kobe_yamate", why: "條款：市營地鐵 新神戶～三宮～新長田" },
  { rule: 1, was: "listed_lines", stations: "kobe_kaigan", why: "條款：海岸線全線；條款寫線名，路線資料的線名前面會多業者名，改看車站" },
  // 寫全線會把同一家公司的六甲 Liner 也算成免費
  { rule: 3, was: "all_lines", stations: ["kobe_portliner", "kobe_portliner_loop"], why: "條款：Port Liner 全線" },
];
/** 下今市以後普通車每一站都能搭；栗橋～下今市只能搭跟 JR 直通的特急，只列兩端，普通車擋在 exclusion-terms.ts */
const TOBU_THROUGH: Seg[] = ["tobu_through", "tobu_nikko", "tobu_kinugawa"];
const tobuThrough = (rule: number): RouteScopeFix => ({ rule, was: "listed_stations", stations: TOBU_THROUGH, why: "條款：下今市～東武日光、鬼怒川溫泉；栗橋～下今市只限直通特急" });

/** 伊勢熊野、高山北陸兩張官方路線圖的大阪市內放大圖都有的 JR 線：環狀線、櫻島線、東西線到加島、塚本～東淀川 */
const OSAKA_CITY: Seg[] = ["osk_loop_east", "osk_loop_west", "osk_sakurajima", "osk_tozai", "osk_tokaido"];
/** 函館線七飯～大沼、大沼～森各有兩條路，都要列 */
const HAKODATE_MORI: Seg[] = ["jrh_hakodate_mori", "jrh_nanae_hokuto", "jrh_nanae_niyama", "jrh_onuma_sawara_mori"];
/** 南北海道兩張：條款只寫「Hakodate, Sapporo, Otaru area」，官方範圍圖畫出每條線 */
const SOUTH_HOKKAIDO: RouteScopeFix = { rule: 1, was: "listed_stations", stations: [...HAKODATE_MORI, "jrh_mori_sapporo", "jrh_oshamambe_numanohata", "jrh_higashimuroran_muroran", "jrh_sapporo_airport", "jrh_hokkaido_shinkansen"],
  why: "官方範圍圖：函館～小樽～札幌、長萬部～室蘭～札幌、新千歲機場、北海道新幹線；圖上寫明旭川、富良野、美瑛不含" };
/** 少女峰通票：條款逐段列出路線，路線資料給的是德文業者名，要補別名 */
const JUNGFRAU: RouteScopeFix[] = [
  { rule: 0, was: "listed_lines", stations: "jungfrau_bob", operators: [{ nameInTerms: "Bernese Oberland Railway (BOB)", aliases: ["Berner Oberland-Bahn", "Berner Oberland Bahn"] }], why: "條款：BOB 因特拉肯東～勞特布魯嫩／格林德瓦" },
  { rule: 1, was: "listed_lines", stations: "jungfrau_wab", operators: [{ nameInTerms: "Wengernalp Railway (WAB)", aliases: ["Wengernalpbahn"] }], why: "條款：WAB 勞特布魯嫩～小夏戴克～格林德瓦" },
  { rule: 2, was: "listed_lines", stations: "jungfrau_blm", operators: [{ nameInTerms: "The Lauterbrunnen-Mürren Rail & Cableway (BLM)", aliases: ["Bergbahn Lauterbrunnen-Mürren", "Lauterbrunnen-Mürren"] }], why: "條款：BLM 勞特布魯嫩～格呂特許阿爾卑～米倫" },
];
/** 巴塞隆納：路線資料把纜索鐵路標成 ropeway，條款讀成 rail */
const bcnFunicular = (rule: number): RouteScopeFix => ({ rule, was: "listed_stations", stations: "bcn_montjuic_funicular", modes: ["rail", "ropeway"], why: "條款：含 Montjuïc Funicular；這條線只有兩站" });

const FIXES: Record<string, RouteScopeFix[]> = {
  // 條款只寫「Schiphol 與 Amsterdam 之間的 NS 火車」，讀成英文站名；Google 的中央車站給中文名，對不到就算自付（2027-01-01）
  ...Object.fromEntries([1, 2, 3].map(n => [`pass_TRN_AMS_ATT${n}`, [{ rule: 1, was: "listed_stations" as const, stations: "ns_schiphol_amsterdam" as Seg, why: "條款：Schiphol 與 Amsterdam 之間的 NS 火車" }]])),
  // 同一家的幾段合成一片：桂往嵐山、西大寺往奈良這種跨兩段的車才對得到
  pass_TRN_KSI_ONEKYOTO: [
    { rule: 0, was: "listed_stations", operators: [{ nameInTerms: "阪急電鉄" }], stations: ["ok3_hankyu_kyoto", "ok3_hankyu_arashiyama", "ok3_hankyu_senri"], why: "條款：阪急京都線、嵐山線、千里線" },
    { rule: 1, was: "listed_stations", stations: ["keihan_main", "keihan_uji"], why: "條款：京阪淀屋橋～出町柳、中書島～宇治" },
    { rule: 2, was: "listed_stations", stations: ["ok3_jr_osaka_kyoto", "ok3_jr_kyoto_uji", "ok3_jr_kyoto_saga", "ok3_jr_osaka_kyobashi", "ok3_jr_shinosaka_noe"], why: "條款：JR 五段，線名照京阪官網（大阪～京橋是環狀線）" },
  ],
  pass_TRN_KSI_KRP1: [{ rule: 0, was: "listed_stations", modes: ["rail", "ropeway"], stations: ["krp1_namba_nara", "krp1_kyoto_tsutsui", "krp1_nagata_ikoma", "krp1_ikoma_cable"], why: "條款：近鐵四段；鳥居前～生駒山上是纜車" }],
  pass_TRN_KOB_MACHI: [...KOBE_CITY, kobeKosoku("阪急電鉄", "kobe_kosoku_hankyu"), kobeKosoku("阪神電気鉄道", "kobe_kosoku_hanshin")],
  pass_TRN_KOB_MACHIHK: [...KOBE_CITY, kobeKosoku("阪神電気鉄道", "kobe_kosoku_hanshin")],
  ...Object.fromEntries(["pass_RAIL_JRE_PASS5", "pass_RAIL_JRE_PASS10"].map(id => [id, [
    { rule: 7, was: "listed_stations" as const, stations: "etr_naoetsu_arai" as Seg, operators: [{ nameInTerms: "Echigo Tokimeki Railway", aliases: ["えちごトキめき鉄道"] }], why: "條款：越後心動鐵道 直江津～新井" },
    // 直通特急另有一條列車名的規則，這條只管下今市以後的普通車
    { rule: 8, was: "listed_stations" as const, stations: ["tobu_nikko", "tobu_kinugawa"] as Seg[], why: "條款：東武普通車（含快速）下今市～東武日光、鬼怒川溫泉" },
  ]])),
  pass_ATT_OSA_AMAZING1: osakaAmazing(0),
  pass_ATT_OSA_AMAZING2: osakaAmazing(0),
  pass_ATT_OSA_AMAZINGKIX: osakaAmazing(1), // 第 0 條是南海機場→難波單程
  // 名鐵全線一日券：中部機場離名古屋超過 30 公里，寫全線會被規則 4.20 擋掉，最常搭的機場線反而算自付
  pass_RAIL_NGO_MEITETSU1D: [{ rule: 0, was: "all_lines", stations: ["meitetsu_all"], why: "官網：名鉄電車全線が１日乗車フリー" }],
  // 京阪京都觀光一日券／24h：圖上只畫主要站，圖註寫「有效路線上每一站都能用」；兩次讀取都是本線 出町柳～石清水八幡宮
  ...Object.fromEntries(["pass_TRN_KYO_KHK1", "pass_TRN_KYO_KHK24"].map(id => [id, [
    // 本線和宇治線兩條規則都用同一片：條款寫線名（Uji Line），路線資料的線名帶車種、對不上，改看車站（2026-12-31）
    { rule: 0, was: "listed_stations" as const, stations: KEIHAN_KYOTO, why: "官方範圍圖：京阪本線出町柳～石清水八幡宮，圖註說有效路線上每一站都能用" },
    { rule: 1, was: "listed_lines" as const, stations: KEIHAN_KYOTO, why: "官方範圍圖：宇治線全線" },
    keihanCable(2),
  ]])),
  // 京阪京都大阪觀光一日券／24h：本線、宇治線、交野線已是第 0 條；第 2 條原本是圖上讀得到的零星站名，實際上多出來的是中之島線
  ...Object.fromEntries(["pass_TRN_KSI_KHKO1", "pass_TRN_KSI_KHKO24"].map(id => [id, [
    { rule: 0, was: "listed_lines" as const, stations: [...KEIHAN_ALL, "keihan_nakanoshima"] as Seg[], why: "官方範圍圖：本線、宇治線、交野線、中之島線全線（大津線不含）" },
    keihanCable(1),
    { rule: 2, was: "listed_stations" as const, stations: [...KEIHAN_ALL, "keihan_nakanoshima"] as Seg[], why: "官方範圍圖：中之島線全線（天滿橋～中之島）都是有效路線" },
  ]])),
  // Osaka Metro 版的條款文字只列本線、宇治線、交野線，沒寫中之島線，先不算
  pass_TRN_KSI_KHOM1: [{ rule: 0, was: "listed_lines", stations: KEIHAN_ALL, why: "條款：京阪本線（大津線不含）、宇治線、交野線" }, keihanCable(1)],
  // 江之島鎌倉 Freepass：條款只寫「江之島・鎌倉區的電車」，官方範圍圖小田急只畫藤澤～片瀨江之島
  pass_TRN_KMK_ENO_FJS: [{ rule: 0, was: "map_area", stations: "odakyu_fujisawa_enoshima", why: "官方範圍圖：小田急只有藤澤～片瀨江之島" }],
  pass_TRN_KMK_ENO_SJK: [{ rule: 0, was: "listed_stations", stations: "odakyu_shinjuku_enoshima", why: "條款：新宿出發來回；沒說中途能不能上下車，只算兩端" }, { rule: 1, was: "map_area", stations: "odakyu_fujisawa_enoshima", why: "官方範圍圖：小田急只有藤澤～片瀨江之島" }],
  // 鎌倉フリー環境手形（2026-12-30）：市府頁只寫起訖站，中間站用公開資料補齊；原本標「清單不完整」，中途上下車會變成不確定
  pass_TRN_KMK_TEGATA: ([
    "enoden_kamakura_hase", "bus_kamakura_kitakamakura", "bus_kamakura_jomyoji", "bus_kamakura_daitonomiya", "bus_kamakura_daibutsu", "bus_kamakura_nagoe",
  ] as const).map((stations, rule) => ({ rule, was: "listed_stations" as const, stations, why: "鎌倉市官網寫明起訖站，「区間内を何度でも乗降いただけます」，中間每一站都能上下車" })),
  // Greater Tokyo Pass：圖上這 12 家的路線（含沒標線名的支線）都畫成有效色，只有 JR 是灰色虛線；兩次讀取都這樣判讀。
  // 北總線圖上也畫成有效，但業者清單沒有北總鐵道，照業者清單不算（保守）
  pass_TRN_TYO_GREATER5D: [{ rule: 0, was: "listed_lines", why: "條款列的小田原線、多摩線、江之島線就是小田急全部三條線" }, { rule: 2, was: "map_area", modes: ["rail", "tram", "subway"], why: "官方適用路線圖：這幾家的路線全部畫成可搭，只有 JR 不能搭" }],
  // 箱根系列（2026-12-31）：條款站名是英文、沒有座標，路線資料給日文站名，對不上就整段自付
  pass_TRN_HKN_FREE_SJK2: [odakyuOdawara, hakoneCable(2)],
  pass_TRN_HKN_FREE_SJK3: [odakyuOdawara, hakoneCable(2)],
  pass_TRN_HKN_FREE_ODW2: [hakoneCable(1)],
  pass_TRN_HKN_FREE_ODW3: [hakoneCable(1)],
  pass_TRN_HKN_KAMAKURA3: [hakoneCable(3)],
  pass_TRN_KGC_FUJIHAKONE: [odakyuOdawara, hakoneCable(2), { rule: 6, was: "listed_stations", why: "條款：Entire Fujikyu Railway（大月～河口湖），就是全線" }],
  // 地方鐵道離東京、北海道的適用城市都超過 30 公里，寫「全線」會被規則 4.20 擋掉，所以換成逐站清單
  pass_RAIL_TYO_JRWIDE3: [
    // JR 東日本：條款只寫「JR EAST Lines」，範圍在官方圖上。寫全線又沒邊界，日光、輕井澤會被規則 4.20 當成自付，照圖列出每一站
    { rule: 0, was: "all_lines", stations: ["jre_tokyo_wide"], why: "官方路線圖（map_available-area）：越後湯澤、佐久平、那須塩原／黑磯、大津港、小淵澤、熱海、伊東以內" },
    { rule: 1, was: "all_lines", stations: "monorail_all", why: "條款：東京單軌電車" },
    { rule: 2, was: "all_lines", stations: "izukyu_all", why: "條款：Izu Kyuko Line" },
    { rule: 4, was: "all_lines", stations: "joshin_all", why: "條款：Joshin Dentetsu Line" },
    { rule: 5, was: "listed_stations", stations: "saitama_omiya_museum", why: "條款：埼玉新都市交通 大宮～鐵道博物館" },
    tobuThrough(8),
  ],
  // JR 東日本・南北海道、東北・南北海道：條款寫「某某鐵道 Line」就是那家全線（東北版寫 all … lines），路線資料給的線名不同
  pass_RAIL_JRE_SHKD: ([[2, "monorail_all"], [3, "aoimori_all"], [4, "igr_all"], [5, "sendai_airport"]] as const).map(([rule, stations]) => ({ rule, was: "listed_lines" as const, stations, why: "條款：這家鐵道全線，各家只有這一條線" } as RouteScopeFix)).concat(tobuThrough(6), SOUTH_HOKKAIDO),
  pass_RAIL_JRT_SHKD: ([[2, "aoimori_all"], [3, "igr_all"], [4, "sendai_airport"]] as const).map(([rule, stations]) => ({ rule, was: "listed_lines" as const, stations, why: "條款：all Aoimori Railway, IGR and Sendai Airport Transit lines" } as RouteScopeFix)).concat(SOUTH_HOKKAIDO),
  // ── JR 東海的三張周遊券（2026-12-31）：條款只寫線名與起訖站（英文）。新幹線不含，擋在 exclusion-terms.ts ──
  pass_RAIL_FUJI_SHIZUOKA: [
    ...[0, 1, 2].map(rule => ({ rule, was: "listed_stations" as const, stations: MINI_JR, operators: [{ nameInTerms: "JR Lines", aliases: ["JR東海"] }], why: "條款：東海道線熱海～豐橋、御殿場線沼津～松田、身延線富士～下部溫泉" })),
    { rule: 3, was: "listed_stations", stations: "izuhakone_mishima_shuzenji", why: "條款：伊豆箱根鐵道 三島～修善寺" },
  ],
  pass_RAIL_ALPINE_TAKAYAMA: [
    { rule: 0, was: "listed_stations", stations: ["jr_nagoya_inotani", "jrw_toyama_inotani"], why: "條款：名古屋～富山（經東海道線、高山線）" },
    { rule: 1, was: "listed_stations", stations: ["jrc_nagoya_shiojiri", "jre_shiojiri_matsumoto", "jre_matsumoto_omachi"], why: "條款：信濃大町～名古屋（經大糸線、篠之井線、中央線）" },
    // 只補得到有車站資料的電車與纜車；隧道巴士、空中纜車沒有資料，照樣當自付
    { rule: 2, was: "listed_stations", stations: ["chitetsu_toyama_tateyama", "tateyama_cable", "kurobe_cable"], why: "條款：電鐵富山～信濃大町的立山黑部路線" },
  ],
  // 大阪市內只算條款列的線經過的站；環狀線、大阪站條款沒列站名，先不算
  // 補不齊的資料（2026-12-31）
  ...Object.fromEntries([3, 4, 5, 6, 7, 8].map(d => [`pass_TRN_CHE_JTP${d}`, JUNGFRAU])),
  ...Object.fromEntries([48, 72, 96, 120].map(h => [`pass_TRN_BCN_HOLA${h}`, [bcnFunicular(5)]])),
  ...Object.fromEntries(["BC48", "BC72", "BC96", "BC120", "BCF72", "BCF96", "BCF120"].map(k => [`pass_ATT_BCN_${k}`, [bcnFunicular(3)]])),
  pass_TRN_HKD_PASSPORT1: [{ rule: 0, was: "listed_stations", stations: HAKODATE_MORI, why: "條款：函館～森（含經渡島砂原），普通與快速" }],
  // 沖繩離峰券：當初沒有時段欄位才標不確定，現在時段填在 okinawa.ts 的 hoursOfUse，範圍本來就寫得很清楚
  pass_TRN_OKA_BUSOP1: [{ rule: 0, was: "all_lines", why: "條款：四家公司的本島路線巴士；9:00～16:00 由 hoursOfUse 判斷" }],
  // 飛驒：自由區間外只有名古屋能上下車，所以第 0 條只多列名古屋，不列中間的岐阜、美濃太田
  pass_RAIL_NGO_HIDA3: [
    { rule: 0, was: "listed_stations", stations: ["jrc_nagoya_only", "hida_free_area"], operators: [{ nameInTerms: "JR東海" }], why: "條款：名古屋～飛驒地區來回各一趟" },
    { rule: 1, was: "listed_stations", stations: "hida_free_area", operators: [{ nameInTerms: "JR東海" }], why: "條款：飛驒金山～飛驒古川自由上下車" },
  ],
  pass_TRN_KMJ_WK1: [{ rule: 1, was: "listed_stations", stations: ["kumaden_kamikumamoto", "kumaden_fujisaki"], why: "條款：熊本電鐵 上熊本、藤崎宮前～堀川" }],
  pass_RAIL_ISE_KUMANO: [
    { rule: 0, was: "listed_lines", stations: ["jrc_nagoya_kameyama", "jrw_kameyama_namba", "jrc_kameyama_shingu", "jrw_shingu_wakayamashi", "jrw_tennoji_wakayama", "jrw_tennoji_kix", "jrw_otori_higashihagoromo", "jrc_taki_toba", "jrw_kizu_kyobashi", "jrw_kyuhoji_shinosaka", "ise_kawarada_tsu", ...OSAKA_CITY],
      why: "條款：關西、紀勢、阪和、關西機場、參宮、片町、大阪東線與伊勢鐵道，起訖站都寫明；大阪市內照官方路線圖" },
    { rule: 1, was: "listed_stations", stations: "wakayama_kishi", why: "條款：和歌山電鐵 和歌山～貴志" },
  ],
  // 高山北陸 Pass（2026-12-31）：條款只寫起訖站與經過的線。名古屋～富山要獨立一片，不能跟京都那片合在一起：
  // 條款沒有名古屋～京都，合起來會把那段也算成免費。大阪市內的其他站照官方路線圖補
  pass_RAIL_TAKAYAMA_HOKURIKU: [
    { rule: 0, was: "listed_stations", stations: ["jr_nagoya_inotani", "jrw_toyama_inotani"], why: "條款：名古屋～富山（經東海道線、高山線）" },
    // 兩段在大阪市內相連，はるか從京都直達關西機場會跨兩段
    ...[1, 2].map(rule => ({ rule, was: "listed_stations" as const, stations: ["jrw_tsuruga_osaka", "jrw_tennoji_kix", ...OSAKA_CITY, "osk_katamachi", "osk_yamatoji", "osk_higashi"],
      why: "條款：敦賀～京都～大阪市內（經北陸、湖西、東海道線）、大阪市內～關西機場（經阪和、關西機場線）" })),
    { rule: 3, was: "listed_stations", stations: "jrw_toyama_tsuruga_shinkansen", why: "條款：北陸新幹線富山～敦賀" },
  ],
  // JR 北海道 Area Pass（2026-12-16 區域型通票補缺口）：文字頁只寫主要城市，範圍畫在手冊「Valid area」圖上，
  // 讀的時候每段照圖抄兩端、標沒寫清楚；這裡用車站資料把兩端之間每一站補齊
  // 範圍是一整片（圖上任兩站之間都能搭，例：札幌→登別一班特急跨兩段線），所以幾段的站合成一份「範圍」清單
  pass_RAIL_HKD_NOBO4: [{ rule: 0, was: "listed_stations", stations: ["jrh_otaru_iwamizawa", "jrh_sapporo_iryodaigaku", "jrh_sapporo_airport", "jrh_minamichitose_noboribetsu"],
    why: "官方手冊範圍圖：函館線小樽～岩見澤、札沼線札幌～北海道醫療大學、札幌～新千歲機場、南千歲～登別（不含洞爺）" }],
  pass_RAIL_HKD_FURA4: [{ rule: 0, was: "listed_stations", stations: ["jrh_otaru_asahikawa", "jrh_sapporo_airport", "jrh_takikawa_furano", "jrh_asahikawa_furano"],
    why: "官方手冊範圍圖：函館線小樽～旭川、札幌～新千歲機場、根室線瀧川～富良野、富良野線旭川～美瑛～富良野（不含 TOMAMU）" }],
  // ── 金澤（2026-12-30）：條款只寫「A～B 區間」兩端，中間站用國土數值情報的車站資料補齊 ──
  pass_RAIL_KNZ_AIIR1: [{ rule: 0, was: "listed_stations", stations: ["ir_kanazawa_kurikara", "ainokaze_all"], why: "條款：IR 金澤～俱利伽羅、愛之風全線（俱利伽羅～越中宮崎）" }],
  // 三家互相直通（例：金澤→富山是 IR 開進愛之風），上下車站常常分屬兩家，所以三條規則都用同一份整片範圍
  pass_RAIL_KNZ_3KEN2: [0, 1, 2].map(rule => ({ rule, was: "listed_stations" as const, stations: ["ainokaze_all", "ir_kurikara_daishoji", "hapiline_all"] as (keyof typeof ROUTE_STATIONS)[],
    why: "條款：越中宮崎～俱利伽羅～大聖寺～敦賀，三家全線" })),
  pass_RAIL_KNZ_ODEKAKE: [
    { rule: 0, was: "listed_stations", stations: "jrw_tsuruga_aonogo", why: "條款：JR 小濱線敦賀～青鄉" },
    { rule: 2, was: "listed_stations", stations: "jrw_toyama_inotani", why: "條款：JR 高山本線富山～豬谷" },
    { rule: 3, was: "listed_stations", stations: "jrw_itoigawa_nakatsuchi", why: "條款：JR 大糸線糸魚川～中土" },
    ...([[4, "all_lines"], [5, "all_lines"], [6, "all_lines"], [8, "listed_stations"], [9, "listed_stations"]] as const).map(([rule, was]) => ({ rule, was,
      stations: ["hapiline_all", "ir_kurikara_daishoji", "ainokaze_all", "etr_ichiburi_naoetsu", "etr_naoetsu_joetsumyoko"] as (keyof typeof ROUTE_STATIONS)[],
      why: "條款：Hapi-Line、IR、愛之風全線與越後心動鐵道市振～上越妙高；互相直通，合成一片" })),
    { rule: 7, was: "listed_stations", stations: "noto_nanao_wakura", why: "條款：能登鐵道七尾～和倉溫泉" },
  ],
  // 七尾線普通車從金澤站直通，上車站是 IR 的金澤、下車站是 JR 的七尾，所以兩段合成一片
  pass_RAIL_KNZ_NOTO: [0, 1].map(rule => ({ rule, was: "listed_stations" as const, stations: ["ir_kanazawa_tsubata", "jrw_tsubata_nanao", "noto_nanao_wakura"] as (keyof typeof ROUTE_STATIONS)[],
    why: "條款：IR 金澤～津幡、JR 七尾線津幡～七尾、能登鐵道七尾～和倉溫泉（NAVITIME 把這段也標成 JR 西日本）" })),
  // 世界遺產巴士：條款寫起訖站和幾個主要站，沿線每一站都能上下車（自由乗降），用站牌資料補齊
  pass_TRN_KNZ_GOKA: [{ rule: 0, was: "listed_stations", stations: "kaetsunou_takaoka_sasara", why: "條款：世界遺產巴士 高岡駅前～ささら館前" }],
  pass_TRN_KNZ_GOKASHIRA: [{ rule: 0, was: "listed_stations", stations: "kaetsunou_takaoka_shirakawago", why: "條款：世界遺產巴士 高岡駅前～白川郷" }],
  pass_TRN_KNZ_NANTOWH: [{ rule: 1, was: "listed_stations", stations: "kaetsunou_takaoka_shirakawago", why: "條款：世界遺產巴士 高岡駅前～白川郷" }],
  pass_TRN_KNZ_TOYAMA2: [
    { rule: 1, was: "listed_stations", stations: "jrw_toyama_yatsuo", why: "條款：JR 高山本線富山～越中八尾" },
    { rule: 2, was: "listed_stations", stations: "ainokaze_takaoka_toyama", why: "條款：愛之風高岡～富山" },
  ],
  pass_TRN_KNZ_TAKAOKA: [{ rule: 3, was: "listed_stations", stations: "manyo_takaoka_yoshihisa", why: "條款：萬葉線高岡站～吉久" }],
  pass_TRN_KNZ_TOYTB1: [{ rule: 1, was: "listed_stations", stations: "chitetsu_toyama_minamitoyama", why: "條款：富山地鐵電鐵富山～南富山" }],
  pass_TRN_KNZ_TOYT1: [{ rule: 1, was: "listed_stations", stations: "chitetsu_toyama_minamitoyama", why: "官網：富山地鐵電鐵富山～南富山" }],
  pass_RAIL_KNZ_HAP4: [{ rule: 0, was: "listed_stations", stations: "jrw_hokuriku_shinkansen", why: "條款：北陸新幹線敦賀～黑部宇奈月溫泉" }],
  // 西鐵 FUKUOKA 1DAY PASS（2026-12-30 重讀核對）：條款文字就寫「天神～柳川之間每一站、太宰府線、甘木線」，範圍是清楚的，
  // 只因為沒逐站列出就整段算不確定，會讓這張票的電車永遠進不了「確定省下」。三段合成一份範圍：天神→太宰府要跨兩條線
  pass_TRN_FUK_NT1DAY: [{ rule: 0, was: "listed_stations", stations: ["nishitetsu_tenjin_yanagawa", "nishitetsu_dazaifu", "nishitetsu_amagi"],
    why: "官網文字：天神大牟田線福岡（天神）～柳川之間每一站、太宰府線、甘木線（柳川以南不含）" }],
};

/** 對照表上每一筆。驗收題用它檢查每一筆都真的套上去了 */
export const ROUTE_FIX_RULES = () => Object.entries(FIXES).flatMap(([passId, fixes]) => fixes.map(f => ({ passId, rule: f.rule, stations: f.stations, keepScope: f.keepScope, added: f.add ? f.operators?.[0].nameInTerms : undefined })));

export function applyRouteScopes(passes: Pass[]): { passes: Pass[]; problems: string[] } {
  const problems: string[] = [];
  const out = passes.map(pass => {
    const fixes = FIXES[pass.id];
    if (!fixes || !pass.transportCoverage) return pass;
    const rules = [...pass.transportCoverage.rules];
    const bad = fixes.flatMap(fix => rules[fix.rule]?.scope.kind === fix.was ? [] : [`${pass.id} 第 ${fix.rule} 條規則不是 ${fix.was}（票重讀過？請對一下 lib/mock/route-scopes.ts）`]);
    if (bad.length) { problems.push(...bad); return pass; }
    for (const fix of fixes) {
      if (fix.keepScope) { rules[fix.rule] = { ...rules[fix.rule], modes: fix.modes ?? rules[fix.rule].modes }; continue; }
      // 舊的「沒寫清楚」原因一起拿掉，換成這次確定的依據，收據才不會說錯原因
      const { certainty: _c, certaintyNote: _n, ...rest } = rules[fix.rule];
      const keys = fix.stations === undefined ? [] : Array.isArray(fix.stations) ? fix.stations : [fix.stations];
      const segs = keys.map(k => ROUTE_STATIONS[k]);
      // 幾段共用的轉乘站（札幌、南千歲）只留一次。同名但座標不同的都留：東京站的京葉線月台離主站 400 公尺，
      // 只留第一個的話，從東京站出發的車就對不到（2026-12-31 在瀏覽器看東京→輕井澤抓到）
      const stations = segs.flatMap(s => s.stations).filter((st, i, all) => all.findIndex(x => x.nameInTerms === st.nameInTerms && x.lat === st.lat && x.lng === st.lng) === i);
      rules[fix.add ? rules.length : fix.rule] = {
        ...rest,
        ...(fix.modes ? { modes: fix.modes } : {}),
        ...(fix.operators ? { operators: fix.operators } : {}),
        scope: segs.length === 0 ? { kind: "all_lines" }
          : { kind: "listed_stations", label: segs.length > 1 ? "area" : "section", stations, note: segs.map(s => s.note).join("；") },
      };
    }
    return { ...pass, transportCoverage: { ...pass.transportCoverage, rules } };
  });
  return { passes: out, problems };
}
