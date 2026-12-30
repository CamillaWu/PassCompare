/**
 * Go City 官網標註的中文說明寫反了，這裡改成對的（2026-12-30，做 F6 評測時 AI 核對抓到）。
 *
 * 為什麼不直接改 extracted/：那些檔由 publish 產生，重跑會蓋掉；而且同一句散在三十幾張票裡，改一處比較不會漏。
 * 原本所有標註都接同一句「標註期間或過了期限就用不了」，對「Closed…」是對的，
 * 對「Weekends only」「Available until…」意思剛好相反：旅客會以為週末不能去。
 * 只改給人看的說明，不影響算錢。
 */
import type { Pass } from "../types/schema";

const FIXED: Record<string, string> = {
  "官網標註「Weekends only」，標註期間或過了期限就用不了": "官網標註「Weekends only」，只有週末能用",
  "官網標註「Available until Dec 31」，標註期間或過了期限就用不了": "官網標註「Available until Dec 31」，12/31 之後就用不了",
  "官網標註「Seasonal」，標註期間或過了期限就用不了": "官網標註「Seasonal」，只有部分季節開放，官網沒寫哪幾個月，去之前先查",
};

export function applySiteNoteText(passes: Pass[]): Pass[] {
  return passes.map(p => ({
    ...p,
    coverage: p.coverage.map(c => c.conditions.some(x => x.kind === "other" && FIXED[x.text])
      ? { ...c, conditions: c.conditions.map(x => x.kind === "other" && FIXED[x.text] ? { ...x, text: FIXED[x.text] } : x) }
      : c),
  }));
}
