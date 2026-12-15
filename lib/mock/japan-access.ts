import type { Access, Provenance } from "../types/schema";

/**
 * 日本景點與交通大站的「到達路線」（契約 v3.29，決定 65）。
 * 只在 NAVITIME 額度用完時才會被用到（lib/transport/access.ts），平常不看。
 *
 * 資料規則（為什麼這樣寫）：
 *  - 只收官網「交通」頁寫得出來的：業者、路線、下車站。官網沒寫的欄位就不寫，不用常識補（規則 3：寧缺勿猜）
 *  - 官網只寫路線名、沒寫業者的（例：東京鐵塔寫「大江戸線」），業者是從路線名推的，註解標「推」
 *  - lineName 沒寫就留空：兩端 lineName 都有且一樣才算同一條線，沒寫會被當成要轉車（保守）
 *  - 官網沒寫清楚、頁面抓不到的景點（USJ、摩周丸、大沼、洞爺湖、有珠山、登別熊牧場等）不放，照舊當「查不到」
 *  - 不存任何 NAVITIME 結果（NAVITIME 條款不准）
 * 原文存 Mac scripts/private/sources/ 【F8 日本到達路線】開頭的檔（gitignored）
 */
const FETCHED = "2026-12-10T08:00:00Z";

function p(name: string, url: string): Provenance {
  return { source_name: name, source_url: url, fetched_at: FETCHED, is_official: true };
}

function a(
  mode: Access["mode"], operatorName: string, lineName: string | undefined, station: string,
  sourceName: string, url: string,
): Access {
  return { mode, operatorName, ...(lineName ? { lineName } : {}), station: { name: station }, provenance: p(sourceName, url) };
}

const SKYTREE = ["東京晴空塔 官網 交通", "https://www.tokyo-skytree.jp/access/public-transport/"] as const;
const TOKYOTOWER = ["東京鐵塔 官網 交通", "https://www.tokyotower.co.jp/access/"] as const;
const TEAMLAB = ["teamLab Planets 官網", "https://www.teamlab.art/e/planets/"] as const;
const OSAKACASTLE = ["大阪城公園 官網 交通", "https://www.osakacastle.net/access/"] as const;
const UMEDASKY = ["梅田藍天大廈 官網", "https://www.skybldg.co.jp/en/observatory/"] as const;
const MOIWA_BUS = ["藻岩山纜車 官網 交通（地下鐵／巴士）", "https://mt-moiwa.jp/access/bus/"] as const;
const MOIWA_TRAM = ["藻岩山纜車 官網 交通（市電／接駁巴士）", "https://mt-moiwa.jp/access/shuttlebus-tram/"] as const;
const TVTOWER = ["札幌電視塔 官網 交通", "https://www.tv-tower.co.jp/access.html"] as const;
const TOKEIDAI = ["札幌市時計台 官網 交通", "https://sapporoshi-tokeidai.jp/access/"] as const;
const SHIROI = ["白色戀人公園 官網 交通", "https://www.shiroikoibitopark.jp/park-guide/access.html"] as const;
const FURU = ["定山溪 ふる川 官網 交通", "https://www.yado-furu.com/access/#bus"] as const;
const MILIONE = ["定山溪 萬世閣 官網 交通", "https://www.milione.jp/access/"] as const;
const HOHEIKYO = ["豐平峽溫泉 官網 交通", "https://hoheikyo.co.jp/access/"] as const;
const OTARU = ["小樽運河遊船 官網 交通", "https://otaru.cc/access/"] as const;
const TENGU = ["小樽天狗山纜車 官網 交通", "https://tenguyama.ckk.chuo-bus.co.jp/access/"] as const;
const ASAHIYAMA = ["旭山動物園 官網 交通", "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d053767.html"] as const;
const HKD_ROPEWAY = ["函館山纜車 官網 交通", "https://334.co.jp/access/"] as const;
const GORYOKAKU = ["五稜郭塔 官網 交通", "https://www.goryokaku-tower.co.jp/access/"] as const;
const HKD_ART = ["北海道立函館美術館 官網 交通", "https://artmuseum.pref.hokkaido.lg.jp/hbj/guide/access"] as const;
const KOKAIDO = ["舊函館區公會堂 官網 交通", "https://hakodate-kokaido.jp/#enter"] as const;
const HKD_ECO = ["函館市熱帶植物園 官網 交通", "https://hako-eco.com/access"] as const;

export const JAPAN_ACCESS: Record<string, Access[]> = {
  // ---- 東京 ----
  attr_TYO_001: [
    a("rail", "東武鉄道", "スカイツリーライン", "とうきょうスカイツリー駅", ...SKYTREE),
    a("subway", "東京メトロ", "半蔵門線", "押上（スカイツリー前）駅", ...SKYTREE),
  ],
  // 東京鐵塔官網只寫路線名、沒寫業者：大江戸線、三田線、浅草線是都營（推），日比谷線是東京メトロ（推）
  attr_TYO_002: [
    a("subway", "都營地下鉄", "大江戸線", "赤羽橋駅", ...TOKYOTOWER),
    a("subway", "東京メトロ", "日比谷線", "神谷町駅", ...TOKYOTOWER),
    a("subway", "都營地下鉄", "三田線", "御成門駅", ...TOKYOTOWER),
  ],
  attr_TYO_003: [
    a("monorail", "ゆりかもめ", "ゆりかもめ", "新豊洲駅", ...TEAMLAB),
    a("subway", "東京メトロ", "有楽町線", "豊洲駅", ...TEAMLAB),
  ],
  // ---- 大阪（USJ 官網抓不到交通頁，不放）----
  attr_OSA_002: [
    a("subway", "Osaka Metro", "谷町線", "谷町四丁目駅", ...OSAKACASTLE),
    a("rail", "JR西日本", "大阪環状線", "大阪城公園駅", ...OSAKACASTLE),
    a("subway", "Osaka Metro", "中央線", "森ノ宮駅", ...OSAKACASTLE),
    a("rail", "京阪電気鉄道", undefined, "天満橋駅", ...OSAKACASTLE),
  ],
  attr_OSA_003: [
    a("subway", "Osaka Metro", "御堂筋線", "梅田駅", ...UMEDASKY),
    a("rail", "JR西日本", undefined, "大阪駅", ...UMEDASKY),
    a("rail", "阪急電鉄", undefined, "大阪梅田駅", ...UMEDASKY),
  ],
  // ---- 北海道：札幌 ----
  // 市電是札幌市交通局（官網只寫「市電」，推）
  attr_SPK_001: [
    a("tram", "札幌市電", "市電", "ロープウェイ入口", ...MOIWA_TRAM),
    a("bus", "JR北海道バス", "ロープウェイ線［循環円11］", "もいわ山ロープウェイ", ...MOIWA_BUS),
  ],
  // 大通駅：電視塔官網沒寫線名，時計台官網寫南北線、東西線、東豊線都到，業者札幌市営地下鉄（電視塔官網）
  attr_SPK_002: [
    a("subway", "札幌市営地下鉄", "南北線", "大通駅", ...TOKEIDAI),
    a("subway", "札幌市営地下鉄", "東西線", "大通駅", ...TOKEIDAI),
    a("subway", "札幌市営地下鉄", "東豊線", "大通駅", ...TOKEIDAI),
    a("rail", "JR北海道", undefined, "札幌駅", ...TVTOWER),
  ],
  attr_SPK_004: [
    a("subway", "札幌市営地下鉄", "南北線", "大通駅", ...TOKEIDAI),
    a("subway", "札幌市営地下鉄", "東西線", "大通駅", ...TOKEIDAI),
    a("subway", "札幌市営地下鉄", "東豊線", "大通駅", ...TOKEIDAI),
    a("rail", "JR北海道", undefined, "札幌駅", ...TOKEIDAI),
  ],
  // 官網寫「地下鉄東西線宮の沢駅」，沒寫業者（札幌市営，推）
  attr_SPK_005: [
    a("subway", "札幌市営地下鉄", "東西線", "宮の沢駅", ...SHIROI),
  ],
  attr_SPK_003: [
    a("bus", "じょうてつバス", "定山渓温泉行", "定山渓「湯の町」", ...FURU),
  ],
  attr_SPK_006: [
    a("bus", "じょうてつバス", "定山渓温泉行", "定山渓", ...MILIONE),
  ],
  attr_SPK_008: [
    a("bus", "じょうてつバス", "12H 豊平峡温泉行", "豊平峡温泉", ...HOHEIKYO),
  ],
  // ---- 北海道：小樽、旭川 ----
  attr_OTR_001: [
    a("rail", "JR北海道", undefined, "小樽駅", ...OTARU),
  ],
  // 天狗山線是小樽市內巴士，業者官網只寫「相關公司 北海道中央バス」（推）
  attr_OTR_002: [
    a("bus", "北海道中央バス", "天狗山ロープウエイ線", "ロープウエイ山麓駅", ...TENGU),
  ],
  attr_AKJ_001: [
    a("bus", "旭川電気軌道", "旭山動物園線41・47番線", "旭山動物園", ...ASAHIYAMA),
  ],
  // ---- 北海道：函館（摩周丸官網交通頁抓不到，不放）----
  // 函館市電官網寫「市電」，業者函館市企業局交通部（函館山官網），路線名只寫「市電」
  attr_HKD_001: [
    a("bus", "函館バス", "西部地区循環バス 元町ベイエリア周遊号", "函館山ロープウェイ山麓駅", ...HKD_ROPEWAY),
  ],
  attr_HKD_002: [
    a("tram", "函館市電", "市電", "五稜郭公園前", ...GORYOKAKU),
    a("bus", "函館バス", undefined, "五稜郭公園入口", ...GORYOKAKU),
  ],
  attr_HKD_004: [
    a("tram", "函館市電", "市電", "五稜郭公園前", ...HKD_ART),
    a("bus", "函館バス", undefined, "五稜郭公園入口", ...HKD_ART),
  ],
  attr_HKD_005: [
    a("tram", "函館市電", "市電", "末広町", ...KOKAIDO),
    a("bus", "函館バス", undefined, "公会堂前", ...KOKAIDO),
  ],
  attr_HKD_006: [
    a("bus", "函館バス", "96系統", "熱帯植物園前", ...HKD_ECO),
    a("tram", "函館市電", "市電", "湯の川", ...HKD_ECO),
  ],
};

/** 交通大站的到達路線（hub.access、hubs[].access）。哪幾條線從這站出發，官網寫得出來的才放 */
export const JAPAN_HUB_ACCESS: Record<string, Access[]> = {
  札幌站: [
    a("subway", "札幌市営地下鉄", "南北線", "さっぽろ駅", ...MOIWA_BUS),
    a("bus", "じょうてつバス", "定山渓温泉行", "札幌駅", ...MILIONE),
    a("rail", "JR北海道", undefined, "札幌駅", ...TOKEIDAI),
  ],
  函館站: [
    a("tram", "函館市電", "市電", "函館駅前", ...GORYOKAKU),
    a("bus", "函館バス", undefined, "函館駅前", ...GORYOKAKU),
  ],
};
