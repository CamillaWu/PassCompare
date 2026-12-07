import type { SearchResults } from "./types/schema";

/**
 * 示範資料警告要說什麼（2026-12-07 Camilla 選甲）。
 *
 * 為什麼不再一律說「全部是編造的」：北海道的通票已經是讀官方條款產生的真資料（有 review 欄位），
 * 只有景點門票價格還是手寫。警告說錯，跟沒有警告一樣會誤導；而且整頁都喊「請勿依此購票」，
 * 使用者會連真的那部分也不信。
 *
 * 等景點門票換成真資料（看板 MVP 第 4 張），那個地區就不該再帶 MOCK_DATA，這裡自然回 null。
 * 回 null＝不用顯示警告
 */
export function demoNotice(data: Pick<SearchResults, "meta" | "passes">): { title: string; body: string } | null {
  if (!data.meta?.flags?.includes("MOCK_DATA")) return null;
  const readFromTerms = data.passes.some(p => p.review);
  if (readFromTerms) {
    return {
      title: "景點門票價格還沒對過官網。",
      body: "通票的價格與規則讀自官方條款；景點門票價格是人工整理的，購買前請看官網。",
    };
  }
  return {
    title: "示範資料，請勿依此購票。",
    body: "這個地區的票價、來源連結與更新時間都是人工整理的，沒有經過查證。",
  };
}
