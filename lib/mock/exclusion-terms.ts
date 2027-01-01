import type { Pass } from "../types/schema";

/**
 * 「不能搭」「要另付費」的路線資料寫法（2026-12-30 重看 117 張盲讀時補的；日本以外 2026-12-31 用正式站實查後補）。
 *
 * 為什麼要有：引擎看排除項目時，是拿條款原名去比路線資料的「業者＋路線名」。
 * 日本通票多半讀英文條款（Limited Express、Keishin Line），路線資料 NAVITIME 回的卻是日文車名（はるか、京阪京津線），
 * 比不到就等於沒寫：¥3,000 的 JR 關西 Mini Pass 把要另買特急券的はるか算成免費。
 *
 * 為什麼另開一張對照表、不改讀條款產生的檔：理由同 geo-scopes.ts（重讀會蓋掉；讀條款的 AI 不判斷「這是不是同一個東西」，規則 4）。
 *
 * 怎麼寫：
 *  - 寫路線資料會出現的字，一個車名一筆，不寫描述句
 *  - 「特急」兩個字只有在那家公司的特急全部要加錢時才能單獨用（JR、近鐵）。阪急、京阪、南海、京王、京成的特急有免費的，
 *    一張票含好幾家時要寫成「業者＋特急」或只寫車名，不然會把免費的車也擋掉
 *  - 同一班車有免費車廂的不列（南海サザン有自由席、京阪 Premium Car 只是其中一節），條款說的是指定席要加錢
 */
interface TermFix {
  /** 條款原本那一筆排除的名稱，補的字沿用它的種類、說明與引文。條款有寫、讀的時候漏掉的，改給 missing */
  base?: string;
  missing?: Pick<NonNullable<Pass["transportCoverage"]>["exclusions"][number], "kind" | "note" | "evidence" | "fee">;
  terms: string[];
}

const KINTETSU_TRAINS = ["ひのとり", "しまかぜ", "アーバンライナー", "伊勢志摩ライナー", "あをによし", "さくらライナー", "青の交響曲", "ビスタカー"];
const JR_WEST_TRAINS = ["はるか", "くろしお", "サンダーバード", "こうのとり", "きのさき", "はしだて", "まいづる", "はくと", "はまかぜ", "らくラク", "まほろば", "サンライズ"];
// 不單獨列「湘南」：會擋到免費的湘南新宿ライン
const JR_EAST_TRAINS = ["成田エクスプレス", "あずさ", "かいじ", "富士回遊", "はちおうじ", "おうめ", "ひたち", "ときわ", "踊り子", "特急湘南", "わかしお", "さざなみ", "しおさい", "あかぎ", "草津・四万", "きぬがわ", "サンライズ", "新幹線"];
const ROMANCECAR = ["ロマンスカー", "小田急電鉄特急", "はこね", "さがみ", "えのしま", "モーニングウェイ", "ホームウェイ", "ふじさん", "小田急小田原線特急", "小田急江ノ島線特急", "小田急多摩線特急"];
/** 路線資料把沒有車名的特急寫成「線名＋特急」（2026-12-31 實查「近鉄京都線特急」），「近鉄特急」四個字比不到，要一條線一筆 */
const lineExpress = (prefix: string, lines: string[]) => lines.map(l => `${prefix}${l}線特急`);
const KINTETSU_EXPRESS = lineExpress("近鉄", ["京都", "奈良", "難波", "大阪", "橿原", "南大阪", "吉野", "名古屋", "山田", "鳥羽", "志摩", "湯の山"]);
/** 近鐵、南海、京阪的全車指定席列車。阪急沒有全車要加錢的車 */
const KANSAI_RESERVED = ["近畿日本鉄道特急", "近鉄特急", ...KINTETSU_EXPRESS, ...KINTETSU_TRAINS, "ラピート", "こうや", "りんかん", "天空", "泉北ライナー", "京阪電気鉄道ライナー", "京阪ライナー"];
/** 京阪三個版本的條款引文：範圍圖或票頁寫「能搭哪些線」的那一句 */
const KEIHAN_QUOTE: Record<string, string> = {
  khmap_k: "Only major stations shown. Holders of this pass can use any station on the available lines.",
  khmap_ko: "Only major stations shown. Holders of this pass can use any station on the available lines.",
  khosaka: "Keihan Main Line (Otsu Line not included), Uji Line,",
};
const TOKAIDO_SHINKANSEN = ["東海道新幹線", "のぞみ", "ひかり", "こだま"];
const WAKUWAKU_BUSES: TermFix = {
  base: "高速バス、特急バス、快速バス、九州横断バス、空港リムジンバス、定期観光バス、阿蘇火口線",
  terms: ["高速バス", "特急バス", "快速バス", "九州横断バス", "リムジンバス", "定期観光バス", "阿蘇火口線"],
};

/** 起訖都在東武的特急。條款只收跟 JR 直通的日光、きぬがわ、スペーシアきぬがわ。「きぬ」不能列：會一起擋到能搭的「きぬがわ」 */
const TOBU_OWN = ["けごん", "リバティ", "スペーシアX", "東武日光線特急", "東武鬼怒川線特急"];
/** 栗橋～下今市只能搭直通特急；站清單分不出車種，用車種擋。下今市以後的急行也會一起擋掉，寧可少算 */
const TOBU_LOCAL = ["東武日光線急行", "東武日光線区間急行", "東武日光線快速", "東武日光線区間快速"];

/**
 * 法國國鐵的長途車（TGV、Intercités）。Google 的路線名多半只有起訖站（「Paris - Lille」），看不出是 TGV，
 * 但業者看得出來：長途車寫「SNCF Voyageurs」，跨國 TGV 寫「SNCF / SNCF / Deutsche Bahn」，區域車寫「TER 某某」（2026-12-31 實查）。
 * 「SNCF /」連斜線一起比，才不會擋到只寫 SNCF 的區域車。有的 Intercités 只建議訂位，分不出來，一律照上限 €20 算
 */
const SNCF_LONG_DISTANCE: TermFix = { base: "TGV INOUI", terms: ["TGV", "SNCF Voyageurs", "SNCF /"] };
/** Google 只寫 InterCity 的車名、不寫 IC。只列實際查到、確定是 InterCity 的；沒列到的會少算一次訂位費（€2.6） */
const HU_INTERCITY: TermFix = { base: "Intercity", terms: ["NYÍRSÉG", "TOKAJ", "BÉKÉS", "NAPFÉNY", "TÓPART"] };
/** Eurocity Direct 跟 Intercity Direct 在條款裡是同一條（ICD/ECD），Google 寫在路線名最後：「… ECD9500」 */
const NL_DIRECT: TermFix = { base: "Intercity Direct", terms: ["ECD"] };
/** 歐洲之星：Google 把公司名寫成簡體。業者欄同時寫到比利時國鐵時，不擋會被當成國鐵的車（2027-01-01） */
const EUROSTAR: TermFix = { base: "Eurostar", terms: ["欧洲之星", "歐洲之星"] };
/** 慕尼黑市區票：條款只寫地鐵、電車、公車、郊區火車。ICE、IC 也停 Pasing、München Ost，兩站都在市區站表上，不擋會算成免費 */
const MUNICH_LONG_DISTANCE: TermFix = {
  missing: { kind: "not_covered", note: "只含市區交通與區域火車，ICE、IC 等長途車不能搭", evidence: [{ sourceId: "mp", quote: "explore the city by metro, tram, bus and suburban train" }] },
  terms: ["DB Fernverkehr"],
};
const forEach = (ids: string[], fixes: TermFix[]) => Object.fromEntries(ids.map(id => [id, fixes]));
const numbered = (prefix: string, versions: (string | number)[]) => versions.map(v => `${prefix}${v}`);

const FIXES: Record<string, TermFix[]> = {
  // ---- 日本以外（2026-12-31 用正式站查歐洲、韓國、香港的實際回傳）。首爾、釜山、維也納、布達佩斯、巴塞隆納的寫法本來就對得上，不用補 ----
  // Google 的路線名是中文；羅湖、落馬洲不能到，是看車站不是看車名，寫在 geo-scopes.ts
  pass_TRN_HKG_MTRDAY: [{ base: "Airport Express", terms: ["機場快綫"] }],
  // 機場巴士的路線名是起訖站（「VENEZIA - Aeroporto MARCO POLO」），沒有 AEROBUS 這個字
  ...forEach(numbered("pass_TRN_VCE_", ["1D", "2D", "3D", "7D"]), [{ base: "AEROBUS", terms: ["Aeroporto"] }]),
  ...forEach(["pass_TRN_MUC_MVVDAY", "pass_TRN_MUC_MVVWEEK", ...numbered("pass_TRN_MUC_MC", [1, 2, 3, 4, 5]), ...numbered("pass_ATT_MUC_CP", [1, 2, 3, 4, 5])], [MUNICH_LONG_DISTANCE]),
  // 布拉格遊客通票含機場快線，不在這裡
  ...forEach(["pass_TRN_PRG_PID24", "pass_TRN_PRG_PID72"], [{ base: "Airport express AE", terms: ["Airport Express"] }]),
  ...forEach(numbered("pass_RAIL_IR_FR", [3, 4, 5, 6, 7, 8]), [SNCF_LONG_DISTANCE]),
  ...forEach(numbered("pass_RAIL_IR_HU", [3, 4, 5, 6, 8]), [HU_INTERCITY]),
  ...forEach(numbered("pass_RAIL_IR_BNL", [3, 4, 5, 6, 8]), [NL_DIRECT, EUROSTAR]),
  // GPX＝GoldenPass Express 的代號。匈牙利的 InterCity 不能沿用全歐票那筆 Intercity：那是義大利、西班牙的 €6.5，匈牙利是 €2.6
  ...forEach(numbered("pass_RAIL_IR_GL", ["4", "5", "7", "15C"]), [SNCF_LONG_DISTANCE, NL_DIRECT, EUROSTAR, { base: "Golden Pass", terms: ["GPX"] },
    { missing: { kind: "surcharge", fee: 2.6, note: "匈牙利 InterCity 必須訂位，二等 €1.70～2.60（照上限算）", evidence: [{ sourceId: "ir_fees", quote: "Intercity (IC)\n2nd class: €1,70 – €2,60\n1st class: €3 – €5\nReservation mandatory" }] }, terms: HU_INTERCITY.terms }]),
  ...Object.fromEntries(["pass_RAIL_JRE_PASS5", "pass_RAIL_JRE_PASS10"].map(id => [id, [
    { base: "Tobu limited express trains that both begin and end at Tobu Railway stations", terms: TOBU_OWN },
  ]])),
  pass_RAIL_JRE_SHKD: [{ base: "Limited express trains that depart from or terminate at TOBU RAILWAY stations", terms: [...TOBU_OWN, ...TOBU_LOCAL] }],
  // JR 西日本、京阪的票頁：特急、ライナー要另外付費，サンライズ、銀河、はなあかり不能搭
  pass_TRN_KSI_ONEKYOTO: [
    { missing: { kind: "surcharge", note: "JR 特急要另買特急券，京阪ライナー要另買座位券（JR 西日本、京阪的票頁寫明）", evidence: [{ sourceId: "onekansai", quote: "ＪＲ西日本（大阪～京都、京都～宇治、京都～嵯峨嵐山、大阪～京橋、新大阪～JR野江）" }] },
      terms: [...JR_WEST_TRAINS, "WESTEXPRESS銀河", "はなあかり", "京阪電気鉄道ライナー", "京阪ライナー"] },
  ],
  // ---- 大範圍 ----
  // 條款：連自由席都不能搭，要另付車資與特急費（或另買專用券）。Hikari、Kodama、Sakura 含在票裡，不列
  // 函館旅遊護照：只含普通、快速，特急要另買特急券。路線資料只給車名「北斗」（2026-12-31 補站清單後才會對到）
  pass_TRN_HKD_PASSPORT1: [{ base: "特急列車", terms: ["北斗", "函館本線特急"] }, { base: "北海道新幹線", terms: ["はやぶさ", "はやて"] }],
  pass_RAIL_JRP7: [{ base: "NOZOMI and MIZUHO", terms: ["のぞみ", "みずほ"] }],
  // 東海道新幹線整條不能搭；京都、新大阪又都在在來線的站清單上，不擋的話京都→新大阪搭新幹線會算成免費
  pass_RAIL_TAKAYAMA_HOKURIKU: [{ base: "The Tokaido Shinkansen between Kyoto – Shin-Osaka station", terms: ["東海道新幹線", "のぞみ", "ひかり", "こだま"] }],
  // 北海道新幹線只有はやぶさ、はやて。路線資料只給車名「はやぶさ」，2026-12-31 用 NAVITIME 查過
  ...Object.fromEntries(["pass_RAIL_HOKKAIDO5", "pass_RAIL_HOKKAIDO7", "pass_RAIL_HOKKAIDO10"].map(id => [id, [
    { base: "Hokkaido Shinkansen", terms: ["北海道新幹線", "はやぶさ", "はやて"] },
  ]])),
  // 東京～大宮只有這兩種車要另買特急券；やまびこ、とき、あさま含在票裡，不列
  pass_RAIL_JRW_ARCH7: [{ base: "HAYABUSA", terms: ["はやぶさ"] }, { base: "KOMACHI", terms: ["こまち"] }],
  // 站清單補齊之後（route-scopes.ts，2026-12-31）名古屋～新大阪、三島～靜岡會被新幹線對到，條款只含在來線，要一起擋
  pass_RAIL_FUJI_SHIZUOKA: [{ base: "Tokaido Shinkansen", terms: TOKAIDO_SHINKANSEN }, { base: "Sleeper Trains", terms: ["サンライズ"] }],
  pass_RAIL_ISE_KUMANO: [{ missing: { kind: "not_covered", note: "條款只列在來線與伊勢鐵道，新幹線不含", evidence: [{ sourceId: "ikw_page", quote: "Non-reserved seating on JR, Ise Tetsudo limited express, express, rapid, and local trains" }] }, terms: [...TOKAIDO_SHINKANSEN, "新幹線", "みずほ", "さくら"] }],
  // 東京廣域：綠色車廂要另付費；サフィール踊り子全車都是綠色車廂，熱海、伊東算進範圍後要擋（2026-12-31）
  pass_RAIL_TYO_JRWIDE3: [{ base: "Green Car or GranClass", terms: ["サフィール"] },
    { base: "limited express trains that depart from or terminate at TOBU RAILWAY stations", terms: [...TOBU_OWN, ...TOBU_LOCAL] }],
  // ---- 關西 ----
  // 京阪的特急不用加錢，全車要買座位的只有ライナー；條款沒寫，保守算自付
  ...Object.fromEntries([["pass_TRN_KYO_KHK1", "khmap_k"], ["pass_TRN_KYO_KHK24", "khmap_k"], ["pass_TRN_KSI_KHKO1", "khmap_ko"], ["pass_TRN_KSI_KHKO24", "khmap_ko"], ["pass_TRN_KSI_KHOM1", "khosaka"]].map(([id, sourceId]) => [id, [
    { missing: { kind: "surcharge" as const, note: "條款沒寫全車指定席的ライナー能不能搭，保守算自付", evidence: [{ sourceId, quote: KEIHAN_QUOTE[sourceId] }] }, terms: ["京阪電気鉄道ライナー", "京阪ライナー"] },
  ]])),
  pass_RAIL_KSI_JRMINI: [{ base: "Limited Express", terms: ["特急", ...JR_WEST_TRAINS] }],
  ...Object.fromEntries(["pass_TRN_KSI_KRP1", "pass_TRN_KSI_KRP2", "pass_TRN_KSI_KRP5", "pass_TRN_KSI_KRP5P"].map(id => [id, [
    { base: "Limited Express", terms: ["特急", ...KINTETSU_TRAINS] },
  ]])),
  ...Object.fromEntries(["pass_TRN_KSI_LITE2", "pass_TRN_KSI_LITE3"].map(id => [id, [
    { base: "express reserved-seat trains", terms: KANSAI_RESERVED },
    { base: "Keishin Line and Ishiyama-sakamoto Line", terms: ["京津線", "石山坂本線", "大津線"] },
    // 吉野線壺阪山以南、大阪線青山町以東是「半條線」，這裡擋不了；那兩段離大阪京都奈良超過 30 公里，由規則 4.20 擋
    { base: "Yoshino Line south of Tsubosakayama, Domyoji Line, Tawaramoto Line, Osaka Line east of Aoyamacho, and the Nishi-Shigi Cable Line", terms: ["道明寺線", "田原本線", "西信貴"] },
  ]])),
  ...Object.fromEntries(["pass_ATT_OSA_AMAZING1", "pass_ATT_OSA_AMAZING2"].map(id => [id, [{ base: "express reserved-seat trains", terms: KANSAI_RESERVED }]])),
  pass_ATT_OSA_AMAZINGKIX: [{ base: "reserved-seat limited express trains", terms: KANSAI_RESERVED }],
  // ---- 名古屋 ----
  // 名鐵一般特急有免費的車廂，不能寫「特急」；全車都是特別車的只有ミュースカイ（2026-12-31 實查「名鉄常滑線ミュースカイ」）
  pass_RAIL_NGO_MEITETSU1D: [{ base: "特別車", terms: ["ミュースカイ"] }],
  // ---- 東京、箱根、鎌倉、河口湖 ----
  ...Object.fromEntries(["pass_TRN_HKN_FREE_SJK2", "pass_TRN_HKN_FREE_SJK3", "pass_TRN_HKN_FREE_ODW2", "pass_TRN_HKN_FREE_ODW3", "pass_TRN_HKN_KAMAKURA3", "pass_TRN_KMK_ENO_FJS", "pass_TRN_KMK_ENO_SJK"].map(id => [id, [
    { base: "Limited Express Romancecar", terms: ROMANCECAR },
  ]])),
  pass_TRN_TYO_GREATER5D: [{
    missing: { kind: "surcharge", note: "收費特急、對號座列車要另買特急票或對號座票",
      evidence: [{ sourceId: "gtp", quote: "如搭乘收費特急列車或對號座列車時，請另行購買特急車票或對號座票。" }] },
    terms: [...ROMANCECAR, "スカイライナー", "モーニングライナー", "イブニングライナー", "京王ライナー", "Mt.TAKAO", "ウィング",
      // 西武、東武照近鐵實查到的「線名＋特急」寫法補，這兩家的特急全部要加錢；沒有實查過
      ...lineExpress("西武", ["池袋", "新宿", "秩父"]), ...lineExpress("東武", ["伊勢崎", "日光", "鬼怒川", "東上"]), "東武スカイツリーライン特急",
      "西武鉄道特急", "小江戸", "ちちぶ", "むさし", "S-TRAIN", "拝島ライナー", "東武鉄道特急", "スペーシア", "リバティ", "りょうもう", "けごん", "きぬ",
      "スカイツリーライナー", "アーバンパークライナー", "TJライナー", "THライナー"],
  }],
  pass_RAIL_TYO_TOKUNAI: [{ missing: { kind: "not_covered", note: "只含普通、快速列車的普通車自由席，特急與新幹線不能搭", evidence: [{ sourceId: "tokunai", quote: "using non-reserved seats in ordinary cars of ordinary trains (including rapid trains)" }] }, terms: ["特急", ...JR_EAST_TRAINS] }],
  // 都營淺草線直通的京急、京成「特急」不用加錢，所以這張不能單獨寫「特急」
  pass_TRN_TYO_TOKYOFREE: [{ missing: { kind: "not_covered", note: "JR 只含普通車自由席，特急與新幹線不能搭", evidence: [{ sourceId: "jrfree", quote: "non-reserved seats in ordinary cars of ordinary trains (including rapid trains)" }] }, terms: ["JR東日本特急", ...JR_EAST_TRAINS] }],
  pass_TRN_KGC_FUJIHAKONE: [
    { base: "Limited Express Romancecar", terms: ROMANCECAR },
    // 富士急全線對得到之後（route-scopes.ts），特急也會被算成免費；條款沒寫，理由同下一張
    { missing: { kind: "surcharge", note: "條款只寫富士急電車全線，特急要另買特急券", evidence: [{ sourceId: "fujihakone", quote: "Entire Fujikyu Railway (Otsuki Sta.‒Kawaguchiko Sta.)" }] }, terms: ["フジサン特急", "富士山ビュー特急", "富士回遊"] },
  ],
  pass_TRN_KGC_RAILBUS2: [{ base: "Highway Bus, Fujiyoshida City Community Bus (Town Sneaker), Umagaeshi Bus, and Mt.Fuji Climbing Bus", terms: ["高速バス", "タウンスニーカー", "馬返し", "富士登山バス", "富士スバルライン"] },
    // 2026-12-30 業者名補了「富士山麓電気鉄道」之後才對得到電車；特急券要另買（富士急行線官方公告：特急券は別途）
    { missing: { kind: "surcharge", note: "條款只寫不限次數搭車，特急要另買特急券", evidence: [{ sourceId: "fujikyurb", quote: "Unlimited rides for 2 days on all Fujikyuko lines and buses in the Mt. Fuji / Fuji Five Lakes area." }] }, terms: ["フジサン特急", "富士山ビュー特急", "富士回遊"] }],
  // ---- 福岡 ----
  // 名字比對分不出「にちりんシーガイア」（條款說可以搭），會一起當自付。寧可少算：同一段有ソニック，含在票裡，引擎會挑它
  ...Object.fromEntries(["pass_RAIL_JRKYUSHU_NORTH3", "pass_RAIL_JRKYUSHU_NORTH5"].map(id => [id, [
    { base: "NICHIRIN", terms: ["にちりん"] },
  ]])),
  // ---- 熊本 ----
  pass_RAIL_KYU_S3: [
    { base: "SONIC", terms: ["ソニック"] },
    // 「かもめ」也擋得到「リレーかもめ」，「ゆふ」也擋得到「ゆふいんの森」
    { base: 'Nishi Kyushu Shinkansen "KAMOME"', terms: ["かもめ"] },
    { base: "MIDORI", terms: ["みどり"] },
    { base: "HUIS TEN BOSCH", terms: ["ハウステンボス"] },
    { base: "KASASAGI", terms: ["かささぎ"] },
    { base: "TWO STARS 4047", terms: ["ふたつ星"] },
    { base: "YUFU", terms: ["ゆふ"] },
  ],
  pass_TRN_KMJ_WK1: [WAKUWAKU_BUSES],
  pass_TRN_KMJ_WKKEN: [WAKUWAKU_BUSES],
};

/** 對照表上每一筆。驗收題用它檢查每一個字都真的補上去了 */
export const EXCLUSION_TERM_FIXES = () => Object.entries(FIXES).flatMap(([passId, fixes]) => fixes.flatMap(f => f.terms.map(term => ({ passId, term }))));

/** 把路線資料的寫法補進排除清單。原本那一筆找不到（票重讀過、改了寫法）就整張不套，記進 problems（驗收題會擋） */
export function applyExclusionTerms(passes: Pass[]): { passes: Pass[]; problems: string[] } {
  const problems: string[] = [];
  const out = passes.map(pass => {
    const fixes = FIXES[pass.id];
    const tc = pass.transportCoverage;
    if (!fixes || !tc) return pass;
    const lost = fixes.filter(f => f.base !== undefined && !tc.exclusions.some(e => e.nameInTerms === f.base));
    if (lost.length) { problems.push(...lost.map(f => `${pass.id} 找不到排除「${f.base}」（票重讀過？請對一下 lib/mock/exclusion-terms.ts）`)); return pass; }
    const added = fixes.flatMap(f => {
      const from = f.missing ?? tc.exclusions.find(e => e.nameInTerms === f.base)!;
      return f.terms.map(term => ({ ...from, nameInTerms: term }));
    });
    return { ...pass, transportCoverage: { ...tc, exclusions: [...tc.exclusions, ...added] } };
  });
  return { passes: out, problems };
}
