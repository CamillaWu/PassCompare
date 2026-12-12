/**
 * 對話讀的通票：程式檢查沒通過的項目，哪些可以照樣上線（程式審查 中7，2026-12-12）。
 *
 * 為什麼獨立一個檔：以前 pipeline.ts 的 publish 裡有三個判斷式疊在一起（12-11 一天內三串各加一個），
 * 範圍互相重疊，其中一個還靠 autocheck 錯誤訊息的開頭文字比對，文案一改就悄悄失效。
 * 合成這一個函式，訊息開頭改成跟 autocheck 共用同一組常數，並有驗收題固定每種情況的結果。
 *
 * 放行的共同理由（CLAUDE.md 規則 3）：這些項目的「不確定」已經寫在值上，引擎不會拿它算錢，
 * 放行不會讓通票算得更划算；擋住反而整張票上不了。其他沒通過的（引文找不到、數字對不上）照樣擋。
 */

/** autocheck「④ 寫清楚」這一關的三種訊息開頭。autocheck 產生訊息、這裡判斷，都用這一組 */
export const UNCLEAR_REASON = {
  unclear: "條款沒寫清楚",
  conflicting: "條款各來源說法衝突",
  incompleteStations: "車站清單不完整",
} as const;
const UNCLEAR_PREFIXES = Object.values(UNCLEAR_REASON);

export interface CheckedUnit {
  field: string;
  passed: boolean;
  reasons: string[];
  value?: { certainty?: string; scope?: { incomplete?: boolean } } | null;
}

/**
 * 沒通過檢查的這一項可不可以照樣上線。四種情況放行：
 *  1. 讀的人已在值上標「沒寫清楚」或「站表不完整」的交通規則與除外（決定 68，Camilla 2026-12-11 選甲）：
 *     範圍只有地圖、只列起訖站、原文只寫「指定區域」這類。就算同時有別的檢查沒過也放行，因為整條都不算錢
 *  2. 標「各來源說法衝突」的交通規則，而且沒通過的理由只有「寫清楚」這一關：
 *     衝突的規則如果還有引文找不到之類的問題，代表可能是讀錯，不放行
 *  3. 人看過確認的欄位（pipeline OUTPUT 的 humanConfirmed）
 *  4. 起算方式條款沒寫、值是空的（Camilla 2026-12-09 選甲：留空上線）
 */
export function publishTolerates(u: CheckedUnit, humanConfirmed: readonly string[] = []): boolean {
  if (u.passed) return true;
  if (humanConfirmed.includes(u.field)) return true;
  if (u.field === "startTrigger" && u.value == null) return true;
  const transport = u.field === "rules" || u.field === "exclusions";
  if (transport && (u.value?.certainty === "unclear" || u.value?.scope?.incomplete === true)) return true;
  return u.field === "rules" && u.reasons.length > 0 && u.reasons.every(r => UNCLEAR_PREFIXES.some(p => r.startsWith(p)));
}
