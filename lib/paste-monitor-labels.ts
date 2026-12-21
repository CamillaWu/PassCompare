/**
 * 貼上行程、截圖／PDF 匯入的上線監控（2026-12-11 Camilla 選乙：每次讀行程記一筆數字紀錄）。
 * 欄位與指標的理由見 vault《【計畫】比價王：貼上行程與截圖匯入的上線監控》。
 *
 * 另開這個檔案（不放在 lib/paste-monitor.ts）：/admin 與規劃頁在瀏覽器跑，不能載入引用 lib/limits（node:crypto）的檔案。
 *
 * 只有數字與固定種類，沒有行程文字、地點名稱、網址、檔名、IP。
 * 編號是每次讀行程隨機產生的，只綁「這一次」，跟人、IP 都沒有關係
 */

/** 這次讀的是什麼。連結另外記網站種類（lib/paste/link.ts 的 LinkSite），不記網址 */
export type PasteSource = "text" | "link" | "image" | "pdf_text" | "pdf_scan" | "mixed";
export const SOURCE_LABEL: Record<PasteSource, string> = {
  text: "文字", link: "連結", image: "截圖", pdf_text: "有字 PDF", pdf_scan: "掃描 PDF", mixed: "混合",
};

/** 字數只記級距：欄位固定，也更難從字數認出是哪一份行程 */
export const CHAR_BUCKETS = ["0", "<500", "500-2k", "2k-5k", "5k+"] as const;
export const charBucket = (n: number) => (n === 0 ? "0" : n < 500 ? "<500" : n < 2000 ? "500-2k" : n < 5000 ? "2k-5k" : "5k+");

/** 讀的時候伺服器算出來的（A 段） */
export interface PasteRun {
  id: string;
  /** 只到小時（台灣時間 ISO 字串），夠排序與分天，不留到分秒 */
  at: string;
  source: PasteSource;
  site?: string;
  /** 讀出來主要在哪個熱門地區的代號（例 hokkaido），整份在冷門地區是 other；2026-12-21 起才記（規則 1.19） */
  region?: string;
  chars: (typeof CHAR_BUCKETS)[number];
  images: number;
  pdfs: number;
  docs: number;
  /** ok／unreadable／gemini_error／place_error／place_timeout／no_maps_key／too_long／link_<原因> */
  status: string;
  model?: string;
  /** 免費或付費金鑰：照 Vercel 環境變數 GEMINI_KEY_TIER（free／paid），沒設寫 unknown。金鑰本身看不出是哪一種 */
  keyTier?: string;
  admin: boolean;
  days?: number;
  places?: number;
  /** 讀不懂、落成自訂項目的 */
  custom?: number;
  unscheduled?: number;
  unsearched?: number;
  transportLines?: number;
  /** 標黃（要你確認）：總數與兩種原因 */
  pending?: number;
  pendingName?: number;
  pendingFar?: number;
  promptTokens?: number;
  outputTokens?: number;
  usd?: number;
  googleCalls?: number;
  /** 從收到請求到回應，幾秒 */
  sec: number;
}

/**
 * 讀完之後使用者做了什麼（B 段），規劃頁送、加回同一筆。只收這幾個名稱。
 * result 帶一個數字：走到比價結果時還剩幾筆黃
 */
export const PASTE_EVENTS = {
  confirm: "確認黃色：對，是這裡",
  pick: "確認黃色：換成候選",
  del_pending: "刪掉匯入的地點（原本是黃的）",
  del: "刪掉匯入的地點（原本沒標黃）",
  add: "讀完後自己加的地點",
  undo: "按了復原",
  result: "走到比價結果",
} as const;
export type PasteEvent = keyof typeof PASTE_EVENTS;
/** 走到結果時還剩幾筆黃，存在這個欄位 */
export const PENDING_LEFT = "pending_left";

export type PasteActions = Partial<Record<PasteEvent | typeof PENDING_LEFT, number>>;
export interface PasteRunRow extends PasteRun { actions: PasteActions }

/** /admin 的指標與警戒線（文件「從欄位算出來的指標」；先訂，看到真資料再調） */
export interface PasteMetric { label: string; value: number | null; text: string; bad: boolean; note: string }

const pct = (v: number) => `${Math.round(v * 100)}%`;

export function pasteMetrics(rows: PasteRunRow[]): PasteMetric[] {
  // 次數用完、太長是使用者那邊的事，不算進成功率的分母
  const tried = rows.filter(r => r.status !== "too_long");
  const ok = rows.filter(r => r.status === "ok");
  const sum = (f: (r: PasteRunRow) => number | undefined) => ok.reduce((n, r) => n + (f(r) ?? 0), 0);
  const places = sum(r => r.places);
  const pending = sum(r => r.pending);
  const confirm = sum(r => r.actions.confirm);
  const pick = sum(r => r.actions.pick);
  const wrong = pick + sum(r => r.actions.del) + sum(r => r.actions.del_pending);
  const undo = ok.filter(r => (r.actions.undo ?? 0) > 0).length;
  const usd = sum(r => r.usd);
  const m = (label: string, num: number, den: number, badIf: (v: number) => boolean, note: string, fmt = pct): PasteMetric => {
    const value = den ? num / den : null;
    return { label, value, text: value === null ? "—" : `${fmt(value)}（${num}／${den}）`, bad: value !== null && badIf(value), note };
  };
  return [
    m("讀成功率", ok.length, tried.length, v => v < 0.85, "低於 85% 標紅"),
    m("標黃比例", pending, places, v => v > 0.2, "標黃 ÷ 讀出的地點，高於 20% 標紅"),
    m("黃色誤報率", confirm, confirm + pick, v => v > 0.5, "「對，是這裡」÷ 有處理的黃色，高於 50% 標紅：黃色大多是虛驚"),
    m("線上準確率（F12 線上版）", Math.max(0, places - wrong), places, v => v < 0.9, "1 −（換成候選＋刪掉的匯入地點）÷ 地點。刪掉也可能只是不想去，會偏低。低於 90% 標紅"),
    m("復原率", undo, ok.length, v => v > 0.2, "按復原 ÷ 成功，高於 20% 標紅"),
    { label: "每次花費", value: ok.length ? usd / ok.length : null, text: ok.length ? `US$${(usd / ok.length).toFixed(4)}` : "—", bad: false, note: "Gemini 估計美元 ÷ 成功次數（免費金鑰實際不收錢，照付費價估）" },
  ];
}

/** /admin 用的結果說明（介面文字用中文） */
const STATUS_LABEL: Record<string, string> = {
  ok: "成功", unreadable: "讀不出地點", gemini_error: "AI 沒回應", place_error: "對地點出錯",
  place_timeout: "對地點超時", no_maps_key: "沒設地圖金鑰", too_long: "太長",
};
export const statusLabel = (s: string) => STATUS_LABEL[s] ?? (s.startsWith("link_") ? `連結讀不到（${s.slice(5)}）` : s);
