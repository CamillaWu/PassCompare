import { STEPS, type Step, type TabSession, type TrackSummary } from "./track-labels";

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

/**
 * 分頁編號是哪天開始有的（規則 7.9）：PR 140 台灣時間 2026-12-20 01:01 合併，之前的日子只有每一步的次數
 */
export const TABS_SINCE = "2026-12-20";

export interface DayFunnel {
  /** 「12/21（一）」或一週一列時「12/15～12/21」 */
  label: string;
  /** true＝同一批分頁（12-20 起）；false＝每一步的次數（不是同一批人，畫面灰色） */
  byTabs: boolean;
  /** 四步各幾個，順序同 STEPS */
  counts: number[];
  /** 走完率＝看到比價結果 ÷ 開了首頁；只有同一批分頁才算 */
  done?: number;
}

const WEEKDAY = "日一二三四五六";
const md = (d: string) => `${d.slice(5, 7)}/${d.slice(8, 10)}`;

/**
 * /admin 每天一條小漏斗（規則 7.9，2026-12-21 Camilla 選乙）。src.days 今天在最前面。
 * 「今天」「7 天」都至少列 7 天：她要的是「至少一週、一週每天」；90 天以上一週一列，不然一頁上百列。
 * 12-20 以前沒有分頁編號，那幾天改用次數接上，免得整片空白；一週裡混到舊日子就整週用次數，
 * 不把兩種算法加在一起（次數含沒經過首頁的分頁、也不是同一批人，跟分頁數相加會看不懂）
 */
export function dailyFunnel(src: Pick<TrackSummary, "days" | "counts" | "tabs">, range: number): DayFunnel[] {
  const weekly = range >= 90;
  const n = Math.min(weekly ? range : Math.max(range, 7), src.days.length);
  const groups: number[][] = [];
  for (let i = 0; i < n; i += weekly ? 7 : 1) groups.push(Array.from({ length: Math.min(weekly ? 7 : 1, n - i) }, (_, k) => i + k));
  const rows = groups.map(g => {
    const dates = g.map(i => src.days[i]);
    const byTabs = dates.every(d => d >= TABS_SINCE);
    let counts: number[];
    if (byTabs) {
      // 分頁算在第一次出現那天（跨半夜算前一天，同 7.8）；沒經過首頁的不算，跟大漏斗的起點一致
      const pool = src.tabs.filter(s => g.includes(s.day) && s.steps.includes("home"));
      counts = ORDER.map(st => pool.filter(s => s.steps.includes(st)).length);
    } else {
      counts = ORDER.map(st => g.reduce((t, i) => t + (src.counts[`step:${st}`]?.[i] ?? 0), 0));
    }
    const last = dates[dates.length - 1];
    const label = weekly
      ? `${md(last)}～${md(dates[0])}`
      : `${md(dates[0])}（${WEEKDAY[new Date(`${dates[0]}T00:00:00Z`).getUTCDay()]}）`;
    return { label, byTabs, counts, done: byTabs && counts[0] ? counts[ORDER.length - 1] / counts[0] : undefined };
  });
  // 最舊那頭全是 0 的列拿掉：埋點 12-09 才開始，選「全部」不該拖一長串空列。中間某天沒人用照列（那是真的 0）
  while (rows.length > 1 && rows[rows.length - 1].counts.every(c => c === 0)) rows.pop();
  return rows;
}

/** 秒數寫成「1 分 40 秒」「6 分」「1 小時 5 分」 */
export function durationLabel(sec: number | undefined): string {
  if (sec === undefined) return "—";
  if (sec < 60) return `${sec} 秒`;
  const m = Math.floor(sec / 60), r = sec % 60;
  if (m < 60) return r && m < 10 ? `${m} 分 ${r} 秒` : `${m} 分`;
  return `${Math.floor(m / 60)} 小時 ${m % 60} 分`;
}
