import type { Pass, TransportRule } from "../types/schema";
import { ROUTE_STATIONS as RAIL_STATIONS } from "./route-stations";
import { BUS_STATIONS } from "./bus-stations";
import { BUS_STATIONS as KANAZAWA_BUS_STATIONS } from "./kanazawa-bus";

/** 火車（N02）與巴士的區間放在一起查，寫對照表時不用管來自哪份資料。巴士：鎌倉是程式從 P11 產生的，金澤在自己的檔案 */
export const ROUTE_STATIONS: Record<string, { note: string; stations: { nameInTerms: string; aliases?: string[]; lat: number; lng: number; radiusM: number }[] }> = { ...RAIL_STATIONS, ...BUS_STATIONS, ...KANAZAWA_BUS_STATIONS };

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
  /** 為什麼可以確定：寫給收據與審查看 */
  why: string;
}

const FIXES: Record<string, RouteScopeFix[]> = {
  // 京阪京都觀光一日券／24h：圖上只畫主要站，圖註寫「有效路線上每一站都能用」；兩次讀取都是本線 出町柳～石清水八幡宮
  ...Object.fromEntries(["pass_TRN_KYO_KHK1", "pass_TRN_KYO_KHK24"].map(id => [id, [
    { rule: 0, was: "listed_stations" as const, stations: "keihan_kyoto_main" as const, why: "官方範圍圖：京阪本線出町柳～石清水八幡宮，圖註說有效路線上每一站都能用" },
  ]])),
  // 京阪京都大阪觀光一日券／24h：本線、宇治線、交野線已是第 0 條；第 2 條原本是圖上讀得到的零星站名，實際上多出來的是中之島線
  ...Object.fromEntries(["pass_TRN_KSI_KHKO1", "pass_TRN_KSI_KHKO24"].map(id => [id, [
    { rule: 2, was: "listed_stations" as const, stations: "keihan_nakanoshima" as const, why: "官方範圍圖：中之島線全線（天滿橋～中之島）都是有效路線" },
  ]])),
  // 江之島鎌倉 Freepass：條款只寫「江之島・鎌倉區的電車」，官方範圍圖小田急只畫藤澤～片瀨江之島
  pass_TRN_KMK_ENO_FJS: [{ rule: 0, was: "map_area", stations: "odakyu_fujisawa_enoshima", why: "官方範圍圖：小田急只有藤澤～片瀨江之島" }],
  pass_TRN_KMK_ENO_SJK: [{ rule: 1, was: "map_area", stations: "odakyu_fujisawa_enoshima", why: "官方範圍圖：小田急只有藤澤～片瀨江之島" }],
  // 鎌倉フリー環境手形（2026-12-30）：市府頁只寫起訖站，中間站用公開資料補齊；原本標「清單不完整」，中途上下車會變成不確定
  pass_TRN_KMK_TEGATA: ([
    "enoden_kamakura_hase", "bus_kamakura_kitakamakura", "bus_kamakura_jomyoji", "bus_kamakura_daitonomiya", "bus_kamakura_daibutsu", "bus_kamakura_nagoe",
  ] as const).map((stations, rule) => ({ rule, was: "listed_stations" as const, stations, why: "鎌倉市官網寫明起訖站，「区間内を何度でも乗降いただけます」，中間每一站都能上下車" })),
  // Greater Tokyo Pass：圖上這 12 家的路線（含沒標線名的支線）都畫成有效色，只有 JR 是灰色虛線；兩次讀取都這樣判讀。
  // 北總線圖上也畫成有效，但業者清單沒有北總鐵道，照業者清單不算（保守）
  pass_TRN_TYO_GREATER5D: [{ rule: 2, was: "map_area", why: "官方適用路線圖：這幾家的路線全部畫成可搭，只有 JR 不能搭" }],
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
export const ROUTE_FIX_RULES = () => Object.entries(FIXES).flatMap(([passId, fixes]) => fixes.map(f => ({ passId, rule: f.rule, stations: f.stations })));

export function applyRouteScopes(passes: Pass[]): { passes: Pass[]; problems: string[] } {
  const problems: string[] = [];
  const out = passes.map(pass => {
    const fixes = FIXES[pass.id];
    if (!fixes || !pass.transportCoverage) return pass;
    const rules = [...pass.transportCoverage.rules];
    const bad = fixes.flatMap(fix => rules[fix.rule]?.scope.kind === fix.was ? [] : [`${pass.id} 第 ${fix.rule} 條規則不是 ${fix.was}（票重讀過？請對一下 lib/mock/route-scopes.ts）`]);
    if (bad.length) { problems.push(...bad); return pass; }
    for (const fix of fixes) {
      // 舊的「沒寫清楚」原因一起拿掉，換成這次確定的依據，收據才不會說錯原因
      const { certainty: _c, certaintyNote: _n, ...rest } = rules[fix.rule];
      const keys = fix.stations === undefined ? [] : Array.isArray(fix.stations) ? fix.stations : [fix.stations];
      const segs = keys.map(k => ROUTE_STATIONS[k]);
      // 幾段共用的轉乘站（札幌、南千歲）只留一次
      const stations = segs.flatMap(s => s.stations).filter((st, i, all) => all.findIndex(x => x.nameInTerms === st.nameInTerms) === i);
      rules[fix.rule] = {
        ...rest,
        scope: segs.length === 0 ? { kind: "all_lines" }
          : { kind: "listed_stations", label: segs.length > 1 ? "area" : "section", stations, note: segs.map(s => s.note).join("；") },
      };
    }
    return { ...pass, transportCoverage: { ...pass.transportCoverage, rules } };
  });
  return { passes: out, problems };
}
