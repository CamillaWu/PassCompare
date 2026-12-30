import { PassSchema, type Pass } from "../types/schema";
import { KAGA_ONSEN_PASSPORT_BUS } from "./extracted/kaga-onsen-passport-bus";

// ==========================================
// 金澤、加賀、能登、高岡、富山的手寫通票（7 種 8 張）
//
// 照名古屋的分法：規則只有「哪家業者、哪條線、幾天」的票手寫，不用讀條款也不會讀錯
// （vault《02 規格/通票清單/【清單】比價王：金澤通票清單》第 7 節）。
// 原文（Mac scripts/private/sources/，gitignored；完整檔名寫在這裡，check-sources 才知道還在用）。引文一字不改照抄：
//   【F8 金澤】觀光協會 巴士與一日券（官網原文 2026-12-30）.html
//   【F8 金澤】Getting around Kanazawa（官網原文 2026-12-30）.html
//   【F8 金澤】富山地鐵 市内電車1日（官網原文 2026-12-30）.html
//   【F8 金澤】萬葉線 お得なきっぷ（官網原文 2026-12-30）.html
//   【F8 金澤】のと鉄道 運賃表（官網原文 2026-12-30）.html
//   【F8 金澤】加賀温泉郷パスポート 利用指南轉錄（官網原文 2026-12-30）.html
//   【F8 金澤】のりまっし金沢 電車一日券3張（官網原文 2026-12-30）.html
// ==========================================

const CHECKED = "2026-12-30T00:00:00Z";
const VK_BUS_URL = "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_187.html";
const VK_EN_URL = "https://visitkanazawa.jp/en/getting-around-kanazawa";
const CHITETSU_URL = "https://www.chitetsu.co.jp/?p=84934";
const MANYO_URL = "https://manyosen.co.jp/timetable/profit/";
const NOTO_URL = "https://nototetsu.jp/fare/";
const KAGA_GUIDE_URL = "https://kaga-kikou.jp/wp-content/uploads/2026/04/kaga_pass_riyou.pdf";

const NORI_URL = "https://norimasshi.city.kanazawa.ishikawa.jp/main/detail.html?seq=";

const prov = (source_name: string, source_url: string) => ({ source_name, source_url, fetched_at: CHECKED, is_official: true });
const src = (id: string, name: string, url: string) => ({ id, tier: "terms" as const, name, url, fetched_at: CHECKED });

// 燈光巴士：只有週六晚上開，所以 usableOn 只放週六（特別日加開的日期官網沒列，寧可少算）。
// 官網寫明市內 1 日券不能搭它，所以要用路線名比對，不能寫「北陸鐵道全線」
export const KANAZAWA_LIGHTUP_BUS = PassSchema.parse({
  id: "pass_TRN_KNZ_LIGHTUP", name: "專用自由券", category: "transport", price: 600,
  validity: { type: "calendar_days", days: 1 }, usableOn: { weekdays: [6] }, coverage: [],
  transportCoverage: {
    rules: [{ operators: [{ nameInTerms: "北陸鉄道", aliases: ["北鉄バス", "北鉄金沢バス"] }], modes: ["bus"],
      scope: { kind: "listed_lines", lines: [{ nameInTerms: "金沢ライトアップバス", aliases: ["ライトアップバス"] }] }, certainty: "stated",
      evidence: [{ sourceId: "bus", quote: "乗り放題になる専用フリー券（おとな500円、こども）がおすすめです！" }, { sourceId: "bus", quote: "※2026年4月より専用フリー券価格変更いたします。(おとな600円、こども300円）" }] }],
    exclusions: [],
  },
  purchaseNotes: { note: "只有週六晚上開（官網英文頁），金澤站東口 19:00～21:40 發車。單程 ¥300，搭 3 次以上才划算。",
    evidence: [{ sourceId: "en", quote: "The Kanazawa Light-Up Bus is a special bus service available only on Saturday evenings." }] },
  provenance: prov("金澤市觀光協會 巴士與一日券", VK_BUS_URL),
  sources: [src("bus", "巴士與一日券｜金沢市観光協会", VK_BUS_URL), src("en", "Getting around Kanazawa｜VISIT KANAZAWA", VK_EN_URL)],
  flags: [], groupName: "金澤燈光巴士", applicableArea: { cities: ["金澤"] },
  rawTerms: "週六晚上的金澤燈光巴士（兼六園下、廣坂、廣小路等夜景點）當晚不限次數；市內 1 日券不能搭。",
});

export const TOYAMA_TRAM_1DAY = PassSchema.parse({
  id: "pass_TRN_KNZ_TOYT1", name: "只有市電", category: "transport", price: 650,
  validity: { type: "calendar_days", days: 1 }, coverage: [],
  transportCoverage: {
    // 富山港線不列成確定：這張票的頁面只寫「市内電車」，沒點名富山港線（市電＋巴士那張才有點名），對不到時當自付
    rules: [
      { operators: [{ nameInTerms: "富山地方鉄道", aliases: ["富山地鉄"] }], modes: ["tram"], scope: { kind: "listed_lines", lines: [{ nameInTerms: "市内電車" }] }, certainty: "stated",
        evidence: [{ sourceId: "chitetsu", quote: "市内電車と鉄道線（電鉄富山駅から南富山駅までの区間）が1日乗り放題です。" }] },
      // 中間站由 route-scopes.ts 補
      { operators: [{ nameInTerms: "富山地方鉄道", aliases: ["富山地鉄"] }], modes: ["rail"],
        scope: { kind: "listed_stations", label: "section", stations: [{ nameInTerms: "電鉄富山駅" }, { nameInTerms: "南富山駅" }], incomplete: true }, certainty: "stated",
        evidence: [{ sourceId: "chitetsu", quote: "市内電車と鉄道線（電鉄富山駅から南富山駅までの区間）が1日乗り放題です。" }] },
    ],
    exclusions: [],
  },
  purchaseNotes: { note: "刮開使用日期，下車時出示。市電車內就能買。", evidence: [{ sourceId: "chitetsu", quote: "市内電車内でも販売いたしております。" }] },
  provenance: prov("富山地方鐵道官網", CHITETSU_URL),
  sources: [src("chitetsu", "市内電車1日フリーきっぷ｜富山地方鉄道", CHITETSU_URL)],
  flags: [], groupName: "富山市電 1 日券", applicableArea: { cities: ["富山"] },
  rawTerms: "富山市電，加富山地鐵電鐵富山～南富山，當天不限次數；大人 ¥650。",
});

export const MANYOSEN_1DAY = PassSchema.parse({
  id: "pass_TRN_KNZ_MANYO1", name: "1 日", category: "transport", price: 900,
  validity: { type: "calendar_days", days: 1 }, coverage: [],
  transportCoverage: {
    rules: [{ operators: [{ nameInTerms: "万葉線", aliases: ["万葉線株式会社"] }], modes: ["tram"], scope: { kind: "all_lines" }, certainty: "stated",
      evidence: [{ sourceId: "manyo", quote: "万葉線を１日自由に乗り降りできるフリーきっぷ。" }] }],
    exclusions: [],
  },
  purchaseNotes: { note: "在車內向司機買，電車停下時再開口。", evidence: [{ sourceId: "manyo", quote: "車内にて販売しております。" }] },
  provenance: prov("萬葉線官網", MANYO_URL),
  sources: [src("manyo", "お得なきっぷ｜万葉線", MANYO_URL)],
  flags: [], groupName: "萬葉線 1 日券", applicableArea: { cities: ["高岡"] },
  rawTerms: "萬葉線（高岡站～越之潟）全線當天不限次數；大人 ¥900。",
});

// 奧能登：巴士只限「奧能登エリア」，官網沒列是哪些線、哪些站，寫全線會把七尾、和倉一帶也算進去，所以當不確定
export const OKUNOTO_2DAY = PassSchema.parse({
  id: "pass_TRN_KNZ_OKUNOTO", name: "2 日", category: "transport", price: 3000,
  validity: { type: "consecutive_days", days: 2 }, coverage: [],
  transportCoverage: {
    rules: [
      { operators: [{ nameInTerms: "のと鉄道" }], modes: ["rail"], scope: { kind: "all_lines" }, certainty: "stated",
        evidence: [{ sourceId: "noto", quote: "のと鉄道と北鉄能登バス（奥能登エリアに限る）が2日間乗り放題のお得なきっぷ！" }] },
      { operators: [{ nameInTerms: "北鉄能登バス" }], modes: ["bus"], scope: { kind: "map_area", note: "奧能登範圍的北鐵能登巴士；官網沒列路線與站" }, certainty: "unclear",
        certaintyNote: "官網只寫奧能登範圍內的北鐵能登巴士，沒列是哪些路線，沒辦法逐段判斷。",
        evidence: [{ sourceId: "noto", quote: "のと鉄道と北鉄能登バス（奥能登エリアに限る）が2日間乗り放題のお得なきっぷ！" }] },
    ],
    exclusions: [],
  },
  purchaseNotes: { note: "要指定連續兩天。在能登鐵道穴水站、七尾站，或北鐵能登巴士輪島、飯田等窗口買。", evidence: [{ sourceId: "noto", quote: "■利用日：ご指定の連続する二日間" }] },
  provenance: prov("能登鐵道官網", NOTO_URL),
  sources: [src("noto", "運賃表・お得なきっぷ｜のと鉄道", NOTO_URL)],
  flags: [], groupName: "奧能登自由券", applicableArea: { cities: ["能登"] },
  rawTerms: "能登鐵道（七尾～穴水）全線，加奧能登範圍的北鐵能登巴士，連續兩天不限次數；大人 ¥3,000。",
});

// 加賀護照只有入場的版本：22 處選 3 跟含巴士的那張完全一樣，直接沿用讀出來的涵蓋清單，兩張才不會各改各的
export const KAGA_ONSEN_PASSPORT = PassSchema.parse({
  id: "pass_ATT_KNZ_KAGA", name: "只有入場", category: "attraction", price: 1000,
  validity: { type: "calendar_days", days: 1 }, startTrigger: "first_use",
  coverage: KAGA_ONSEN_PASSPORT_BUS.coverage,
  purchaseNotes: { note: "價格出自官方利用指南（2025 年 4 月版），網頁上只寫含巴士那種的價格；買之前請再確認。",
    evidence: [{ sourceId: "kagaguide", quote: "赤いパスポート（入場券のみ）1,000円" }] },
  provenance: prov("加賀市觀光交流機構 利用指南", KAGA_GUIDE_URL),
  sources: [...KAGA_ONSEN_PASSPORT_BUS.sources!.filter(s => s.id !== "kagaguide"), src("kagaguide", "加賀温泉郷パスポート ご利用ガイド（2025 年 4 月版）", KAGA_GUIDE_URL)],
  flags: [], groupName: "加賀溫泉鄉護照", applicableArea: { cities: ["加賀"] },
  rawTerms: "山代、山中、片山津等地 22 處任選 3 處，當天有效，不含巴士；¥1,000。",
});

// 北陸鐵道兩條電車線的一日券（2026-12-30 Camilla 選「現在補」）。北陸鐵道官網打不開，條款照市府購票頁「のりまっし金沢」。
// 路線名列兩種寫法：NAVITIME 會在前面加公司名（同一區的能登鐵道是「のと鉄道七尾線」），路線比對要完全相同才算
const ISHIKAWA_LINE = { nameInTerms: "石川線", aliases: ["北陸鉄道石川線", "北鉄石川線"] };
const ASANOGAWA_LINE = { nameInTerms: "浅野川線", aliases: ["北陸鉄道浅野川線", "北鉄浅野川線"] };
const HOKUTETSU_BUY = "只在手機買（のりまっし金沢），買後含當天 4 天內要用完。退票要在開始使用前，每張手續費 ¥250。不能搭巴士和臨時列車。";
const hokutetsuTrain = (o: { id: string; seq: number; name: string; title: string; price: number; lines: typeof ISHIKAWA_LINE[]; quote: string; rawTerms: string; note?: string; weekendOnly?: boolean; closed?: { from: string; to: string; note: string } }) => PassSchema.parse({
  id: o.id, name: o.name, category: "transport", price: o.price,
  // 停用期間放在「依日期的價格」標停售：契約沒有整張票的停用日期，這樣寫引擎就不會把那幾天的方案標成最划算，也會提醒
  ...(o.closed ? { priceByDate: [{ from: o.closed.from, to: o.closed.to, closed: true, note: o.closed.note }] } : {}),
  validity: { type: "calendar_days", days: 1 }, startTrigger: "first_use", coverage: [],
  ...(o.weekendOnly ? { usableOn: { weekdays: [0, 6], holidays: true } } : {}),
  transportCoverage: {
    // 這家公司也開巴士，所以交通方式只寫 rail
    rules: [{ operators: [{ nameInTerms: "北陸鉄道", aliases: ["北鉄"] }], modes: ["rail"], scope: { kind: "listed_lines", lines: o.lines }, certainty: "stated",
      evidence: [{ sourceId: "nori", quote: o.quote }] }],
    exclusions: [],
  },
  purchaseNotes: { note: HOKUTETSU_BUY + (o.note ?? ""), evidence: [{ sourceId: "nori", quote: "・鉄道線以外のバス路線等ではご利用いただけません。" }] },
  provenance: prov("のりまっし金沢（金澤市的數位交通票）", NORI_URL + o.seq),
  sources: [src("nori", `${o.title}｜のりまっし金沢`, NORI_URL + o.seq)],
  flags: [], groupName: "北陸鐵道電車 1 日券", applicableArea: { cities: ["金澤"] }, rawTerms: o.rawTerms,
});

export const HOKUTETSU_ALL_1DAY = hokutetsuTrain({
  id: "pass_RAIL_KNZ_HOKUALL", seq: 3, name: "石川線＋淺野川線", title: "鉄道線全線1日フリー乗車券", price: 1100, lines: [ISHIKAWA_LINE, ASANOGAWA_LINE],
  quote: "北陸鉄道のすべての電車（石川線・浅野川線）が、１日乗り放題になるお得な乗車券です。",
  rawTerms: "北陸鐵道石川線（野町～鶴來）和淺野川線（北鐵金澤～內灘）當天不限次數，全年可用；大人 ¥1,100。",
});
export const HOKUTETSU_ISHIKAWA_WEEKEND = hokutetsuTrain({
  id: "pass_RAIL_KNZ_HOKUISHI", seq: 4, name: "石川線（週末假日）", title: "土日祝限定1日フリーエコきっぷ　石川線", price: 600, lines: [ISHIKAWA_LINE], weekendOnly: true,
  closed: { from: "12-31", to: "01-03", note: "新年參拜期間停用" },
  quote: "土曜・日曜・祝日に石川線が、１日乗り放題になるお得な乗車券です。",
  note: "12/31～1/3 不能用。當天附沿線景點折扣（只記錄不算）。",
  rawTerms: "北陸鐵道石川線（野町～鶴來）週六日、國定假日當天不限次數，12/31～1/3 停用；大人 ¥600。",
});
export const HOKUTETSU_ASANOGAWA_WEEKEND = hokutetsuTrain({
  id: "pass_RAIL_KNZ_HOKUASA", seq: 5, name: "淺野川線（週末假日）", title: "土日祝限定1日フリーエコきっぷ　浅野川線", price: 500, lines: [ASANOGAWA_LINE], weekendOnly: true,
  quote: "土曜・日曜・祝日に浅野川線が、１日乗り放題になるお得な乗車券です。",
  note: "當天附沿線景點折扣（只記錄不算）。",
  rawTerms: "北陸鐵道淺野川線（北鐵金澤～內灘）週六日、國定假日當天不限次數；大人 ¥500。",
});

export const KANAZAWA_HANDWRITTEN: Pass[] = [HOKUTETSU_ALL_1DAY, HOKUTETSU_ISHIKAWA_WEEKEND, HOKUTETSU_ASANOGAWA_WEEKEND, KANAZAWA_LIGHTUP_BUS, TOYAMA_TRAM_1DAY, MANYOSEN_1DAY, OKUNOTO_2DAY, KAGA_ONSEN_PASSPORT];
