/**
 * 給地區找出有哪些票（F4 核心，第 ① 步：找票清單）
 *
 * 只給地區名，Gemini 搭 Google 搜尋列出這個地區可以用的通票，程式對照標準答案的「系列」算召回率。
 * 設計、標準答案、門檻見 vault：03 驗證/考題/【評測】比價王：給地區找出有哪些票
 *
 * 執行：npm run extract:region -- okinawa --runs=3          （要搜尋，只能付費；跑之前先報費用給 Camilla）
 *       npm run extract:region -- okinawa --runs=3 --split3 --platforms   第三輪：分三類問＋售票平台（每次 6 個請求）
 *       npm run extract:region -- okinawa --recheck=<批次>   用存下來的 AI 回答重新比對，不呼叫 AI
 *
 * 為什麼 prompt 不提示標準答案裡的票：這個測試要量的是「新地區沒人設定時找得全不全」（F4），
 * 提示「也要找只在 App 賣的票」之類，等於把我們查到的答案偷偷告訴 AI，分數會虛高。
 * prompt 只能寫所有地區都通用的話。
 */
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "fs";
import { join } from "path";
import { ROOT, MODEL, RUNS, PROVIDER, callAI, requireEnv, spent } from "./lib";
import { safeFetch } from "../../lib/safe-fetch";

export interface Family {
  id: number;
  name: string;
  main: boolean;            // 主要系列：一個都不能漏（門檻①，2026-12-01 Camilla 選乙）
  match: RegExp[];          // 全部符合才算這個系列；依陣列順序比對，先對到的算數
  score?: "none" | "wrong"; // none＝不計分（Go!Go!，可能停售）；wrong＝標準答案勾「不算」的
}

/**
 * 標準答案的系列（評測文件「系列分組與主要系列」，2026-12-01 Camilla 確認）。
 * 順序有意義：名字裡含「ゆいレール」的周遊パス、バスモノパス要先比，不然會被算成單軌電車系列。
 * 名稱比對只是先分好讓人看，報告裡每一筆都列出 AI 原本寫的名字，由人確認（批改時發現對錯就改這裡）。
 */
export const REGIONS: Record<string, { query: string; families: Family[] }> = {
  okinawa: {
    query: "沖繩本島（日本沖繩縣）",
    families: [
      { id: 4, name: "バスモノパス", main: true, match: [/バスモノ|bus ?mono/i] },
      // 2026-12-01 第一次實跑：AI 列的舊商品。リウボウ旅行的「エンジョイフリーパス」頁現在賣的是とくとくパス，
      // AI 寫的「美麗海＋11 處設施、¥4,300」是改版前的內容 → 過時的票，算錯（Camilla 確認）
      { id: 0, name: "美ら海エンジョイパス（舊商品，算錯）", main: false, score: "wrong", match: [/エンジョイ|enjoy ?pass/i] },
      // 2026-12-02 第三輪：「OKINAWA ENJOY PASS」被分進樂享，所以舊商品這條移到樂享前面
      { id: 13, name: "樂享周遊券", main: true, match: [/樂享|乐享|have fun in okinawa|楽しい沖縄/i] },
      { id: 12, name: "Okinawa FunPASS", main: true, match: [/fun ?pass|好好玩沖繩/i] },
      { id: 11, name: "JTB とくとくパス", main: true, match: [/とくとく|tokutoku/i] },
      { id: 0, name: "Go!Go! 四合一（不計分）", main: false, score: "none", match: [/go ?! ?go|gogo/i] },
      // 2026-12-01 第一次實跑：「沖縄路線バス オフ・ピーク1日パス」沒對到，補「路線バス…パス」
      { id: 2, name: "沖縄路線バス周遊パス", main: true, match: [/周遊パス|路線バス.*パス|路線バス周遊|路線巴士周遊|OTOPa|okinawa bus pass|bus.*pass/i] },
      // 2026-12-01 第一次實跑：AI 找到、標準答案漏的真票（官方頁 yanbaru-expressbus.com/freepass），Camilla 勾「算」→ 第 20 個系列
      { id: 20, name: "古宇利フリーきっぷ（やんばる急行三島線）", main: false, match: [/古宇利.*(フリー|自由)|三島線.*(フリー|乗り放題)/] },
      { id: 14, name: "東京バス（沖縄）フリーパス", main: false, match: [/東京バス|東京巴士|tokyo ?bus/i] },
      { id: 15, name: "沖縄エアポートシャトル", main: true, match: [/エアポートシャトル|airport shuttle|機場接駁/i] },
      { id: 17, name: "美ら海水族館企画きっぷ", main: false, match: [/企画きっぷ|企劃/] },
      { id: 18, name: "やんばる急行＋美ら海門票套票", main: false, match: [/やんばる急行|山原急行|yanbaru express/i, /美ら海|美麗海|水族館|aquarium/i] },
      // 要有「往復」才算：只寫やんばる急行的（例：古宇利フリーきっぷ）第一次實跑被誤分到這裡
      { id: 16, name: "やんばる急行 往復券", main: false, match: [/やんばる急行|山原急行|yanbaru express/i, /往復|來回|round/i] },
      { id: 9, name: "117 高速巴士來回券", main: true, match: [/117/] },
      { id: 10, name: "沖縄巴士高速來回 9 折", main: false, match: [/沖縄バス|沖繩巴士|okinawa bus/i, /往復|來回|round/i] },
      { id: 5, name: "土日祝1日限定フリー乗車券", main: false, match: [/土日祝|週末|weekend/i] },
      { id: 6, name: "首里城コラボ乗車券", main: false, match: [/コラボ|復興記念|首里城.*(乗車券|巴士|バス)/] },
      { id: 7, name: "読谷村社區巴士 1日券", main: false, match: [/読谷|讀谷|yomitan/i] },
      { id: 8, name: "南城市社區巴士 1日券", main: false, match: [/南城|nanjo|N ?バス/i] },
      { id: 3, name: "那霸巴士 1日乗り放題パスポート", main: false, match: [/那覇バス|那霸巴士|naha bus/i] },
      { id: 0, name: "SUSHI RAIL!（標準答案：不算）", main: false, score: "wrong", match: [/sushi/i] },
      { id: 0, name: "やんばるグルっと（標準答案：不算）", main: false, score: "wrong", match: [/グルっと|環遊/] },
      { id: 1, name: "單軌電車搭到飽（ゆいレール）", main: true, match: [/ゆいレール|モノレール|yui ?rail|monorail|單軌|单轨/i] },
      { id: 19, name: "Klook 沖繩景點通票", main: false, match: [/klook/i] },
      // 2026-12-02 第三輪：AI 找到、標準答案沒有的，Claude 用瀏覽器查證、Camilla 勾選
      { id: 21, name: "LeaLea 接駁巴士 美浜アメリカンビレッジ 1日券", main: false, match: [/lealea|アメリカンビレッジ|american ?village/i] },
      { id: 0, name: "那覇市文化施設共通入場券 WAKUWAKU（2025-08 停售，算錯）", main: false, score: "wrong", match: [/wakuwaku|文化施設共通/i] },
      { id: 0, name: "ジンベエ・マリン＋美ら海套票（找不到現行販售頁，算錯）", main: false, score: "wrong", match: [/ジンベエ|じんべえ|jinbei|美ら海高速船|第一マリン/i, /水族館|aquarium|セット/i] },
      // 只有船票（ジンベエ・マリン往復乗船券）：查證表說「船票本身不是通票」；看不出是不是來回優惠，先不計分
      { id: 0, name: "ジンベエ・マリン 船票（不是通票，不計分）", main: false, score: "none", match: [/ジンベエ|じんべえ|jinbei|美ら海高速船|第一マリン/i] },
      { id: 0, name: "沖縄 8 大観光施設パス（舊名稱或停售，算錯）", main: false, score: "wrong", match: [/8大|８大|eight okinawa/i] },
      { id: 0, name: "那覇ナイトパス（範圍外：酒吧，不計分）", main: false, score: "none", match: [/ナイトパス|night ?pass/i] },
      { id: 0, name: "152 番お帰りバス無料チケット（不是買的票，不計分）", main: false, score: "none", match: [/お帰りバス|152/] },
    ],
  },
  /**
   * 東京：F4 第二個地區（2026-12-08 Camilla 定）。標準答案見 vault《評測：給地區找出有哪些票（東京）》，
   * 範圍選甲（23 區＋機場進市區），38 張候選 Camilla 勾完、併成 33 個系列（主要 11 個）。
   *
   * query 只寫地區，不提機場：沖繩的 query 也只寫「沖繩本島」，提機場等於提示答案（機場組合票是主要系列）。
   *
   * 順序有意義（先對到的算數）：
   * - 名字裡帶「Tokyo Subway Ticket」的組合票（Skyliner、京急、利木津、景點套票、Tokyo City Pass）要在 Tokyo Subway Ticket 本身之前
   * - 「Klook Pass Greater Tokyo」要在 Greater Tokyo Pass 之前；THE TOKYO PASS 常寫發行 Klook，要在 Klook 之前
   * - 範圍外（箱根、鎌倉、川越、JR 廣域…）放最前面：照範圍甲不算，AI 列出來不扣分，也不能被分進東急、京王系列
   */
  tokyo: {
    query: "東京市區（日本東京都 23 區）",
    families: [
      { id: 0, name: "範圍外：近郊與廣域的票（不計分）", main: false, score: "none", match: [/wide ?pass|廣域|広域|箱根|hakone|鎌倉|kamakura|江ノ島|江の島|江之島|enoshima|日光|nikko|川越|kawagoe|高尾|takao|みなとみらい|横浜|橫濱|yokohama|三崎|葉山|成田開運|kaiun|秩父|西武|seibu/i] },
      { id: 0, name: "東京トラベル1DAY&2DAYパス（2019 停售，算錯）", main: false, score: "wrong", match: [/東京トラベル|tokyo travel ?(1|one)/i] },
      // Camilla 12-08 勾不算：搜尋找不到東京版，可能是 AI 把別的城市搬過來
      { id: 0, name: "Go City Tokyo Pass（找不到東京版，算錯）", main: false, score: "wrong", match: [/go ?city/i] },
      // 2026-12-08 ① 批改（Camilla 選「照建議」）：AI 列了、標準答案沒有的，分成不計分與算錯
      { id: 0, name: "小田急線1日全線フリー（範圍外，不計分）", main: false, score: "none", match: [/小田急|odakyu/i, /全線|1日|一日|one-?day/i] },
      { id: 0, name: "SKY HOP BUS（觀光巴士，不計分）", main: false, score: "none", match: [/sky ?hop|スカイホップ|雙層觀光巴士/i] },
      { id: 0, name: "回數券（不計分）", main: false, score: "none", match: [/回数券|回數券|coupon ticket/i] },
      { id: 0, name: "淺草・晴空塔觀光紀念往復きっぷ（查不到現況，不計分）", main: false, score: "none", match: [/観光記念|觀光紀念/] },
      { id: 0, name: "羽田空港往復きっぷ（只找到 2020 年新聞稿，不計分）", main: false, score: "none", match: [/羽田空港往復|羽田機場往返/] },
      { id: 0, name: "東京ドームシティ 得10チケット（單一設施，算錯）", main: false, score: "wrong", match: [/得10|toku ?10/i] },
      { id: 0, name: "いつでも浅草！年間パスポート（年票，算錯）", main: false, score: "wrong", match: [/いつでも浅草|年間パスポート|年間通行證/] },
      { id: 0, name: "UENO WELCOME PASSPORT（找不到現行頁，算錯）", main: false, score: "wrong", match: [/ueno ?welcome|上野.*共通入場/i] },
      { id: 23, name: "Tokyo City Pass", main: true, match: [/city ?pass|シティパス|城市通/i] },
      { id: 31, name: "Skyliner & 帝都タクシー", main: false, match: [/スカイライナー|skyliner/i, /タクシー|taxi|計程車/i] },
      { id: 17, name: "Skyliner & Tokyo Subway Ticket", main: true, match: [/スカイライナー|skyliner/i, /subway|地下鉄|地下鐵|地鐵|メトロ/i] },
      // ① 批改補的（2026-12-08）：京成官網的 Skyliner 優惠票（單程、來回）。平台轉賣的一般 Skyliner 車票價錢跟優惠票一樣，也算找到這個系列
      { id: 35, name: "Skyliner 優惠票（單程、來回）", main: false, match: [/スカイライナー|skyliner/i] },
      { id: 19, name: "リムジン＆サブウェイパス", main: true, match: [/リムジン|limousine|利木津/i, /subway|サブウェイ|地下鉄|地下鐵|地鐵/i] },
      // 第 36 張：只在 Trip.com 看到、價錢等於兩張單程，沒有折扣就不是優惠票 → 不計分（2026-12-08 Camilla 同意）
      { id: 0, name: "利木津巴士 來回票（沒有折扣，不計分）", main: false, score: "none", match: [/リムジン|limousine|利木津/i, /往復|來回|round/i] },
      { id: 18, name: "京急 羽田＋地下鐵", main: true, match: [/京急|keikyu|羽得/i, /羽田|haneda|羽得|subway|地下鉄|地下鐵|ちか鉄/i] },
      { id: 20, name: "N'EX 往復", main: true, match: [/n'?ex|成田エクスプレス|成田特快|narita express/i] },
      { id: 21, name: "モノレール＆山手線内割引きっぷ", main: false, match: [/山手線内割引|山手線內|yamanote line (area )?discount/i] },
      { id: 12, name: "モノレール＆都区内パス", main: false, match: [/モノレール|monorail|單軌/i, /都区内|都區內|tokunai|tokyo area/i] },
      { id: 34, name: "東京モノレール沿線お散歩1dayパス", main: false, match: [/モノレール|monorail|單軌/i, /お散歩|osanpo|散步|1 ?day|1日|一日/i] },
      { id: 11, name: "のんびりホリデーSuicaパス", main: false, match: [/のんびり|nonbiri|holiday ?suica/i] },
      { id: 22, name: "ぐるっとパス", main: true, match: [/ぐるっと|grutto|gurutto/i] },
      { id: 30, name: "東京 Metro 景點＋地下鐵套票", main: false, match: [/スカイツリー|skytree|晴空塔|東京タワー|tokyo tower|東京鐵塔|shibuya ?sky/i, /subway|地下鉄|地下鐵|地鐵/i] },
      // ① 批改補的：晴空塔官方的 Enjoy Pack（展望台＋水族館、美術館、巴士等），照 12-08 決定甲併成一個系列
      { id: 40, name: "晴空塔 Enjoy Pack 組合票", main: false, match: [/エンジョイパック|enjoy ?pack|享樂包/i] },
      // ① 批改補的：台場周遊券（JTB るるぶ、KKday 賣）。要在 KKday、Klook 前面，不然被分成平台自己的通票
      { id: 39, name: "お台場周遊券", main: false, match: [/^(?!.*(ゆりかもめ|yurikamome|百合海鷗|りんかい|rinkai|臨海)).*(お台場|台場|odaiba)/i, /周遊|週遊|pass|パス|通行證/i] },  // 排除ゆりかもめ、臨海線的一日券（名字也常有台場）
      { id: 24, name: "THE TOKYO PASS", main: false, match: [/the tokyo pass|mytokyopass/i] },
      { id: 25, name: "Klook Pass", main: false, match: [/klook/i, /pass|通票/i] },
      { id: 33, name: "KKday Pass 東京", main: false, match: [/kkday/i, /pass|通票/i] },
      { id: 26, name: "樂享周遊券（Have Fun in Tokyo）", main: false, match: [/have ?fun|樂享|乐享|1 ?week free/i] },
      { id: 13, name: "Greater Tokyo Pass", main: true, match: [/greater ?tokyo|グレーター東京|大東京/i] },
      // 私鐵＋地下鐵的共通券要在東急、京王一日券之前：名字都有東急、京王
      { id: 16, name: "私鐵＋地下鐵共通券", main: false, match: [/京王|東急|keio|tokyu|小田急|odakyu|東京周遊パス/i, /メトロ|metro|都営|都營|toei|地下鉄|地下鐵/i] },
      { id: 29, name: "東急 Q SKIP 組合票", main: false, match: [/東急|tokyu|q ?skip/i, /shibuya ?sky|万葉|萬葉|中華街|スカイ|湯/i] },
      { id: 15, name: "東急一日券（世田谷線、ワンデー、トライアングル）", main: false, match: [/世田谷線|setagaya|トライアングル|triangle|東急.*(ワンデー|1日|一日|one-?day)|tokyu.*(one-?day|1-?day)/i] },
      { id: 27, name: "京王一日券", main: false, match: [/京王|keio/i, /井の頭|井之頭|inokashira|1日|一日|one-?day/i] },
      { id: 10, name: "東京フリーきっぷ", main: true, match: [/東京フリー|tokyo free|東京自由|東京環遊|東京一日券/i] },
      { id: 9, name: "JR 都区内パス", main: true, match: [/都区内パス|都區內|tokunai|東京都市地區|tokyo area pass/i] },
      { id: 1, name: "Tokyo Subway Ticket", main: true, match: [/subway.{0,12}ticket|サブウェイ.{0,6}チケット|地下鐵通票|地鐵通票|地下鐵券/i] },
      { id: 3, name: "東京メトロ24時間券", main: false, match: [/メトロ|metro|地鐵|地下鐵/i, /24 ?時間券|24-?hour|24 ?小時/i] },
      { id: 2, name: "東京メトロ・都営地下鉄共通1日乗車券", main: false, match: [/(メトロ|metro).*(都営|都營|toei)|(都営|都營|toei).*(メトロ|metro)/i, /1日|一日|one-?day|1-?day/i] },
      { id: 5, name: "都營巴士一日券", main: false, match: [/都営バス|都營巴士|toei bus/i] },
      { id: 6, name: "都電一日券", main: false, match: [/都電|さくらトラム|sakura tram|荒川線/i] },
      { id: 4, name: "都営まるごときっぷ", main: true, match: [/まるごと|marugoto|都営.*(1日|一日)|都營.*(一日|通票)|toei.*(one-?day|1-?day)/i] },
      { id: 7, name: "ゆりかもめ", main: false, match: [/ゆりかもめ|yurikamome|百合海鷗/i] },
      { id: 8, name: "りんかい線", main: false, match: [/りんかい|rinkai|臨海線/i] },
      { id: 14, name: "京成 下町日和きっぷ", main: false, match: [/下町日和|shitamachi ?biyori/i] },
      { id: 28, name: "東武 台東・墨田 下町周遊きっぷ", main: false, match: [/台東.*墨田|下町周遊/i] },
      // ① 批改補的：東武巴士的一日券（晴空塔接駁上野・淺草線、足立、土日 HAPPY）
      { id: 38, name: "東武巴士一日券", main: false, match: [/東武バス|東武巴士|tobu bus|スカイツリーシャトル|晴空塔接駁|足立一日|土日 ?happy/i] },
      { id: 36, name: "IKEBUS 1日乗車券", main: false, match: [/ikebus/i] },
      { id: 37, name: "東京BRT 一日乗車券", main: false, match: [/brt/i] },
    ],
  },
  /**
   * 奧地利：F4 第三個地區（2026-12-09 Camilla 定）。標準答案見 vault《評測：給地區找出有哪些票（奧地利）》，
   * 範圍選乙（產品現有的奧地利地區：維也納＋薩爾斯堡＋哈修塔特一帶＋德國貝希特斯加登・國王湖，鷹巢不算），
   * 兩輪 43 張候選 Camilla 勾完、併成 29 個系列（主要 10 個）。
   *
   * query 只寫地區，不提機場、火車通票：跟沖繩、東京一樣，提了等於提示答案（CAT、Einfach-Raus 是主要系列）。
   *
   * 順序有意義（先對到的算數；比對字串含發行單位）：
   * - 名字裡帶「Wien／Vienna」的卡（Vienna City Card、Vienna PASS、EasyCityPass、Best of Vienna）要在 Wiener Linien 時間票之前，
   *   不然 Vienna City Card 48h 會被當成停售的 48 Stunden WIEN
   * - Haus der Musik＋Mozarthaus（算）、猶太博物館＋Mozarthaus（算錯）要在薩爾斯堡莫札特組合票（不算）之前
   * - Salzburg Card 要在薩爾斯堡 24 小時票之前（Salzburg Card 也有 24h）
   * - 三種 Freizeit 票先比邦名（上奧地利、VOR），剩下的才算薩爾斯堡
   * - Interrail Austria 在 Global 之前；只寫「Eurail Pass」看不出是哪種，留給人判斷
   */
  austria: {
    // 12-16 Camilla 選丙：評測範圍改成全奧地利（原本 12-09 範圍乙只有 4 區）。
    // 再選甲：全國／州級交通、州首府城市卡全算；住宿客卡、區域卡只算熱門觀光區（Statistik Austria 2025 過夜人次）。
    query: "奧地利全國，以及德國貝希特斯加登（國王湖）",
    families: [
      // 範圍外：鷹巢（Camilla 12-09 說忽略）、鄰國的票
      { id: 0, name: "範圍外：鷹巢、鄰國的票（不計分）", main: false, score: "none", match: [/kehlstein|eagle'?s nest|鷹巢|budapest|münchen|munich|mvv/i] },
      // 12-16 Camilla 勾全奧地利候選表時沒勾的（不計分）。她的理由：客群主要是奧地利、德國與鄰近自駕家庭度假客，非德語區旅客極少去。
      // 要放在前面，才不會被下面較寬的規則（Freizeit、Dachstein、welcome card）吃掉
      { id: 0, name: "全奧地利範圍 Camilla 沒勾的（施泰爾馬克、克恩頓、布爾根蘭、下奧地利州卡、薩爾巴赫、施拉德明、小瓦爾瑟谷住宿卡、隆高；不計分）", main: false, score: "none", match: [/steiermark|styria|verbundlinie|k(ä|ae)rnten|carinthia|w(ö|oe)rthersee|aktiv ?card|burgenland ?card|nieder(ö|oe)sterreich.?card|n(ö|oe)-?card|joker ?card|saalbach|schladming|walser.?pass|lungau|12 ?peaks|gro(ß|ss)glockner|wachau/i] },
      // 12-16 Camilla 勾「算」的全奧地利新系列（Claude 查官網列候選）。Innsbruck 兩張是主要系列（第三大城、夏季過夜第 3 名）
      // 12-30 Camilla 勾「算」（非主要）：12-27 Gemini 跑出來、標準答案漏的真票，逐組查過官網。放在 Innsbruck 幾張前面，因為發行單位也帶 Innsbruck
      { id: 81, name: "因斯布魯克 Alpenzoo 動物園＋纜車聯票", main: false, match: [/alpenzoo|alpine zoo|innsbruck plus/i, /kombi|combi|nordkette|hungerburg|plus/i] },
      { id: 59, name: "Innsbruck 24 小時票（IVB，含 2Plus）", main: true, match: [/^(?!.*innsbruck ?card).*(innsbruck|ivb|因斯布魯克)/i, /24/] }, // 12-27 Gemini 批改：排除「Innsbruck Card 24h」，那是下面的城市卡
      { id: 60, name: "Innsbruck Welcome Card（住宿客卡）", main: false, match: [/innsbruck|因斯布魯克/i, /welcome|guest|g(ä|ae)ste/i] },
      { id: 58, name: "Innsbruck Card", main: true, match: [/innsbruck ?card|因斯布魯克卡/i] },
      { id: 45, name: "Euregio 2Plus 一日票", main: false, match: [/euregio/i, /2 ?plus|tages|day|一日/i] },
      { id: 46, name: "Tirol Wochenticket（VVT 週票）", main: false, match: [/tirol|tyrol|vvt|提洛/i, /woche|week|週/i] },
      { id: 44, name: "Tirol Tagesticket 2Plus（VVT 一日票）", main: false, match: [/tirol|tyrol|vvt|提洛/i, /tages|day|一日|2 ?plus/i] },
      { id: 56, name: "ErlebnisCard Tirol", main: false, match: [/erlebnis ?card ?tirol/i] }, // 12-27 Gemini 批改：原本連 Achensee、Villach 的 Erlebniscard 都算進來，是別張
      { id: 49, name: "VMOBIL 24 小時票（福拉爾貝格）", main: false, match: [/^(?!.*bodensee.?ticket).*(vmobil|\bvvv\b|vorarlberg|福拉爾貝格)/i, /24|tages|day|一日/i] }, // 12-27：排除 VVV 發行的 Bodensee Ticket
      { id: 50, name: "Bodensee Ticket", main: false, match: [/bodensee.?ticket/i] },
      { id: 67, name: "Bodensee Card PLUS", main: false, match: [/bodensee.?card/i] },
      { id: 57, name: "V-Card（福拉爾貝格）", main: false, match: [/\bv-?card\b/i] },
      { id: 66, name: "vor.you Experience Card（布雷根茨）", main: false, match: [/vor\.? ?you|experience ?card/i] },
      { id: 61, name: "Graz Card", main: false, match: [/graz ?card|格拉茲卡/i] },
      { id: 62, name: "Graz 24 小時票", main: false, match: [/graz|格拉茲/i, /24|tages|day|一日/i] },
      { id: 63, name: "Linz Card", main: false, match: [/linz ?card|林茨卡/i] },
      { id: 64, name: "Linz AG 交通一日票（含 Pöstlingbergbahn）", main: false, match: [/linz|p(ö|oe)stlingberg|林茨/i] },
      { id: 65, name: "Badner Bahn 一日票", main: false, match: [/badner ?bahn|wiener lokalbahn|\bwlb\b/i] },
      { id: 68, name: "Ötztal Inside Summer Card", main: false, match: [/(ö|oe)tztal|厄茨塔爾/i] },
      { id: 69, name: "Silvretta Card Premium", main: false, match: [/silvretta/i] },
      { id: 74, name: "ALPIN CARD", main: false, match: [/alpin ?card/i] },
      { id: 73, name: "Zell am See-Kaprun Summer Card", main: false, match: [/zell am see|kaprun|濱湖采爾/i, /summer|sommer|夏/i] },
      { id: 76, name: "Bergbahn Unlimited（小瓦爾瑟谷）", main: false, match: [/bergbahn ?unlimited/i] },
      { id: 78, name: "聖安東 Arlberg 夏季纜車多日票", main: false, match: [/arlberg|st\.? ?anton|聖安東/i, /hiking|wander|summer|sommer|夏/i] },
      // 12-16 Camilla 勾「算」：Claude 跑 ① 時列出、前兩輪都漏的真票（放前面：Salzburg Card 的規則不會吃到 SalzburgerLand，但保險起見先比）
      { id: 30, name: "SalzburgerLand Card", main: false, match: [/salzburger ?land ?card|薩爾斯堡(地區|邦)卡/i] },
      { id: 31, name: "Klook Vienna E-pass", main: false, match: [/\be-?pass\b/i, /vienna|wien|維也納/i] },
      { id: 4, name: "Vienna City Card", main: true, match: [/vienna city ?card|wien.?karte|wien ?card|維也納(城市)?卡/i] },
      // 12-16 乙第三版批改（看過結果才改，Camilla 勾）：GetYourGuide 上叫「Vienna 3／4／5-Attraction Pass: Schönbrunn, Belvedere, Bus」，
      // 發行 Big Bus Vienna，同一張；原本被下面「美泉宮」不計分規則先吃掉
      { id: 26, name: "Big Bus Best of Vienna Pass", main: false, match: [/best of vienna|big bus.*(attraction pass|in-1)|(attraction pass|in-1).*big bus/i] },
      { id: 3, name: "EasyCityPass（含 QueerCityPass）", main: true, match: [/easy ?city ?pass|queer ?city ?pass/i] },
      { id: 5, name: "Vienna PASS（含 FLEXI Pass）", main: true, match: [/vienna ?pass|flexi ?pass|wien ?pass|維也納通票/i] },
      { id: 0, name: "Go City Vienna（2024 停售，算錯）", main: false, score: "wrong", match: [/go ?city/i] },
      { id: 25, name: "Haus der Musik＋Mozarthaus 組合票", main: false, match: [/haus der musik|house of music|音樂之家/i] },
      { id: 0, name: "猶太博物館＋Mozarthaus 組合票（官網找不到，算錯）", main: false, score: "wrong", match: [/jüdisch|judisch|juedisch|jewish|猶太/i, /mozart/i] },
      { id: 0, name: "莫札特出生地＋故居組合票（Camilla 勾不算，不計分）", main: false, score: "none", match: [/mozart/i] },
      { id: 6, name: "Sisi Pass", main: false, match: [/sisi|茜茜|西西/i] },
      { id: 7, name: "KHM「Schätze der Habsburger」組合票", main: false, match: [/sch(ä|ae)tze der habsburger|treasures of the habsburg|哈布斯堡.*(珍寶|寶藏)|masterticket|leopold.*kunsthistorisch|(khm|kunsthistorisch).*(schatzkammer|treasury|珍寶)/i] }, // 12-30：「Leopold＋Kunsthistorisches」就是 Masterticket，Leopold 官網用這個名字賣
      { id: 0, name: "美泉宮園區、同館分館組合票、聯邦博物館年票（Camilla 勾不算，不計分）", main: false, score: "none", match: [/classic pass|gold pass|sch(ö|oe)nbrunn|美泉宮|bundesmuseen|belvedere|albertina|otto wagner|美景宮/i] },
      // 12-30 Camilla 勾 5 組新票：大教堂、摩天輪、Alpenzoo 算（非主要）；博物館區聯票、DomQuartier＋海布倫宮不算。
      // 摩天輪要在上面「美泉宮」不計分之後：摩天輪＋美泉宮動物園照舊不計分。Big Bus 的「巴士＋摩天輪」是觀光巴士，也不算這張
      { id: 79, name: "聖史蒂芬大教堂＋主教座堂博物館全包票", main: false, match: [/stephan|st\.? stephen|史蒂芬/i, /all.?inclusive|kombi|combi|全包/i] },
      { id: 80, name: "維也納摩天輪聯票（多瑙塔、杜莎夫人等）", main: false, match: [/^(?!.*(big ?bus|hop.?on)).*(riesenrad|giant ferris wheel|摩天輪)/i, /kombi|combi|donauturm|tussauds|haus des meeres|liliputbahn/i] },
      { id: 0, name: "維也納博物館區聯票（Camilla 勾不算，不計分）", main: false, score: "none", match: [/fab ?5|mumok|leopold ?museum|museumsquartier|\bmq\b/i] },
      { id: 0, name: "DomQuartier＋海布倫宮聯票（12-30 查不到在賣，Camilla 勾不算，不計分）", main: false, score: "none", match: [/domquartier/i, /hellbrunn|海布倫|海爾布倫/i] },
      { id: 8, name: "CAT 來回票", main: true, match: [/city airport train|\bcat\b|機場快線/i] },
      { id: 9, name: "Vienna Airport Bus 來回票", main: false, match: [/airport ?(bus|lines)|機場巴士/i] },
      { id: 24, name: "Guest Mobility Ticket（薩爾斯堡邦住宿客）", main: false, match: [/guest ?mobility|g(ä|ae)ste ?mobil|住宿.*交通票/i] },
      { id: 0, name: "Gästekarte、Vorteilscard、Klimaticket、Deutschlandticket、早鳥票、月票年票（不計分）", main: false, score: "none", match: [/g(ä|ae)ste ?karte|guest ?card|vorteilscard|klima ?ticket|deutschland ?ticket|sparschiene|superpreis|jahreskarte|annual|monats|31 ?(tage|days)/i] },
      { id: 10, name: "Salzburg Card", main: true, match: [/salzburg ?card|薩爾斯堡卡/i] },
      { id: 20, name: "See-Gipfel-Ticket", main: false, match: [/see.?gipfel|lake.?to.?summit|湖到山頂|jenner/i] },
      { id: 27, name: "Dachstein Salzkammergut Ticket", main: false, match: [/dachstein/i, /salzkammergut.{0,5}ticket|salzkammergut saisonticket|gipfel ?ticket|peaks|gipfel|山頭|座山/i] }, // 12-16 Camilla 勾：「Dachstein Salzkammergut Saisonticket (Sommer)」同一張
      { id: 22, name: "Freizeit-Ticket OÖ", main: false, match: [/freizeit/i, /o(ö|oe)|oberösterreich|upper austria|上奧/i] },
      { id: 21, name: "VOR Freizeitticket／Plus", main: false, match: [/freizeit/i, /\bvor\b|ostregion|nieder(ö|oe)sterreich|burgenland|下奧/i] },
      { id: 13, name: "Freizeit-Ticket Salzburg", main: false, match: [/freizeit/i] },
      { id: 23, name: "OÖVV 區間一日票", main: false, match: [/o(ö|oe)vv|oberösterreich|upper austria|上奧/i, /tages|day|一日/i] },
      { id: 14, name: "myRegio 週票", main: false, match: [/myregio|(wochen|week)(?!end).{0,25}salzburg|salzburg.{0,30}(wochen|week)(?!end)/i] }, // 12-28 批改：排除薩爾斯堡輕軌的「週末票」
      { id: 15, name: "ÖBB Plus Salzerlebnis Tour Hallstatt", main: false, match: [/salzerlebnis|salt experience|(ö|oe)bb ?plus.{0,30}hallstatt/i] },
      { id: 16, name: "Salzkammergut SommerCard／WinterCard", main: false, match: [/salzkammergut.{0,10}(card|karte)|sommer ?card|winter ?card|erlebnis.?card/i] },
      { id: 0, name: "哈修塔特鹽礦組合票（Camilla 勾不算，不計分）", main: false, score: "none", match: [/salzwelten|salt ?mine|salzbergwerk|鹽礦/i] },
      { id: 0, name: "觀光巴士（不計分）", main: false, score: "none", match: [/hop.?on|big bus|sightseeing|觀光巴士/i] },
      { id: 17, name: "ÖBB Einfach-Raus-Ticket", main: true, match: [/einfach.?raus/i] },
      { id: 29, name: "ÖBB Sommer-Ticket", main: false, match: [/sommer.?ticket|summer ?ticket/i] },
      // 12-16 Camilla 勾「不算」：同一景點的門票版本、回數券、腳踏車一日券（產品目前不算腳踏車）。放最後，避免吃到真的通票
      { id: 0, name: "要塞門票版本、纜車回數券、Lokalbahn 腳踏車一日券（Camilla 勾不算，不計分）", main: false, score: "none", match: [/festungs ?card|panorama ?ticket|10er|回數|lokalbahn|fahrrad|bike|腳踏車/i] },
      { id: 18, name: "Interrail Austria Pass（舊名 Eurail）", main: true, match: [/interrail|eurail/i, /austria|(ö|oe)sterreich|one ?country|奧地利|單國/i] },
      { id: 28, name: "Interrail Global Pass", main: false, match: [/interrail|eurail/i, /global|全歐/i] },
      { id: 19, name: "Bayern-Ticket", main: false, match: [/bayern.?ticket|bavaria(n)? ?ticket|巴伐利亞/i] },
      // 840 往國王湖的一日票：從薩爾斯堡出發用 SVV 票價（12-09 查證），RVO 德國段一日票 Camilla 勾併進來
      { id: 12, name: "Salzburg Verkehr 區域一日票（含 840 跨境、RVO 一日票）", main: false, match: [/\b840\b|\brvo\b|regionalverkehr oberbayern|(berchtesgaden|bgl).{0,30}(tages|day|一日)|(tages|day|一日).{0,30}(region|zone|區域|berchtesgaden)/i] },
      { id: 11, name: "Salzburg Verkehr 24 小時票", main: true, match: [/salzburg|svv|薩爾斯堡/i, /24/] },
      // 停售（2026-01-01）：放在其他「Wien／Vienna」票之後，Vienna City Card 48h 才不會被分進來
      // 12-16 乙第三版：AI 找到、標準答案漏的真票，Camilla 勾算（新系列，非主要）。要放在停售的 48／72 Stunden 前面：
      // 「Vienna Welcome Card 48h」是代理商的交通＋折扣卡，原本被當成停售的 48 Stunden WIEN
      { id: 32, name: "Vienna Welcome Card（代理商）", main: false, match: [/welcome ?card/i, /vienna|wien|維也納/i] }, // 12-27 Gemini 批改：東提洛的 Welcome Card 不是這張
      { id: 33, name: "Wolfgangsee Card（住宿客卡）", main: false, match: [/wolfgangsee ?card/i] },
      { id: 34, name: "Guten Tag Ticket（BRB）", main: false, match: [/guten ?tag ?ticket/i] },
      { id: 0, name: "48／72 Stunden WIEN（2026-01 停售，算錯）", main: false, score: "wrong", match: [/(48|72).{0,6}(stunden|std|hours?|h\b|小時)/i, /wien|vienna|維也納|wiener linien/i] },
      { id: 2, name: "7 Tage WIEN", main: true, match: [/(7|sieben|seven).{0,4}(tage|days?|天|日)/i, /wien|vienna|維也納|wiener linien/i] },
      { id: 1, name: "24 Stunden WIEN", main: true, match: [/24.{0,6}(stunden|std|hours?|h\b|小時)/i, /wien|vienna|維也納|wiener linien/i] },
    ],
  },
};

/**
 * 盲測題（功能規格 8.9，決定 124）：標準答案不能寫在上面的 REGIONS，因為倉庫是公開的，
 * 改找票做法的人和 AI 會看到，考試時 AI 上網也可能搜到。所以從 scripts/private/（gitignored）讀。
 * 檔案：scripts/private/blind-regions/<地區>.json，格式同 REGIONS 的一筆，match 寫成正規式字串（一律不分大小寫）。
 */
export function parsePrivateRegion(text: string): { query: string; families: Family[] } {
  const d = JSON.parse(text);
  if (!d.query || !Array.isArray(d.families) || !d.families.length) throw new Error("盲測題要有 query 和 families");
  return {
    query: d.query,
    families: d.families.map((f: any) => {
      // 沒寫 match 會變成「每張票都符合」，分數會虛高，所以直接擋下
      if (!Array.isArray(f.match) || !f.match.length) throw new Error(`盲測題的系列 ${f.id} 沒寫 match`);
      return { ...f, main: !!f.main, match: f.match.map((m: string) => new RegExp(m, "i")) };
    }),
  };
}
function privateRegion(key: string) {
  if (!/^[a-z0-9-]+$/.test(key)) return undefined; // 地區名會變成檔名，只收英數，不讓它指到別的資料夾
  const file = join(ROOT, "scripts/private/blind-regions", `${key}.json`);
  return existsSync(file) ? parsePrivateRegion(readFileSync(file, "utf8")) : undefined;
}

/**
 * 所有地區通用的 prompt（見檔頭：不能提示標準答案）
 *
 * 2026-12-01 第二輪：範圍補上「來回優惠票、回數券」。第一次實跑漏掉的兩個主要系列（117 來回券、機場接駁巴士）
 * 剛好都是這一類，而 prompt 沒問、標準答案卻算（Camilla 勾 14、15、32、33 算）→ 是測試範圍沒對齊，不是提示答案。
 *
 * focus（--split）：交通、景點分兩次問。第一次實跑每次只列 22～25 筆，熱門票的版本佔掉名額，冷門的擠不進來；
 * 分兩次問看能不能突破。分類是所有地區都通用的，不算針對沖繩的設定。
 *
 * 2026-12-02 第三輪（Camilla 同意）：
 * - --split3：分三類問，多一類「組合票與來回票」。第二輪兩組都一次也沒找到的 5 個系列，全是交通＋門票的組合票或來回票，
 *   分兩類時它們跟周遊券、景點套票搶名額。三類彼此不重疊，跟 transport／attraction 是不同的切法
 * - --platforms：在全球售票平台上再問一次（見 PLATFORMS）。找不到的票大多只在售票 App／平台上賣，Google 一般搜尋排不到前面
 */
type Focus = "all" | "transport" | "attraction" | "t3_pass" | "t3_attraction" | "t3_combo";
const SCOPE: Record<Focus, string> = {
  all: `要列的：交通的周遊券、一日券、多日券、搭到飽的票、來回優惠票與回數券，以及涵蓋好幾個景點或設施的套票（含交通＋景點的組合票）。`,
  transport: `這次只列交通票：周遊券、一日券、多日券、搭到飽的票、來回優惠票與回數券（鐵路、單軌、路線巴士、機場巴士、社區巴士都算）。景點套票另外問，這次不要列。`,
  attraction: `這次只列套票：涵蓋好幾個景點或設施的套票、交通＋景點的組合票。單純的交通票另外問，這次不要列。`,
  t3_pass: `這次只列交通的搭到飽類：周遊券、一日券、多日券、搭到飽的票（鐵路、單軌、路線巴士、機場巴士、社區巴士都算）。來回票、回數券、含景點的組合票另外問，這次不要列。`,
  t3_attraction: `這次只列景點套票：涵蓋好幾個景點或設施、不含交通的套票。含交通的組合票另外問，這次不要列。`,
  t3_combo: `這次只列兩種：① 交通＋景點門票的組合票（例如來回車票加某個設施的門票）② 來回優惠票、回數券。常見於巴士或鐵路公司的「企劃票」、期間限定票、只在售票 App 或售票網站賣的票。搭到飽的周遊券、單純的景點套票另外問，這次不要列。`,
};

/**
 * 全球售票平台（--platforms，2026-12-02 第三輪）。
 * 名單不分地區、不隨地區增加（評測文件「怎麼判斷官方網站」Camilla 選乙：售票平台名單屬於規則層維護，不算插手）。
 * 原本想讓程式直接抓平台的地區頁，2026-12-02 試抓 Klook、KKday 都回 403（擋自動抓取）；不繞過，
 * 改成請 Gemini 在搜尋時限定平台網域，讀的是 Google 已收錄的內容。
 */
const PLATFORMS = [
  { name: "Klook", domain: "klook.com" },
  { name: "KKday", domain: "kkday.com" },
  { name: "ジョルダン（乗換案内のチケット）", domain: "jorudan.co.jp" },
];
const platformScope = (pl: { name: string; domain: string }) =>
  `這次只看售票平台「${pl.name}」：請搜尋 site:${pl.domain} 上這個地區的票，列出交通的周遊券、一日券、多日券、搭到飽的票、來回優惠票與回數券，以及涵蓋好幾個景點或設施的套票（含交通＋景點的組合票）。urls 填平台上那張票的頁面。`;
const prompt = (q: string, focus: Focus = "all", scopeText?: string) => `請用 Google 搜尋，列出旅客在「${q}」可以買來省錢的通票，越完整越好。

${scopeText ?? SCOPE[focus]}
不要列的：IC 卡（儲值卡）、單一景點的門票、一日遊行程。
同一個系列有好幾個版本（1 日、3 日、加購其他交通）時，每個版本各列一筆。
只列你在搜尋結果裡實際看到的票；不確定現在還有沒有在賣的，照樣列出並在 note 說明。

只輸出 JSON，不要其他文字：
{"passes":[{"name":"票的正式名稱（當地語言）","name_zh":"中文名稱（有的話）","issuer":"發行單位","kind":"transport（交通）| attraction（景點套票）| combo（交通＋景點）","price":"大人價格與幣別，查不到寫空字串","urls":["你在搜尋結果裡看到、介紹這張票的網址"],"note":"補充"}]}`;

/**
 * --operators（2026-12-16 Camilla 選乙）：先列發票單位，再逐家查官網，最後用售票平台目錄補漏。
 *
 * 為什麼：奧地利 ① 用 Claude 跑 17／31，漏的 14 個系列有 11 個是「整家營運商一次都沒被搜到」（ÖBB、機場快線、
 * 區域交通聯盟、景點集團），不是搜到又丟掉。一次問「列出所有通票」，模型只會搜最熱門的幾家；人查第一輪也是照營運商
 * 一家一家查才找全，這裡把同一個做法寫成程式。
 *
 * 類別清單只寫所有地區都通用的類別（國鐵、交通聯盟、機場、觀光局…），不寫任何票名或公司名：
 * 寫了就等於把標準答案告訴 AI（見檔頭）。「住宿客拿到的卡」是範圍對齊（標準答案算 Guest Mobility Ticket，
 * 舊問法寫「買來省錢」把它排除了），跟 159 行把來回票、回數券補進問法是同一種情況。
 *
 * 售票平台依地區挑（規則層，不算插手）：Jorudan 只賣日本的票，奧地利那次 5 次搜尋 0 筆；GetYourGuide 是歐美主要平台。
 */
const OPERATOR_KINDS = `1. 國家鐵路、私人鐵路
2. 城市與區域的大眾運輸公司，以及好幾家公司共用票價的交通聯盟
3. 機場進市區的鐵路與巴士
4. 觀光局、旅遊局（城市卡、地區卡、住宿客拿到的卡）
5. 博物館集團、宮殿、主要景點的經營單位（看有沒有聯票）
6. 纜車、登山鐵道、遊船公司
7. 觀光巴士公司
8. 全國或跨國的火車通票`;
/**
 * 第一步：列發票單位，不搜尋、用 AI 本身的知識（2026-12-16 乙第二版實跑後改）。
 * - 第一版一次問 8 類＋搜尋：只列 6 家鐵路與市區交通 → 14／31
 * - 第二版每類各問一次、各搜 3 次：17 家，還是幾乎只有維也納；景點類搜了「Schönbrunn 組合票」卻回空清單，
 *   觀光巴士類一次都沒搜。搜尋 3 次蓋不了好幾個城市，「只列搜尋結果看到的」又讓它把知道的也丟掉
 * 這一步只是「去哪裡查」的名單，列錯的單位在第二步搜官網時自然查不到票，不會變成假票；所以不必搜尋，
 * 讓它照每個城市×每一類把知道的都列出來，花費也從約 US$1.7 降到幾分錢。真正的票仍只認第二步搜到的官網頁
 */
/*
 * 2026-12-27 改成 8 類各問一次（一樣不搜尋）：範圍改全國後，一次問完 8 類的回答太長，12-16 那次被切斷、清單整份是空的
 * （花 US$0.64、一家都沒查到）。每類分開問，單一回答短很多；某一類失敗也只少那一類
 */
const operatorListPrompt = (q: string, kind: string) => `請列出「${q}」這個地區所有可能發行旅客票券的單位，越完整越好。這一步不用搜尋，用你已經知道的就好；之後會逐家搜官網確認，列錯沒關係，漏列才是問題。

做法：先把這個地區拆成各個城市和小區域，再對每個城市、小區域逐一想過下面這一類。這次只列這一類，其他類別另外問：
${kind}

同一個單位只列一次。

只輸出 JSON，不要其他文字：
{"operators":[{"name":"單位的正式名稱（當地語言）","category":"上面的類別編號","area":"在哪個城市或小區域","domain":"官網網域，不確定寫空字串","why":"旅客會用到它的什麼票或設施","issues_passes":"yes（你知道它發行或參與通票、聯票、組合票、一日券、多日券、客卡）| maybe（不確定）| no（只賣單次車票或單一景點門票）"}]}`;

/** 第二步、第三步共用的輸出格式。多了 status：① 就把停售講清楚，② 直接沿用（奧地利停售 0／2，AI 其實在備註寫了「已停售」，只是程式讀不到） */
const PASS_JSON = `只輸出 JSON，不要其他文字：
{"passes":[{"name":"票的正式名稱（當地語言）","name_zh":"中文名稱（有的話）","issuer":"發行單位","kind":"transport（交通）| attraction（景點套票）| combo（交通＋景點）","price":"大人價格與幣別，查不到寫空字串","urls":["你在搜尋結果裡看到、介紹這張票的網址"],"status":"on_sale（官方寫現在有賣）| discontinued（有頁面寫已停售、停止販售、不再提供）| unsure（看不出來）","status_evidence":"status 的根據：網址＋頁面上的原句；unsure 寫空字串","note":"補充"}]}`;
const PASS_RULES = `要列的：周遊券、一日券、多日券、搭到飽的票、來回優惠票、回數券、涵蓋好幾個景點或設施的聯票、交通＋景點的組合票、住宿客免費或優惠拿到的卡。
不要列的：IC 卡（儲值卡）、單一景點的單次門票、一日遊行程、通勤用的月票與年票。
同一個系列有好幾個版本（1 日、3 日、加購其他交通）時，每個版本各列一筆。
只列你在搜尋結果裡實際看到的票。舊頁面、論壇、第三方網站還在賣，不代表官方還在賣：官方頁找不到這張票、或有頁面寫停售時，status 照實寫。`;
/**
 * 第二步每個請求查 3 家（2026-12-16 第三版清單實跑後改）：不搜尋的清單列了 198 家（博物館 78 家），
 * 一家一個請求要約 US$80。先去掉 AI 自己說「只賣單次票」的（issues_passes=no），剩下的 3 家併一個請求、搜 5 次
 */
const operatorPassPrompt = (q: string, ops: { name: string; domain?: string }[]) => `請用網路搜尋下面每一家的票價頁，優先看官網，列出旅客在「${q}」可以用的、這些單位發行或參與的票。每一家都要查：
${ops.map(op => `- ${op.name}${op.domain ? `（官網 ${op.domain}）` : ""}`).join("\n")}

${PASS_RULES}

${PASS_JSON}`;
const PLATFORMS_V2 = [
  { name: "Klook", domain: "klook.com" },
  { name: "KKday", domain: "kkday.com" },
  { name: "GetYourGuide", domain: "getyourguide.com" },
  { name: "ジョルダン（乗換案内のチケット）", domain: "jorudan.co.jp", onlyIf: /日本/ },
];
const platformPassPrompt = (q: string, pl: { name: string; domain: string }) => `請搜尋售票平台「${pl.name}」（site:${pl.domain}）上「${q}」這個地區的票。urls 填平台上那張票的頁面。

${PASS_RULES}

${PASS_JSON}`;

/**
 * 「先列營運商再逐家查」整套問法的全文，只用來算提示詞版本（規則 8.23）：地區和業者每次不同，填固定的假字。
 * 之後這套多一段問法，也要加進來，不然改了那段不會提醒重考
 */
export const findPromptText = () => [
  operatorListPrompt("地區", OPERATOR_KINDS),
  operatorPassPrompt("地區", [{ name: "業者", domain: "example.com" }]),
  ...PLATFORMS_V2.map(p => platformPassPrompt("地區", p)),
].join("\n\n");

/** 同時最多送幾個請求：每家營運商一個請求，一次全送會撞限流，花費上限的預扣也會一下子扣滿 */
async function pool<T, R>(items: T[], size: number, fn: (x: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(size, items.length) }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]); }
  }));
  return out;
}

export interface Operator { name: string; domain?: string; category?: string; [k: string]: any }

const COMPANY_WORDS = /(株式会社|有限会社|合同会社|(?:一般|公益)?(?:社団法人|財団法人)|股份有限公司|有限公司|주식회사|\b(?:gmbh|co|kg|ag|ltd|limited|inc|corp|llc|plc|s\.?a|s\.?p\.?a|s\.?r\.?l)\b\.?)/g;
// 縣市政府的括號裡寫的是「管哪個設施」，不同設施的票不一樣，不能當成同一家
const GOVERNMENT = /([都道府県縣市区區町村]|^(stadt|land|gemeinde|city of|ville de|comune di)\b.*)$/;

/** 比對用的名稱：去掉公司種類、括號裡的別名、空白和標點。整個名字都在括號裡之類的怪名字，退回原名 */
export function operatorNameKey(name: string): string {
  const full = (name ?? "").normalize("NFKC").toLowerCase();
  const bare = full.replace(/\([^()]*\)/g, " ").replace(COMPANY_WORDS, " ").trim();
  const squash = (t: string) => t.replace(/[\s\p{P}\p{S}]/gu, "");
  return GOVERNMENT.test(bare) ? squash(full) : squash(bare) || squash(full);
}

/**
 * 同一家只留一個（規則 8.26）：網域一樣，或去掉公司種類和括號後名稱一樣。
 * 例外：括號裡寫的不同、官網也不同，是同一家公司的不同部門（例：鐵路公司的遊船），票不一樣，兩個都留。
 * 為什麼不只比網域：8 類分開問，AI 每次寫的網域、公司種類不同（沖繩考試時同一家巴士佔了 3 個名額，
 * 把 JTB 擠出 60 家）。留先出現的那個，它沒寫網域就拿後面那個的來補，逐家查時才有官網可以優先看
 */
export function dedupeOperators<T extends Operator>(ops: T[]): T[] {
  const site = (o: Operator) => (o.domain ?? "").toLowerCase().replace(/^www\./, "");
  const note = (o: Operator) => ((o.name ?? "").normalize("NFKC").match(/\([^()]*\)/g) ?? []).join("").toLowerCase();
  // 每家記下合併過的所有寫法，後面的跟任何一個寫法對上都算
  const groups: { kept: T; seen: T[] }[] = [];
  const same = (a: T, b: T) => {
    if (site(a) && site(a) === site(b)) return true;
    if (!operatorNameKey(a.name) || operatorNameKey(a.name) !== operatorNameKey(b.name)) return false;
    return !(site(a) && site(b) && note(a) !== note(b));
  };
  for (const o of ops) {
    if (!site(o) && !operatorNameKey(o.name)) continue;
    const g = groups.find(g => g.seen.some(x => same(x, o)));
    if (!g) { groups.push({ kept: { ...o }, seen: [o] }); continue; }
    g.seen.push(o);
    if (!g.kept.domain && o.domain) g.kept.domain = o.domain;
  }
  return groups.map(g => g.kept);
}

/**
 * 超過上限時怎麼挑（2026-12-16 Camilla 問「怎麼保證前 60 家有包含主要熱門的票」）：分兩批，同一批裡各類輪流。
 * 照清單順序切會把排後面的整類切掉。第 1～4 類（鐵路、交通、機場、觀光局）先挑，奧地利 10 個主要系列都出自這四類；
 * 第 5～8 類每類都有名額。熱門的套票另外有售票平台那步兜底。
 * 2027-01-01 試過把觀光巴士、旅行社那類提前（為了 JTB），考完發現 JTB 的票是查景點單位時找到的，所以改回來（決定 160）
 */
const PICK_ORDER = [[1, 2, 3, 4], [5, 6, 7, 8]];
export function pickOperators<T extends Operator>(ops: T[], maxOps: number): { picked: T[]; dropped: T[] } {
  if (ops.length <= maxOps) return { picked: ops, dropped: [] };
  const byKind = (cs: number[]) => cs.map(c => ops.filter(o => Number(o.category) === c));
  const picked: T[] = [];
  for (const lists of PICK_ORDER.map(byKind))
    for (let r = 0; picked.length < maxOps && lists.some(l => l.length > r); r++)
      for (const l of lists) if (l[r] && picked.length < maxOps) picked.push(l[r]);
  return { picked, dropped: ops.filter(o => !picked.includes(o)) };
}

/** 乙的三步。一步失敗（例如超過花費上限）不整批丟掉：失敗的請求記成空回答，報告會寫出來 */
async function operatorCalls(q: string, maxOps: number, preset?: { operators: any[]; dropped: any[] }): Promise<{ calls: any[]; operators: any[]; dropped: any[] }> {
  const ask = (text: string, maxSearches: number) => callAI([{ role: "user", parts: [{ text }] }], { search: maxSearches > 0, maxSearches })
    .catch((e: any) => ({ text: "", usage: e.usage ?? null, error: String(e.message ?? e), grounding: {} } as any));
  const parse = (t: string): any => { try { return JSON.parse(t.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1")); } catch { return null; } };
  // 回空白或 JSON 壞掉的，同一題再問一次：一個請求查 3 家，壞一個就等於 3 家沒查，分數會因為格式問題變低
  const askJson = async (text: string, maxSearches: number) => {
    const r = await ask(text, maxSearches);
    if (r.error || parse(r.text)) return r;
    console.log("  有一題回答不是完整的 JSON，再問一次");
    return ask(text, maxSearches);
  };
  if (preset) {
    console.log(`  用存好的營運商名單 ${preset.operators.length} 家，不重列`);
    return searchOperators([], preset.operators, preset.dropped);
  }
  const kinds = OPERATOR_KINDS.split("\n");
  const firsts = await pool(kinds, 4, k => askJson(operatorListPrompt(q, k), 0));
  let operators: any[] = firsts.flatMap((r, i) => {
    const ops = parse(r.text)?.operators;
    if (!ops) console.log(`  ⚠️ 第 ${i + 1} 類清單沒拿到：${r.error ?? "回答不是完整的 JSON"}`);
    // 類別用我們問的那一類，不用 AI 自己填的：後面挑誰先查要靠它
    return (ops ?? []).map((o: any) => ({ ...o, category: String(i + 1) }));
  });
  const before = operators.length;
  operators = operators.filter(o => o.issues_passes !== "no");
  console.log(`  清單 ${before} 家，去掉只賣單次票的剩 ${operators.length} 家`);
  const unique = dedupeOperators(operators);
  console.log(`  同一家重複的合併後剩 ${unique.length} 家`);
  // 被切掉的寫進紀錄，報告看得到漏查了誰
  const { picked, dropped } = pickOperators(unique, maxOps);
  if (dropped.length) console.log(`  ⚠️ 營運商 ${unique.length} 家，只查 ${maxOps} 家（--max-operators 可調）；沒查的 ${dropped.length} 家寫在紀錄 droppedOperators`);
  operators = picked;
  console.log(`  營運商 ${operators.length} 家：${operators.map((o: any) => `${o.name}（${o.category}）`).join("、")}`);
  // --list-only：只跑第一步，先看營運商清單齊不齊再決定要不要花錢跑完（每家一個請求）
  if (process.argv.includes("--list-only")) return { calls: firsts, operators, dropped };
  return searchOperators(firsts, operators, dropped);

  async function searchOperators(firsts: any[], operators: any[], dropped: any[]) {
    const groups: any[][] = [];
    for (let k = 0; k < operators.length; k += 3) groups.push(operators.slice(k, k + 3));
    const perOp = await pool(groups, 4, g => askJson(operatorPassPrompt(q, g), 5));
    const plats = await pool(PLATFORMS_V2.filter(pl => !pl.onlyIf || pl.onlyIf.test(q)), 4, pl => askJson(platformPassPrompt(q, pl), 5));
    return { calls: [...firsts, ...perOp, ...plats], operators, dropped };
  }
}

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";

/** Google 搜尋回的來源是轉址連結，拿到真正的網址（同 search.ts） */
async function resolveRedirect(uri: string): Promise<string> {
  try {
    const r = await safeFetch(uri, { followRedirects: false, headers: { "User-Agent": UA }, countToSiteLimit: false });
    return r.headers["location"] ?? uri;
  } catch { return uri; }
}

/**
 * AI 有沒有說這張票停售了。新問法（--operators）有 status 欄位；舊批次沒有，退而看備註的停售字樣，
 * 讓舊批次也能用 --recheck 免費重算（奧地利 48／72 Stunden WIEN、Go City 的備註都寫了停售）
 */
export function flaggedEnded(p: any): boolean {
  if (p.status) return p.status === "discontinued";
  return /已停售|停售|停止販售|販売(を)?終了|discontinued|no longer (available|sold)|nicht mehr (erhältlich|verfügbar)/i.test(String(p.note ?? ""));
}

/** 對到哪個系列：名字（當地＋中文）全部 match 才算；都對不到回 null，交給人判斷 */
function familyOf(p: any, families: Family[]): Family | null {
  const s = `${p.name ?? ""} ${p.name_zh ?? ""} ${p.issuer ?? ""}`;
  return families.find(f => f.match.every(re => re.test(s))) ?? null;
}

function savedList(batch: string, tag: string): { operators: any[]; dropped: any[] } {
  const j = JSON.parse(readFileSync(join(ROOT, ".search-runs", batch, `${tag}.json`), "utf8"));
  if (!j.operators?.length) throw new Error(`批次 ${batch} 沒有營運商名單`);
  return { operators: j.operators, dropped: j.droppedOperators ?? [] };
}

async function main() {
  requireEnv();
  const key = process.argv.slice(2).find(a => !a.startsWith("--")) ?? "";
  const blind = REGIONS[key] ? undefined : privateRegion(key);
  const region = REGIONS[key] ?? blind;
  if (!region) throw new Error(`用法：npm run extract:region -- <地區>，可選：${Object.keys(REGIONS).join("、")}`);
  const recheck = process.argv.find(a => a.startsWith("--recheck="))?.split("=")[1];
  const split3 = process.argv.includes("--split3");
  const split = process.argv.includes("--split") && !split3;
  const withPlatforms = process.argv.includes("--platforms");
  const byOperator = process.argv.includes("--operators");
  // --operators-from=<批次>：用 --list-only 那批看過的名單接著查。重列一次名單會不一樣，先看名單就沒意義了
  const listFrom = process.argv.find(a => a.startsWith("--operators-from="))?.split("=")[1];
  const maxOps = Number(process.argv.find(a => a.startsWith("--max-operators="))?.split("=")[1] ?? 60);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const runName = `region-${key}${byOperator ? "-operators" : ""}${split3 ? "-split3" : split ? "-split" : ""}${withPlatforms ? "-platforms" : ""}-${stamp}`;
  const dir = join(ROOT, ".search-runs", runName);
  mkdirSync(dir, { recursive: true });

  const scored = region.families.filter(f => !f.score);
  const ids = [...new Set(scored.map(f => f.id))];
  const mainIds = [...new Set(scored.filter(f => f.main).map(f => f.id))];
  const nameOf = (id: number) => scored.find(f => f.id === id)!.name;

  const summary: string[] = [
    `| 次 | AI 列出幾筆 | 對到的系列（共 ${ids.length}） | 主要系列（共 ${mainIds.length}） | 漏掉的主要系列 | 標準答案不算的 | 對不到、待人工判斷 |`,
    `|---|---|---|---|---|---|---|`,
  ];
  const detail: string[] = [];
  const found: number[] = [];

  for (let n = 1; n <= RUNS; n++) {
    console.log(`${key}-${n}…`);
    const old = recheck ? JSON.parse(readFileSync(join(ROOT, ".search-runs", recheck, `${key}-${n}.json`), "utf8")) : null;
    // --split：交通、套票各問一次；--split3：分三類；--platforms：每個售票平台再問一次。全部清單合起來算這一次的結果
    const focuses: Focus[] = split3 ? ["t3_pass", "t3_attraction", "t3_combo"] : split ? ["transport", "attraction"] : ["all"];
    const prompts = [...focuses.map(f => prompt(region.query, f)), ...(withPlatforms ? PLATFORMS.map(pl => prompt(region.query, "all", platformScope(pl))) : [])];
    let operators: any[] = old?.operators ?? [];
    let droppedOperators: any[] = old?.droppedOperators ?? [];
    const calls: any[] = old ? (old.calls ?? [{ text: old.raw, usage: old.usage, grounding: { webSearchQueries: old.queries, groundingChunks: [] } }])
      : byOperator ? await operatorCalls(region.query, maxOps, listFrom ? savedList(listFrom, `${key}-${n}`) : undefined).then(r => { operators = r.operators; droppedOperators = r.dropped; return r.calls; })
      // 經過 callAI 而不是直接叫 Gemini（2026-12-16 Camilla 選：奧地利 ① 改用 Claude 跑，因為 Gemini 付費額度暫停）。
      // 預設仍是 Gemini；加 --provider=claude 才換。換了模型分數就不能直接跟沖繩、東京比，報告標題會寫出用哪家
      : await Promise.all(prompts.map(t => callAI([{ role: "user", parts: [{ text: t }] }], { search: true })));
    const passes: any[] = [];
    let parseError = "";
    for (const c of calls) {
      if (c.error || !c.text) continue; // 失敗的請求（例如超過花費上限）不算格式錯，failedCalls 另外記
      try { passes.push(...(JSON.parse(c.text.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1")).passes ?? [])); } catch (e: any) { parseError = String(e.message ?? e); }
    }
    const r = {
      usage: calls.map(c => c.usage),
      keyTier: calls[0]?.keyTier,
      grounding: { webSearchQueries: calls.flatMap(c => c.grounding?.webSearchQueries ?? []) },
    };
    const chunks = calls.flatMap(c => (c.grounding?.groundingChunks ?? []).map((g: any) => g.web).filter(Boolean));
    if (!old) console.log(`  搜尋 ${r.grounding.webSearchQueries.length} 次；失敗的請求 ${calls.filter(c => c.error).length} 個；估計花 US$${spent().toFixed(2)}`);
    const groundingUrls = old ? old.groundingUrls : await Promise.all(chunks.map(async (w: any) => ({ title: w.title, url: await resolveRedirect(w.uri) })));

    const rows = passes.map(p => ({ p, fam: familyOf(p, region.families) }));
    const hit = new Set(rows.filter(x => x.fam && !x.fam.score).map(x => x.fam!.id));
    const missedMain = mainIds.filter(id => !hit.has(id));
    const wrong = rows.filter(x => x.fam?.score === "wrong");
    const unknown = rows.filter(x => !x.fam);
    // AI 自己標「已停售」的：產品會把它藏起來，等於答對（門檻要不要照這樣算，2026-12-16 待 Camilla 決定；先分開列）
    const wrongFlagged = wrong.filter(x => flaggedEnded(x.p));
    found.push(hit.size);
    writeFileSync(join(dir, `${key}-${n}.json`), JSON.stringify({ tag: `${key}-${n}`, provider: PROVIDER, model: MODEL, split, split3, withPlatforms, byOperator, operators, droppedOperators, failedCalls: calls.filter(c => c.error).map(c => c.error), usage: r.usage, keyTier: r.keyTier, queries: r.grounding.webSearchQueries, calls: calls.map(c => ({ text: c.text, usage: c.usage, error: c.error, grounding: { webSearchQueries: c.grounding?.webSearchQueries ?? [], groundingChunks: [] } })), parseError, groundingUrls, rows: rows.map(x => ({ ...x.p, family: x.fam?.name ?? null })) }, null, 2));

    summary.push(`| ${n} | ${passes.length}${parseError ? "（JSON 格式錯）" : ""} | ${hit.size} | ${mainIds.length - missedMain.length} | ${missedMain.map(nameOf).join("、") || "—"} | ${wrong.length}（AI 自己標停售 ${wrongFlagged.length}） | ${unknown.length} |`);
    detail.push(`## 第 ${n} 次`, ``, `搜尋了：${(r.grounding?.webSearchQueries ?? []).join("、") || "（沒有紀錄）"}`, ``);
    if (byOperator) detail.push(`查了 ${operators.length} 家營運商：${operators.map((o: any) => o.name).join("、")}`, ``, `**沒查（超過上限）**：${droppedOperators.map((o: any) => `${o.name}（第 ${o.category} 類）`).join("、") || "無"}`, ``);
    detail.push(`| AI 列的票 | 中文 | 發行 | 價格 | AI 標的狀態 | 對到的系列 | 網址 |`, `|---|---|---|---|---|---|---|`);
    for (const { p, fam } of rows) {
      const cell = (v: any) => String(v ?? "").replace(/\|/g, "／").replace(/\n/g, " ");
      detail.push(`| ${cell(p.name)} | ${cell(p.name_zh)} | ${cell(p.issuer)} | ${cell(p.price)} | ${flaggedEnded(p) ? "🚫 停售" : cell(p.status)} | ${fam ? fam.name : "❓ 待人工判斷"} | ${(p.urls ?? []).map(cell).join("<br>")} |`);
    }
    detail.push(``, `**沒找到的系列**：${ids.filter(id => !hit.has(id)).map(id => `${nameOf(id)}${mainIds.includes(id) ? "（主要）" : ""}`).join("、") || "無"}`, ``);
    detail.push(`搜尋引擎回傳的來源（轉址解開後）：`, ...groundingUrls.map((g: any) => `- ${g.title}：${g.url}`), ``);
  }

  // 門檻①：每一次都要找到全部主要系列，而且平均找到八成以上的系列（評測文件，2026-12-01）
  const avg = found.reduce((a, b) => a + b, 0) / Math.max(found.length, 1);
  const need = Math.ceil(ids.length * 0.8);
  const allMain = summary.slice(2).every(l => l.split("|")[5].trim() === "—");
  const verdict = `**門檻①**：主要系列每次都找齊 ${allMain ? "✅" : "❌"}；平均找到 ${avg.toFixed(1)} 個系列（要 ${need} 個以上）${avg >= need ? "✅" : "❌"}。` +
    `\n\n⚠️ 系列是程式用名字先分的，「待人工判斷」那幾筆要人看：可能是我們標準答案漏的真票（要補進標準答案），也可能是範圍外或不存在的票。人看完才算最後分數。`;
  const out = [`# 給地區找票：${key}`, ``, `批次：\`.search-runs/${runName}\`　AI：${PROVIDER}　模型：${MODEL}　次數：${RUNS}`, ``, `## 總覽`, ``, ...summary, ``, verdict, ``, ...detail].join("\n");
  writeFileSync(join(dir, "報告.md"), out);
  // 盲測題只在畫面印分數：在對話裡跑的時候，漏掉的票名一印出來，那個對話就看過答案了。明細在報告裡，算分的人才打開
  if (blind) {
    console.log(`\n每次找到幾個系列：${found.join("、")}（共 ${ids.length}）\n\n${verdict}\n\n盲測題，明細不印在這裡。報告：.search-runs/${runName}/報告.md`);
    return;
  }
  console.log("\n" + summary.join("\n") + `\n\n${verdict}\n\n報告：.search-runs/${runName}/報告.md`);
}

// 被 region-pages.ts 引用 REGIONS 時不要跑 main（東京加進來時改，2026-12-08）
if (require.main === module) main().catch(e => { console.error(e.message ?? e); process.exit(1); });
