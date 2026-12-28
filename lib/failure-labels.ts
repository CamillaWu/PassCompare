/**
 * 失敗記帳的名稱與說明（lib/failure-log.ts 用）。另開一個檔案，是因為 /admin 頁面在瀏覽器跑，
 * 不能載入 failure-log 引用的 lib/limits（用到 node:crypto）
 */

export const FAILURE_SERVICES = {
  search: "搜尋框建議",
  place_details: "地點座標",
  stations: "附近車站",
  popular: "熱門景點",
  routes: "路線（Google）",
  navitime: "路線（NAVITIME）",
  geocode: "住宿地址",
  // 2026-12-10 拆成兩行（Camilla 選乙）：央行失敗影響所有外幣，補澳門幣失敗只影響澳門，分開才知道嚴不嚴重
  fx: "匯率（央行）",
  fx_extra: "匯率（央行沒有的貨幣，Frankfurter 補充）",
  paste: "貼上行程",
  // 2026-12-10：讀行程時對地點打 Google 出錯，原本默默當成「沒搜到」，/admin 看不到
  paste_place: "貼上行程：對地點（Google）",
} as const;
export type FailureService = keyof typeof FAILURE_SERVICES;

/** 固定的原因。http_ 開頭的後面接狀態碼（例 http_403） */
export type FailureReason =
  | "quota" | "no_key" | "network" | `http_${number}`
  | "used_up" | "store_unavailable" | "paused" | "per_person"
  | "gemini_error" | "place_error" | "place_timeout" | "no_maps_key"
  // 貼網址匯入 2026-12-29 拿掉了，不再新增；舊紀錄過期前要有標籤
  | "link_fetch"
  // 匯率：回應格式不對或缺資料；央行第一次失敗、重試成功（使用者沒感覺，但要看得出常不常發生）
  | "bad_data" | "retried"
  // 2026-12-10 外部服務加了逾時（lib/failure-log.ts EXTERNAL_TIMEOUT_MS），逾時跟連不上分開記
  | "timeout"
  // NAVITIME 查太快、試三次都被擋（規則 6.17）。跟 quota 分開：額度還有，不用等重置
  | "busy";

export const REASON_LABEL: Record<string, string> = {
  quota: "配額用完",
  no_key: "沒設金鑰",
  network: "連線失敗或逾時",
  used_up: "每月額度用完",
  per_person: "同一個人今天查太多次（沒打出去）",
  paused: "額度用完，暫停中（沒打出去）",
  store_unavailable: "記帳（Upstash）連不上",
  gemini_error: "Gemini 沒回應",
  place_error: "對地點出錯（已退次數）",
  place_timeout: "對地點超過 55 秒（已退次數）",
  no_maps_key: "沒設地圖金鑰（已退次數）",
  link_fetch: "貼連結：網頁抓不到（沒扣次數；功能已拿掉，舊紀錄才有）",
  bad_data: "回應格式不對或缺資料",
  timeout: "逾時（等超過 10 秒）",
  busy: "查太快被擋（額度還有）",
  retried: "第一次失敗、重試成功（使用者沒感覺）",
};
/** 畫面用的原因說明；http_403 這種寫成「HTTP 403」 */
export const reasonLabel = (r: string) => REASON_LABEL[r] ?? (r.startsWith("http_") ? `HTTP ${r.slice(5)}` : r);

export interface FailureRow { service: string; reason: string; counts: number[] }
