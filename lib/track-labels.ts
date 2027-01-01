/**
 * 埋點的事件名稱與說明（2026-12-08 Camilla 選甲：自己記在 Upstash、/admin 看）。
 * 事件清單的正本是 vault《【埋點】比價王：埋點規劃》，加、改、刪要先改那份。另開這個檔案，是因為瀏覽器端（送事件、/admin 表格）也要用，
 * 不能載入 lib/track.ts 引用的 lib/limits（用到 node:crypto）。
 *
 * 只收這裡列的固定名稱：伺服器照這張表檢查，別的名稱一律丟掉，
 * 這樣欄位不會無限長出來，也不可能被塞進行程內容、地點名稱這類個資（資安清單第 7 條）。
 */

/** 漏斗四步（Camilla 2026-12-08 同意）：用「到了第幾步、第幾步就沒了」回答 V2「願不願意排 3 個以上才看結果」 */
export const STEPS = {
  home: "開了首頁",
  first_place: "加了第一個地點",
  three_places: "排了 3 個以上",
  result: "看到比價結果",
} as const;
export type Step = keyof typeof STEPS;

/** 點了哪一種連結（T1、T3：會不會去點來源）。只記種類，不記網址 */
export const LINKS = {
  source: "來源",
  buy: "購買管道「前往」",
  official: "官網",
  maps: "Google Maps",
} as const;
export type LinkKind = keyof typeof LINKS;

/** 看到結果時行程的大小，分級只記數字範圍（V2）。分級而不記確切數字，是為了欄位固定、也更難認出是誰 */
export const PLACE_BUCKETS = ["1-2", "3-5", "6-10", "11+"] as const;
export const DAY_BUCKETS = ["1", "2-3", "4-7", "8+"] as const;
export const placeBucket = (n: number) => (n <= 2 ? "1-2" : n <= 5 ? "3-5" : n <= 10 ? "6-10" : "11+");
export const dayBucket = (n: number) => (n <= 1 ? "1" : n <= 3 ? "2-3" : n <= 7 ? "4-7" : "8+");

/** 外部服務呼叫（成本模型、F3）。只算真的打出去的次數，名稱跟失敗記帳同一套 */
export const CALLS = {
  search: "搜尋框建議（Places）",
  place_details: "地點座標（Places）",
  stations: "附近車站（Places）",
  popular: "熱門景點（Places）",
  text_search: "貼上行程找地點（Places 文字搜尋）",
  routes: "路線（Google Routes）",
  navitime: "路線（NAVITIME）",
  geocode: "住宿地址（Geocoding）",
  gemini: "貼上行程讀行程（Gemini）",
  // 2026-12-16 起讀行程改用 Claude（lib/paste/read.ts），分開記才看得出 Claude 額度用多快、退回 Gemini 幾次
  claude: "貼上行程讀行程（Claude）",
} as const;
export type CallService = keyof typeof CALLS;

/** 瀏覽器送得出的事件（外部呼叫只由伺服器記，不給瀏覽器送，免得被灌數字） */
export const CLIENT_EVENTS: readonly string[] = [
  ...Object.keys(STEPS).map(s => `step:${s}`),
  "step:result_sample",
  ...Object.keys(LINKS).map(l => `link:${l}`),
  ...PLACE_BUCKETS.map(b => `places:${b}`),
  ...DAY_BUCKETS.map(b => `days:${b}`),
];

/**
 * 分頁匿名編號（規則 7.6，2026-12-19 Camilla 選乙）：瀏覽器在 sessionStorage 產生 10 個小寫英數字，
 * 只活在這個分頁。伺服器只收這個格式，別的一律當沒帶編號（次數照記，分頁紀錄不記）
 */
export const SID_RE = /^[a-z0-9]{10}$/;

/**
 * 每一步在分頁紀錄裡是一個位元，同一個分頁的值用加的就等於「走到過哪幾步」。
 * 能用加的，是因為瀏覽器每步每分頁只送一次（lib/track-client.ts 的 once）
 */
export const STEP_BITS: Record<Step | "result_sample", number> = { home: 1, first_place: 2, three_places: 4, result: 8, result_sample: 16 };

/** 從開首頁到這一步花多久，只記這三步（第 1 步一定是 0 秒） */
export const TIMED_STEPS: readonly Step[] = ["first_place", "three_places", "result"];

/**
 * 分頁紀錄每天最多幾欄（規則 7.6 每天最多約 500 個分頁）。一個分頁最多 5 欄（走到哪幾步、窄／寬螢幕、3 個時間）。
 * 設上限是怕有人寫程式一直換編號灌資料：沒上限時 Upstash 免費版 250 MB 幾天就能被塞滿，連每人每天上限都一起壞掉
 */
export const MAX_TAB_FIELDS = 2500;

/** 解開後的一個分頁（給 /admin 算漏斗） */
export interface TabSession {
  /** 第一次出現是幾天前（0＝今天） */
  day: number;
  steps: (Step | "result_sample")[];
  /** 窄螢幕（手機、直放平板，結果在分頁裡）；寬螢幕是 false */
  narrow: boolean;
  /** 從第一次送埋點到這一步的秒數 */
  sec: Partial<Record<Step, number>>;
}

export interface TrackSummary {
  days: string[];
  counts: Record<string, number[]>;
  /** 分頁紀錄（規則 7.6）。只有登入的管理者拿得到 */
  tabs: TabSession[];
  /** 哪幾天分頁數到了上限（之後的分頁那天只記次數） */
  cappedDays: string[];
}
