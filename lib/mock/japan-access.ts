import type { Access, Provenance } from "../types/schema";
import { ACCESS_COORDS } from "./access-coords";
import { GRUTTO_ACCESS_ROWS } from "./tokyo-grutto-access";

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
  // 下車站座標從國土交通省公開資料對出來（access-coords.ts，產生的檔）；對不到的不寫，那段照舊算不確定
  const c = ACCESS_COORDS[`${operatorName}|${station}`];
  return {
    mode, operatorName, ...(lineName ? { lineName } : {}),
    station: { name: station, ...(c ? { lat: c[0], lng: c[1] } : {}) },
    provenance: p(sourceName, url),
  };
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

const HKD_MASHU = ["摩周丸 官網 交通", "https://mashumaru.com/?%e4%ba%a4%e9%80%9a,17"] as const;
// ---- 關西（2026-12-16 補）----
const USJ = ["日本環球影城 官網 交通（電車）", "https://www.usj.co.jp/web/ja/jp/access/train"] as const;
const TSUTENKAKU = ["通天閣 官網 交通", "https://www.tsutenkaku.co.jp/access/index.html"] as const;
const HARUKAS = ["阿倍野 HARUKAS 300 官網 交通", "https://www.abenoharukas-300.jp/access.html"] as const;
const SHITENNOJI = ["四天王寺 官網 交通", "https://www.shitennoji.or.jp/access.html"] as const;
const TOMBORI = ["一本松海運 乘船處交通（太左衛門橋船着場）", "https://www.ipponmatsu.co.jp/map/?id=anker03"] as const;
const NIJO = ["二條城 官網 交通（圖）", "https://nijo-jocastle.city.kyoto.lg.jp/access/"] as const;
const SANJUSAN = ["三十三間堂 官網 交通", "https://www.sanjusangendo.jp/visit/#access"] as const;
const KINKAKU = ["金閣寺 官網 交通", "https://www.shokoku-ji.jp/kinkakuji/access/"] as const;
const GINKAKU = ["銀閣寺 官網 交通", "https://www.shokoku-ji.jp/ginkakuji/access/"] as const;
const TENRYUJI = ["天龍寺 官網 交通", "https://www.tenryuji.com/visit/"] as const;
const KYOTOTOWER = ["京都塔 官網", "https://www.kyoto-tower.jp/"] as const;
const KRM = ["京都鐵道博物館 官網 交通", "https://www.kyotorailwaymuseum.jp/about/info/#access"] as const;
const TODAIJI = ["東大寺 官網 交通（英文）", "https://www.todaiji.or.jp/en/access/"] as const;
const PORTTOWER = ["神戶港塔 官網 交通", "https://www.kobe-port-tower.com/"] as const;
// ---- 名古屋、高山、奧飛驒（2026-12-16 補）----
const NAGOYAJO = ["名古屋城 官網 交通", "https://www.nagoyajo.city.nagoya.jp/"] as const;
const NAGOYAAQUA = ["名古屋港水族館 官網 交通", "https://nagoyaaqua.jp/access/"] as const;
const SCMAGLEV = ["磁浮鐵道館 官網 交通", "https://museum.jr-central.co.jp/access/"] as const;
const HIGASHIYAMA = ["東山動植物園 官網 交通", "https://www.higashiyama.city.nagoya.jp/01_annai/01_02koutsu"] as const;
const MIRAI = ["中部電力 MIRAI TOWER 官網 交通", "https://www.nagoya-tv-tower.co.jp/"] as const;
const TOKUGAWA = ["德川美術館 官網 交通", "https://www.tokugawa-art-museum.jp/visitor-information/#s03"] as const;
const JINYA = ["高山陣屋 官網 交通", "https://jinya.gifu.jp/guide/access/"] as const;
const SHINHOTAKA = ["新穗高纜車 官網 交通（圖）", "https://shinhotaka-ropeway.jp/access/"] as const;
// ---- 熊本（2026-12-16 補）----
const SUIZENJI = ["水前寺成趣園 官網", "https://www.suizenji.or.jp/"] as const;
// ---- 沖繩（2026-12-16 補）----
const DMM = ["DMM Kariyushi 水族館 官網 交通", "https://kariyushi-aquarium.com/access/"] as const;
const RYUKYUMURA = ["琉球村 官網 交通", "https://www.ryukyumura.co.jp/information/"] as const;

const FUK_TOWER = ["福岡塔 官網 交通", "https://www.fukuokatower.co.jp/access/"] as const;
const FUK_MARINE = ["海之中道海洋世界 官網 交通", "https://marine-world.jp/access/"] as const;
const FUK_KYUHAKU = ["九州國立博物館 官網 交通", "https://www.kyuhaku.jp/visit/visit_map.html"] as const;
const FUK_YANAGAWA = ["柳川觀光開發（松月乘船場）官網", "https://www.yanagawakk.co.jp/"] as const;
const FUK_KRHM = ["九州鐵道紀念館 官網 交通", "https://www.k-rhm.jp/access/"] as const;
const FUK_CHINOIKE = ["血池地獄 官網 交通", "https://chinoike.com/access"] as const;
const FUK_KOKURA = ["小倉城 官網 交通（巴士沒寫業者，不放）", "https://kokura-castle.jp/access/"] as const;
const FUK_MUSEUM = ["福岡市博物館 官網 交通（地下鐵沒寫下車站，不放）", "https://museum.city.fukuoka.jp/about/access.html"] as const;
const FUK_FAAM = ["福岡亞洲美術館 官網 交通", "https://faam.city.fukuoka.lg.jp/guidance/access/"] as const;
const FUK_MACHIYA = ["博多町家故鄉館 官網 交通", "https://hakatamachiya.com/access/"] as const;
const FUK_UMINAKA = ["海之中道海濱公園 官網 交通", "https://uminaka-park.jp/other/access/"] as const;
const FUK_KANMON = ["關門海峽博物館（門司港懷舊官網）", "https://mojiko-retoro9.jp/spot/kanmon_kaikyo_museum/"] as const;

export const JAPAN_ACCESS: Record<string, Access[]> = {
  // ---- 東京 ----
  attr_TYO_001: [
    a("rail", "東武鉄道", "スカイツリーライン", "とうきょうスカイツリー駅", ...SKYTREE),
    a("subway", "東京メトロ", "半蔵門線", "押上（スカイツリー前）駅", ...SKYTREE),
  ],
  // 東京鐵塔官網只寫路線名、沒寫業者：大江戸線、三田線是都營（東京都交通局，推），日比谷線是東京メトロ（推）
  attr_TYO_002: [
    a("subway", "東京都交通局", "大江戸線", "赤羽橋駅", ...TOKYOTOWER),
    a("subway", "東京メトロ", "日比谷線", "神谷町駅", ...TOKYOTOWER),
    a("subway", "東京都交通局", "三田線", "御成門駅", ...TOKYOTOWER),
  ],
  attr_TYO_003: [
    a("monorail", "ゆりかもめ", "ゆりかもめ", "新豊洲駅", ...TEAMLAB),
    a("subway", "東京メトロ", "有楽町線", "豊洲駅", ...TEAMLAB),
  ],
  // ---- 大阪（USJ 官網抓不到交通頁，不放）----
  attr_OSA_002: [
    a("subway", "大阪市高速電気軌道", "谷町線", "谷町四丁目駅", ...OSAKACASTLE),
    a("rail", "JR西日本", "大阪環状線", "大阪城公園駅", ...OSAKACASTLE),
    a("subway", "大阪市高速電気軌道", "中央線", "森ノ宮駅", ...OSAKACASTLE),
    a("rail", "京阪電気鉄道", undefined, "天満橋駅", ...OSAKACASTLE),
  ],
  attr_OSA_003: [
    a("subway", "大阪市高速電気軌道", "御堂筋線", "梅田駅", ...UMEDASKY),
    a("rail", "JR西日本", undefined, "大阪駅", ...UMEDASKY),
    a("rail", "阪急電鉄", undefined, "大阪梅田駅", ...UMEDASKY),
  ],
  // 官網路線圖只畫「JR線」、沒寫路線名（ゆめ咲線），路線名留空（保守：當成要轉車）
  attr_OSA_001: [
    a("rail", "JR西日本", undefined, "ユニバーサルシティ駅", ...USJ),
  ],
  attr_OSA_004: [
    a("subway", "大阪市高速電気軌道", "堺筋線", "恵美須町駅", ...TSUTENKAKU),
    a("tram", "阪堺電気軌道", "阪堺線", "恵美須町駅", ...TSUTENKAKU),
    a("subway", "大阪市高速電気軌道", "御堂筋線", "動物園前駅", ...TSUTENKAKU),
    a("rail", "JR西日本", "大阪環状線", "新今宮駅", ...TSUTENKAKU),
    a("rail", "南海電気鉄道", "南海本線", "新今宮駅", ...TSUTENKAKU),
  ],
  attr_OSA_005: [
    a("subway", "大阪市高速電気軌道", "御堂筋線", "天王寺駅", ...HARUKAS),
    a("subway", "大阪市高速電気軌道", "谷町線", "天王寺駅", ...HARUKAS),
    a("rail", "JR西日本", "大阪環状線", "天王寺駅", ...HARUKAS),
    a("rail", "JR西日本", "阪和線", "天王寺駅", ...HARUKAS),
    a("rail", "JR西日本", "大和路線", "天王寺駅", ...HARUKAS),
    a("rail", "近畿日本鉄道", "南大阪線", "大阪阿部野橋駅", ...HARUKAS),
    a("tram", "阪堺電気軌道", "上町線", "天王寺駅前駅", ...HARUKAS),
  ],
  // 官網寫「地下鉄」沒寫業者（Osaka Metro，推）；順序照官網，最近的四天王寺前夕陽ヶ丘排第三
  attr_OSA_006: [
    a("rail", "JR西日本", "大阪環状線", "天王寺駅", ...SHITENNOJI),
    a("subway", "大阪市高速電気軌道", "御堂筋線", "天王寺駅", ...SHITENNOJI),
    a("subway", "大阪市高速電気軌道", "谷町線", "四天王寺前夕陽ヶ丘駅", ...SHITENNOJI),
    a("rail", "近畿日本鉄道", "南大阪線", "大阪阿部野橋駅", ...SHITENNOJI),
  ],
  // 乘船處：とんぼりリバークルーズ的太左衛門橋船着場
  attr_OSA_007: [
    a("subway", "大阪市高速電気軌道", "御堂筋線", "なんば駅", ...TOMBORI),
    a("subway", "大阪市高速電気軌道", "四つ橋線", "なんば駅", ...TOMBORI),
    a("subway", "大阪市高速電気軌道", "千日前線", "なんば駅", ...TOMBORI),
    a("rail", "南海電気鉄道", "南海本線", "難波駅", ...TOMBORI),
    a("rail", "阪神電気鉄道", "阪神なんば線", "大阪難波駅", ...TOMBORI),
    a("rail", "近畿日本鉄道", undefined, "大阪難波駅", ...TOMBORI),
  ],
  // ---- 京都 ----
  // 交通方式畫在圖裡（文字讀不到），2026-12-16 在瀏覽器看圖抄的；「市バス」＝京都市交通局
  attr_KYO_001: [
    a("subway", "京都市交通局", "東西線", "二条城前駅", ...NIJO),
    a("bus", "京都市交通局", "9系統", "二条城前", ...NIJO),
    a("bus", "京都市交通局", "50系統", "二条城前", ...NIJO),
    a("rail", "JR西日本", "嵯峨野線", "二条駅", ...NIJO),
  ],
  attr_KYO_002: [
    a("bus", "京都市交通局", "100系統", "博物館三十三間堂前", ...SANJUSAN),
    a("bus", "京都市交通局", "206系統", "博物館三十三間堂前", ...SANJUSAN),
    a("bus", "京都市交通局", "208系統", "博物館三十三間堂前", ...SANJUSAN),
    a("rail", "京阪電気鉄道", undefined, "七条駅", ...SANJUSAN),
  ],
  attr_KYO_003: [
    a("bus", "京都市交通局", "12系統", "金閣寺道", ...KINKAKU),
    a("bus", "京都市交通局", "59系統", "金閣寺道", ...KINKAKU),
    a("bus", "京都市交通局", "205系統", "金閣寺道", ...KINKAKU),
    a("bus", "京都市交通局", "204系統", "金閣寺道", ...KINKAKU),
  ],
  attr_KYO_004: [
    a("bus", "京都市交通局", "5系統", "銀閣寺道", ...GINKAKU),
    a("bus", "京都市交通局", "7系統", "銀閣寺道", ...GINKAKU),
    a("bus", "京都市交通局", "32系統", "銀閣寺道", ...GINKAKU),
    a("bus", "京都市交通局", "102系統", "銀閣寺道", ...GINKAKU),
    a("bus", "京都市交通局", "203系統", "銀閣寺道", ...GINKAKU),
    a("bus", "京都市交通局", "204系統", "銀閣寺道", ...GINKAKU),
    a("bus", "京都市交通局", "EX100系統", "銀閣寺前", ...GINKAKU),
    a("bus", "京都市交通局", "105系統", "銀閣寺前", ...GINKAKU),
  ],
  // 嵐電寫「京福電鉄嵐山線」，交通方式記 tram（國土交通省鐵道資料列為軌道）
  attr_KYO_005: [
    a("tram", "京福電気鉄道", "嵐山線", "嵐山駅", ...TENRYUJI),
    a("rail", "JR西日本", "嵯峨野線", "嵯峨嵐山駅", ...TENRYUJI),
    a("rail", "阪急電鉄", undefined, "嵐山駅", ...TENRYUJI),
    a("bus", "京都市交通局", "11系統", "嵐山天龍寺前", ...TENRYUJI),
    a("bus", "京都市交通局", "28系統", "嵐山天龍寺前", ...TENRYUJI),
    a("bus", "京都市交通局", "93系統", "嵐山天龍寺前", ...TENRYUJI),
    a("bus", "京都バス", "61系統", "京福嵐山駅前", ...TENRYUJI),
    a("bus", "京都バス", "72系統", "京福嵐山駅前", ...TENRYUJI),
    a("bus", "京都バス", "83系統", "京福嵐山駅前", ...TENRYUJI),
  ],
  attr_KYO_006: [
    a("rail", "JR西日本", undefined, "京都駅", ...KYOTOTOWER),
  ],
  // 順序照官網：先寫從京都站走 20 分，再寫市巴士，最後梅小路京都西站
  attr_KYO_007: [
    a("rail", "JR西日本", undefined, "京都駅", ...KRM),
    a("bus", "京都市交通局", "205系統", "梅小路公園・JR梅小路京都西駅前", ...KRM),
    a("bus", "京都市交通局", "208系統", "梅小路公園・JR梅小路京都西駅前", ...KRM),
    a("bus", "京都市交通局", "86系統", "梅小路公園・JR梅小路京都西駅前", ...KRM),
    a("bus", "京阪京都交通", undefined, "梅小路公園・JR梅小路京都西駅前", ...KRM),
    a("rail", "JR西日本", "嵯峨野線", "梅小路京都西駅", ...KRM),
  ],
  // ---- 奈良、神戶 ----
  // 官網只寫「市內循環巴士」沒寫業者（奈良交通，推）；近鐵奈良站走 20 分
  attr_NAR_001: [
    a("bus", "奈良交通", "市内循環", "東大寺大仏殿・春日大社前", ...TODAIJI),
    a("rail", "近畿日本鉄道", "奈良線", "近鉄奈良駅", ...TODAIJI),
  ],
  // 港塔官網寫「阪神/阪急 高速神戸駅」：高速神戸站是神戸高速鉄道的站，阪神、阪急直通
  attr_KOB_001: [
    a("subway", "神戸市交通局", "海岸線", "みなと元町駅", ...PORTTOWER),
    a("rail", "JR西日本", undefined, "元町駅", ...PORTTOWER),
    a("rail", "阪神電気鉄道", undefined, "元町駅", ...PORTTOWER),
    a("rail", "JR西日本", undefined, "神戸駅", ...PORTTOWER),
    a("rail", "神戸高速鉄道", undefined, "高速神戸駅", ...PORTTOWER),
  ],
  // ---- 名古屋 ----
  // 名古屋城官網寫「地下鉄」「市バス」，業者名古屋市交通局（推）
  attr_NGO_001: [
    a("subway", "名古屋市交通局", "名城線", "名古屋城駅", ...NAGOYAJO),
    a("subway", "名古屋市交通局", "鶴舞線", "浅間町駅", ...NAGOYAJO),
    a("rail", "名古屋鉄道", "瀬戸線", "東大手駅", ...NAGOYAJO),
    a("bus", "名古屋市交通局", "栄13号系統", "名古屋城正門前", ...NAGOYAJO),
    a("bus", "なごや観光ルートバス", "メーグル", "名古屋城", ...NAGOYAJO),
    a("bus", "名古屋市交通局", "基幹2号系統", "市役所", ...NAGOYAJO),
  ],
  // 標題寫名港線；也寫名城線左回り「名古屋港」行直通到站。業者沒寫（名古屋市交通局，推）
  attr_NGO_002: [
    a("subway", "名古屋市交通局", "名港線", "名古屋港駅", ...NAGOYAAQUA),
    a("subway", "名古屋市交通局", "名城線", "名古屋港駅", ...NAGOYAAQUA),
  ],
  // あおなみ線的業者官網沒寫（名古屋臨海高速鉄道，推）
  attr_NGO_003: [
    a("rail", "名古屋臨海高速鉄道", "あおなみ線", "金城ふ頭駅", ...SCMAGLEV),
  ],
  attr_NGO_004: [
    a("subway", "名古屋市交通局", "東山線", "東山公園駅", ...HIGASHIYAMA),
    a("subway", "名古屋市交通局", "東山線", "星ヶ丘駅", ...HIGASHIYAMA),
  ],
  attr_NGO_005: [
    a("subway", "名古屋市交通局", "東山線", "栄駅", ...MIRAI),
    a("subway", "名古屋市交通局", "名城線", "栄駅", ...MIRAI),
    a("subway", "名古屋市交通局", "桜通線", "久屋大通駅", ...MIRAI),
    a("subway", "名古屋市交通局", "名城線", "久屋大通駅", ...MIRAI),
    a("bus", "名古屋市交通局", undefined, "栄", ...MIRAI),
    a("bus", "なごや観光ルートバス", "メーグル", "中部電力 MIRAI TOWER", ...MIRAI),
  ],
  attr_NGO_006: [
    a("bus", "名古屋市交通局", "基幹2系統", "徳川園新出来", ...TOKUGAWA),
    a("bus", "名鉄バス", undefined, "徳川園新出来", ...TOKUGAWA),
    a("rail", "JR東海", "中央線", "大曽根駅", ...TOKUGAWA),
    a("subway", "名古屋市交通局", "名城線", "大曽根駅", ...TOKUGAWA),
  ],
  // ---- 高山、奧飛驒 ----
  // 官網先寫巴士（到高山濃飛巴士中心），再寫 JR（到高山站），兩邊都走 10 分。JR 路線名沒寫
  attr_TKY_001: [
    a("bus", "濃飛バス", undefined, "高山濃飛バスセンター", ...JINYA),
    a("rail", "JR東海", undefined, "高山駅", ...JINYA),
  ],
  // 圖上只寫「路線バス 高山駅→新穂高温泉駅」，同頁路線巴士洽詢寫濃飛バス（推）
  attr_OKH_001: [
    a("bus", "濃飛バス", undefined, "新穂高温泉駅", ...SHINHOTAKA),
  ],
  // ---- 熊本（熊本城官網只寫周遊巴士與自家接駁、阿蘇火山博物館只放外部連結：不放）----
  attr_KMJ_002: [
    a("tram", "熊本市電", undefined, "水前寺公園", ...SUIZENJI),
    a("rail", "JR九州", "豊肥本線", "新水前寺駅", ...SUIZENJI),
  ],
  // ---- 沖繩（美麗海 117 共同運行、古宇利、名護鳳梨園、BIOS、兒童王國、JUNGLIA 官網沒寫業者或只能開車：不放）----
  attr_OKA_004: [
    a("bus", "東京バス", "TK02 ウミカジライナー", "イーアス沖縄豊崎", ...DMM),
    a("bus", "那覇バス", "95 空港あしびなー線", "イーアス沖縄豊崎", ...DMM),
    a("bus", "那覇バス", "55 牧港線", "豊崎美らSUNビーチ前", ...DMM),
    a("bus", "那覇バス", "56 浦添線", "豊崎美らSUNビーチ前", ...DMM),
    a("bus", "那覇バス", "98 琉大線", "豊崎美らSUNビーチ前", ...DMM),
  ],
  attr_OKA_008: [
    a("bus", "沖縄バス", "名護行き", "琉球村前", ...RYUKYUMURA),
    a("bus", "琉球バス交通", "名護行き", "琉球村前", ...RYUKYUMURA),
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
  // ---- 北海道：函館 ----
  // 函館市電官網寫「市電」，業者函館市企業局交通部（函館山官網），路線名只寫「市電」
  attr_HKD_001: [
    a("bus", "函館バス", "西部地区循環バス 元町ベイエリア周遊号", "函館山ロープウェイ山麓駅", ...HKD_ROPEWAY),
  ],
  attr_HKD_002: [
    a("tram", "函館市電", "市電", "五稜郭公園前", ...GORYOKAKU),
    a("bus", "函館バス", undefined, "五稜郭公園入口", ...GORYOKAKU),
  ],
  attr_HKD_003: [
    a("rail", "JR北海道", undefined, "函館駅", ...HKD_MASHU),
    a("tram", "函館市電", "市電", "函館駅前", ...HKD_MASHU),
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
  // ---- 福岡（2026-12-16，改票價的串合併後補）：各景點官網交通頁照抄 ----
  attr_FUK_001: [
    a("bus", "西日本鉄道", "306", "TNC放送会館前", ...FUK_TOWER),
    a("bus", "西日本鉄道", "306", "福岡タワー南口", ...FUK_TOWER),
    a("subway", "福岡市交通局", "空港線", "西新駅", ...FUK_TOWER),
  ],
  attr_FUK_002: [a("rail", "JR九州", "香椎線", "海ノ中道駅", ...FUK_MARINE)],
  attr_FUK_003: [a("rail", "西日本鉄道", "太宰府線", "西鉄太宰府駅", ...FUK_KYUHAKU)],
  attr_FUK_004: [a("rail", "西日本鉄道", "天神大牟田線", "西鉄柳川駅", ...FUK_YANAGAWA)],
  attr_FUK_005: [a("rail", "JR九州", "鹿児島本線", "門司港駅", ...FUK_KRHM)],
  attr_FUK_006: [
    a("rail", "JR九州", "日豊本線", "亀川駅", ...FUK_CHINOIKE),
    a("bus", "亀の井バス", "26", "血の池地獄前", ...FUK_CHINOIKE),
  ],
  attr_FUK_007: [
    a("rail", "JR九州", undefined, "小倉駅", ...FUK_KOKURA),
    a("rail", "JR九州", undefined, "西小倉駅", ...FUK_KOKURA),
  ],
  attr_FUK_008: [
    a("bus", "西日本鉄道", undefined, "博物館北口", ...FUK_MUSEUM),
    a("bus", "西日本鉄道", undefined, "博物館南口", ...FUK_MUSEUM),
  ],
  attr_FUK_009: [
    a("subway", "福岡市交通局", "空港線", "中洲川端駅", ...FUK_FAAM),
    a("bus", "西日本鉄道", undefined, "川端町・博多座前", ...FUK_FAAM),
  ],
  attr_FUK_010: [
    a("subway", "福岡市交通局", "空港線", "祇園駅", ...FUK_MACHIYA),
    a("subway", "福岡市交通局", "七隈線", "櫛田神社前駅", ...FUK_MACHIYA),
    a("rail", "JR九州", undefined, "博多駅", ...FUK_MACHIYA),
    a("bus", "西日本鉄道", undefined, "祇園町", ...FUK_MACHIYA),
    a("bus", "西日本鉄道", undefined, "キャナルシティ博多前", ...FUK_MACHIYA),
  ],
  attr_FUK_011: [
    a("rail", "JR九州", "香椎線", "海ノ中道駅", ...FUK_UMINAKA),
    a("rail", "JR九州", "香椎線", "西戸崎駅", ...FUK_UMINAKA),
  ],
  attr_FUK_012: [a("rail", "JR九州", "鹿児島本線", "門司港駅", ...FUK_KANMON)],
  // ---- 東京 GRUTTO Pass 設施（資料在 tokyo-grutto-access.ts，這裡轉成 Access 並補座標）----
  ...Object.fromEntries(Object.entries(GRUTTO_ACCESS_ROWS).map(([no, f]) => [
    `attr_TYO_G${no}`,
    f.rows.map(([mode, op, line, station]) => a(mode, op, line, station, f.name, f.url)),
  ])),
};

const N02 = ["國土交通省 國土數值情報（鐵道資料）N02-24", "https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2024.html"] as const;

/**
 * 交通大站的到達路線（hub.access、hubs[].access）：從這站出發有哪幾條線。
 * 札幌、函館兩站照景點官網寫的；2026-12-16 補的其他大站用國土交通省鐵道資料（N02）列出停這站的線，
 * 不用一站一站讀官網（N02 是政府公開資料，可商用、須標出處）。
 * 路線名寫成景點那邊用的名字（例 N02 的「山陰線」寫「嵯峨野線」、「1号線(御堂筋線)」寫「御堂筋線」），
 * 因為兩端路線名一樣才算同一條線（lib/transport/access.ts），寫法不同會被當成要轉車。
 * 第一條當主要（沒有同線時拿它估）：放 JR 或該城市最常用的線。新幹線不放（市內移動不會坐）
 */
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
  洞爺站: [a("rail", "JR北海道", "室蘭線", "洞爺駅", ...N02)],
  新千歲機場: [a("rail", "JR北海道", "千歳線", "新千歳空港駅", ...N02)],
  // ---- 東京近郊 ----
  東京站: [
    a("rail", "JR東日本", "東海道線", "東京駅", ...N02),
    a("rail", "JR東日本", "東北線", "東京駅", ...N02),
    a("rail", "JR東日本", "総武線", "東京駅", ...N02),
    a("rail", "JR東日本", "京葉線", "東京駅", ...N02),
    a("subway", "東京メトロ", "丸ノ内線", "東京駅", ...N02),
  ],
  箱根湯本站: [a("rail", "小田急箱根", "鉄道線", "箱根湯本駅", ...N02)],
  鎌倉站: [
    a("rail", "JR東日本", "横須賀線", "鎌倉駅", ...N02),
    // 江之電法規上是鐵道（N02 分類 12 普通鐵道），通票條款也讀成 rail；寫成 tram 會讓江之電的票全部對不上
    a("rail", "江ノ島電鉄", "江ノ島電鉄線", "鎌倉駅", ...N02),
  ],
  河口湖站: [a("rail", "富士山麓電気鉄道", "河口湖線", "河口湖駅", ...N02)],
  // ---- 關西 ----
  關西機場: [
    a("rail", "JR西日本", "関西空港線", "関西空港駅", ...N02),
    a("rail", "南海電気鉄道", "空港線", "関西空港駅", ...N02),
  ],
  大阪伊丹機場: [a("monorail", "大阪モノレール", "大阪モノレール線", "大阪空港駅", ...N02)],
  大阪站: [
    a("rail", "JR西日本", "大阪環状線", "大阪駅", ...N02),
    a("rail", "JR西日本", "東海道線", "大阪駅", ...N02),
  ],
  新大阪站: [
    a("rail", "JR西日本", "東海道線", "新大阪駅", ...N02),
    a("subway", "大阪市高速電気軌道", "御堂筋線", "新大阪駅", ...N02),
    a("rail", "JR西日本", "おおさか東線", "新大阪駅", ...N02),
  ],
  // 「難波」在 N02 是三個站群：Osaka Metro なんば、南海難波、近鐵／阪神大阪難波
  難波站: [
    a("subway", "大阪市高速電気軌道", "御堂筋線", "なんば駅", ...N02),
    a("subway", "大阪市高速電気軌道", "四つ橋線", "なんば駅", ...N02),
    a("subway", "大阪市高速電気軌道", "千日前線", "なんば駅", ...N02),
    a("rail", "南海電気鉄道", "南海本線", "難波駅", ...N02),
    a("rail", "近畿日本鉄道", "難波線", "大阪難波駅", ...N02),
    a("rail", "阪神電気鉄道", "阪神なんば線", "大阪難波駅", ...N02),
  ],
  // 市巴士是從景點官網寫的「京都駅前から○系統」整理的（二條城、三十三間堂、鐵道博物館）
  京都站: [
    a("rail", "JR西日本", "嵯峨野線", "京都駅", ...N02),
    a("bus", "京都市交通局", "9系統", "京都駅前", ...NIJO),
    a("bus", "京都市交通局", "50系統", "京都駅前", ...NIJO),
    a("bus", "京都市交通局", "100系統", "京都駅前", ...SANJUSAN),
    a("bus", "京都市交通局", "206系統", "京都駅前", ...SANJUSAN),
    a("bus", "京都市交通局", "208系統", "京都駅前", ...SANJUSAN),
    a("bus", "京都市交通局", "205系統", "京都駅前", ...KRM),
    a("bus", "京都市交通局", "86系統", "京都駅前", ...KRM),
    a("rail", "JR西日本", "奈良線", "京都駅", ...N02),
    a("rail", "JR西日本", "東海道線", "京都駅", ...N02),
    a("subway", "京都市交通局", "烏丸線", "京都駅", ...N02),
    a("rail", "近畿日本鉄道", "京都線", "京都駅", ...N02),
  ],
  近鐵奈良站: [a("rail", "近畿日本鉄道", "奈良線", "近鉄奈良駅", ...N02)],
  三宮站: [
    a("rail", "JR西日本", "東海道線", "三ノ宮駅", ...N02),
    a("subway", "神戸市交通局", "西神・山手線", "三宮駅", ...N02),
    a("rail", "阪急電鉄", "神戸線", "神戸三宮駅", ...N02),
    a("rail", "阪神電気鉄道", "本線", "神戸三宮駅", ...N02),
    a("monorail", "神戸新交通", "ポートアイランド線", "三宮駅", ...N02),
  ],
  // ---- 名古屋、高山、奧飛驒 ----
  中部國際機場: [a("rail", "名古屋鉄道", "空港線", "中部国際空港駅", ...N02)],
  名古屋站: [
    a("rail", "JR東海", "東海道線", "名古屋駅", ...N02),
    a("rail", "JR東海", "中央線", "名古屋駅", ...N02),
    a("rail", "JR東海", "関西線", "名古屋駅", ...N02),
    a("subway", "名古屋市交通局", "東山線", "名古屋駅", ...N02),
    a("subway", "名古屋市交通局", "桜通線", "名古屋駅", ...N02),
    a("rail", "名古屋臨海高速鉄道", "あおなみ線", "名古屋駅", ...N02),
  ],
  "高山站（濃飛巴士中心）": [
    a("rail", "JR東海", "高山線", "高山駅", ...N02),
    a("bus", "濃飛バス", undefined, "高山濃飛バスセンター", ...JINYA),
  ],
  // 住宿端（cities[].hub）叫「高山站」，清單起訖點叫「高山站（濃飛巴士中心）」：同一地點，兩個名字都要對到
  高山站: [
    a("rail", "JR東海", "高山線", "高山駅", ...N02),
    a("bus", "濃飛バス", undefined, "高山濃飛バスセンター", ...JINYA),
  ],
  "新穗高溫泉（纜車站）": [a("bus", "濃飛バス", undefined, "新穂高温泉駅", ...SHINHOTAKA)],
  // ---- 熊本 ----
  熊本站: [
    a("rail", "JR九州", "鹿児島本線", "熊本駅", ...N02),
    a("rail", "JR九州", "豊肥本線", "熊本駅", ...N02),
    a("tram", "熊本市電", undefined, "熊本駅前", ...N02),
  ],
  阿蘇站: [a("rail", "JR九州", "豊肥本線", "阿蘇駅", ...N02)],
  // ---- 沖繩 ----
  那霸機場: [a("monorail", "沖縄都市モノレール", "ゆいレール", "那覇空港駅", ...N02)],
  // ---- 福岡（N02）----
  福岡機場: [a("subway", "福岡市交通局", "空港線", "福岡空港駅", ...N02)],
  博多站: [
    a("rail", "JR九州", "鹿児島本線", "博多駅", ...N02),
    a("subway", "福岡市交通局", "空港線", "博多駅", ...N02),
    a("subway", "福岡市交通局", "七隈線", "博多駅", ...N02),
  ],
  "西鐵福岡（天神）站": [
    a("rail", "西日本鉄道", "天神大牟田線", "西鉄福岡（天神）駅", ...N02),
    a("subway", "福岡市交通局", "空港線", "天神駅", ...N02),
    a("subway", "福岡市交通局", "七隈線", "天神南駅", ...N02),
  ],
  西鐵太宰府站: [a("rail", "西日本鉄道", "太宰府線", "西鉄太宰府駅", ...N02)],
  西鐵柳川站: [a("rail", "西日本鉄道", "天神大牟田線", "西鉄柳川駅", ...N02)],
  門司港站: [a("rail", "JR九州", "鹿児島本線", "門司港駅", ...N02)],
  小倉站: [
    a("rail", "JR九州", "鹿児島本線", "小倉駅", ...N02),
    a("rail", "JR九州", "日豊本線", "小倉駅", ...N02),
    a("monorail", "北九州高速鉄道", "小倉線", "小倉駅", ...N02),
  ],
  由布院站: [a("rail", "JR九州", "久大本線", "由布院駅", ...N02)],
  別府站: [a("rail", "JR九州", "日豊本線", "別府駅", ...N02)],
};
