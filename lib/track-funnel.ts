import { STEPS, type Step, type TabSession } from "./track-labels";

/**
 * /admin 的漏斗怎麼算（規則 7.8，2026-12-19 Camilla 選乙）。純計算、不碰 Upstash，
 * 所以瀏覽器（/admin 切換時間範圍）和驗收題都能直接用。
 *
 * 起點是「開了首頁」的分頁：用分享連結直接進結果頁的人沒有第 1 步，算進去會讓第 4 步比第 1 步還多，轉換率失真，
 * 所以另外列一行「沒經過首頁」。每一步只看「有開首頁、也到了這一步」的分頁（不要求中間每一步都有，
 * 貼上行程一次加 8 個地點會同時送第 2、3 步，但順序可能顛倒）。
 */

/** 少於這個數的分頁，百分比只當參考（規則 7.8）：20 個分頁裡 1 個人就差 5%，看起來像趨勢其實是雜訊 */
export const FEW_TABS = 20;

export interface FunnelRow {
  step: Step;
  count: number;
  /** 占第 1 步（0～1） */
  ofFirst: number;
  /** 占上一步（0～1）；第 1 步沒有 */
  ofPrev?: number;
  /** 到了上一步、沒到這一步的分頁數（在這兩步之間離開的） */
  left?: number;
  /** 從這個分頁第一次送埋點（通常就是開首頁）到這一步的秒數中位數 */
  medianSec?: number;
}

export interface Funnel {
  /** 開了首頁的分頁數（起點） */
  base: number;
  /** 有分頁編號、但沒經過首頁的分頁數（例如點分享連結直接進來） */
  noHome: number;
  rows: FunnelRow[];
  /** 最遠走到第幾步：home 只開首頁 … result 看到結果 */
  farthest: Record<Step, number>;
  /** 少於 FEW_TABS 個分頁 */
  few: boolean;
}

const ORDER = Object.keys(STEPS) as Step[];

export function median(xs: number[]): number | undefined {
  if (!xs.length) return undefined;
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

/** 只留第一次出現在最近 days 天內的分頁（day 0＝今天） */
export const inRange = (sessions: TabSession[], days: number) => sessions.filter(s => s.day < days);

export function funnel(sessions: TabSession[], device?: "narrow" | "wide"): Funnel {
  const pool = device ? sessions.filter(s => (device === "narrow") === s.narrow) : sessions;
  const withHome = pool.filter(s => s.steps.includes("home"));
  const base = withHome.length;
  const counts = ORDER.map(st => withHome.filter(s => s.steps.includes(st)).length);
  const rows: FunnelRow[] = ORDER.map((step, i) => {
    const count = counts[i];
    const row: FunnelRow = { step, count, ofFirst: base ? count / base : 0 };
    if (i > 0) {
      row.ofPrev = counts[i - 1] ? count / counts[i - 1] : 0;
      // 跳步驟（例如第 3 步比第 2 步多）時不會是負的
      row.left = Math.max(0, counts[i - 1] - count);
      row.medianSec = median(withHome.filter(s => s.steps.includes(step) && s.sec[step] !== undefined).map(s => s.sec[step]!));
    }
    return row;
  });
  const farthest = Object.fromEntries(ORDER.map(st => [st, 0])) as Record<Step, number>;
  for (const s of withHome) farthest[[...ORDER].reverse().find(st => s.steps.includes(st))!]++;
  return { base, noHome: pool.length - base, rows, farthest, few: base < FEW_TABS };
}

/** 秒數寫成「1 分 40 秒」「6 分」「1 小時 5 分」 */
export function durationLabel(sec: number | undefined): string {
  if (sec === undefined) return "—";
  if (sec < 60) return `${sec} 秒`;
  const m = Math.floor(sec / 60), r = sec % 60;
  if (m < 60) return r && m < 10 ? `${m} 分 ${r} 秒` : `${m} 分`;
  return `${Math.floor(m / 60)} 小時 ${m % 60} 分`;
}
