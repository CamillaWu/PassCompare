/**
 * 回報問題（2026-12-09 Camilla 選乙：站內小表單）：瀏覽器與伺服器共用的類型與長度上限。
 * 放在沒有 node 模組的檔案，表單元件才能引用
 */
export const FEEDBACK_KINDS = {
  price: "價格不對",
  pass_rule: "通票規則不對",
  not_found: "找不到地方",
  transport: "交通算錯",
  other: "其他",
} as const;
export type FeedbackKind = keyof typeof FEEDBACK_KINDS;

/** 長度上限：擋灌爆儲存，也擋有人把整份文件貼進來 */
export const FEEDBACK_MAX = { text: 1000, email: 200, result: 600, trip: 4000 } as const;

/** 存下來、/admin 看到的一筆 */
export interface FeedbackEntry {
  /** 送出時間（ISO） */
  at: string;
  kind: FeedbackKind;
  text: string;
  email?: string;
  /** 自動附上的比價結果摘要（買法名稱與金額，不是個資） */
  result?: string;
  /** 使用者自己勾了才有：每天的地點名稱與順序 */
  trip?: string;
}
