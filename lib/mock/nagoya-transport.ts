import { PassSchema, type Pass } from "../types/schema";

// ==========================================
// 名古屋、高山的交通票（手寫，不讀條款）
//
// 2026-12-10 照下一批熱門地區的規則（Camilla 選丙：照規則挑官方票）分成「讀」與「手寫」：
// 規則只有「哪家業者、全線、幾天」的票手寫，不花錢也不會讀錯（vault《02 規格/通票清單/【清單】比價王：名古屋熊本通票清單》#9～#15）。
// 原文（Mac scripts/private/sources/，逐字保存，gitignored；完整檔名寫在這裡，check-sources 才知道還在用）。引文一字不改照抄：
//   【F8 名古屋】名古屋市交通局 一日乗車券・ドニチエコきっぷ・地下鉄全線24時間券（日文官網原文）.html
//   【F8 名古屋】Me-guru 觀光巴士 運行日・票價・1DAY（英文官網原文）.html
//   【F8 名古屋】名鉄電車全線1DAYフリーきっぷ（日文官網原文）.html
//   【F8 高山】濃飛バス Economical Tickets 高山市內・新穗高 2 日券・奧飛驒まるごとバリューきっぷ（英文官網原文）.html
//
// 業者別名：NAVITIME 回的業者名（transport.company.name）沒有固定寫法，條款名之外多放常見寫法；
// 比對是「正規化後互相包含」，所以別名只放這家業者自己的名稱，不放會包含別家的短字。
// ==========================================

const CHECKED = "2026-12-10T00:00:00Z";
const KOTSU_URL = "https://www.kotsu.city.nagoya.jp/rp/ticket/TRP0000310.htm";
const MEGURU_URL = "https://www.nagoya-info.jp/en/useful/meguru_guide/";
const MEITETSU_URL = "https://www.meitetsu.co.jp/plan/discount/1dayfree.html";
const NOHI_URL = "https://www.nouhibus.co.jp/english/ticket/";

const SUBWAY = { nameInTerms: "名古屋市交通局", aliases: ["名古屋市営地下鉄", "名古屋市地下鉄", "名古屋市営", "Nagoya Municipal Subway"] };
const CITYBUS = { nameInTerms: "市バス", aliases: ["名古屋市交通局", "名古屋市営バス", "名古屋市バス"] };
const MEGURU = { nameInTerms: "なごや観光ルートバス", aliases: ["メーグル", "Me~guru", "Me-guru"] };

const kotsuSource = [{ id: "kotsu", tier: "terms" as const, name: "お得な一日乗車券・地下鉄全線24時間券｜名古屋市交通局", url: KOTSU_URL, fetched_at: CHECKED }];
const kotsuProv = { source_name: "名古屋市交通局 官網票種頁（日文）", source_url: KOTSU_URL, fetched_at: CHECKED, is_official: true };
const q = (quote: string) => ({ sourceId: "kotsu", quote });

// 三張一日券共用：市巴士只含市バス與なごや観光ルートバス（Me-guru），不含名鐵巴士；ゆとりーとライン高架區間不含；名鐵、あおなみ線不含
const BUS_RANGE = "バス・地下鉄全線一日乗車券、バス全線一日乗車券、ドニチエコきっぷで利用できるバスは、市バスおよびなごや観光ルートバスに限ります。名鉄バスでは利用できません。";
const YUTORITO = { nameInTerms: "ゆとりーとライン高架区間（大曽根駅から小幡緑地駅）", kind: "not_covered" as const,
  note: "ゆとりーとライン高架區間（大曾根～小幡綠地）不含，要另付高架區間車資",
  evidence: [q("バス・地下鉄全線一日乗車券、バス全線一日乗車券、ドニチエコきっぷは、ゆとりーとライン平面区間で利用できますが、高架区間（大曽根駅から小幡緑地駅）では利用できません。")] };
const OTHER_RAIL = { nameInTerms: "名鉄線およびあおなみ線等の他社線", kind: "not_covered" as const,
  note: "名鐵、あおなみ線等其他公司路線不含；直通運轉進名鐵站要另付名鐵車資",
  evidence: [q("バス・地下鉄全線一日乗車券、地下鉄全線24時間券、ドニチエコきっぷは、名鉄線およびあおなみ線等の他社線では利用できません。")] };
const SAME_DAY = { note: "售票機與市巴士車內買的一日券只能當天用；要買別天用的到改札窗口、站長室、交通局服務中心。使用開始後出示一日券，部分店家、設施有優惠（なごや得ナビ，只記錄不算）。",
  evidence: [q("自動券売機で購入されたバス・地下鉄全線一日乗車券、ドニチエコきっぷ、市バス車内で購入されたバス・地下鉄全線一日乗車券、バス全線一日乗車券、ドニチエコきっぷは、発売当日に限り使用できます。")] };
const kotsuChannels = [{ kind: "ticket_machine" as const, name: "地下鉄各駅の自動券売機", obtain: "physical" as const, note: "售票機買的只能當天用；交通局服務中心可刷卡", evidence: [q("購入当日以外の日に一日乗車券等を使用する場合は、改札窓口、駅長室、市バス営業所、交通局サービスセンター（定期券うりば）等でお買い求めください。")] }];

function kotsu(id: string, name: string, price: number, validity: Pass["validity"], rules: NonNullable<Pass["transportCoverage"]>["rules"], exclusions: NonNullable<Pass["transportCoverage"]>["exclusions"], rawTerms: string, extra: Partial<Pass> = {}): Pass {
  return PassSchema.parse({
    id, name, category: "transport", price, validity, startTrigger: "first_use", coverage: [],
    transportCoverage: { rules, exclusions },
    purchaseNotes: SAME_DAY, purchaseChannels: kotsuChannels,
    provenance: kotsuProv, sources: kotsuSource, flags: [],
    groupName: "名古屋市交通局", applicableArea: { cities: ["名古屋"] }, rawTerms, ...extra,
  });
}

const SUBWAY_RULE = (quote: string) => ({ operators: [SUBWAY], modes: ["subway" as const], scope: { kind: "all_lines" as const }, certainty: "stated" as const, evidence: [q(quote)] });
const BUS_RULE = (quote: string) => ({ operators: [CITYBUS, MEGURU], modes: ["bus" as const], scope: { kind: "all_lines" as const }, certainty: "stated" as const, evidence: [q(quote), q(BUS_RANGE)] });

const ONE_DAY_Q = "始発から終発まで、市バス・地下鉄全線乗り放題です。 大人870円、小児430円";
export const NAGOYA_BUS_SUBWAY_1DAY = kotsu("pass_TRN_NGO_BUSSUB1D", "バス・地下鉄全線一日乗車券", 870, { type: "calendar_days", days: 1 },
  [SUBWAY_RULE(ONE_DAY_Q), BUS_RULE(ONE_DAY_Q)], [YUTORITO, OTHER_RAIL],
  "名古屋市營地下鐵全線＋市巴士（含 Me-guru）全線，首班到末班一天無限搭；不含名鐵、あおなみ線、名鐵巴士、ゆとりーとライン高架區間。");

const BUS_1DAY_Q = "始発から終発まで、市バス全線乗り放題です。 大人620円、小児310円";
export const NAGOYA_BUS_1DAY = kotsu("pass_TRN_NGO_BUS1D", "バス全線一日乗車券", 620, { type: "calendar_days", days: 1 },
  [BUS_RULE(BUS_1DAY_Q)], [YUTORITO],
  "名古屋市巴士（含 Me-guru）全線，首班到末班一天無限搭；不含地下鐵、名鐵巴士、ゆとりーとライン高架區間。");

const SUB24_Q = "最初に自動改札機に投入した時から24時間（翌日の同時刻まで）、地下鉄全線乗り放題です。";
export const NAGOYA_SUBWAY_24H = kotsu("pass_TRN_NGO_SUB24H", "地下鉄全線24時間券", 760, { type: "continuous_hours", hours: 24 },
  [SUBWAY_RULE(SUB24_Q)], [OTHER_RAIL],
  "名古屋市營地下鐵全線，第一次進閘門起 24 小時無限搭（可跨兩天）；不含巴士、名鐵、あおなみ線。",
  { purchaseNotes: { note: "售票機買的要在購買當天末班車前開始用，沒開始用隔天起失效。", evidence: [q("自動券売機で購入された地下鉄全線24時間券は、購入当日の終電までに使用を開始してください。当日の終電までに使用を開始しない場合、翌日以降、無効となります。")] } });

// ドニチエコ：週六、週日、假日與每月 8 日。usableOn 只有「每年的日期範圍」，每月 8 日寫成 12 個單日
const EIGHTH = Array.from({ length: 12 }, (_, i) => { const m = String(i + 1).padStart(2, "0"); return { start: `${m}-08`, end: `${m}-08` }; });
const DONICHI_Q = "ドニチエコきっぷは、土曜・日曜・休日（土曜・日曜・休日ダイヤ特別運行日含む）および毎月8日（環境保全の日）に限り、市バス・地下鉄全線でご利用いただける一日乗車券です。";
export const NAGOYA_DONICHI_ECO = kotsu("pass_TRN_NGO_DONICHI", "ドニチエコきっぷ", 620, { type: "calendar_days", days: 1 },
  [SUBWAY_RULE(DONICHI_Q), BUS_RULE(DONICHI_Q)], [YUTORITO, OTHER_RAIL],
  "週六、週日、國定假日與每月 8 日限定：名古屋市營地下鐵＋市巴士（含 Me-guru）全線一天無限搭；不含名鐵、あおなみ線、名鐵巴士、ゆとりーとライン高架區間。",
  { usableOn: { weekdays: [0, 6], holidays: true, extraDateRanges: EIGHTH }, groupName: "名古屋市交通局" });

/**
 * Me-guru 週一是假日的日子（決定 148，規則 4.15.8）。官網日文：「月曜（休日の場合は直後の平日）」＝週一照常行駛，改成假日後第一個平日停。
 * 英文機器翻譯寫 the following day，5/3 會錯：5/4、5/5 也是假日，要到 5/6 才停。
 * 不做假日曆，直接列日期；內閣府每年 2 月公布隔年假日，公布後補上。沒列的年份照「每週一停」算
 */
const MEGURU_HOLIDAY_MONDAYS: [run: string, closed: string][] = [
  ["2027-01-11", "2027-01-12"], ["2027-03-22", "2027-03-23"], ["2027-05-03", "2027-05-06"],
  ["2027-07-19", "2027-07-20"], ["2027-09-20", "2027-09-21"], ["2027-10-11", "2027-10-12"],
];
// Me-guru 1DAY：只含なごや觀光路線巴士（Me-guru）。官網另寫 Me-guru 運行日可搭 C-758 都心ループ，沒收（線名對不準時寧可少算）
export const NAGOYA_MEGURU_1DAY = PassSchema.parse({
  id: "pass_TRN_NGO_MEGURU1D", name: "メーグル 1DAY チケット", category: "transport", price: 500,
  // 停駛日以前只寫在說明，引擎會在週一、過年照樣推薦（2026-12-31 補）
  usableOn: { weekdays: [0, 2, 3, 4, 5, 6], extraDateRanges: MEGURU_HOLIDAY_MONDAYS.map(([d]) => ({ start: d, end: d })) },
  priceByDate: [{ from: "12-29", to: "01-03", closed: true, note: "Me-guru 年末年始停駛" },
    ...MEGURU_HOLIDAY_MONDAYS.map(([, d]) => ({ from: d, to: d, closed: true as const, note: "週一是假日，Me-guru 改成這天停駛" }))],
  validity: { type: "calendar_days", days: 1 }, startTrigger: "first_use", coverage: [],
  transportCoverage: {
    rules: [{ operators: [MEGURU], modes: ["bus"], scope: { kind: "all_lines" }, certainty: "stated",
      evidence: [{ sourceId: "meguru", quote: "If you purchase a special One-Day Pass, you may ride just the Me~guru Bus an unlimited number of times for one day, as well as receiving discounts and other benefits at tourist facilities." }] }],
    exclusions: [],
  },
  purchaseNotes: { note: "週一停駛（週一是假日就照常行駛，改成假日後第一個平日停），12/29～1/3 停駛。沿線觀光設施當天出示有入場折扣（只記錄不算）。交通局的一日券、ドニチエコきっぷ也能搭 Me-guru。",
    evidence: [{ sourceId: "meguru", quote: "Every Monday (or the following day if Monday is a holiday), year-end and New Year's holidays(December 29th ~ January 3rd)" }] },
  purchaseChannels: [{ kind: "counter", name: "Me~guru 車內、Oasis 21 i Center、金山觀光案內所、交通局服務中心", obtain: "physical", note: "車上就能買",
    evidence: [{ sourceId: "meguru", quote: "In addition to being sold on Me~guru buses, Me~guru One-Day passes can be purchased at the stores and facilities below." }] }],
  provenance: { source_name: "名古屋市觀光官網 Me~guru 頁（機器翻譯英文）", source_url: MEGURU_URL, fetched_at: CHECKED, is_official: true },
  sources: [{ id: "meguru", tier: "terms", name: "Service Days / Fees / Purchase Locations｜Visit Nagoya", url: MEGURU_URL, fetched_at: CHECKED }],
  flags: [], groupName: "なごや観光ルートバス Me~guru", applicableArea: { cities: ["名古屋"] },
  rawTerms: "名古屋觀光路線巴士 Me~guru 一天無限搭（名古屋站、名古屋城、德川園、榮等景點循環）；週一停駛。",
});

// 名鐵全線 1DAY：名古屋鐵道電車全線一天。特別車（μSKY、μチケット座位）要另買特別車両券
export const MEITETSU_1DAY = PassSchema.parse({
  id: "pass_RAIL_NGO_MEITETSU1D", name: "名鉄電車全線1DAYフリーきっぷ", category: "transport", price: 3400,
  validity: { type: "calendar_days", days: 1 }, coverage: [],
  transportCoverage: {
    rules: [{ operators: [{ nameInTerms: "名古屋鉄道", aliases: ["名鉄", "名鉄電車", "Meitetsu"] }], modes: ["rail"], scope: { kind: "all_lines" }, certainty: "stated",
      evidence: [{ sourceId: "meitetsu", quote: "名鉄電車全線が１日乗車フリーのきっぷです。" }] }],
    exclusions: [{ nameInTerms: "特別車", kind: "surcharge", note: "特別車（指定座位車廂，含往中部機場的 μSKY）要另買特別車両券（ミューチケット）",
      evidence: [{ sourceId: "meitetsu", quote: "特別車の乗車には特別車両券が必要です。" }] }],
  },
  purchaseNotes: { note: "名鐵有站務員的車站（彌富、赤池除外）、名鐵名古屋站服務中心、藍色自動售票機都能買。出示可享名鐵集團設施入場折 ¥100 等優惠（只記錄不算）。",
    evidence: [{ sourceId: "meitetsu", quote: "名鉄出札係員配置駅（弥富駅、赤池駅を除く）および名鉄名古屋駅サービスセンター。 （青色の自動券売機でもお求めいただけます）" }] },
  purchaseChannels: [{ kind: "counter", name: "名鉄出札係員配置駅・名鉄名古屋駅サービスセンター", obtain: "physical", note: "也能用藍色自動售票機",
    evidence: [{ sourceId: "meitetsu", quote: "名鉄出札係員配置駅（弥富駅、赤池駅を除く）および名鉄名古屋駅サービスセンター。 （青色の自動券売機でもお求めいただけます）" }] }],
  provenance: { source_name: "名古屋鐵道官網（日文）", source_url: MEITETSU_URL, fetched_at: CHECKED, is_official: true },
  sources: [{ id: "meitetsu", tier: "terms", name: "名鉄電車全線1DAYフリーきっぷ｜名古屋鉄道", url: MEITETSU_URL, fetched_at: CHECKED }],
  flags: [], groupName: "名古屋鐵道", applicableArea: { cities: ["名古屋"] },
  rawTerms: "名鐵電車全線一天無限搭（含往中部機場、犬山）；特別車要另買特別車両券。",
});

// 濃飛 高山市內 2 日：官網只寫「高山市內所有路線巴士（Takayama City Line）」，沒列路線名或站。
// NAVITIME 的路線名對不到這個英文總稱，寫 all_lines 又會把新穗高線算進去（過度樂觀），所以用 map_area＝引擎當不確定
export const NOHI_TAKAYAMA_CITY_2DAY = PassSchema.parse({
  id: "pass_TRN_TKY_NOHI_CITY2", name: "Takayama City Two-Day Open Ticket", category: "transport", price: 1000,
  validity: { type: "consecutive_days", days: 2 }, coverage: [],
  transportCoverage: {
    rules: [{ operators: [{ nameInTerms: "Nohi Noriai Jidosha Co., Ltd.", aliases: ["濃飛乗合自動車", "濃飛バス"] }], modes: ["bus"],
      scope: { kind: "map_area", note: "高山市內路線巴士（Takayama City Line）；官網沒列路線與站" }, certainty: "unclear",
      certaintyNote: "官網只寫高山市內所有路線巴士，沒列是哪幾條線，我們沒辦法逐段判斷。",
      evidence: [{ sourceId: "nohi", quote: "Good for two day for unlimited rides on all Takayama City route buses. (Takayama City Line)" }] }],
    exclusions: [],
  },
  purchaseNotes: { note: "只在高山濃飛巴士中心售票處買。官網沒寫兩天是否要連續、從哪天起算。",
    evidence: [{ sourceId: "nohi", quote: "*Open tickets can be purchased at Ticket Office in Takayama Nohi Bus" }] },
  purchaseChannels: [{ kind: "counter", name: "Ticket Office in Takayama Nohi Bus Center", obtain: "physical", note: "高山站旁",
    evidence: [{ sourceId: "nohi", quote: "*Open tickets can be purchased at Ticket Office in Takayama Nohi Bus" }] }],
  provenance: { source_name: "濃飛巴士官網 Economical Tickets（英文）", source_url: NOHI_URL, fetched_at: CHECKED, is_official: true },
  sources: [{ id: "nohi", tier: "terms", name: "Economical Tickets｜濃飛乗合自動車株式会社", url: NOHI_URL, fetched_at: CHECKED }],
  flags: [], groupName: "濃飛巴士", applicableArea: { cities: ["高山"] },
  rawTerms: "高山市內濃飛路線巴士兩天無限搭；官網沒列是哪幾條線，比價時當不確定。",
});

export const NAGOYA_HANDWRITTEN: Pass[] = [NAGOYA_BUS_SUBWAY_1DAY, NAGOYA_DONICHI_ECO, NAGOYA_SUBWAY_24H, NAGOYA_BUS_1DAY, NAGOYA_MEGURU_1DAY, MEITETSU_1DAY];
export const TAKAYAMA_HANDWRITTEN: Pass[] = [NOHI_TAKAYAMA_CITY_2DAY];
