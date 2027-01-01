import { z } from "zod";

/**
 * 資料契約 v3（版本見下方 CONTRACT_VERSION）
 *
 * 規格見 vault：【資料契約】比價王：Schema v3。
 *
 * v3 分三段落地，這個檔案目前到 5C：
 *  - 5A（本次）：效期加可用日限制、涵蓋改成一個設施一筆並記下條款原名與比對結果、
 *    涵蓋條件、固定金額折扣、交通涵蓋結構化、購買須知、出發日期、新旗標
 *  - 5B（本次）：住宿、出發時間、選填停留時間、景點位置、業者別名、路段（前端查 Routes API，引擎只讀）
 *    v3.10（決定 44）起沒填住宿也查景點之間的路段；「搭 N 趟」只留給算術驗收題
 *  - 5C（本次）：一個地區多個城市、通票適用範圍、出發地／結束地、住宿經 Geocoding 轉座標、手動巴士路線、日本改用 NAVITIME
 *  - v3.3（F8 之後，決定 25～31）：交通「不確定」狀態、折扣與優惠移出涵蓋、每條規則記來源與引文
 *  - v3.5（決定 39）：沒有門票的地點。景點加 kind（區域可以沒有票種）、行程項目加 place
 *  - v3.4（決定 35～37）：通票的 buyUrl 改成購買管道清單、每個管道記取得方式、退票規則、只收當地發行的卡
 *  - v3.10（決定 44）：拿掉畫面上的「搭一趟車」，沒住宿的天查景點到景點的路段
 *  - v3.11（決定 45）：貼上行程的「先不算」：還沒排區、待確認、備選；自訂項目價格選填
 *  - v3.12（決定 46）：門票、通票可加依日期的價格表 priceByDate；手寫路線可限定兩端都在範圍內（bothEndsOnly）
 *  - v3.13（決定 47）：交通規則加次數上限 maxRides（單程＝1、來回＝2）
 *  - v3.14（決定 49）：效期加最晚日期 lastDate（「首次使用起 2 個月，最晚 2027-03-31」）
 *  - v3.15（決定 50）：小時票照推算時刻算（開卡可在一天中間、留 2 小時緩衝），路段加 departMinute
 *  - v3.16（決定 51）：每天可以標「這天自駕」，可選在哪取車、還車；開車的路段不查路線、不算車資
 *  - v3.17（決定 52）：跨國通票遇到兩種貨幣，合併時換成通票賣的貨幣再比（通票 currency、門票 original、meta.fx）
 *  - v3.18（決定 53）：路段加選填 fareNote（票價條件，例「網路預約價」），只顯示不影響計算
 *  - v3.19（決定 54）：額度制可以分組（quotaGroup），例 BIG3＝A 組任選 1＋B 組任選 2
 *  - v3.20（決定 55、56）：效期多「M 天內任選 N 天」（flexible_days）；通票可以有門票原價合計上限（valueCap、capPrice）
 *  - v3.22（決定 58）：折扣算進價格。涵蓋多 discount 模式、交通規則多 discount；不疊加，取自付最少的一張（v3.21 照順序額度已撤回，跳號）
 *  - v3.23（決定 59）：景點加選填 googlePlaceIds，Google 地點 ID 相同直接算同一個景點
 *  - v3.24（決定 60）：通票有適用城市時，交通路段兩端都要在城市中心 30 公里內才算涵蓋（結構不變，只改引擎怎麼算）
 *  - v3.25（決定 61）：通票 currency 跟資料包不同時，金額照原文貨幣存，組比價段時照當天匯率換；查不到匯率先不比
 *  - v3.26（決定 62）：額度項目加 quotaSlot＝「選項裡再選一」，例 Budapest Card FLEXI 第 7 項「4 處景點選 1」
 *  - v3.27（決定 63）：城市加 fareCaps（感應卡每日／每週封頂）與 fareZones（倫敦車站分區），自付車錢套上限
 *  - v3.31（決定 67）：通票加每天可用時段 hoursOfUse；換日時間 dayBoundary 從只記改成會算；景點的 time_window 照推算時刻算
 *  - v3.32（決定 69）：門票加居民價 residentPrice（歐洲經濟區 EEA 內外分價）；比價請求加使用者身分 residency
 *  - v3.33（決定 70）：涵蓋範圍加 geo_area（地理範圍），資料包加範圍表 geoAreas；範圍只寫行政區或只有區域圖的票改用它
 *  - v3.33.1（2026-12-12 程式審查）：欄位不變；time_window 的時刻限 HH:MM
 *  - v3.34（決定 73，2026-12-16）：排除項目 surcharge 可填 fee（每趟訂位費），涵蓋的車段算「通票＋訂位費」
 *  - v3.36（決定 100，2026-12-30）：applicableArea 加 wholeNetwork（全路網可用）；離適用城市 30 公里外的長途段照通票範圍判斷，修正決定 60
 *  - v3.37（決定 104，2026-12-30）：路段加 pick（旅客選的車）；方案加 legs（每段搭哪種車）；回應加 alternatives（最省時間、折衷、你選的）與 legSupport（每種車哪些通票能搭）
 *  - v3.38（決定 109，2026-12-30）：方案加 unpriced（哪幾段長途車票查不到票價、估了多少、超過多少改買哪張通票）
 *  - v3.40（決定 114，2026-12-30）：路段走法加 liveFare（路線服務當下的票價），方案加 liveFares（哪幾段、超過多少改買哪張通票）
 *  - v3.41（決定 115，2026-12-30）：拿掉行程項目的 stayMinutes，停留時間由網站照地點預設（lib/itinerary/stay.ts）
 *  - v3.42（決定 120，2026-12-30）：place 項目加選填 stayKind（待多久的級別），自己搜的地點照 Google 種類估停留時間
 *  - v3.45（決定 138，2026-12-31）：priceByDate 的休館那筆加選填 weekdays，記每週固定休館；行程標三角形，金額不變
 *  - v3.44（決定 127，2026-12-31）：比價請求加選填 today，沒填出發日時用來排除已過期的票；有最晚日期的票沒填出發日也能列最划算
 *  - v3.46（決定 139，2026-12-31）：通票加選填 makerNotes（製作筆記），說明欄只留給旅客看的話
 *  - v3.47（決定 143，2026-12-31）：stayKind 加 meal（餐廳、咖啡店），用來判斷那天有沒有排午餐（規則 3.6）
 *  - v3.48（決定 167，2027-01-01）：地區資訊加選填 otherCountries，跨國行程合成一段時每個國家都算國內
 *  （瑞士分支的 v3.22、v3.24 在 v3.33.1 之後才合進來，版本號取最大的 3.33.1，2026-12-15）
 *
 * v2 的三個原則不變：規則用型態表達、出處必填、用旗標表達不確定性。
 * （東京 F4 分支的 v3.13、v3.14 在 v3.15、v3.16 之後才合進 main，版本號取最大的 3.16.0，2026-12-09）
 * （v3.17 跨國換匯在另一條分支，這條先合的話版本號照文件取 3.18.0；之後合 v3.17 時取最大的，2026-12-09）
 */
export const CONTRACT_VERSION = "3.48.0";

// ==========================================
// 出處與旗標
// ==========================================

/** 每一筆金額的出處。必填，因為「沒有來源也能算」不是我們同意的事。 */
export const ProvenanceSchema = z.object({
  /** 來源名稱，顯示給使用者看的，例如「東京晴空塔 官方」 */
  source_name: z.string(),
  /** 來源網址，使用者點得進去驗證 */
  source_url: z.string().url(),
  /** 我們什麼時候抓的。不是「我們查證過」，只是「我們抓的時間」 */
  fetched_at: z.string().datetime(),
  /** 來源網域是不是官方 */
  is_official: z.boolean(),
  /** 上游頁面自己標示的更新時間。抓得到才有，抓不到就留空，不要猜 */
  source_updated_at: z.string().datetime().optional(),
});

/**
 * 一張票的一個來源（v3.3，決定 27）。分三級：條款 > 官方其他頁面 > 非官方。
 * 規則的 evidence 用 id 指回來，收據才寫得出「依據哪一頁」。
 */
export const SourceSchema = z.object({
  id: z.string(),
  tier: z.enum(["terms", "official_other", "unofficial"]),
  name: z.string(),
  url: z.string().url(),
  fetched_at: z.string().datetime(),
  /** 頁面自己標示的更新日期。抓不到就留空，不要猜（首爾政策頁就沒標） */
  source_updated_at: z.string().datetime().optional(),
});

/** 規則的依據：哪個來源、原文怎麼寫（照抄，不翻譯） */
export const EvidenceSchema = z.object({ sourceId: z.string(), quote: z.string() });
const evidence = z.array(EvidenceSchema).optional();

/**
 * 資料旗標。刻意不做信心分數：每一個旗標都對應一個具體的檢查，
 * 以及一句可以直接顯示的話（見檔案最下方的 FLAG_MESSAGES）。
 */
export const DataFlagSchema = z.enum([
  "MOCK_DATA",
  "SOURCE_NOT_OFFICIAL",
  "STALE",
  "PRICE_OUTLIER",
  "PASS_COSTS_MORE",
  "SOURCES_DISAGREE",
  "INCOMPLETE",
  "BROKEN_COVERAGE",
  /** 條款含有我們記錄但不計算的規則（條件式涵蓋、折扣、多張額度票互搭、沒填日期的限定日票） */
  "RULE_NOT_MODELLED",
  "USER_PROVIDED",
  // ---- v3 新增 ----
  /** 條款上的設施名稱對不到任何票券 */
  "NAME_UNMATCHED",
  /** 查不到這段路的大眾運輸（5B 起使用） */
  "ROUTE_UNAVAILABLE",
  /** 這張票有購買限制（限外國護照、只收現金等），要看購買須知 */
  "PURCHASE_RESTRICTED",
  /** 住宿是區域，交通時間以代表車站估算（5B 起使用） */
  "ESTIMATED_LODGING",
  // ---- v3.3 新增 ----
  /** 有路段判斷不了涵蓋不涵蓋（條款沒寫清楚、來源衝突、依路線圖、沒有上下車站）。已保守算成自付，不影響最划算資格 */
  "COVERAGE_UNCERTAIN",
  // ---- v3.29 新增 ----
  /** 有路段是用景點的到達路線拼的估算走法（NAVITIME 額度用完，決定 65）。轉車、時間、票價不準 */
  "ROUTE_ESTIMATED",
]);

export const MetaSchema = z.object({
  contract_version: z.string(),
  generated_at: z.string().datetime(),
  /** 引用了幾個不重複的來源。數出來的，不是手寫的 */
  source_count: z.number().int().nonnegative(),
  flags: z.array(DataFlagSchema).default([]),
  /**
   * 這一段的金額有換匯（v3.17，決定 52，2026-12-09 Camilla 選甲）。跨區通票連到不同貨幣的地區時，
   * 合併地區那一步把其他貨幣的金額換成通票賣的貨幣，引擎才比得出排名。匯率寫在這裡，同樣輸入永遠同樣結果
   */
  fx: z.object({
    /** 這一段比價用的貨幣 */
    currency: z.string(),
    /** 匯率日期 YYYY-MM-DD */
    date: z.string(),
    source: z.string(),
    /** 1 單位外幣 ＝ 幾單位比價貨幣 */
    rates: z.record(z.string(), z.number().positive()),
    /** 金額被換算的地區 */
    regions: z.array(z.string()),
    /** 用別的貨幣標價、換算過的通票（v3.25，決定 61）：「Klook Pass 澳門」 */
    passes: z.array(z.string()).optional(),
  }).optional(),
  /**
   * 用別的貨幣標價、但查不到匯率而先不比的通票（v3.25，決定 61）。
   * 為什麼不照原數字算：HK$957 當成 MOP 957 會讓通票看起來便宜約 3%，是過度樂觀的方向（CLAUDE.md 規則 3）
   */
  fxSkippedPasses: z.array(z.string()).optional(),
});

export const LocationInfoSchema = z.object({
  cityName: z.string(),
  countryName: z.string(),
  /** ISO 4217，例如 JPY */
  currencyCode: z.string(),
  currencySymbol: z.string(),
  /** 當地時區，查班表要用當地時間。沒填當作 +9（日本、韓國） */
  utcOffsetMinutes: z.number().int().optional(),
  /** 路線資料來源。日本的大眾運輸 Google 查不到，改用 NAVITIME（台帳 F7 補記） */
  routeProvider: z.enum(["google", "navitime"]).optional(),
  /** 地區所在國家（ISO 3166-1 二碼）。跟搜尋到的起訖點比，判斷是不是在別的國家（v3.9 決定 43） */
  countryCode: z.string().optional(),
  /**
   * 跨國行程合成一段時，第一個國家以外的國家（v3.48 決定 167）。由 lib/multi-region.ts 合併時寫，單一國家不寫。
   * 為什麼：合併後地區資訊只留第一包，沒有這欄的話，義大利＋瑞士的瑞士車站會被當成國外、那段火車不算
   */
  otherCountries: z.array(z.object({ code: z.string(), name: z.string() })).optional(),
});

const LatLngSchema = z.object({ lat: z.number(), lng: z.number() });

/** 地區裡的一個城市。住宿經 Geocoding 後，以最近的城市中心決定住在哪個城市 */
export const CityInfoSchema = z.object({
  cityName: z.string(),
  center: LatLngSchema,
  /**
   * 交通大站，住宿沒有座標時的備用起終點。
   * access（v3.29，決定 65）：大站有哪幾條線。NAVITIME 額度用完時，住宿那端用它拼估算走法
   */
  hub: LatLngSchema.extend({ name: z.string(), access: z.array(z.lazy(() => AccessSchema)).optional() }),
  singleRideFare: z.number().nonnegative(),
  /**
   * 交通封頂（v3.27，決定 63，2026-12-10 Camilla 選乙）：自付車錢的上限，例倫敦 TfL 每天、每週，紐約 OMNY 首刷起 7 天。
   * 沒填＝不封頂。為什麼要收：兩地都是刷感應卡自動封頂，不收的話倫敦一天搭 6 趟會算成約 £18，實際只扣 £8.90
   */
  fareCaps: z.array(z.lazy(() => FareCapSchema)).optional(),
  /** 車站在第幾區（v3.27），封頂分區用。只收開放資料或官網，不讓 AI 判斷。沒有分區的城市不填 */
  fareZones: z.array(z.lazy(() => StationZoneSchema)).optional(),
});

/** 可選的出發地／結束地，例如機場、主要車站（決定 16：只能從清單選） */
export const HubSchema = LatLngSchema.extend({
  id: z.string(),
  name: z.string(),
  /** 這個大站有哪幾條線（v3.29，決定 65）。出發地／結束地選了它、NAVITIME 額度用完時用 */
  access: z.array(z.lazy(() => AccessSchema)).optional(),
});

/**
 * 路線 API 查不到的路段，手動整理（示範資料）。例：NAVITIME 免費版沒有巴士。
 * 起點與終點各在範圍內就用；雙向。
 */
export const ManualRouteSchema = z.object({
  from: LatLngSchema.extend({ name: z.string(), radiusKm: z.number().positive() }),
  to: LatLngSchema.extend({ name: z.string(), radiusKm: z.number().positive() }),
  options: z.array(z.lazy(() => LegOptionSchema)),
  provenance: z.lazy(() => ProvenanceSchema),
  /**
   * 起點、終點都在範圍內才用，不拆段（v3.12 補，2026-12-08）。城市之間的長途火車用：
   * 不限定的話，從薩爾斯堡去哈修塔特會被「維也納⇄薩爾斯堡」拆成「先坐回維也納」。沒填照舊（巴士、渡輪會拆段）
   */
  bothEndsOnly: z.literal(true).optional(),
});

// ==========================================
// 規則型態：效期
// ==========================================

/** 效期四種型態，v2 起不變。引擎照型態分支。 */
/**
 * 最晚可用到哪天（含當天，YYYY-MM-DD，v3.14，決定 49）。為什麼要有：ぐるっとパス「最初使用日起 2 個月、最晚 2027-03-31」，
 * 只記 N 天會讓那天之後的行程也算涵蓋（F4 東京 ④）。「N 個月」換成連續 N 個月最短的天數（2 個月＝59 天），保守
 */
const lastDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional();
export const ValiditySchema = z.discriminatedUnion("type", [
  /** 啟用後 N 小時內。例：東京地鐵 72 小時券、Salzburg Card 24 小時。引擎照推算時刻算，開卡可以在一天中間（v3.15，決定 50） */
  z.object({ type: z.literal("continuous_hours"), hours: z.number().int().positive(), lastDate }),
  /** 啟用後連續 N 天。例：北海道鐵路周遊券 */
  z.object({ type: z.literal("consecutive_days"), days: z.number().int().positive(), lastDate }),
  /** N 個日曆日（以日曆日換日，不是滿 24 小時）。例：大阪周遊卡 1 日券 */
  z.object({ type: z.literal("calendar_days"), days: z.number().int().positive(), lastDate }),
  /**
   * M 天內任選 N 個日曆日（v3.20，決定 55）。第一次使用那天算第 1 天，從那天起 withinDays 個日曆日內用完，可以跳著用。
   * 例：Go City 香港全包票 3 日＝14 天內任選 3 天；日本 JR 的彈性周遊券同型。當成連續天數會讓票看起來比實際難用
   */
  z.object({ type: z.literal("flexible_days"), days: z.number().int().positive(), withinDays: z.number().int().positive(), lastDate }),
  /** 固定日期區間。例：季節性票券 */
  z.object({ type: z.literal("date_range"), start: z.string(), end: z.string() }),
]);

/**
 * 只能在特定日子使用。例：ドニチカキップ只限週六日、假日與年末年始。
 * 引擎要有出發日期才算得出來；沒有日期時標 RULE_NOT_MODELLED。
 */
export const UsableOnSchema = z.object({
  /** 0 = 週日 … 6 = 週六 */
  weekdays: z.array(z.number().int().min(0).max(6)).optional(),
  /** 國定假日也可用。目前沒有假日曆，平日的假日會被保守地判為不可用並揭露 */
  holidays: z.boolean().optional(),
  extraDateRanges: z.array(z.object({ start: z.string(), end: z.string() })).optional(),
});

// ==========================================
// 規則型態：涵蓋
// ==========================================

/** 折扣的兩種寫法。F5 的大阪優待設施兩種都有 */
export const DiscountSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("percent"), value: z.number().min(0).max(100) }),
  z.object({ kind: z.literal("amount"), value: z.number().nonnegative() }),
]);

/** "MM-DD"（每年）或 "YYYY-MM-DD"（那一次） */
const MONTH_DAY = /^(\d{4}-)?(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

/**
 * 一段不能用的日期（v3.28）。start、end 寫法要一樣，含當天；MM-DD 的 start 比 end 晚＝跨年（12-29～01-03）。
 * weekdays 有填＝區間內只有這幾個星期幾不能用（例：9、10 月只開週五六＝09-01～10-31、[0,1,2,3,4]）
 */
export const UnavailableRangeSchema = z
  .object({
    start: z.string().regex(MONTH_DAY, "要寫 MM-DD 或 YYYY-MM-DD"),
    end: z.string().regex(MONTH_DAY, "要寫 MM-DD 或 YYYY-MM-DD"),
    weekdays: z.array(z.number().int().min(0).max(6)).min(1).optional(),
  })
  .refine(r => r.start.length === r.end.length, { message: "start、end 要同一種寫法（都 MM-DD 或都 YYYY-MM-DD）" })
  // 有年份的區間不能倒過來；只有月日的倒過來是跨年，是合法的
  .refine(r => r.start.length === 5 || r.start <= r.end, { message: "有年份的區間 start 不能比 end 晚" });

export const CoverageConditionSchema = z.discriminatedUnion("kind", [
  /**
   * 只在某段時間內有效（「15:00 前入場免費」）。v3.31（決定 67）起照推算到達時刻算：在時段內＝涵蓋，時段外＝自己付。
   * otherwise 的折扣照舊只顯示不算錢。時刻是推算的，寫進計算前提
   */
  z.object({
    kind: z.literal("time_window"),
    // 時刻一定要 HH:MM（v3.33.1，程式審查 低1）：寫成「15時」引擎會換成無效數字，結果被當成在時段內、算涵蓋，偏樂觀
    until: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    from: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    otherwise: DiscountSchema.optional(),
  }),
  /** 要先預約或換券，或「照做就能用」的提醒（跟導覽團、只含觀景台這類範圍說明，2026-12-09 起）。不影響金額，只顯示提醒 */
  z.object({ kind: z.literal("reservation_required"), note: z.string() }),
  /** 效期內每處限用一次。引擎會算：同一景點第二次去以原價計 */
  z.object({ kind: z.literal("once_per_pass") }),
  /** 其他寫不成結構的條件。引擎不算，當作沒涵蓋並揭露 */
  z.object({ kind: z.literal("other"), text: z.string() }),
  /**
   * 不能用的日期（v3.28，決定 64）。有寫具體日期的休館、限期、除外期間。
   * 以前只能寫成 other，整年都當不涵蓋；大阪周遊卡的住まい情報館只休 4 個月、咲洲展望台只有 1/1 與 6/6 不能用，
   * 卻被算成整年不能用，周遊卡被低估很多。行程那天落在區間內才擋；沒填出發日期時，一年休不到 30 天的照常涵蓋並提醒，更久的當沒涵蓋（決定 121）
   */
  z.object({
    kind: z.literal("unavailable_dates"),
    ranges: z.array(UnavailableRangeSchema).min(1),
    /** 繁中說明，收據與計算前提用 */
    text: z.string(),
  }),
]);

/**
 * 條款原名對到票券的結果。名稱比對是讀條款之外獨立的一步（F5 發現：
 * 「綠色車廂」對「特等車廂」、「一般展望台」對「展望台」，讀條款的 AI 會判錯）。
 * 結果與方法都要留下來，對錯才查得到。
 */
export const CoverageMatchSchema = z.object({
  ticketId: z.string().nullable(),
  method: z.enum(["exact", "alias", "manual", "unmatched"]),
});

const coverageBase = {
  /** 條款上寫的名稱，原樣抄下 */
  nameInTerms: z.string(),
  /** 比對結果。示範資料可以不填，由比對步驟補上 */
  match: CoverageMatchSchema.optional(),
  conditions: z.array(CoverageConditionSchema).default([]),
  /**
   * 業者扣金額上限用的單買價（v3.20，決定 56），條款有寫才填。例 Go City「Without a pass: up to HK$395」。
   * 引擎扣 max(capPrice, 本站單買價)：業者的定價常比較高，只用本站價會把上限算得太寬
   */
  capPrice: z.number().nonnegative().optional(),
  evidence,
};

/**
 * 涵蓋：v3 改成一個設施一筆（v2 是一筆列多張票）。
 * 同一張通票裡的 quota 項目共用一個額度。
 * v3.3 起只放票價真的包含的東西；打折移到 perks（決定 25）。
 */
export const CoverageSchema = z.discriminatedUnion("mode", [
  /** 全額免費入場 */
  z.object({ mode: z.literal("full"), ...coverageBase }),
  /** 額度制，任選 N 個。單張會算（挑單買最貴的 N 個）；多張互搭不算並揭露 */
  z.object({
    mode: z.literal("quota"),
    quota: z.number().int().positive(),
    /**
     * 分組（v3.19，決定 54）：同一張票同一組共用 quota，例 Visit Busan Pass BIG3＝A 組任選 1＋B 組任選 2。
     * 不填＝整張票一個額度（舊資料不用改）。只有一個共用額度時硬套「任選 3」，名額會全用在 A 組貴的景點，算得太樂觀
     */
    quotaGroup: z.string().optional(),
    /**
     * 選項裡再選一（v3.26，決定 62，2026-12-10 Camilla 選乙）：同一張票、同一組、同一個 quotaSlot 的項目
     * 合起來是一個選項，最多用其中一個、用了扣 1 個名額。例 Budapest Card 72h FLEXI「7 個活動選 5 個」，
     * 第 7 項是「4 處景點選 1 處」，那 4 處都寫 "7"。不填＝每一項自己是一個選項（舊資料不用改）。
     * 為什麼要收：不收的話只能整張不讀，或拆成兩組保守地少算一項；任選 N 個本來就能算，補這層就能算準
     */
    quotaSlot: z.string().optional(),
    ...coverageBase,
  }),
  /**
   * 打折（v3.22，決定 58，2026-12-09 Camilla 選乙）：持票買這個門票打折，自付打折後的價。
   * 為什麼從 perks 搬回來算錢：瑞士的半價卡本身什麼都不包、只打折，Swiss Travel Pass 的登山鐵道也多是 5 折；
   * 只顯示不算，「通票、半價卡、還是單買」這題就答不出來。有條件、對不到價格的折扣照舊放 perks
   */
  z.object({ mode: z.literal("discount"), discount: DiscountSchema, ...coverageBase }),
]);

/** 打折後的價（v3.22）。固定金額減到 0 為止 */
export function discountedPrice(price: number, d: Discount): number {
  return d.kind === "percent" ? price * (100 - d.value) / 100 : Math.max(0, price - d.value);
}

/** 一張通票的額度池：組名（沒分組是 ""）→ 能選幾個。同組數字不一致時取最小的，寧可少算（CLAUDE.md 規則 3） */
export function quotaPools(coverage: Coverage[]): Map<string, number> {
  const pools = new Map<string, number>();
  for (const c of coverage) {
    if (c.mode !== "quota") continue;
    const g = c.quotaGroup ?? "";
    pools.set(g, Math.min(pools.get(g) ?? Infinity, c.quota));
  }
  return pools;
}

/**
 * 額度項目佔哪個名額（v3.26，決定 62）：同一個選項的項目回傳同一個 key。
 * 沒填 quotaSlot 時每一項自己是一個選項，用 fallback（呼叫端傳設施或票券 id）區分
 */
export function quotaSlotKey(c: { quotaGroup?: string; quotaSlot?: string }, fallback: string): string {
  return `${c.quotaGroup ?? ""}|${c.quotaSlot !== undefined ? `slot:${c.quotaSlot}` : `item:${fallback}`}`;
}

/** 畫面用：「A 組任選 1」，沒分組「任選 3」 */
export function quotaLabel(c: { quota: number; quotaGroup?: string }): string {
  return `${c.quotaGroup ? `${c.quotaGroup} 組` : ""}任選 ${c.quota}`;
}

/**
 * 折扣與優惠（v3.3，決定 24、25）：出示票券打折、送贈品。票價沒包含，所以不是涵蓋。
 * 只顯示、不算錢。行程裡的景點對到時，收據寫「只有折扣，未計入」。
 */
export const PerkSchema = z.object({
  nameInTerms: z.string(),
  /** 對得到行程景點才有。跟涵蓋共用比對步驟 */
  match: CoverageMatchSchema.optional(),
  offer: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("percent"), value: z.number().min(0).max(100) }),
    z.object({ kind: z.literal("amount"), value: z.number().nonnegative() }),
    z.object({ kind: z.literal("gift"), text: z.string() }),
    z.object({ kind: z.literal("other"), text: z.string() }),
  ]),
  /** 條件，例：結帳前出示、不得與其他優惠併用 */
  note: z.string().optional(),
  evidence,
});

// ==========================================
// 交通涵蓋與購買須知
// ==========================================

export const TransportModeSchema = z.enum([
  "subway", "rail", "bus", "tram", "monorail", "ferry", "ropeway",
]);

/** 條款上的名稱＋別名。業者、路線、車站共用，比對都在 name-match.ts（規則 4） */
const NamedTermSchema = z.object({ nameInTerms: z.string(), aliases: z.array(z.string()).optional() });

/**
 * 交通封頂（v3.27，決定 63）。只算自付的搭車段：被通票涵蓋的段現實中沒刷卡，不算進去。
 * 一段車的每一小段都要符合（業者在 operators 裡、交通方式在 modes 裡）才進封頂；混搭不封頂的業者（Heathrow Express）就整段照付。
 * 同一期間有好幾個上限時（倫敦只搭公車 £5.55、含地鐵 £8.90），範圍小的先套，再併進範圍大的（TfL：上限是「across all modes」）
 */
export const FareCapSchema = z.object({
  id: z.string(),
  /** 畫面用，例「TfL 感應卡每日封頂」 */
  name: z.string(),
  operators: z.array(NamedTermSchema).min(1),
  /** 只算這些交通方式。例：公車封頂只有 bus、tram。沒填＝不限 */
  modes: z.array(TransportModeSchema).optional(),
  /** day：每個交通日；calendar_week：週一到週日；rolling_7_days：第一次刷卡起 7 天，到期後下一次刷卡重新起算 */
  period: z.enum(["day", "calendar_week", "rolling_7_days"]),
  /** 交通日從幾點開始，TfL "04:30"（凌晨 04:29 前搭的車算前一天）。沒填＝00:00 */
  dayStartsAt: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  /**
   * 分區上限，maxZone 由小到大：「1～maxZone 區」的上限。沒有分區的城市只有一筆、不填 maxZone。
   * 超過最大 maxZone 的日子不封頂（倫敦 7～9 區另有尖峰離峰上限，不收）；對不到分區的車站用最高一級
   */
  tiers: z.array(z.object({ maxZone: z.number().int().positive().optional(), amount: z.number().nonnegative() })).min(1),
  evidence,
});

/** 車站在第幾區（v3.27）。有座標就用距離比對（name-match 的 matchStation），沒有才比名稱 */
export const StationZoneSchema = z.object({
  name: z.string(),
  aliases: z.array(z.string()).optional(),
  lat: z.number().optional(),
  lng: z.number().optional(),
  zone: z.number().int().positive(),
  /** 兩區交界站（例 2/3 區），算錢時當比較便宜的那一區 */
  alsoZone: z.number().int().positive().optional(),
  source: z.enum(["tfl_open_data", "manual"]),
});

/**
 * 清單上的車站（v3.2，決定 21～23）。有座標就用距離比對，不受語言影響；
 * radiusM 是比對範圍，預設 250 公尺，大站（例如首爾站）可以個別加大。
 */
const StationTermSchema = NamedTermSchema.extend({
  lat: z.number().optional(),
  lng: z.number().optional(),
  radiusM: z.number().positive().optional(),
});

/**
 * 涵蓋範圍（v3.1，決定 17～20）。v3.0 只寫不算，引擎把 listed_lines、map_area 都當成全涵蓋，太樂觀。
 *  - all_lines：業者的全部路線
 *  - listed_lines：只有清單上的路線（例：河童號）
 *  - listed_stations：上車站與下車站都要在清單上。區間（定鐵指定區間）與區域
 *    （氣候同行卡「首爾市內的車站」，決定 18 用車站清單）共用這一種
 *  - map_area：備援，拆不成上面三種的才用。記但不算：一律當作沒涵蓋並標示（決定 20）
 */
export const CoverageScopeSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("all_lines") }),
  z.object({ kind: z.literal("listed_lines"), lines: z.array(NamedTermSchema) }),
  z.object({
    kind: z.literal("listed_stations"),
    label: z.enum(["section", "area"]),
    stations: z.array(StationTermSchema),
    note: z.string().optional(),
    /**
     * 清單不完整（v3.3，決定 32）：例如條款的站表有分頁、只存到第一頁。
     * 不在清單上的站算「不確定」，不算「不涵蓋」（F8 規則 1：不完整的清單不能當完整清單）
     */
    incomplete: z.boolean().optional(),
  }),
  z.object({ kind: z.literal("map_area"), note: z.string() }),
  /**
   * 地理範圍（v3.33，決定 70）：條款只寫「福岡市內」「熊本、宮崎、鹿兒島 3 縣」，或只畫一塊區域圖。
   * 範圍本身放在資料包的 geoAreas（同一塊地好幾張票共用）；這裡只引用編號。
   * note 照抄條款怎麼寫範圍：範圍對到哪塊地是資料的事，讀條款的 AI 不判斷（規則 4 的精神）
   */
  z.object({
    kind: z.literal("geo_area"),
    areas: z.array(z.string()).min(1),
    /** 範圍內不能用的區塊（わくわく縣內版「一部対象外」） */
    exceptAreas: z.array(z.string()).optional(),
    note: z.string(),
  }),
]);

/** 一條涵蓋規則。同一張票對不同業者的範圍不同（大阪周遊パス：地鐵全線，私鐵只有一段），所以是陣列 */
export const TransportRuleSchema = z.object({
  /** 條款上寫的業者（決定 13）。沒填＝不限業者，只能配 listed_stations（氣候同行卡看車站不看公司） */
  operators: z.array(NamedTermSchema).optional(),
  modes: z.array(TransportModeSchema),
  scope: CoverageScopeSchema,
  /**
   * 確定程度（v3.3，決定 26、29）。沒填＝stated。
   *  - unclear：條款有提到但沒寫清楚（例：函館バス「指定區間」清單在別頁）
   *  - conflicting：條款與官方其他頁面說法不同（PRD 4.2：兩邊都是官方，不替使用者判斷）
   * 只符合這種規則的路段算「不確定」：保守地自付，另列「可能再省」
   */
  certainty: z.enum(["stated", "unclear", "conflicting"]).optional(),
  /** 不清楚在哪、哪兩個來源衝突。會顯示在收據上 */
  certaintyNote: z.string().optional(),
  /**
   * 這條規則效期內最多搭幾次（v3.13，決定 47）。單程＝1、來回＝2，沒填＝不限。
   * 為什麼要有：Skyliner & Tokyo Subway Ticket 的 Skyliner 只能搭單程一次，
   * 沒有這欄引擎會當成效期內無限搭，算得太樂觀（F4 東京 ④）。一段搭車（step）算一次
   */
  maxRides: z.number().int().positive().optional(),
  /**
   * 搭符合這條規則的車段打掉幾 %（v3.22，決定 58）。沒填＝免費。例：Swiss Travel Pass 的登山鐵道 50、Half Fare Card 全部 50。
   * 只收 percent：路段票價是整段一個數字，固定金額不知道套在哪一小段
   */
  discount: z.object({ kind: z.literal("percent"), value: z.number().min(0).max(100) }).optional(),
  evidence,
  // 不寫業者＝看地點不看公司（氣候同行卡、福岡 City Pass），只有用車站或地理範圍判斷的規則可以這樣寫
}).refine(r => r.operators || r.scope.kind === "listed_stations" || r.scope.kind === "geo_area", { message: "不限業者的規則只能用 listed_stations 或 geo_area" });

/**
 * 交通涵蓋。取代 v2 的 coversAllTransport（只有是或否）。
 * 一段搭車只要符合任何一條規則（交通方式、業者、範圍），而且沒被排除，就算涵蓋。
 *
 * 以「搭 N 趟」估算的日子（只有算術驗收題）沒有路段資料，引擎只看「這張票有沒有交通涵蓋」並揭露。
 */
export const TransportCoverageSchema = z.object({
  rules: z.array(TransportRuleSchema).min(1),
  /** 不能搭，或能搭但要補費。整張票共用 */
  exclusions: z.array(z.object({
    nameInTerms: z.string(),
    kind: z.enum(["not_covered", "surcharge"]),
    note: z.string().optional(),
    /**
     * 每搭一趟要另付的固定金額（v3.34，決定 73）。只有 surcharge 才填，用通票標價的貨幣。
     * 為什麼要有：歐洲全國鐵路通票搭高鐵（TGV、Frecciarossa）要另付訂位費，只能當「不涵蓋」會把通票算得太不划算。
     * 條款寫範圍填上限（保守）；沒寫金額不填，照舊當不涵蓋
     */
    fee: z.number().nonnegative().optional(),
    evidence,
  })).default([]),
});

/** 製作筆記的一筆（v3.46，決定 139）。field 是出自哪一欄，例 purchaseNotes.note */
export const MakerNoteSchema = z.object({ field: z.string(), text: z.string() });
export type MakerNote = z.infer<typeof MakerNoteSchema>;

/** 購買須知。全部是「記」：引擎不拿來過濾方案，只顯示 */
export const PurchaseNotesSchema = z.object({
  eligibility: z.union([
    z.literal("anyone"),
    z.literal("foreign_passport_only"),
    z.object({ other: z.string() }),
  ]).optional(),
  paymentMethods: z.array(z.enum(["cash", "credit_card", "ic_card", "mobile_pay"])).optional(),
  activationDeadline: z.object({
    monthsAfterPurchase: z.number().int().positive().optional(),
    latestStartDate: z.string().optional(),
  }).optional(),
  /**
   * 只收當地發行的卡（v3.4，決定 36）。寫成固定選項，程式才能決定要不要上提醒標籤。
   * 確定程度：首爾氣候同行卡政策頁寫只收韓國發行的卡、新聞說新售票機可用國外卡 → conflicting
   */
  cardRestriction: z.object({
    kind: z.literal("domestic_cards_only"),
    certainty: z.enum(["stated", "unclear", "conflicting"]).optional(),
    note: z.string().optional(),
    evidence,
  }).optional(),
  /** 退票規則（v3.4，決定 35） */
  refund: z.object({
    kind: z.enum(["refundable", "not_after_activation", "non_refundable"]),
    note: z.string().optional(),
    evidence,
  }).optional(),
  /** 固定選項寫不出來的限制（v3.3，決定 31）。v3.4 起只顯示，不上提醒標籤（決定 36） */
  note: z.string().optional(),
  evidence,
});

/** 只收 https（v3.4，決定 37）。官方網域或官方來源裡出現過的檢查在讀條款流程做 */
const httpsUrl = z.string().url().refine(u => u.startsWith("https://"), "連結必須是 https");

/**
 * 購買管道（v3.4，決定 35）。只列官方頁面上提到的管道。
 * official_info：還不知道有哪些管道時，連到說明購買方式的官方頁面
 */
export const PurchaseChannelSchema = z.object({
  kind: z.enum(["official_site", "official_app", "counter", "ticket_machine", "authorized_agent", "official_info"]),
  name: z.string(),
  url: httpsUrl.optional(),
  /**
   * 取得方式記在每個管道上：同一張票從官方 App 買是 QR 碼直接用，從代理商買可能要到窗口換。
   *  - digital：手機 QR 碼直接用  - exchange_required：要到窗口換實體票
   *  - physical：當場拿到實體票   - card_then_charge：要先買實體卡再儲值
   */
  obtain: z.enum(["digital", "exchange_required", "physical", "card_then_charge"]).optional(),
  /**
   * 裝置限制（決定 38），例：「只限 Android 12 以上」。有裝置限制的管道不算「可以避開」：
   * 氣候同行卡的 App 只限 Android，iPhone 使用者一定要買實體卡
   */
  deviceRestriction: z.string().optional(),
  note: z.string().optional(),
  evidence,
});

// ==========================================
// 搜尋結果
// ==========================================

/**
 * 依日期的價格（v3.12，決定 46，2026-12-08 Camilla 選乙）：季節價、某天起漲價、休館／停售。
 * from、to 含當天，兩邊同一種寫法：MM-DD＝每年都一樣（可以跨年，11-01～03-31）；YYYY-MM-DD＝只有那一次。
 * 照清單順序，第一筆包含那天的生效；都沒有就用票本身的 price。
 * 沒填出發日期時，門票取最低、通票取最高（通票省下的錢少算，CLAUDE.md 規則 3），寫進計算前提。
 * closed 這一版只記錄、提醒，不改金額（停售期間的通票方案不能列最划算）
 * weekdays（v3.45，決定 138）：每週固定休館，只跟 closed 一起用。0＝週日…6＝週六，跟 UnavailableRangeSchema 同一種寫法
 */
const DateKeySchema = z.string().regex(/^(\d{4}-)?\d{2}-\d{2}$/);
export const PriceByDateSchema = z.array(z.object({
  from: DateKeySchema,
  to: DateKeySchema,
  price: z.number().nonnegative().optional(),
  closed: z.literal(true).optional(),
  weekdays: z.array(z.number().int().min(0).max(6)).min(1).optional(),
  note: z.string().optional(),
}).refine(e => e.from.length === e.to.length, { message: "from、to 要同一種寫法（都 MM-DD 或都 YYYY-MM-DD）" })
  .refine(e => e.price !== undefined || e.closed, { message: "要有價格或標休館／停售" })
  .refine(e => !e.weekdays || e.closed, { message: "weekdays 只用來記每週休館，要跟 closed 一起用" }));

/**
 * 居民的身分（v3.32，決定 69）。目前只有歐洲經濟區（歐盟＋冰島、挪威、列支敦斯登）：
 * 2026 起羅浮宮、凡爾賽、聖禮拜堂對 EEA 以外的旅客收較高的票價。
 * 用列舉不用布林，是因為別的國家也有本國人／外國人兩種價（例：泰國、秘魯），之後加值就好，不用再改結構
 */
export const ResidencyZoneSchema = z.enum(["EEA"]);

/**
 * 某個身分的居民價（v3.32，決定 69，2026-12-11 Camilla 選丙：兩種價都放，讓使用者選身分）。
 * 門票的 price／priceByDate 一律填「非居民價」（比價王的使用者多半從台灣來），居民價另外放這裡。
 * 居民價也可以分季（凡爾賽旺季、淡季各差 €5），所以有自己的 priceByDate，規則跟門票的一樣
 */
export const ResidentPriceSchema = z.object({
  zone: ResidencyZoneSchema,
  price: z.number().nonnegative(),
  priceByDate: PriceByDateSchema.optional(),
});

export const TicketSchema = z.object({
  id: z.string(),
  name: z.string(),
  /** 非居民（一般旅客）價。有 residentPrice 時，這個就是「EEA 以外」的價 */
  price: z.number().nonnegative(),
  /** 依日期的價格（v3.12，決定 46）。沒填＝一年到頭都是 price */
  priceByDate: PriceByDateSchema.optional(),
  /** 居民價（v3.32，決定 69）。使用者選了同一個身分才用；沒填＝不分身分都是 price */
  residentPrice: ResidentPriceSchema.optional(),
  /** 換匯前的原價（v3.17，決定 52）。有這個欄位＝price 是換算過的，畫面寫「Ft 3,000 ≈ €7.50」 */
  original: z.object({ price: z.number().nonnegative(), currency: z.string() }).optional(),
  description: z.string().optional(),
  rawTerms: z.string().optional(),
  buyUrl: httpsUrl.optional(),
  /**
   * 買這張，同一天去另一張門票的景點不用再買（v3.43，決定 125）：佩納宮門票含佩納公園。
   * 為什麼不用 includedPlaces：公園自己也單賣（€15），收進宮殿裡的話，只逛公園的人會被算成 €20。
   * note 寫含的範圍缺了什麼（「不含特展」），畫面要看得到
   */
  includesTickets: z.array(z.object({ ticketId: z.string().min(1), note: z.string().optional() })).min(1).optional(),
  provenance: ProvenanceSchema,
  flags: z.array(DataFlagSchema).default([]),
});

/**
 * 到達路線（v3.29，決定 65，2026-12-10 Camilla 選甲）：去這個景點坐哪家、哪條線、在哪站下車。
 * 為什麼要收：NAVITIME 免費方案每月 500 次，用完後日本路段全部查不到，錢有單程估算，但不知道坐誰家的車，
 * 判斷不了地鐵券、私鐵券涵不涵蓋。只在 NAVITIME 因額度查不到時用（lib/transport/access.ts），平常不看。
 * 資料從景點官網「交通方式」頁整理，不是 NAVITIME 結果（NAVITIME 條款不准存）
 */
export const AccessSchema = z.object({
  /** 交通方式，跟路段的 mode 同一套：通票的涵蓋規則照交通方式分 */
  mode: TransportModeSchema,
  /** 業者原名，不翻譯（例「西日本鉄道」）。跟路段的 operatorName 一樣交給 name-match 比對（規則 4） */
  operatorName: z.string().min(1),
  /** 路線名（例「太宰府線」）。沒寫就只比業者 */
  lineName: z.string().optional(),
  /** 下車站 */
  station: z.object({ name: z.string().min(1), lat: z.number().optional(), lng: z.number().optional() }),
  provenance: ProvenanceSchema,
});

/** 一張門票包含的其中一個地點（v3.39）。座標是我們自己查的，不是 Google 的；沒填就用景點的座標 */
export const IncludedPlaceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  aliases: z.array(z.string().min(1)).optional(),
  googlePlaceIds: z.array(z.string().min(1)).optional(),
  location: z.object({ lat: z.number(), lng: z.number() }).optional(),
});

export const AttractionSchema = z.object({
  id: z.string(),
  name: z.string(),
  /**
   * 別名（2026-11-25）：當地語言的官方名稱等。條款常用當地語言寫（「函館山ロープウェイ」），景點資料用中文（「函館山纜車」）。
   * 資料管線之後向 Google 地點資料用當地語言查名稱自動填；名稱括號裡的寫法（英文）比對時也會自動當別名
   */
  aliases: z.array(z.string()).optional(),
  isPopular: z.boolean().optional(),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
  officialWebsite: z.string().url().optional(),
  /** 查路線用。沒有位置的景點不產生路段 */
  location: z.object({ lat: z.number(), lng: z.number() }).optional(),
  /**
   * 這個景點在 Google 地圖上的地點 ID（v3.23，決定 59，2026-12-09 Camilla 選甲）。
   * 為什麼是陣列：同一個景點常有好幾個 ID（售票處、入口、設施本身分開登記，F10 第一輪就碰過）。
   * 為什麼只存 ID：Google 條款只准永久存 place_id，名稱、座標、營業時間都不能抄進來（PRD 4.2 2026-11-25），
   * 所以 location、name 照舊是我們自己從官網讀到的。由 scripts/places-ids.mjs 找，報告請 Camilla 挑
   */
  googlePlaceIds: z.array(z.string().min(1)).optional(),
  /** 屬於地區裡的哪個城市（5C）。單一城市的資料可以不填 */
  cityName: z.string().optional(),
  /** 區域（溫泉街、老街）沒有門票，只用來排行程、算交通（v3.5，決定 39）。沒填＝attraction */
  kind: z.enum(["attraction", "area"]).optional(),
  /**
   * 去這些地點常會用到這張票（v3.6，決定 40）：例如去函館山展望台常搭函館山纜車。
   * 只用來提示使用者「可以加這張票」，不自動加（交通方式不一定，Camilla 2026-11-26 選乙）。
   * 只存 Google 地點 ID 與名稱，不存座標（Google 條款）
   */
  servesPlaces: z.array(z.object({ placeId: z.string().min(1), name: z.string().min(1) })).optional(),
  /**
   * 這張門票還包含哪些分開的地點（v3.39）：猶太博物館的平卡斯會堂、競技場門票的古羅馬廣場。
   * 為什麼不寫進 aliases：別名也拿來對通票條款，只含「平卡斯會堂」的通票會變成涵蓋整張門票，太樂觀（規則 3）。
   * 只放地點自己不單賣、或我們以這張票計價的；整修關閉的不放
   */
  includedPlaces: z.array(IncludedPlaceSchema).min(1).optional(),
  /**
   * 這張門票從第一天算起幾天內，其他地點不用再買（含第一天；1＝只有當天）。
   * 沒填＝官網沒寫，整趟只收一次（單買少算 → 通票省的錢少算，保守）
   */
  includedValidDays: z.number().int().positive().optional(),
  /** 到達路線（v3.29，決定 65）。多條照官網寫的順序，第一條當主要。目前只有日本用 */
  access: z.array(AccessSchema).optional(),
  ticketOptions: z.array(TicketSchema),
}).refine(a => a.kind === "area" || a.ticketOptions.length > 0, { message: "景點至少要有一個票種（區域除外）", path: ["ticketOptions"] });

const HHMM = /^\d{2}:\d{2}$/;

/**
 * 一段可用時段（v3.31，決定 67）。from、until 是時鐘時刻，都含當下那一分（「16:00 乘車分まで有效」寫 until "16:00"）。
 * 早於 dayBoundary 的時刻算隔天凌晨（Bayern-Ticket：dayBoundary "03:00"、from "09:00"，until 不填＝用到隔天 03:00）。
 * from 不填＝從換日起，until 不填＝到換日前
 */
export const HoursOfUseSchema = z.object({
  from: z.string().regex(HHMM).optional(),
  until: z.string().regex(HHMM).optional(),
  /** 0 = 週日 … 6 = 週六。沒填＝其他日子 */
  weekdays: z.array(z.number().int().min(0).max(6)).min(1).optional(),
  evidence,
});

/** 通票。景點通票與交通通票共用同一個型別，用 category 區分顯示分組。 */
export const PassSchema = z.object({
  id: z.string(),
  name: z.string(),
  /** 顯示用分組，例如「東京地鐵通票」 */
  groupName: z.string().optional(),
  category: z.enum(["attraction", "transport"]),
  price: z.number().nonnegative(),
  /** 依日期的價格（v3.12，決定 46）：看開始用的那天。沒填＝一年到頭都是 price */
  priceByDate: PriceByDateSchema.optional(),
  /**
   * 通票賣的貨幣（v3.17，決定 52）。沒填＝它所在資料包的貨幣。
   * 跨區通票連到不同貨幣時，用它決定這一段換成哪種貨幣比。
   * 跟資料包貨幣不同時（v3.25，決定 61，例：澳門資料包裡港幣標價的 Klook Pass），price、priceByDate、valueCap
   * 都是這個貨幣的金額，照條款原文；組比價段時（lib/multi-region.ts）才換成資料包的貨幣
   */
  currency: z.string().optional(),
  validity: ValiditySchema,
  usableOn: UsableOnSchema.optional(),
  /**
   * 記：使用者可以自己挑哪天開始，first_use 與 specified_date 對比價沒有差別。
   * purchase 包含「儲值」（決定 30）：氣候同行卡短期券從儲值那天起算
   */
  startTrigger: z.enum(["first_use", "specified_date", "purchase"]).optional(),
  /**
   * 換日時間 HH:MM（v3.31 起會算，決定 67；以前只記）。票的「一天」從這個時刻到隔天這個時刻。
   * 例：大阪周遊卡、Greater Tokyo Pass 03:00；Bayern-Ticket 用到隔天 03:00；Munich City Pass 到期隔天 06:00。
   * 為什麼要算：行程一天可以排到過午夜，半夜的末班車算不算在這張票裡，看的是這個時刻。
   * 只用在「連續 N 天、N 個日曆日、任選 N 天」；小時票照開卡時刻算，不看這欄。
   * 沒填＝照行程的第幾天算（v3.30 以前的做法，不改舊資料的結果）。
   * Munich City Pass 從第一天 0:00 起算，只有結尾延到 06:00；一律寫成 06:00 會讓第一天 0:00～6:00 不算，那段很少有行程，是保守的方向
   */
  dayBoundary: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  /**
   * 每天可用的時段（v3.31，決定 67）。為什麼要有：沖繩路線バス周遊パス オフ・ピーク券只能 9:00～16:00 上車、
   * Bayern-Ticket 平日 9:00 起，契約以前裝不下，只能標「沒寫清楚」，交通整段不算錢（4 張票、3 個地區，達到 F13 門檻）。
   * 引擎看景點的推算到達時刻、路段的推算出發時刻（＝上車時刻）有沒有在時段內；「搭 N 趟」的日子要整天都在時段內才算。
   * 有好幾筆時，照行程那天的星期幾挑第一筆 weekdays 包含它的（沒填 weekdays 的那筆當其他日子）；
   * 沒有出發日期、或那天是國定假日（沒有假日曆）時，取最嚴的一筆（保守）
   */
  hoursOfUse: z.array(HoursOfUseSchema).min(1).optional(),
  coverage: z.array(CoverageSchema).default([]),
  /**
   * 用掉的門票原價合計上限（v3.20，決定 56），跟 price 同一種貨幣。例 Go City 香港全包票 1 日 HK$2,200（purse value）。
   * 超過的景點自己付。沒有這欄＝不限金額
   */
  valueCap: z.object({ amount: z.number().positive(), note: z.string().optional() }).optional(),
  /** 折扣與優惠，只顯示不算錢（v3.3） */
  perks: z.array(PerkSchema).optional(),
  /** 沒有這個欄位代表不含交通 */
  transportCoverage: TransportCoverageSchema.optional(),
  purchaseNotes: PurchaseNotesSchema.optional(),
  /**
   * 製作筆記（v3.46，決定 139）：做資料的人才需要的話，例「這裡先填大人價」「官網這頁沒讀到」。整張票共用一格，field 註明原本出自哪一欄。
   * 只記錄：引擎不讀、toSearchResults 會拿掉，不送到旅客的瀏覽器
   */
  makerNotes: z.array(MakerNoteSchema).optional(),
  /** 在哪些城市有效（5C）。沒填代表整個搜尋結果都有效 */
  applicableArea: z.object({
    cities: z.array(z.string()),
    region: z.string().optional(),
    /**
     * 全路網可用（v3.36，決定 100）：對過條款，寫的「全線」是真的全線，離適用城市很遠的長途段也能用。
     * areas 是資料包 geoAreas 的編號（國界），起點終點都在裡面才算；空的＝不用限制。沒有這欄＝照決定 60 擋在 30 公里內
     */
    wholeNetwork: z.object({ areas: z.array(z.string()) }).optional(),
  }).optional(),
  rawTerms: z.string().optional(),
  /** 購買管道（v3.4，決定 35），取代 v3.3 的 buyUrl */
  purchaseChannels: z.array(PurchaseChannelSchema).optional(),
  /** 主要來源，畫面顯示用 */
  provenance: ProvenanceSchema,
  /** 全部來源（v3.3，決定 27）。規則的 evidence 指到這裡 */
  sources: z.array(SourceSchema).optional(),
  /**
   * AI 讀條款產生的資料是怎麼檢查的（v3.7，決定 41，2026-11-26 Camilla 選甲＋乙，PRD 4.2）。人手寫的資料沒有這個欄位。
   * 可靠度靠程式檢查＋另一個 AI 核對＋附原文，判斷單位是每一條規則：沒通過的規則標 certainty: "unclear"（引擎當不確定），
   * 不再標整張票「未經人工確認」。
   * method：autocheck+ai_verify＝程式檢查＋AI 核對；manual＝舊流程人工勾確認清單（函館一日券）；
   * autocheck+session_read＝程式檢查通過、由對話中的 Claude 讀，沒有 AI 核對也沒有獨立讀第二次（v3.30，決定 66，2026-12-10 Camilla 選甲。
   * 為什麼不標 autocheck+ai_verify：沒做 AI 核對，標了會誤導；有 API 重讀與 verify 後重新 publish 才改回去）
   */
  review: z.object({
    model: z.string(),
    checkedAt: z.string().datetime(),
    method: z.enum(["autocheck+ai_verify", "manual", "autocheck+session_read"]),
  }).optional(),
  flags: z.array(DataFlagSchema).default([]),
});

/**
 * 一塊地理範圍（v3.33，決定 70）。邊界從哪來要寫清楚：行政區用公開資料（要標出處），區域圖由對話中的 Claude 照官方圖描。
 * polygons 是一或多個多邊形的外圈，[經度, 緯度]（跟 GeoJSON 同順序），不含洞。
 * edgeBufferM：離邊界多近算「不確定」。行政區資料簡化過、誤差約幾百公尺；手描的圖誤差大。數字是 Claude 定的，實測後再調
 */
export const GeoAreaSchema = z.object({
  id: z.string(),
  name: z.string(),
  basis: z.enum(["admin", "traced"]),
  polygons: z.array(z.array(z.tuple([z.number(), z.number()])).min(3)).min(1),
  edgeBufferM: z.number().nonnegative().optional(),
  source: z.object({ url: z.string(), license: z.string(), note: z.string().optional() }),
});
export type GeoArea = z.infer<typeof GeoAreaSchema>;

export const SearchResultsSchema = z.object({
  meta: MetaSchema,
  locationInfo: LocationInfoSchema,
  attractions: z.array(AttractionSchema),
  passes: z.array(PassSchema),
  /** 單程交通的估算票價（主要城市）。各城市自己的在 cities 裡 */
  singleRideFare: z.number().nonnegative(),
  /** 地區裡的城市（5C）。單一城市的資料只有一筆 */
  cities: z.array(CityInfoSchema).default([]),
  hubs: z.array(HubSchema).default([]),
  manualRoutes: z.array(ManualRouteSchema).optional(),
  /** 地理範圍表（v3.33）：交通規則的 geo_area 引用這裡的 id */
  geoAreas: z.array(GeoAreaSchema).optional(),
});

export type SearchResults = z.infer<typeof SearchResultsSchema>;

// ==========================================
// 比價請求
// ==========================================

/**
 * 行程項目。transport（搭一趟車）v3.10 起畫面不再產生（決定 44），型別保留只因為
 * 算術驗收題的答案就是「地鐵 3 趟」，用它當輸入才對得上通用 AI 的對照結果。
 */
/**
 * 待確認（v3.11，決定 45）：貼上行程時程式搜到的地點可能不對。使用者確認前不算進比價（門票與交通都不算）：
 * 位置可能搜錯，算下去的金額也是錯的，算不準就保守（CLAUDE.md 規則 3）
 *  - name_mismatch：AI 給的搜尋名稱與原文寫法搜到不同地方（AI 會編名稱、拼錯）
 *  - far_from_day：離當天其他地點很遠（活動名稱常搜到別處）
 */
/** 停留時間的級別（v3.42，規則 3.5）：整天、半天、美術館博物館、餐飲（v3.47，規則 3.6 判斷有沒有排午餐）。各是幾分鐘寫在 lib/itinerary/stay.ts */
export const StayKindSchema = z.enum(["full_day", "half_day", "museum", "meal"]);
export type StayKind = z.infer<typeof StayKindSchema>;

export const PendingSchema = z.object({
  reason: z.enum(["name_mismatch", "far_from_day"]),
  /** 顯示用的一句話，例「離當天其他地點約 80 公里」 */
  note: z.string().max(200).optional(),
  /** 其他可能的地點，例如原文寫法搜到的那一個。座標跟行程一樣只存在使用者瀏覽器 */
  candidates: z.array(z.object({
    name: z.string().min(1).max(200),
    placeId: z.string().optional(),
    lat: z.number().optional(),
    lng: z.number().optional(),
  })).max(3).optional(),
});

/** 四種行程項目共用的選填欄位（v3.11，決定 45） */
const itemExtras = {
  pending: PendingSchema.optional(),
  /** 備選（原文寫備案、有時間再去；「A 或 B」第一個以外的，決定 81）：放在還沒排，使用者拖進某天才算。算進去通票會看起來比實際划算 */
  alternative: z.boolean().optional(),
  /** 從貼上文字的哪一行來，原樣抄下。只存在使用者瀏覽器（資安第 7 條） */
  pastedText: z.string().max(200).optional(),
};

export const ItineraryItemSchema = z.discriminatedUnion("type", [
  z.object({ instanceId: z.string(), type: z.literal("ticket"), refId: z.string(), /** 去的是這張門票裡的哪個地點（v3.39，includedPlaces 的 id）。沒填＝整張票 */ siteId: z.string().optional(), ...itemExtras }),
  /** 搭一趟車。只給算術驗收題用；舊行程讀進來會被移除。那天有路段就不計 */
  z.object({ instanceId: z.string(), type: z.literal("transport"), ...itemExtras }),
  z.object({
    instanceId: z.string(),
    type: z.literal("custom"),
    name: z.string().min(1),
    /**
     * 選填（v3.11，決定 45）：沒填＝還不知道價格，不算進總額並寫進計算前提。不用 0：0 是假資料，分不出免費和沒填。
     * 自訂項目不參與通票涵蓋、每個方案都要付，少算只讓總額變低，不影響哪個方案最划算
     */
    price: z.number().nonnegative().optional(),
    ...itemExtras,
  }),
  /**
   * 沒有門票的地點（v3.5，決定 39）：區域，或搜到但我們沒查價格的地點。不收門票、不參與通票涵蓋；
   * 有座標就產生交通路段。座標存在使用者瀏覽器的行程裡，不由我們保存（Google 條款）
   */
  z.object({
    instanceId: z.string(),
    type: z.literal("place"),
    name: z.string().min(1),
    lat: z.number().optional(),
    lng: z.number().optional(),
    /** other_region（決定 39a）：在別的地區。一份行程現在只載入一個地區，B 站做多地區後拿掉 */
    reason: z.enum(["area", "unpriced", "other_region"]),
    regionName: z.string().optional(),
    /** Google 地點 ID（v3.6）：用來對「去這裡常用哪張票」。只存 ID，Google 條款允許 */
    placeId: z.string().optional(),
    /** 待多久的級別（v3.42，決定 120）：選地點時從 Google 種類換算。只存我們算出的級別，不存 Google 的種類 */
    stayKind: StayKindSchema.optional(),
    ...itemExtras,
  }),
]);

/**
 * 每天的出發地／結束地（v3.9 決定 43）。
 * 字串＝清單裡的機場、車站（hub id），舊資料與選清單都是這種；
 * 物件＝「其他地點…」搜尋到的地點。座標跟住宿一樣存在使用者瀏覽器。
 * countryCode 用來判斷是不是在別的國家：別的國家查不到路線，硬算會變成「以一趟單程估算」，錯得離譜，所以不算、寫進計算前提
 */
export const EndpointSchema = z.union([
  z.string().min(1),
  z.object({
    name: z.string().min(1),
    /** 座標 30 天後丟掉（Google 條款），只留名稱與地點 ID，打開時用 ID 重查 */
    lat: z.number().optional(),
    lng: z.number().optional(),
    placeId: z.string().optional(),
    kind: z.enum(["hotel", "station", "area", "place"]).optional(),
    /** ISO 3166-1 二碼。配額用完的示範地點沒有，當作同一個國家 */
    countryCode: z.string().optional(),
  }),
]);

export const ItineraryDaySchema = z.object({
  /** 第幾天。引擎不准把這個欄位攤平掉，效期檢查靠它 */
  dayIndex: z.number().int().positive(),
  items: z.array(ItineraryItemSchema),
  /**
   * 當晚住宿。從搜尋框選（v3.8 決定 42，取代決定 15 的打字＋Geocoding）；沒填就沿用前一晚。
   * 舊資料只有名稱、沒有 kind，照舊當確切地點。
   */
  lodging: z.object({
    name: z.string().min(1),
    lat: z.number().optional(),
    lng: z.number().optional(),
    cityName: z.string().optional(),
    /** Google 地點 ID：座標 30 天後丟掉時，用它重查（只存 ID，Google 條款允許） */
    placeId: z.string().optional(),
    /**
     * 飯店民宿／車站／區域／其他地點，由 Google 地點類型判斷。
     * area 是使用者選了「就用這個區域」或附近找不到車站：交通時間以區域中心估算，計算前提要寫出來
     */
    kind: z.enum(["hotel", "station", "area", "place"]).optional(),
  }).optional(),
  /** 出發地：清單的 hub id，或搜尋到的地點（v3.9 決定 43）。沒填就是前一晚住宿 */
  startFrom: EndpointSchema.optional(),
  /** 結束地：同上。沒填就是今晚住宿 */
  endAt: EndpointSchema.optional(),
  /** 當天出發時間 HH:MM，預設 09:00 */
  startTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  /**
   * 這天自駕（v3.16，決定 51，2026-12-08 Camilla 選甲）。有這個欄位＝這天有開車。
   * 開車的路段不查大眾運輸、不算車資，也不拿來算通票涵蓋；租車費、油錢、過路費每個方案都一樣，不算（寫進計算前提）。
   * pickUp：在哪個項目取車（項目的 instanceId），之前照算大眾運輸（例如先搭 JR 到旭川駅再取車）。
   * dropOff：在哪個項目還車，之後照算大眾運輸（例如早上開車、中午還車再搭 JR）。Camilla 2026-12-08 補：早上搭車、下午才租車的情況會有。
   * 沒填、或那個項目被刪了：pickUp 就是一出發就開車，dropOff 就是開到這天結束。
   * 取車、還車的項目不是地圖上的一站（例如自訂項目「租車」）時：取車從它前一站開始算開車，還車開到它下一站，
   * 寧可多算一段開車（少算車資，通票看起來比較不划算，是保守的方向）。
   * 用 instanceId 不用第幾段：改景點順序時跟著項目走，不會對錯段
   */
  drive: z.object({ pickUp: z.string().optional(), dropOff: z.string().optional() }).optional(),
});

const StopSchema = z.object({ name: z.string(), lat: z.number().optional(), lng: z.number().optional() });

/** 路段的一種走法。steps 只放搭車的段落，步行算在 minutes 裡 */
export const LegOptionSchema = z.object({
  minutes: z.number().nonnegative(),
  /** 這條走法的票價。Routes API 有回傳才有，沒有就用單程估算 */
  fare: z.number().nonnegative().optional(),
  /**
   * 票價的條件，一句話（v3.18，決定 53）。例：かっぱライナー ¥1,460 是網路預約價，現場 ¥1,700。
   * 為什麼：門票都填線上價、說明寫現場價，手寫路段原本沒地方寫，使用者不知道要先預約。只顯示，不影響計算
   */
  fareNote: z.string().max(100).optional(),
  /**
   * 票價是路線服務當下查到的，可能是特價、會變（v3.40，決定 114，規則 4.24）。只有 Google 填，手寫路段與 NAVITIME 不填。
   * 為什麼：Google 的長途票價多半是早鳥特價，不講明的話通票會看起來比實際不划算。只顯示，不影響計算
   */
  liveFare: z.literal(true).optional(),
  steps: z.array(z.object({
    mode: TransportModeSchema,
    /** 業者原名，不翻譯不改寫，比對交給 name-match */
    operatorName: z.string(),
    lineName: z.string(),
    minutes: z.number().nonnegative(),
    /** 上車站、下車站（v3.1）。判斷區間、區域型涵蓋用；沒有就判斷不了（決定 19） */
    fromStop: StopSchema.optional(),
    toStop: StopSchema.optional(),
  })),
});

/** 前端查好的一段路。引擎只讀，不查 */
export const LegInputSchema = z.object({
  dayIndex: z.number().int().positive(),
  fromName: z.string(),
  toName: z.string(),
  status: z.enum(["ok", "pending", "unavailable"]),
  options: z.array(LegOptionSchema).default([]),
  /** 起點、終點的位置（2026-11-26）。查不到路線時，用來判斷兩端在不在通票的公車範圍附近（PRD 4.2「日本的公車沒有路線資料時」） */
  from: StopSchema.optional(),
  to: StopSchema.optional(),
  /**
   * 推算的出發時刻（v3.15，決定 50）：當地時間從那天 0:00 起的分鐘數。小時票用它判斷這段在不在有效時間內。
   * 沒填＝不知道幾點，要整天都在有效時間內才算涵蓋（保守）
   */
  departMinute: z.number().int().nonnegative().optional(),
  /** 開車的路段（v3.16，決定 51）：不查路線、不算車資、不算通票涵蓋，只用來畫出「🚗 自駕」那一行 */
  drive: z.boolean().optional(),
  /**
   * 這段的走法是用兩端的到達路線拼的估算（v3.29，決定 65）：NAVITIME 額度用完時前端產生。
   * 引擎照常判斷涵蓋，但標 ROUTE_ESTIMATED、寫進計算前提，因為轉車、時間、票價都是猜的
   */
  estimatedFrom: z.literal("access").optional(),
  /**
   * 旅客在行程欄選的走法（v3.37，決定 104）：options 的第幾個。有一段填了，引擎就多算一個「你選的」方案；
   * 其他方案不受影響，才能留著比
   */
  pick: z.number().int().nonnegative().optional(),
});

export const ItinerarySchema = z.object({
  /** 選填。YYYY-MM-DD。第 N 天 = startDate + (N - 1)。限定日票、季節票、5B 的班表都要它 */
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  days: z.array(ItineraryDaySchema).min(1),
  /**
   * 還沒排（v3.11，決定 45）：不屬於任何一天的項目，例如沒寫第幾天的行程、備選。引擎不算，只在計算前提寫有幾個。
   * 不用「第 0 天」：會被誤算成效期的一天
   */
  unscheduled: z.array(ItineraryItemSchema).optional(),
});

export const CompareRequestSchema = z.object({
  /** 直接帶整份搜尋結果，前端沒有機會送出精簡過的空陣列 */
  searchResults: SearchResultsSchema,
  itinerary: ItinerarySchema,
  /** 填了住宿的日子，前端查好的路段 */
  legs: z.array(LegInputSchema).optional(),
  userInfo: z.object({ language: z.string() }),
  /**
   * 使用者是哪裡的居民（v3.32，決定 69）。沒填＝非居民，門票照 price 算；
   * 填了，門票有同一個身分的 residentPrice 就改用居民價。通票價不分身分
   */
  residency: ResidencyZoneSchema.optional(),
  /**
   * 今天（v3.44，決定 127）。只在沒填出發日時用：就算今天出發也用不到的票（已過期）不能推薦。
   * 由畫面帶進來、引擎自己不看時鐘，同樣的輸入才會得到同樣的輸出
   */
  today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export type CompareRequest = z.infer<typeof CompareRequestSchema>;

// ==========================================
// 比價結果
// ==========================================

/** 「怎麼買」裡的一句官方原文（UJM G 站）。來源找不到就只有原文 */
export const PurchaseQuoteSchema = z.object({ text: z.string(), sourceName: z.string().optional(), sourceUrl: z.string().url().optional() });

export const ComponentSchema = z.object({
  type: z.enum(["ticket", "pass", "transport"]),
  id: z.string().optional(),
  name: z.string(),
  qty: z.number().int().positive().optional(),
  unit_price: z.number().optional(),
  subtotal: z.number(),
  notes: z.string().optional(),
  /** 多行補充：涵蓋條件、預約提醒、購買須知 */
  details: z.array(z.string()).default([]),
  /** 景點門票的購買連結。通票改看 purchase_channels（v3.4） */
  buy_url: z.string().url().optional(),
  /** 通票的購買管道（v3.4） */
  purchase_channels: z.array(PurchaseChannelSchema.omit({ evidence: true })).optional(),
  /** 提醒標籤，程式依固定選項產生（v3.4，決定 36）。方案卡第一層顯示 */
  purchase_warnings: z.array(z.string()).optional(),
  /** 「怎麼買」展開的內容（UJM G 站，2026-11-26 Camilla 選甲）：每條須知附官方原文與來源；quotes 是須知整體的原文 */
  purchase_info: z.object({
    notes: z.array(z.object({ text: z.string(), quotes: z.array(PurchaseQuoteSchema) })),
    quotes: z.array(PurchaseQuoteSchema),
  }).optional(),
  provenance: ProvenanceSchema.optional(),
  flags: z.array(DataFlagSchema).default([]),
});

export const ComparisonResultSchema = z.object({
  planId: z.string(),
  planName: z.string(),
  isBestValue: z.boolean(),
  currency: z.string(),
  price_total: z.number(),
  tax_included: z.boolean(),
  savings: z.number().optional(),
  /** 不確定的路段如果其實有涵蓋，最多可以再省多少（v3.3）。排名不算它 */
  uncertainSavings: z.number().optional(),
  /** 每張通票用在第幾天到第幾天 */
  passWindows: z.array(z.object({
    passId: z.string(),
    fromDay: z.number().int().positive(),
    toDay: z.number().int().positive(),
  })).default([]),
  /** 這個方案搭車總共幾分鐘（只算查得到的路段），以及每段都挑最快時的總分鐘 */
  transportMinutes: z.number().optional(),
  fastestTransportMinutes: z.number().optional(),
  /**
   * 這個方案每段路搭哪一種車（v3.37，決定 104）。leg 是 CompareRequest.legs 的第幾個，option 是那段 options 的第幾個；
   * 開車的段不放。fareUnknown＝查不到票價，paid 是拿單程票價估的，畫面不能拿它說「多付多少」
   */
  legs: z.array(z.object({
    leg: z.number().int().nonnegative(),
    option: z.number().int().nonnegative().optional(),
    paid: z.number(),
    coveredBy: z.array(z.string()).optional(),
    fareUnknown: z.literal(true).optional(),
  })).default([]),
  /**
   * 長途段自付、每一種車都查不到票價（v3.38，決定 109，規則 4.22）。estimated 是 price_total 裡拿市區單程估的錢，
   * 畫面要扣掉、改寫「＋N 段車票」，不然旅客會以為高鐵只要 €1.50。
   * switchTo 只有推薦的方案才有：legs 這幾段車票合計超過 above，改買那個方案比較省
   */
  unpriced: z.object({
    legs: z.array(z.number().int().nonnegative()),
    estimated: z.number(),
    switchTo: z.object({
      planId: z.string(), passIds: z.array(z.string()), legs: z.array(z.number().int().nonnegative()), above: z.number(),
    }).optional(),
  }).optional(),
  /**
   * 自付的長途段裡，哪幾段用的是路線服務當下的票價（v3.40，決定 114，規則 4.24）。金額照算，畫面標「目前最低價」。
   * switchTo 跟 unpriced 的同一個意思，只有推薦的方案才有
   */
  liveFares: z.object({
    legs: z.array(z.number().int().nonnegative()),
    switchTo: z.object({
      planId: z.string(), passIds: z.array(z.string()), legs: z.array(z.number().int().nonnegative()), above: z.number(),
    }).optional(),
  }).optional(),
  /** 方案層級的旗標。帶 RULE_NOT_MODELLED 的方案不會被標成最划算 */
  flags: z.array(DataFlagSchema).default([]),
  /** 方案層級的說明，對應 flags 的具體原因 */
  warnings: z.array(z.string()).default([]),
  components: z.array(ComponentSchema),
  /**
   * 每一天的明細（UJM E、F 站，2026-11-26）：哪幾趟車、哪個景點、哪一段路，單買要多少、這個方案實際付多少、被哪張票涵蓋。
   * 「為什麼這樣買」與照天數對齊的比較都從這裡組，句子裡的每個數字都來自引擎。價格未查的地點不列（Camilla：不用寫）
   */
  daily: z.array(z.object({
    dayIndex: z.number().int().positive(),
    lines: z.array(z.object({
      kind: z.enum(["ticket", "rides", "leg", "fare_cap"]),
      name: z.string(),
      /** 單買要多少 */
      single: z.number(),
      /** 這個方案實際付多少（被涵蓋就是 0） */
      paid: z.number(),
      coveredBy: z.string().optional(),
      note: z.string().optional(),
      /** 這段車票查不到票價，single 是估的（沒被通票涵蓋時 paid 也是），畫面不寫出來（v3.38，規則 4.22） */
      unpriced: z.literal(true).optional(),
    })),
  })).default([]),
  /**
   * 通票為什麼用在這幾天（只有比整趟短的票才有）：選的區間涵蓋多少，跟次好的區間比
   */
  windowChoices: z.array(z.object({
    passId: z.string(),
    chosen: z.object({ fromDay: z.number(), toDay: z.number(), value: z.number() }),
    nextBest: z.object({ fromDay: z.number(), toDay: z.number(), value: z.number() }).optional(),
  })).default([]),
});

export const AssumptionSchema = z.object({
  key: z.string(),
  label: z.string(),
  value: z.string(),
});

/** 票券用不上的提示：不改行程，只說差幾天、挪了能省多少 */
export const HintSchema = z.object({
  passId: z.string(),
  message: z.string(),
  potentialSavings: z.number(),
});

/**
 * 指定搭哪種車、整趟重算的方案（v3.37，決定 104）。跟 comparisonResults 分開放：那邊每段都是最便宜的車，
 * 混在一起「其他買法」會出現同一張通票好幾列、金額卻不同
 */
export const AlternativesSchema = z.object({
  /** 每段都搭最快的車 */
  fast: ComparisonResultSchema.optional(),
  /** 部分路段換成較快的車，每少搭 1 分鐘多付最少錢的那個 */
  balanced: ComparisonResultSchema.optional(),
  /** 旅客自己選的（LegInput.pick） */
  custom: ComparisonResultSchema.optional(),
});

/** 一段路的每種走法，單獨一張通票能不能搭完（v3.37，決定 104）。裝的是通票 id */
export const LegSupportSchema = z.object({
  leg: z.number().int().nonnegative(),
  options: z.array(z.object({
    covered: z.array(z.string()),
    /** 只打折、不是免費 */
    discounted: z.array(z.string()),
    uncertain: z.array(z.string()),
  })),
});

export const CompareResponseSchema = z.object({
  meta: MetaSchema,
  comparisonResults: z.array(ComparisonResultSchema),
  assumptions: z.array(AssumptionSchema).default([]),
  hints: z.array(HintSchema).default([]),
  alternatives: AlternativesSchema.default({}),
  legSupport: z.array(LegSupportSchema).default([]),
  /** AI 總結。只能複述引擎算出來的數字，由使用者明確觸發才生成 */
  aiSummary: z.string().optional(),
});

export type CompareResponse = z.infer<typeof CompareResponseSchema>;

// ==========================================
// 推導型別
// ==========================================

export type Provenance = z.infer<typeof ProvenanceSchema>;
export type DataFlag = z.infer<typeof DataFlagSchema>;
export type Validity = z.infer<typeof ValiditySchema>;
export type UsableOn = z.infer<typeof UsableOnSchema>;
export type HoursOfUse = z.infer<typeof HoursOfUseSchema>;
export type Discount = z.infer<typeof DiscountSchema>;
export type CoverageCondition = z.infer<typeof CoverageConditionSchema>;
export type CoverageMatch = z.infer<typeof CoverageMatchSchema>;
export type Coverage = z.infer<typeof CoverageSchema>;
export type Perk = z.infer<typeof PerkSchema>;
export type Source = z.infer<typeof SourceSchema>;
export type Evidence = z.infer<typeof EvidenceSchema>;
export type PurchaseQuote = z.infer<typeof PurchaseQuoteSchema>;
export type PurchaseNoteLine = { text: string; quotes: PurchaseQuote[] };
export type TransportCoverage = z.infer<typeof TransportCoverageSchema>;
export type TransportRule = z.infer<typeof TransportRuleSchema>;
export type CoverageScope = z.infer<typeof CoverageScopeSchema>;
export type NamedTerm = z.infer<typeof NamedTermSchema>;
export type StationTerm = z.infer<typeof StationTermSchema>;
export type PurchaseNotes = z.infer<typeof PurchaseNotesSchema>;
export type PurchaseChannel = z.infer<typeof PurchaseChannelSchema>;
export type Ticket = z.infer<typeof TicketSchema>;
export type ResidencyZone = z.infer<typeof ResidencyZoneSchema>;
export type Attraction = z.infer<typeof AttractionSchema>;
export type Access = z.infer<typeof AccessSchema>;
export type Pass = z.infer<typeof PassSchema>;
export type Itinerary = z.infer<typeof ItinerarySchema>;
export type ItineraryDay = z.infer<typeof ItineraryDaySchema>;
export type IncludedPlace = z.infer<typeof IncludedPlaceSchema>;
export type ItineraryItem = z.infer<typeof ItineraryItemSchema>;
export type Pending = z.infer<typeof PendingSchema>;
export type LegOption = z.infer<typeof LegOptionSchema>;
export type LegInput = z.infer<typeof LegInputSchema>;
export type TransportMode = z.infer<typeof TransportModeSchema>;
export type CityInfo = z.infer<typeof CityInfoSchema>;
export type FareCap = z.infer<typeof FareCapSchema>;
export type StationZone = z.infer<typeof StationZoneSchema>;
export type Hub = z.infer<typeof HubSchema>;
export type DayEndpoint = z.infer<typeof EndpointSchema>;
export type ManualRoute = z.infer<typeof ManualRouteSchema>;
export type Lodging = NonNullable<ItineraryDay["lodging"]>;
export type ComparisonResult = z.infer<typeof ComparisonResultSchema>;
export type Alternatives = z.infer<typeof AlternativesSchema>;
export type LegSupport = z.infer<typeof LegSupportSchema>;
export type ComparisonComponent = z.infer<typeof ComponentSchema>;
export type Assumption = z.infer<typeof AssumptionSchema>;
export type Hint = z.infer<typeof HintSchema>;

// ==========================================
// 顯示用的旗標文案。跟定義放在一起，避免兩邊走散。
// ==========================================

export const FLAG_MESSAGES: Record<DataFlag, string> = {
  MOCK_DATA: "示範資料，未經查證，請勿依此購票",
  SOURCE_NOT_OFFICIAL: "來源不是官方網站",
  STALE: "資料可能過期",
  PRICE_OUTLIER: "價格明顯偏離同類票券，請點來源確認",
  PASS_COSTS_MORE: "這張通票比它涵蓋的單票總和還貴",
  SOURCES_DISAGREE: "不同來源的價格不一致",
  INCOMPLETE: "資料不完整，未納入計算",
  BROKEN_COVERAGE: "涵蓋範圍指向不存在的票券",
  RULE_NOT_MODELLED: "這張票有我們尚未納入計算的規則",
  USER_PROVIDED: "你自己輸入的項目，沒有來源，也未納入通票涵蓋判斷",
  NAME_UNMATCHED: "條款上的設施名稱對不到這個景點，未計入通票涵蓋",
  ROUTE_UNAVAILABLE: "查不到這段路的大眾運輸，交通時間與費用未計入",
  PURCHASE_RESTRICTED: "這張票有購買限制，請看購買須知",
  ESTIMATED_LODGING: "住宿是區域，交通時間以代表車站估算",
  COVERAGE_UNCERTAIN: "有路段無法確定是否涵蓋，已先算成自付，出發前請向業者確認",
  ROUTE_ESTIMATED: "有路段的交通額度用完，以景點的到達路線估算，轉車、時間與票價不準",
};
