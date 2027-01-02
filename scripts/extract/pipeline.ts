/**
 * 讀條款成合約：上線流程（PRD 4.2，2026-11-25）
 *
 *   讀條款 → 格式檢查（不合格把錯誤丟回重寫，最多 2 次）→ 讀兩次比對 → 人工確認 → 存進資料
 *
 * 人工確認只分兩級：
 *   - 影響金額的（售價、效期、起算、涵蓋設施、交通規則、排除）：兩次不一致的要確認；排除不管一不一致都要確認。
 *     沒確認完不會上線
 *   - 只顯示的（折扣與優惠、購買須知、頁面日期）：全部列出，可以晚點確認。沒確認前先上線，畫面標「AI 讀取，未經人工確認」
 *
 * 執行：
 *   npm run extract:pipeline -- read hakodate      讀兩次，產生確認清單（vault 的 03 驗證/確認清單/）
 *   npm run extract:pipeline -- sheet hakodate     用最近一次讀取重產確認清單（不花錢）
 *   npm run extract:pipeline -- approve hakodate   讀確認清單的勾選，組成通票，寫進 lib/mock/extracted/
 */
import { finalOf, isMonthRule } from "./decide";
import { publishTolerates, UNCLEAR_REASON } from "./tolerate";
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, statSync } from "fs";
import { join } from "path";
import { ROOT, VAULT, MODEL, TICKETS, readTicket, requireEnv, toPass, fileParts, callAI, checkChannelUrls } from "./lib";
import { adoptUnits, checkUnits, expandLineRange, sourceTexts } from "./autocheck";
import { applyTravelerText } from "../../lib/mock/traveler-text";
import { makerNoteIssues } from "../../lib/pass-text";
import { PassSchema } from "../../lib/types/schema";
import { guardPriceChange, guardTwoReads, type GuardIssue } from "../../lib/algorithm/data-guard";

/**
 * 確認清單放在 vault 的 03 驗證/確認清單/（要給 Camilla 看）。
 * 2026-12-09 原文搬出 vault 到 scripts/private/sources/，不能再從原文資料夾往上推，改成直接指向 vault（VAULT，見 lib.ts）。
 */
const REVIEW_DIR = join(VAULT, "03 驗證/確認清單");
const runsDir = join(ROOT, ".extract-runs");

/** 上線用的設定：輸出檔、id、適用城市。只有寫在這裡的票能 approve */
// Go City 香港景點頁「Without a pass: up to HK$…」（2026-12-09 官網），扣全包票金額上限用（契約 v3.20 capPrice）
const GOCITY_HK_CAP_PRICES: Record<string, number> = {
  "Ngong Ping 360": 395, "Hop-On Hop-Off": 425, "Peak Tram": 182, "Ocean Park": 538, "Dim Sum": 300,
  "Peking Duck Lunch": 610, "Cantonese Cuisine": 468, "Madame Tussauds": 300, "Monopoly Dreams": 260, "Big Bus Night Tour": 350,
  "8-course Peking Duck": 610, "Yacht Night Cruise": 128, "Maritime Museum": 30, "Aberdeen 1773": 175, "Noah's Ark": 198,
  "LEGOLAND": 250, "Candle Workshop": 480, "Heritage and History Tour": 450, "World War 2": 500, "Dark Side of Hong Kong": 250,
  "Ink Painting": 588, "Legend Heroes Park": 430, "Lamma Island": 500, "Lion Rock": 500,
};
// The London Pass 景點的單買成人價（londonpass.com 景點頁「gate price」，2026-12-10 存的原文），扣 credits 上限用（契約 v3.20 capPrice）。
// 官網：進場時扣「the standard gate price of the attraction」，所以用業者標的單買價，不用本站門票價
const LONDON_PASS_CAP_PRICES: Record<string, number> = {"The London Eye":39,"Tower of London":38,"St Paul’s Cathedral":27,"Tower Bridge":18,"Windsor Castle":36,"The View from The Shard":32,"City Cruises 24 Hour Thames River Pass":24.95,"2-Day Big Bus Hop-On Hop-Off Tour":55.99,"Westminster Abbey":32,"Moco Museum London – Ticket with Exclusive Gift Bag":36.95,"The Christmas Markets Tour with Festive Bites":59,"Madame Tussauds London":39,"English Breakfast at Bill's Soho":17.78,"Kensington Palace":16,"See Over 30 Top London Sights with Fun Local Guide":47,"Bath Christmas Market Day Trip":79,"Afternoon Tea at Huffkins Oxford Street":32.5,"Stonehenge Half Day Tour":59,"Changing of the Guard Walking Tour":14,"Up at The O2":54,"London Cable Car: Soar Over the Thames":13.5,"Christmas Lights Bike Tour":44.95,"HMS Belfast":26.8,"Bites & Drinks at Burger & Lobster Restaurant Oxford Circus":25,"Frameless – Immersive Art Experience":31.07,"Traditional English Scone Making and Tea Workshop":35,"F1® DRIVE - London":35,"2.5 GB Mobile Data":6.51,"Arsenal Stadium Tour":32,"The Fun Tour: Sightseeing with Live Theatre, Comedy & Music":49,"Christmas Lights Walking Tour":14,"Steak & Ale Pie with Beer at a Waterside Pub - The Moby Dick":20,"Cutty Sark":22,"A Gin Tasting Journey Through Maritime Greenwich":26,"Classic Afternoon Sweet Treats at Bill’s Greenwich":8.43,"Jack The Ripper Walking Tour":14,"Fuller’s Brewery Tour & Beer Tasting":28,"London Zoo":38.6,"Pick & Cheese Conveyor Belt Cheese Experience in Camden":29,"Hampton Court Palace":35,"Timeless British Sweets & Tea at Henry's Kitchen (Hampton Court)":11,"The Chimney Lift at Battersea Power Station":21.5,"Household Cavalry Museum":11,"The Chocolate Cocktail Club":11,"Soho Comedy Factory":14,"Chelsea FC Stadium & Museum Tour":34,"Fish and Chips Lunch at The Seashell of Lisson Grove, Marylebone":25,"Sipsmith Gin Distillery Tour and Tutored Tasting":25,"Bicester Village Shopping Express Coach":45,"London Transport Museum":27,"Museum of Illusions London":29,"Tottenham Hotspur Stadium tour":32.3,"Royal Albert Hall Tour":19,"Royal Botanic Gardens, Kew":17,"The Paddington Bear(™) Experience":34,"Shakespeare's Globe Theatre Tour":28,"Wembley Stadium Tour":28,"British Museum Express Tour with English-Speaking Guide":18,"London Craft Beer Tour of the Bermondsey Beer Mile":14,"Street Art Walking Tour of London":14,"The Dilly Health Club Day Pass - Swimming Pool, Gym and Steam Room Usage":26,"Churchill & World War 2 Walking Tour":14,"Blenheim Palace Day Trip with Admission":69,"Brick Lane Indian Curry at The Standard Restaurant":25,"Afternoon tea at Clarence Brasserie & Tea Room (Windsor)":20,"Twist Museum London":24.5,"Activate Oxford Street":32.45,"Flip Out Canary Wharf 2-Hour Experience":16.95,"American History in London Walking Tour":14,"Natural History Museum souvenir guidebook":6,"Harry Potter Walking Tour":17,"Imperial War Museum London with Souvenir Guidebook":6,"The Painted Hall at the Old Royal Naval College Greenwich":19,"Lunch at Hard Rock Cafe London (Old Park Lane)":27.56,"London Bicycle Tour":49.95,"Crazy Golf – Swingers West End":12,"Wicked The Musical":45,"London Food Tour of Soho & Covent Garden":14,"Notting Hill and Kensington Garden Walk with Royal Cream Tea":59,"Historic Pub Tour of London":14,"The Postal Museum":20.5,"The Monument to the Great Fire of London":7,"The Guards Museum":11,"West End Unlocked: Shortcuts, Secrets and Sweet Treats":59,"Royal Museums Greenwich - Complimentary Souvenir Guide":6,"The Courtauld Gallery":12,"Camden Walking Tour":14,"Apsley House":10.79,"The Dare Skywalk":40.8,"Wellington Arch":6.88,"Florence Nightingale Museum":12,"Beatles Walking Tour of Marylebone & Abbey Road":17,"London Bicycle Hire":8,"LEGOLAND® Windsor Resort":45,"QUEENS Skate Dine Bowl":16.75,"Ramses and the Pharaohs' Gold: The Exhibition":32.05,"Solve a Mystery: the Murder at Trafalgar Square":34,"Highlights of Royal London Bike Tour":42,"Secrets of London Bike Tour: Thames, Tower Bridge & Market":45,"Golden Hinde":6,"Cartoon Museum":12,"Chessington World of Adventures Resort":34,"Museum of Brands":14,"Solve A Mystery: the Murder at Buckingham Palace":34,"Watch a 3D Movie in IMAX Cinema, Science Museum":14,"Royal Pavilion, Brighton":21.5,"Brighton Museum & Art Gallery":10.5,"The Kia Oval Tour":22,"London Stadium Tour":27,"Guildhall Art Gallery - Complimentary Guidebook":9.95,"The Royal Mews, Buckingham Palace":18,"Royal Observatory Greenwich & Prime Meridian":24,"Jason’s Original Little Venice Canal Boat Trip":19,"Wernher Collection at Ranger’s House":12.32,"Windsor Hop-on Hop-off Bus Tour":20};
/** Barcelona Card 與 Essential 7 張共用的效期決定 */
const BCN_2027 = "2026-12-10 Camilla 選甲：卡片用到當年年底，2027 年價格公布才更新；2027-01-01 官網已換新價，條款照舊寫「用到當年年底」";

/** Prague Visitor Pass 三種天數同一份清單，一起拿掉 */
const PVP_REMOVED = {
  names: ["Prague Castle District", "Prageu Boats Evening Sightseeing Cruise", "Prageu Boats Prague Grand Cruise", "The New Mill Water Tower", "Municipal House", "Galerie Villa Pelle", "New Town Hall Observation tower", "Guides Tours – Prague Food Tour", "Majaland Praha", "DINOSAURIA MUSEUM PRAGUE", "POP AIRPORT"],
  sourceId: "pvplist", checkedAt: "2027-01-02T02:45:00Z", note: "官網 2027-01-02 的清單已經沒有這 11 項（7 項免費、4 項折扣），免費的 7 項逐頁打開都是 404",
};

const OUTPUT: Record<string, { file: string; exportName: string; id: string; cities: string[]; region?: string; summary: string; groupName?: string; passName?: string;
  /** 通票賣的貨幣，跟地區貨幣不同才填（v3.25，決定 61）：例 Klook Pass 澳門用港幣標價，澳門地區是澳門幣 */
  currency?: string;
  /** 不填就照「有沒有交通」自動判斷；套票（溫泉＋巴士）要指定成景點類 */
  category?: "transport" | "attraction";
  /** 依日期的價格（契約 v3.12）：AI 一次只讀一個價，另一季的價照官網價格頁寫在這裡，publish 時一起寫進去，不手改產生的檔案 */
  priceByDate?: { from: string; to: string; price?: number; closed?: true; note?: string }[];
  /**
   * AI 把「每處限一次」寫成「其他條件」時，原文完全相同的換成契約的 once_per_pass（2026-12-08 Camilla 選甲）。
   * 為什麼：「其他條件」引擎一律當沒涵蓋，Salzburg Card 48h 因此 28 個設施全部不算；同一份條款 24、72 小時都讀成沒條件。
   * 只換一字不差的原文，多了別的限制（例如溫特山纜車「下山要在卡到期前」）照舊當沒涵蓋，寧可低估。
   */
  oncePerPassTexts?: string[];
  /**
   * 金額上限（契約 v3.20，決定 56）：照官網 FAQ 寫在這裡，publish 時寫進去。
   * 為什麼不讓 AI 讀：一個數字影響整張票能省多少，官網只有一張表，手抄一次比每張票都花錢讀再核對可靠
   */
  valueCap?: { amount: number; note?: string };
  /**
   * 業者扣上限用的單買價（契約 v3.20，capPrice）：key 是景點名的一段（不分大小寫），對到 nameInTerms 就填。
   * 例 Go City 景點頁「Without a pass: up to HK$395」。對不到的不填，引擎用本站單買價並寫進計算前提
   */
  capPrices?: Record<string, number>;
  /**
   * 同系列換天數的票（2026-12-09 Camilla 選甲）：不讀條款，用 key 那張讀好的規則，只換價格與效期。
   * 為什麼：Swiss Travel Pass 3／4／6／8／15 天、Jungfrau Travel Pass 3～8 天都在同一頁、規則一字不差，只差價格；
   * 每張重讀只是花錢得到一樣的規則。價格與效期照官網價格表手抄（原文存 vault 3 Resources/PDFs/【F8 瑞士】*）
   */
  variantOf?: { key: string; price: number; validity: { type: string; days: number; withinDays?: number } };
  /**
   * 官網只改了價格、條款一字沒變（2027-01-01 加，Camilla 選「先修兩種過期票價」）。
   * 為什麼不重讀：規則都一樣，重讀只是花錢得到同一份；也不能手改 extracted/，下次 publish 會蓋回舊價。
   * 只有把今天的頁面跟存下的原文從頭對過、確定只差價格，才可以用。checkedAt 會寫成資料的查詢日期
   */
  priceUpdate?: {
    price?: number; checkedAt: string; note: string;
    /**
     * 新價不是從條款那頁看到的（2027-01-01，維也納）：把看到價格的那頁加進來源，條款那頁的查詢日期不動。
     * 為什麼：條款頁的網站不准程式讀，寫成「今天查過」就是假的；加進來源後，每天比對也會盯這一頁
     */
    source?: { id: string; name: string; url: string };
  };
  /**
   * 官網從清單拿掉的項目（2027-01-02 加，布拉格通票下架 11 項）。
   * 為什麼：不拿掉會跟旅客說「有含」、實際進不去；手改 extracted/ 下次 publish 會加回來。
   * 要先打開官網確認真的不在了（清單沒有，而且那一項的頁面打不開），不能只看比對通知
   */
  removedItems?: { names: string[]; sourceId: string; checkedAt: string; note: string };
  /**
   * 條款沒寫清楚效期、由 Camilla 決定怎麼算（2026-12-09，少女峰區域票選甲：當連續 N 天）。
   * 為什麼：官網只寫「3 to 8 days」，沒寫連續或任選；連續比任選限制多，猜錯只會低估這張票，不會推薦錯。
   * 有這個設定，效期沒通過檢查也放行，效期改用這裡的值
   */
  validityDecided?: { value: { type: string; days: number; lastDate?: string }; note: string };
  /**
   * 這些業者的「依路線圖（map_area）」規則改成全線（2026-12-08 Camilla 選甲）。
   * 為什麼：維也納三張票都寫「核心區內有效」，引擎看不懂路線圖，每趟都當不確定，7 日券永遠不會被推薦。
   * Wiener Linien 官網寫核心區涵蓋「維也納所有大眾運輸」，Wiener Linien 只在市內營運，Camilla 在當地搭過也確認不用另付。
   * 只改列出的業者；ÖBB 火車跨出市界（機場、郊區）照舊依路線圖＝不確定
   */
  allLinesOperators?: string[];
  /**
   * 人看過確認的金額欄位（price、validity…），publish 放行（2026-12-09 加）。
   * 為什麼：是非題有時問「超出範圍」的例子（第 35 天能不能用），答「不包含」才是確認讀對了，
   * 但程式只認「包含／不用另外付錢」。題目沒記預期答案，只好照 Camilla 的實際回答手寫在這裡，寫明哪一題
   */
  humanConfirmed?: string[];
  /** 每張另收的手續費（2026-12-11，紐約 CityPASS 系列 US$2）：publish 時加進售價，寫進收據說明。AI 照原文只讀票價 */
  fee?: { amount: number; note: string };
  /** 官網寫「每個設施限一次」但 AI 沒寫成條件的，全部補上 once_per_pass（保守：同一處去第二次照原價） */
  addOncePerPass?: boolean;
  /**
   * 換日時間與每天可用時段（契約 v3.31，決定 67）。讀條款的 prompt 還沒教 AI 填這兩欄（AI prompt 清單），
   * 所以照契約第三十二節「四張票怎麼寫」寫在這裡，publish 時寫進去；時段的引文照樣要逐字在原文裡
   */
  /**
   * 排除的路線在 Google 路線資料裡的短名（2026-12-16 布達佩斯、布拉格加）。
   * 為什麼：引擎比排除用「業者＋路線名」包含條款原名，條款寫「100E Airport Express」，Google 給的路線名多半只有「100E」，
   * 對不到就會把機場快線當成涵蓋（過度樂觀）。這裡照原文裡出現的短名，多放一筆同引文的排除；key 是條款的排除原名
   */
  exclusionShortNames?: Record<string, string[]>;
  dayBoundary?: string;
  hoursOfUse?: { from?: string; until?: string; weekdays?: number[]; evidence?: { sourceId: string; quote: string }[] }[] }> = {
  hakodate: {
    file: "hakodate-1day.ts", exportName: "HAKODATE_1DAY", id: "pass_TRN_HKD_1DAY", cities: ["函館"],
    summary: "市電全線＋函館巴士指定區間，當天到末班車。",
  },
  // 2026-11-26：北海道行程用得到的大範圍通票（程式檢查＋AI 核對後上線，不靠人工勾選）
  hokkaido_rail: { file: "hokkaido-rail-pass-5.ts", exportName: "HOKKAIDO_RAIL_PASS_5", id: "pass_RAIL_HOKKAIDO5", cities: ["札幌", "函館", "洞爺湖"], region: "北海道",
    groupName: "北海道鐵路周遊券 (Hokkaido Rail Pass)", passName: "連續5日", summary: "JR 北海道全線（不含北海道新幹線、道南漁火鐵道）與部分 JR 北海道巴士，連續 5 天。" },
  jr_east_south_hokkaido: { file: "jr-east-south-hokkaido.ts", exportName: "JR_EAST_SOUTH_HOKKAIDO", id: "pass_RAIL_JRE_SHKD", cities: ["函館", "札幌"], region: "東日本＋南北海道",
    groupName: "JR East-South Hokkaido Rail Pass", passName: "連續6日", summary: "JR 東日本、北海道新幹線、JR 北海道函館札幌小樽一帶，連續 6 天。" },
  jr_tohoku_south_hokkaido: { file: "jr-tohoku-south-hokkaido.ts", exportName: "JR_TOHOKU_SOUTH_HOKKAIDO", id: "pass_RAIL_JRT_SHKD", cities: ["函館", "札幌"], region: "東北＋南北海道",
    groupName: "JR Tohoku-South Hokkaido Rail Pass", passName: "連續6日", summary: "JR 東日本（東北）、北海道新幹線、JR 北海道函館札幌小樽一帶，連續 6 天。" },
  jrp: { file: "japan-rail-pass-7.ts", exportName: "JAPAN_RAIL_PASS_7", id: "pass_RAIL_JRP7", cities: ["札幌", "函館", "洞爺湖"], region: "全國",
    groupName: "JAPAN RAIL PASS（普通車）", passName: "7日", summary: "全國 JR（希望號、瑞穗號要另購專用車票），連續 7 天。" },
  hakodate_passport: { file: "hakodate-tabi-passport.ts", exportName: "HAKODATE_TABI_PASSPORT", id: "pass_TRN_HKD_PASSPORT1", cities: ["函館"], region: "函館周邊",
    groupName: "はこだて旅するパスポート", passName: "1日間", summary: "市電全線、函館巴士指定區域、道南漁火鐵道全線、JR 函館本線函館〜森，當天有效。" },
  // 2026-11-30：北海道最後兩張手寫的票改走讀條款流程（北海道全部通票都經過讀條款）
  donichika: {
    priceUpdate: { checkedAt: "2027-01-01T06:30:00Z", note: "官網改版換網址，新頁的票價（520 円）與可使用日跟 2026-11-30 存的原文一樣" },
    file: "donichika.ts", exportName: "DONICHIKA", id: "pass_TRN_SPK_DONICHIKA", cities: ["札幌"],
    groupName: "札幌市營地鐵", passName: "ドニチカキップ", summary: "週六、週日、國定假日及 12/29～1/3 的任一天，札幌市營地鐵全線不限次數搭乘（不含市電、巴士）。" },
  jozankei: { file: "jozankei-onsen-pack.ts", exportName: "JOZANKEI_ONSEN_PACK", id: "pass_ATT_JOZANKEI", cities: ["札幌"], category: "attraction",
    groupName: "定鐵巴士 定山溪", passName: "溫泉套票（線上版）",
    summary: "指定使用日當天：河童號札幌⇄定山溪來回各一班（要預約）、じょうてつバス全線、溫泉日歸入浴 6 家選 1 家。" },
  // 2026-12-08：奧地利通票（Camilla 選甲＝AI 讀官方條款）。維也納 48／72 小時票 2026 起停售，所以只有 24 小時和 7 天
  wien_24h: { file: "wien-24h.ts", exportName: "WIEN_24H", id: "pass_TRN_VIE_24H", cities: ["維也納"],
    priceUpdate: { price: 10.1, checkedAt: "2027-01-01T09:40:00Z", source: { id: "wien_info_fares", name: "維也納觀光局：大眾運輸票價", url: "https://www.wien.info/en/travel-info/transport/tickets-361374" }, note: "2027-01-01 起的新價（舊價 9.7）。數位版價格取自 meinbezirk.at 兩篇報導，紙本 10.60 與 wien.info 一致；Wiener Linien 條款不准程式存內容，不從它那裡抓" },
    allLinesOperators: ["Wiener Linien"],
    groupName: "Wiener Linien", passName: "24 Stunden WIEN（數位票）", summary: "維也納核心區所有大眾運輸（含 ÖBB 市郊火車），開始後 24 小時。" },
  wien_7d: { file: "wien-7d.ts", exportName: "WIEN_7D", id: "pass_TRN_VIE_7D", cities: ["維也納"],
    priceUpdate: { price: 26.1, checkedAt: "2027-01-01T09:40:00Z", source: { id: "wien_info_fares", name: "維也納觀光局：大眾運輸票價", url: "https://www.wien.info/en/travel-info/transport/tickets-361374" }, note: "2027-01-01 起的新價（舊價 25.2），維也納觀光局 wien.info 2027-01-01 的票價頁寫數位版 €26.10" },
    allLinesOperators: ["Wiener Linien"],
    groupName: "Wiener Linien", passName: "7 Tage WIEN（數位票）", summary: "維也納核心區所有大眾運輸，選定日起 7 天（到第 8 天 00:59）。" },
  vienna_city_card_24h: { file: "vienna-city-card-24h.ts", exportName: "VIENNA_CITY_CARD_24H", id: "pass_TRN_VIE_VCC24", cities: ["維也納"],
    priceUpdate: { price: 19.9, checkedAt: "2027-01-01T09:40:00Z", source: { id: "wien_info_vcc", name: "維也納觀光局：Vienna City Card 價格", url: "https://www.wien.info/en/travel-info/vienna-card" }, note: "2027-01-01 起的新價（舊價 19），維也納觀光局 wien.info 寫 24h €19.90" },
    allLinesOperators: ["Wiener Linien"],
    groupName: "Vienna City Card", passName: "24h", summary: "維也納核心區大眾運輸 24 小時，加上 200 多家合作店家的出示折扣（不是免費入場）。" },
  // 薩爾斯堡卡分淡旺季價：AI 只讀旺季價（4/1–10/31），淡季價讀完後照官網價格頁手寫成依日期的價格表（契約 v3.12）
  salzburg_card_24: { file: "salzburg-card-24.ts", exportName: "SALZBURG_CARD_24", id: "pass_ATT_SZG_CARD24", cities: ["薩爾斯堡"], category: "attraction",
    priceByDate: [{ from: "01-01", to: "03-31", price: 35, note: "淡季價（官網價格頁 2026）" }, { from: "11-01", to: "12-31", price: 35, note: "淡季價（官網價格頁 2026）" }],
    groupName: "Salzburg Card", passName: "24 小時", summary: "薩爾斯堡市區景點各免費一次，加上市區公車，開始後 24 小時。" },
  salzburg_card_48: { file: "salzburg-card-48.ts", exportName: "SALZBURG_CARD_48", id: "pass_ATT_SZG_CARD48", cities: ["薩爾斯堡"], category: "attraction",
    priceByDate: [{ from: "01-01", to: "03-31", price: 41, note: "淡季價（官網價格頁 2026）" }, { from: "11-01", to: "12-31", price: 41, note: "淡季價（官網價格頁 2026）" }],
    // 溫特山纜車、要塞纜索鐵道那兩條多一句下山規定（12-08 Camilla 選甲也算）：引擎假設當天一早啟用，當天下山一定來得及；24、72 小時讀同一份 FAQ 也沒讀成條件
    oncePerPassTexts: ["One-time free admission", "One-time free admission; the ride back down the mountain is registered separately and must begin before the card has expired"],
    groupName: "Salzburg Card", passName: "48 小時", summary: "薩爾斯堡市區景點各免費一次，加上市區公車，開始後 48 小時。" },
  salzburg_card_72: { file: "salzburg-card-72.ts", exportName: "SALZBURG_CARD_72", id: "pass_ATT_SZG_CARD72", cities: ["薩爾斯堡"], category: "attraction",
    priceByDate: [{ from: "01-01", to: "03-31", price: 44, note: "淡季價（官網價格頁 2026）" }, { from: "11-01", to: "12-31", price: 44, note: "淡季價（官網價格頁 2026）" }],
    groupName: "Salzburg Card", passName: "72 小時", summary: "薩爾斯堡市區景點各免費一次，加上市區公車，開始後 72 小時。" },
  // 2026-12-09 首爾換真資料（Camilla 選甲＝AI 讀官方條款，跟奧地利同一套）。原本的「24小時券 ₩50,000」是示範資料編的，
  // 官網現在只賣這四種。官網在雲端打不開，原文是用 Camilla Mac 上的瀏覽器複製的（scripts/private/sources/【F8 首爾】Discover Seoul Pass *）
  dsp_72h: { file: "dsp-72h.ts", exportName: "DSP_72H", id: "pass_ATT_SEL_DSP72", cities: ["首爾"], category: "attraction", addOncePerPass: true,
    groupName: "Discover Seoul Pass", passName: "72 小時", summary: "70 多個合作設施各免費一次（含樂天世界、N首爾塔、四大宮），第一次使用起 72 小時；限外國旅客。" },
  dsp_120h: { file: "dsp-120h.ts", exportName: "DSP_120H", id: "pass_ATT_SEL_DSP120", cities: ["首爾"], category: "attraction", addOncePerPass: true,
    groupName: "Discover Seoul Pass", passName: "120 小時", summary: "70 多個合作設施各免費一次，第一次使用起 120 小時；限外國旅客。" },
  dsp_pick3_basic: { file: "dsp-pick3-basic.ts", exportName: "DSP_PICK3_BASIC", id: "pass_ATT_SEL_DSPP3", cities: ["首爾"], category: "attraction", addOncePerPass: true,
    groupName: "Discover Seoul Pass", passName: "Pick 3 Basic", summary: "任選 3 個合作設施（不含主題樂園），第一次使用起 5 天；限外國旅客。" },
  // 主題樂園組選 1＋其他組選 2：用契約 v3.19 的分組額度（quotaGroup），2026-12-09 Camilla 選甲
  dsp_pick3_theme: { file: "dsp-pick3-theme.ts", exportName: "DSP_PICK3_THEME", id: "pass_ATT_SEL_DSPP3T", cities: ["首爾"], category: "attraction", addOncePerPass: true,
    groupName: "Discover Seoul Pass", passName: "Pick 3 主題樂園", summary: "三個主題樂園選一個＋另外兩個合作設施，第一次使用起 5 天；限外國旅客。" },
  // 2026-12-09：釜山（Camilla 選甲＝新地區先做釜山）。官方通票 Visit Busan Pass 四種；
  // BIG3／BIG5 是「A 組選幾個＋B 組選幾個」，用契約 v3.19 的分組額度（決定 54，Camilla 選乙）。
  // 實體卡要自己儲值才能搭車，票價不含車資，所以這兩張沒有交通涵蓋（城市觀光巴士、海岸列車在免費景點清單裡，當景點算）
  busan_24h: { file: "visit-busan-pass-24h.ts", exportName: "VISIT_BUSAN_PASS_24H", id: "pass_ATT_PUS_VBP24", cities: ["釜山"], category: "attraction",
    groupName: "Visit Busan Pass", passName: "24H",
    // 「每處限免費入場一次」是 AI 把每個景點的固定說明寫成條件；換成每處限一次，不然引擎會把整張當「有條件、不算」
    oncePerPassTexts: ["每處限免費入場一次"], summary: "釜山 34 個合作景點各免費一次，從兌換第一個景點門票起 24 小時；不含地鐵公車車資。" },
  busan_48h: { file: "visit-busan-pass-48h.ts", exportName: "VISIT_BUSAN_PASS_48H", id: "pass_ATT_PUS_VBP48", cities: ["釜山"], category: "attraction",
    groupName: "Visit Busan Pass", passName: "48H", oncePerPassTexts: ["每處限免費入場或兌換一次"], summary: "釜山 34 個合作景點各免費一次，從兌換第一個景點門票起 48 小時；不含地鐵公車車資。" },
  busan_big3: { file: "visit-busan-pass-big3.ts", exportName: "VISIT_BUSAN_PASS_BIG3", id: "pass_ATT_PUS_BIG3", cities: ["釜山"], category: "attraction",
    groupName: "Visit Busan Pass", passName: "BIG3", summary: "A 組任選 1 個＋B 組任選 2 個合作景點免費，180 天內用完；不含地鐵公車車資。" },
  busan_big5: { file: "visit-busan-pass-big5.ts", exportName: "VISIT_BUSAN_PASS_BIG5", id: "pass_ATT_PUS_BIG5", cities: ["釜山"], category: "attraction",
    groupName: "Visit Busan Pass", passName: "BIG5", summary: "A 組任選 2 個＋B 組任選 3 個合作景點免費，180 天內用完；不含地鐵公車車資。" },
  // 2026-12-09 義大利三城（Camilla 選甲＝羅馬＋佛羅倫斯＋威尼斯）。Roma Pass 是任選 N 個（官網 FAQ），用現有額度制
  roma_pass_48: { file: "roma-pass-48.ts", exportName: "ROMA_PASS_48", id: "pass_ATT_ROM_RP48", cities: ["羅馬"], category: "attraction",
    groupName: "Roma Pass", passName: "48H", summary: "羅馬 46 個博物館、遺址任選 1 個免費、其他打折，加 48 小時市區公車、電車、地鐵；競技場、博格賽要預約。" },
  roma_pass_72: { file: "roma-pass-72.ts", exportName: "ROMA_PASS_72", id: "pass_ATT_ROM_RP72", cities: ["羅馬"], category: "attraction",
    groupName: "Roma Pass", passName: "72h", summary: "羅馬 46 個博物館、遺址任選 2 個免費、其他打折，加 72 小時市區公車、電車、地鐵；競技場、博格賽要預約。" },
  firenzecard: { file: "firenzecard.ts", exportName: "FIRENZECARD", id: "pass_ATT_FLR_FC72", cities: ["佛羅倫斯"], category: "attraction",
    groupName: "Firenzecard", passName: "72 小時", summary: "佛羅倫斯 60 個博物館各免費一次，從進第一館起 72 小時；烏菲茲、學院美術館要預約（免費）；不含交通、不含主教座堂。" },
  actv_1d: { file: "actv-1d.ts", exportName: "ACTV_1D", id: "pass_TRN_VCE_1D", cities: ["威尼斯"],
    groupName: "ACTV 交通卡", passName: "1 天", summary: "威尼斯水上巴士、本島外公車電車 24 小時無限搭，另含市內國鐵區域車；不含機場巴士。" },
  actv_2d: { file: "actv-2d.ts", exportName: "ACTV_2D", id: "pass_TRN_VCE_2D", cities: ["威尼斯"],
    groupName: "ACTV 交通卡", passName: "2 天", summary: "威尼斯水上巴士、本島外公車電車 48 小時無限搭；不含機場巴士。" },
  actv_3d: { file: "actv-3d.ts", exportName: "ACTV_3D", id: "pass_TRN_VCE_3D", cities: ["威尼斯"],
    groupName: "ACTV 交通卡", passName: "3 天", summary: "威尼斯水上巴士、本島外公車電車 72 小時無限搭；不含機場巴士。" },
  actv_7d: { file: "actv-7d.ts", exportName: "ACTV_7D", id: "pass_TRN_VCE_7D", cities: ["威尼斯"],
    groupName: "ACTV 交通卡", passName: "7 天", summary: "威尼斯水上巴士、本島外公車電車 7 天無限搭；不含機場巴士。" },
  muve_museum_pass: { file: "muve-museum-pass.ts", exportName: "MUVE_MUSEUM_PASS", id: "pass_ATT_VCE_MUVE", cities: ["威尼斯"], category: "attraction",
    groupName: "威尼斯市立博物館", passName: "Museum Pass", summary: "總督宮、柯雷爾等 12 處市立博物館各一次，6 個月內，不用預約。" },
  italia_in_tour_3: { file: "italia-in-tour-3.ts", exportName: "ITALIA_IN_TOUR_3", id: "pass_RAIL_ITA_IIT3", cities: ["羅馬", "佛羅倫斯", "威尼斯"], region: "義大利",
    groupName: "Italia in Tour", passName: "3 天", summary: "指定日起連續 3 天，義大利國鐵區域車、快速區域車無限搭（二等座）；不含高鐵、五漁村、機場快線。" },
  // 2026-12-10 名古屋高山奧飛驒＋熊本阿蘇（下一批熱門地區 #5 #6）：8 張由對話中的 Claude 讀（決定 66），12-11 接進網站
  nk_nagoya_sightseeing: { file: "nagoya-sightseeing-pass.ts", exportName: "NAGOYA_SIGHTSEEING_PASS", id: "pass_ATT_NGO_NSS2", cities: ["名古屋"], category: "attraction",
    groupName: "NAGOYA Sightseeing Pass", passName: "2 日", summary: "名古屋城、MIRAI TOWER、名古屋港水族館、磁浮鐵道館等 14 處各入場一次，12 家餐廳任選 1 家，連續 2 天；不含交通。" },
  nk_hida_area_free_bus: { file: "hida-area-free-bus.ts", exportName: "HIDA_AREA_FREE_BUS", id: "pass_RAIL_NGO_HIDA3", cities: ["名古屋", "高山"], region: "名古屋＋飛驒",
    groupName: "JR 東海 飛驒區域自由券", passName: "巴士路線（名古屋市內發）", summary: "名古屋來回特急「ひだ」指定席各一趟，飛驒金山～飛驒古川 3 天自由上下車，加濃飛巴士白川鄉來回或高山＆新穗高 2 日券二選一；黃金週、盂蘭盆、年末年初不能用。" },
  nk_nohi_takayama_shinhotaka_2day: { file: "nohi-takayama-shinhotaka-2day.ts", exportName: "NOHI_TAKAYAMA_SHINHOTAKA_2DAY", id: "pass_TRN_TKY_NOHI_SH2", cities: ["高山", "奧飛驒"],
    groupName: "濃飛巴士", passName: "高山＆新穗高 2 日", summary: "JR 高山站～平湯溫泉～新穗高溫泉的濃飛巴士，連續 2 天無限搭。" },
  nk_nohi_okuhida_value: { file: "nohi-okuhida-value.ts", exportName: "NOHI_OKUHIDA_VALUE", id: "pass_TRN_TKY_NOHI_OKH", cities: ["高山", "奧飛驒"], category: "attraction",
    groupName: "濃飛巴士", passName: "奧飛驒まるごとバリューきっぷ", summary: "高山～新穗高濃飛巴士自由搭加新穗高纜車票；官網寫 2 或 3 天，保守當 2 天。" },
  nk_wakuwaku_1: { file: "wakuwaku-1day-1.ts", exportName: "WAKUWAKU_1DAY_1", id: "pass_TRN_KMJ_WK1", cities: ["熊本"],
    groupName: "わくわく1dayパス", passName: "區間① 數位 24 小時", summary: "熊本市電全線、熊本電鐵上熊本／藤崎宮前～堀川，第一次使用起 24 小時無限搭；巴士範圍官網只有地圖，當不確定。" },
  nk_wakuwaku_kenai: { file: "wakuwaku-1day-kenai.ts", exportName: "WAKUWAKU_1DAY_KENAI", id: "pass_TRN_KMJ_WKKEN", cities: ["熊本", "阿蘇"],
    groupName: "わくわく1dayパス", passName: "熊本縣內版 數位 24 小時", summary: "熊本市電、熊本電鐵電車與巴士、熊本都市巴士全線，第一次使用起 24 小時無限搭；產交、熊本巴士範圍官網只有地圖，當不確定。" },
  nk_jr_kyushu_south_3: { file: "jr-kyushu-south-3.ts", exportName: "JR_KYUSHU_SOUTH_3", id: "pass_RAIL_KYU_S3", cities: ["熊本", "阿蘇"], region: "南九州",
    groupName: "JR 九州鐵路周遊券", passName: "南九州 3 日", summary: "熊本、大分、宮崎、鹿兒島的 JR 九州（含九州新幹線熊本～鹿兒島中央）連續 3 天；限外國旅客。" },
  nk_sunq_south_3: { file: "sunq-south-3.ts", exportName: "SUNQ_SOUTH_3", id: "pass_TRN_KYU_SUNQS3", cities: ["熊本", "阿蘇"], region: "南九州",
    groupName: "SUNQ PASS", passName: "南部九州 3 日（數位）", summary: "南九州高速巴士與路線巴士連續 3 天無限搭（數位券）。" },
  // 2026-12-16 沖繩（下一批熱門地區）：18 張由對話中的 Claude 讀（決定 66，12-10），12-16 接進網站。
  // FunPASS 用台幣標價（契約 v3.25，決定 61：通票照原文貨幣存，比價時換匯）
  oki_jtb_tokutoku3: { file: "jtb-okinawa-tokutoku3.ts", exportName: "JTB_OKINAWA_TOKUTOKU3", id: "pass_ATT_OKA_JTB3", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction",
    groupName: "JTB とくとくパス", passName: "沖縄とくとく3パス", summary: "16 處設施任選 3 處各一次（不含美麗海水族館），第一次入場起連續 5 天，最晚 2027-04-04。" },
  oki_jtb_chura5: { file: "jtb-churaumi-tokutoku5.ts", exportName: "JTB_CHURAUMI_TOKUTOKU5", id: "pass_ATT_OKA_JTBCHURA5", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction",
    groupName: "JTB とくとくパス", passName: "美ら海とくとく5パス", summary: "美麗海水族館＋20 處設施任選 4 處各一次，第一次入場起連續 5 天，最晚 2027-04-04。" },
  oki_jtb_junglia5: { file: "jtb-junglia-tokutoku5.ts", exportName: "JTB_JUNGLIA_TOKUTOKU5", id: "pass_ATT_OKA_JTBJG5", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction",
    groupName: "JTB とくとくパス", passName: "とくとく5パス ジャングリア沖縄", summary: "JUNGLIA＋美麗海水族館＋21 處任選 3 處各一次；非日本居民進 JUNGLIA 可能要補差額，所以 JUNGLIA 不算進省下的錢。" },
  oki_funpass_chura3: { file: "funpass-churaumi-3.ts", exportName: "FUNPASS_CHURAUMI_3", id: "pass_ATT_OKA_FUNC3", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction", currency: "TWD",
    groupName: "Okinawa FunPASS", passName: "美麗海 3合1", summary: "美麗海水族館＋任選 2 個景點或餐飲，第 1 項用後 5 天內用完；台幣標價。" },
  oki_funpass_chura3_junglia: { file: "funpass-churaumi-3-junglia.ts", exportName: "FUNPASS_CHURAUMI_3_JUNGLIA", id: "pass_ATT_OKA_FUNC3JG", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction", currency: "TWD",
    groupName: "Okinawa FunPASS", passName: "美麗海 3合1 Junglia 版", summary: "美麗海水族館＋任選 2 個（可選 JUNGLIA），第 1 項用後 5 天內用完；台幣標價。" },
  oki_funpass_chura4: { file: "funpass-churaumi-4.ts", exportName: "FUNPASS_CHURAUMI_4", id: "pass_ATT_OKA_FUNC4", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction", currency: "TWD",
    groupName: "Okinawa FunPASS", passName: "美麗海 4合1", summary: "美麗海水族館＋任選 3 個景點或餐飲，第 1 項用後 5 天內用完；台幣標價。" },
  oki_funpass_chura5: { file: "funpass-churaumi-5.ts", exportName: "FUNPASS_CHURAUMI_5", id: "pass_ATT_OKA_FUNC5", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction", currency: "TWD",
    groupName: "Okinawa FunPASS", passName: "美麗海 5合1", summary: "美麗海水族館＋任選 4 個景點或餐飲，第 1 項用後 5 天內用完；台幣標價。" },
  oki_funpass_value2: { file: "funpass-value-2.ts", exportName: "FUNPASS_VALUE_2", id: "pass_ATT_OKA_FUNV2", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction", currency: "TWD",
    groupName: "Okinawa FunPASS", passName: "超值 2合1", summary: "任選 2 個景點或餐飲（不含美麗海水族館），第 1 項用後 5 天內用完；台幣標價。" },
  oki_funpass_value3: { file: "funpass-value-3.ts", exportName: "FUNPASS_VALUE_3", id: "pass_ATT_OKA_FUNV3", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction", currency: "TWD",
    groupName: "Okinawa FunPASS", passName: "超值 3合1", summary: "任選 3 個景點或餐飲（不含美麗海水族館），第 1 項用後 5 天內用完；台幣標價。" },
  oki_funpass_value4: { file: "funpass-value-4.ts", exportName: "FUNPASS_VALUE_4", id: "pass_ATT_OKA_FUNV4", cities: ["那霸", "中部", "北部"], region: "沖繩", category: "attraction", currency: "TWD",
    groupName: "Okinawa FunPASS", passName: "超值 4合1", summary: "任選 4 個景點或餐飲（不含美麗海水族館），第 1 項用後 5 天內用完；台幣標價。" },
  oki_bus_1day: { file: "okinawa-bus-pass-1day.ts", exportName: "OKINAWA_BUS_PASS_1DAY", id: "pass_TRN_OKA_BUS1", cities: ["那霸", "中部", "北部"], region: "沖繩",
    groupName: "沖縄路線バス周遊パス", passName: "1日パス", summary: "琉球、那霸、沖繩、東陽 4 家路線巴士全線一天無限搭；不含 111、117 高速線與機場利木津。" },
  oki_bus_3day: { file: "okinawa-bus-pass-3day.ts", exportName: "OKINAWA_BUS_PASS_3DAY", id: "pass_TRN_OKA_BUS3", cities: ["那霸", "中部", "北部"], region: "沖繩",
    groupName: "沖縄路線バス周遊パス", passName: "3日パス", summary: "4 家路線巴士全線 3 天無限搭；不含 111、117 高速線與機場利木津。" },
  oki_bus_offpeak_1day: { file: "okinawa-bus-pass-offpeak.ts", exportName: "OKINAWA_BUS_PASS_OFFPEAK", id: "pass_TRN_OKA_BUSOP1", cities: ["那霸", "中部", "北部"], region: "沖繩",
    groupName: "沖縄路線バス周遊パス", passName: "オフ・ピーク券 1日", summary: "4 家路線巴士只限 9:00～16:00 上車；時段引擎算不了，巴士當不確定。" },
  oki_bus_yui_1day: { file: "okinawa-bus-yui-1day.ts", exportName: "OKINAWA_BUS_YUI_1DAY", id: "pass_TRN_OKA_BUSYUI1", cities: ["那霸", "中部", "北部"], region: "沖繩",
    groupName: "沖縄路線バス周遊パス", passName: "1日パス＋ゆいレール", summary: "4 家路線巴士＋ゆいレール一天無限搭；不含 111、117 高速線。" },
  oki_bus_yui_3day: { file: "okinawa-bus-yui-3day.ts", exportName: "OKINAWA_BUS_YUI_3DAY", id: "pass_TRN_OKA_BUSYUI3", cities: ["那霸", "中部", "北部"], region: "沖繩",
    groupName: "沖縄路線バス周遊パス", passName: "3日パス＋ゆいレール", summary: "4 家路線巴士 3 天無限搭，另附ゆいレール 1 日券 1 張（單軌只有 1 天，當不確定）。" },
  oki_naha_bus_1day: { file: "naha-bus-1day.ts", exportName: "NAHA_BUS_1DAY", id: "pass_TRN_OKA_NAHA1", cities: ["那霸"], region: "沖繩",
    groupName: "那覇バス", passName: "1日乗り放題パスポート", summary: "那霸巴士那霸市內區間一天無限搭（市內區間官網沒列站，當不確定）。" },
  oki_naha_busmono: { file: "naha-bus-monopass.ts", exportName: "NAHA_BUS_MONOPASS", id: "pass_TRN_OKA_BUSMONO", cities: ["那霸"], region: "沖繩",
    groupName: "那覇バス", passName: "バスモノパス", summary: "那霸巴士那霸市內區間＋單軌一天無限搭（巴士市內區間當不確定）。" },
  oki_ryubus_weekend1: { file: "ryubus-weekend-1day.ts", exportName: "RYUBUS_WEEKEND_1DAY", id: "pass_TRN_OKA_WKND1", cities: ["那霸", "中部", "北部"], region: "沖繩",
    groupName: "那覇バス・琉球バス交通", passName: "土日祝1日限定フリー乗車券", summary: "週六日與假日，那霸巴士、琉球巴士交通全線一天無限搭；跟沖繩巴士共同運行的路線官網沒列，當不確定。" },
  // 商業卡照港澳的決定用原價（Camilla 2026-12-09 選甲＝這次一起讀）
  omnia_72h: { file: "omnia-72h.ts", exportName: "OMNIA_72H", id: "pass_ATT_ROM_OMNIA72", cities: ["羅馬"], category: "attraction",
    groupName: "OMNIA Card", passName: "72H", summary: "梵蒂岡博物館、拉特朗大殿等各一次，加 Roma Pass 72h（任選 2 館免費＋市區交通）；要先到 ORP 辦公室取卡。" },
  gocity_rome_explorer_2: { file: "gocity-rome-explorer-2.ts", exportName: "GOCITY_ROME_EXPLORER_2", id: "pass_ATT_ROM_GCEX2", cities: ["羅馬"], category: "attraction",
    groupName: "Go City 羅馬 Explorer", passName: "選 2 個", summary: "33 個景點與導覽任選 2 個，第一次使用起 30 天；多數要預約。" },
  gocity_rome_explorer_3: { file: "gocity-rome-explorer-3.ts", exportName: "GOCITY_ROME_EXPLORER_3", id: "pass_ATT_ROM_GCEX3", cities: ["羅馬"], category: "attraction",
    groupName: "Go City 羅馬 Explorer", passName: "選 3 個", summary: "33 個景點與導覽任選 3 個，第一次使用起 30 天；多數要預約。" },
  gocity_rome_explorer_4: { file: "gocity-rome-explorer-4.ts", exportName: "GOCITY_ROME_EXPLORER_4", id: "pass_ATT_ROM_GCEX4", cities: ["羅馬"], category: "attraction",
    groupName: "Go City 羅馬 Explorer", passName: "選 4 個", summary: "33 個景點與導覽任選 4 個，第一次使用起 30 天；多數要預約。" },
  gocity_rome_explorer_5: { file: "gocity-rome-explorer-5.ts", exportName: "GOCITY_ROME_EXPLORER_5", id: "pass_ATT_ROM_GCEX5", cities: ["羅馬"], category: "attraction",
    groupName: "Go City 羅馬 Explorer", passName: "選 5 個", summary: "33 個景點與導覽任選 5 個，第一次使用起 30 天；多數要預約。" },
  gocity_rome_explorer_6: { file: "gocity-rome-explorer-6.ts", exportName: "GOCITY_ROME_EXPLORER_6", id: "pass_ATT_ROM_GCEX6", cities: ["羅馬"], category: "attraction",
    groupName: "Go City 羅馬 Explorer", passName: "選 6 個", summary: "33 個景點與導覽任選 6 個，第一次使用起 30 天；多數要預約。" },
  gocity_rome_explorer_7: { file: "gocity-rome-explorer-7.ts", exportName: "GOCITY_ROME_EXPLORER_7", id: "pass_ATT_ROM_GCEX7", cities: ["羅馬"], category: "attraction",
    groupName: "Go City 羅馬 Explorer", passName: "選 7 個", summary: "33 個景點與導覽任選 7 個，第一次使用起 30 天；多數要預約。" },
  // 2026-12-10 巴黎（照規則挑官方票，PRD 4.2）。對話中的 Sonnet 讀（決定 66），Museum Pass 每館一次、8 館要預約（標警示照算）
  paris_museum_2: { file: "paris-museum-pass-2.ts", exportName: "PARIS_MUSEUM_PASS_2", id: "pass_ATT_PAR_PMP2", cities: ["巴黎"], category: "attraction",
    groupName: "Paris Museum Pass", passName: "2 日", summary: "巴黎與近郊 55 處博物館、古蹟各免費一次（羅浮宮、奧賽、凡爾賽宮、凱旋門），第一次入館起 48 小時；8 處要先免費預約時段，不含交通。" },
  paris_museum_4: { file: "paris-museum-pass-4.ts", exportName: "PARIS_MUSEUM_PASS_4", id: "pass_ATT_PAR_PMP4", cities: ["巴黎"], category: "attraction",
    groupName: "Paris Museum Pass", passName: "4 日", summary: "巴黎與近郊 55 處博物館、古蹟各免費一次，第一次入館起 96 小時；8 處要先免費預約時段，不含交通。" },
  paris_museum_6: { file: "paris-museum-pass-6.ts", exportName: "PARIS_MUSEUM_PASS_6", id: "pass_ATT_PAR_PMP6", cities: ["巴黎"], category: "attraction",
    groupName: "Paris Museum Pass", passName: "6 日", summary: "巴黎與近郊 55 處博物館、古蹟各免費一次，第一次入館起 144 小時；8 處要先免費預約時段，不含交通。" },
  paris_city_discover: { file: "paris-city-pass-discover.ts", exportName: "PARIS_CITY_PASS_DISCOVER", id: "pass_ATT_PAR_PCPD", cities: ["巴黎"], category: "attraction",
    groupName: "Paris City Pass officiel", passName: "Discover", summary: "26 項景點、遊船、導覽任選 3 項，第一個預約的活動起 3 天；多數要在 App 裡預約，不含交通。" },
  // 2026-12-10 阿姆斯特丹＋巴塞隆納（照規則挑官方票，PRD 4.2）。36 張由對話中的 Sonnet 讀官網原文（決定 66），2026-12-16 接上網站。
  // 沒通過檢查而放行的只有效期：Barcelona Card／Essential 最晚 2026-12-31（Camilla 12-10 選甲：原文「用到當年年底」，2027 價公布前 2027 行程當用不了）、
  // Articket「一年」照讀條款規則換算 365 天（同瑞士「N 個月」的換算，偏保守，不影響任何行程）
  ams_ia_total_1d: { file: "iamsterdam-total-1d.ts", exportName: "IAMSTERDAM_TOTAL_1D", id: "pass_ATT_AMS_IAT1", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Total Experience", passName: "1 日（24 小時）", summary: "87 處博物館、景點各免費一次（國家博物館、市立博物館等；梵谷美術館、安妮之家不含），運河遊船與腳踏車租借各一次，GVB 電車公車地鐵；啟用起連續 24 小時。" },
  ams_ia_total_2d: { file: "iamsterdam-total-2d.ts", exportName: "IAMSTERDAM_TOTAL_2D", id: "pass_ATT_AMS_IAT2", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Total Experience", passName: "2 日（48 小時）", summary: "87 處博物館、景點各免費一次（國家博物館、市立博物館等；梵谷美術館、安妮之家不含），運河遊船與腳踏車租借各一次，GVB 電車公車地鐵；啟用起連續 48 小時。" },
  ams_ia_total_3d: { file: "iamsterdam-total-3d.ts", exportName: "IAMSTERDAM_TOTAL_3D", id: "pass_ATT_AMS_IAT3", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Total Experience", passName: "3 日（72 小時）", summary: "87 處博物館、景點各免費一次（國家博物館、市立博物館等；梵谷美術館、安妮之家不含），運河遊船與腳踏車租借各一次，GVB 電車公車地鐵；啟用起連續 72 小時。" },
  ams_ia_total_4d: { file: "iamsterdam-total-4d.ts", exportName: "IAMSTERDAM_TOTAL_4D", id: "pass_ATT_AMS_IAT4", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Total Experience", passName: "4 日（96 小時）", summary: "87 處博物館、景點各免費一次（國家博物館、市立博物館等；梵谷美術館、安妮之家不含），運河遊船與腳踏車租借各一次，GVB 電車公車地鐵；啟用起連續 96 小時。" },
  ams_ia_total_5d: { file: "iamsterdam-total-5d.ts", exportName: "IAMSTERDAM_TOTAL_5D", id: "pass_ATT_AMS_IAT5", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Total Experience", passName: "5 日（120 小時）", summary: "87 處博物館、景點各免費一次（國家博物館、市立博物館等；梵谷美術館、安妮之家不含），運河遊船與腳踏車租借各一次，GVB 電車公車地鐵；啟用起連續 120 小時。" },
  ams_ia_explorer_3: { file: "iamsterdam-explorer-3.ts", exportName: "IAMSTERDAM_EXPLORER_3", id: "pass_ATT_AMS_IAE3", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Explorer", passName: "任選 3 項", summary: "87 處博物館、景點、遊船任選 3 處，啟用起連續 5 天；不含交通。" },
  ams_ia_explorer_5: { file: "iamsterdam-explorer-5.ts", exportName: "IAMSTERDAM_EXPLORER_5", id: "pass_ATT_AMS_IAE5", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Explorer", passName: "任選 5 項", summary: "87 處博物館、景點、遊船任選 5 處，啟用起連續 5 天；不含交通。" },
  ams_ia_explorer_7: { file: "iamsterdam-explorer-7.ts", exportName: "IAMSTERDAM_EXPLORER_7", id: "pass_ATT_AMS_IAE7", cities: ["阿姆斯特丹"], category: "attraction",
    groupName: "I amsterdam City Card Explorer", passName: "任選 7 項", summary: "87 處博物館、景點、遊船任選 7 處，啟用起連續 5 天；不含交通。" },
  ams_gvb_day: { file: "gvb-day.ts", exportName: "GVB_DAY", id: "pass_TRN_AMS_GVB1", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "GVB 交通票", passName: "1 日（24 小時）", summary: "GVB 電車、公車（含夜間）、地鐵不限次數，24 小時。2027 價。" },
  ams_gvb_multi_2d: { file: "gvb-multi-2d.ts", exportName: "GVB_MULTI_2D", id: "pass_TRN_AMS_GVB2", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "GVB 交通票", passName: "2 日（48 小時）", summary: "GVB 電車、公車（含夜間）、地鐵不限次數，48 小時。2027 價。" },
  ams_gvb_multi_3d: { file: "gvb-multi-3d.ts", exportName: "GVB_MULTI_3D", id: "pass_TRN_AMS_GVB3", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "GVB 交通票", passName: "3 日（72 小時）", summary: "GVB 電車、公車（含夜間）、地鐵不限次數，72 小時。2027 價。" },
  ams_gvb_multi_4d: { file: "gvb-multi-4d.ts", exportName: "GVB_MULTI_4D", id: "pass_TRN_AMS_GVB4", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "GVB 交通票", passName: "4 日（96 小時）", summary: "GVB 電車、公車（含夜間）、地鐵不限次數，96 小時。2027 價。" },
  ams_gvb_multi_5d: { file: "gvb-multi-5d.ts", exportName: "GVB_MULTI_5D", id: "pass_TRN_AMS_GVB5", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "GVB 交通票", passName: "5 日（120 小時）", summary: "GVB 電車、公車（含夜間）、地鐵不限次數，120 小時。2027 價。" },
  ams_gvb_multi_6d: { file: "gvb-multi-6d.ts", exportName: "GVB_MULTI_6D", id: "pass_TRN_AMS_GVB6", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "GVB 交通票", passName: "6 日（144 小時）", summary: "GVB 電車、公車（含夜間）、地鐵不限次數，144 小時。2027 價。" },
  ams_gvb_multi_7d: { file: "gvb-multi-7d.ts", exportName: "GVB_MULTI_7D", id: "pass_TRN_AMS_GVB7", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "GVB 交通票", passName: "7 日（168 小時）", summary: "GVB 電車、公車（含夜間）、地鐵不限次數，168 小時。2027 價。" },
  ams_travel_ticket_1d: { file: "amsterdam-travel-ticket-1d.ts", exportName: "AMSTERDAM_TRAVEL_TICKET_1D", id: "pass_TRN_AMS_ATT1", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "Amsterdam Travel Ticket", passName: "1 日", summary: "GVB 全線＋NS 火車 Schiphol 機場往返市區＋Connexxion 機場巴士，1 個日曆日（到隔天 04:00）。2027 價。" },
  ams_travel_ticket_2d: { file: "amsterdam-travel-ticket-2d.ts", exportName: "AMSTERDAM_TRAVEL_TICKET_2D", id: "pass_TRN_AMS_ATT2", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "Amsterdam Travel Ticket", passName: "2 日", summary: "GVB 全線＋NS 火車 Schiphol 機場往返市區＋Connexxion 機場巴士，2 個日曆日（到隔天 04:00）。2027 價。" },
  ams_travel_ticket_3d: { file: "amsterdam-travel-ticket-3d.ts", exportName: "AMSTERDAM_TRAVEL_TICKET_3D", id: "pass_TRN_AMS_ATT3", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "Amsterdam Travel Ticket", passName: "3 日", summary: "GVB 全線＋NS 火車 Schiphol 機場往返市區＋Connexxion 機場巴士，3 個日曆日（到隔天 04:00）。2027 價。" },
  ams_region_ticket_1d: { file: "amsterdam-region-ticket-1d.ts", exportName: "AMSTERDAM_REGION_TICKET_1D", id: "pass_TRN_AMS_ART1", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "Amsterdam & Region Travel Ticket", passName: "1 日", summary: "GVB 全線＋周邊公車與 NS 火車（阿姆斯特丹區域，範圍只有地圖，周邊部分不算錢），1 個日曆日。2027 價。" },
  ams_region_ticket_2d: { file: "amsterdam-region-ticket-2d.ts", exportName: "AMSTERDAM_REGION_TICKET_2D", id: "pass_TRN_AMS_ART2", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "Amsterdam & Region Travel Ticket", passName: "2 日", summary: "GVB 全線＋周邊公車與 NS 火車（阿姆斯特丹區域，範圍只有地圖，周邊部分不算錢），2 個日曆日。2027 價。" },
  ams_region_ticket_3d: { file: "amsterdam-region-ticket-3d.ts", exportName: "AMSTERDAM_REGION_TICKET_3D", id: "pass_TRN_AMS_ART3", cities: ["阿姆斯特丹"], category: "transport",
    groupName: "Amsterdam & Region Travel Ticket", passName: "3 日", summary: "GVB 全線＋周邊公車與 NS 火車（阿姆斯特丹區域，範圍只有地圖，周邊部分不算錢），3 個日曆日。2027 價。" },
  // ── 里斯本（2026-12-30 接上，21 張，對話中讀）──
  // 效期寫 humanConfirmed 的 11 張：原文寫「選定的日期」，沒有數字 1，程式找不到才沒通過。
  // 不是 Camilla 看過，是 Sonnet、Opus 兩次獨立讀都讀成「當天」；當成 1 天也是比較保守的讀法
  // 價格一律用 2027 年價：接上時 2026 年只剩兩天，不另外寫 priceByDate
  lis_24h_cm: { file: "lisbon-24h-carris-metro.ts", exportName: "LISBON_24H_CARRIS_METRO", id: "pass_TRN_LIS_24CM", cities: ["里斯本"], category: "transport",
    groupName: "里斯本 24 小時交通票", passName: "Carris／Metro", summary: "地鐵、Carris 公車與電車不限次數，首刷起 24 小時；纜索鐵路與聖胡斯塔電梯條款沒寫清楚（不算錢）。不含郊區的 Carris Metropolitana 公車。2027 年價。" },
  lis_24h_cmt: { file: "lisbon-24h-carris-metro-transtejo.ts", exportName: "LISBON_24H_CARRIS_METRO_TRANSTEJO", id: "pass_TRN_LIS_24CMT", cities: ["里斯本"], category: "transport",
    groupName: "里斯本 24 小時交通票", passName: "Carris／Metro／渡輪（Cacilhas）", summary: "地鐵、Carris 公車與電車，加 Cais do Sodré 到 Cacilhas 的渡輪，首刷起 24 小時；纜索鐵路與聖胡斯塔電梯條款沒寫清楚（不算錢）。2027 年價。" },
  lis_24h_cmcp: { file: "lisbon-24h-carris-metro-cp.ts", exportName: "LISBON_24H_CARRIS_METRO_CP", id: "pass_TRN_LIS_24CMCP", cities: ["里斯本", "辛特拉", "卡斯卡伊斯"], category: "transport",
    groupName: "里斯本 24 小時交通票", passName: "Carris／Metro／CP 近郊火車", summary: "地鐵、Carris 公車與電車，加 CP 近郊火車（到辛特拉、卡斯卡伊斯等 4 條線），首刷起 24 小時；纜索鐵路與聖胡斯塔電梯條款沒寫清楚（不算錢）。2027 年價。" },
  lis_mobicascais_day: { file: "mobicascais-day.ts", exportName: "MOBICASCAIS_DAY", id: "pass_TRN_LIS_MOBICASCAIS", cities: ["卡斯卡伊斯"], category: "transport", humanConfirmed: ["validity"],
    groupName: "MobiCascais 一日票", passName: "車上買", summary: "卡斯卡伊斯市公車當天不限次數；用 App 買 €1.50。2027 年價。",
    priceUpdate: { price: 2, checkedAt: "2027-01-02T10:00:00Z", source: { id: "tml27", name: "TML：2027 年各業者票價總表", url: "https://www.tmlmobilidade.pt/wp/wp-content/uploads/2026/12/tabela_tarifario_operadores_2027.pdf" }, note: "里斯本都會區交通局 2027 票價總表寫 MobiCascais「跟 2026 年一樣」：車上 2.00、數位 1.50" } },
  lis_card_24h: { file: "lisboa-card-24h.ts", exportName: "LISBOA_CARD_24H", id: "pass_ATT_LIS_LC24", cities: ["里斯本", "辛特拉", "卡斯卡伊斯"], category: "attraction",
    groupName: "Lisboa Card（含交通）", passName: "24 小時", summary: "熱羅尼莫斯修道院、貝倫塔、聖若熱城堡等約 50 處免費，辛特拉宮殿等打折；地鐵、Carris、CP 到辛特拉與卡斯卡伊斯不限次數。啟用起 24 小時。現價賣到 2027-03-31。" },
  lis_card_48h: { file: "lisboa-card-48h.ts", exportName: "LISBOA_CARD_48H", id: "pass_ATT_LIS_LC48", cities: ["里斯本", "辛特拉", "卡斯卡伊斯"], category: "attraction",
    groupName: "Lisboa Card（含交通）", passName: "48 小時", summary: "熱羅尼莫斯修道院、貝倫塔、聖若熱城堡等約 50 處免費，辛特拉宮殿等打折；地鐵、Carris、CP 到辛特拉與卡斯卡伊斯不限次數。啟用起 48 小時。現價賣到 2027-03-31。" },
  lis_card_72h: { file: "lisboa-card-72h.ts", exportName: "LISBOA_CARD_72H", id: "pass_ATT_LIS_LC72", cities: ["里斯本", "辛特拉", "卡斯卡伊斯"], category: "attraction",
    groupName: "Lisboa Card（含交通）", passName: "72 小時", summary: "熱羅尼莫斯修道院、貝倫塔、聖若熱城堡等約 50 處免費，辛特拉宮殿等打折；地鐵、Carris、CP 到辛特拉與卡斯卡伊斯不限次數。啟用起 72 小時。現價賣到 2027-03-31。" },
  lis_feel_royal_palaces: { file: "feel-sintra-royal-palaces.ts", exportName: "FEEL_SINTRA_ROYAL_PALACES", id: "pass_ATT_LIS_FSRP", cities: ["辛特拉"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Feel Sintra 兩宮＋公車", passName: "Royal Palaces（佩納宮＋辛特拉宮）", summary: "佩納宮、辛特拉宮各一次。公車範圍官網兩頁說法不同（不算錢）。2027 年價。" },
  lis_feel_royal_heritage: { file: "feel-sintra-royal-heritage.ts", exportName: "FEEL_SINTRA_ROYAL_HERITAGE", id: "pass_ATT_LIS_FSRH", cities: ["辛特拉"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Feel Sintra 兩宮＋公車", passName: "Royal Heritage（辛特拉宮＋克盧什宮）", summary: "辛特拉宮、克盧什宮各一次。公車範圍官網兩頁說法不同（不算錢）。2027 年價。" },
  lis_feel_pena_biester: { file: "feel-sintra-pena-biester.ts", exportName: "FEEL_SINTRA_PENA_BIESTER", id: "pass_ATT_LIS_FSPB", cities: ["辛特拉"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Feel Sintra 兩宮＋公車", passName: "佩納宮＋Biester 宮", summary: "佩納宮、Biester 宮各一次，24 小時 434、435 路公車。2027 年價。" },
  lis_feel_sintra_biester: { file: "feel-sintra-palace-biester.ts", exportName: "FEEL_SINTRA_PALACE_BIESTER", id: "pass_ATT_LIS_FSSB", cities: ["辛特拉"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Feel Sintra 兩宮＋公車", passName: "辛特拉宮＋Biester 宮", summary: "辛特拉宮、Biester 宮各一次，24 小時 434、435 路公車。2027 年價。" },
  lis_feel_monserrate_biester: { file: "feel-sintra-monserrate-biester.ts", exportName: "FEEL_SINTRA_MONSERRATE_BIESTER", id: "pass_ATT_LIS_FSMB", cities: ["辛特拉"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Feel Sintra 兩宮＋公車", passName: "蒙塞拉特宮＋Biester 宮", summary: "蒙塞拉特宮、Biester 宮各一次，24 小時 434、435 路公車。2027 年價。" },
  lis_sintra_natural_history: { file: "sintra-palace-natural-history.ts", exportName: "SINTRA_PALACE_NATURAL_HISTORY", id: "pass_ATT_LIS_SNH", cities: ["辛特拉"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "辛特拉宮＋自然史博物館", passName: "聯票", summary: "辛特拉宮、辛特拉自然史博物館各一次，不含交通。2027 年價。" },
  lis_pena_trail: { file: "sintra-pena-trail.ts", exportName: "SINTRA_PENA_TRAIL", id: "pass_ATT_LIS_PTRAIL", cities: ["辛特拉"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "The Pena Trail（辛特拉步道聯票）", passName: "3 處", summary: "辛特拉宮、摩爾人城堡、佩納公園各一次；只含公園，不含佩納宮內部，也不含交通。2027 年價。" },
  lis_bairro_museus_day: { file: "bairro-dos-museus-day.ts", exportName: "BAIRRO_DOS_MUSEUS_DAY", id: "pass_ATT_LIS_BAIRRO", cities: ["卡斯卡伊斯"], category: "attraction",
    groupName: "Bairro dos Museus（卡斯卡伊斯博物館區）", passName: "1 日", summary: "卡斯卡伊斯 4 間館當天參觀，不含交通。",
    priceUpdate: { price: 15, checkedAt: "2027-01-02T10:00:00Z", source: { id: "bm_news26", name: "Bairro dos Museus：2026-01 展覽公告（通票價格）", url: "https://bairrodosmuseus.cascais.pt/noticias/centro-cultural-de-cascais-comeca-2026-com-tres-exposicoes-de-artistas-portugueses" }, note: "館方 2026-01-15 與市府 2026-02-23 公告都寫 24 小時 15 歐、72 小時 25 歐，360.cascais.pt 也寫 15 歐；票價頁的 7.5 歐連到 2019 年價目，是舊價" } },
  lis_oceanario_telecabine: { file: "oceanario-telecabine.ts", exportName: "OCEANARIO_TELECABINE", id: "pass_ATT_LIS_OCTEL", cities: ["里斯本"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "里斯本海洋館＋纜車", passName: "聯票", summary: "海洋館一次、萬國公園纜車來回一次。" },
  lis_gulbenkian_all: { file: "gulbenkian-all-inclusive.ts", exportName: "GULBENKIAN_ALL_INCLUSIVE", id: "pass_ATT_LIS_GULB", cities: ["里斯本"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "古爾本基安 All-inclusive", passName: "選定日期", summary: "古爾本基安美術館、現代藝術中心（CAM）與特展。" },
  lis_museu_lisboa_joint: { file: "museu-de-lisboa-joint.ts", exportName: "MUSEU_DE_LISBOA_JOINT", id: "pass_ATT_LIS_MLX", cities: ["里斯本"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Museu de Lisboa 聯票", passName: "3 館", summary: "Palácio Pimenta、聖安東尼館、羅馬劇場館；後兩館的 2027 年場次還沒公布（不算錢）。" },
  lis_pack3: { file: "visit-lisboa-pack-3.ts", exportName: "VISIT_LISBOA_PACK_3", id: "pass_ATT_LIS_PACK3", cities: ["里斯本"], category: "attraction",
    groupName: "里斯本觀光局組合票", passName: "3 館", summary: "里斯本故事館、鱈魚歷史館、奧古斯塔拱門。" },
  lis_pack2_story_cod: { file: "visit-lisboa-pack-2-story-cod.ts", exportName: "VISIT_LISBOA_PACK_2_STORY_COD", id: "pass_ATT_LIS_PACK2A", cities: ["里斯本"], category: "attraction",
    groupName: "里斯本觀光局組合票", passName: "故事館＋鱈魚館", summary: "里斯本故事館、鱈魚歷史館。" },
  lis_pack2_cod_arch: { file: "visit-lisboa-pack-2-cod-arch.ts", exportName: "VISIT_LISBOA_PACK_2_COD_ARCH", id: "pass_ATT_LIS_PACK2B", cities: ["里斯本"], category: "attraction",
    groupName: "里斯本觀光局組合票", passName: "鱈魚館＋拱門", summary: "鱈魚歷史館、奧古斯塔拱門。" },
  // ── 金澤（含加賀、能登、高岡、富山、五箇山・白川鄉；2026-12-30 接上，23 張，對話中讀兩次）──
  kz_city_1day: { file: "kanazawa-city-1day.ts", exportName: "KANAZAWA_CITY_1DAY", id: "pass_TRN_KNZ_CITY1", cities: ["金澤"], category: "transport",
    groupName: "金澤市內 1 日券", passName: "1 日", summary: "北鐵的城下町金澤周遊巴士、ふらっとバス、購物巴士當天不限次數，加北鐵電車金澤～上諸江、野町～新西金澤。均一區間內的其他路線巴士範圍只有地圖（不算錢）。不含燈光巴士與 IR 石川鐵道。" },
  kz_tabiwa_kanazawa: { file: "kanazawa-tabiwa.ts", exportName: "KANAZAWA_TABIWA", id: "pass_ATT_KNZ_TABIWA", cities: ["金澤"], category: "attraction",
    groupName: "金澤 tabiwa 通票", passName: "2 日", summary: "兼六園、成巽閣、金澤城菱櫓、懷華樓、野村家免費，加城下町金澤周遊巴士，連續 2 天。只能用手機 App 買。" },
  kz_bunka_no_mori: { file: "kanazawa-bunka-no-mori.ts", exportName: "KANAZAWA_BUNKA_NO_MORI", id: "pass_ATT_KNZ_BUNKA", cities: ["金澤"], category: "attraction",
    groupName: "文化之森通票", passName: "2 日", summary: "兼六園、金澤城菱櫓、縣立美術館、鈴木大拙館、野村家等 15 處免費，成巽閣、加賀本多博物館有折扣，連續 2 天，不含交通。" },
  kz_museum_1day: { file: "kanazawa-museum-1day.ts", exportName: "KANAZAWA_MUSEUM_1DAY", id: "pass_ATT_KNZ_MUS1", cities: ["金澤"], category: "attraction",
    groupName: "金澤市文化設施共通券", passName: "1 日", summary: "泉鏡花記念館、金箔工藝館、鈴木大拙館等 17 間市立館當天免費，縣立美術館等另 5 處有折扣，不含交通。" },
  kz_museum_3day: { file: "kanazawa-museum-3day.ts", exportName: "KANAZAWA_MUSEUM_3DAY", id: "pass_ATT_KNZ_MUS3", cities: ["金澤"], category: "attraction",
    groupName: "金澤市文化設施共通券", passName: "3 日", summary: "泉鏡花記念館、金箔工藝館、鈴木大拙館等 17 間市立館免費，縣立美術館等另 5 處有折扣，連續 3 天，不含交通。" },
  kz_kenrokuen_plus1: { file: "kenrokuen-plus1.ts", exportName: "KENROKUEN_PLUS1", id: "pass_ATT_KNZ_KENPLUS1", cities: ["金澤"], category: "attraction",
    groupName: "兼六園＋1", passName: "2 日", summary: "兼六園，加金澤城菱櫓、縣立美術館等 6 處任選 1 處，連續 2 天。" },
  kz_gokayama_shirakawago: { file: "gokayama-shirakawago.ts", exportName: "GOKAYAMA_SHIRAKAWAGO", id: "pass_TRN_KNZ_GOKASHIRA", cities: ["高岡", "五箇山・白川鄉"], category: "transport",
    groupName: "世界遺產巴士自由券", passName: "五箇山・白川鄉", summary: "加越能巴士高岡～五箇山～白川鄉，連續 2 天不限次數。" },
  kz_gokayama: { file: "gokayama-free.ts", exportName: "GOKAYAMA_FREE", id: "pass_TRN_KNZ_GOKA", cities: ["高岡", "五箇山・白川鄉"], category: "transport",
    groupName: "世界遺產巴士自由券", passName: "五箇山", summary: "加越能巴士高岡～五箇山，連續 2 天不限次數，不到白川鄉。" },
  kz_nanto_sekaiisan: { file: "nanto-kanazawa-world-heritage.ts", exportName: "NANTO_KANAZAWA_WORLD_HERITAGE", id: "pass_TRN_KNZ_NANTOWH", cities: ["金澤", "高岡", "五箇山・白川鄉"], category: "transport",
    groupName: "南礪・金澤自由券", passName: "＋世界遺產巴士", summary: "南礪金澤線巴士（金澤～城端），加世界遺產巴士（高岡～五箇山～白川鄉），連續 3 天不限次數。" },
  kz_nanto_kanazawa: { file: "nanto-kanazawa.ts", exportName: "NANTO_KANAZAWA", id: "pass_TRN_KNZ_NANTO", cities: ["金澤", "五箇山・白川鄉"], category: "transport",
    groupName: "南礪・金澤自由券", passName: "2 日", summary: "南礪金澤線巴士（金澤～井波～城端），連續 2 天不限次數。" },
  kz_ir_kurikara: { file: "ir-ishikawa-kurikara-1day.ts", exportName: "IR_ISHIKAWA_KURIKARA_1DAY", id: "pass_RAIL_KNZ_IRKUR", cities: ["金澤"], category: "transport",
    groupName: "IR 石川鐵道 1 日券", passName: "金澤～俱利伽羅", summary: "金澤到津幡、俱利伽羅當天不限次數；只有週末、假日與指定期間能用。" },
  kz_ir_daishoji: { file: "ir-ishikawa-daishoji-1day.ts", exportName: "IR_ISHIKAWA_DAISHOJI_1DAY", id: "pass_RAIL_KNZ_IRDAI", cities: ["金澤", "加賀"], category: "transport",
    groupName: "IR 石川鐵道 1 日券", passName: "大聖寺～金澤", summary: "金澤到小松、加賀溫泉、大聖寺當天不限次數；只有週末、假日與指定期間能用。" },
  kz_ir_all: { file: "ir-ishikawa-all-1day.ts", exportName: "IR_ISHIKAWA_ALL_1DAY", id: "pass_RAIL_KNZ_IRALL", cities: ["金澤", "加賀"], category: "transport",
    groupName: "IR 石川鐵道 1 日券", passName: "全線", summary: "大聖寺～金澤～俱利伽羅全線當天不限次數；只有週末、假日與指定期間能用。" },
  kz_ainokaze_ir_1day: { file: "ainokaze-ir-1day.ts", exportName: "AINOKAZE_IR_1DAY", id: "pass_RAIL_KNZ_AIIR1", cities: ["金澤", "高岡", "富山"], category: "transport",
    groupName: "愛之風・IR 1 日券", passName: "1 日", summary: "金澤～高岡～富山～越中宮崎的普通車當天不限次數；只有週末、假日與指定期間能用，不含新幹線。" },
  kz_hokuriku_3ken_2day: { file: "hokuriku-3ken-2day.ts", exportName: "HOKURIKU_3KEN_2DAY", id: "pass_RAIL_KNZ_3KEN2", cities: ["金澤", "加賀", "高岡", "富山"], category: "transport",
    groupName: "北陸三縣 2 日券", passName: "2 日", summary: "敦賀～福井～金澤～富山～越中宮崎的普通車，連續 2 天不限次數；只有指定日期能用，不含新幹線。" },
  kz_hokuriku_odekake: { file: "hokuriku-odekake-tabiwa.ts", exportName: "HOKURIKU_ODEKAKE_TABIWA", id: "pass_RAIL_KNZ_ODEKAKE", cities: ["金澤", "加賀", "能登", "高岡", "富山"], category: "transport",
    groupName: "北陸 tabiwa 通票", passName: "1 日", summary: "北陸三縣的 JR 在來線、IR 石川、愛之風富山、福井 Hapi-Line 普通車當天不限次數，不含新幹線。要提前買。" },
  kz_kanazawa_noto: { file: "kanazawa-noto-tabiwa.ts", exportName: "KANAZAWA_NOTO_TABIWA", id: "pass_RAIL_KNZ_NOTO", cities: ["金澤", "能登"], category: "transport",
    groupName: "金澤能登 tabiwa 通票", passName: "2 日", summary: "金澤～七尾～和倉溫泉～穴水的普通車，加奧能登的北鐵能登巴士，連續 2 天不限次數；特急要另付特急券。" },
  kz_toyama_2day: { file: "toyama-2day-tabiwa.ts", exportName: "TOYAMA_2DAY_TABIWA", id: "pass_TRN_KNZ_TOYAMA2", cities: ["高岡", "富山"], category: "transport",
    groupName: "富山周遊 2 日券", passName: "2 日", summary: "富山市電、萬葉線、JR 冰見線與城端線、富山～高岡普通車，連續 2 天不限次數。" },
  kz_hokuriku_area_pass: { file: "hokuriku-area-pass.ts", exportName: "HOKURIKU_AREA_PASS", id: "pass_RAIL_KNZ_HAP4", cities: ["金澤", "加賀", "能登", "高岡", "富山"], category: "transport",
    groupName: "Hokuriku Area Pass", passName: "4 日", summary: "外國旅客專用：北陸新幹線敦賀～金澤～富山～黑部宇奈月溫泉自由座，加範圍內 JR 在來線，連續 4 天。在來線與 JR 巴士的範圍只有地圖（不算錢）。" },
  kz_canbus_1day: { file: "kaga-canbus-1day.ts", exportName: "KAGA_CANBUS_1DAY", id: "pass_TRN_KNZ_CANBUS1", cities: ["加賀"], category: "transport",
    groupName: "加賀周遊巴士 CAN BUS", passName: "1 日", summary: "山線、海線、小松機場線當天不限次數，加賀溫泉站出發。" },
  kz_kaga_passport_bus: { file: "kaga-onsen-passport-bus.ts", exportName: "KAGA_ONSEN_PASSPORT_BUS", id: "pass_ATT_KNZ_KAGABUS", cities: ["加賀"], category: "attraction",
    groupName: "加賀溫泉鄉護照", passName: "含 CAN BUS", summary: "山代、山中、片山津等地 22 處任選 3 處，加 CAN BUS 1 日券。" },
  kz_takaoka_wide: { file: "takaoka-wide.ts", exportName: "TAKAOKA_WIDE", id: "pass_TRN_KNZ_TAKAOKA", cities: ["高岡"], category: "transport",
    groupName: "高岡 Wide 自由券", passName: "1 日", summary: "加越能巴士新高岡站～高岡站～金屋、雨晴海岸，加萬葉線高岡站～吉久，當天不限次數。" },
  kz_toyama_tram_bus: { file: "toyama-tram-bus-1day.ts", exportName: "TOYAMA_TRAM_BUS_1DAY", id: "pass_TRN_KNZ_TOYTB1", cities: ["富山"], category: "transport",
    groupName: "富山市電 1 日券", passName: "市電＋巴士", summary: "富山市電、富山港線、地鐵電鐵富山～南富山當天不限次數；路線巴士的範圍只有地圖（不算錢）。" },
  bcn_card_48h: { file: "barcelona-card-48h.ts", exportName: "BARCELONA_CARD_48H", id: "pass_ATT_BCN_BC48", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    priceUpdate: { price: 41, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 39），其他條款跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "calendar_days", days: 2, lastDate: "2027-12-31" }, note: BCN_2027 },
    groupName: "Barcelona Card（含交通）", passName: "48 小時（2 個日曆天）", summary: "25 處博物館、景點各免費一次（聖家堂、奎爾公園不含），TMB 地鐵公車、電車不限次數，連續 2 個日曆天。要在 2027-12-31 前用完。" },
  bcn_card_72h: { file: "barcelona-card-72h.ts", exportName: "BARCELONA_CARD_72H", id: "pass_ATT_BCN_BC72", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    priceUpdate: { price: 61, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 59），其他條款跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "calendar_days", days: 3, lastDate: "2027-12-31" }, note: BCN_2027 },
    groupName: "Barcelona Card（含交通）", passName: "72 小時（3 個日曆天）", summary: "25 處博物館、景點各免費一次（聖家堂、奎爾公園不含），TMB 地鐵公車、電車不限次數，連續 3 個日曆天。要在 2027-12-31 前用完。" },
  bcn_card_96h: { file: "barcelona-card-96h.ts", exportName: "BARCELONA_CARD_96H", id: "pass_ATT_BCN_BC96", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    priceUpdate: { price: 71, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 69），其他條款跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "calendar_days", days: 4, lastDate: "2027-12-31" }, note: BCN_2027 },
    groupName: "Barcelona Card（含交通）", passName: "96 小時（4 個日曆天）", summary: "25 處博物館、景點各免費一次（聖家堂、奎爾公園不含），TMB 地鐵公車、電車不限次數，連續 4 個日曆天。要在 2027-12-31 前用完。" },
  bcn_card_120h: { file: "barcelona-card-120h.ts", exportName: "BARCELONA_CARD_120H", id: "pass_ATT_BCN_BC120", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    priceUpdate: { price: 81, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 79），其他條款跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "calendar_days", days: 5, lastDate: "2027-12-31" }, note: BCN_2027 },
    groupName: "Barcelona Card（含交通）", passName: "120 小時（5 個日曆天）", summary: "25 處博物館、景點各免費一次（聖家堂、奎爾公園不含），TMB 地鐵公車、電車不限次數，連續 5 個日曆天。要在 2027-12-31 前用完。" },
  bcn_essential_72h: { file: "barcelona-card-essential-72h.ts", exportName: "BARCELONA_CARD_ESSENTIAL_72H", id: "pass_ATT_BCN_BCE72", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    priceUpdate: { price: 32, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 29），其他條款跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "calendar_days", days: 3, lastDate: "2027-12-31" }, note: BCN_2027 },
    groupName: "Barcelona Card Essential（不含交通）", passName: "72 小時（3 個日曆天）", summary: "同 Barcelona Card 的 25 處博物館、景點各免費一次，不含交通，連續 3 個日曆天。要在 2027-12-31 前用完。" },
  bcn_essential_96h: { file: "barcelona-card-essential-96h.ts", exportName: "BARCELONA_CARD_ESSENTIAL_96H", id: "pass_ATT_BCN_BCE96", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    priceUpdate: { price: 35, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（跟舊價一樣），其他條款跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "calendar_days", days: 4, lastDate: "2027-12-31" }, note: BCN_2027 },
    groupName: "Barcelona Card Essential（不含交通）", passName: "96 小時（4 個日曆天）", summary: "同 Barcelona Card 的 25 處博物館、景點各免費一次，不含交通，連續 4 個日曆天。要在 2027-12-31 前用完。" },
  bcn_essential_120h: { file: "barcelona-card-essential-120h.ts", exportName: "BARCELONA_CARD_ESSENTIAL_120H", id: "pass_ATT_BCN_BCE120", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    priceUpdate: { price: 45, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（跟舊價一樣），其他條款跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "calendar_days", days: 5, lastDate: "2027-12-31" }, note: BCN_2027 },
    groupName: "Barcelona Card Essential（不含交通）", passName: "120 小時（5 個日曆天）", summary: "同 Barcelona Card 的 25 處博物館、景點各免費一次，不含交通，連續 5 個日曆天。要在 2027-12-31 前用完。" },
  bcn_family_72h: { file: "barcelona-card-family-72h.ts", exportName: "BARCELONA_CARD_FAMILY_72H", id: "pass_ATT_BCN_BCF72", cities: ["巴塞隆納"], category: "attraction",
    priceUpdate: { price: 114, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 112），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Barcelona Card Family（大人）", passName: "72 小時", summary: "動物園、Tibidabo 遊樂園等 13 處親子景點，交通範圍原文沒寫清楚（不算錢），啟用起 72 小時。" },
  bcn_family_96h: { file: "barcelona-card-family-96h.ts", exportName: "BARCELONA_CARD_FAMILY_96H", id: "pass_ATT_BCN_BCF96", cities: ["巴塞隆納"], category: "attraction",
    priceUpdate: { price: 124, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 122），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Barcelona Card Family（大人）", passName: "96 小時", summary: "動物園、Tibidabo 遊樂園等 13 處親子景點，交通範圍原文沒寫清楚（不算錢），啟用起 96 小時。" },
  bcn_family_120h: { file: "barcelona-card-family-120h.ts", exportName: "BARCELONA_CARD_FAMILY_120H", id: "pass_ATT_BCN_BCF120", cities: ["巴塞隆納"], category: "attraction",
    priceUpdate: { price: 142, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（跟舊價一樣），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Barcelona Card Family（大人）", passName: "120 小時", summary: "動物園、Tibidabo 遊樂園等 13 處親子景點，交通範圍原文沒寫清楚（不算錢），啟用起 120 小時。" },
  bcn_articket: { file: "articket-barcelona.ts", exportName: "ARTICKET_BARCELONA", id: "pass_ATT_BCN_ARTICKET", cities: ["巴塞隆納"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Articket Barcelona", passName: "6 館", summary: "畢卡索美術館、米羅基金會、MNAC 等 6 館各一次，一年內有效；不含交通。" },
  bcn_hola_48h: { file: "hola-barcelona-48h.ts", exportName: "HOLA_BARCELONA_48H", id: "pass_TRN_BCN_HOLA48", cities: ["巴塞隆納"], category: "transport",
    groupName: "Hola Barcelona Travel Card", passName: "48 小時", summary: "TMB 地鐵公車、夜間巴士、電車不限次數，含機場地鐵；FGC、Rodalies 只在市區範圍（只有地圖，不算錢），啟用起 48 小時。" },
  bcn_hola_72h: { file: "hola-barcelona-72h.ts", exportName: "HOLA_BARCELONA_72H", id: "pass_TRN_BCN_HOLA72", cities: ["巴塞隆納"], category: "transport",
    groupName: "Hola Barcelona Travel Card", passName: "72 小時", summary: "TMB 地鐵公車、夜間巴士、電車不限次數，含機場地鐵；FGC、Rodalies 只在市區範圍（只有地圖，不算錢），啟用起 72 小時。" },
  bcn_hola_96h: { file: "hola-barcelona-96h.ts", exportName: "HOLA_BARCELONA_96H", id: "pass_TRN_BCN_HOLA96", cities: ["巴塞隆納"], category: "transport",
    groupName: "Hola Barcelona Travel Card", passName: "96 小時", summary: "TMB 地鐵公車、夜間巴士、電車不限次數，含機場地鐵；FGC、Rodalies 只在市區範圍（只有地圖，不算錢），啟用起 96 小時。" },
  bcn_hola_120h: { file: "hola-barcelona-120h.ts", exportName: "HOLA_BARCELONA_120H", id: "pass_TRN_BCN_HOLA120", cities: ["巴塞隆納"], category: "transport",
    groupName: "Hola Barcelona Travel Card", passName: "120 小時", summary: "TMB 地鐵公車、夜間巴士、電車不限次數，含機場地鐵；FGC、Rodalies 只在市區範圍（只有地圖，不算錢），啟用起 120 小時。" },

  // 2026-12-11 倫敦＋紐約（12-10 Camilla 選乙＝封頂＋倫敦分區）。35 張由對話中的 Sonnet 讀官網原文（決定 66），程式檢查全部通過。
  // 兩地都沒有市府觀光卡，比照香港讀品牌官網；觀光通票都不含交通，地鐵公車另照感應卡封頂算（地區資料 fareCaps）
  ldn_pass_1d: { file: "london-pass-1d.ts", exportName: "LONDON_PASS_1D", id: "pass_ATT_LON_LP1", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 1 天", valueCap: { amount: 305, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 1 個日曆日，用掉的門票原價合計最多 £305（credits）；不含地鐵公車。" },
  ldn_pass_2d: { file: "london-pass-2d.ts", exportName: "LONDON_PASS_2D", id: "pass_ATT_LON_LP2", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 2 天", valueCap: { amount: 490, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 2 個日曆日，用掉的門票原價合計最多 £490（credits）；不含地鐵公車。" },
  ldn_pass_3d: { file: "london-pass-3d.ts", exportName: "LONDON_PASS_3D", id: "pass_ATT_LON_LP3", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 3 天", valueCap: { amount: 670, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 3 個日曆日，用掉的門票原價合計最多 £670（credits）；不含地鐵公車。" },
  ldn_pass_4d: { file: "london-pass-4d.ts", exportName: "LONDON_PASS_4D", id: "pass_ATT_LON_LP4", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 4 天", valueCap: { amount: 850, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 4 個日曆日，用掉的門票原價合計最多 £850（credits）；不含地鐵公車。" },
  ldn_pass_5d: { file: "london-pass-5d.ts", exportName: "LONDON_PASS_5D", id: "pass_ATT_LON_LP5", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 5 天", valueCap: { amount: 1010, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 5 個日曆日，用掉的門票原價合計最多 £1,010（credits）；不含地鐵公車。" },
  ldn_pass_6d: { file: "london-pass-6d.ts", exportName: "LONDON_PASS_6D", id: "pass_ATT_LON_LP6", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 6 天", valueCap: { amount: 1165, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 6 個日曆日，用掉的門票原價合計最多 £1,165（credits）；不含地鐵公車。" },
  ldn_pass_7d: { file: "london-pass-7d.ts", exportName: "LONDON_PASS_7D", id: "pass_ATT_LON_LP7", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 7 天", valueCap: { amount: 1310, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 7 個日曆日，用掉的門票原價合計最多 £1,310（credits）；不含地鐵公車。" },
  ldn_pass_10d: { file: "london-pass-10d.ts", exportName: "LONDON_PASS_10D", id: "pass_ATT_LON_LP10", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass", passName: "連續 10 天", valueCap: { amount: 1700, note: "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）" }, capPrices: LONDON_PASS_CAP_PRICES,
    summary: "倫敦 100 多個景點與導覽任去，每處一次；連續 10 個日曆日，用掉的門票原價合計最多 £1,700（credits）；不含地鐵公車。" },
  ldn_explorer_2: { file: "london-pass-explorer-2.ts", exportName: "LONDON_PASS_EXPLORER_2", id: "pass_ATT_LON_LPEX2", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass Explorer", passName: "選 2 個", summary: "80 個景點與導覽任選 2 個，第一次使用起 30 天；不含地鐵公車。" },
  ldn_explorer_3: { file: "london-pass-explorer-3.ts", exportName: "LONDON_PASS_EXPLORER_3", id: "pass_ATT_LON_LPEX3", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass Explorer", passName: "選 3 個", summary: "80 個景點與導覽任選 3 個，第一次使用起 30 天；不含地鐵公車。" },
  ldn_explorer_4: { file: "london-pass-explorer-4.ts", exportName: "LONDON_PASS_EXPLORER_4", id: "pass_ATT_LON_LPEX4", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass Explorer", passName: "選 4 個", summary: "80 個景點與導覽任選 4 個，第一次使用起 30 天；不含地鐵公車。" },
  ldn_explorer_5: { file: "london-pass-explorer-5.ts", exportName: "LONDON_PASS_EXPLORER_5", id: "pass_ATT_LON_LPEX5", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass Explorer", passName: "選 5 個", summary: "80 個景點與導覽任選 5 個，第一次使用起 30 天；不含地鐵公車。" },
  ldn_explorer_6: { file: "london-pass-explorer-6.ts", exportName: "LONDON_PASS_EXPLORER_6", id: "pass_ATT_LON_LPEX6", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass Explorer", passName: "選 6 個", summary: "80 個景點與導覽任選 6 個，第一次使用起 30 天；不含地鐵公車。" },
  ldn_explorer_7: { file: "london-pass-explorer-7.ts", exportName: "LONDON_PASS_EXPLORER_7", id: "pass_ATT_LON_LPEX7", cities: ["倫敦"], category: "attraction",
    groupName: "The London Pass Explorer", passName: "選 7 個", summary: "80 個景點與導覽任選 7 個，第一次使用起 30 天；不含地鐵公車。" },
  // Go City 紐約全包票官網沒有公開金額上限（不像香港、倫敦），不填 valueCap
  nyc_gc_ai_1d: { file: "gocity-nyc-all-inclusive-1.ts", exportName: "GOCITY_NYC_AI1", id: "pass_ATT_NYC_GCAI1", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 1 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 1 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_2d: { file: "gocity-nyc-all-inclusive-2.ts", exportName: "GOCITY_NYC_AI2", id: "pass_ATT_NYC_GCAI2", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 2 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 2 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_3d: { file: "gocity-nyc-all-inclusive-3.ts", exportName: "GOCITY_NYC_AI3", id: "pass_ATT_NYC_GCAI3", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 3 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 3 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_4d: { file: "gocity-nyc-all-inclusive-4.ts", exportName: "GOCITY_NYC_AI4", id: "pass_ATT_NYC_GCAI4", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 4 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 4 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_5d: { file: "gocity-nyc-all-inclusive-5.ts", exportName: "GOCITY_NYC_AI5", id: "pass_ATT_NYC_GCAI5", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 5 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 5 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_6d: { file: "gocity-nyc-all-inclusive-6.ts", exportName: "GOCITY_NYC_AI6", id: "pass_ATT_NYC_GCAI6", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 6 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 6 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_7d: { file: "gocity-nyc-all-inclusive-7.ts", exportName: "GOCITY_NYC_AI7", id: "pass_ATT_NYC_GCAI7", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 7 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 7 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_8d: { file: "gocity-nyc-all-inclusive-8.ts", exportName: "GOCITY_NYC_AI8", id: "pass_ATT_NYC_GCAI8", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 8 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 8 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_9d: { file: "gocity-nyc-all-inclusive-9.ts", exportName: "GOCITY_NYC_AI9", id: "pass_ATT_NYC_GCAI9", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 9 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 9 個日曆日；不含地鐵公車。" },
  nyc_gc_ai_10d: { file: "gocity-nyc-all-inclusive-10.ts", exportName: "GOCITY_NYC_AI10", id: "pass_ATT_NYC_GCAI10", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "全包 10 天", summary: "紐約 100 多個景點與導覽任去，每處一次；連續 10 個日曆日；不含地鐵公車。" },
  nyc_gc_explorer_2: { file: "gocity-nyc-explorer-2.ts", exportName: "GOCITY_NYC_EX2", id: "pass_ATT_NYC_GCEX2", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Explorer 選 2 個", summary: "100 多個景點與導覽任選 2 個，第一次使用起 30 天；不含地鐵公車。" },
  nyc_gc_explorer_3: { file: "gocity-nyc-explorer-3.ts", exportName: "GOCITY_NYC_EX3", id: "pass_ATT_NYC_GCEX3", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Explorer 選 3 個", summary: "100 多個景點與導覽任選 3 個，第一次使用起 30 天；不含地鐵公車。" },
  nyc_gc_explorer_4: { file: "gocity-nyc-explorer-4.ts", exportName: "GOCITY_NYC_EX4", id: "pass_ATT_NYC_GCEX4", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Explorer 選 4 個", summary: "100 多個景點與導覽任選 4 個，第一次使用起 30 天；不含地鐵公車。" },
  nyc_gc_explorer_5: { file: "gocity-nyc-explorer-5.ts", exportName: "GOCITY_NYC_EX5", id: "pass_ATT_NYC_GCEX5", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Explorer 選 5 個", summary: "100 多個景點與導覽任選 5 個，第一次使用起 30 天；不含地鐵公車。" },
  nyc_gc_explorer_6: { file: "gocity-nyc-explorer-6.ts", exportName: "GOCITY_NYC_EX6", id: "pass_ATT_NYC_GCEX6", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Explorer 選 6 個", summary: "100 多個景點與導覽任選 6 個，第一次使用起 30 天；不含地鐵公車。" },
  nyc_gc_explorer_7: { file: "gocity-nyc-explorer-7.ts", exportName: "GOCITY_NYC_EX7", id: "pass_ATT_NYC_GCEX7", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Explorer 選 7 個", summary: "100 多個景點與導覽任選 7 個，第一次使用起 30 天；不含地鐵公車。" },
  nyc_gc_explorer_10: { file: "gocity-nyc-explorer-10.ts", exportName: "GOCITY_NYC_EX10", id: "pass_ATT_NYC_GCEX10", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Explorer 選 10 個", summary: "100 多個景點與導覽任選 10 個，第一次使用起 30 天；不含地鐵公車。" },
  nyc_gc_essentials: { file: "gocity-nyc-essentials.ts", exportName: "GOCITY_NYC_ES", id: "pass_ATT_NYC_GCES", cities: ["紐約"], category: "attraction",
    groupName: "Go City 紐約", passName: "Essentials 選 3 個", summary: "觀景台、自由女神遊船等 15 個熱門景點分組選 3 個，第一次使用起 30 天；不含地鐵公車。" },
  // CityPASS 系列每張加收 US$2 手續費（官網原文），加進售價（12-11：PR 前預設加，Camilla 之前沒回，照原本預設）。
  // 為什麼加：使用者實際要付，比價少算 $2 會讓通票看起來多省一點（CLAUDE.md 規則 3）
  nyc_citypass: { file: "nyc-citypass.ts", exportName: "NYC_CITYPASS", id: "pass_ATT_NYC_CP", cities: ["紐約"], category: "attraction", fee: { amount: 2, note: "官網：每張另收 US$2 手續費" },
    groupName: "New York CityPASS", passName: "CityPASS（選 5 個）", summary: "10 個景點任選 5 個，各一次，第一次參觀起 9 天；售價含每張 US$2 手續費；不含地鐵公車。" },
  nyc_c3: { file: "nyc-c3.ts", exportName: "NYC_C3", id: "pass_ATT_NYC_C3", cities: ["紐約"], category: "attraction", fee: { amount: 2, note: "官網：每張另收 US$2 手續費" },
    groupName: "New York CityPASS", passName: "C3（選 3 個）", summary: "11 個景點任選 3 個，各一次，9 天內；售價含每張 US$2 手續費；不含地鐵公車。" },
  nyc_call: { file: "nyc-c-all.ts", exportName: "NYC_C_ALL", id: "pass_ATT_NYC_CALL", cities: ["紐約"], category: "attraction", fee: { amount: 2, note: "官網：每張另收 US$2 手續費" },
    groupName: "New York CityPASS", passName: "C-All（11 個全含）", summary: "11 個景點各一次，9 天內；售價含每張 US$2 手續費；不含地鐵公車。" },
  // 2026-12-09：香港（Camilla 選乙＝港澳一起、全部票種一次讀）。Go City 三種，加港鐵遊客一日券。
  // 全包票 14 天內任選 N 天（flexible_days）、purse value 照官網 FAQ 寫在這裡（契約 v3.20，決定 55、56）
  gocity_hk_ai1: { file: "gocity-hk-all-inclusive-1.ts", exportName: "GOCITY_HK_AI1", id: "pass_ATT_HKG_GCAI1", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "全包 1 天", valueCap: { amount: 2200, note: "官網 FAQ purse value（大人）" }, capPrices: GOCITY_HK_CAP_PRICES,
    summary: "21 個景點任去，每處一次；14 天內任選 1 天用（日曆日），用掉的門票原價合計最多 HK$2,200；不含大眾運輸。" },
  gocity_hk_ai2: { file: "gocity-hk-all-inclusive-2.ts", exportName: "GOCITY_HK_AI2", id: "pass_ATT_HKG_GCAI2", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "全包 2 天", valueCap: { amount: 3200, note: "官網 FAQ purse value（大人）" }, capPrices: GOCITY_HK_CAP_PRICES,
    summary: "21 個景點任去，每處一次；14 天內任選 2 天用（日曆日），用掉的門票原價合計最多 HK$3,200；不含大眾運輸。" },
  gocity_hk_ai3: { file: "gocity-hk-all-inclusive-3.ts", exportName: "GOCITY_HK_AI3", id: "pass_ATT_HKG_GCAI3", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "全包 3 天", valueCap: { amount: 4130, note: "官網 FAQ purse value（大人）" }, capPrices: GOCITY_HK_CAP_PRICES,
    summary: "21 個景點任去，每處一次；14 天內任選 3 天用（日曆日），用掉的門票原價合計最多 HK$4,130；不含大眾運輸。" },
  gocity_hk_ai4: { file: "gocity-hk-all-inclusive-4.ts", exportName: "GOCITY_HK_AI4", id: "pass_ATT_HKG_GCAI4", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "全包 4 天", valueCap: { amount: 5405, note: "官網 FAQ purse value（大人）" }, capPrices: GOCITY_HK_CAP_PRICES,
    summary: "21 個景點任去，每處一次；14 天內任選 4 天用（日曆日），用掉的門票原價合計最多 HK$5,405；不含大眾運輸。" },
  gocity_hk_ai5: { file: "gocity-hk-all-inclusive-5.ts", exportName: "GOCITY_HK_AI5", id: "pass_ATT_HKG_GCAI5", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "全包 5 天", valueCap: { amount: 6400, note: "官網 FAQ purse value（大人）" }, capPrices: GOCITY_HK_CAP_PRICES,
    summary: "21 個景點任去，每處一次；14 天內任選 5 天用（日曆日），用掉的門票原價合計最多 HK$6,400；不含大眾運輸。" },
  gocity_hk_ai6: { file: "gocity-hk-all-inclusive-6.ts", exportName: "GOCITY_HK_AI6", id: "pass_ATT_HKG_GCAI6", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "全包 6 天", valueCap: { amount: 7170, note: "官網 FAQ purse value（大人）" }, capPrices: GOCITY_HK_CAP_PRICES,
    summary: "21 個景點任去，每處一次；14 天內任選 6 天用（日曆日），用掉的門票原價合計最多 HK$7,170；不含大眾運輸。" },
  gocity_hk_ai7: { file: "gocity-hk-all-inclusive-7.ts", exportName: "GOCITY_HK_AI7", id: "pass_ATT_HKG_GCAI7", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "全包 7 天", valueCap: { amount: 7750, note: "官網 FAQ purse value（大人）" }, capPrices: GOCITY_HK_CAP_PRICES,
    summary: "21 個景點任去，每處一次；14 天內任選 7 天用（日曆日），用掉的門票原價合計最多 HK$7,750；不含大眾運輸。" },
  gocity_hk_ex3: { file: "gocity-hk-explorer-3.ts", exportName: "GOCITY_HK_EX3", id: "pass_ATT_HKG_GCEX3", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "Explorer 選 3 個", summary: "24 個景點任選 3 個，第一次使用起 30 天內用完；不含大眾運輸。" },
  gocity_hk_ex4: { file: "gocity-hk-explorer-4.ts", exportName: "GOCITY_HK_EX4", id: "pass_ATT_HKG_GCEX4", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "Explorer 選 4 個", summary: "24 個景點任選 4 個，第一次使用起 30 天內用完；不含大眾運輸。" },
  gocity_hk_ex5: { file: "gocity-hk-explorer-5.ts", exportName: "GOCITY_HK_EX5", id: "pass_ATT_HKG_GCEX5", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "Explorer 選 5 個", summary: "24 個景點任選 5 個，第一次使用起 30 天內用完；不含大眾運輸。" },
  gocity_hk_ex6: { file: "gocity-hk-explorer-6.ts", exportName: "GOCITY_HK_EX6", id: "pass_ATT_HKG_GCEX6", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "Explorer 選 6 個", summary: "24 個景點任選 6 個，第一次使用起 30 天內用完；不含大眾運輸。" },
  gocity_hk_ex7: { file: "gocity-hk-explorer-7.ts", exportName: "GOCITY_HK_EX7", id: "pass_ATT_HKG_GCEX7", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "Explorer 選 7 個", summary: "24 個景點任選 7 個，第一次使用起 30 天內用完；不含大眾運輸。" },
  gocity_hk_es: { file: "gocity-hk-essentials.ts", exportName: "GOCITY_HK_ES", id: "pass_ATT_HKG_GCES", cities: ["香港"], category: "attraction",
    groupName: "Go City 香港", passName: "Essentials", summary: "昂坪 360、觀光巴士二選一，加其他 7 個任選 2 個，第一次使用起 30 天內用完；不含大眾運輸。" },
  mtr_tourist_day: { file: "mtr-tourist-day-pass.ts", exportName: "MTR_TOURIST_DAY_PASS", id: "pass_TRN_HKG_MTRDAY", cities: ["香港"], category: "transport",
    groupName: "港鐵", passName: "遊客一日通", summary: "港鐵、輕鐵、港鐵巴士第一次進站起 24 小時任搭；不含機場快線、東鐵綫頭等、羅湖／落馬洲。限來港 14 天內旅客。" },
  // 2026-12-09 瑞士（Camilla 確認讀 5 種，選甲＝每種讀一張，其他天數用 variantOf 照官網價格表）。價格是瑞士法郎、大人二等艙
  stp_3: { file: "swiss-travel-pass-3.ts", exportName: "SWISS_TRAVEL_PASS_3", id: "pass_TRN_CHE_STP3", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass", passName: "3 天", summary: "全瑞士火車、公車、船、市區交通連續 3 天任搭；Rigi、Stanserhorn、Stoos 免費，少女峰頂 75 折、Gornergrat 5 折。限瑞士以外的居民。" },
  stp_4: { file: "swiss-travel-pass-4.ts", exportName: "SWISS_TRAVEL_PASS_4", id: "pass_TRN_CHE_STP4", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass", passName: "4 天", summary: "全瑞士火車、公車、船、市區交通連續 4 天任搭；Rigi、Stanserhorn、Stoos 免費，少女峰頂 75 折、Gornergrat 5 折。限瑞士以外的居民。", variantOf: { key: "stp_3", price: 309, validity: { type: "consecutive_days", days: 4 } } },
  stp_6: { file: "swiss-travel-pass-6.ts", exportName: "SWISS_TRAVEL_PASS_6", id: "pass_TRN_CHE_STP6", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass", passName: "6 天", summary: "全瑞士火車、公車、船、市區交通連續 6 天任搭；Rigi、Stanserhorn、Stoos 免費，少女峰頂 75 折、Gornergrat 5 折。限瑞士以外的居民。", variantOf: { key: "stp_3", price: 399, validity: { type: "consecutive_days", days: 6 } } },
  stp_8: { file: "swiss-travel-pass-8.ts", exportName: "SWISS_TRAVEL_PASS_8", id: "pass_TRN_CHE_STP8", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass", passName: "8 天", summary: "全瑞士火車、公車、船、市區交通連續 8 天任搭；Rigi、Stanserhorn、Stoos 免費，少女峰頂 75 折、Gornergrat 5 折。限瑞士以外的居民。", variantOf: { key: "stp_3", price: 439, validity: { type: "consecutive_days", days: 8 } } },
  stp_15: { file: "swiss-travel-pass-15.ts", exportName: "SWISS_TRAVEL_PASS_15", id: "pass_TRN_CHE_STP15", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass", passName: "15 天", summary: "全瑞士火車、公車、船、市區交通連續 15 天任搭；Rigi、Stanserhorn、Stoos 免費，少女峰頂 75 折、Gornergrat 5 折。限瑞士以外的居民。", variantOf: { key: "stp_3", price: 499, validity: { type: "consecutive_days", days: 15 } } },
  stpflex_3: { file: "swiss-travel-pass-flex-3.ts", exportName: "SWISS_TRAVEL_PASS_FLEX_3", id: "pass_TRN_CHE_STPF3", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass Flex", passName: "3 天", summary: "1 個月內任選 3 天，全瑞士火車、公車、船任搭；啟用的日子 Rigi 等免費、少女峰頂 75 折、Gornergrat 5 折。每天搭車前要上網啟用。" },
  stpflex_4: { file: "swiss-travel-pass-flex-4.ts", exportName: "SWISS_TRAVEL_PASS_FLEX_4", id: "pass_TRN_CHE_STPF4", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass Flex", passName: "4 天", summary: "1 個月內任選 4 天，全瑞士火車、公車、船任搭；啟用的日子 Rigi 等免費、少女峰頂 75 折、Gornergrat 5 折。每天搭車前要上網啟用。", variantOf: { key: "stpflex_3", price: 349, validity: { type: "flexible_days", days: 4, withinDays: 28 } } },
  stpflex_6: { file: "swiss-travel-pass-flex-6.ts", exportName: "SWISS_TRAVEL_PASS_FLEX_6", id: "pass_TRN_CHE_STPF6", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass Flex", passName: "6 天", summary: "1 個月內任選 6 天，全瑞士火車、公車、船任搭；啟用的日子 Rigi 等免費、少女峰頂 75 折、Gornergrat 5 折。每天搭車前要上網啟用。", variantOf: { key: "stpflex_3", price: 424, validity: { type: "flexible_days", days: 6, withinDays: 28 } } },
  stpflex_8: { file: "swiss-travel-pass-flex-8.ts", exportName: "SWISS_TRAVEL_PASS_FLEX_8", id: "pass_TRN_CHE_STPF8", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass Flex", passName: "8 天", summary: "1 個月內任選 8 天，全瑞士火車、公車、船任搭；啟用的日子 Rigi 等免費、少女峰頂 75 折、Gornergrat 5 折。每天搭車前要上網啟用。", variantOf: { key: "stpflex_3", price: 459, validity: { type: "flexible_days", days: 8, withinDays: 28 } } },
  stpflex_15: { file: "swiss-travel-pass-flex-15.ts", exportName: "SWISS_TRAVEL_PASS_FLEX_15", id: "pass_TRN_CHE_STPF15", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Travel Pass Flex", passName: "15 天", summary: "1 個月內任選 15 天，全瑞士火車、公車、船任搭；啟用的日子 Rigi 等免費、少女峰頂 75 折、Gornergrat 5 折。每天搭車前要上網啟用。", variantOf: { key: "stpflex_3", price: 519, validity: { type: "flexible_days", days: 15, withinDays: 28 } } },
  swiss_half_fare: { file: "swiss-half-fare-card.ts", exportName: "SWISS_HALF_FARE_CARD", id: "pass_TRN_CHE_HFC", cities: ["蘇黎世", "琉森", "因特拉肯", "策馬特"], category: "transport",
    groupName: "Swiss Half Fare Card", passName: "1 個月", summary: "本身不包任何東西：1 個月內火車、公車、船與多數登山鐵道半價。限瑞士以外的居民。" },
  jtp_3: { file: "jungfrau-travel-pass-3.ts", exportName: "JUNGFRAU_TRAVEL_PASS_3", id: "pass_TRN_CHE_JTP3", cities: ["因特拉肯"], category: "transport",
    // 新價目 2026-12-13～2027-11-11；4～8 天的價格在下面各自的 variantOf
    priceUpdate: { price: 220, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2026-12-13 起的新價目（舊價 210），範圍與排除的路線跟 2026-12-09 存的原文一樣" },
    validityDecided: { value: { type: "consecutive_days", days: 3 }, note: "官網沒寫連續或任選，2026-12-09 Camilla 選甲：當連續 3 天（保守）" },
    groupName: "Jungfrau Travel Pass", passName: "3 天", summary: "少女峰地區火車、First、Harder Kulm、Schynige Platte、圖恩湖與布里恩茨湖船連續 3 天任搭；少女峰頂要另買特價連接票。" },
  jtp_4: { file: "jungfrau-travel-pass-4.ts", exportName: "JUNGFRAU_TRAVEL_PASS_4", id: "pass_TRN_CHE_JTP4", cities: ["因特拉肯"], category: "transport",
    groupName: "Jungfrau Travel Pass", passName: "4 天", summary: "少女峰地區火車、First、Harder Kulm、Schynige Platte、圖恩湖與布里恩茨湖船連續 4 天任搭；少女峰頂要另買特價連接票。", variantOf: { key: "jtp_3", price: 255, validity: { type: "consecutive_days", days: 4 } } },
  jtp_5: { file: "jungfrau-travel-pass-5.ts", exportName: "JUNGFRAU_TRAVEL_PASS_5", id: "pass_TRN_CHE_JTP5", cities: ["因特拉肯"], category: "transport",
    groupName: "Jungfrau Travel Pass", passName: "5 天", summary: "少女峰地區火車、First、Harder Kulm、Schynige Platte、圖恩湖與布里恩茨湖船連續 5 天任搭；少女峰頂要另買特價連接票。", variantOf: { key: "jtp_3", price: 280, validity: { type: "consecutive_days", days: 5 } } },
  jtp_6: { file: "jungfrau-travel-pass-6.ts", exportName: "JUNGFRAU_TRAVEL_PASS_6", id: "pass_TRN_CHE_JTP6", cities: ["因特拉肯"], category: "transport",
    groupName: "Jungfrau Travel Pass", passName: "6 天", summary: "少女峰地區火車、First、Harder Kulm、Schynige Platte、圖恩湖與布里恩茨湖船連續 6 天任搭；少女峰頂要另買特價連接票。", variantOf: { key: "jtp_3", price: 305, validity: { type: "consecutive_days", days: 6 } } },
  jtp_7: { file: "jungfrau-travel-pass-7.ts", exportName: "JUNGFRAU_TRAVEL_PASS_7", id: "pass_TRN_CHE_JTP7", cities: ["因特拉肯"], category: "transport",
    groupName: "Jungfrau Travel Pass", passName: "7 天", summary: "少女峰地區火車、First、Harder Kulm、Schynige Platte、圖恩湖與布里恩茨湖船連續 7 天任搭；少女峰頂要另買特價連接票。", variantOf: { key: "jtp_3", price: 330, validity: { type: "consecutive_days", days: 7 } } },
  jtp_8: { file: "jungfrau-travel-pass-8.ts", exportName: "JUNGFRAU_TRAVEL_PASS_8", id: "pass_TRN_CHE_JTP8", cities: ["因特拉肯"], category: "transport",
    groupName: "Jungfrau Travel Pass", passName: "8 天", summary: "少女峰地區火車、First、Harder Kulm、Schynige Platte、圖恩湖與布里恩茨湖船連續 8 天任搭；少女峰頂要另買特價連接票。", variantOf: { key: "jtp_3", price: 355, validity: { type: "consecutive_days", days: 8 } } },
  bop_3: { file: "berner-oberland-pass-3.ts", exportName: "BERNER_OBERLAND_PASS_3", id: "pass_TRN_CHE_BOP3", cities: ["因特拉肯", "琉森"], category: "transport",
    groupName: "Berner Oberland Pass", passName: "3 天", summary: "伯恩高地火車、公車、湖船與 25 處以上登山鐵道連續 3 天任搭；First、Harder Kulm 半價，少女峰鐵道只有特價（沒寫折多少，不算）。",
    // 官網價格頁寫「Prices are valid until December 31, 2026」，AI 讀成效期，2027 行程 BOP 就不出現。
    // 2026-12-16 Camilla 選乙：先查官網新價。NEWS 2027 頁寫「Prices remain unchanged」，所以價格照舊、最後一天延到 2027 年底
    validityDecided: { value: { type: "consecutive_days", days: 3, lastDate: "2027-12-31" }, note: "官網價格頁只寫到 2026 年底；NEWS 2027 寫 2027 價格不變（2026-12-16 查），用到 2027-12-31（Camilla 選乙）" } },
  bop_4: { file: "berner-oberland-pass-4.ts", exportName: "BERNER_OBERLAND_PASS_4", id: "pass_TRN_CHE_BOP4", cities: ["因特拉肯", "琉森"], category: "transport",
    groupName: "Berner Oberland Pass", passName: "4 天", summary: "伯恩高地火車、公車、湖船與 25 處以上登山鐵道連續 4 天任搭；First、Harder Kulm 半價，少女峰鐵道只有特價（沒寫折多少，不算）。", variantOf: { key: "bop_3", price: 280, validity: { type: "consecutive_days", days: 4 } } },
  bop_6: { file: "berner-oberland-pass-6.ts", exportName: "BERNER_OBERLAND_PASS_6", id: "pass_TRN_CHE_BOP6", cities: ["因特拉肯", "琉森"], category: "transport",
    groupName: "Berner Oberland Pass", passName: "6 天", summary: "伯恩高地火車、公車、湖船與 25 處以上登山鐵道連續 6 天任搭；First、Harder Kulm 半價，少女峰鐵道只有特價（沒寫折多少，不算）。", variantOf: { key: "bop_3", price: 350, validity: { type: "consecutive_days", days: 6 } } },
  bop_8: { file: "berner-oberland-pass-8.ts", exportName: "BERNER_OBERLAND_PASS_8", id: "pass_TRN_CHE_BOP8", cities: ["因特拉肯", "琉森"], category: "transport",
    groupName: "Berner Oberland Pass", passName: "8 天", summary: "伯恩高地火車、公車、湖船與 25 處以上登山鐵道連續 8 天任搭；First、Harder Kulm 半價，少女峰鐵道只有特價（沒寫折多少，不算）。", variantOf: { key: "bop_3", price: 395, validity: { type: "consecutive_days", days: 8 } } },
  bop_10: { file: "berner-oberland-pass-10.ts", exportName: "BERNER_OBERLAND_PASS_10", id: "pass_TRN_CHE_BOP10", cities: ["因特拉肯", "琉森"], category: "transport",
    groupName: "Berner Oberland Pass", passName: "10 天", summary: "伯恩高地火車、公車、湖船與 25 處以上登山鐵道連續 10 天任搭；First、Harder Kulm 半價，少女峰鐵道只有特價（沒寫折多少，不算）。", variantOf: { key: "bop_3", price: 435, validity: { type: "consecutive_days", days: 10 } } },
  // 2026-12-09 Klook Pass 香港、澳門（Camilla 選乙＝全部票種一次讀）。價格用零售價不用折扣價（Camilla 選甲：折扣常變，用原價寧可低估）
  klook_hk_2: { file: "klook-pass-hk-2.ts", exportName: "KLOOK_PASS_HK_2", id: "pass_ATT_HKG_KLK2", cities: ["香港"], category: "attraction",
    groupName: "Klook Pass 香港", passName: "選 2 個", summary: "21 個一般景點任選 2 個，第一次啟用起 30 天；迪士尼、海洋公園要另外加購；不含大眾運輸。" },
  // 效期題問「第 35 天去杜莎包不包含」，Camilla 12-09 勾「不包含」＝確認 30 天效期讀對了
  klook_hk_3: { file: "klook-pass-hk-3.ts", exportName: "KLOOK_PASS_HK_3", id: "pass_ATT_HKG_KLK3", cities: ["香港"], category: "attraction", humanConfirmed: ["validity"],
    groupName: "Klook Pass 香港", passName: "選 3 個", summary: "21 個一般景點任選 3 個，第一次啟用起 30 天；迪士尼、海洋公園要另外加購；不含大眾運輸。" },
  klook_hk_4: { file: "klook-pass-hk-4.ts", exportName: "KLOOK_PASS_HK_4", id: "pass_ATT_HKG_KLK4", cities: ["香港"], category: "attraction",
    groupName: "Klook Pass 香港", passName: "選 4 個", summary: "21 個一般景點任選 4 個，第一次啟用起 30 天；迪士尼、海洋公園要另外加購；不含大眾運輸。" },
  klook_hk_5: { file: "klook-pass-hk-5.ts", exportName: "KLOOK_PASS_HK_5", id: "pass_ATT_HKG_KLK5", cities: ["香港"], category: "attraction",
    groupName: "Klook Pass 香港", passName: "選 5 個", summary: "21 個一般景點任選 5 個，第一次啟用起 30 天；迪士尼、海洋公園要另外加購；不含大眾運輸。" },
  klook_mo_2: { file: "klook-pass-macau-2.ts", exportName: "KLOOK_PASS_MO_2", id: "pass_ATT_MFM_KLK2", cities: ["澳門"], category: "attraction", currency: "HKD",
    groupName: "Klook Pass 澳門", passName: "選 2 個", summary: "14 個景點任選 2 個，第一次啟用起 30 天；新濠影匯水上樂園要另外加購；不含大眾運輸。" },
  klook_mo_3: { file: "klook-pass-macau-3.ts", exportName: "KLOOK_PASS_MO_3", id: "pass_ATT_MFM_KLK3", cities: ["澳門"], category: "attraction", currency: "HKD",
    groupName: "Klook Pass 澳門", passName: "選 3 個", summary: "14 個景點任選 3 個，第一次啟用起 30 天；新濠影匯水上樂園要另外加購；不含大眾運輸。" },
  klook_mo_4: { file: "klook-pass-macau-4.ts", exportName: "KLOOK_PASS_MO_4", id: "pass_ATT_MFM_KLK4", cities: ["澳門"], category: "attraction", currency: "HKD",
    groupName: "Klook Pass 澳門", passName: "選 4 個", summary: "14 個景點任選 4 個，第一次啟用起 30 天；新濠影匯水上樂園要另外加購；不含大眾運輸。" },
  // 2026-12-09：大範圍通票清單補的 5 張（Camilla 選乙＝現在就讀成合約）。
  // 為什麼先讀：清單已經查好官網，趁條款還新先讀；但大阪、名古屋、京都還是示範資料，所以讀完只存成檔案，
  // 等那些地區換真資料（NAVITIME 1 月恢復）再掛進地區資料，不會現在就出現在畫面上
  takayama_hokuriku: { file: "takayama-hokuriku.ts", exportName: "TAKAYAMA_HOKURIKU", id: "pass_RAIL_TAKAYAMA_HOKURIKU", cities: ["大阪", "京都", "名古屋", "高山", "金澤", "富山"], region: "中部＋北陸＋關西",
    groupName: "Takayama-Hokuriku Area Tourist Pass", passName: "5日", summary: "名古屋－高山－富山、敦賀－京都－大阪的 JR，北陸新幹線富山－敦賀自由席，白川鄉一帶巴士，連續 5 天。" },
  ise_kumano: { file: "ise-kumano.ts", exportName: "ISE_KUMANO", id: "pass_RAIL_ISE_KUMANO", cities: ["大阪", "名古屋", "伊勢", "和歌山"], region: "關西＋三重＋和歌山",
    groupName: "Ise-Kumano-Wakayama Area Tourist Pass", passName: "5日", summary: "名古屋、大阪到伊勢、熊野、和歌山的 JR 與伊勢鐵道，加上指定巴士，連續 5 天。" },
  // 只有春到秋能用（2026 年 4/15～11/10）：可用期間要讀進合約，不然冬天的行程會被誤推薦
  alpine_takayama: { file: "alpine-takayama.ts", exportName: "ALPINE_TAKAYAMA", id: "pass_RAIL_ALPINE_TAKAYAMA", cities: ["名古屋", "高山", "富山", "松本"], region: "中部＋立山黑部",
    groupName: "Alpine-Takayama-Matsumoto Area Tourist Pass", passName: "5日", summary: "名古屋、富山、信濃大町之間的 JR，加上立山黑部阿爾卑斯路線，連續 5 天（只在春到秋能用）。" },
  fuji_shizuoka_mini: { file: "fuji-shizuoka-mini.ts", exportName: "FUJI_SHIZUOKA_MINI", id: "pass_RAIL_FUJI_SHIZUOKA", cities: ["靜岡", "濱松"], region: "靜岡",
    groupName: "Mt. Fuji-Shizuoka Area Tourist Pass Mini", passName: "3日", summary: "東海道本線熱海－豐橋等 JR 自由席、伊豆箱根鐵道、指定巴士與渡輪，連續 3 天（不含東海道新幹線）。" },
  // 2026-12-10 關西（大阪、京都、奈良、神戶，Camilla 選乙）：19 張由對話中的 Claude 讀（決定 66），12-11 接進 lib/mock/kansai.ts。
  // 京阪、近鐵、JR、SURUTTO 的範圍官網只有地圖，讀成「依路線圖」＝當沒涵蓋並標示（決定 20），記錄但不算
  osk_amazing_1: { file: "osaka-amazing-1.ts", exportName: "OSAKA_AMAZING_1", id: "pass_ATT_OSA_AMAZING1", cities: ["大阪"], category: "attraction",
    groupName: "OSAKA AMAZING PASS", passName: "1day", summary: "大阪市內約 40 處景點各免費一次，加當天大阪地鐵、市營巴士無限搭；早上 3 點換日。" },
  osk_amazing_2: { file: "osaka-amazing-2.ts", exportName: "OSAKA_AMAZING_2", id: "pass_ATT_OSA_AMAZING2", cities: ["大阪"], category: "attraction",
    groupName: "OSAKA AMAZING PASS", passName: "2day", summary: "大阪市內約 40 處景點兩天內各免費一次，加連續兩天大阪地鐵、市營巴士無限搭。" },
  osk_amazing_kix28: { file: "osaka-amazing-kix28.ts", exportName: "OSAKA_AMAZING_KIX28", id: "pass_ATT_OSA_AMAZINGKIX", cities: ["大阪"], category: "attraction",
    groupName: "OSAKA AMAZING PASS", passName: "關西機場版 28 小時", summary: "南海關西機場到難波單程一次，加 28 小時大阪市內交通與約 40 處景點各一次；不能從市區回機場。" },
  jr_kansai_mini: { file: "jr-kansai-mini.ts", exportName: "JR_KANSAI_MINI", id: "pass_RAIL_KSI_JRMINI", cities: ["大阪", "京都", "奈良", "神戶"], region: "關西",
    groupName: "JR 西日本 Kansai Mini Pass", passName: "3 日", summary: "京都、大阪、神戶、奈良一帶 JR 普通、快速連續 3 天（範圍依地圖）；要護照、短期滯在、海外旅行社買兌換券。" },
  jr_kansai_wide: { file: "jr-kansai-wide.ts", exportName: "JR_KANSAI_WIDE", id: "pass_RAIL_KSI_JRWIDE", cities: ["大阪", "京都", "奈良", "神戶"], region: "關西＋岡山＋高松",
    groupName: "JR 西日本 Kansai WIDE Area Pass", passName: "5 日", summary: "關西到岡山、高松、城崎、天橋立、白濱的 JR（含新大阪－岡山新幹線、HARUKA 指定席）連續 5 天；要護照、短期滯在。" },
  kansai_lite_2: { file: "kansai-lite-2.ts", exportName: "KANSAI_LITE_2", id: "pass_TRN_KSI_LITE2", cities: ["大阪", "京都", "奈良", "神戶"], region: "關西",
    groupName: "KANSAI RAILWAY PASS LITE", passName: "2 日", summary: "關西地鐵與私鐵連續 2 天（不含 JR、京都市營地鐵、嵐電、巴士）；早上 3 點換日。" },
  kansai_lite_3: { file: "kansai-lite-3.ts", exportName: "KANSAI_LITE_3", id: "pass_TRN_KSI_LITE3", cities: ["大阪", "京都", "奈良", "神戶"], region: "關西",
    groupName: "KANSAI RAILWAY PASS LITE", passName: "3 日", summary: "關西地鐵與私鐵連續 3 天（不含 JR、京都市營地鐵、嵐電、巴士）；早上 3 點換日。" },
  one_kansai_kyoto: { file: "one-kansai-kyoto.ts", exportName: "ONE_KANSAI_KYOTO", id: "pass_TRN_KSI_ONEKYOTO", cities: ["大阪", "京都"],
    groupName: "ONE KANSAI 京都満喫3wayパス", passName: "1 日", summary: "阪急京都線、京阪、JR 的大阪－京都、宇治、嵐山指定區間一天無限搭；KANSAI MaaS 數位票。" },
  kh_ko_1day: { file: "keihan-kyoto-osaka-1day.ts", exportName: "KEIHAN_KYOTO_OSAKA_1DAY", id: "pass_TRN_KSI_KHKO1", cities: ["大阪", "京都"],
    groupName: "京阪 KYOTO-OSAKA SIGHTSEEING PASS", passName: "1day", summary: "京阪電車大阪－京都範圍一天無限搭（範圍依地圖）；早上 3 點後開始用。" },
  kh_ko_24h: { file: "keihan-kyoto-osaka-24h.ts", exportName: "KEIHAN_KYOTO_OSAKA_24H", id: "pass_TRN_KSI_KHKO24", cities: ["大阪", "京都"],
    groupName: "京阪 KYOTO-OSAKA SIGHTSEEING PASS", passName: "24hours", summary: "京阪電車大阪－京都範圍第一次使用起 24 小時無限搭（範圍依地圖）。" },
  kh_k_1day: { file: "keihan-kyoto-1day.ts", exportName: "KEIHAN_KYOTO_1DAY", id: "pass_TRN_KYO_KHK1", cities: ["京都"],
    groupName: "京阪 KYOTO SIGHTSEEING PASS", passName: "1day", summary: "京阪電車京都範圍一天無限搭（範圍依地圖）。" },
  kh_k_24h: { file: "keihan-kyoto-24h.ts", exportName: "KEIHAN_KYOTO_24H", id: "pass_TRN_KYO_KHK24", cities: ["京都"],
    groupName: "京阪 KYOTO SIGHTSEEING PASS", passName: "24hours", summary: "京阪電車京都範圍第一次使用起 24 小時無限搭（範圍依地圖）。" },
  kh_osaka_metro: { file: "keihan-osaka-metro-1day.ts", exportName: "KEIHAN_OSAKA_METRO_1DAY", id: "pass_TRN_KSI_KHOM1", cities: ["大阪", "京都"],
    groupName: "京阪 KYOTO-OSAKA SIGHTSEEING PASS", passName: "1day（Osaka Metro 版）", summary: "京阪本線、宇治線、交野線加大阪地鐵、市營巴士一天無限搭。" },
  kintetsu_1day: { file: "kintetsu-rail-pass-1day.ts", exportName: "KINTETSU_RAIL_PASS_1DAY", id: "pass_TRN_KSI_KRP1", cities: ["大阪", "京都", "奈良"],
    groupName: "KINTETSU RAIL PASS", passName: "1day", summary: "近鐵大阪難波－奈良、京都－筒井等指定區間加奈良公園一帶奈良交通巴士一天；特急要另買特急券。" },
  kintetsu_2day: { file: "kintetsu-rail-pass-2day.ts", exportName: "KINTETSU_RAIL_PASS_2DAY", id: "pass_TRN_KSI_KRP2", cities: ["大阪", "京都", "奈良"],
    groupName: "KINTETSU RAIL PASS", passName: "2day", summary: "大阪、奈良、京都府內近鐵全線加奈良交通指定區域巴士連續 2 天；特急要另買特急券。" },
  kintetsu_5day: { file: "kintetsu-rail-pass-5day.ts", exportName: "KINTETSU_RAIL_PASS_5DAY", id: "pass_TRN_KSI_KRP5", cities: ["大阪", "京都", "奈良"], region: "關西＋三重＋名古屋",
    groupName: "KINTETSU RAIL PASS", passName: "5day", summary: "近鐵全線（到伊勢、名古屋）連續 5 天；特急要另買特急券。" },
  kintetsu_5dayplus: { file: "kintetsu-rail-pass-5dayplus.ts", exportName: "KINTETSU_RAIL_PASS_5DAYPLUS", id: "pass_TRN_KSI_KRP5P", cities: ["大阪", "京都", "奈良"], region: "關西＋三重＋名古屋",
    groupName: "KINTETSU RAIL PASS", passName: "5day plus", summary: "近鐵全線連續 5 天，加奈良交通、三重交通指定巴士；特急要另買特急券。" },
  kobe_machimeguri_area: { file: "kobe-machimeguri-area.ts", exportName: "KOBE_MACHIMEGURI_AREA", id: "pass_TRN_KOB_MACHI", cities: ["神戶"],
    groupName: "神戸街めぐり1dayクーポン", passName: "神戸エリア版", summary: "神戶地鐵新神戶－新長田與海岸線、神戶高速線、港灣人工島線一天，附一張 ¥800 設施券（不算錢）。" },
  kobe_machimeguri_hankyu: { file: "kobe-machimeguri-hankyu.ts", exportName: "KOBE_MACHIMEGURI_HANKYU", id: "pass_TRN_KOB_MACHIHK", cities: ["神戶", "大阪", "京都"],
    groupName: "神戸街めぐり1dayクーポン", passName: "阪急拡大版", summary: "神戶エリア版範圍再加阪急全線一天，附一張 ¥800 設施券（不算錢）。" },
  ssnk: { file: "ssnk.ts", exportName: "SSNK", id: "pass_RAIL_SSNK", cities: ["大阪", "廣島", "福岡"], region: "關西＋山陽山陰＋北九州",
    groupName: "Sanyo-San'in Northern Kyushu Pass", passName: "7日", summary: "關西到北九州的 JR 西日本、JR 九州，山陽新幹線新大阪－博多、九州新幹線博多－熊本，連續 7 天。" },
  // 2026-12-10 福岡通票 7 張（8 種）：付費凍結期間由對話中的 Claude（Sonnet 5.5）讀原文與核對（verify 也是對話做的，不是獨立 AI），
  // 所以畫面的 rawTerms 會寫 claude-session/sonnet-5.5；City Pass、SUNQ、JR 的涵蓋範圍原文沒列，規則標「沒寫清楚」。額度入帳後建議用 API 獨立重讀
  fk_citypass_city: { file: "fukuoka-citypass-city.ts", exportName: "FUKUOKA_CITYPASS_CITY", id: "pass_TRN_FUK_CITYPASS", cities: ["福岡"], category: "transport",
    groupName: "FUKUOKA TOURIST CITY PASS", passName: "福岡市 1日", summary: "福岡市內巴士、電車、地鐵、渡輪一日無限搭（頁面沒列業者與路線）；只賣給短期簽證的海外旅客；景點折扣只記錄。" },
  fk_citypass_dazaifu: { file: "fukuoka-citypass-dazaifu.ts", exportName: "FUKUOKA_CITYPASS_DAZAIFU", id: "pass_TRN_FUK_CITYPASS_DZF", cities: ["福岡", "太宰府"], category: "transport",
    groupName: "FUKUOKA TOURIST CITY PASS", passName: "福岡市＋太宰府 1日", summary: "福岡市與太宰府的巴士、電車、地鐵、渡輪一日無限搭（頁面沒列業者與路線），不含太宰府旅人巴士；只賣給短期簽證的海外旅客。" },
  fk_subway_1day: { file: "fukuoka-subway-1day.ts", exportName: "FUKUOKA_SUBWAY_1DAY", id: "pass_TRN_FUK_SUBWAY1D", cities: ["福岡"], category: "transport",
    groupName: "福岡市地下鐵", passName: "1 DAY PASS", summary: "福岡市地下鐵全線（空港線、箱崎線、七隈線）一日無限搭；售票機買的只能當天用。" },
  fk_nishitetsu_dazaifu_yanagawa: { file: "fukuoka-nishitetsu-dazaifu-yanagawa.ts", exportName: "FUKUOKA_NISHITETSU_DAZAIFU_YANAGAWA", id: "pass_TRN_FUK_NT_DZY", cities: ["福岡", "太宰府", "柳川"], category: "transport",
    groupName: "西鐵 太宰府・柳川観光きっぷ", passName: "數位券", summary: "天神（或薬院）⇔太宰府⇔柳川的西鐵電車來回，加柳川遊船（只限松月乗船場、15:00 前受理），使用開始日起 2 日內；數位券。" },
  fk_jr_kyushu_north_3: { file: "fukuoka-jr-kyushu-north-3.ts", exportName: "FUKUOKA_JR_KYUSHU_NORTH_3", id: "pass_RAIL_JRKYUSHU_NORTH3", cities: ["福岡", "北九州", "由布院", "別府"], region: "北部九州", category: "transport",
    groupName: "JR KYUSHU RAIL PASS 北九州", passName: "3日", summary: "熊本・三角以北、大分以北的 JR 九州普通列車與特急、九州新幹線博多－熊本，連續 3 天；不含博多－小倉的山陽新幹線。限外國短期旅客。" },
  fk_jr_kyushu_north_5: { file: "fukuoka-jr-kyushu-north-5.ts", exportName: "FUKUOKA_JR_KYUSHU_NORTH_5", id: "pass_RAIL_JRKYUSHU_NORTH5", cities: ["福岡", "北九州", "由布院", "別府"], region: "北部九州", category: "transport",
    groupName: "JR KYUSHU RAIL PASS 北九州", passName: "5日", summary: "熊本・三角以北、大分以北的 JR 九州普通列車與特急、九州新幹線博多－熊本，連續 5 天；不含博多－小倉的山陽新幹線。限外國短期旅客。" },
  fk_sunq_north_3: { file: "fukuoka-sunq-north-3.ts", exportName: "FUKUOKA_SUNQ_NORTH_3", id: "pass_TRN_FUK_SUNQN3", cities: ["福岡", "太宰府", "柳川", "北九州", "由布院", "別府"], region: "北部九州", category: "transport",
    groupName: "SUNQ PASS 北部九州", passName: "3日（數位）", summary: "北部九州（下關、福岡、佐賀、長崎、大分、熊本）的高速巴士、市區巴士與部分渡輪，第一次使用起 5 天內任選 3 天；數位券。不含夜行巴士。" },
  fk_sunq_north_2: { file: "fukuoka-sunq-north-2.ts", exportName: "FUKUOKA_SUNQ_NORTH_2", id: "pass_TRN_FUK_SUNQN2", cities: ["福岡", "太宰府", "柳川", "北九州", "由布院", "別府"], region: "北部九州", category: "transport",
    groupName: "SUNQ PASS 北部九州", passName: "2日（電子票）", summary: "北部九州（福岡、佐賀、長崎、大分、熊本＋下關、長門）的高速巴士、市內路線巴士與部分輪船，連續 3 日內任選 2 日；電子票，成人兒童同價。不含福岡～長門湯本溫泉、福岡～鹿兒島夜行巴士。" },
  fk_jr_mobile_wide: { file: "fukuoka-jr-mobile-wide.ts", exportName: "FUKUOKA_JR_MOBILE_WIDE", id: "pass_RAIL_JRKYUSHU_MOBILE_FUKUOKA2", cities: ["福岡", "太宰府", "北九州"], region: "北部九州", category: "transport",
    groupName: "JR 九州 Mobile Pass FUKUOKA WIDE", passName: "2日", summary: "福岡近郊（含門司港）的 JR 九州普通、快速列車與特急自由席，連續 2 天；手機電子票，限外國短期旅客。不含九州新幹線博多～久留米、山陽新幹線、綠色車廂、地下鐵與巴士。" },
  fk_nishitetsu_bus_city: { file: "fukuoka-nishitetsu-bus-city.ts", exportName: "FUKUOKA_NISHITETSU_BUS_CITY", id: "pass_TRN_FUK_NTBUSCITY", cities: ["福岡"], category: "transport",
    groupName: "西鐵巴士 福岡市內 1 日自由乘車券", passName: "1日（紙券）", summary: "福岡市內的西鐵路線巴士一日無限搭；刮刮卡式紙券，窗口購買。數位 6／24 小時券是另一種票，這裡沒讀。" },
  fk_nishitetsu_1day: { file: "fukuoka-nishitetsu-1day.ts", exportName: "FUKUOKA_NISHITETSU_1DAY", id: "pass_TRN_FUK_NT1DAY", cities: ["福岡", "太宰府", "柳川"], category: "transport",
    groupName: "西鐵 FUKUOKA 1DAY PASS", passName: "1日", summary: "西鐵天神大牟田線福岡（天神）～柳川、太宰府線、甘木線，加福岡、久留米、佐賀、筑豐的西鐵路線巴士一日無限搭；不含柳川遊船。" },
  // 2026-12-11 德國：慕尼黑＋新天鵝堡、柏林（對話中的 Sonnet 5.5 讀，程式檢查通過，契約 v3.30 決定 66）。
  // Munich City Pass、Munich Card 多日版：效期「所選第一天到最後一天的隔天 6:00」，照契約 v3.31 第三十二節寫 dayBoundary 06:00
  //（Munich Card 原文跟 City Pass 同一句，一起填；24 小時版照開卡時刻算，不填）
  muc_citypass_1: { file: "munich-city-pass-1.ts", exportName: "MUNICH_CITY_PASS_1", id: "pass_ATT_MUC_CP1", cities: ["慕尼黑"], category: "attraction", dayBoundary: "06:00",
    groupName: "Munich City Pass", passName: "1 日（Zone M）", summary: "慕尼黑 44 個景點免費（王宮、寧芬堡、德意志博物館等），加 Zone M 市區交通，所選日起 1 天、到期隔天 6:00。" },
  muc_card_1: { file: "munich-card-1.ts", exportName: "MUNICH_CARD_1", id: "pass_TRN_MUC_MC1", cities: ["慕尼黑"],
    groupName: "Munich Card", passName: "1 日（Zone M）", summary: "慕尼黑 Zone M 市區交通無限搭，開卡起 24 小時；景點只有折扣（不含門票）。" },
  muc_citypass_2: { file: "munich-city-pass-2.ts", exportName: "MUNICH_CITY_PASS_2", id: "pass_ATT_MUC_CP2", cities: ["慕尼黑"], category: "attraction", dayBoundary: "06:00",
    groupName: "Munich City Pass", passName: "2 日（Zone M）", summary: "慕尼黑 44 個景點免費（王宮、寧芬堡、德意志博物館等），加 Zone M 市區交通，所選日起 2 天、到期隔天 6:00。" },
  muc_card_2: { file: "munich-card-2.ts", exportName: "MUNICH_CARD_2", id: "pass_TRN_MUC_MC2", cities: ["慕尼黑"], dayBoundary: "06:00",
    groupName: "Munich Card", passName: "2 日（Zone M）", summary: "慕尼黑 Zone M 市區交通無限搭，所選日起 2 天、到期隔天 6:00；景點只有折扣（不含門票）。" },
  muc_citypass_3: { file: "munich-city-pass-3.ts", exportName: "MUNICH_CITY_PASS_3", id: "pass_ATT_MUC_CP3", cities: ["慕尼黑"], category: "attraction", dayBoundary: "06:00",
    groupName: "Munich City Pass", passName: "3 日（Zone M）", summary: "慕尼黑 44 個景點免費（王宮、寧芬堡、德意志博物館等），加 Zone M 市區交通，所選日起 3 天、到期隔天 6:00。" },
  muc_card_3: { file: "munich-card-3.ts", exportName: "MUNICH_CARD_3", id: "pass_TRN_MUC_MC3", cities: ["慕尼黑"], dayBoundary: "06:00",
    groupName: "Munich Card", passName: "3 日（Zone M）", summary: "慕尼黑 Zone M 市區交通無限搭，所選日起 3 天、到期隔天 6:00；景點只有折扣（不含門票）。" },
  muc_citypass_4: { file: "munich-city-pass-4.ts", exportName: "MUNICH_CITY_PASS_4", id: "pass_ATT_MUC_CP4", cities: ["慕尼黑"], category: "attraction", dayBoundary: "06:00",
    groupName: "Munich City Pass", passName: "4 日（Zone M）", summary: "慕尼黑 44 個景點免費（王宮、寧芬堡、德意志博物館等），加 Zone M 市區交通，所選日起 4 天、到期隔天 6:00。" },
  muc_card_4: { file: "munich-card-4.ts", exportName: "MUNICH_CARD_4", id: "pass_TRN_MUC_MC4", cities: ["慕尼黑"], dayBoundary: "06:00",
    groupName: "Munich Card", passName: "4 日（Zone M）", summary: "慕尼黑 Zone M 市區交通無限搭，所選日起 4 天、到期隔天 6:00；景點只有折扣（不含門票）。" },
  muc_citypass_5: { file: "munich-city-pass-5.ts", exportName: "MUNICH_CITY_PASS_5", id: "pass_ATT_MUC_CP5", cities: ["慕尼黑"], category: "attraction", dayBoundary: "06:00",
    groupName: "Munich City Pass", passName: "5 日（Zone M）", summary: "慕尼黑 44 個景點免費（王宮、寧芬堡、德意志博物館等），加 Zone M 市區交通，所選日起 5 天、到期隔天 6:00。" },
  muc_card_5: { file: "munich-card-5.ts", exportName: "MUNICH_CARD_5", id: "pass_TRN_MUC_MC5", cities: ["慕尼黑"], dayBoundary: "06:00",
    groupName: "Munich Card", passName: "5 日（Zone M）", summary: "慕尼黑 Zone M 市區交通無限搭，所選日起 5 天、到期隔天 6:00；景點只有折扣（不含門票）。" },
  muc_schloss_14d: { file: "bavarian-palaces-14d.ts", exportName: "BAVARIAN_PALACES_14D", id: "pass_ATT_BAV_SB14", cities: ["慕尼黑", "福森"], region: "巴伐利亞", category: "attraction",
    groupName: "巴伐利亞城堡管理局", passName: "14 日票", summary: "新天鵝堡、林德霍夫、慕尼黑王宮、寧芬堡等 40 多處城堡各一次，第一次參觀起 14 天；不含高天鵝堡，新天鵝堡網購場次另付預約費。" },
  // Bayern-Ticket：平日 9:00 起、週末假日 0:00 起，都到隔天 3:00（契約 v3.31 第三十二節：12/24、12/31 照平日算，保守）
  muc_bayern_ticket: { file: "bayern-ticket.ts", exportName: "BAYERN_TICKET", id: "pass_RAIL_BAV_BYT", cities: ["慕尼黑", "福森"], region: "巴伐利亞",
    priceUpdate: { price: 35, checkedAt: "2027-01-01T10:30:00Z", source: { id: "bahnland_bayern", name: "巴伐利亞鐵路公司（邦政府）：Bayern-Ticket 價格", url: "https://bahnland-bayern.de/de/tickets/freizeit-und-tourismus/ticket/bayern-ticket" }, note: "巴伐利亞邦鐵路公司寫 1 人 35 歐、每多 1 人 12 歐（舊價 34、10；BRB、VGN 官網一樣）。DB 官網擋機器人，改看這一頁" },
    groupName: "Bayern-Ticket", passName: "1 人（二等）", summary: "巴伐利亞全州區域火車、市區交通一天無限搭（可到薩爾斯堡車站），平日 9:00 起、到隔天 3:00；不含 ICE、IC。",
    dayBoundary: "03:00",
    hoursOfUse: [
      { from: "09:00", weekdays: [1, 2, 3, 4, 5], evidence: [{ sourceId: "by", quote: "An einem Tag Ihrer Wahl von 9 Uhr bis 3 Uhr des nächsten Tages." }] },
      { evidence: [{ sourceId: "by", quote: "An Wochenenden, Feiertagen (inklusive Mariä Himmelfahrt) sowie am 24. und 31. Dezember von 0 bis 3 Uhr des nächsten Tages." }] },
    ] },
  ber_wc_ab_2d: { file: "berlin-welcomecard-ab-2d.ts", exportName: "BERLIN_WELCOMECARD_AB_2D", id: "pass_TRN_BER_WCAB2", cities: ["柏林"],
    priceUpdate: { price: 29.6, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 28.5），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Berlin WelcomeCard", passName: "48 小時（AB 區）", summary: "柏林 AB 區交通無限搭 48 小時；景點只有折扣（不含門票）。" },
  ber_wc_ai_2d: { file: "berlin-welcomecard-all-inclusive-2d.ts", exportName: "BERLIN_WELCOMECARD_AI_2D", id: "pass_ATT_BER_WCAI2", cities: ["柏林"], category: "attraction",
    groupName: "Berlin WelcomeCard all inclusive", passName: "48 小時", summary: "柏林 26 個景點免費（電視塔、DDR 博物館、新博物館等），加 ABC 區交通（含 BER 機場、波茨坦）48 小時。" },
  ber_wc_ab_3d: { file: "berlin-welcomecard-ab-3d.ts", exportName: "BERLIN_WELCOMECARD_AB_3D", id: "pass_TRN_BER_WCAB3", cities: ["柏林"],
    priceUpdate: { price: 42, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 39.5），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Berlin WelcomeCard", passName: "72 小時（AB 區）", summary: "柏林 AB 區交通無限搭 72 小時；景點只有折扣（不含門票）。" },
  ber_wc_ai_3d: { file: "berlin-welcomecard-all-inclusive-3d.ts", exportName: "BERLIN_WELCOMECARD_AI_3D", id: "pass_ATT_BER_WCAI3", cities: ["柏林"], category: "attraction",
    groupName: "Berlin WelcomeCard all inclusive", passName: "72 小時", summary: "柏林 26 個景點免費（電視塔、DDR 博物館、新博物館等），加 ABC 區交通（含 BER 機場、波茨坦）72 小時。" },
  ber_wc_ab_4d: { file: "berlin-welcomecard-ab-4d.ts", exportName: "BERLIN_WELCOMECARD_AB_4D", id: "pass_TRN_BER_WCAB4", cities: ["柏林"],
    priceUpdate: { price: 52, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 49.5），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Berlin WelcomeCard", passName: "4 天（AB 區）", summary: "柏林 AB 區交通無限搭 4 天；景點只有折扣（不含門票）。" },
  ber_wc_ai_4d: { file: "berlin-welcomecard-all-inclusive-4d.ts", exportName: "BERLIN_WELCOMECARD_AI_4D", id: "pass_ATT_BER_WCAI4", cities: ["柏林"], category: "attraction",
    groupName: "Berlin WelcomeCard all inclusive", passName: "4 天", summary: "柏林 26 個景點免費（電視塔、DDR 博物館、新博物館等），加 ABC 區交通（含 BER 機場、波茨坦）4 天。" },
  ber_wc_ab_5d: { file: "berlin-welcomecard-ab-5d.ts", exportName: "BERLIN_WELCOMECARD_AB_5D", id: "pass_TRN_BER_WCAB5", cities: ["柏林"],
    priceUpdate: { price: 61.5, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 53.5），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Berlin WelcomeCard", passName: "5 天（AB 區）", summary: "柏林 AB 區交通無限搭 5 天；景點只有折扣（不含門票）。" },
  ber_wc_ai_5d: { file: "berlin-welcomecard-all-inclusive-5d.ts", exportName: "BERLIN_WELCOMECARD_AI_5D", id: "pass_ATT_BER_WCAI5", cities: ["柏林"], category: "attraction",
    groupName: "Berlin WelcomeCard all inclusive", passName: "5 天", summary: "柏林 26 個景點免費（電視塔、DDR 博物館、新博物館等），加 ABC 區交通（含 BER 機場、波茨坦）5 天。" },
  ber_wc_ab_6d: { file: "berlin-welcomecard-ab-6d.ts", exportName: "BERLIN_WELCOMECARD_AB_6D", id: "pass_TRN_BER_WCAB6", cities: ["柏林"],
    priceUpdate: { price: 69.9, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 58.5），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Berlin WelcomeCard", passName: "6 天（AB 區）", summary: "柏林 AB 區交通無限搭 6 天；景點只有折扣（不含門票）。" },
  ber_wc_ai_6d: { file: "berlin-welcomecard-all-inclusive-6d.ts", exportName: "BERLIN_WELCOMECARD_AI_6D", id: "pass_ATT_BER_WCAI6", cities: ["柏林"], category: "attraction",
    groupName: "Berlin WelcomeCard all inclusive", passName: "6 天", summary: "柏林 26 個景點免費（電視塔、DDR 博物館、新博物館等），加 ABC 區交通（含 BER 機場、波茨坦）6 天。" },
  ber_wc_museum_island_72h: { file: "berlin-welcomecard-museum-island.ts", exportName: "BERLIN_WELCOMECARD_MUSEUM_ISLAND", id: "pass_ATT_BER_WCMI", cities: ["柏林"], category: "attraction",
    priceUpdate: { price: 67.6, checkedAt: "2027-01-01T09:00:00Z", note: "官網 2027-01-01 的原價（舊價 62），其他條款跟 2026-12-09 存的原文一樣" },
    groupName: "Berlin WelcomeCard", passName: "博物館島 72 小時（AB 區）", summary: "博物館島 6 館免費，加柏林 AB 區交通 72 小時。" },
  ber_museum_pass: { file: "museum-pass-berlin.ts", exportName: "MUSEUM_PASS_BERLIN", id: "pass_ATT_BER_MP3", cities: ["柏林"], category: "attraction",
    groupName: "Museum Pass Berlin", passName: "3 天", summary: "柏林 30 多個博物館（博物館島、文化廣場等）連續 3 天免費；不含交通，部分館要先訂時段。" },
  // 2026-12-11 東京＋箱根、鎌倉、河口湖 27 張（2026-12-10 對話中的 Claude 讀，程式檢查；Camilla 選乙＝範圍含河口湖）。
  // 原文只寫「指定區域」的巴士、JR 23 區標「沒寫清楚」，引擎顯示「可能再省」、不算免費
  tk_subway_24h: { file: "tokyo-subway-24h.ts", exportName: "TOKYO_SUBWAY_24H", id: "pass_TRN_TYO_SUB24", cities: ["東京"], category: "transport",
    groupName: "Tokyo Subway Ticket", passName: "24 小時", summary: "東京 Metro 與都營地下鐵全線，第一次使用起 24 小時無限搭；限訪日旅客等指定對象購買。" },
  tk_subway_48h: { file: "tokyo-subway-48h.ts", exportName: "TOKYO_SUBWAY_48H", id: "pass_TRN_TYO_SUB48", cities: ["東京"], category: "transport",
    groupName: "Tokyo Subway Ticket", passName: "48 小時", summary: "東京 Metro 與都營地下鐵全線，第一次使用起 48 小時無限搭；限訪日旅客等指定對象購買。" },
  tk_subway_72h: { file: "tokyo-subway-72h.ts", exportName: "TOKYO_SUBWAY_72H", id: "pass_TRN_TYO_SUB72", cities: ["東京"], category: "transport",
    groupName: "Tokyo Subway Ticket", passName: "72 小時", summary: "東京 Metro 與都營地下鐵全線，第一次使用起 72 小時無限搭；限訪日旅客等指定對象購買。" },
  tk_metro_24h: { file: "tokyo-metro-24h.ts", exportName: "TOKYO_METRO_24H", id: "pass_TRN_TYO_METRO24", cities: ["東京"], category: "transport",
    groupName: "東京 Metro 24 小時券", passName: "24 小時", summary: "只含東京 Metro 9 條線（不含都營），第一次過閘門起 24 小時無限搭。" },
  tk_metro_toei_1day: { file: "tokyo-metro-toei-1day.ts", exportName: "TOKYO_METRO_TOEI_1DAY", id: "pass_TRN_TYO_COMMON1D", cities: ["東京"], category: "transport",
    groupName: "東京 Metro・都營地下鐵共通一日券", passName: "1 日", summary: "東京 Metro 與都營地下鐵全線，使用當天到末班車無限搭。" },
  tk_toei_1day: { file: "tokyo-toei-1day.ts", exportName: "TOKYO_TOEI_1DAY", id: "pass_TRN_TYO_TOEI1D", cities: ["東京"], category: "transport",
    groupName: "都營一日券（Toei 1Day Pass）", passName: "1 日", summary: "都營地下鐵、都營巴士、都電荒川線、日暮里舍人線，使用當天無限搭；不含東京 Metro。" },
  tk_jr_tokyo_free: { file: "tokyo-jr-tokyo-free.ts", exportName: "TOKYO_JR_TOKYO_FREE", id: "pass_TRN_TYO_TOKYOFREE", cities: ["東京"], category: "transport",
    groupName: "東京一日券（東京フリーきっぷ）", passName: "1 日", summary: "東京 23 區內 JR 普通快速自由席、東京 Metro、都營地下鐵、都營巴士、都電、日暮里舍人線，當天無限搭；JR 範圍原文沒列站。" },
  tk_jr_tokunai: { file: "tokyo-jr-tokunai.ts", exportName: "TOKYO_JR_TOKUNAI", id: "pass_RAIL_TYO_TOKUNAI", cities: ["東京"], category: "transport",
    groupName: "JR 都區內 Pass", passName: "1 日", summary: "東京 23 區內 JR 東日本普通、快速列車自由席，當天無限搭；原文沒列站。" },
  tk_grutto: { file: "tokyo-grutto.ts", exportName: "TOKYO_GRUTTO", id: "pass_ATT_TYO_GRUTTO", cities: ["東京"], category: "attraction",
    groupName: "Tokyo Museum Grutto Pass 2026", passName: "2 個月", summary: "東京都內外 94 處博物館、美術館、動物園、庭園各免費一次，另 14 處打折；第一次使用起 2 個月，最晚 2027-03-31。" },
  tk_city_pass: { file: "tokyo-city-pass.ts", exportName: "TOKYO_CITY_PASS", id: "pass_TRN_TYO_CITYPASS1D", cities: ["東京"], category: "transport",
    groupName: "Tokyo City Pass", passName: "1 日基本版", summary: "東京 Metro 與都營地下鐵 24 小時，加 6 項體驗（淺草寺、築地玉子燒等，多為體驗不是入場）；比價用平常價 ¥2,400，官網常有限時價。" },
  tk_greater_tokyo: { file: "tokyo-greater-tokyo.ts", exportName: "TOKYO_GREATER_TOKYO", id: "pass_TRN_TYO_GREATER5D", cities: ["東京", "鎌倉"], region: "東京近郊", category: "transport",
    groupName: "Greater Tokyo Pass", passName: "5 日", summary: "東京近郊 13 家私鐵、地鐵與都營巴士連續 5 天無限搭（不含 JR、箱根）；限訪日旅客。各家可搭範圍只在地圖，標不確定。" },
  hk_freepass_shinjuku_2d: { file: "hakone-freepass-shinjuku-2d.ts", exportName: "HAKONE_FREEPASS_SHINJUKU_2D", id: "pass_TRN_HKN_FREE_SJK2", cities: ["東京", "箱根"], region: "東京＋箱根", category: "transport",
    groupName: "Hakone Freepass", passName: "新宿出發 2 日", summary: "新宿⇔小田原來回小田急，加箱根登山電車、纜車、空中纜車、海賊船，連續 2 天；浪漫特快要另買特急券；箱根巴士只寫指定區域。" },
  hk_freepass_shinjuku_3d: { file: "hakone-freepass-shinjuku-3d.ts", exportName: "HAKONE_FREEPASS_SHINJUKU_3D", id: "pass_TRN_HKN_FREE_SJK3", cities: ["東京", "箱根"], region: "東京＋箱根", category: "transport",
    groupName: "Hakone Freepass", passName: "新宿出發 3 日", summary: "新宿⇔小田原來回小田急，加箱根登山電車、纜車、空中纜車、海賊船，連續 3 天；浪漫特快要另買特急券；箱根巴士只寫指定區域。" },
  hk_freepass_odawara_2d: { file: "hakone-freepass-odawara-2d.ts", exportName: "HAKONE_FREEPASS_ODAWARA_2D", id: "pass_TRN_HKN_FREE_ODW2", cities: ["箱根"], category: "transport",
    groupName: "Hakone Freepass", passName: "小田原出發 2 日", summary: "只含箱根區：箱根登山電車、纜車、空中纜車、海賊船，連續 2 天；新宿到小田原要另買；箱根巴士只寫指定區域。" },
  hk_freepass_odawara_3d: { file: "hakone-freepass-odawara-3d.ts", exportName: "HAKONE_FREEPASS_ODAWARA_3D", id: "pass_TRN_HKN_FREE_ODW3", cities: ["箱根"], category: "transport",
    groupName: "Hakone Freepass", passName: "小田原出發 3 日", summary: "只含箱根區：箱根登山電車、纜車、空中纜車、海賊船，連續 3 天；新宿到小田原要另買；箱根巴士只寫指定區域。" },
  hk_kamakura_pass: { file: "hakone-kamakura-pass.ts", exportName: "HAKONE_KAMAKURA_PASS", id: "pass_TRN_HKN_KAMAKURA3", cities: ["東京", "箱根", "鎌倉"], region: "東京＋箱根＋鎌倉", category: "transport",
    groupName: "Hakone Kamakura Pass", passName: "3 日", summary: "小田急全線、江之電、箱根登山電車、纜車、空中纜車、海賊船，連續 3 天；浪漫特快要另買；箱根巴士只寫指定區域。" },
  km_enoshima_shinjuku: { file: "enoshima-kamakura-shinjuku.ts", exportName: "ENOSHIMA_KAMAKURA_SHINJUKU", id: "pass_TRN_KMK_ENO_SJK", cities: ["東京", "鎌倉"], region: "東京＋鎌倉", category: "transport",
    groupName: "Enoshima-Kamakura Freepass", passName: "新宿出發", summary: "新宿⇔藤澤來回小田急，加江之電全線與江之島鎌倉區小田急，1 天；區內小田急路線原文沒列。" },
  km_enoshima_fujisawa: { file: "enoshima-kamakura-fujisawa.ts", exportName: "ENOSHIMA_KAMAKURA_FUJISAWA", id: "pass_TRN_KMK_ENO_FJS", cities: ["鎌倉"], category: "transport",
    groupName: "Enoshima-Kamakura Freepass", passName: "藤澤出發", summary: "江之電全線，加江之島鎌倉區小田急，1 天；區內小田急路線原文沒列。" },
  km_noriorikun: { file: "enoden-noriorikun.ts", exportName: "ENODEN_NORIORIKUN", id: "pass_TRN_KMK_NORIORI", cities: ["鎌倉"], category: "transport",
    groupName: "江之電一日券（のりおりくん）", passName: "1 日", summary: "江之電全線當天無限搭，沿線設施有優惠。" },
  km_kankyo_tegata: { file: "kamakura-kankyo-tegata.ts", exportName: "KAMAKURA_KANKYO_TEGATA", id: "pass_TRN_KMK_TEGATA", cities: ["鎌倉"], category: "transport",
    groupName: "鎌倉環境手形（鎌倉フリー環境手形）", passName: "1 日", summary: "江之電鎌倉～長谷，加鎌倉站東口往北鎌倉、淨明寺、大塔宮、大佛前、名越 5 個方向的京急巴士與江之電巴士，購買當天無限搭；往江之島要另付。" },
  kg_fuji_hakone: { file: "fuji-hakone-pass.ts", exportName: "FUJI_HAKONE_PASS", id: "pass_TRN_KGC_FUJIHAKONE", cities: ["東京", "箱根", "河口湖"], region: "東京＋箱根＋富士山", category: "transport",
    groupName: "Fuji Hakone Pass", passName: "3 日", summary: "新宿⇔小田原小田急、箱根周遊交通、富士急電車與指定巴士，連續 3 天；新宿⇔大月 JR、高速巴士要另付；兩區巴士只寫指定區域。" },
  kg_jr_tokyo_wide: { file: "jr-tokyo-wide.ts", exportName: "JR_TOKYO_WIDE", id: "pass_RAIL_TYO_JRWIDE3", cities: ["東京", "鎌倉", "河口湖"], region: "關東", category: "transport",
    groupName: "JR TOKYO Wide Pass", passName: "3 日", summary: "關東 JR 東日本（含新幹線指定區間）、東京單軌、富士急、伊豆急等，連續 3 天；不含東海道新幹線；綠色車廂要另付。" },
  kg_mtfuji_1d: { file: "mtfuji-pass-1d.ts", exportName: "MTFUJI_PASS_1D", id: "pass_TRN_KGC_MTFUJI1", cities: ["河口湖"], category: "transport",
    groupName: "Mt.Fuji Pass", passName: "1 日", summary: "富士山周邊巴士與電車 1 天，含熱門遊樂設施入場；原文沒列業者與路線，交通標不確定。" },
  kg_mtfuji_2d: { file: "mtfuji-pass-2d.ts", exportName: "MTFUJI_PASS_2D", id: "pass_TRN_KGC_MTFUJI2", cities: ["河口湖"], category: "transport",
    groupName: "Mt.Fuji Pass", passName: "2 日", summary: "富士山周邊巴士與電車 2 天，含熱門遊樂設施入場；原文沒列業者與路線，交通標不確定。" },
  kg_mtfuji_3d: { file: "mtfuji-pass-3d.ts", exportName: "MTFUJI_PASS_3D", id: "pass_TRN_KGC_MTFUJI3", cities: ["河口湖"], category: "transport",
    groupName: "Mt.Fuji Pass", passName: "3 日", summary: "富士山周邊巴士與電車 3 天，含熱門遊樂設施入場；原文沒列業者與路線，交通標不確定。" },
  kg_fujikyu_rail_bus_2d: { file: "fujikyu-rail-bus-2d.ts", exportName: "FUJIKYU_RAIL_BUS_2D", id: "pass_TRN_KGC_RAILBUS2", cities: ["河口湖"], category: "transport",
    groupName: "富士急 Rail & Bus Pass", passName: "2 日", summary: "富士急電車全線、指定路線巴士與富士五湖一般路線巴士，連續 2 天；不含高速巴士、登山巴士；手機票。" },
  kg_lake_bus_1d: { file: "kawaguchiko-lake-bus-1d.ts", exportName: "KAWAGUCHIKO_LAKE_BUS_1D", id: "pass_TRN_KGC_LAKEBUS1", cities: ["河口湖"], category: "transport",
    groupName: "河口湖・西湖・本栖湖周遊巴士", passName: "1 日", summary: "河口湖、西湖、鳴澤、精進湖、本栖湖地區的富士急巴士 1 天；手機票。" },
  kg_lake_bus_2d: { file: "kawaguchiko-lake-bus-2d.ts", exportName: "KAWAGUCHIKO_LAKE_BUS_2D", id: "pass_TRN_KGC_LAKEBUS2", cities: ["河口湖"], category: "transport",
    groupName: "河口湖・西湖・本栖湖周遊巴士", passName: "2 日", summary: "河口湖、西湖、鳴澤、精進湖、本栖湖地區的富士急巴士連續 2 天；手機票。" },
  // 2026-12-16 布達佩斯＋布拉格（12-09 照規則挑官方票：BKK 發行的 Budapest Card、市府觀光局的 Prague Visitor Pass、兩市交通局的 24／72 小時票）。
  // 12-10 對話中的 Sonnet 5.5 讀（決定 66），程式檢查只有 BKK 交通票的 VOLÁN 郊區巴士沒過（讀的人標「沒寫清楚」，照 tolerate 放行＝當不確定）。
  // 上線前另用 Claude API 盲讀核對一次（12-16 Camilla 要求：只讀過一次的不直接上線）。價格一律原價（官網 -10% 是 2027-01-04 前的促銷）
  bp_card_24h: { file: "budapest-card-24h.ts", exportName: "BUDAPEST_CARD_24H", id: "pass_ATT_BUD_BC24", cities: ["布達佩斯"], category: "attraction", exclusionShortNames: { "100E Airport Express": ["100E"] },
    groupName: "Budapest Card", passName: "24 小時", summary: "布達佩斯 BKK 地鐵、電車、公車無限搭（不含 100E 機場快線），市區內 MÁV、GYSEV 火車；20 多處博物館、盧卡奇溫泉、多瑙河遊船、徒步導覽各免費，第一次使用起 24 小時。2026 版卡用到 2027-04-30。" },
  bp_card_48h: { file: "budapest-card-48h.ts", exportName: "BUDAPEST_CARD_48H", id: "pass_ATT_BUD_BC48", cities: ["布達佩斯"], category: "attraction", exclusionShortNames: { "100E Airport Express": ["100E"] },
    groupName: "Budapest Card", passName: "48 小時", summary: "布達佩斯 BKK 地鐵、電車、公車無限搭（不含 100E 機場快線），市區內 MÁV、GYSEV 火車；20 多處博物館、盧卡奇溫泉、多瑙河遊船、徒步導覽各免費，第一次使用起 48 小時。2026 版卡用到 2027-04-30。" },
  bp_card_72h: { file: "budapest-card-72h.ts", exportName: "BUDAPEST_CARD_72H", id: "pass_ATT_BUD_BC72", cities: ["布達佩斯"], category: "attraction", exclusionShortNames: { "100E Airport Express": ["100E"] },
    groupName: "Budapest Card", passName: "72 小時", summary: "布達佩斯 BKK 地鐵、電車、公車無限搭（不含 100E 機場快線），市區內 MÁV、GYSEV 火車；20 多處博物館、盧卡奇溫泉、多瑙河遊船、徒步導覽各免費，第一次使用起 72 小時。2026 版卡用到 2027-04-30。" },
  bp_card_96h: { file: "budapest-card-96h.ts", exportName: "BUDAPEST_CARD_96H", id: "pass_ATT_BUD_BC96", cities: ["布達佩斯"], category: "attraction", exclusionShortNames: { "100E Airport Express": ["100E"] },
    groupName: "Budapest Card", passName: "96 小時", summary: "布達佩斯 BKK 地鐵、電車、公車無限搭（不含 100E 機場快線），市區內 MÁV、GYSEV 火車；20 多處博物館、盧卡奇溫泉、多瑙河遊船、徒步導覽各免費，第一次使用起 96 小時。2026 版卡用到 2027-04-30。" },
  bp_card_72h_plus: { file: "budapest-card-72h-plus.ts", exportName: "BUDAPEST_CARD_72H_PLUS", id: "pass_ATT_BUD_BC72P", cities: ["布達佩斯"], category: "attraction",
    groupName: "Budapest Card", passName: "72 小時 PLUS", summary: "72 小時卡的全部內容，再加 100E 機場快線 2 趟、布達城堡纜車一次。2026 版卡用到 2027-04-30。" },
  bp_card_72h_flexi: { file: "budapest-card-72h-flexi.ts", exportName: "BUDAPEST_CARD_72H_FLEXI", id: "pass_ATT_BUD_BC72F", cities: ["布達佩斯"], category: "attraction", exclusionShortNames: { "100E Airport Express": ["100E"] },
    groupName: "Budapest Card", passName: "72 小時 FLEXI", summary: "BKK 大眾運輸 72 小時，加 7 項任選 5 項（盧卡奇溫泉、徒步導覽、民俗晚餐秀、城堡巴士、遊船 4 選 1、景點 4 選 1；100E 機場快線那項不算錢）。" },
  bkk_24h: { file: "bkk-24h.ts", exportName: "BKK_24H", id: "pass_TRN_BUD_BKK24", cities: ["布達佩斯"], exclusionShortNames: { "100E Airport Express": ["100E"] },
    groupName: "BKK 布達佩斯交通票", passName: "24 小時", summary: "布達佩斯 BKK 地鐵、電車、公車與市內 HÉV、MÁV 火車 24 小時無限搭；不含 100E 機場快線。" },
  bkk_72h: { file: "bkk-72h.ts", exportName: "BKK_72H", id: "pass_TRN_BUD_BKK72", cities: ["布達佩斯"], exclusionShortNames: { "100E Airport Express": ["100E"] },
    groupName: "BKK 布達佩斯交通票", passName: "72 小時", summary: "布達佩斯 BKK 地鐵、電車、公車與市內 HÉV、MÁV 火車 72 小時無限搭；不含 100E 機場快線。" },
  pvp_48h: { file: "prague-visitor-pass-48h.ts", exportName: "PRAGUE_VISITOR_PASS_48H", id: "pass_ATT_PRG_PVP48", cities: ["布拉格"], category: "attraction",
    removedItems: PVP_REMOVED, groupName: "Prague Visitor Pass", passName: "48 小時", summary: "布拉格市內大眾運輸（含 AE 機場快線，不含郊區巴士、火車）無限搭，加布拉格城堡、天文鐘塔、猶太區等 70 多處景點各免費一次，啟用起 48 小時。" },
  pvp_72h: { file: "prague-visitor-pass-72h.ts", exportName: "PRAGUE_VISITOR_PASS_72H", id: "pass_ATT_PRG_PVP72", cities: ["布拉格"], category: "attraction",
    removedItems: PVP_REMOVED, groupName: "Prague Visitor Pass", passName: "72 小時", summary: "布拉格市內大眾運輸（含 AE 機場快線，不含郊區巴士、火車）無限搭，加布拉格城堡、天文鐘塔、猶太區等 70 多處景點各免費一次，啟用起 72 小時。" },
  pvp_120h: { file: "prague-visitor-pass-120h.ts", exportName: "PRAGUE_VISITOR_PASS_120H", id: "pass_ATT_PRG_PVP120", cities: ["布拉格"], category: "attraction",
    removedItems: PVP_REMOVED, groupName: "Prague Visitor Pass", passName: "120 小時", summary: "布拉格市內大眾運輸（含 AE 機場快線，不含郊區巴士、火車）無限搭，加布拉格城堡、天文鐘塔、猶太區等 70 多處景點各免費一次，啟用起 120 小時。" },
  pid_24h: { file: "pid-24h.ts", exportName: "PID_24H", id: "pass_TRN_PRG_PID24", cities: ["布拉格"], exclusionShortNames: { "Airport express AE": ["AE"] },
    groupName: "PID 布拉格交通票", passName: "24 小時", summary: "布拉格市內地鐵、電車、公車、渡輪、火車與佩特任纜車 24 小時無限搭（App 價）；不含 AE 機場快線、歷史電車。" },
  pid_72h: { file: "pid-72h.ts", exportName: "PID_72H", id: "pass_TRN_PRG_PID72", cities: ["布拉格"], exclusionShortNames: { "Airport express AE": ["AE"] },
    groupName: "PID 布拉格交通票", passName: "72 小時", summary: "布拉格市內地鐵、電車、公車、渡輪、火車與佩特任纜車 72 小時無限搭（App 價）；不含 AE 機場快線、歷史電車。" },
  // 2026-12-16 區域型通票補缺口（Camilla 選乙，PRD 4.2）：對話中的 Claude 讀官方原文。
  // 全九州 5／7 日、北海道 7／10 日跟已讀的那張同一頁、規則一字不差，只差價格與效期，用 variantOf（同瑞士）。
  // 北海道 5 日那份上線檔的說明是後來翻成中文的（批次裡留的是英文），7／10 日 publish 後照 5 日那份換成中文，只改天數、價格、車站價
  rp_jr_kyushu_all_3: { file: "jr-kyushu-all-3.ts", exportName: "JR_KYUSHU_ALL_3", id: "pass_RAIL_KYU_ALL3", cities: ["福岡", "北九州", "由布院", "別府", "熊本", "阿蘇"], region: "九州", category: "transport",
    groupName: "JR 九州鐵路周遊券", passName: "全九州 3 日", summary: "九州全區 JR 九州（含九州新幹線博多～鹿兒島中央、西九州新幹線）連續 3 天；不含博多～小倉的山陽新幹線。限外國旅客。" },
  rp_jr_kyushu_all_5: { file: "jr-kyushu-all-5.ts", exportName: "JR_KYUSHU_ALL_5", id: "pass_RAIL_KYU_ALL5", cities: ["福岡", "北九州", "由布院", "別府", "熊本", "阿蘇"], region: "九州", category: "transport",
    groupName: "JR 九州鐵路周遊券", passName: "全九州 5 日", summary: "九州全區 JR 九州（含九州新幹線博多～鹿兒島中央、西九州新幹線）連續 5 天；不含博多～小倉的山陽新幹線。限外國旅客。",
    variantOf: { key: "rp_jr_kyushu_all_3", price: 24000, validity: { type: "consecutive_days", days: 5 } } },
  rp_jr_kyushu_all_7: { file: "jr-kyushu-all-7.ts", exportName: "JR_KYUSHU_ALL_7", id: "pass_RAIL_KYU_ALL7", cities: ["福岡", "北九州", "由布院", "別府", "熊本", "阿蘇"], region: "九州", category: "transport",
    groupName: "JR 九州鐵路周遊券", passName: "全九州 7 日", summary: "九州全區 JR 九州（含九州新幹線博多～鹿兒島中央、西九州新幹線）連續 7 天；不含博多～小倉的山陽新幹線。限外國旅客。",
    variantOf: { key: "rp_jr_kyushu_all_3", price: 26000, validity: { type: "consecutive_days", days: 7 } } },
  rp_hokkaido_rail_7: { file: "hokkaido-rail-pass-7.ts", exportName: "HOKKAIDO_RAIL_PASS_7", id: "pass_RAIL_HOKKAIDO7", cities: ["札幌", "函館", "洞爺湖"], region: "北海道",
    groupName: "北海道鐵路周遊券 (Hokkaido Rail Pass)", passName: "連續7日", summary: "JR 北海道全線（不含北海道新幹線、道南漁火鐵道）與部分 JR 北海道巴士，連續 7 天。",
    variantOf: { key: "hokkaido_rail", price: 28000, validity: { type: "consecutive_days", days: 7 } } },
  rp_hokkaido_rail_10: { file: "hokkaido-rail-pass-10.ts", exportName: "HOKKAIDO_RAIL_PASS_10", id: "pass_RAIL_HOKKAIDO10", cities: ["札幌", "函館", "洞爺湖"], region: "北海道",
    groupName: "北海道鐵路周遊券 (Hokkaido Rail Pass)", passName: "連續10日", summary: "JR 北海道全線（不含北海道新幹線、道南漁火鐵道）與部分 JR 北海道巴士，連續 10 天。",
    variantOf: { key: "hokkaido_rail", price: 37000, validity: { type: "consecutive_days", days: 10 } } },
  rp_sapporo_noboribetsu: { file: "sapporo-noboribetsu-area.ts", exportName: "SAPPORO_NOBORIBETSU_AREA", id: "pass_RAIL_HKD_NOBO4", cities: ["札幌", "小樽", "登別"], region: "北海道", category: "transport",
    groupName: "JR 北海道 Area Pass", passName: "札幌登別 4 日", summary: "新千歲機場、札幌、小樽、岩見澤、登別一帶 JR 北海道連續 4 天（不含洞爺）；不含 JR 北海道巴士、札幌市電與地下鐵。" },
  rp_sapporo_furano: { file: "sapporo-furano-area.ts", exportName: "SAPPORO_FURANO_AREA", id: "pass_RAIL_HKD_FURA4", cities: ["札幌", "小樽", "富良野", "美瑛", "旭川"], region: "北海道", category: "transport",
    groupName: "JR 北海道 Area Pass", passName: "札幌富良野 4 日", summary: "新千歲機場、札幌、小樽、旭川、美瑛、富良野一帶 JR 北海道連續 4 天（不含 TOMAMU、ROYCE’Town）；不含 JR 北海道巴士、札幌市電與地下鐵。" },
  // 2026-12-16 JR 西日本 4 張（區域型通票補缺口第 3 步）：範圍只畫在官網地圖，鐵路範圍用 scripts/geo/jr-pass-areas.py 照圖的端點算（決定 72）
  rp_jrw_kansai_hiroshima: { file: "jrw-kansai-hiroshima.ts", exportName: "JRW_KANSAI_HIROSHIMA", id: "pass_RAIL_JRW_KH5", cities: ["大阪", "京都", "神戶", "岡山", "廣島"], region: "關西＋岡山＋廣島", category: "transport",
    groupName: "JR 西日本 Kansai-Hiroshima Area Pass", passName: "5 日", summary: "關西到廣島的 JR 西日本在來線、山陽新幹線新大阪－廣島、宮島渡輪連續 5 天（範圍依地圖）；要外國護照、短期滯在。" },
  rp_jrw_kansai_hokuriku: { file: "jrw-kansai-hokuriku.ts", exportName: "JRW_KANSAI_HOKURIKU", id: "pass_RAIL_JRW_KK7", cities: ["大阪", "京都", "金澤", "富山", "福井"], region: "關西＋北陸", category: "transport",
    groupName: "JR 西日本 Kansai-Hokuriku Area Pass", passName: "7 日", summary: "關西到北陸的 JR 西日本在來線、北陸新幹線敦賀－上越妙高、山陽新幹線新大阪－岡山連續 7 天（範圍依地圖）；要外國護照、短期滯在。" },
  // 2026-12-16 北陸拱型 Pass（JR 西日本＋JR 東日本合賣）：範圍照 JR 東日本頁的地圖端點算（scripts/geo/jr-pass-areas.py）
  rp_jrw_hokuriku_arch: { file: "jrw-hokuriku-arch.ts", exportName: "JRW_HOKURIKU_ARCH", id: "pass_RAIL_JRW_ARCH7", cities: ["東京", "金澤", "富山", "福井", "京都", "大阪"], region: "東京＋北陸＋關西", category: "transport",
    groupName: "Hokuriku Arch Pass", passName: "7 日", summary: "東京經北陸新幹線、金澤、福井到關西的 JR 東日本、JR 西日本連續 7 天（範圍依地圖，不含東海道、山陽新幹線）；要外國護照、短期滯在。" },
  rp_jrw_all_area: { file: "jrw-all-area.ts", exportName: "JRW_ALL_AREA", id: "pass_RAIL_JRW_ALL7", cities: ["大阪", "京都", "金澤", "廣島", "福岡"], region: "JR 西日本全區", category: "transport",
    groupName: "JR-WEST All Area Pass", passName: "7 日", summary: "JR 西日本全區在來線、山陽新幹線新大阪－博多、北陸新幹線敦賀－上越妙高、宮島渡輪連續 7 天；要外國護照、短期滯在。" },
  rp_jrw_hiroshima_yamaguchi: { file: "jrw-hiroshima-yamaguchi.ts", exportName: "JRW_HIROSHIMA_YAMAGUCHI", id: "pass_RAIL_JRW_HY5", cities: ["廣島", "福岡"], region: "廣島＋山口＋福岡", category: "transport",
    groupName: "JR 西日本 Hiroshima-Yamaguchi Area Pass", passName: "5 日", summary: "廣島、山口的 JR 西日本在來線、山陽新幹線三原－博多、宮島渡輪連續 5 天（範圍依地圖）；要外國護照、短期滯在。" },
  // 2026-12-16 JR EAST PASS（新版，2026 年起取代東北、長野新潟兩張）：JR 東日本全線＋幾家直通私鐵；購買頁寫這張不限外國旅客
  rp_jre_pass_5: { file: "jr-east-pass-5.ts", exportName: "JR_EAST_PASS_5", id: "pass_RAIL_JRE_PASS5", cities: ["東京", "仙台", "青森", "長野", "新潟"], region: "東日本", category: "transport",
    groupName: "JR EAST PASS", passName: "5 日", summary: "JR 東日本全線（含新幹線、BRT）、東京單軌電車、青い森、IGR、三陸鐵道、北越急行等連續 5 天；不含東海道新幹線。" },
  rp_jre_pass_10: { file: "jr-east-pass-10.ts", exportName: "JR_EAST_PASS_10", id: "pass_RAIL_JRE_PASS10", cities: ["東京", "仙台", "青森", "長野", "新潟"], region: "東日本", category: "transport",
    groupName: "JR EAST PASS", passName: "10 日", summary: "JR 東日本全線（含新幹線、BRT）、東京單軌電車、青い森、IGR、三陸鐵道、北越急行等連續 10 天；不含東海道新幹線。",
    variantOf: { key: "rp_jre_pass_5", price: 50000, validity: { type: "consecutive_days", days: 10 } } },
  // 2026-12-16 KORAIL PASS：韓國全國鐵路（KTX）10 天內任選 2～5 天，掛首爾、釜山
  rp_korail_pass_2: { file: "korail-pass-2.ts", exportName: "KORAIL_PASS_2", id: "pass_RAIL_KORAIL2", cities: ["首爾", "釜山"], region: "韓國", category: "transport",
    groupName: "KORAIL PASS", passName: "2 日（10 天內任選）", summary: "KORAIL 旅客列車（含 KTX）10 天內任選 2 天；不含 SRT、首都圈地鐵、觀光列車。限外國人。" },
  rp_korail_pass_3: { file: "korail-pass-3.ts", exportName: "KORAIL_PASS_3", id: "pass_RAIL_KORAIL3", cities: ["首爾", "釜山"], region: "韓國", category: "transport",
    groupName: "KORAIL PASS", passName: "3 日（10 天內任選）", summary: "KORAIL 旅客列車（含 KTX）10 天內任選 3 天；不含 SRT、首都圈地鐵、觀光列車。限外國人。",
    variantOf: { key: "rp_korail_pass_2", price: 186000, validity: { type: "flexible_days", days: 3, withinDays: 10 } } },
  rp_korail_pass_4: { file: "korail-pass-4.ts", exportName: "KORAIL_PASS_4", id: "pass_RAIL_KORAIL4", cities: ["首爾", "釜山"], region: "韓國", category: "transport",
    groupName: "KORAIL PASS", passName: "4 日（10 天內任選）", summary: "KORAIL 旅客列車（含 KTX）10 天內任選 4 天；不含 SRT、首都圈地鐵、觀光列車。限外國人。",
    variantOf: { key: "rp_korail_pass_2", price: 234000, validity: { type: "flexible_days", days: 4, withinDays: 10 } } },
  rp_korail_pass_5: { file: "korail-pass-5.ts", exportName: "KORAIL_PASS_5", id: "pass_RAIL_KORAIL5", cities: ["首爾", "釜山"], region: "韓國", category: "transport",
    groupName: "KORAIL PASS", passName: "5 日（10 天內任選）", summary: "KORAIL 旅客列車（含 KTX）10 天內任選 5 天；不含 SRT、首都圈地鐵、觀光列車。限外國人。",
    variantOf: { key: "rp_korail_pass_2", price: 275000, validity: { type: "flexible_days", days: 5, withinDays: 10 } } },  // Interrail（2026-12-16，原 Eurail 2026-09 併入 Interrail）：成人二等、EUR。天數版本用 variantOf；訂位費寫在排除的 fee（契約 v3.34）
  ir_austria_3: { file: "interrail-austria-3.ts", exportName: "IR_AT_3", id: "pass_RAIL_IR_AT3", cities: ["維也納", "薩爾斯堡", "因斯布魯克"], region: "奧地利", category: "transport", currency: "EUR",
    groupName: "Interrail Austria Pass", passName: "3 日（1 個月內任選）", summary: "ÖBB、WESTbahn 全國火車。1 個月內任選 3 天。" },
  ir_austria_4: { file: "interrail-austria-4.ts", exportName: "IR_AT_4", id: "pass_RAIL_IR_AT4", cities: ["維也納", "薩爾斯堡", "因斯布魯克"], region: "奧地利", category: "transport", currency: "EUR",
    groupName: "Interrail Austria Pass", passName: "4 日（1 個月內任選）", summary: "ÖBB、WESTbahn 全國火車。1 個月內任選 4 天。",
    variantOf: { key: "ir_austria_3", price: 196, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_austria_5: { file: "interrail-austria-5.ts", exportName: "IR_AT_5", id: "pass_RAIL_IR_AT5", cities: ["維也納", "薩爾斯堡", "因斯布魯克"], region: "奧地利", category: "transport", currency: "EUR",
    groupName: "Interrail Austria Pass", passName: "5 日（1 個月內任選）", summary: "ÖBB、WESTbahn 全國火車。1 個月內任選 5 天。",
    variantOf: { key: "ir_austria_3", price: 223, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_austria_6: { file: "interrail-austria-6.ts", exportName: "IR_AT_6", id: "pass_RAIL_IR_AT6", cities: ["維也納", "薩爾斯堡", "因斯布魯克"], region: "奧地利", category: "transport", currency: "EUR",
    groupName: "Interrail Austria Pass", passName: "6 日（1 個月內任選）", summary: "ÖBB、WESTbahn 全國火車。1 個月內任選 6 天。",
    variantOf: { key: "ir_austria_3", price: 247, validity: { type: "flexible_days", days: 6, withinDays: 30 } } },
  ir_austria_8: { file: "interrail-austria-8.ts", exportName: "IR_AT_8", id: "pass_RAIL_IR_AT8", cities: ["維也納", "薩爾斯堡", "因斯布魯克"], region: "奧地利", category: "transport", currency: "EUR",
    groupName: "Interrail Austria Pass", passName: "8 日（1 個月內任選）", summary: "ÖBB、WESTbahn 全國火車。1 個月內任選 8 天。",
    variantOf: { key: "ir_austria_3", price: 292, validity: { type: "flexible_days", days: 8, withinDays: 30 } } },
  ir_benelux_3: { file: "interrail-benelux-3.ts", exportName: "IR_BNL_3", id: "pass_RAIL_IR_BNL3", cities: ["阿姆斯特丹", "布魯塞爾", "盧森堡"], region: "荷比盧", category: "transport", currency: "EUR",
    groupName: "Interrail Benelux Pass", passName: "3 日（1 個月內任選）", summary: "NS、SNCB、CFL 全國火車；Intercity Direct 補 €3。1 個月內任選 3 天。" },
  ir_benelux_4: { file: "interrail-benelux-4.ts", exportName: "IR_BNL_4", id: "pass_RAIL_IR_BNL4", cities: ["阿姆斯特丹", "布魯塞爾", "盧森堡"], region: "荷比盧", category: "transport", currency: "EUR",
    groupName: "Interrail Benelux Pass", passName: "4 日（1 個月內任選）", summary: "NS、SNCB、CFL 全國火車；Intercity Direct 補 €3。1 個月內任選 4 天。",
    variantOf: { key: "ir_benelux_3", price: 165, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_benelux_5: { file: "interrail-benelux-5.ts", exportName: "IR_BNL_5", id: "pass_RAIL_IR_BNL5", cities: ["阿姆斯特丹", "布魯塞爾", "盧森堡"], region: "荷比盧", category: "transport", currency: "EUR",
    groupName: "Interrail Benelux Pass", passName: "5 日（1 個月內任選）", summary: "NS、SNCB、CFL 全國火車；Intercity Direct 補 €3。1 個月內任選 5 天。",
    variantOf: { key: "ir_benelux_3", price: 191, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_benelux_6: { file: "interrail-benelux-6.ts", exportName: "IR_BNL_6", id: "pass_RAIL_IR_BNL6", cities: ["阿姆斯特丹", "布魯塞爾", "盧森堡"], region: "荷比盧", category: "transport", currency: "EUR",
    groupName: "Interrail Benelux Pass", passName: "6 日（1 個月內任選）", summary: "NS、SNCB、CFL 全國火車；Intercity Direct 補 €3。1 個月內任選 6 天。",
    variantOf: { key: "ir_benelux_3", price: 216, validity: { type: "flexible_days", days: 6, withinDays: 30 } } },
  ir_benelux_8: { file: "interrail-benelux-8.ts", exportName: "IR_BNL_8", id: "pass_RAIL_IR_BNL8", cities: ["阿姆斯特丹", "布魯塞爾", "盧森堡"], region: "荷比盧", category: "transport", currency: "EUR",
    groupName: "Interrail Benelux Pass", passName: "8 日（1 個月內任選）", summary: "NS、SNCB、CFL 全國火車；Intercity Direct 補 €3。1 個月內任選 8 天。",
    variantOf: { key: "ir_benelux_3", price: 259, validity: { type: "flexible_days", days: 8, withinDays: 30 } } },
  ir_czechia_3: { file: "interrail-czechia-3.ts", exportName: "IR_CZ_3", id: "pass_RAIL_IR_CZ3", cities: ["布拉格"], region: "捷克", category: "transport", currency: "EUR",
    groupName: "Interrail Czechia Pass", passName: "3 日（1 個月內任選）", summary: "ČD、Leo Express、RegioJet 全國火車；SuperCity、RegioJet 另付訂位費。1 個月內任選 3 天。" },
  ir_czechia_4: { file: "interrail-czechia-4.ts", exportName: "IR_CZ_4", id: "pass_RAIL_IR_CZ4", cities: ["布拉格"], region: "捷克", category: "transport", currency: "EUR",
    groupName: "Interrail Czechia Pass", passName: "4 日（1 個月內任選）", summary: "ČD、Leo Express、RegioJet 全國火車；SuperCity、RegioJet 另付訂位費。1 個月內任選 4 天。",
    variantOf: { key: "ir_czechia_3", price: 129, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_czechia_5: { file: "interrail-czechia-5.ts", exportName: "IR_CZ_5", id: "pass_RAIL_IR_CZ5", cities: ["布拉格"], region: "捷克", category: "transport", currency: "EUR",
    groupName: "Interrail Czechia Pass", passName: "5 日（1 個月內任選）", summary: "ČD、Leo Express、RegioJet 全國火車；SuperCity、RegioJet 另付訂位費。1 個月內任選 5 天。",
    variantOf: { key: "ir_czechia_3", price: 152, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_czechia_6: { file: "interrail-czechia-6.ts", exportName: "IR_CZ_6", id: "pass_RAIL_IR_CZ6", cities: ["布拉格"], region: "捷克", category: "transport", currency: "EUR",
    groupName: "Interrail Czechia Pass", passName: "6 日（1 個月內任選）", summary: "ČD、Leo Express、RegioJet 全國火車；SuperCity、RegioJet 另付訂位費。1 個月內任選 6 天。",
    variantOf: { key: "ir_czechia_3", price: 175, validity: { type: "flexible_days", days: 6, withinDays: 30 } } },
  ir_czechia_8: { file: "interrail-czechia-8.ts", exportName: "IR_CZ_8", id: "pass_RAIL_IR_CZ8", cities: ["布拉格"], region: "捷克", category: "transport", currency: "EUR",
    groupName: "Interrail Czechia Pass", passName: "8 日（1 個月內任選）", summary: "ČD、Leo Express、RegioJet 全國火車；SuperCity、RegioJet 另付訂位費。1 個月內任選 8 天。",
    variantOf: { key: "ir_czechia_3", price: 216, validity: { type: "flexible_days", days: 8, withinDays: 30 } } },
  ir_france_3: { file: "interrail-france-3.ts", exportName: "IR_FR_3", id: "pass_RAIL_IR_FR3", cities: ["巴黎", "里昂", "尼斯"], region: "法國", category: "transport", currency: "EUR",
    groupName: "Interrail France Pass", passName: "3 日（1 個月內任選）", summary: "SNCF 全國火車；TGV、OUIGO、Intercités 另付訂位費（照上限 €20 算）。1 個月內任選 3 天。" },
  ir_france_4: { file: "interrail-france-4.ts", exportName: "IR_FR_4", id: "pass_RAIL_IR_FR4", cities: ["巴黎", "里昂", "尼斯"], region: "法國", category: "transport", currency: "EUR",
    groupName: "Interrail France Pass", passName: "4 日（1 個月內任選）", summary: "SNCF 全國火車；TGV、OUIGO、Intercités 另付訂位費（照上限 €20 算）。1 個月內任選 4 天。",
    variantOf: { key: "ir_france_3", price: 196, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_france_5: { file: "interrail-france-5.ts", exportName: "IR_FR_5", id: "pass_RAIL_IR_FR5", cities: ["巴黎", "里昂", "尼斯"], region: "法國", category: "transport", currency: "EUR",
    groupName: "Interrail France Pass", passName: "5 日（1 個月內任選）", summary: "SNCF 全國火車；TGV、OUIGO、Intercités 另付訂位費（照上限 €20 算）。1 個月內任選 5 天。",
    variantOf: { key: "ir_france_3", price: 223, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_france_6: { file: "interrail-france-6.ts", exportName: "IR_FR_6", id: "pass_RAIL_IR_FR6", cities: ["巴黎", "里昂", "尼斯"], region: "法國", category: "transport", currency: "EUR",
    groupName: "Interrail France Pass", passName: "6 日（1 個月內任選）", summary: "SNCF 全國火車；TGV、OUIGO、Intercités 另付訂位費（照上限 €20 算）。1 個月內任選 6 天。",
    variantOf: { key: "ir_france_3", price: 247, validity: { type: "flexible_days", days: 6, withinDays: 30 } } },
  ir_france_7: { file: "interrail-france-7.ts", exportName: "IR_FR_7", id: "pass_RAIL_IR_FR7", cities: ["巴黎", "里昂", "尼斯"], region: "法國", category: "transport", currency: "EUR",
    groupName: "Interrail France Pass", passName: "7 日（1 個月內任選）", summary: "SNCF 全國火車；TGV、OUIGO、Intercités 另付訂位費（照上限 €20 算）。1 個月內任選 7 天。",
    variantOf: { key: "ir_france_3", price: 270, validity: { type: "flexible_days", days: 7, withinDays: 30 } } },
  ir_france_8: { file: "interrail-france-8.ts", exportName: "IR_FR_8", id: "pass_RAIL_IR_FR8", cities: ["巴黎", "里昂", "尼斯"], region: "法國", category: "transport", currency: "EUR",
    groupName: "Interrail France Pass", passName: "8 日（1 個月內任選）", summary: "SNCF 全國火車；TGV、OUIGO、Intercités 另付訂位費（照上限 €20 算）。1 個月內任選 8 天。",
    variantOf: { key: "ir_france_3", price: 292, validity: { type: "flexible_days", days: 8, withinDays: 30 } } },
  ir_germany_3: { file: "interrail-germany-3.ts", exportName: "IR_DE_3", id: "pass_RAIL_IR_DE3", cities: ["慕尼黑", "柏林", "法蘭克福"], region: "德國", category: "transport", currency: "EUR",
    groupName: "German Rail Pass", passName: "3 日（1 個月內任選）", summary: "DB 全國火車（含 ICE、S-Bahn），訂位自選不算錢；私鐵先當不涵蓋。1 個月內任選 3 天。" },
  ir_germany_4: { file: "interrail-germany-4.ts", exportName: "IR_DE_4", id: "pass_RAIL_IR_DE4", cities: ["慕尼黑", "柏林", "法蘭克福"], region: "德國", category: "transport", currency: "EUR",
    groupName: "German Rail Pass", passName: "4 日（1 個月內任選）", summary: "DB 全國火車（含 ICE、S-Bahn），訂位自選不算錢；私鐵先當不涵蓋。1 個月內任選 4 天。",
    variantOf: { key: "ir_germany_3", price: 254, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_germany_5: { file: "interrail-germany-5.ts", exportName: "IR_DE_5", id: "pass_RAIL_IR_DE5", cities: ["慕尼黑", "柏林", "法蘭克福"], region: "德國", category: "transport", currency: "EUR",
    groupName: "German Rail Pass", passName: "5 日（1 個月內任選）", summary: "DB 全國火車（含 ICE、S-Bahn），訂位自選不算錢；私鐵先當不涵蓋。1 個月內任選 5 天。",
    variantOf: { key: "ir_germany_3", price: 281, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_germany_7: { file: "interrail-germany-7.ts", exportName: "IR_DE_7", id: "pass_RAIL_IR_DE7", cities: ["慕尼黑", "柏林", "法蘭克福"], region: "德國", category: "transport", currency: "EUR",
    groupName: "German Rail Pass", passName: "7 日（1 個月內任選）", summary: "DB 全國火車（含 ICE、S-Bahn），訂位自選不算錢；私鐵先當不涵蓋。1 個月內任選 7 天。",
    variantOf: { key: "ir_germany_3", price: 326, validity: { type: "flexible_days", days: 7, withinDays: 30 } } },
  ir_germany_10: { file: "interrail-germany-10.ts", exportName: "IR_DE_10", id: "pass_RAIL_IR_DE10", cities: ["慕尼黑", "柏林", "法蘭克福"], region: "德國", category: "transport", currency: "EUR",
    groupName: "German Rail Pass", passName: "10 日（1 個月內任選）", summary: "DB 全國火車（含 ICE、S-Bahn），訂位自選不算錢；私鐵先當不涵蓋。1 個月內任選 10 天。",
    variantOf: { key: "ir_germany_3", price: 407, validity: { type: "flexible_days", days: 10, withinDays: 30 } } },
  ir_germany_15: { file: "interrail-germany-15.ts", exportName: "IR_DE_15", id: "pass_RAIL_IR_DE15", cities: ["慕尼黑", "柏林", "法蘭克福"], region: "德國", category: "transport", currency: "EUR",
    groupName: "German Rail Pass", passName: "15 日（1 個月內任選）", summary: "DB 全國火車（含 ICE、S-Bahn），訂位自選不算錢；私鐵先當不涵蓋。1 個月內任選 15 天。",
    variantOf: { key: "ir_germany_3", price: 507, validity: { type: "flexible_days", days: 15, withinDays: 30 } } },
  ir_hungary_3: { file: "interrail-hungary-3.ts", exportName: "IR_HU_3", id: "pass_RAIL_IR_HU3", cities: ["布達佩斯"], region: "匈牙利", category: "transport", currency: "EUR",
    groupName: "Interrail Hungary Pass", passName: "3 日（1 個月內任選）", summary: "MÁV、GYSEV 全國火車；Intercity 另付訂位費。1 個月內任選 3 天。" },
  ir_hungary_4: { file: "interrail-hungary-4.ts", exportName: "IR_HU_4", id: "pass_RAIL_IR_HU4", cities: ["布達佩斯"], region: "匈牙利", category: "transport", currency: "EUR",
    groupName: "Interrail Hungary Pass", passName: "4 日（1 個月內任選）", summary: "MÁV、GYSEV 全國火車；Intercity 另付訂位費。1 個月內任選 4 天。",
    variantOf: { key: "ir_hungary_3", price: 129, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_hungary_5: { file: "interrail-hungary-5.ts", exportName: "IR_HU_5", id: "pass_RAIL_IR_HU5", cities: ["布達佩斯"], region: "匈牙利", category: "transport", currency: "EUR",
    groupName: "Interrail Hungary Pass", passName: "5 日（1 個月內任選）", summary: "MÁV、GYSEV 全國火車；Intercity 另付訂位費。1 個月內任選 5 天。",
    variantOf: { key: "ir_hungary_3", price: 152, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_hungary_6: { file: "interrail-hungary-6.ts", exportName: "IR_HU_6", id: "pass_RAIL_IR_HU6", cities: ["布達佩斯"], region: "匈牙利", category: "transport", currency: "EUR",
    groupName: "Interrail Hungary Pass", passName: "6 日（1 個月內任選）", summary: "MÁV、GYSEV 全國火車；Intercity 另付訂位費。1 個月內任選 6 天。",
    variantOf: { key: "ir_hungary_3", price: 175, validity: { type: "flexible_days", days: 6, withinDays: 30 } } },
  ir_hungary_8: { file: "interrail-hungary-8.ts", exportName: "IR_HU_8", id: "pass_RAIL_IR_HU8", cities: ["布達佩斯"], region: "匈牙利", category: "transport", currency: "EUR",
    groupName: "Interrail Hungary Pass", passName: "8 日（1 個月內任選）", summary: "MÁV、GYSEV 全國火車；Intercity 另付訂位費。1 個月內任選 8 天。",
    variantOf: { key: "ir_hungary_3", price: 216, validity: { type: "flexible_days", days: 8, withinDays: 30 } } },
  ir_italy_3: { file: "interrail-italy-3.ts", exportName: "IR_IT_3", id: "pass_RAIL_IR_IT3", cities: ["羅馬", "佛羅倫斯", "威尼斯", "米蘭"], region: "義大利", category: "transport", currency: "EUR",
    groupName: "Interrail Italy Pass", passName: "3 日（1 個月內任選）", summary: "Trenitalia 全國火車；Frecce 高鐵另付訂位費 €10～13；不含 Italo、Leonardo Express、Malpensa Express。1 個月內任選 3 天。" },
  ir_italy_4: { file: "interrail-italy-4.ts", exportName: "IR_IT_4", id: "pass_RAIL_IR_IT4", cities: ["羅馬", "佛羅倫斯", "威尼斯", "米蘭"], region: "義大利", category: "transport", currency: "EUR",
    groupName: "Interrail Italy Pass", passName: "4 日（1 個月內任選）", summary: "Trenitalia 全國火車；Frecce 高鐵另付訂位費 €10～13；不含 Italo、Leonardo Express、Malpensa Express。1 個月內任選 4 天。",
    variantOf: { key: "ir_italy_3", price: 196, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_italy_5: { file: "interrail-italy-5.ts", exportName: "IR_IT_5", id: "pass_RAIL_IR_IT5", cities: ["羅馬", "佛羅倫斯", "威尼斯", "米蘭"], region: "義大利", category: "transport", currency: "EUR",
    groupName: "Interrail Italy Pass", passName: "5 日（1 個月內任選）", summary: "Trenitalia 全國火車；Frecce 高鐵另付訂位費 €10～13；不含 Italo、Leonardo Express、Malpensa Express。1 個月內任選 5 天。",
    variantOf: { key: "ir_italy_3", price: 223, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_italy_6: { file: "interrail-italy-6.ts", exportName: "IR_IT_6", id: "pass_RAIL_IR_IT6", cities: ["羅馬", "佛羅倫斯", "威尼斯", "米蘭"], region: "義大利", category: "transport", currency: "EUR",
    groupName: "Interrail Italy Pass", passName: "6 日（1 個月內任選）", summary: "Trenitalia 全國火車；Frecce 高鐵另付訂位費 €10～13；不含 Italo、Leonardo Express、Malpensa Express。1 個月內任選 6 天。",
    variantOf: { key: "ir_italy_3", price: 247, validity: { type: "flexible_days", days: 6, withinDays: 30 } } },
  ir_italy_8: { file: "interrail-italy-8.ts", exportName: "IR_IT_8", id: "pass_RAIL_IR_IT8", cities: ["羅馬", "佛羅倫斯", "威尼斯", "米蘭"], region: "義大利", category: "transport", currency: "EUR",
    groupName: "Interrail Italy Pass", passName: "8 日（1 個月內任選）", summary: "Trenitalia 全國火車；Frecce 高鐵另付訂位費 €10～13；不含 Italo、Leonardo Express、Malpensa Express。1 個月內任選 8 天。",
    variantOf: { key: "ir_italy_3", price: 292, validity: { type: "flexible_days", days: 8, withinDays: 30 } } },
  ir_spain_3: { file: "interrail-spain-3.ts", exportName: "IR_ES_3", id: "pass_RAIL_IR_ES3", cities: ["巴塞隆納", "馬德里"], region: "西班牙", category: "transport", currency: "EUR",
    groupName: "Interrail Spain Pass", passName: "3 日（1 個月內任選）", summary: "RENFE、iryo 全國火車；AVE 等另付訂位費 €4～10。1 個月內任選 3 天。" },
  ir_spain_4: { file: "interrail-spain-4.ts", exportName: "IR_ES_4", id: "pass_RAIL_IR_ES4", cities: ["巴塞隆納", "馬德里"], region: "西班牙", category: "transport", currency: "EUR",
    groupName: "Interrail Spain Pass", passName: "4 日（1 個月內任選）", summary: "RENFE、iryo 全國火車；AVE 等另付訂位費 €4～10。1 個月內任選 4 天。",
    variantOf: { key: "ir_spain_3", price: 223, validity: { type: "flexible_days", days: 4, withinDays: 30 } } },
  ir_spain_5: { file: "interrail-spain-5.ts", exportName: "IR_ES_5", id: "pass_RAIL_IR_ES5", cities: ["巴塞隆納", "馬德里"], region: "西班牙", category: "transport", currency: "EUR",
    groupName: "Interrail Spain Pass", passName: "5 日（1 個月內任選）", summary: "RENFE、iryo 全國火車；AVE 等另付訂位費 €4～10。1 個月內任選 5 天。",
    variantOf: { key: "ir_spain_3", price: 250, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_spain_6: { file: "interrail-spain-6.ts", exportName: "IR_ES_6", id: "pass_RAIL_IR_ES6", cities: ["巴塞隆納", "馬德里"], region: "西班牙", category: "transport", currency: "EUR",
    groupName: "Interrail Spain Pass", passName: "6 日（1 個月內任選）", summary: "RENFE、iryo 全國火車；AVE 等另付訂位費 €4～10。1 個月內任選 6 天。",
    variantOf: { key: "ir_spain_3", price: 274, validity: { type: "flexible_days", days: 6, withinDays: 30 } } },
  ir_spain_8: { file: "interrail-spain-8.ts", exportName: "IR_ES_8", id: "pass_RAIL_IR_ES8", cities: ["巴塞隆納", "馬德里"], region: "西班牙", category: "transport", currency: "EUR",
    groupName: "Interrail Spain Pass", passName: "8 日（1 個月內任選）", summary: "RENFE、iryo 全國火車；AVE 等另付訂位費 €4～10。1 個月內任選 8 天。",
    variantOf: { key: "ir_spain_3", price: 318, validity: { type: "flexible_days", days: 8, withinDays: 30 } } },
  ir_global_4: { file: "interrail-global-4.ts", exportName: "IR_GL_4", id: "pass_RAIL_IR_GL4", cities: ["維也納", "阿姆斯特丹", "布拉格", "巴黎", "慕尼黑", "柏林", "布達佩斯", "羅馬", "巴塞隆納", "倫敦", "蘇黎世"], region: "歐洲 33 國", category: "transport", currency: "EUR",
    groupName: "Interrail Global Pass", passName: "4 日（1 個月內任選）", summary: "歐洲 33 國參與業者的火車（英國、瑞士也含）；高速、夜車另付訂位費。" },
  ir_global_5: { file: "interrail-global-5.ts", exportName: "IR_GL_5", id: "pass_RAIL_IR_GL5", cities: ["維也納", "阿姆斯特丹", "布拉格", "巴黎", "慕尼黑", "柏林", "布達佩斯", "羅馬", "巴塞隆納", "倫敦", "蘇黎世"], region: "歐洲 33 國", category: "transport", currency: "EUR",
    groupName: "Interrail Global Pass", passName: "5 日（1 個月內任選）", summary: "歐洲 33 國參與業者的火車（英國、瑞士也含）；高速、夜車另付訂位費。",
    variantOf: { key: "ir_global_4", price: 318, validity: { type: "flexible_days", days: 5, withinDays: 30 } } },
  ir_global_7: { file: "interrail-global-7.ts", exportName: "IR_GL_7", id: "pass_RAIL_IR_GL7", cities: ["維也納", "阿姆斯特丹", "布拉格", "巴黎", "慕尼黑", "柏林", "布達佩斯", "羅馬", "巴塞隆納", "倫敦", "蘇黎世"], region: "歐洲 33 國", category: "transport", currency: "EUR",
    groupName: "Interrail Global Pass", passName: "7 日（1 個月內任選）", summary: "歐洲 33 國參與業者的火車（英國、瑞士也含）；高速、夜車另付訂位費。",
    variantOf: { key: "ir_global_4", price: 381, validity: { type: "flexible_days", days: 7, withinDays: 30 } } },
  ir_global_15c: { file: "interrail-global-15c.ts", exportName: "IR_GL_15C", id: "pass_RAIL_IR_GL15C", cities: ["維也納", "阿姆斯特丹", "布拉格", "巴黎", "慕尼黑", "柏林", "布達佩斯", "羅馬", "巴塞隆納", "倫敦", "蘇黎世"], region: "歐洲 33 國", category: "transport", currency: "EUR",
    groupName: "Interrail Global Pass", passName: "連續 15 日", summary: "歐洲 33 國參與業者的火車（英國、瑞士也含）；高速、夜車另付訂位費。",
    variantOf: { key: "ir_global_4", price: 476, validity: { type: "consecutive_days", days: 15 } } },
};

// ───────── 欄位：怎麼比、怎麼顯示 ─────────

const norm = (s: unknown) => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").toLowerCase();
const sorted = (xs: string[]) => [...xs].sort();

type Item = {
  key: string;
  label: string;
  money: boolean;
  /** 不管兩次一不一致都要給人看 */
  alwaysReview: boolean;
  get: (raw: any) => any;
  set: (raw: any, value: any) => void;
  /** 比對用：只留有意義的部分（說明文字每次措辭不同，不比） */
  canon: (v: any) => string;
  show: (v: any) => string[];
  /** 給確認的人看：這欄是什麼、要確認什麼 */
  hint: string;
};

const MODE = { subway: "地鐵", rail: "鐵路", bus: "巴士", tram: "路面電車", monorail: "單軌", ferry: "渡輪", ropeway: "纜車" } as Record<string, string>;
const scopeText = (s: any) =>
  s?.kind === "all_lines" ? "全線"
  : s?.kind === "listed_lines" ? `只有這些路線：${(s.lines ?? []).map((l: any) => l.nameInTerms).join("、")}`
  : s?.kind === "listed_stations" ? `車站清單 ${(s.stations ?? []).length} 站${s.incomplete ? "（不完整）" : "（完整）"}：${(s.stations ?? []).map((x: any) => x.nameInTerms).join("、")}`
  : s?.kind === "map_area" ? `依範圍判斷（${s.note ?? ""}）`
  : s?.kind === "geo_area" ? `地理範圍 ${(s.areas ?? []).join("、")}${s.exceptAreas?.length ? `，不含 ${s.exceptAreas.join("、")}` : ""}（${s.note ?? ""}）`
  : JSON.stringify(s);
const CERTAINTY = { stated: "寫清楚", unclear: "沒寫清楚", conflicting: "來源衝突" } as Record<string, string>;
const offerText = (o: any) =>
  o?.kind === "percent" ? `折 ${o.value}%` : o?.kind === "amount" ? `折抵 ${o.value}` : o?.kind === "gift" ? `贈品：${o.text}` : `其他：${o?.text ?? ""}`;

const REFUND: Record<string, string> = { refundable: "可以退", not_after_activation: "開通後不能退", non_refundable: "不能退" };
const CHANNEL: Record<string, string> = { official_site: "官網", official_app: "官方 App", counter: "窗口", ticket_machine: "售票機", authorized_agent: "代理商", official_info: "官方說明頁" };
const OBTAIN: Record<string, string> = { digital: "手機 QR 碼直接用", exchange_required: "要到窗口換票", physical: "當場拿到實體票", card_then_charge: "要先買實體卡再儲值" };

export const ITEMS: Item[] = [
  { key: "price", label: "售價", hint: "大人一張的票價。", money: true, alwaysReview: false,
    get: r => r.price, set: (r, v) => { r.price = v; }, canon: v => JSON.stringify(v), show: v => [String(v ?? "（沒填）")] },
  { key: "validity", label: "效期", hint: "票可以用多久。注意「當天到末班車」和「24 小時」不一樣。", money: true, alwaysReview: false,
    get: r => r.validity, set: (r, v) => { r.validity = v; }, canon: v => JSON.stringify(v),
    show: v => [(v?.type === "continuous_hours" ? `啟用後 ${v.hours} 小時` : v?.type === "calendar_days" ? `${v.days} 個日曆日` : v?.type === "consecutive_days" ? `連續 ${v.days} 天` : v?.type === "flexible_days" ? `${v.withinDays} 天內任選 ${v.days} 天` : JSON.stringify(v))
      + (v?.lastDate ? `，最晚到 ${v.lastDate}` : "")] },
  { key: "startTrigger", label: "起算方式", hint: "從哪一天開始算效期。", money: true, alwaysReview: false,
    get: r => r.startTrigger, set: (r, v) => { r.startTrigger = v; }, canon: v => String(v),
    show: v => [({ first_use: "第一次使用時開始算", specified_date: "買的時候指定日期", purchase: "購買或儲值那天" } as Record<string, string>)[v] ?? "（沒填）"] },
  // 2026-11-30（Camilla 選甲）：讀條款也讀「哪幾天能用」。ドニチカキップ 只限週末假日，沒讀到的話引擎會當成每天能用（過度樂觀）
  { key: "usableOn", label: "可用日", hint: "只有特定日子才能用（例：只限週末、假日）。沒填代表每天都能用。", money: true, alwaysReview: false,
    get: r => r.usableOn, set: (r, v) => { if (v === undefined) delete r.usableOn; else r.usableOn = v; }, canon: v => JSON.stringify(v ?? null),
    show: v => [v ? [
      v.weekdays?.length ? `週${v.weekdays.map((d: number) => "日一二三四五六"[d]).join("、")}` : "",
      v.holidays ? "國定假日" : "",
      ...(v.extraDateRanges ?? []).map((x: any) => `${x.start}～${x.end}`),
    ].filter(Boolean).join("、") : "每天"] },
  { key: "coverage", label: "涵蓋設施（票價已包含）", hint: "買了票就能免費進去的設施。只是出示票券打折、送東西的不算，那些在第二段的「折扣與優惠」。", money: true, alwaysReview: false,
    get: r => r.coverage ?? [], set: (r, v) => { r.coverage = v; },
    canon: v => JSON.stringify(sorted((v ?? []).map((c: any) => `${c.mode}|${c.discount ? `${c.discount.kind}:${c.discount.value}` : ""}|${c.quota ?? ""}|${norm(c.quotaGroup)}|${norm(c.quotaSlot)}|${norm(c.nameInTerms)}`))),
    show: v => (v ?? []).length ? v.map((c: any) => `${c.nameInTerms}｜${c.mode === "quota" ? `${c.quotaGroup ? `${c.quotaGroup} 組` : ""}任選 ${c.quota}${c.quotaSlot ? `（第 ${c.quotaSlot} 項，多選一）` : ""}` : c.mode === "discount" ? (c.discount?.kind === "percent" ? `折 ${c.discount.value}%` : `折抵 ${c.discount?.value}`) : "免費"}${(c.conditions ?? []).length ? `｜${c.conditions.map((k: any) => k.text ?? k.note ?? k.kind).join("、")}` : ""}`) : ["沒有"] },
  { key: "rules", label: "交通規則", hint: "這張票可以搭哪些交通工具、哪些範圍。", money: true, alwaysReview: false,
    get: r => r.transportCoverage?.rules ?? [], set: (r, v) => { r.transportCoverage = { ...(r.transportCoverage ?? {}), rules: v }; },
    canon: v => JSON.stringify(sorted((v ?? []).map((x: any) => JSON.stringify({
      ops: sorted((x.operators ?? []).map((o: any) => norm(o.nameInTerms))), modes: sorted(x.modes ?? []),
      scope: x.scope?.kind, label: x.scope?.label ?? null, incomplete: !!x.scope?.incomplete,
      list: sorted([...(x.scope?.lines ?? []), ...(x.scope?.stations ?? [])].map((l: any) => norm(l.nameInTerms))),
      certainty: x.certainty ?? "stated",
      maxRides: x.maxRides ?? null,
      discount: x.discount?.value ?? null,
    })))),
    show: v => (v ?? []).length ? v.map((x: any) =>
      `業者：${(x.operators ?? []).map((o: any) => o.nameInTerms).join("、") || "（不限）"}｜${(x.modes ?? []).map((m: string) => MODE[m] ?? m).join("、")}｜${scopeText(x.scope)}｜${CERTAINTY[x.certainty ?? "stated"]}${x.certaintyNote ? `：${x.certaintyNote}` : ""}${x.maxRides ? `｜限搭 ${x.maxRides} 次` : ""}${x.discount ? `｜不是免費，打掉 ${x.discount.value}%（例：半價＝打掉 50%）` : ""}`) : ["不含交通"] },
  { key: "exclusions", label: "交通排除", hint: "條款寫明「不能搭」或「要補錢」的路線（例如氣候同行卡排除新盆唐線）。要確認：條款裡有沒有這種路線、AI 有沒有漏。漏掉的話，網站會把要付錢的路段算成免費。", money: true, alwaysReview: true,
    get: r => r.transportCoverage?.exclusions ?? [], set: (r, v) => { r.transportCoverage = { ...(r.transportCoverage ?? {}), exclusions: v }; },
    canon: v => JSON.stringify(sorted((v ?? []).map((e: any) => `${e.kind}|${norm(e.nameInTerms)}`))),
    show: v => (v ?? []).length ? v.map((e: any) => `${e.nameInTerms}${e.kind === "surcharge" ? "（要補費）" : ""}${e.note ? `｜${e.note}` : ""}`) : ["沒有"] },
  { key: "perks", label: "折扣與優惠", hint: "出示票券才有的折扣或贈品，不算進比價，只顯示給使用者看。要確認：店家有沒有漏、折扣或贈品對不對。", money: false, alwaysReview: true,
    get: r => r.perks ?? [], set: (r, v) => { r.perks = v; },
    canon: v => JSON.stringify(sorted((v ?? []).map((k: any) => `${norm(k.nameInTerms)}|${k.offer?.kind}|${k.offer?.value ?? ""}`))),
    show: v => (v ?? []).length ? v.map((k: any) => `${k.nameInTerms}｜${offerText(k.offer)}${k.note ? `｜${k.note}` : ""}`) : ["沒有"] },
  { key: "purchaseNotes", label: "購買須知", hint: "誰可以買、怎麼付錢、買了多久內要開始用。要確認：有沒有漏掉重要限制。沒填代表條款沒寫。", money: false, alwaysReview: true,
    get: r => r.purchaseNotes, set: (r, v) => { if (v === undefined) delete r.purchaseNotes; else r.purchaseNotes = v; },
    canon: v => JSON.stringify({ e: v?.eligibility ?? null, p: sorted(v?.paymentMethods ?? []), d: v?.activationDeadline ?? null,
      c: v?.cardRestriction ? (v.cardRestriction.certainty ?? "stated") : null, r: v?.refund?.kind ?? null }),
    show: v => v ? [
      `購買資格：${v.eligibility === undefined ? "（沒填）" : JSON.stringify(v.eligibility)}`,
      `付款方式：${(v.paymentMethods ?? []).join("、") || "（沒填）"}`,
      `只收當地發行的卡：${v.cardRestriction ? `是（${CERTAINTY[v.cardRestriction.certainty ?? "stated"]}）${v.cardRestriction.note ? `｜${v.cardRestriction.note}` : ""}` : "（沒填）"}`,
      `退票：${v.refund ? `${REFUND[v.refund.kind] ?? v.refund.kind}${v.refund.note ? `｜${v.refund.note}` : ""}` : "（沒填）"}`,
      `啟用期限：${v.activationDeadline ? JSON.stringify(v.activationDeadline) : "（沒填）"}`,
      `附註：${v.note ?? "（沒有）"}`,
    ] : ["（沒填）"] },
  { key: "purchaseChannels", label: "購買管道", hint: "在哪裡買、買到的是什麼（手機 QR 碼、要換票、要先買實體卡）。要確認：管道有沒有漏、取得方式對不對。連結不在官方網域、官方檔案裡也沒出現的，會自動拿掉（決定 37）。", money: false, alwaysReview: true,
    get: r => r.purchaseChannels ?? [], set: (r, v) => { r.purchaseChannels = v; },
    canon: v => JSON.stringify(sorted((v ?? []).map((c: any) => `${c.kind}|${norm(c.name)}|${c.obtain ?? ""}|${c.deviceRestriction ? 1 : 0}`))),
    show: v => (v ?? []).length ? v.map((c: any) =>
      `${CHANNEL[c.kind] ?? c.kind}：${c.name}｜${c.obtain ? OBTAIN[c.obtain] ?? c.obtain : "取得方式沒寫"}${c.deviceRestriction ? `｜裝置限制：${c.deviceRestriction}` : ""}${c.url ? `｜${c.url}` : ""}${c.note ? `｜${c.note}` : ""}`) : ["（沒寫）"] },
  { key: "sources", label: "頁面更新日期", hint: "條款頁面自己標示的資料日期，讓使用者知道資料多舊。要確認：日期對不對。", money: false, alwaysReview: true,
    get: r => r.sources ?? [], set: (r, v) => { r.sources = v; },
    canon: v => JSON.stringify(sorted((v ?? []).filter((s: any) => s.source_updated_at).map((s: any) => `${s.id}|${s.source_updated_at}`))),
    show: v => { const d = (v ?? []).filter((s: any) => s.source_updated_at); return d.length ? d.map((s: any) => `${s.id}：${s.source_updated_at}`) : ["都沒有標"]; } },
];

/** 這個欄位的引文（最多 3 句，給人對照原文） */
function quotes(item: Item, raw: any): string[] {
  const v = item.get(raw);
  const ev: any[] = Array.isArray(v) ? v.flatMap((x: any) => x?.evidence ?? []) : v?.evidence ?? raw.fieldEvidence?.[item.key] ?? [];
  return ev.slice(0, 3).map(e => `${e.sourceId}「${String(e.quote).replace(/\n/g, " ")}」`);
}

// ───────── read：讀兩次、產生確認清單 ─────────

async function read(key: string) {
  requireEnv();
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const dir = join(runsDir, `pipeline-${key}-${stamp}`);
  mkdirSync(dir, { recursive: true });
  const reads = [];
  for (const tag of ["1", "2"]) {
    console.log(`第 ${tag} 次讀取…`);
    const r = await readTicket(key, 2);
    writeFileSync(join(dir, `read-${tag}.json`), JSON.stringify({ ...r, model: MODEL }, null, 2));
    console.log(r.error ? `  重寫 ${r.attempts.length - 1} 次後仍不合格：${r.error}` : `  完成${r.attempts.length > 1 ? `（重寫 ${r.attempts.length - 1} 次後合格）` : ""}`);
    reads.push(r);
  }
  // 2026-11-26 起不用人工勾選的確認清單，讀完直接跑程式檢查（下一步 verify）
  check(key, dir);
}

/** 從存好的兩次讀取產生確認清單（改清單格式時可以重產，不用重讀、不花錢） */
function writeSheet(key: string, dir: string) {
  const ok = ["1", "2"].map(t => JSON.parse(readFileSync(join(dir, `read-${t}.json`), "utf8"))).filter(r => !r.error);
  if (!ok.length) {
    console.log("\n兩次都不合格，這張票要人工處理。原始輸出在", dir);
    return;
  }
  // 連結檢查先做（決定 37），清單上看到的就是會上線的
  const checked = ok.map(r => checkChannelUrls(key, r.parsed));
  const [a, b] = [checked[0].raw, checked[1]?.raw];
  const single = !b;
  const removed = [...new Set(checked.flatMap(c => c.removed))];

  const out: string[] = [
    `# 確認清單：${TICKETS[key].name}`, ``,
    `批次：\`${dir.replace(ROOT + "/", "")}\`　模型：${MODEL}`, ``,
    ...(single ? [`⚠️ 只有一次讀取合格，沒辦法比對，所有欄位都列出來。`, ``] : []),
    `AI 把這張票的官方條款讀了兩次。這份清單只列出要你看的地方：每一項有「這是什麼」、AI 讀到的內容、原文，請對照原文勾一個。`,
    `**第一段勾完才能上線**；第二段可以之後再勾，沒勾之前網站會標「AI 讀取，未經人工確認」。`,
    `勾完跟 Claude 說，或執行 \`npm run extract:pipeline -- approve ${key}\`。`, ``,
    ...(() => {
      const issues = guardRead(key, a?.price, b?.price);
      if (!issues.length) return [];
      const changed = issues.some(i => i.reason.includes("改正公告"));
      return [`🛑 **資料守門擋下**（會讓錢算錯，處理好才能上線）：`, ...issues.map(i => `- ${i.reason}`), ``,
        ...(changed ? [`價格變動大：請到官網找改正公告，找到就勾下面並貼網址；找不到就不能照新價格上線。`, ``, `- [ ] ${ANNOUNCEMENT}`, `公告網址：`, ``] : [])];
    })(),
    ...(removed.length ? [`⚠️ **拿掉的購買連結**（不是 https，或不在官方網域、官方檔案裡也沒出現；管道名稱保留）：`, ...removed.map(r => `- ${r}`), ``] : []),
  ];
  const auto: string[] = [];
  for (const money of [true, false]) {
    out.push(money ? `## 一、影響金額（上線前必須確認）` : `## 二、只顯示（可以之後再確認）`, ``);
    for (const item of ITEMS.filter(i => i.money === money)) {
      const same = !single && item.canon(item.get(a)) === item.canon(item.get(b));
      if (same && !item.alwaysReview) { auto.push(`- **${item.label}**：${item.show(item.get(a)).join("；")}`); continue; }
      out.push(`### ${item.label}`, ``, `**這是什麼**：${item.hint}`, ``);
      if (single || same) {
        out.push(single ? `只有一次：` : `兩次一致：`, ...item.show(item.get(a)).map(l => `- ${l}`), ``);
        const q = quotes(item, a);
        if (q.length) out.push(`原文：`, ...q.map(x => `> ${x}`), ``);
        out.push(`- [ ] 正確`, `- [ ] 不對`, ``);
      } else {
        for (const [n, r] of [[1, a], [2, b]] as const) {
          out.push(`第 ${n} 次：`, ...item.show(item.get(r)).map(l => `- ${l}`), ``);
          const q = quotes(item, r);
          if (q.length) out.push(`原文：`, ...q.map(x => `> ${x}`), ``);
        }
        out.push(`- [ ] 用第 1 次`, `- [ ] 用第 2 次`, `- [ ] 兩次都不對`, ``);
      }
    }
    if (money && auto.length) out.push(`**不用確認**（兩次讀到的一樣，自動通過；列出來讓你知道 AI 讀到什麼）：`, ``, ...auto, ``);
  }
  mkdirSync(REVIEW_DIR, { recursive: true });
  const sheet = join(REVIEW_DIR, `【確認】${TICKETS[key].name}.md`);
  writeFileSync(sheet, out.join("\n"));
  writeFileSync(join(dir, "確認清單.md"), out.join("\n"));
  console.log(`\n確認清單：${sheet}`);
}

// ───────── check：程式自動檢查，每一條規則（2026-11-26 取代人工確認）─────────

/** 跑程式檢查，產生檢查結果（不花錢）。通過的直接算進排名；沒通過的之後轉成中文是非題 */
function check(key: string, dir: string) {
  const ok = ["1", "2"].map(t => JSON.parse(readFileSync(join(dir, `read-${t}.json`), "utf8"))).filter(r => !r.error);
  if (!ok.length) { console.log("兩次都不合格，原始輸出在", dir); return; }
  const units = checkUnits(ok[0].parsed, ok[1]?.parsed, sourceTexts(key), ITEMS, TICKETS[key].name);
  const pass = units.filter(u => u.passed), fail = units.filter(u => !u.passed);
  const out = [
    `# 檢查結果：${TICKETS[key].name}`, ``,
    `批次：\`${dir.replace(ROOT + "/", "")}\`　模型：${MODEL}`, ``,
    `可靠度靠程式檢查與附原文，不靠人工勾選（PRD 4.2，2026-11-26）。這份**不用勾**，只是讓你知道結果。`, ``,
    `程式檢查四項：①讀兩次一致　②有附原文、原文真的在官方頁裡　③金額與天數的數字在原文找得到　④條款寫清楚`, ``,
    `## 通過：直接算進排名（${pass.length} 條）`, ``,
    ...pass.map(u => `- **${u.label}**：${u.text}`), ``,
    `## 沒通過：之後轉成中文是非題（${fail.length} 條）`, ``,
    `問題還沒產生（第二階段要用 AI 核對與出題）。沒人回答之前，這幾條當「不確定」：涉及的路段顯示「可能再省」，不影響同一張票的其他規則。`, ``,
    ...fail.flatMap(u => [`### ${u.label}：${u.text.slice(0, 80)}`, ``, ...u.reasons.map(r => `- ${r}`),
      ...(u.evidence.length ? [``, `原文：`, ...u.evidence.slice(0, 2).map(e => `> ${e.sourceId}「${String(e.quote).replace(/\n/g, " ")}」`)] : []), ``]),
  ];
  mkdirSync(REVIEW_DIR, { recursive: true });
  const sheet = join(REVIEW_DIR, `【檢查】${TICKETS[key].name}.md`);
  writeFileSync(sheet, out.join("\n"));
  writeFileSync(join(dir, "units.json"), JSON.stringify(units, null, 2));
  console.log(`${TICKETS[key].name}：通過 ${pass.length}、沒通過 ${fail.length} → ${sheet.replace(REVIEW_DIR + "/", "")}`);
}

// ───────── verify：第二階段，AI 核對每一條規則＋沒通過的轉成中文是非題 ─────────

/**
 * 一張票一次請求：把官方檔案和所有規則一起給 AI，逐條問「原文支持這條嗎」。
 * 程式檢查或 AI 核對沒通過的，請 AI 改寫成旅客看得懂的中文是非題（具體的路段或設施＋中文翻譯的原文）。
 */
async function verify(key: string, dir: string) {
  requireEnv();
  const unitsFile = join(dir, "units.json");
  if (!existsSync(unitsFile)) check(key, dir);
  const units: any[] = JSON.parse(readFileSync(unitsFile, "utf8"));
  const list = units.map((u, i) => [
    `#${i}　${u.label}：${u.text}`,
    ...(u.evidence ?? []).slice(0, 3).map((e: any) => `   引文 ${e.sourceId}：「${String(e.quote).replace(/\n/g, " ")}」`),
    ...(u.passed ? [] : [`   程式檢查沒通過：${u.reasons.join("；")}`]),
  ].join("\n")).join("\n");
  const prompt = `你是票券條款的核對員。上面附上「${TICKETS[key].name}」的官方檔案。下面是另一個 AI 從這些檔案讀出來的規則，每條有編號。

只根據檔案核對，不要用檔案以外的知識。逐條判斷：
- supported："yes"＝檔案明確支持這條（內容、範圍、交通工具都對）；"no"＝檔案寫的跟這條不一樣（例如條款寫不能搭巴士，這條卻包含巴士）；"unclear"＝檔案沒寫清楚，無法判斷
- why：一句繁體中文說明理由，引用檔案的關鍵字
- 只有 supported 不是 "yes"，或這條標了「程式檢查沒通過」時，才寫 question：給不懂日文、英文的旅客回答的繁體中文是非題。要具體（舉一段真實會搭的路段或一個設施，例如「從函館站搭 JR 到大沼公園站，用這張票要不要另外付錢？」），附上原文的中文翻譯。題目一定要問成「要不要另外付錢」（交通）或「包不包含」（設施），讓選項對得上；不要問「是否有效」「是否作廢」。「另外付錢」包含補差額與重新買票。options 固定是 ["要另外付錢","不用另外付錢","看不出來"]（設施類改成 ["包含","不包含","看不出來"]）。交通規則寫「不是免費，打掉 N%」的（契約 v3.22 打折），問「用這張票搭這段是不是打掉 N%（不是免費）」，options 改成 ["折扣對","折扣不對","看不出來"]；判斷 supported 時看的是「打折」對不對，不是「免費」

規則：
${list}

只輸出 JSON：{"results":[{"id":編號,"supported":"yes"|"no"|"unclear","why":"…","question":{"text":"…","quoteZh":"原文的中文翻譯","options":["…"]}}]}（不需要 question 的就省略）`;
  // --reuse：重跑程式檢查後，沿用上次存下的 AI 核對結果（規則一樣、順序一樣），不再花錢
  const saved = join(dir, "verify.json");
  let r: { keyTier?: string; usage?: any };
  let res: any[];
  if (process.argv.includes("--reuse") && existsSync(saved)) {
    const v = JSON.parse(readFileSync(saved, "utf8"));
    if (v.count !== undefined && v.count !== units.length) throw new Error("規則數量跟上次核對時不同，不能沿用，要重新核對");
    r = { keyTier: "沿用上次" }; res = v.results;
    console.log(`沿用上次的 AI 核對（${units.length} 條）`);
  } else {
    console.log(`核對 ${units.length} 條…`);
    const g = await callAI([{ role: "user", parts: [...fileParts(TICKETS[key]), { text: prompt }] }]);
    r = g; res = JSON.parse(g.text).results as any[];
    writeFileSync(saved, JSON.stringify({ model: MODEL, usage: g.usage, keyTier: g.keyTier, count: units.length, results: res }, null, 2));
  }
  for (const [i, u] of units.entries()) {
    const v = res.find(x => x.id === i);
    u.ai = v ?? { supported: "unclear", why: "AI 沒回這條" };
    u.final = finalOf(u, u.ai.supported);
  }
  writeFileSync(unitsFile, JSON.stringify(units, null, 2));
  const ok = units.filter(u => u.final === "算進排名"), q = units.filter(u => u.final !== "算進排名");
  const out = [
    `# 檢查結果：${TICKETS[key].name}`, ``,
    `批次：\`${dir.replace(ROOT + "/", "")}\`　模型：${MODEL}`, ``,
    `可靠度靠程式檢查＋AI 核對＋附原文，不靠人工勾選（PRD 4.2，2026-11-26）。`, ``,
    `## 算進排名（程式檢查與 AI 核對都通過，${ok.length} 條）`, ``,
    ...ok.map(u => `- **${u.label}**：${u.text}`), ``,
    `## 不確定，待回答（${q.length} 條）`, ``,
    `沒人回答之前，這幾條當「不確定」：涉及的路段顯示「可能再省」，不影響同一張票的其他規則。知道答案就勾一個；不知道就不用勾。`, ``,
    ...q.flatMap(u => [
      `### ${u.label}：${u.text.slice(0, 80)}`, ``,
      ...(u.passed ? [] : [`- 程式檢查：${u.reasons.join("；")}`]),
      `- AI 核對：${({ yes: "原文支持", no: "原文不支持", unclear: "原文沒寫清楚" } as any)[u.ai.supported] ?? u.ai.supported}。${u.ai.why ?? ""}`, ``,
      ...(u.ai.question ? [`**${u.ai.question.text}**`, ``, `原文（中譯）：${u.ai.question.quoteZh ?? ""}`, ``, ...(u.ai.question.options ?? []).map((o: string) => `- [ ] ${o}`)] : []), ``,
    ]),
  ];
  writeFileSync(join(REVIEW_DIR, `【檢查】${TICKETS[key].name}.md`), out.join("\n"));
  console.log(`${TICKETS[key].name}：算進排名 ${ok.length}、待回答 ${q.length}（${r.keyTier ?? ""}）`);
}

// ───────── suggest：AI 依是非題回答提出「規則要怎麼改」（取代 Claude 手寫 overrides，2026-11-26）─────────

/**
 * 是非題只問一個例子，答案要變成規則的修改要判斷（例：「一般巴士要補錢」→ 拿掉巴士，不是整條標不確定）。
 * 一張票一次請求：把有回答（不含「看不出來」）的規則、題目、答案、原文給 AI，輸出跟 overrides/<票>.json 同格式，
 * 存成 overrides/<票>.ai.json。publish 先用人寫的 overrides，沒有才用 AI 的。
 */
async function suggest(key: string, dir: string) {
  requireEnv();
  const units: any[] = JSON.parse(readFileSync(join(dir, "units.json"), "utf8"));
  const sheet = readFileSync(join(REVIEW_DIR, `【檢查】${TICKETS[key].name}.md`), "utf8");
  const blocks = sheet.split(/^### /m).slice(1).map(b => [...b.matchAll(/^- \[[xX]\] (.+?)(?:\s+✅.*)?$/gm)].map(m => m[1].trim())[0]);
  const pending = units.filter(u => u.final !== "算進排名");
  pending.forEach((u, i) => { u.answer = blocks[i]; });
  const answered = pending.filter(u => u.answer && u.answer !== "看不出來" && u.field === "rules");
  if (!answered.length) { console.log("沒有需要改規則的回答"); return; }
  const list = answered.map((u, i) => [
    `#${i}　規則（JSON）：${JSON.stringify({ operators: u.value.operators, modes: u.value.modes, scope: u.value.scope, certainty: u.value.certainty })}`,
    `   顯示：${u.text}`,
    `   題目：${u.ai?.question?.text ?? ""}　旅客回答：${u.answer}`,
    ...(u.evidence ?? []).slice(0, 2).map((e: any) => `   原文 ${e.sourceId}：「${String(e.quote).replace(/\n/g, " ")}」`),
    `   AI 核對意見：${u.ai?.why ?? ""}`,
  ].join("\n")).join("\n");
  // 2026-11-30：drop 要看「另一條已確認的規則」有沒有涵蓋，所以把已確認的交通規則也給 AI 看（沒給的話它無從判斷，只會 keep 或 unclear）
  const confirmed = units.filter(u => u.final === "算進排名" && u.field === "rules").map(u => `- ${u.text}`).join("\n") || "（沒有）";
  const prompt = `下面是從「${TICKETS[key].name}」條款讀出的交通規則。每條規則問了旅客一個具體例子的是非題，旅客回答了。
請根據回答與上面的官方檔案，決定每條規則怎麼改。只根據檔案與回答，不要用其他知識。

可用的 action：
- "keep"：回答跟規則一致，照用
- "drop"：回答顯示這條規則多餘或錯誤，而且回答的情況已經由「另一條已確認的規則」涵蓋（例如：這條說只限某路線，但另一條已確認同業者全部路線都能搭），整條拿掉
- "unclear"：回答顯示規則有問題，但不知道怎麼改，整條標不確定
- "replace"：只改規則的一部分，set 只能有 modes（可選 subway、rail、bus、tram、monorail、ferry、ropeway）或 certainty（"stated"）
- "addStations"：車站清單補上回答確認的車站，stations 是 [{"nameInTerms":"當地語言站名"}]；可加 aliases（{"英文站名":["當地語言站名"]}）把清單上英文站名對到當地語言；可加 set:{"certainty":"stated"}

已確認、照用的規則（不用改，只用來判斷要不要 drop）：
${confirmed}

規則：
${list}

只輸出 JSON：{"rules":[{"id":編號,"action":"…","set":{…},"stations":[…],"aliases":{…},"why":"一句繁體中文理由"}]}（用不到的欄位省略）`;
  console.log(`依回答提出修改：${answered.length} 條…`);
  const r = await callAI([{ role: "user", parts: [...fileParts(TICKETS[key]), { text: prompt }] }]);
  const res = JSON.parse(r.text).rules as any[];
  const ALLOWED = new Set(["keep", "drop", "unclear", "replace", "addStations"]);
  const rules = res.filter(x => answered[x.id] && ALLOWED.has(x.action)).map(x => {
    const set = x.set ? Object.fromEntries(Object.entries(x.set).filter(([k]) => k === "modes" || k === "certainty")) : undefined;
    // 2026-11-30：match 用整條規則的文字。只取前兩段（業者｜交通工具）會連同一業者「已確認」的規則一起配到（定鐵：全線那條差點被 drop）
    return { match: answered[x.id].text, action: x.action,
      ...(set && Object.keys(set).length ? { set } : {}), ...(x.stations ? { stations: x.stations } : {}), ...(x.aliases ? { aliases: x.aliases } : {}),
      why: `AI 依回答（${answered[x.id].answer}）：${x.why ?? ""}` };
  });
  const out = join(ROOT, "scripts/extract/overrides", `${key}.ai.json`);
  writeFileSync(out, JSON.stringify({ _說明: `AI（${MODEL}）依 Camilla 的是非題回答提出，${new Date().toISOString()}`, usage: r.usage, keyTier: r.keyTier, rules }, null, 2));
  console.log(`寫入 ${out.replace(ROOT + "/", "")}（${r.keyTier ?? ""}）`);
  for (const x of rules) console.log(`  ${x.action}　${x.match}　${x.set ? JSON.stringify(x.set) : ""}${x.stations ? " 加站 " + x.stations.map((s: any) => s.nameInTerms).join("、") : ""}　${x.why.slice(0, 80)}`);
}

// ───────── publish：程式檢查＋AI 核對＋是非題回答 → 組成通票（2026-11-26 取代 approve）─────────

// 2026-11-30 選項從「要補錢」改成「要另外付錢」（Camilla：途中下車是要重買票，不是補錢）；舊題目的答案照樣認
// 「折扣對／折扣不對」：打折的交通規則（v3.22，決定 58）問的是折扣對不對，不是要不要另外付錢
const POSITIVE = ["不用另外付錢", "不用補錢", "包含", "折扣對"], NEGATIVE = ["要另外付錢", "要補錢", "不包含", "折扣不對"];

/**
 * 每一條規則怎麼處理：
 *  - 算進排名（程式檢查＋AI 核對都通過）→ 照用
 *  - 交通規則：回答「不用補錢」→ 照用；其他（要補錢、看不出來、沒回答）→ 標「沒寫清楚」，引擎當不確定（可能再省）
 *  - 交通排除：回答「不用補錢／包含」→ 拿掉；其他 → 照用（多算排除只會讓結果保守，不會讓使用者多花錢）
 *  - 涵蓋設施：只有回答「包含」才用
 *  - 只在第 2 次讀到的：上面判斷結果是「用」才加進去
 * 是非題只問一個例子，有時要改規則的某一部分（例如拿掉巴士），這種由 overrides/<票>.json 指定。
 */
/** 說明欄還有製作筆記就不寫檔（規則 8.24）。先套已經寫好的改寫表：舊的票重新產生時，那些句子早就改過了 */
function assertTravelerText(final: object) {
  const issues = applyTravelerText([PassSchema.parse(final)]).flatMap(makerNoteIssues);
  if (issues.length) throw new Error(`說明欄有 ${issues.length} 句是製作筆記，不能上線。改成旅客看得懂的話，寫進 lib/mock/traveler-text.ts：\n${issues.map(i => `  ${i.field}：${i.text}`).join("\n")}`);
}

function publish(key: string) {
  const cfg = OUTPUT[key];
  if (!cfg) { console.error(`「${key}」還沒有上線設定（pipeline.ts 的 OUTPUT）`); process.exit(1); }
  // 同一頁只差天數與價格的票（瑞士，2026-12-09 Camilla 選甲）：讀條款、檢查清單、規則修改都用代表那張的，只換價格與效期
  const src = cfg.variantOf?.key ?? key;
  const dir = join(runsDir, readdirSync(runsDir).filter(d => d.startsWith(`pipeline-${src}-`)).sort().at(-1)!);
  const units: any[] = JSON.parse(readFileSync(join(dir, "units.json"), "utf8"));
  const reads = ["1", "2"].map(t => JSON.parse(readFileSync(join(dir, `read-${t}.json`), "utf8"))).filter(r => !r.error);
  // 對話中的 Claude 讀的（reader: "conversation"，2026-12-10 決定 66）沒有 AI 核對這一步：
  // 程式檢查全部通過的規則算進排名，檢查方式標 autocheck+session_read；有任何一條沒通過就不 publish（沒有是非題可以問）
  const sessionRead = reads[0]?.reader === "conversation";
  if (sessionRead) {
    // 沒通過檢查但可以照樣上線的四種情況，合在 tolerate.ts 的 publishTolerates（程式審查 中7，2026-12-12）：
    // 讀的人已標沒寫清楚或站表不完整的交通規則與除外、只卡在「寫清楚」這一關的衝突規則、人看過確認的欄位、起算方式留空
    const failed = units.filter(u => !publishTolerates(u, cfg.humanConfirmed ?? []));
    if (failed.length) throw new Error(`對話讀的通票有 ${failed.length} 條程式檢查沒通過，不能 publish：${failed.map(u => u.text.slice(0, 30)).join("；")}`);
    for (const u of units) if (u.passed) u.final = "算進排名";
  } else if (!units.every(u => u.final)) throw new Error("還沒跑 AI 核對（verify）");
  const [a] = reads.map(r => r.parsed);
  const sheet = sessionRead ? "" : readFileSync(join(REVIEW_DIR, `【檢查】${TICKETS[src].name}.md`), "utf8");
  // 待回答的區塊照順序對到 final 不是「算進排名」的規則
  const blocks = sheet.split(/^### /m).slice(1).map(b => [...b.matchAll(/^- \[[xX]\] (.+?)(?:\s+✅.*)?$/gm)].map(m => m[1].trim())[0]);
  const pending = units.filter(u => u.final !== "算進排名");
  pending.forEach((u, i) => { u.answer = blocks[i]; });
  // 規則修改用 AI 依回答提出的（suggest，2026-11-27 Camilla 決定不再手寫）；真的要人工改時才放 <票>.json，那個優先
  const ovHuman = join(ROOT, "scripts/extract/overrides", `${src}.json`), ovAi = join(ROOT, "scripts/extract/overrides", `${src}.ai.json`);
  const ovFile = existsSync(ovHuman) ? ovHuman : ovAi;
  const ov: any[] = existsSync(ovFile) ? JSON.parse(readFileSync(ovFile, "utf8")).rules ?? [] : [];
  const aliasDict: Record<string, string[]> = JSON.parse(readFileSync(join(ROOT, "scripts/extract/operator-aliases.json"), "utf8"));

  const result = adoptUnits(a, units);
  const tc = result.transportCoverage ?? { rules: [], exclusions: [] };
  const log: string[] = [];
  const pick = (field: string) => field === "rules" ? (tc.rules ??= []) : field === "exclusions" ? (tc.exclusions ??= []) : (result.coverage ??= []);
  const sameObj = (x: any, y: any) => JSON.stringify(x) === JSON.stringify(y);
  for (const u of units.filter(u => ["rules", "exclusions", "coverage"].includes(u.field))) {
    const list = pick(u.field);
    const inA = list.some((x: any) => sameObj(x, u.value));
    const o = ov.find(x => u.text.startsWith(x.match));
    let action: string;
    if (o) action = o.action;
    else if (u.final === "算進排名") action = "keep";
    // 對話讀的票：站表只列了一部分、其他檢查都過的規則原樣保留（2026-12-11 的做法）。
    // 為什麼：有列出來的站確定能搭，引擎對沒列的站本來就只提示「可能再省」。降成不確定，重新產生時整張票的交通會突然不算錢
    else if (sessionRead && u.field === "rules" && u.value?.certainty === "stated" && u.value?.scope?.incomplete === true
      && u.reasons.every((r: string) => r.startsWith(UNCLEAR_REASON.incompleteStations))) action = "keep";
    else if (u.field === "rules") action = POSITIVE.includes(u.answer) ? "keep" : "unclear";
    else if (u.field === "exclusions") action = POSITIVE.includes(u.answer) ? "drop" : "keep";
    else action = u.answer === "包含" ? "keep" : "drop";
    const idx = list.findIndex((x: any) => sameObj(x, u.value));
    const target = inA ? list[idx] : JSON.parse(JSON.stringify(u.value));
    if (action === "drop") { if (inA) list.splice(idx, 1); log.push(`拿掉：${u.text.slice(0, 50)}`); continue; }
    if (action === "unclear") {
      if (!inA) { log.push(`不加（只有第 2 次、沒確認）：${u.text.slice(0, 50)}`); continue; }
      target.certainty = "unclear";
      // 給旅客看的只說不確定；程式檢查、AI 核對的理由是給我們自己看的，記在製作筆記（決定 139）
      if (!target.certaintyNote) {
        target.certaintyNote = "官網沒寫清楚能不能搭，搭之前請先確認";
        (result.makerNotes ??= []).push({ field: "transportCoverage.rules.certaintyNote", text: `程式檢查或 AI 核對沒通過：${u.ai?.why ?? u.reasons.join("；")}` });
      }
      log.push(`標不確定：${u.text.slice(0, 50)}`);
    }
    if (action === "replace") { Object.assign(target, o.set); log.push(`修正：${u.text.slice(0, 50)} → ${JSON.stringify(o.set)}（${o.why}）`); }
    if (action === "addStations") {
      target.scope.stations.push(...o.stations);
      for (const st of target.scope.stations) if (o.aliases?.[st.nameInTerms]) st.aliases = [...new Set([...(st.aliases ?? []), ...o.aliases[st.nameInTerms]])];
      log.push(`加車站：${o.stations.map((x: any) => x.nameInTerms).join("、")}（${o.why}）`);
      if (o.set) { Object.assign(target, o.set); if (o.set.certainty === "stated") delete target.certaintyNote; }
    }
    if (action === "keep" && !inA) log.push(`加進來（只有第 2 次讀到、已確認）：${u.text.slice(0, 50)}`);
    if (!inA) list.push(target);
  }
  // 排除路線的短名（見 OUTPUT 的 exclusionShortNames）：短名一定要逐字出現在原本的引文裡，才不是自己編的
  for (const [full, shorts] of Object.entries(cfg.exclusionShortNames ?? {})) {
    const ex = (tc.exclusions ?? []).find((e: any) => e.nameInTerms === full);
    if (!ex) throw new Error(`exclusionShortNames：找不到排除「${full}」`);
    for (const short of shorts) {
      if (!ex.evidence?.some((ev: any) => ev.quote.includes(short))) throw new Error(`exclusionShortNames：「${short}」不在「${full}」的引文裡`);
      if (!tc.exclusions.some((e: any) => e.nameInTerms === short)) {
        tc.exclusions.push({ ...ex, nameInTerms: short, note: ex.note ?? full });
        (result.makerNotes ??= []).push({ field: "transportCoverage.exclusions", text: `「${full}」加短名「${short}」：Google 路線名多半只寫短的` });
      }
    }
    log.push(`排除加短名：${full} → ${shorts.join("、")}`);
  }
  // 業者的當地名稱（路線資料用日文）
  for (const r of tc.rules ?? []) for (const op of r.operators ?? [])
    if (aliasDict[op.nameInTerms]) op.aliases = [...new Set([...(op.aliases ?? []), ...aliasDict[op.nameInTerms]])];
  // 車站的當地名稱（2026-11-27：AI 依回答改規則時不會補，改用固定對照表）
  const stationDict: Record<string, string[]> = JSON.parse(readFileSync(join(ROOT, "scripts/extract/station-aliases.json"), "utf8"));
  for (const r of tc.rules ?? []) for (const st of r.scope?.stations ?? [])
    if (stationDict[st.nameInTerms]) st.aliases = [...new Set([...(st.aliases ?? []), ...stationDict[st.nameInTerms]])];
  // 純景點票（釜山 Visit Busan Pass，2026-12-09）沒有任何交通規則：不放 transportCoverage。
  // 為什麼：契約規定有 transportCoverage 就至少一條規則；空的放進去會被當成格式錯，而且會被誤認成交通票
  if ((tc.rules ?? []).length || (tc.exclusions ?? []).length) result.transportCoverage = tc;
  else delete result.transportCoverage;
  // 路線清單寫成範圍（「lines 1-14」「lines 20-28, 31, 151」）時拆成一條一條（2026-12-08）。
  // 為什麼：同一份條款，Salzburg Card 24h 讀成 1、2、3…，48h 讀成「lines 1-14」，名稱比對對不到「25」，48h 卡的公車就全部不算。
  // 只拆「整段都是數字、範圍、逗號」的寫法；「120/121 as far as Elixhausen」這種帶條件的不動
  for (const r of tc.rules ?? []) {
    if (r.scope?.kind !== "listed_lines") continue;
    const out: any[] = [];
    let n = 0;
    for (const l of r.scope.lines) {
      const each = expandLineRange(l.nameInTerms);
      if (!each) { out.push(l); continue; }
      out.push(...each.map(nameInTerms => ({ nameInTerms })));
      n++;
    }
    if (n) { r.scope.lines = out; log.push(`路線範圍拆成一條一條：${(r.operators ?? []).map((o: any) => o.nameInTerms).join("、")}（共 ${out.length} 條）`); }
  }
  if (cfg.allLinesOperators) {
    for (const r of tc.rules ?? []) {
      const ops = (r.operators ?? []).map((o: any) => o.nameInTerms);
      if (r.scope?.kind === "map_area" && ops.length && ops.every((o: string) => cfg.allLinesOperators!.includes(o))) {
        log.push(`${ops.join("、")}：依路線圖（${r.scope.note}）改成全線（pipeline 設定，業者只在範圍內營運）`);
        r.scope = { kind: "all_lines" };
      }
    }
  }
  if (cfg.oncePerPassTexts) {
    let n = 0;
    for (const c of result.coverage ?? []) {
      c.conditions = (c.conditions ?? []).map((k: any) => {
        if (k.kind === "other" && cfg.oncePerPassTexts!.includes(k.text.trim())) { n++; return { kind: "once_per_pass" }; }
        return k;
      });
    }
    if (n) log.push(`「${cfg.oncePerPassTexts.join("／")}」${n} 條換成每處限一次（pipeline 設定，原文一字不差才換）`);
  }
  if (cfg.addOncePerPass) {
    let n = 0;
    for (const c of result.coverage ?? []) {
      c.conditions ??= [];
      if (!c.conditions.some((k: any) => k.kind === "once_per_pass")) { c.conditions.push({ kind: "once_per_pass" }); n++; }
    }
    if (n) log.push(`${n} 個設施補上每處限一次（官網：One admission per attraction）`);
  }
  if (cfg.capPrices) {
    const keys = Object.entries(cfg.capPrices);
    let n = 0;
    for (const c of result.coverage ?? []) {
      const hit = keys.find(([k]) => String(c.nameInTerms).toLowerCase().includes(k.toLowerCase()));
      if (hit) { c.capPrice = hit[1]; n++; }
    }
    log.push(`業者單買價（扣金額上限用）對到 ${n}／${(result.coverage ?? []).length} 個設施（pipeline 設定，官網景點頁）`);
  }
  // 售價、效期、起算、可用日：沒通過就不能上線（這幾個沒有「不確定」可以退）
  // 例外：起算方式第 1 次讀取是空的（條款沒寫）就留空上線（2026-12-09 Camilla 選甲）。
  // 為什麼：引擎算錢不看起算方式（連續 N 天從哪天開始都一樣算），只是顯示用；touristpass.jp 4 張官網頁都沒寫，
  // 為了這一欄擋住整張票、或多花錢補讀不划算。AI 有填值但沒通過的照舊擋，免得把讀錯的值放上去
  const startUnknown = (u: any) => u.field === "startTrigger" && u.value == null;
  if (units.some(startUnknown)) { delete result.startTrigger; log.push("起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）"); }
  // 售價等欄位沒通過、但 Camilla 在確認清單勾了「不用另外付錢」（＝她看過官網確認讀對了）也放行（2026-12-09）。
  // 為什麼：SSNK 效期讀對了（官網寫 7-day），只是 AI 附的原文是另一句，程式找不到數字 7；人看過確認，比程式比對字串可靠
  // 釜山 24H／48H 的起算也是這樣過的：值 first_use 讀對了，是 AI 核對把舊標籤「開始使用那天」當成自然日
  const confirmed = (u: any) => POSITIVE.includes(u.answer) || !!cfg.humanConfirmed?.includes(u.field);
  // 起算方式有填值但沒通過（瑞士 Flex、半價卡，2026-12-09）：留空上線，不擋整張票。
  // 為什麼：跟上面「條款沒寫就留空」同一個理由（引擎算錢不看起算方式），而且留空也不會把讀錯的值放上去
  const startUnverified = (u: any) => u.field === "startTrigger" && u.value != null && u.final !== "算進排名" && !confirmed(u);
  if (units.some(startUnverified)) { delete result.startTrigger; log.push("起算方式：讀到的值沒通過檢查，留空（不影響金額）"); }
  // 條款寫「N 個月」、AI 照讀條款規則填最短天數（1 個月＝28 天，prompt 寫的換算）：程式找不到 28、AI 核對說原文是「1 個月」。
  // 這是我們自己訂的換算（寧可少算一兩天），不是讀錯，所以放行（瑞士 Flex、半價卡，2026-12-09）
  if (units.some(isMonthRule)) log.push("效期：條款寫「N 個月」，照讀條款規則取最短天數（1 個月＝28 天）");
  // 效期由 Camilla 決定（validityDecided）：放行，效期換成她決定的值。同系列的變體看代表那張的設定
  const decided = OUTPUT[src]?.validityDecided;
  const decidedRule = (u: any) => !!decided && u.field === "validity";
  if (decided) { result.validity = decided.value; if (!cfg.variantOf) log.push(`效期：${decided.note}`); }
  const bad = units.filter(u => ["price", "validity", "startTrigger", "usableOn"].includes(u.field) && u.final !== "算進排名" && !startUnknown(u) && !startUnverified(u) && !isMonthRule(u) && !decidedRule(u) && !confirmed(u));
  if (bad.length) { console.log(`還不能上線：${bad.map(u => u.label).join("、")} 沒通過檢查`); process.exit(1); }

  const { pass, error } = toPass(src, result);
  if (!pass) throw new Error(`組出來的通票格式不合格：${error}`);
  // 官網只改價格：換成新價，查詢日期也換成重新對過的那天（同系列的變體跟代表那張同一頁，日期一起換）
  const updated = OUTPUT[src]?.priceUpdate;
  if (updated) {
    if (updated.price) pass.price = updated.price;
    if (updated.source) pass.sources = [...(pass.sources ?? []), { ...updated.source, tier: "official_other", fetched_at: updated.checkedAt }];
    else {
      pass.provenance = { ...pass.provenance, fetched_at: updated.checkedAt };
      pass.sources = pass.sources?.map(x => x.url === pass.provenance.source_url ? { ...x, fetched_at: updated.checkedAt } : x);
    }
    log.push(`售價與查詢日期：${updated.note}`);
  }
  const removed = cfg.removedItems;
  if (removed) {
    const gone = (c: { nameInTerms: string }) => removed.names.includes(c.nameInTerms);
    // 名字打錯或條款重讀後改了名，會變成默默沒拿掉，所以對不齊就停下來
    const hit = [...(pass.coverage ?? []), ...(pass.perks ?? [])].filter(gone).length;
    if (hit !== removed.names.length) throw new Error(`removedItems 寫了 ${removed.names.length} 項，只對到 ${hit} 項`);
    pass.coverage = pass.coverage?.filter(c => !gone(c));
    pass.perks = pass.perks?.filter(c => !gone(c));
    pass.sources = pass.sources?.map(x => x.id === removed.sourceId ? { ...x, fetched_at: removed.checkedAt } : x);
    log.push(`拿掉官網下架的項目：${removed.note}`);
  }
  if (cfg.fee) log.push(`售價 ${pass.price} 加手續費 ${cfg.fee.amount}（${cfg.fee.note}，pipeline 設定）`);
  const final = {
    ...pass, id: cfg.id, ...(cfg.category ? { category: cfg.category } : {}),
    ...(cfg.groupName ? { groupName: cfg.groupName } : {}), ...(cfg.passName ? { name: cfg.passName } : {}),
    ...(cfg.priceByDate ? { priceByDate: cfg.priceByDate } : {}),
    ...(cfg.currency ? { currency: cfg.currency } : {}),
    ...(cfg.valueCap ? { valueCap: cfg.valueCap } : {}),
    ...(cfg.dayBoundary ? { dayBoundary: cfg.dayBoundary } : {}),
    ...(cfg.hoursOfUse ? { hoursOfUse: cfg.hoursOfUse } : {}),
    ...(cfg.fee ? { price: Math.round((pass.price + cfg.fee.amount) * 100) / 100 } : {}),
    applicableArea: { cities: cfg.cities, ...(cfg.region ? { region: cfg.region } : {}) },
    // 模型名用讀條款那次記下的：publish 常在沒設 GEMINI_MODEL 的環境跑，用 MODEL 會寫成「（none）」顯示在畫面上
    // 對話讀的沒有 AI 核對，說明文字照實寫（2026-12-11 發現義大利 16 張寫成「經 AI 核對」，下次 publish 會更正）
    rawTerms: sessionRead
      ? `由對話中的 Claude 讀官方條款產生（${reads[0].model}），經程式檢查（尚無 AI 獨立核對），每條規則附原文。${cfg.summary}`
      : `由 AI 讀官方條款產生（${reads[0].modelVersion ?? MODEL}），經程式檢查與 AI 核對，每條規則附原文。${cfg.summary}`,
    // v3.4：不用 buyUrl。AI 沒讀出購買管道時，退回官方說明頁（不假裝是購票頁）
    purchaseChannels: pass.purchaseChannels?.length ? pass.purchaseChannels
      : [{ kind: "official_info" as const, name: "官方頁面", url: TICKETS[src].files[0].url }],
    provenance: { ...pass.provenance, source_name: TICKETS[src].files[0].name },
    // v3.7（決定 41）：記檢查方式。checkedAt＝AI 核對完成的時間
    review: sessionRead
      ? { model: reads[0].model, checkedAt: statSync(join(dir, "units.json")).mtime.toISOString(), method: "autocheck+session_read" as const }
      : { model: reads[0].modelVersion ?? MODEL, checkedAt: statSync(join(dir, "verify.json")).mtime.toISOString(), method: "autocheck+ai_verify" as const },
  };
  delete (final as any).buyUrl;
  if (cfg.variantOf) {
    final.price = cfg.variantOf.price;
    final.validity = cfg.variantOf.validity as typeof final.validity;
    log.push(`同系列「${TICKETS[src].name}」的規則，價格 ${cfg.variantOf.price}、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）`);
  }
  assertTravelerText(final);
  const body = `import { PassSchema, type Pass } from "../../types/schema";

/**
 * ${TICKETS[src].name}：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ${key} 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 ${dir.replace(ROOT + "/", "")}；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * ${sessionRead ? "由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。" : "可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。"}
${log.map(l => ` *   - ${l}`).join("\n")}
 */
export const ${cfg.exportName}: Pass = PassSchema.parse(${JSON.stringify(final, null, 2)});
`;
  writeFileSync(join(ROOT, "lib/mock/extracted", cfg.file), body);
  console.log(`已寫入 lib/mock/extracted/${cfg.file}\n${log.map(l => `  ${l}`).join("\n")}`);
}

// ───────── 資料守門（PRD 4.2，2026-11-26）：跟比價引擎同一套規則 ─────────

/** 上次上線的價格（從已經產生的 lib/mock/extracted 檔案讀）。沒上線過就沒有 */
function previousPrice(key: string): number | undefined {
  const cfg = OUTPUT[key];
  const path = cfg && join(ROOT, "lib/mock/extracted", cfg.file);
  if (!path || !existsSync(path)) return undefined;
  const m = readFileSync(path, "utf8").match(/"price":\s*(\d+(?:\.\d+)?)/);
  return m ? Number(m[1]) : undefined;
}

/** 讀取結果要擋下的地方。兩次讀取價格不同由確認清單的「用第 1／2 次」處理，所以 approve 時不再算 */
function guardRead(key: string, price: number | undefined, other?: number): GuardIssue[] {
  const issues: GuardIssue[] = [];
  if (price === undefined || !(price > 0)) issues.push({ level: "block", reason: `價格是 ${price}，不可能是真的` });
  const two = other === undefined ? null : guardTwoReads(price, other);
  if (two) issues.push(two);
  const change = price ? guardPriceChange(previousPrice(key), price) : null;
  if (change) issues.push(change);
  return issues;
}

const ANNOUNCEMENT = "已找到官方改正公告";

// ───────── approve：讀勾選、組成通票 ─────────

function approve(key: string) {
  const cfg = OUTPUT[key];
  if (!cfg) { console.error(`「${key}」還沒有上線設定（pipeline.ts 的 OUTPUT）`); process.exit(1); }
  const sheet = readFileSync(join(REVIEW_DIR, `【確認】${TICKETS[key].name}.md`), "utf8");
  const dirName = sheet.match(/批次：`([^`]+)`/)?.[1];
  if (!dirName) throw new Error("確認清單裡找不到批次");
  const dir = join(ROOT, dirName);
  const reads = ["1", "2"].map(t => JSON.parse(readFileSync(join(dir, `read-${t}.json`), "utf8"))).filter(r => !r.error);
  const [a, b] = [reads[0].parsed, reads[1]?.parsed];

  // 每個 ### 區塊裡勾了哪一個
  const ticked = new Map<string, string>();
  for (const block of sheet.split(/^### /m).slice(1)) {
    const label = block.split("\n")[0].trim();
    const marks = [...block.matchAll(/^- \[[xX]\] (.+?)(?:\s+✅.*)?$/gm)].map(m => m[1].trim());
    if (marks.length > 1) throw new Error(`「${label}」勾了不只一個`);
    if (marks.length) ticked.set(label, marks[0]);
  }

  const result = JSON.parse(JSON.stringify(a));
  const problems: string[] = [];
  let displayConfirmed = true;
  for (const item of ITEMS) {
    const listed = sheet.includes(`### ${item.label}\n`);
    if (!listed) continue; // 自動通過：用第 1 次（跟第 2 次一樣）
    const t = ticked.get(item.label);
    const fine = t === "正確" || t === "用第 1 次" || t === "用第 2 次";
    if (t === "用第 2 次") item.set(result, item.get(b));
    if (item.money) {
      if (!t) problems.push(`「${item.label}」還沒勾`);
      else if (!fine) problems.push(`「${item.label}」勾了「${t}」，要先修好才能上線`);
    } else if (!fine) {
      displayConfirmed = false;
      if (t) item.set(result, item.key === "perks" || item.key === "sources" ? [] : undefined); // 兩次都不對：先不顯示
    }
  }
  // 資料守門：用確認後的價格再檢查一次
  let announcement: string | undefined;
  for (const issue of guardRead(key, result.price)) {
    if (issue.reason.includes("改正公告")) {
      const ok = new RegExp(`^- \\[[xX]\\] ${ANNOUNCEMENT}`, "m").test(sheet);
      announcement = sheet.match(/^公告網址：\s*(https:\/\/\S+)/m)?.[1];
      if (!ok || !announcement) problems.push(`${issue.reason}（勾「${ANNOUNCEMENT}」並貼 https 網址）`);
    } else problems.push(issue.reason);
  }
  if (problems.length) {
    console.log("還不能上線：\n" + problems.map(p => `- ${p}`).join("\n"));
    process.exit(1);
  }
  // 業者的當地名稱（2026-11-26：真實站名測試發現「函館市電」對不上 NAVITIME 的「函館市企業局交通部」）
  const aliasDict: Record<string, string[]> = JSON.parse(readFileSync(join(ROOT, "scripts/extract/operator-aliases.json"), "utf8"));
  for (const r of result.transportCoverage?.rules ?? []) for (const op of r.operators ?? [])
    if (aliasDict[op.nameInTerms]) op.aliases = [...new Set([...(op.aliases ?? []), ...aliasDict[op.nameInTerms]])];
  const { pass, error } = toPass(key, result);
  if (!pass) throw new Error(`組出來的通票格式不合格：${error}`);

  const final = {
    ...pass,
    id: cfg.id,
    applicableArea: { cities: cfg.cities },
    // 模型名用讀條款那次記下的：publish 常在沒設 GEMINI_MODEL 的環境跑，用 MODEL 會寫成「（none）」顯示在畫面上
    rawTerms: `由 AI 讀官方條款產生（${reads[0].modelVersion ?? MODEL}），影響金額的欄位已人工確認。${cfg.summary}`,
    provenance: { ...pass.provenance, source_name: TICKETS[key].files[0].name },
    // 價格變動大時，人工找到的官方改正公告當依據（PRD 4.2）
    ...(announcement ? { sources: [...(pass.sources ?? []), { id: "price_announcement", tier: "official_other" as const, name: "官方改正公告（人工確認）", url: announcement, fetched_at: new Date().toISOString() }] } : {}),
    // v3.7（決定 41）：記檢查方式。這條舊流程是人工勾確認清單；新流程（程式檢查＋AI 核對）寫 method: "autocheck+ai_verify"
    review: { model: reads[0].modelVersion ?? MODEL, checkedAt: new Date().toISOString(), method: "manual" as const },
  };
  assertTravelerText(final);
  const body = `import { PassSchema, type Pass } from "../../types/schema";

/**
 * ${TICKETS[key].name}：AI 讀官方條款產生、經人工確認的合約資料
 *
 * 由 npm run extract:pipeline 產生，不要手改：要更新就重跑 read、勾確認清單、再 approve。
 * 批次 ${dirName}；確認清單在 vault 的 03 驗證/確認清單/。
 * 影響金額的欄位已確認；只顯示的欄位${displayConfirmed ? "也已確認" : "還沒全部確認，畫面會標「AI 讀取，未經人工確認」"}。
 */
export const ${cfg.exportName}: Pass = PassSchema.parse(${JSON.stringify(final, null, 2)});
`;
  writeFileSync(join(ROOT, "lib/mock/extracted", cfg.file), body);
  console.log(`已寫入 lib/mock/extracted/${cfg.file}（只顯示的欄位${displayConfirmed ? "已確認" : "未全部確認"}）`);
}

// ───────── 主程式 ─────────

async function main() {
  const [cmd, key] = process.argv.slice(2);
  // 同系列換天數的票（variantOf）沒有自己的條款設定，只能 publish
  const isVariant = cmd === "publish" && !!OUTPUT[key]?.variantOf;
  if (!key || (!TICKETS[key] && !isVariant) || !["read", "sheet", "check", "verify", "suggest", "publish", "approve"].includes(cmd)) {
    console.error(`用法：npm run extract:pipeline -- read|sheet|check|verify|suggest|publish|approve <票>，可選：${Object.keys(TICKETS).join("、")}`);
    process.exit(1);
  }
  if (cmd === "read") await read(key);
  else if (cmd === "publish") publish(key);
  else if (cmd === "suggest") {
    const latest = readdirSync(runsDir).filter(d => d.startsWith(`pipeline-${key}-`)).sort().at(-1);
    if (!latest) throw new Error("還沒有讀過這張票");
    await suggest(key, join(runsDir, latest));
  }
  else if (cmd === "verify") {
    const latest = readdirSync(runsDir).filter(d => d.startsWith(`pipeline-${key}-`)).sort().at(-1);
    if (!latest) throw new Error("還沒有讀過這張票");
    await verify(key, join(runsDir, latest));
  } else if (cmd === "check") {
    const latest = readdirSync(runsDir).filter(d => d.startsWith(`pipeline-${key}-`)).sort().at(-1);
    if (!latest) throw new Error("還沒有讀過這張票");
    check(key, join(runsDir, latest));
  } else if (cmd === "sheet") {
    const latest = readdirSync(runsDir).filter(d => d.startsWith(`pipeline-${key}-`)).sort().at(-1);
    if (!latest) throw new Error("還沒有讀過這張票");
    writeSheet(key, join(runsDir, latest));
  } else approve(key);
}

// 被別的腳本引用 ITEMS 時不要跑 main（region-contracts.ts，2026-12-07）
if (require.main === module) main().catch(e => { console.error(e.message ?? e); process.exit(1); });
