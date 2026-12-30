import type { RegionStatus } from "./queue";
import { NEW_REGIONS_PER_DAY } from "./daily-limit";

/**
 * 冷門地區說明條、分頁按鈕、比價區的文字（UJM B 站背景讀取，2026-12-16 Camilla 看過草圖 flow-wait）。
 * 放在 lib：驗收腳本不靠 Next.js 就能測每種狀態說的話。
 *
 * 原則：只說做得到的事。排隊服務連不上（unavailable）就不說「已排進讀取」，照舊只說沒資料。
 */

/** 2026-12-18 → 12/18 */
export const md = (day?: string) => (day ? `${Number(day.slice(5, 7))}/${Number(day.slice(8, 10))}` : "");

export interface ColdNote {
  /** amber＝等待或沒資料；green＝讀好了 */
  tone: "amber" | "green";
  text: string;
}

/**
 * 說明條一行。dayText：「第 4～5 天」；hotNames：同一份行程的熱門地區（不影響它們的比價要說清楚）
 */
export function coldNote(st: RegionStatus | undefined, name: string, dayText: string, hotNames: string[]): ColdNote {
  const notCounted = `${dayText}在${name}的地點先不算進比價${hotNames.length ? `，不影響${hotNames.join("、")}的比價` : ""}`;
  // 行程本來就自動存在瀏覽器（UJM H 站）：通知選甲＝只在網站上，所以要告訴他回來就會更新
  const comeBack = "這份行程已自動存在這台裝置，好了回來打開就會更新。";
  switch (st?.status) {
    case "queued":
      // 不寫預計日期（2026-12-16 Camilla 改成每區等她同意才讀，沒有固定節奏）
      return { tone: "amber", text: `${name}還沒有通票資料，已排進讀取（第 ${st.position} 位）。${notCounted}。${comeBack}` };
    case "reading":
      return { tone: "amber", text: `正在讀${name}的通票。${notCounted}。${comeBack}` };
    case "failed":
      return { tone: "amber", text: `${name}的通票這次沒讀成（${st.failReason ?? "官網讀不到"}），${st.retryOn ? `${md(st.retryOn)} 會再試` : "之後會再試"}。${notCounted}。` };
    case "done":
      return { tone: "green", text: `${name}的通票讀好了${st.doneAt ? `（${md(st.doneAt.slice(0, 10))}）` : ""}${st.passCount ? `，多了 ${st.passCount} 張` : ""}，比價已更新。` };
    case "full":
      return { tone: "amber", text: `${name}還沒有通票資料，現在排隊的地區太多，暫時排不進去。${notCounted}。` };
    default:
      return { tone: "amber", text: `${name}還沒有通票資料，${notCounted}。` };
  }
}

/** 真的排進隊伍（或已經讀過）才算：瀏覽器記「送過了」7 天不再送，沒排到的記了，明天打開就不會自動排（規則 2.16） */
export const inQueue = (status: RegionStatus["status"]) => status === "queued" || status === "reading" || status === "done" || status === "failed";

/** 今天名額用完、沒排進去的地區（規則 2.16）：合成一條，原因只說一次。dayText 是這幾區合起來的天數 */
export function limitNote(names: string[], dayText: string, hotNames: string[]): ColdNote {
  const where = names.length > 1 ? "這些地區" : names[0];
  return {
    tone: "amber",
    text: `${names.join("、")}還沒有通票資料，今天先不排：每人每天最多排 ${NEW_REGIONS_PER_DAY} 個新地區。明天再打開這份行程，會自動排進去。${dayText}在${where}的地點先不算進比價${hotNames.length ? `，不影響${hotNames.join("、")}的比價` : ""}。`,
  };
}

/** 灰色分頁按鈕上的小字 */
export function coldTabLabel(st: RegionStatus | undefined): string {
  switch (st?.status) {
    case "queued": return "⏳ 排隊中";
    case "reading": return "讀取中";
    case "failed": return "這次沒讀成";
    case "done": return "新";
    case "limit": return "明天再排";
    default: return "沒有通票資料";
  }
}

/**
 * 看冷門地區分頁、或整份行程都在冷門地區時，比價區放的話（取代以前的 ¥0「全部單買最划算」：
 * 那是借來的北海道資料包算出來的，冷門地點根本沒算進去，容易被當成結論）
 */
export function coldResultText(st: RegionStatus | undefined, name: string): { title: string; body: string } {
  if (st?.status === "queued" || st?.status === "reading") {
    return { title: `${name}的票還在排隊，這段先不算`, body: "讀好之前不顯示「最划算」，免得把沒算到的當成結論。讀好了回來打開這份行程就會更新。" };
  }
  if (st?.status === "failed") return { title: `${name}的票這次沒讀成，這段先不算`, body: st.retryOn ? `${md(st.retryOn)} 會再試。` : "之後會再試。" };
  if (st?.status === "limit") return { title: `${name}還沒有通票資料，這段先不算`, body: `每人每天最多排 ${NEW_REGIONS_PER_DAY} 個新地區，今天排滿了。明天再打開這份行程，會自動排進去。` };
  return { title: `${name}還沒有通票資料，這段先不算`, body: "沒有資料之前不顯示「最划算」，免得把沒算到的當成結論。" };
}
