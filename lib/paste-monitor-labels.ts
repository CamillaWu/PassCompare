/**
 * 貼上行程、截圖／PDF 匯入的上線監控（2026-12-11 Camilla 選乙：每次讀行程記一筆數字紀錄）。
 * 欄位與指標的理由見 vault《【計畫】比價王：貼上行程與截圖匯入的上線監控》。
 *
 * 另開這個檔案（不放在 lib/paste-monitor.ts）：/admin 與規劃頁在瀏覽器跑，不能載入引用 lib/limits（node:crypto）的檔案。
 *
 * 只有數字與固定種類，沒有行程文字、地點名稱、網址、檔名、IP。
 * 編號是每次讀行程隨機產生的，只綁「這一次」，跟人、IP 都沒有關係
 */

/** 這次讀的是什麼。link 是 2026-12-29 以前貼網址匯入留下的（規則 1.11 拿掉了，不再新增）；紀錄留 90 天，標籤要留到舊紀錄都過期 */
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
  /** 只有舊的貼網址紀錄有：網站種類，不是網址 */
  site?: string;
  /** 讀出來主要在哪個熱門地區的代號（例 hokkaido），整份在冷門地區是 other；2026-12-21 起才記（規則 1.19） */
  region?: string;
  chars: (typeof CHAR_BUCKETS)[number];
  images: number;
  pdfs: number;
  docs: number;
  /** ok／unreadable／gemini_error／place_error／place_timeout／no_maps_key／too_long（舊紀錄另有 link_<原因>） */
  status: string;
  model?: string;
  /** 提示詞版本：提示詞全文的 8 碼指紋（lib/paste/read.ts promptVersion，文字版與附檔版不同）；2026-12-22 起才記（規則 1.20） */
  prompt?: string;
  /** Claude 讀的寫 claude；Gemini 讀的照 Vercel 環境變數 GEMINI_KEY_TIER（free／paid），沒設寫 unknown（金鑰本身看不出是哪一種）。
   *  2026-12-22 起 /admin 把 claude 顯示成「Claude」：以前一律落到「?」，看起來像沒設好 */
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

/**
 * /admin 的指標與警戒線（功能規格 1.15；門檻先訂，看到真資料再調）。
 * 2026-12-22 Camilla 選乙：照三個問題分組、白話名稱、燈號、帶實際數字的一句說明。
 * 為什麼：舊版只有「標黃比例」「黃色誤報率」這類術語和算式，她看不出是什麼、高好還是低好
 */
export const PASTE_GROUPS = ["① 讀得出來嗎？", "② 讀得對嗎？", "③ 使用者滿意、花得起嗎？"] as const;

/** 分母少於這個數，燈號改「次數太少」：跟規則 7.8「少於 20 個分頁標人太少」同一條線 */
export const PASTE_FEW = 20;

export interface PasteMetric {
  /** 第幾組（PASTE_GROUPS 的索引） */
  group: number;
  /** 白話名稱 */
  label: string;
  value: number | null;
  /** 大數字，例如「98%」 */
  big: string;
  /** 大數字後面的分子／分母，例如「42／43」 */
  text: string;
  /** 超過門檻：燈號「要處理」，也列進「要處理」分頁 */
  bad: boolean;
  /** 分母少於 PASTE_FEW：先別下結論 */
  few: boolean;
  /** 越高越好、越低越好；花費不分 */
  better?: "high" | "low";
  /** 一句帶實際數字的白話說明 */
  note: string;
  /** 怎麼算、門檻（放 ⓘ） */
  how: string;
}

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
  const m = (group: number, label: string, num: number, den: number, better: "high" | "low", line: number, note: string, how: string): PasteMetric => {
    const value = den ? num / den : null;
    const bad = value !== null && (better === "high" ? value < line : value > line);
    return { group, label, value, big: value === null ? "—" : pct(value), text: den ? `${num}／${den}` : "", bad, few: den < PASTE_FEW, better, note, how: `${how}。${better === "high" ? "低於" : "高於"} ${pct(line)} 要處理` };
  };
  return [
    m(0, "讀得出來的比例", ok.length, tried.length, "high", 0.85,
      tried.length ? `讀了 ${tried.length} 次，${ok.length} 次讀出地點` : "還沒有人讀過行程",
      "讀出地點的次數 ÷ 讀的次數（太長被擋的不算）"),
    m(1, "讀對的地點", Math.max(0, places - wrong), places, "high", 0.9,
      places ? `${places} 個地點裡，${wrong} 個被使用者換掉或刪掉` : "還沒有讀出地點",
      "1 −（換成候選＋刪掉的匯入地點）÷ 讀出的地點。刪掉也可能只是不想去，所以會偏低"),
    m(1, "要使用者確認的地點", pending, places, "low", 0.2,
      places ? `${places} 個裡有 ${pending} 個網站拿不準，在規劃頁標黃請使用者確認` : "還沒有讀出地點",
      "標黃的地點 ÷ 讀出的地點。標黃＝名字對不上，或離同一天其他地點太遠"),
    m(1, "標黃後其實沒錯", confirm, confirm + pick, "low", 0.5,
      confirm + pick ? `使用者處理過 ${confirm + pick} 個黃色，${confirm} 個按「對，是這裡」＝白擔心` : "還沒有人處理過黃色",
      "按「對，是這裡」÷ 使用者處理過的標黃（對＋換成候選）"),
    m(2, "讀完按復原", undo, ok.length, "low", 0.2,
      ok.length ? `讀成功 ${ok.length} 次，${undo} 次讀完又按復原（整份不要了）` : "還沒有讀成功的",
      "按復原的次數 ÷ 讀成功的次數"),
    { group: 2, label: "每次花費", value: ok.length ? usd / ok.length : null, big: ok.length ? `US$${(usd / ok.length).toFixed(4)}` : "—", text: "", bad: false, few: false,
      note: "照付費價估，免費金鑰實際不收錢", how: "AI 估計美元 ÷ 讀成功的次數。不設門檻" },
  ];
}

/** /admin 用的結果說明（介面文字用中文） */
const STATUS_LABEL: Record<string, string> = {
  ok: "成功", unreadable: "讀不出地點", gemini_error: "AI 沒回應", place_error: "對地點出錯",
  place_timeout: "對地點超時", no_maps_key: "沒設地圖金鑰", too_long: "太長",
};
export const statusLabel = (s: string) => STATUS_LABEL[s] ?? (s.startsWith("link_") ? `連結讀不到（${s.slice(5)}）` : s);
