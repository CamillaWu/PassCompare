import type { Provenance } from "../types/schema";
import type { CityData } from "./data";
import { KANSAI_DAY_PASSES } from "./kansai-day-passes";
import { withOsakaClosures } from "./osaka-amazing-closures";
import { JAPAN_RAIL_PASS_7 } from "./extracted/japan-rail-pass-7";
import { TAKAYAMA_HOKURIKU } from "./extracted/takayama-hokuriku";
import { ISE_KUMANO } from "./extracted/ise-kumano";
import { SSNK } from "./extracted/ssnk";
import { JRW_KANSAI_HIROSHIMA } from "./extracted/jrw-kansai-hiroshima";
import { JRW_KANSAI_HOKURIKU } from "./extracted/jrw-kansai-hokuriku";
import { JRW_ALL_AREA } from "./extracted/jrw-all-area";
import { JRW_HOKURIKU_ARCH } from "./extracted/jrw-hokuriku-arch";
import { OSAKA_AMAZING_1 } from "./extracted/osaka-amazing-1";
import { OSAKA_AMAZING_2 } from "./extracted/osaka-amazing-2";
import { OSAKA_AMAZING_KIX28 } from "./extracted/osaka-amazing-kix28";
import { KEIHAN_KYOTO_OSAKA_1DAY } from "./extracted/keihan-kyoto-osaka-1day";
import { KEIHAN_KYOTO_OSAKA_24H } from "./extracted/keihan-kyoto-osaka-24h";
import { KEIHAN_KYOTO_1DAY } from "./extracted/keihan-kyoto-1day";
import { KEIHAN_KYOTO_24H } from "./extracted/keihan-kyoto-24h";
import { KEIHAN_OSAKA_METRO_1DAY } from "./extracted/keihan-osaka-metro-1day";
import { JR_KANSAI_MINI } from "./extracted/jr-kansai-mini";
import { JR_KANSAI_WIDE } from "./extracted/jr-kansai-wide";
import { KANSAI_LITE_2 } from "./extracted/kansai-lite-2";
import { KANSAI_LITE_3 } from "./extracted/kansai-lite-3";
import { ONE_KANSAI_KYOTO } from "./extracted/one-kansai-kyoto";
import { KINTETSU_RAIL_PASS_1DAY } from "./extracted/kintetsu-rail-pass-1day";
import { KINTETSU_RAIL_PASS_2DAY } from "./extracted/kintetsu-rail-pass-2day";
import { KINTETSU_RAIL_PASS_5DAY } from "./extracted/kintetsu-rail-pass-5day";
import { KINTETSU_RAIL_PASS_5DAYPLUS } from "./extracted/kintetsu-rail-pass-5dayplus";
import { KOBE_MACHIMEGURI_AREA } from "./extracted/kobe-machimeguri-area";
import { KOBE_MACHIMEGURI_HANKYU } from "./extracted/kobe-machimeguri-hankyu";

// ==========================================
// 關西（大阪、京都、奈良、神戶）
//
// 2026-12-10 Camilla 選乙：範圍大阪＋京都，再加奈良、神戶（PRD 4.2 關西那列）。取代原本只有大阪的示範資料。
// 路線用 NAVITIME（跟北海道一樣，Google 查不到日本的大眾運輸）。
// 通票：19 張由對話中的 Claude 讀官方條款（程式檢查通過、尚無 AI 獨立核對，契約 v3.30 決定 66）；
//      8 張「某公司全線一日」手寫（kansai-day-passes.ts）；大範圍 JR 通票 4 張（之前讀好、等關西換真資料才掛，見 pipeline.ts）。
// 景點門票由 Claude 查官網成人全價（2026-12-11），每筆出處寫在 provenance，整理在 vault《【對照表】比價王：關西門票價格》。
//
// 地區 key 用 "kansai"；舊的 "osaka"、"大阪" 連結照樣開得到（lib/mock/data.ts 的 MOCK_DB）。
// 座標是手動填的大約位置（公開地圖），不是 Google 查的：Google 條款不准存它的座標。
// ==========================================

/** 景點門票查官網的時間（2026-12-11，台灣晚上） */
const CHECKED = "2026-12-11T13:30:00Z";
/** 大阪三個景點是 2026-12-09 查的（Camilla 12-10 核對過），沿用 */
const JP_CHECKED = "2026-12-09T16:30:00Z";

function off(name: string, url: string, fetched_at = CHECKED): Provenance {
  return { source_name: name, source_url: url, fetched_at, is_official: true };
}

export const KANSAI_DATA: CityData = {
  locationInfo: { cityName: "關西", countryName: "日本", countryCode: "JP", currencyCode: "JPY", currencySymbol: "¥", utcOffsetMinutes: 540, routeProvider: "navitime" },
  // 查不到票價時的單程估算值，各城市用地鐵起跳價（偏低＝通票省下的錢少算，保守）
  singleRideFare: 190,
  cities: [
    // Osaka Metro 起跳 ¥190（含無障礙費 ¥10）
    { cityName: "大阪", center: { lat: 34.7025, lng: 135.4959 }, hub: { name: "大阪站", lat: 34.7025, lng: 135.4959 }, singleRideFare: 190 },
    // 京都市營地下鐵起跳 ¥220；市巴士均一區 ¥230 比較貴，用地鐵（保守）
    { cityName: "京都", center: { lat: 35.0116, lng: 135.7681 }, hub: { name: "京都站", lat: 34.9858, lng: 135.7588 }, singleRideFare: 220 },
    // 奈良市內多半走路或搭奈良交通巴士；巴士票價沒查，先用大阪的地鐵起跳價（偏低、保守）
    { cityName: "奈良", center: { lat: 34.6851, lng: 135.8048 }, hub: { name: "近鐵奈良站", lat: 34.6845, lng: 135.8270 }, singleRideFare: 190 },
    // 神戶市營地下鐵起跳 ¥210
    { cityName: "神戶", center: { lat: 34.6913, lng: 135.1830 }, hub: { name: "三宮站", lat: 34.6946, lng: 135.1955 }, singleRideFare: 210 },
  ],
  hubs: [
    { id: "KIX", name: "關西機場", lat: 34.4320, lng: 135.2304 },
    { id: "ITM", name: "大阪伊丹機場", lat: 34.7855, lng: 135.4382 },
    { id: "OSAKA_STN", name: "大阪站", lat: 34.7025, lng: 135.4959 },
    { id: "SHIN_OSAKA_STN", name: "新大阪站", lat: 34.7334, lng: 135.5002 },
    { id: "NAMBA_STN", name: "難波站", lat: 34.6661, lng: 135.5005 },
    { id: "KYOTO_STN", name: "京都站", lat: 34.9858, lng: 135.7588 },
    { id: "KINTETSU_NARA_STN", name: "近鐵奈良站", lat: 34.6845, lng: 135.8270 },
    { id: "SANNOMIYA_STN", name: "三宮站", lat: 34.6946, lng: 135.1955 },
  ],
  attractions: [
    // ---- 大阪 ----
    {
      id: "attr_OSA_001", googlePlaceIds: ["ChIJXeLVg9DgAGARqlIyMCX-BTY"], cityName: "大阪",
      name: "日本環球影城 (USJ)",
      location: { lat: 34.6654, lng: 135.4323 },
      isPopular: true,
      description: "亞洲首屈一指的主題樂園，盡情探索哈利波特魔法世界與超級任天堂世界的無限樂趣。",
      officialWebsite: "https://www.usj.co.jp/web/en/us",
      ticketOptions: [{
        id: "tkt_USJ_1DAY", name: "1日券 (成人)",
        // 2026-09 起依日期浮動、越早買越便宜，最低 ¥8,400。官網價格日曆 Claude 讀不到，Camilla 2026-12-10 在官網核對過這個價
        price: 8400, description: "依日期浮動，¥8,400 起；越早買越便宜。",
        buyUrl: "https://www.usj.co.jp/web/en/us/tickets",
        provenance: off("日本環球影城 官方", "https://www.usj.co.jp/web/en/us/tickets", JP_CHECKED), flags: [],
      }],
    },
    {
      id: "attr_OSA_002", googlePlaceIds: ["ChIJJ_AZutLgAGARwYqBzSs8DkM"], cityName: "大阪",
      name: "大阪城天守閣 (Osaka Castle)", aliases: ["大阪城天守閣", "Osaka Castle Museum", "Osaka Castle Main Tower"],
      location: { lat: 34.6873, lng: 135.5262 },
      isPopular: true,
      description: "豐臣秀吉的歷史名城，登上天守閣可一覽大阪公園四季美景，是大阪最具代表性的歷史地標。",
      officialWebsite: "https://www.osakacastle.net/english/",
      ticketOptions: [{
        id: "tkt_OSACASTLE", name: "入館券", price: 1200,
        buyUrl: "https://www.osakacastle.net/guide/",
        provenance: off("大阪城天守閣 官方", "https://www.osakacastle.net/guide/", JP_CHECKED), flags: [],
      }],
    },
    {
      id: "attr_OSA_003", googlePlaceIds: ["ChIJbyd0kIjmAGAR_crecCbjwlc"], cityName: "大阪",
      name: "梅田藍天大廈 (Umeda Sky Building)", aliases: ["梅田スカイビル 空中庭園展望台", "Umeda Sky Building KUCHU-TEIEN OBSERVATORY", "空中庭園展望台"],
      location: { lat: 34.7053, lng: 135.4903 },
      isPopular: true,
      description: "被譽為未來凱旋門的壯觀建築，其空中庭園展望台可享受 360 度無死角的大阪璀璨夜景。",
      officialWebsite: "https://www.skybldg.co.jp/en/observatory/",
      ticketOptions: [{
        id: "tkt_UMEDA_SKY", name: "空中庭園展望台", price: 2000,
        buyUrl: "https://www.skybldg.co.jp/en/observatory/",
        provenance: off("梅田藍天大廈 官方", "https://www.skybldg.co.jp/en/observatory/", JP_CHECKED), flags: [],
      }],
    },
    {
      id: "attr_OSA_004", googlePlaceIds: ["ChIJ_0Lgd2DnAGARV0X03lbPy-U","ChIJm7zVVu3nAGAR4EZQk-SPjMo"], cityName: "大阪",
      name: "通天閣 (Tsutenkaku Tower)", aliases: ["通天閣", "Tsutenkaku Tower(Observation deck)", "Tsutenkaku Tower", "通天閣展望台"],
      location: { lat: 34.6525, lng: 135.5063 },
      isPopular: true,
      description: "新世界的地標鐵塔，一般展望台可看大阪市景。",
      officialWebsite: "https://www.tsutenkaku.co.jp/",
      ticketOptions: [{
        id: "tkt_TSUTENKAKU", name: "一般展望台 (大人)", price: 1500,
        // 官網：年末年始另訂價格（2026-12-30～2027-01-03 大人 ¥1,800）
        priceByDate: [{ from: "2026-12-30", to: "2027-01-03", price: 1800, note: "年末年始價" }],
        buyUrl: "https://www.tsutenkaku.co.jp/annai/index.html",
        provenance: off("通天閣 官方 利用案內", "https://www.tsutenkaku.co.jp/annai/index.html"), flags: [],
      }],
    },
    {
      id: "attr_OSA_005", googlePlaceIds: ["ChIJ3eA7J_DdAGARil7_EwUaR_I"], cityName: "大阪",
      name: "阿倍野 HARUKAS 300 展望台 (Harukas 300)", aliases: ["ハルカス300", "あべのハルカス展望台", "HARUKAS 300", "Abeno Harukas 300"],
      location: { lat: 34.6460, lng: 135.5136 },
      isPopular: true,
      description: "日本最高大樓之一的 58～60 樓展望台。",
      officialWebsite: "https://www.abenoharukas-300.jp/",
      ticketOptions: [{
        id: "tkt_HARUKAS300", name: "入場券 (大人)",
        // 官網：WEB 前売券 ¥1,980、窗口與 WEB 當日券 ¥2,200。照「放官網最低價」的做法填 ¥1,980（門票放低，通票省的錢少算，保守），現場價寫在說明
        price: 1980, description: "網路預購價；現場或當天買 ¥2,200。",
        buyUrl: "https://www.abenoharukas-300.jp/observatory/ticket/",
        provenance: off("ハルカス300 官方 營業案內", "https://www.abenoharukas-300.jp/observatory/information.html"), flags: [],
      }],
    },
    {
      id: "attr_OSA_006", googlePlaceIds: ["ChIJIVA6O_jdAGARLWCtv8iBqrY"], cityName: "大阪",
      name: "四天王寺 (Shitennoji)", aliases: ["四天王寺", "Shitennoji Temple", "Shitennoji"],
      location: { lat: 34.6542, lng: 135.5164 },
      description: "日本最早的官寺之一。中心伽藍、庭園、寶物館分開收費。",
      officialWebsite: "https://www.shitennoji.or.jp/",
      ticketOptions: [{
        // 官網大人：中心伽藍 ¥500、庭園 ¥300、寶物館 ¥500，分開買。只放中心伽藍（最便宜、多數人只看這裡；通票涵蓋時少算，保守）
        id: "tkt_SHITENNOJI", name: "中心伽藍 (大人)", price: 500, description: "庭園另收 ¥300、寶物館另收 ¥500。",
        buyUrl: "https://www.shitennoji.or.jp/admission.html",
        provenance: off("四天王寺 官方 拝観ご案内", "https://www.shitennoji.or.jp/admission.html"), flags: [],
      }],
    },
    {
      id: "attr_OSA_007", googlePlaceIds: ["ChIJ2ySFjBTnAGAR3ngfXW-dwaU"], cityName: "大阪",
      name: "道頓堀 TOMBORI 河川遊船 (Tombori River Cruise)", aliases: ["とんぼりリバークルーズ", "Tombori River Cruise", "道頓堀遊船"],
      location: { lat: 34.6687, lng: 135.5018 },
      isPopular: true,
      description: "從道頓堀戎橋一帶出發，約 20 分鐘的河上遊船。",
      officialWebsite: "https://www.ipponmatsu.co.jp/cruise/tombori.html",
      ticketOptions: [{
        id: "tkt_TOMBORI", name: "乘船券 (大人)", price: 2000,
        buyUrl: "https://www.ipponmatsu.co.jp/cruise/tombori.html",
        provenance: off("一本松海運 とんぼりリバークルーズ 官方", "https://www.ipponmatsu.co.jp/cruise/tombori.html"), flags: [],
      }],
    },
    // ---- 京都 ----
    {
      id: "attr_KYO_001", googlePlaceIds: ["ChIJC5srCtQHAWARLy9qkFmHaxA"], cityName: "京都",
      name: "二條城 (Nijo-jo Castle)", aliases: ["元離宮二条城", "二条城", "Nijo-jo Castle", "Nijo Castle"],
      location: { lat: 35.0142, lng: 135.7482 },
      isPopular: true,
      description: "德川家康建造的城，二之丸御殿是國寶。",
      officialWebsite: "https://nijo-jocastle.city.kyoto.lg.jp/",
      ticketOptions: [
        {
          id: "tkt_NIJO_NINOMARU", name: "入城＋二之丸御殿 (一般)", price: 1300,
          buyUrl: "https://nijo-jocastle.city.kyoto.lg.jp/admission/fee/?lang=en",
          provenance: off("元離宮二条城 官方 料金", "https://nijo-jocastle.city.kyoto.lg.jp/admission/fee/?lang=en"), flags: [],
        },
        {
          id: "tkt_NIJO", name: "只入城 (一般)", price: 800,
          buyUrl: "https://nijo-jocastle.city.kyoto.lg.jp/admission/fee/?lang=en",
          provenance: off("元離宮二条城 官方 料金", "https://nijo-jocastle.city.kyoto.lg.jp/admission/fee/?lang=en"), flags: [],
        },
      ],
    },
    {
      id: "attr_KYO_002", googlePlaceIds: ["ChIJs4Cbj8oIAWARiBZl2-sBK6o"], cityName: "京都",
      name: "三十三間堂 (Sanjusangendo)", aliases: ["三十三間堂", "蓮華王院", "Sanjusangendo"],
      location: { lat: 34.9879, lng: 135.7718 },
      isPopular: true,
      description: "長 120 公尺的本堂供奉 1001 尊千手觀音像。",
      officialWebsite: "https://www.sanjusangendo.jp/",
      ticketOptions: [{
        id: "tkt_SANJUSANGENDO", name: "拝観 (一般)", price: 600,
        buyUrl: "https://www.sanjusangendo.jp/visit/",
        provenance: off("三十三間堂 官方 拝観", "https://www.sanjusangendo.jp/visit/"), flags: [],
      }],
    },
    // 以下 5 處照《【對照表】比價王：京都門票價格》（2026-12-09 查官網、金閣寺銀閣寺 Camilla 12-10 核對）。
    // 清水寺官網沒列金額（對照表用的是 JR 東海的旅遊頁，不是官方出處），所以先不放，免得出處標成官網
    {
      id: "attr_KYO_003", googlePlaceIds: ["ChIJvUbrwCCoAWARX2QiHCsn5A4"], cityName: "京都",
      name: "金閣寺 (Kinkaku-ji)", aliases: ["金閣寺", "鹿苑寺", "Kinkakuji", "Kinkaku-ji"],
      location: { lat: 35.0394, lng: 135.7292 },
      isPopular: true,
      description: "鹿苑寺的舍利殿，外牆貼金箔。",
      officialWebsite: "https://www.shokoku-ji.jp/kinkakuji/",
      ticketOptions: [{
        id: "tkt_KINKAKUJI", name: "拝観 (大人)", price: 500,
        buyUrl: "https://www.shokoku-ji.jp/kinkakuji/access/",
        provenance: off("相國寺 金閣寺 拝観案内", "https://www.shokoku-ji.jp/kinkakuji/access/"), flags: [],
      }],
    },
    {
      id: "attr_KYO_004", googlePlaceIds: ["ChIJ4W9CCwUJAWARyauI6BzKiiU"], cityName: "京都",
      name: "銀閣寺 (Ginkaku-ji)", aliases: ["銀閣寺", "慈照寺", "Ginkakuji", "Ginkaku-ji"],
      location: { lat: 35.027, lng: 135.7982 },
      isPopular: true,
      description: "慈照寺的觀音殿與枯山水庭園。2026-04-01 起拝觀料調整。",
      officialWebsite: "https://www.shokoku-ji.jp/ginkakuji/",
      ticketOptions: [{
        id: "tkt_GINKAKUJI", name: "拝観 (大人)", price: 1000,
        buyUrl: "https://www.shokoku-ji.jp/ginkakuji/access/",
        provenance: off("相國寺 銀閣寺 拝観案内", "https://www.shokoku-ji.jp/ginkakuji/access/"), flags: [],
      }],
    },
    {
      id: "attr_KYO_005", googlePlaceIds: ["ChIJk54PuAGqAWARwEgz_9o-nM0"], cityName: "京都",
      name: "天龍寺 (Tenryu-ji)", aliases: ["天龍寺", "Tenryuji", "Tenryu-ji"],
      location: { lat: 35.0156, lng: 135.6738 },
      isPopular: true,
      description: "嵐山的世界遺產，曹源池庭園。進諸堂要另加 ¥300。",
      officialWebsite: "https://www.tenryuji.com/",
      ticketOptions: [{
        id: "tkt_TENRYUJI", name: "庭園 (曹源池・百花苑)", price: 500,
        buyUrl: "https://www.tenryuji.com/visit/",
        provenance: off("天龍寺 官方 参拝案内", "https://www.tenryuji.com/visit/"), flags: [],
      }],
    },
    {
      id: "attr_KYO_006", googlePlaceIds: ["ChIJd9pWqK8IAWAR1L-X_-4WKew","ChIJq9zeJaMJAWARdZn9NuuvUxo","ChIJf1Crqa8IAWARfqdBNSI_lGA"], cityName: "京都",
      name: "京都塔 (Kyoto Tower)", aliases: ["京都タワー", "Kyoto Tower", "京都塔"],
      location: { lat: 34.9875, lng: 135.7593 },
      isPopular: true,
      description: "京都車站前的展望塔。",
      officialWebsite: "https://www.kyoto-tower.jp/",
      ticketOptions: [{
        id: "tkt_KYOTO_TOWER", name: "展望室 (大人)", price: 1000,
        buyUrl: "https://www.kyoto-tower.jp/fee/",
        provenance: off("京都塔 官方 料金", "https://www.kyoto-tower.jp/fee/"), flags: [],
      }],
    },
    {
      id: "attr_KYO_007", googlePlaceIds: ["ChIJQ8KtRhcGAWAR7XnOmoj6n4k"], cityName: "京都",
      name: "京都鐵道博物館 (Kyoto Railway Museum)", aliases: ["京都鉄道博物館", "Kyoto Railway Museum", "京都鐵道博物館"],
      location: { lat: 34.9871, lng: 135.7425 },
      isPopular: true,
      description: "JR 西日本的鐵道博物館，有蒸汽火車可搭。",
      officialWebsite: "https://www.kyotorailwaymuseum.jp/",
      ticketOptions: [{
        id: "tkt_KYOTO_RAILWAY_MUSEUM", name: "入館 (一般)", price: 1500,
        // 2027-03-01 起當天票 ¥1,900（JR 西日本 2026-11-02 新聞稿；前售 ¥1,800 這裡不算，取當天價保守）。新價沒寫結束日，先寫到 2099 年底
        priceByDate: [{ from: "2027-03-01", to: "2099-12-31", price: 1900, note: "2027-03-01 起改價" }],
        buyUrl: "https://www.kyotorailwaymuseum.jp/about/info/",
        provenance: off("京都鐵道博物館 官方 利用案內", "https://www.kyotorailwaymuseum.jp/about/info/"), flags: [],
      }],
    },
    // ---- 奈良 ----
    {
      id: "attr_NAR_001", googlePlaceIds: ["ChIJ05CPWJo5AWARJ31urWvbmR0"], cityName: "奈良",
      name: "東大寺大佛殿 (Todai-ji)", aliases: ["東大寺", "東大寺大仏殿", "Todaiji Temple", "Todai-ji", "Great Buddha Hall"],
      location: { lat: 34.6890, lng: 135.8398 },
      isPopular: true,
      description: "奈良大佛所在的大佛殿。法華堂、戒壇堂、東大寺博物館各自收費。",
      officialWebsite: "https://www.todaiji.or.jp/en",
      ticketOptions: [
        {
          id: "tkt_TODAIJI", name: "大佛殿 (大人)", price: 800,
          buyUrl: "https://www.todaiji.or.jp/en/information/haikan/",
          provenance: off("東大寺 官方 拝観案內", "https://www.todaiji.or.jp/en/information/haikan/"), flags: [],
        },
        {
          id: "tkt_TODAIJI_MUSEUM", name: "大佛殿＋東大寺博物館 共通券 (大人)", price: 1200,
          buyUrl: "https://www.todaiji.or.jp/en/information/haikan/",
          provenance: off("東大寺 官方 拝観案內", "https://www.todaiji.or.jp/en/information/haikan/"), flags: [],
        },
      ],
    },
    // ---- 神戶 ----
    {
      id: "attr_KOB_001", googlePlaceIds: ["ChIJweTiKACPAGARgqyoB9hC7rc"], cityName: "神戶",
      name: "神戶港塔 (Kobe Port Tower)", aliases: ["神戸ポートタワー", "Kobe Port Tower"],
      location: { lat: 34.6826, lng: 135.1867 },
      isPopular: true,
      description: "神戶港的紅色地標，2024 年整修後重新開幕。",
      officialWebsite: "https://www.kobe-port-tower.com/",
      ticketOptions: [
        {
          id: "tkt_KOBE_PORT_TOWER", name: "展望樓層 (大人)", price: 1000,
          buyUrl: "https://www.kobe-port-tower.com/en/?p=188",
          provenance: off("神戸ポートタワー 官方 Tickets and Fees", "https://www.kobe-port-tower.com/en/?p=188"), flags: [],
        },
        {
          id: "tkt_KOBE_PORT_TOWER_ROOF", name: "展望樓層＋屋頂甲板 (大人)", price: 1200,
          buyUrl: "https://www.kobe-port-tower.com/en/?p=188",
          provenance: off("神戸ポートタワー 官方 Tickets and Fees", "https://www.kobe-port-tower.com/en/?p=188"), flags: [],
        },
      ],
    },
  ],
  passes: [
    // 對話中的 Claude 讀官方條款（19 張，決定 66）。範圍只有地圖的規則標「沒寫清楚」，比價時不算錢
    // 官網設施頁有寫日期的公休，存原文時漏了，另外補（osaka-amazing-closures.ts）
    ...[OSAKA_AMAZING_1, OSAKA_AMAZING_2, OSAKA_AMAZING_KIX28].map(withOsakaClosures),
    KEIHAN_KYOTO_OSAKA_1DAY, KEIHAN_KYOTO_OSAKA_24H, KEIHAN_KYOTO_1DAY, KEIHAN_KYOTO_24H, KEIHAN_OSAKA_METRO_1DAY, JR_KANSAI_MINI, JR_KANSAI_WIDE, KANSAI_LITE_2, KANSAI_LITE_3, ONE_KANSAI_KYOTO, KINTETSU_RAIL_PASS_1DAY, KINTETSU_RAIL_PASS_2DAY, KINTETSU_RAIL_PASS_5DAY, KINTETSU_RAIL_PASS_5DAYPLUS, KOBE_MACHIMEGURI_AREA, KOBE_MACHIMEGURI_HANKYU,
    ...KANSAI_DAY_PASSES,
    // 大範圍 JR 通票：2026-12-09 先讀好存檔，等關西換真資料才掛進來（pipeline.ts 的說明）。
    // 這幾張同時在別的地區（北海道等）出現時，多地區比價會把兩區合成一段（lib/multi-region.ts）
    JAPAN_RAIL_PASS_7,
    TAKAYAMA_HOKURIKU,
    ISE_KUMANO,
    SSNK,
    // 2026-12-16 區域型通票補缺口：JR 西日本的關西出發區域票（往廣島、往北陸、全區）。
    // 全區票同時在福岡出現，關西＋福岡的行程會合成一段比（lib/multi-region.ts）
    JRW_KANSAI_HIROSHIMA, JRW_KANSAI_HOKURIKU, JRW_ALL_AREA,
    // 北陸拱型 Pass：東京經北陸到關西，同一張也掛東京，東京＋京都的行程會合成一段比
    JRW_HOKURIKU_ARCH,
  ],
};
