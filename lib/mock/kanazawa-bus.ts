import type { ManualRoute } from "../types/schema";

// ==========================================
// 金澤一帶的巴士（2026-12-30）
//
// 為什麼要手寫：NAVITIME 免費版不含巴士（實際查新高岡→白川鄉，回「查不到」）。不補的話，
// 世界遺產巴士、市內 1 日券這些巴士票永遠算不出省多少，白川鄉、五箇山也沒有交通費。
// 票價照業者或觀光協會官網，2026-12-30 查。官網沒寫、由我們估的時間，寫在每一條的 fareNote。
// 站牌座標：國土交通省 國土數值情報（巴士站牌）P11-22。
// 每一條都設 bothEndsOnly：兩端都在站牌附近才用，不然會被拆成「先坐回高岡再上山」這種怪路線。
// ==========================================

const CHECKED = "2026-12-30T00:00:00Z";
const prov = (source_name: string, source_url: string) => ({ source_name, source_url, fetched_at: CHECKED, is_official: true });

/** 世界遺產巴士（高岡駅前→白川郷）沿線每一站，照行車順序。通票條款只寫幾個主要站，中間站靠這份補（route-scopes.ts） */
const WORLD_HERITAGE_STOPS: [name: string, lat: number, lng: number][] = [
  ["高岡駅前", 36.74225, 137.01586],
  ["新高岡駅", 36.72668, 137.01081],
  ["能作前", 36.66891, 136.99845],
  ["城端駅前", 36.52213, 136.90137],
  ["城端広小路", 36.51760, 136.90362],
  ["城端曳山会館", 36.51456, 136.90236],
  ["城端庁舎前", 36.51224, 136.90123],
  ["城端南町", 36.51108, 136.90069],
  ["荒田町島", 36.50781, 136.89915],
  ["大鋸屋上口", 36.49813, 136.89602],
  ["大鋸屋", 36.49265, 136.89548],
  ["五箇山トンネル口", 36.46507, 136.90315],
  ["梨谷", 36.44548, 136.93165],
  ["小来栖", 36.43956, 136.94413],
  ["下梨", 36.43306, 136.94892],
  ["来栖", 36.43209, 136.94105],
  ["相倉口", 36.43078, 136.93899],
  ["漆原", 36.42918, 136.94213],
  ["中畑", 36.42876, 136.94008],
  ["見座", 36.42703, 136.93882],
  ["上梨", 36.41135, 136.93162],
  ["皆葎", 36.40200, 136.92047],
  ["小原", 36.40144, 136.91287],
  ["細島", 36.40217, 136.89903],
  ["菅沼", 36.40336, 136.88789],
  ["合掌の里", 36.40143, 136.88243],
  ["田下", 36.39480, 136.87932],
  ["新屋", 36.38428, 136.87443],
  ["西赤尾", 36.38107, 136.87124],
  ["ささら館前", 36.37769, 136.87069],
  ["楮口", 36.36823, 136.87239],
  ["楮", 36.36185, 136.87385],
  ["小白川", 36.36014, 136.87459],
  ["成出発電所前", 36.35578, 136.87411],
  ["成出", 36.35216, 136.87168],
  ["芦倉", 36.32990, 136.88995],
  ["椿原", 36.32172, 136.89663],
  ["有家ケ原", 36.31689, 136.89930],
  ["飛騨下田口", 36.28090, 136.90176],
  ["飛騨飯島", 36.27644, 136.90058],
  ["鳩ケ谷", 36.27116, 136.89923],
  ["白川郷", 36.26176, 136.90646]
];
const whStation = ([nameInTerms, lat, lng]: (typeof WORLD_HERITAGE_STOPS)[number]) =>
  // 條款寫「相倉」，站牌叫「相倉口」
  ({ nameInTerms, ...(nameInTerms === "相倉口" ? { aliases: ["相倉"] } : {}), lat, lng, radiusM: 300 });
const upTo = (last: string) => WORLD_HERITAGE_STOPS.slice(0, WORLD_HERITAGE_STOPS.findIndex(s => s[0] === last) + 1).map(whStation);
export const BUS_STATIONS = {
  kaetsunou_takaoka_sasara: { note: "世界遺產巴士 高岡駅前～ささら館前", stations: upTo("ささら館前") },
  kaetsunou_takaoka_shirakawago: { note: "世界遺產巴士 高岡駅前～白川郷", stations: upTo("白川郷") },
};

type End = { name: string; stop: string; lat: number; lng: number; radiusKm: number };
const pair = (from: End, to: End, operatorName: string, lineName: string, minutes: number, fare: number, provenance: ManualRoute["provenance"], fareNote?: string): ManualRoute => ({
  from: { name: from.name, lat: from.lat, lng: from.lng, radiusKm: from.radiusKm },
  to: { name: to.name, lat: to.lat, lng: to.lng, radiusKm: to.radiusKm },
  options: [{ minutes, fare, ...(fareNote ? { fareNote } : {}), steps: [{ mode: "bus", operatorName, lineName, minutes, fromStop: { name: from.stop }, toStop: { name: to.stop } }] }],
  provenance,
  bothEndsOnly: true,
});

// ── 世界遺產巴士：票價表 2025-11-01 改定；時間照時刻表 2025-04-01 第一班（高岡駅前 8:10 發）相減 ──
const wh = (stop: string, name: string, radiusKm: number): End => {
  const s = WORLD_HERITAGE_STOPS.find(x => x[0] === stop)!;
  return { name, stop, lat: s[1], lng: s[2], radiusKm };
};
const TAKAOKA = wh("高岡駅前", "高岡站", 1), SHINTAKAOKA = wh("新高岡駅", "新高岡站", 1), JOHANA = wh("城端駅前", "城端站", 1),
  AINOKURA = wh("相倉口", "相倉", 1), KAMINASHI = wh("上梨", "上梨", 1), SUGANUMA = wh("菅沼", "菅沼", 1), SASARA = wh("ささら館前", "西赤尾", 1), SHIRAKAWAGO = wh("白川郷", "白川鄉", 1.5);
const WH_MIN = new Map<End, number>([[TAKAOKA, 0], [SHINTAKAOKA, 15], [JOHANA, 50], [AINOKURA, 78], [KAMINASHI, 87], [SUGANUMA, 93], [SASARA, 100], [SHIRAKAWAGO, 130]]);
const WH_FARES: [End, End, number][] = [
  ...[TAKAOKA, SHINTAKAOKA].flatMap((t): [End, End, number][] => [[t, AINOKURA, 1100], [t, KAMINASHI, 1100], [t, SUGANUMA, 1300], [t, SASARA, 1300], [t, SHIRAKAWAGO, 2000]]),
  [TAKAOKA, JOHANA, 840], [JOHANA, AINOKURA, 780], [JOHANA, SHIRAKAWAGO, 1900],
  [AINOKURA, SHIRAKAWAGO, 1400], [KAMINASHI, SHIRAKAWAGO, 1150], [SUGANUMA, SHIRAKAWAGO, 910], [SASARA, SHIRAKAWAGO, 790],
  [AINOKURA, SUGANUMA, 610], [AINOKURA, KAMINASHI, 370], [KAMINASHI, SUGANUMA, 360],
];
const WH_PROV = prov("加越能巴士 世界遺產巴士票價表", "https://www.kaetsunou.co.jp/company/sekaiisan/");

// ── 高速巴士：濃飛巴士官網票價表。高岡～白川鄉另有這條線的班次（¥2,200），已有較便宜的世界遺產巴士，不重複列 ──
const NOHI_PROV = prov("濃飛巴士 高山～白川鄉～金澤・富山・高岡線", "https://www.nouhibus.co.jp/route_bus/shirakawago/");
// 半徑 3 公里：兼六園、21 世紀美術館、茶屋街一帶出發的人也是到金澤站西口搭
const KNZ_WEST: End = { name: "金澤站西口", stop: "金沢駅西口", lat: 36.57894, lng: 136.64623, radiusKm: 3 };
const TOYAMA: End = { name: "富山站前", stop: "富山駅前", lat: 36.70025, lng: 137.21314, radiusKm: 2 };
const TAKAYAMA: End = { name: "高山濃飛巴士中心", stop: "高山濃飛バスセンター", lat: 36.14193, lng: 137.25191, radiusKm: 2 };

// ── 南礪金澤線：金澤站西口～井波（瑞泉寺）──
const INAMI: End = { name: "井波", stop: "井波", lat: 36.56869, lng: 136.96866, radiusKm: 1 };

// ── 城下町金澤周遊巴士：均一 ¥220。官網沒列站間時間，照直線距離、市區每分鐘 200 公尺加候車 5 分估 ──
const loop = (name: string, stop: string, lat: number, lng: number): End => ({ name, stop, lat, lng, radiusKm: 0.45 });
const LOOP_STOPS = [
  loop("金澤站東口", "金沢駅東口", 36.57754, 136.64967), loop("近江町市場", "武蔵ヶ辻・近江町市場", 36.57210, 136.65594), loop("東茶屋街", "橋場町（ひがし・主計町茶屋街）", 36.57234, 136.66462),
  loop("兼六園下", "兼六園下・金沢城", 36.56540, 136.66255), loop("廣坂・21 世紀美術館", "広坂・21世紀美術館", 36.56161, 136.65943), loop("香林坊", "香林坊", 36.56367, 136.65368),
  loop("片町", "片町", 36.55969, 136.65207), loop("廣小路（西茶屋街、寺町）", "広小路", 36.55625, 136.65009), loop("本多町", "本多町", 36.55845, 136.65920),
];
const LOOP_PROV = prov("金澤市觀光協會 巴士與一日券", "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_187.html");
const meters = (a: End, b: End) => Math.hypot((a.lat - b.lat) * 111_000, (a.lng - b.lng) * 111_000 * Math.cos((a.lat * Math.PI) / 180));
// 站牌相隔 600 公尺以內不列。景點本身相隔 800 公尺內的由 legs.ts 當走路；
// 這裡門檻放低，是因為金澤城→東茶屋街要走 1 公里，兩邊站牌卻只隔 790 公尺
const LOOP_ROUTES = LOOP_STOPS.flatMap((a, i) => LOOP_STOPS.slice(i + 1).filter(b => meters(a, b) > 600)
  .map(b => pair(a, b, "北陸鉄道", "城下まち金沢周遊バス", Math.round(meters(a, b) / 200) + 5, 220, LOOP_PROV, "均一票價照觀光協會；時間是估計")));

export const KANAZAWA_BUS_ROUTES: ManualRoute[] = [
  ...WH_FARES.map(([a, b, fare]) => pair(a, b, "加越能バス", "世界遺産バス", WH_MIN.get(b)! - WH_MIN.get(a)!, fare, WH_PROV)),
  pair(KNZ_WEST, SHIRAKAWAGO, "北陸鉄道 / 濃飛バス", "高山・白川郷・金沢線", 85, 2900, NOHI_PROV, "高速巴士，大多要先預約"),
  pair(TOYAMA, SHIRAKAWAGO, "濃飛バス / 富山地方鉄道", "高山・白川郷・富山線", 80, 2400, NOHI_PROV, "高速巴士，大多要先預約"),
  pair(TAKAYAMA, SHIRAKAWAGO, "濃飛バス", "高山・白川郷線", 50, 2900, NOHI_PROV, "高速巴士，部分班次要先預約"),
  pair(KNZ_WEST, INAMI, "加越能バス", "南砺金沢線", 85, 910, prov("南礪市觀光協會 南礪金澤線票價", "https://www.tabi-nanto.jp/nantokanazawasen/fare.php")),
  ...LOOP_ROUTES,
];
