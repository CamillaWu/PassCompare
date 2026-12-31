import { PassSchema, type Attraction, type Pass } from "../types/schema";

// ==========================================
// 河口湖、富士吉田、忍野、山中湖的門票，和這一帶的通票補充（2026-12-30）
//
// 為什麼補：河口湖的通票早就上線，但一個景點門票都沒有，Mt.Fuji Pass 附的纜車、遊船、洞穴都算不出省多少。
// 價格：各設施官網的外國觀光客一般大人價（這一帶沒有外國人加價），促銷用原價；依日期浮動的填最低價，貴的日子寫在說明或 priceByDate。
// 座標：國土地理院住所查詢或 OpenStreetMap，沒有用 Google（條款不准存 Google 座標）。Google 地點 ID 還沒補。
// 每一筆的出處、沒補的設施和理由在 vault《【對照表】比價王：河口湖門票價格》。
//
// 通票原文（Mac scripts/private/sources/，gitignored；完整檔名寫在這裡，check-sources 才知道還在用）。引文一字不改照抄：
//   【F8 河口湖】Mt.Fuji Pass 販售頁 設施清單（官網原文 2026-12-30）.html
//   【F8 河口湖】富士山全景纜車 優惠套票（官網原文 2026-12-30）.html
// ==========================================

const CHECKED = "2026-12-30T00:00:00Z";
const off = (source_name: string, source_url: string) => ({ source_name, source_url, fetched_at: CHECKED, is_official: true });
const src = (id: string, name: string, url: string) => ({ id, tier: "terms" as const, name, url, fetched_at: CHECKED });

const ROPEWAY_URL = "https://www.mtfujiropeway.jp/guide/index.html";
const PASS_URL = "https://www.fujiyamaconnect.jp/tenant/66/product/MT-FUJIP1/";
const CRUISE_NEWS_URL = "https://www.fujikyu.co.jp/data/news_pdf/pdf_file1_1785725656.pdf";

export const KAWAGUCHIKO_ATTRACTIONS: Attraction[] = [
  {
    id: "attr_KGC_001", googlePlaceIds: ["ChIJVVWpiyZeGWARQnEv2dEkp08"], name: "河口湖富士山全景纜車 (Mt. Fuji Panoramic Ropeway)", cityName: "河口湖", isPopular: true,
    aliases: ["富士山パノラマロープウェイ", "～河口湖～ 富士山パノラマロープウェイ", "カチカチ山ロープウェイ", "天上山公園纜車", "Kachi Kachi Yama Ropeway"],
    description: "河口湖畔上天上山看富士山。來回 ¥1,200，單程 ¥800（2026-11-01 起的價格）。",
    officialWebsite: "https://www.mtfujiropeway.jp/", location: { lat: 35.504, lng: 138.772 },
    ticketOptions: [{ id: "tkt_KGC_ROPEWAY", name: "來回 (大人)", price: 1200, provenance: off("富士山全景纜車官網", ROPEWAY_URL), flags: [] }],
  },
  {
    id: "attr_KGC_002", googlePlaceIds: ["ChIJ4--VEiZeGWARcfjS0dFw7B0"], name: "河口湖遊覽船 天晴 (Lake Kawaguchiko Cruise Appare)", cityName: "河口湖", isPopular: true,
    aliases: ["河口湖遊覧船「天晴」", "河口湖遊覧船 天晴", "天晴號", "Appare"],
    description: "從船津碼頭出發，繞湖一圈約 20 分鐘。",
    officialWebsite: "https://www.fujigokokisen.jp/contents/appare/", location: { lat: 35.50307, lng: 138.76775 },
    ticketOptions: [{
      id: "tkt_KGC_APPARE", name: "乘船 (大人)", price: 1000,
      priceByDate: [{ from: "2027-01-19", to: "2027-01-19", closed: true, note: "停航日" }, { from: "2027-01-26", to: "2027-01-26", closed: true, note: "停航日" }],
      provenance: off("富士五湖汽船官網", "https://www.fujigokokisen.jp/contents/appare/price.php"), flags: [],
    }],
  },
  {
    id: "attr_KGC_003", googlePlaceIds: ["ChIJL7jIyupgGWARMDfArSEwykc"], name: "富士急樂園 (Fuji-Q Highland)", cityName: "河口湖", isPopular: true,
    aliases: ["富士急ハイランド", "富士急高原樂園", "Fuji-Q", "FujiQ"],
    description: "入園免費，玩設施才要票。一日暢玩券依日期 ¥6,000～7,900，這裡用最低價；只玩一兩項可以買單項券，大型雲霄飛車每項 ¥2,000。",
    officialWebsite: "https://www.fujiq.jp/", location: { lat: 35.48728, lng: 138.78155 },
    ticketOptions: [{ id: "tkt_KGC_FUJIQ", name: "一日暢玩券 (大人)", price: 6000, provenance: off("富士急樂園官網 票價", "https://www.fujiq.jp/ticket/"), flags: [] }],
  },
  {
    id: "attr_KGC_004", googlePlaceIds: ["ChIJ5a8Lp-pgGWARi9O86qTN2cU"], name: "Fujiyama Museum 富士山繪畫美術館", cityName: "河口湖",
    aliases: ["フジヤマミュージアム", "Fujiyama Museum"],
    description: "在富士急樂園旁，專收富士山的畫。",
    officialWebsite: "https://www.fujiq.jp/ticket/relate.html", location: { lat: 35.48446, lng: 138.77946 },
    ticketOptions: [{ id: "tkt_KGC_FUJIYAMA_MUSEUM", name: "入館 (大人)", price: 500, provenance: off("富士急樂園官網 周邊設施", "https://www.fujiq.jp/ticket/relate.html"), flags: [] }],
  },
  {
    id: "attr_KGC_005", googlePlaceIds: ["ChIJq6pmalfgG2ARNGCQeZwzhm8"], name: "富岳風穴 (Fugaku Wind Cave)", cityName: "河口湖", isPopular: true,
    aliases: ["富岳風穴", "富嶽風穴", "Fugaku Fuketsu"],
    description: "青木原樹海旁的熔岩洞。",
    officialWebsite: "https://www.mtfuji-cave.com/contents/wind_cave/", location: { lat: 35.47769, lng: 138.65765 },
    ticketOptions: [{ id: "tkt_KGC_FUGAKU", name: "入洞 (大人)", price: 350, provenance: off("富岳風穴・鳴澤冰穴官網", "https://www.mtfuji-cave.com/contents/wind_cave/"), flags: [] }],
  },
  {
    id: "attr_KGC_006", googlePlaceIds: ["ChIJ0-FaM23gG2ARchcxA1HH0W8"], name: "鳴澤冰穴 (Narusawa Ice Cave)", cityName: "河口湖", isPopular: true,
    aliases: ["鳴沢氷穴", "Narusawa Hyoketsu"],
    description: "全年都有冰的熔岩洞，和富岳風穴走路約 20 分鐘。",
    officialWebsite: "https://www.mtfuji-cave.com/contents/ice_cave/", location: { lat: 35.47479, lng: 138.66653 },
    ticketOptions: [{ id: "tkt_KGC_NARUSAWA", name: "入洞 (大人)", price: 350, provenance: off("富岳風穴・鳴澤冰穴官網", "https://www.mtfuji-cave.com/contents/ice_cave/"), flags: [] }],
  },
  {
    id: "attr_KGC_007", googlePlaceIds: ["ChIJ10KGdv3gG2ARpMrzby6zPYA"], name: "西湖蝙蝠洞 (Saiko Bat Cave)", cityName: "河口湖",
    aliases: ["西湖コウモリ穴", "西湖蝙蝠穴", "Saiko Bat Cave"],
    description: "富士山腳最大的熔岩洞之一，冬天讓蝙蝠冬眠，12-01～03-19 休館。",
    officialWebsite: "https://www.kawaguchiko.gr.jp/show_detail.php?id=9", location: { lat: 35.49443, lng: 138.67105 },
    ticketOptions: [{
      id: "tkt_KGC_BATCAVE", name: "入洞 (大人)", price: 350,
      priceByDate: [{ from: "12-01", to: "03-19", closed: true, note: "蝙蝠冬眠，冬天休館" }],
      provenance: off("富士河口湖町 觀光手冊", "https://www.town.fujikawaguchiko.lg.jp/upload/file/soumu/hisho/2024_gaido/07_kankouguide.pdf"), flags: [],
    }],
  },
  {
    id: "attr_KGC_008", googlePlaceIds: ["ChIJPw-9LBThG2AR5-vq1Q9pj-M"], name: "西湖療癒之里根場 (Saiko Iyashi-no-Sato Nenba)", cityName: "河口湖", isPopular: true,
    aliases: ["西湖いやしの里根場", "西湖合掌村", "Iyashi no Sato"],
    description: "重建的茅草屋聚落，看得到富士山。",
    officialWebsite: "https://saikoiyashinosatonenba.jp/", location: { lat: 35.50523, lng: 138.66151 },
    ticketOptions: [{ id: "tkt_KGC_NENBA", name: "入村 (大人)", price: 500, provenance: off("西湖療癒之里根場官網", "https://saikoiyashinosatonenba.jp/price/"), flags: [] }],
  },
  {
    id: "attr_KGC_009", googlePlaceIds: ["ChIJv5BWRU9eGWARdUrfJXihWsw"], name: "河口湖音樂與森林美術館 (Kawaguchiko Music Forest Museum)", cityName: "河口湖", isPopular: true,
    aliases: ["河口湖音楽と森の美術館", "河口湖音樂盒之森", "Kawaguchiko Music Forest"],
    description: "音樂盒與歐式庭園。平日 ¥1,800，週末假日 ¥2,100，這裡用平日價；新年、黃金週、盂蘭盆 ¥2,300。",
    officialWebsite: "https://kawaguchikomusicforest.jp/", location: { lat: 35.52237, lng: 138.76869 },
    ticketOptions: [{
      id: "tkt_KGC_MUSICFOREST", name: "入館 (大人)", price: 1800,
      priceByDate: [{ from: "2027-01-01", to: "2027-01-03", price: 2300, note: "旺季價" }, { from: "2027-05-01", to: "2027-05-05", price: 2300, note: "旺季價" }, { from: "2027-08-11", to: "2027-08-15", price: 2300, note: "旺季價" }],
      provenance: off("河口湖音樂與森林美術館官網", "https://kawaguchikomusicforest.jp/price/"), flags: [],
    }],
  },
  {
    id: "attr_KGC_010", googlePlaceIds: ["ChIJqRQSrFReGWAR3GDrOTZ81ac"], name: "久保田一竹美術館 (Itchiku Kubota Art Museum)", cityName: "河口湖", isPopular: true,
    aliases: ["久保田一竹美術館", "Itchiku Kubota Art Museum", "Kubota Itchiku Museum"],
    description: "辻花染和服作品。冬天有固定休館日，去之前看官網。",
    officialWebsite: "https://www.itchiku-museum.com/", location: { lat: 35.52736, lng: 138.75975 },
    ticketOptions: [{ id: "tkt_KGC_ITCHIKU", name: "入館 (大人)", price: 1500, provenance: off("久保田一竹美術館官網", "https://www.itchiku-museum.com/museum/access.html"), flags: [] }],
  },
  {
    id: "attr_KGC_011", googlePlaceIds: ["ChIJJ3FhwEdeGWARBYVAbrEQ7xY"], name: "河口湖美術館 (Kawaguchiko Museum of Art)", cityName: "河口湖",
    aliases: ["河口湖美術館", "Kawaguchiko Museum of Art"],
    description: "企劃展 ¥800，只有館藏展的時候 ¥500，這裡用館藏展的價格。週二休館。",
    officialWebsite: "https://fkchannel.jp/facility-01", location: { lat: 35.51929, lng: 138.77066 },
    ticketOptions: [{ id: "tkt_KGC_ARTMUSEUM", name: "館藏展 (大人)", price: 500, provenance: off("河口湖美術館官網", "https://fkchannel.jp/facility-01"), flags: [] }],
  },
  {
    id: "attr_KGC_012", googlePlaceIds: ["ChIJm9UyIrZfGWARr0YYUfYDHME"], name: "河口湖 Muse 館・與勇輝館 (Kawaguchiko Muse Museum)", cityName: "河口湖",
    aliases: ["河口湖ミューズ館", "与勇輝館", "河口湖ミューズ館・与勇輝館", "Kawaguchiko Muse Museum"],
    description: "與勇輝的人偶作品，在八木崎公園。",
    officialWebsite: "https://fkchannel.jp/facility-05", location: { lat: 35.51106, lng: 138.75287 },
    ticketOptions: [{ id: "tkt_KGC_MUSE", name: "入館 (大人)", price: 600, provenance: off("河口湖 Muse 館官網", "https://fkchannel.jp/facility-05"), flags: [] }],
  },
  {
    id: "attr_KGC_013", googlePlaceIds: ["ChIJjUW9ii1eGWARlWqrMZqkwI4"], name: "山梨寶石博物館 (Yamanashi Gem Museum)", cityName: "河口湖",
    aliases: ["山梨宝石博物館", "Yamanashi Gem Museum"],
    description: "週三休館（7、8 月不休）。",
    officialWebsite: "https://www.gemmuseum.jp/", location: { lat: 35.50596, lng: 138.76333 },
    ticketOptions: [{ id: "tkt_KGC_GEM", name: "入館 (大人)", price: 600, provenance: off("山梨寶石博物館官網", "https://www.gemmuseum.jp/visit/"), flags: [] }],
  },
  {
    id: "attr_KGC_014", googlePlaceIds: ["ChIJd9ejd2JhGWAReUsgkDUzHnM"], name: "山梨縣立富士山世界遺產中心 (Fujisan World Heritage Center)", cityName: "河口湖",
    aliases: ["山梨県立富士山世界遺産センター", "富士山世界遺產中心", "Yamanashi Prefectural Fujisan World Heritage Center"],
    description: "免費參觀。",
    officialWebsite: "https://www.fujisan-whc.jp/", location: { lat: 35.48587, lng: 138.77065 },
    ticketOptions: [{ id: "tkt_KGC_WHC", name: "入館 (免費)", price: 0, provenance: off("山梨縣立富士山世界遺產中心官網", "https://www.fujisan-whc.jp/"), flags: [] }],
  },
  {
    id: "attr_KGC_015", googlePlaceIds: ["ChIJc6BS_UxnGWARmeeuIEnjV9o", "ChIJtStN-zpnGWARZnuIn4LJI4g", "ChIJn274Ak1nGWARwS4CcqXwdV4"], name: "新倉山淺間公園 忠靈塔 (Arakurayama Sengen Park)", cityName: "河口湖", isPopular: true,
    aliases: ["新倉山浅間公園", "新倉富士浅間神社", "忠霊塔", "Chureito Pagoda"],
    description: "五重塔和富士山同框的地方，免費。",
    officialWebsite: "https://www.yamanashi-kankou.jp/kankou/spot/p1_4919.html", location: { lat: 35.50048, lng: 138.80082 },
    ticketOptions: [{ id: "tkt_KGC_ARAKURA", name: "入園 (免費)", price: 0, provenance: off("山梨縣觀光官網", "https://www.yamanashi-kankou.jp/kankou/spot/p1_4919.html"), flags: [] }],
  },
  {
    id: "attr_KGC_016", googlePlaceIds: ["ChIJEZpObLZmGWAR37VplmQXQ3g"], name: "富士山博物館 (Fujisan Museum)", cityName: "河口湖",
    aliases: ["ふじさんミュージアム", "富士吉田市歴史民俗博物館", "Fujisan Museum"],
    description: "富士吉田市的富士山信仰博物館，同一張票也能進御師舊外川家住宅。週二休館。",
    officialWebsite: "https://www.fujisan-net.jp/post_detail/2000538", location: { lat: 35.45807, lng: 138.80532 },
    // 官網寫共通券：兩個地點分開，只去其中一處也要買同一張
    includedPlaces: [{ id: "togawa", name: "御師舊外川家住宅", aliases: ["御師旧外川家住宅", "旧外川家住宅", "Togawa Oshi House"], location: { lat: 35.48003, lng: 138.79659 } }],
    ticketOptions: [{ id: "tkt_KGC_FUJISAN_MUSEUM", name: "入館 (大人)", price: 400, provenance: off("富士山 NET（山梨縣）", "https://www.fujisan-net.jp/post_detail/2000538"), flags: [] }],
  },
  {
    id: "attr_KGC_017", googlePlaceIds: ["ChIJcdvDBYVmGWAR2sl-lylgWCQ", "ChIJy0Rz4BRnGWARTWKbMQblA2s"], name: "忍野八海 榛之木林資料館・底拔池 (Hannoki Bayashi Museum)", cityName: "河口湖", isPopular: true,
    aliases: ["榛の木林資料館", "底抜池", "忍野八海 底抜池", "Hannoki Bayashi Shiryokan"],
    description: "忍野八海的池子大多免費，只有底拔池在資料館裡面，要買票。",
    officialWebsite: "https://oshino-navi.com/archives/gallery/79", location: { lat: 35.45952, lng: 138.83181 },
    ticketOptions: [{ id: "tkt_KGC_HANNOKI", name: "入館 (大人)", price: 300, provenance: off("忍野村觀光協會", "https://oshino-navi.com/archives/gallery/79"), flags: [] }],
  },
  {
    id: "attr_KGC_018", googlePlaceIds: ["ChIJE3gDPr1mGWARvFc9cmUhsQk"], name: "忍野忍者之里 (Oshino Shinobi no Sato)", cityName: "河口湖",
    aliases: ["忍野 しのびの里", "忍野しのびの里", "Oshino Ninja Village", "Shinobi no Sato"],
    description: "忍者主題園區，通行手形可看忍者秀、玩園內設施。",
    officialWebsite: "https://www.oshinoninja.com/", location: { lat: 35.45895, lng: 138.81523 },
    ticketOptions: [{ id: "tkt_KGC_SHINOBI", name: "通行手形 (大人)", price: 1900, provenance: off("忍野忍者之里官網", "https://www.oshinoninja.com/guide/index.html"), flags: [] }],
  },
  {
    id: "attr_KGC_019", googlePlaceIds: ["ChIJ7XAEvFllGWARzuOFjRmwzao", "ChIJYxe0FQhlGWAR3xp8OZOEYAw", "ChIJL9iZsrplGWARX1JG4JDX3gs"], name: "山中湖遊覽船 白鳥之湖 (Lake Yamanakako Cruise Swan Lake)", cityName: "河口湖", isPopular: true,
    aliases: ["山中湖遊覧船「白鳥の湖」", "白鳥の湖", "山中湖遊覧船", "Hakucho no Mizuumi"],
    description: "旭日丘碼頭出發的天鵝造型船（2026-04-01 起的價格）。",
    officialWebsite: "https://www.yamanakako-yuransen.jp/", location: { lat: 35.40163, lng: 138.87267 },
    ticketOptions: [{ id: "tkt_KGC_SWAN", name: "乘船 (大人)", price: 1200, provenance: off("山中湖遊覽船官網", "https://www.yamanakako-yuransen.jp/"), flags: [] }],
  },
  {
    id: "attr_KGC_020", googlePlaceIds: ["ChIJn7Jrb7llGWARr7unePQRy9g"], name: "山中湖花之都公園 清流之里 (Hananomiyako Park)", cityName: "河口湖",
    aliases: ["山中湖 花の都公園", "花の都公園", "清流の里", "Yamanakako Hananomiyako Koen"],
    description: "外圍花田免費，要票的是清流之里。4/16～10/15 ¥600，春秋 ¥360，12/1～3/15 免費。",
    officialWebsite: "https://www.yamanakako.info/hananomiyako_seiryu.php", location: { lat: 35.43955, lng: 138.85285 },
    ticketOptions: [{
      id: "tkt_KGC_HANANOMIYAKO", name: "清流之里 (大人)", price: 600,
      priceByDate: [{ from: "03-16", to: "04-15", price: 360, note: "春季價" }, { from: "10-16", to: "11-30", price: 360, note: "秋季價" }, { from: "12-01", to: "03-15", price: 0, note: "冬季免費" }],
      provenance: off("山中湖花之都公園官網", "https://www.yamanakako.info/hananomiyako_seiryu.php"), flags: [],
    }],
  },
];

// ---- Mt.Fuji Pass：補上附的設施和富士急行線 ----
//
// 為什麼不改讀出來的檔：extracted/ 是程式產生的，重讀會蓋掉。12-10 讀的那一頁只寫「含熱門設施」，沒有名單；
// 2026-12-30 在富士急集團的販售頁找到完整名單和「每處限 1 次」。1、2、3 日三頁的名單一樣。
type TransportCoverage = NonNullable<Pass["transportCoverage"]>;
const ONCE = "期間内で1回限り利用可能";
const OVERVIEW = "富士急行線全線に加え、河口湖・山中湖・本栖湖・西湖の周遊バスや、富士山駅～甲府駅、河口湖駅～御殿場駅～三島駅などの主要路線バスが乗り放題となります。";
const once = (sourceId: string, nameInTerms: string, quotes: string[]) =>
  ({ mode: "full" as const, nameInTerms, conditions: [{ kind: "once_per_pass" as const }], evidence: quotes.map(quote => ({ sourceId, quote })) });

const FUJIKYU_BUS = { nameInTerms: "富士急バス", aliases: ["Fujikyu Bus"] };
const RED_LINE = { nameInTerms: "河口湖周遊バス", aliases: ["Red-Line", "レッドライン", "Kawaguchiko Sightseeing Bus (Red-Line)"] };
const GREEN_LINE = { nameInTerms: "西湖周遊バス", aliases: ["Green-Line", "グリーンライン", "Saiko Sightseeing Bus (Green-Line)"] };
const BLUE_LINE = { nameInTerms: "鳴沢・精進湖・本栖湖周遊バス", aliases: ["本栖湖周遊バス", "Blue-Line", "ブルーライン", "Narusawa/Shojiko/Motosuko Sightseeing Bus (Blue-Line)"] };
const FUJIKKO = { nameInTerms: "ふじっ湖号", aliases: ["山中湖周遊バス", "富士吉田・忍野・山中湖周遊バス", "Fujiyoshida/Oshino/Lake Yamanaka Tour Bus Fujikko-go"] };

const RAIL_ALL = { nameInTerms: "富士急行線", aliases: ["富士山麓電気鉄道", "Fujikyu Railway"] };
// 這些票寫的是「乘車券」，特急要另買特急券。金額沒寫，照規則當成沒涵蓋（寧可少算）
const expressNotIncluded = (sourceId: string, quote: string): TransportCoverage["exclusions"] =>
  ["フジサン特急", "富士山ビュー特急", "富士回遊"].map(nameInTerms => ({ nameInTerms, kind: "surcharge", note: "只含乘車券，特急要另買特急券", evidence: [{ sourceId, quote }] }));

export function withMtFujiFacilities(pass: Pass): Pass {
  const tc = pass.transportCoverage!;
  const facility = (name: string) => once("mtfujishop", name, [name, ONCE]);
  return PassSchema.parse({
    ...pass,
    startTrigger: "first_use",
    coverage: [
      facility("富士山パノラマロープウェイ"), facility("河口湖遊覧船「天晴」"), facility("山中湖遊覧船「白鳥の湖」"),
      facility("富岳風穴"), facility("鳴沢氷穴"), facility("フジヤマミュージアム"),
    ],
    perks: [
      // 富士急樂園的「1 回券」能玩哪些設施，販售頁沒寫。景點價是一日暢玩券，拿來抵會高估，所以只提示
      { nameInTerms: "富士急ハイランド", match: { ticketId: "tkt_KGC_FUJIQ", method: "manual" },
        offer: { kind: "gift", text: "含 1 張單項設施券（1回券）" }, note: "官網沒寫能玩哪幾項，而且不是一日暢玩券，所以沒算進省下的錢",
        evidence: [{ sourceId: "mtfujishop", quote: "富士急ハイランド（1回券）" }] },
      { nameInTerms: "ぐりんぱ・イエティ", offer: { kind: "gift", text: "含遊樂園ぐりんぱ入園券、滑雪場イエティ觀覽券" }, note: "在御殿場側，不在河口湖，這裡沒有收錄門票",
        evidence: [{ sourceId: "mtfujishop", quote: "ぐりんぱ（入園券）・イエティ（観覧券）" }] },
    ],
    transportCoverage: {
      ...tc,
      // 原本那條「富士山周邊巴士與電車」不確定的規則留在最前面：其他路線巴士官網只寫「主要路線」，還是判斷不了
      rules: [
        ...tc.rules,
        { operators: [RAIL_ALL], modes: ["rail"], scope: { kind: "all_lines" }, certainty: "stated", evidence: [{ sourceId: "mtfujishop", quote: OVERVIEW }] },
        { operators: [FUJIKYU_BUS], modes: ["bus"], scope: { kind: "listed_lines", lines: [RED_LINE, GREEN_LINE, BLUE_LINE, FUJIKKO] }, certainty: "stated", evidence: [{ sourceId: "mtfujishop", quote: OVERVIEW }] },
      ],
      exclusions: [...tc.exclusions, ...expressNotIncluded("mtfujishop", "鉄道・バス（乗車券）")],
    },
    purchaseNotes: {
      ...pass.purchaseNotes,
      note: "附的設施每處限用 1 次。買了之後 90 天內要開始用，日本國籍或住在日本的人不能買。要用能上網的手機出示，截圖和列印都不行。名單上的本栖湖遊覽船目前停航。",
      evidence: [
        ...(pass.purchaseNotes?.evidence ?? []),
        { sourceId: "mtfujishop", quote: "※日本国籍および日本在住の方はご購入いただけません。" },
        { sourceId: "mtfujishop", quote: "※購入後90日以内に使用を開始してください。" },
      ],
    },
    sources: [...(pass.sources ?? []), src("mtfujishop", "Mt.Fuji Pass 販售頁｜フジヤマコネクト（富士急集團）", PASS_URL)],
  });
}

// ---- 纜車的官方套票 ----
//
// 為什麼手寫：規則只有「哪幾樣各一次、哪些車、幾天」，讀的步驟不會多查出什麼。
// 為什麼要加：纜車和遊船分開買比套票貴，不列的話 Mt.Fuji Pass 會被比得太划算。
const ropewayCombo = (o: Pick<Pass, "id" | "name" | "price" | "groupName" | "rawTerms"> & { boat: boolean; quote: string; rules?: TransportCoverage["rules"]; exclusions?: TransportCoverage["exclusions"]; note: string }): Pass => PassSchema.parse({
  id: o.id, name: o.name, groupName: o.groupName, category: o.rules ? "transport" : "attraction", price: o.price,
  validity: { type: "consecutive_days", days: 2 }, startTrigger: "first_use",
  coverage: [
    o.boat
      // 套票頁沒寫單程或來回，富士急的新聞稿寫明是來回
      ? { ...once("ropeway", "富士山パノラマロープウェイ", [o.quote]), evidence: [{ sourceId: "ropeway", quote: o.quote }, { sourceId: "cruisenews", quote: "内容：富士山パノラマロープウェイ（往復）＋遊覧船「天晴」or「アンソレイユ」（片道）" }] }
      : once("ropeway", "富士山パノラマロープウェイ", [o.quote]),
    ...(o.boat ? [once("ropeway", "河口湖遊覧船「天晴」", [o.quote])] : []),
  ],
  ...(o.rules ? { transportCoverage: { rules: o.rules, exclusions: o.exclusions ?? [] } } : {}),
  purchaseNotes: {
    refund: { kind: "not_after_activation", note: "開始使用後不能退", evidence: [{ sourceId: "ropeway", quote: "※使用開始後の払い戻しはできません。" }] },
    note: o.note, evidence: [{ sourceId: "ropeway", quote: "有効期限：２日間" }],
  },
  provenance: off("富士山全景纜車官網", ROPEWAY_URL),
  sources: [src("ropeway", "お得なきっぷ｜富士山パノラマロープウェイ", ROPEWAY_URL), ...(o.boat ? [src("cruisenews", "大石公園ライン 新聞稿｜富士急行（套票內容：纜車來回＋遊船）", CRUISE_NEWS_URL)] : [])],
  flags: [], applicableArea: { cities: ["河口湖"] }, rawTerms: o.rawTerms,
});

const BOAT_NOTE = "纜車是來回；遊船可以改搭往大石公園的 アンソレイユ 號（單程），兩艘選一艘。在纜車站、遊船碼頭、河口湖站買。";
const LOOP_QUOTE = "ロープウェイおよび河口湖遊覧船（天晴またはアンソレイユ）のセット券と河口湖・西湖・本栖湖周遊バスが２日間乗り放題となるお得なきっぷ。";
const RAIL_ROPE_QUOTE = "ロープウェイの往復乗車券と富士急行線が２日間乗り放題となるお得なきっぷ。";

export const KAWAGUCHIKO_COMBO_PASSES: Pass[] = [
  ropewayCombo({
    id: "pass_ATT_KGC_CRUISESET", name: "纜車＋遊船", groupName: "河口湖纜車遊船套票", price: 1700, boat: true, note: BOAT_NOTE,
    quote: "ロープウェイ乗り場から徒歩すぐの場所にある「河口湖遊覧船　天晴」または「大石公園ライン　アンソレイユ」のチケットとのセット券です。",
    rawTerms: "富士山全景纜車來回＋河口湖遊覽船各一次，2 天內用完；大人 ¥1,700。",
  }),
  ropewayCombo({
    id: "pass_TRN_KGC_LOOP2", name: "纜車＋遊船＋周遊巴士 2 日", groupName: "河口湖周遊 Pass", price: 3300, boat: true, note: BOAT_NOTE, quote: LOOP_QUOTE,
    // 只寫周遊巴士三線，沒寫一般路線巴士，所以不像 ¥1,500 的巴士券那樣對到整個地區
    rules: [{ operators: [FUJIKYU_BUS], modes: ["bus"], scope: { kind: "listed_lines", lines: [RED_LINE, GREEN_LINE, BLUE_LINE] }, certainty: "stated", evidence: [{ sourceId: "ropeway", quote: LOOP_QUOTE }] }],
    rawTerms: "富士山全景纜車來回＋河口湖遊覽船各一次，加河口湖、西湖、本栖湖周遊巴士 2 天不限次數；大人 ¥3,300。",
  }),
  ropewayCombo({
    id: "pass_TRN_KGC_RAILROPE", name: "纜車＋富士急行線 2 日", groupName: "Fujikyu Rail & Rope Coupon", price: 2700, boat: false, quote: RAIL_ROPE_QUOTE,
    note: "只在網路上賣。特急要另買特急券。",
    rules: [{ operators: [RAIL_ALL], modes: ["rail"], scope: { kind: "all_lines" }, certainty: "stated", evidence: [{ sourceId: "ropeway", quote: RAIL_ROPE_QUOTE }] }],
    exclusions: expressNotIncluded("ropeway", RAIL_ROPE_QUOTE),
    rawTerms: "富士山全景纜車來回一次，加富士急行線（大月～河口湖）2 天不限次數；大人 ¥2,700。",
  }),
];
