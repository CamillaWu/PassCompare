/**
 * 每一條規則最後「算進排名」還是「不確定（待回答）」。
 *
 * 為什麼獨立一個檔（2026-12-30）：上線流程（pipeline verify）和 F6 誤報率評分（guard-precision）要用同一個判斷，
 * 各寫一份的話，改了流程分數不會跟著變。
 */
import { isMonthMinimum, READ_ONCE, type Unit } from "./autocheck";

export type Supported = "yes" | "no" | "unclear";

/**
 * 「不能搭」「要補錢」只有一次讀到，但原文找得到、AI 核對也說支持：直接採用，不再問（規則 8.11）。
 * 為什麼只放寬排除：沒人回答時排除本來就照用（publish），問了不改變金額，只是多吵一次；
 * 多採用一條排除只會少算省下的錢。「可以搭」放錯會把要付錢的路段算成免費，所以照樣問
 */
function onlyReadOnce(u: Pick<Unit, "field" | "reasons" | "evidence">): boolean {
  const once: string[] = Object.values(READ_ONCE);
  return u.field === "exclusions" && u.evidence.length > 0 && u.reasons.length > 0 && u.reasons.every(r => once.includes(r));
}

/**
 * 效期是「N 個月」照規則換算的最短天數，而且程式檢查全過：AI 說原文沒寫 28 天也採用（規則 8.13）。
 * 為什麼：換算是我們自己訂的（決定 49），原文本來就不會有 28；問旅客沒有意義
 */
export function isMonthRule(u: Pick<Unit, "field" | "value" | "evidence">): boolean {
  const days = u.value?.type === "flexible_days" ? u.value.withinDays : u.value?.days;
  return u.field === "validity" && isMonthMinimum(days, (u.evidence ?? []).map(e => e.quote));
}

export function finalOf(u: Pick<Unit, "field" | "passed" | "reasons" | "evidence" | "value">, ai: Supported | undefined): "算進排名" | "不確定（待回答）" {
  if (u.passed && isMonthRule(u)) return "算進排名";
  return ai === "yes" && (u.passed || onlyReadOnce(u)) ? "算進排名" : "不確定（待回答）";
}
