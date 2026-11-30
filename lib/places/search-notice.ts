/**
 * 搜尋框下面要不要說一句話（2026-11-30）。
 *
 * 起因：預覽網站沒設 Google 金鑰時，自動建議回傳空清單＋error，畫面什麼都不顯示，
 * Camilla 以為「沒反應」，查了很久才知道是金鑰。出錯與「真的找不到」要分開說，
 * 使用者才知道是該換個寫法，還是等一下再試。
 * 配額用完（degraded）不在這裡說：那時有示範地點可選，畫面另有降級說明。
 */
export function searchNotice(res: { suggestions?: unknown[]; error?: string; degraded?: unknown }, input: string): string | null {
  const count = res.suggestions?.length ?? 0;
  if (count > 0 || res.degraded) return null;
  if (res.error) return "搜尋暫時不能用，請稍後再試";
  return `找不到「${input}」，換個寫法試試，例如加上城市名`;
}
