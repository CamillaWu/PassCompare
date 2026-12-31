/**
 * 自己人不算進漏斗（規則 7.11，2026-12-31 Camilla 同意，決定 149）。
 * 業界叫「排除內部流量」：人少的時候，自己測幾十次就蓋過真的旅客，漏斗變成在分析我們的習慣。
 *
 * 純判斷、不碰 Upstash 也不碰 node，瀏覽器、伺服器、驗收題都用同一份。
 * 原則：認不出來就算旅客。少算旅客會以為沒人用，比多算幾次自己人嚴重。
 */

/** 瀏覽器送來的事件前面加這個＝這個瀏覽器做過記號（/?me=1）或是程式控制的；存進 Upstash 的次數也用同一個開頭 */
export const OWN_PREFIX = "own:";

/** 這天起才有記號；更早的紀錄分不出是誰（表格說明會寫）。PR 合併那天要對一次 */
export const OWN_SINCE = "2027-01-01";

/**
 * Claude/：Claude 桌面版內建的瀏覽器，名稱裡自帶（2026-12-31 實際打開看過），測試多半用它。
 * vercel-screenshot：Vercel 替部署拍縮圖的程式。(?<!cu)：Cubot 是手機品牌，名稱以 bot 結尾但是真的人
 */
const BOT_UA = /headless|(?<!cu)bot\b|crawler|spider|vercel-screenshot|\bclaude\//i;

export interface VisitFacts {
  /** 哪個環境：Vercel 給的 production／preview；本機是 development */
  env: string;
  /** 登入 /admin 的瀏覽器 */
  admin: boolean;
  userAgent: string;
}

/**
 * 沒有 VERCEL_ENV 時（Vercel 設定關掉系統變數）退回 NODE_ENV：預覽會被當成正式站，頂多多算幾次；
 * 反過來寫的話，正式站的旅客會整批消失
 */
export const visitEnv = (vercelEnv = process.env.VERCEL_ENV, nodeEnv: string | undefined = process.env.NODE_ENV) => vercelEnv || nodeEnv || "development";

export const isOwnVisit = (v: VisitFacts): boolean => v.env !== "production" || v.admin || BOT_UA.test(v.userAgent);

const MARK_KEY = "pc-own";
interface OwnWindow {
  location: { search: string };
  navigator: { webdriver?: boolean };
  localStorage: Pick<Storage, "getItem" | "setItem" | "removeItem">;
}

/**
 * 瀏覽器端：網址帶 ?me=1 就記住這個瀏覽器是自己人，?me=0 取消。
 * 要有這個，是因為手機不想輸入管理者密碼，Claude 操作的瀏覽器也沒有密碼
 */
export function browserIsOwn(w: OwnWindow): boolean {
  if (w.navigator.webdriver) return true;
  const me = new URLSearchParams(w.location.search).get("me");
  try {
    if (me === "1") w.localStorage.setItem(MARK_KEY, "1");
    if (me === "0") w.localStorage.removeItem(MARK_KEY);
    return w.localStorage.getItem(MARK_KEY) === "1";
  } catch { return me === "1"; } // 存不了記號（例如瀏覽器擋掉）：至少這一頁算對
}
