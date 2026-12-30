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

/**
 * 放在購買須知最前面的提醒（2026-12-31，Camilla 選乙）：機場版周遊卡的南海車票只能從機場搭到難波，
 * 契約沒有「限定方向」，只有這一張用得到就不加欄位，畫面照自付算，改用文字講清楚。
 */
const NOTE_FIRST: Record<string, string> = {
  pass_ATT_OSA_AMAZINGKIX: "票裡其實已含一趟南海電鐵關西機場→難波（普通、急行，只限這個方向）。比價金額把這趟算成自付，從機場進市區的話，實際會再省這筆車資。",
};

export function applySiteNoteText(passes: Pass[]): Pass[] {
  return passes.map(p => ({
    ...p,
    ...(NOTE_FIRST[p.id] ? { purchaseNotes: { ...p.purchaseNotes, note: NOTE_FIRST[p.id] + (p.purchaseNotes?.note ?? "") } } : {}),
    coverage: p.coverage.map(c => c.conditions.some(x => x.kind === "other" && FIXED[x.text])
      ? { ...c, conditions: c.conditions.map(x => x.kind === "other" && FIXED[x.text] ? { ...x, text: FIXED[x.text] } : x) }
      : c),
  }));
}
