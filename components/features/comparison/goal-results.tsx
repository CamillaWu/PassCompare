"use client";

import { useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Maximize2, Ticket } from "lucide-react";
import type { ComparisonResult, CompareResponse, LegInput, SearchResults } from "@/lib/types/schema";
import { cn } from "@/lib/utils";
import { BASELINE_ID, cardLabel, comparable, compareWithCheap, explain, GOAL_LABEL, isBaseline, lastDateNote, liveFareNote, otherPlans, paidText, passName, pickGoals, planCards, singleText, totalText, unpricedNote, viewedPlan, type GoalKey, type PlanView } from "@/lib/recommend/goals";
import { dailyLegKeys } from "@/lib/recommend/leg-view";
import { LegLine, type LegViewShown } from "@/components/features/legs/leg-choice";
import { ComparisonTable, PassPurchase } from "./comparison-table";
import { originalForLine, originalText } from "@/lib/multi-region";
import { InfoTip } from "@/components/ui/info-tip";
import { demoNotice } from "@/lib/demo-notice";
import { originalGroupName } from "@/lib/recommend/display-names";

/**
 * E、F 站比價結果（2026-11-26 Camilla 看草圖決定）：
 * - 最多三張方案卡（最省錢、折衷、最省時間，買法一樣的合併；自己換過車再加「你選的」），點了看那張的買法
 * - 每個買法都有「為什麼這樣買」，數字全部來自引擎
 * - 其他買法點了一樣看得到原因與每天的明細
 * - 金額只顯示一種幣別，畫面上可以切換（fmt 由外面給）
 * - 桌面版：右欄放精簡版，「看完整比較」展開成整個畫面寬度，照天數對齊比較每種買法
 */
export interface SegmentResult {
  name: string;
  days: string;
  data: SearchResults;
  response: CompareResponse;
  /** 這次比價用的路段：要寫出哪幾段車票查不到票價 */
  legs: LegInput[];
  /** 這次比價用的出發日。沒填時，有最晚使用日的票要提醒（規則 4.26） */
  startDate?: string;
  /** 最省時間、折衷、你選的還在算 */
  partial: boolean;
}

interface ViewProps {
  /** 正在看哪個方案。放在外面：行程欄要亮這個方案搭的車（決定 104） */
  view?: PlanView;
  onView: (v: PlanView) => void;
  /** 在提醒旁邊直接填出發日（規則 4.26） */
  onStartDate: (date: string) => void;
}

interface Props extends ViewProps {
  segment: SegmentResult;
  fmt: (n: number) => string;
  /** 只有一段時不顯示段落名稱 */
  showName: boolean;
  onExpand: () => void;
}

/** 完整比較表每一列標的目標 */
const GOALS: GoalKey[] = ["custom", "cheap", "balanced", "fast", "simple"];

function goalState(segment: SegmentResult, { view, onView }: Pick<ViewProps, "view" | "onView">) {
  const results = segment.response.comparisonResults;
  const goals = pickGoals(results, segment.response.alternatives);
  if (!goals) return null;
  return {
    goals, ...viewedPlan(goals, results, view),
    setGoal: (goal: GoalKey) => onView({ goal, picked: null }),
    setPicked: (picked: string | null) => onView({ goal: view?.goal ?? "cheap", picked }),
  };
}

/** 跟最省錢比的一句話：「多付 €38.65，少搭 172 分鐘」。查不到票價時不說多付多少（規則 5.16） */
function versusCheap(r: ComparisonResult, cheap: ComparisonResult, fmt: (n: number) => string): string {
  const { extra, saved } = compareWithCheap(r, cheap);
  const money = extra === undefined ? "有車票查不到票價，總金額不準" : extra > 0 ? `多付 ${fmt(extra)}` : extra < 0 ? `少付 ${fmt(-extra)}` : "金額一樣";
  const time = !saved ? "" : saved > 0 ? `少搭 ${saved} 分鐘` : `多搭 ${-saved} 分鐘`;
  return [money, time].filter(Boolean).join("，");
}

type TabCard = { goal: GoalKey; goals: GoalKey[]; label: string; plan?: ComparisonResult };
/** 有哪幾張方案卡。還在算的、算不出來的也列一張，寫明原因 */
function tabCards(goals: NonNullable<ReturnType<typeof pickGoals>>, partial: boolean): { cards: TabCard[]; waiting: boolean } {
  // 較快的方案還在算時，引擎先拿最省錢頂著：不能先寫「最省錢，也最省時間」，另外放一張「計算中」
  const waiting = partial && goals.fast !== undefined;
  const cards: TabCard[] = planCards(waiting ? { ...goals, fast: undefined } : goals).map(c => ({ ...c, label: cardLabel(c) }));
  // 算不出搭車時間也要列一張，說明為什麼沒有「最省時間」
  if (waiting || !goals.fast) cards.push({ goal: "fast", goals: ["fast"], label: GOAL_LABEL.fast });
  return { cards, waiting };
}

/**
 * 手機「完整比較」最上面固定的一排方案（2026-12-30 Camilla 選乙，決定 113，規則 5.1）。
 * 為什麼：以前是一疊卡片，點了之後變的內容在好幾頁下面，看不到哪裡有變化
 */
function PlanStrip({ goals, goal, picked, fmt, onPick, partial }: {
  goals: NonNullable<ReturnType<typeof pickGoals>>; goal: GoalKey; picked: string | null; fmt: (n: number) => string; onPick: (g: GoalKey) => void; partial: boolean;
}) {
  const { cards, waiting } = tabCards(goals, partial);
  return (
    <div role="tablist" aria-label="方案" className="grid grid-flow-col auto-cols-fr border-b border-slate-200 bg-white">
      {cards.map(({ goal: g, goals: all, label, plan: r }) => {
        const on = !picked && all.includes(goal) && !!r;
        return (
          <button key={g} role="tab" aria-selected={on} onClick={() => r && onPick(g)} disabled={!r}
            className={cn("flex min-w-0 touch-manipulation flex-col items-center border-b-[3px] px-1 py-2 text-center", on ? "border-teal-600 bg-teal-50 text-teal-800" : "border-transparent text-slate-600")}>
            <span className="text-xs leading-snug">{label}</span>
            <span className={cn("text-[15px] font-semibold leading-snug", on ? "text-teal-800" : r ? "text-slate-900" : "text-slate-600")} suppressHydrationWarning>
              {r ? totalText(r, fmt) : waiting ? "計算中…" : "算不準"}
            </span>
            {r?.transportMinutes !== undefined && <span className="text-xs leading-snug">{r.transportMinutes} 分鐘</span>}
          </button>
        );
      })}
    </div>
  );
}

/**
 * 方案並排（2026-12-30 Camilla 選甲＋丙，決定 104）：每個方案寫金額、搭車幾分鐘、比最省錢多付多少少搭多久。
 * 點一個，行程欄的車就跟著換。桌機橫排；手機一行一個（原本三個小分頁放不下金額，五個更放不下）
 */
function GoalTabs({ goals, goal, picked, baseline, data, fmt, onPick, partial }: {
  goals: NonNullable<ReturnType<typeof pickGoals>>; goal: GoalKey; picked: string | null; baseline?: ComparisonResult;
  data: SearchResults; fmt: (n: number) => string; onPick: (g: GoalKey) => void; partial: boolean;
}) {
  const { cards, waiting } = tabCards(goals, partial);
  const subOf = (g: GoalKey, r: ComparisonResult) => {
    if (g !== "cheap") return versusCheap(r, goals.cheap, fmt);
    // 車票沒算齊時不能說單買最划算，下面的提醒會寫超過多少改買通票（規則 4.22）
    if (r.unpriced) return `${r.passWindows.length ? "" : "全部單買，"}有車票查不到票價`;
    if (baseline && !comparable(baseline, r)) return "";
    return baseline && baseline.price_total > r.price_total ? `比全部單買省 ${fmt(baseline.price_total - r.price_total)}` : "全部單買最划算";
  };
  return (
    <div className="grid gap-2 md:grid-flow-col md:auto-cols-fr" role="tablist">
      {cards.map(({ goal: g, goals: all, label, plan: r }) => {
        const on = !picked && all.includes(goal) && !!r;
        return (
          <button key={g} role="tab" aria-selected={on} onClick={() => r && onPick(g)} disabled={!r}
            className={cn("flex flex-col items-start justify-start rounded-xl border px-3 py-2 text-left transition-colors md:px-4 md:py-3",
              on ? "border-teal-600 bg-teal-50 ring-1 ring-teal-600" : "border-slate-200 bg-white hover:border-slate-300",
              !r && "cursor-default bg-slate-50")}>
            <span className="flex flex-wrap items-baseline gap-x-3 md:block">
              <span className="min-w-16 text-sm font-semibold text-slate-700 md:block md:text-xs md:font-normal md:text-slate-500">{label}</span>
              <span className={cn("text-base font-semibold leading-tight md:block md:text-xl", r ? "text-slate-900" : "text-slate-600 md:text-base")} suppressHydrationWarning>
                {r ? totalText(r, fmt) : waiting ? "計算中…" : "算不準"}
              </span>
              {r?.transportMinutes !== undefined && <span className="whitespace-nowrap text-sm text-slate-600">搭車 {r.transportMinutes} 分鐘</span>}
            </span>
            <span className={cn("mt-0.5 block text-xs leading-snug", r ? "text-teal-700" : "text-slate-500")} suppressHydrationWarning>
              {r ? subOf(g, r) : waiting ? "正在比較快的車" : "地點不到兩個，或查不到路線，算不出搭車時間"}
            </span>
            {/* 通票用有票券圖示的標籤，跟火車名稱分得開（2026-12-30 Camilla） */}
            {r && r.passWindows.length > 0 && (
              <span className="mt-1 flex flex-wrap gap-1">
                {r.passWindows.map(w => (
                  <span key={w.passId} className="inline-flex items-center gap-1 rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-xs text-teal-800">
                    <Ticket className="h-3 w-3 shrink-0" />用通票 {passName(data, w.passId)}
                  </span>
                ))}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** 「填出發日」按鈕：日期框透明疊在按鈕上，跟行程欄的出發日同一個做法（iPhone 的日期框是一片空白，直接放看不懂） */
function StartDateButton({ onPick }: { onPick: (date: string) => void }) {
  // 選好、離開日期框才送出：用鍵盤打年份時，中途的「0002 年」也會觸發 change，直接送出整塊提醒會消失、打不完
  const [draft, setDraft] = useState("");
  const commit = (v: string) => { if (v >= "2000-01-01") onPick(v); };
  const typing = useRef(false);
  return (
    <label className="relative mt-2 mb-0.5 inline-flex items-center gap-1.5 rounded-lg border border-teal-700 bg-white px-3 py-1 font-semibold text-teal-700 focus-within:ring-2 focus-within:ring-teal-600">
      <CalendarDays className="h-4 w-4" aria-hidden />填出發日
      <input type="date" value={draft} max="9999-12-31" aria-label="填出發日"
        onKeyDown={() => { typing.current = true; }}
        onChange={e => { setDraft(e.target.value); if (!typing.current) commit(e.target.value); }}
        onBlur={() => commit(draft)}
        onClick={e => { typing.current = false; try { e.currentTarget.showPicker?.(); } catch { /* 不給開就算了，還是可以打字 */ } }}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
    </label>
  );
}

/** 一個買法的結論與原因 */
function PlanSummary({ plan, segment, onStartDate, fmt, cheapest, baseline, max, all }: {
  plan: ComparisonResult; segment: SegmentResult; onStartDate: (date: string) => void; fmt: (n: number) => string; cheapest: ComparisonResult; baseline?: ComparisonResult; max?: number; all: ComparisonResult[];
}) {
  const { data, legs } = segment;
  // 指定搭哪種車的方案（最省時間、折衷、你選的）：主結果的「全部單買」搭的是別種車，拿來比省多少沒有意義，改跟最省錢比
  const swapped = plan.planId.includes("@");
  const reasons = explain(plan, data, fmt, swapped ? undefined : cheapest, swapped ? [] : all);
  const diff = baseline && comparable(baseline, plan) ? baseline.price_total - plan.price_total : 0;
  const missingFare = unpricedNote(plan, data, legs, fmt);
  const liveFare = liveFareNote(plan, data, legs, fmt);
  const lastDate = lastDateNote(plan, data, segment.startDate);
  const title = isBaseline(plan) ? "全部單買" : plan.passWindows.map(w => passName(data, w.passId)).join("＋");
  return (
    <div>
      <p className="text-[15px] lg:text-base font-semibold text-slate-900 leading-snug">{title}</p>
      <p className={cn("text-base mt-0.5", diff > 0 && !swapped ? "text-teal-700" : "text-slate-500")} suppressHydrationWarning>
        總共 {totalText(plan, fmt)}
        {swapped ? `，跟最省錢比：${versusCheap(plan, cheapest, fmt)}` : plan.planId !== BASELINE_ID && (diff > 0 ? `，比全部單買省 ${fmt(diff)}` : diff < 0 ? `，比全部單買貴 ${fmt(-diff)}` : "")}
      </p>
      {lastDate && (
        <div className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">
          <p>{lastDate}</p>
          <StartDateButton onPick={onStartDate} />
        </div>
      )}
      {missingFare && <p className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900" suppressHydrationWarning>{missingFare}</p>}
      {liveFare && <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm leading-relaxed text-slate-700" suppressHydrationWarning>{liveFare}</p>}
      {plan.uncertainSavings ? <p className="text-sm text-amber-700 mt-0.5">有些路段不確定有沒有涵蓋，可能再省{plan.unpriced ? "車票錢" : ` ${fmt(plan.uncertainSavings)}`}</p> : null}
      {reasons.length > 0 && (
        <>
          <p className="text-sm font-semibold text-slate-700 mt-3">為什麼這樣買</p>
          <ul className="mt-1 space-y-1 text-xs leading-relaxed text-slate-700 list-disc pl-4">
            {reasons.slice(0, max ?? reasons.length).map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </>
      )}
    </div>
  );
}

/** 右欄的精簡版 */
export function GoalResults({ segment, fmt, showName, onExpand, view, onView, onStartDate }: Props) {
  const results = segment.response.comparisonResults;
  const state = goalState(segment, { view, onView });
  if (!state) return null;
  const { goals, goal, setGoal, picked, plan } = state;
  const baseline = results.find(r => r.planId === BASELINE_ID);
  return (
    <div className="space-y-3">
      {showName && <h3 className="text-base font-semibold text-slate-800">{segment.days}・{segment.name}</h3>}
      <GoalTabs goals={goals} goal={goal} picked={picked} baseline={baseline} data={segment.data} fmt={fmt} onPick={setGoal} partial={segment.partial} />
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <PlanSummary plan={plan} segment={segment} onStartDate={onStartDate} fmt={fmt} cheapest={goals.cheap} baseline={baseline} max={3} all={results} />
        <button onClick={onExpand} className="mt-3 inline-flex items-center gap-1 text-base font-medium text-teal-700 hover:underline">
          <Maximize2 className="w-3.5 h-3.5" />看完整比較（每天的明細、其他買法）
        </button>
      </div>
    </div>
  );
}

/**
 * 通票排成固定的軌道，各天才對得齊、不會上上下下（2026-11-27 Camilla：天數的呈現像波浪）：
 * 天數不重疊的通票放同一條（3 日券接 7 日券像一條時間軸），重疊才多開一條；顏色分交通票、景點票。
 * 2026-12-07 Camilla：以前交通票、景點票各佔一條，同一列裡第 3 天的景點票在第二條、第 7 天的交通票在第一條，看起來高低不一，
 * 改成不分種類一起排。軌道數由整張表一起決定，每一列的軌道位置都一樣
 */
type Lane = { windows: ComparisonResult["passWindows"] };
function laneLayout(rows: ComparisonResult[]): { lanes: (r: ComparisonResult) => Lane[] } {
  const pack = (r: ComparisonResult) => {
    const lanes: ComparisonResult["passWindows"][] = [];
    for (const w of [...r.passWindows].sort((a, b) => a.fromDay - b.fromDay)) {
      const lane = lanes.find(l => l.every(x => x.toDay < w.fromDay || x.fromDay > w.toDay));
      if (lane) lane.push(w); else lanes.push([w]);
    }
    return lanes;
  };
  const laneCount = Math.max(0, ...rows.map(r => pack(r).length));
  return { lanes: r => { const packed = pack(r); return Array.from({ length: laneCount }, (_, i) => ({ windows: packed[i] ?? [] })); } };
}

/** 整個畫面寬度的完整比較 */
export function FullCompare({ segment, fmt, moneySwitch, residencySwitch, moneyNote, onClose, inline, showName, view, onView, onStartDate, legViews, onPickOption }: ViewProps & {
  /** 每段路搭哪班車、能換成什麼（規則 5.17）；跟行程欄同一份 */
  legViews: Record<string, LegViewShown>; onPickOption: (legKey: string, option: number) => void;
  segment: SegmentResult; fmt: (n: number) => string; onClose?: () => void;
  /** 手機全螢幕：幣別小按鈕跟「購買前請以官網為準」同一行、靠右（2026-12-07 Camilla：放金額旁會隨字數換行跑版）。
   * moneyNote 是匯率出處這類補充，收進 ⓘ，點了才展開，不佔一行 */
  moneySwitch?: React.ReactNode; moneyNote?: string;
  /** 居民價開關（決定 69）：有分價門票才有，放在幣別旁 */
  residencySwitch?: React.ReactNode;
  /** 桌機直接放在比價結果下方（2026-12-01 Camilla 選甲）：不蓋住整個畫面，明細可收合、預設展開 */
  inline?: boolean;
  showName?: boolean;
}) {
  const [detailOpen, setDetailOpen] = useState(true);
  const [othersOpen, setOthersOpen] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  const results = segment.response.comparisonResults;
  const state = goalState(segment, { view, onView });
  if (!state) return null;
  const { goals, goal, setGoal, picked, setPicked, plan } = state;
  const baseline = results.find(r => r.planId === BASELINE_ID);
  const data = segment.data;
  const dayIdx = [...new Set(results.flatMap(r => r.daily.map(d => d.dayIndex)))].sort((a, b) => a - b);
  // 通票長條上名稱可用的寬度：長條在畫面上橫跨幾天（每天固定 144px），扣掉左右留白
  const barWidth = (w: { fromDay: number; toDay: number }) =>
    dayIdx.filter(d => d >= Math.max(w.fromDay, dayIdx[0]) && d <= w.toDay).length * 144 - 16;
  // 名稱要幾行：粗估字寬（中日文一個字約 14px、英數約 8px），寧可估寬一點多一行，也不要字被切掉
  const nameLines = (name: string, w: { fromDay: number; toDay: number }) => {
    const px = [...name].reduce((n, ch) => n + (ch.charCodeAt(0) > 0x2e7f ? 14 : 8), 0);
    return Math.ceil(px / Math.max(40, barWidth(w)));
  };
  const passes = plan.components.filter(c => c.type === "pass");

  // 其他買法：上面已經有卡片的不重複列（2026-12-30 Camilla：下面的怎麼跟最省錢一樣？）。照總價排，全部單買放最後
  const rows = otherPlans(results, planCards(goals));
  const layout = laneLayout(rows);
  const catOf = (id: string) => data.passes.find(p => p.id === id)?.category ?? "attraction";
  const goalOf = (r: ComparisonResult) => GOALS.filter(g => goals[g]?.planId === r.planId).map(g => GOAL_LABEL[g]);
  const dayLabel = (d: number) => {
    const lines = baseline?.daily.find(x => x.dayIndex === d)?.lines ?? [];
    return lines.filter(l => l.kind !== "rides" && l.kind !== "fare_cap").map(l => l.name).slice(0, 3).join("、");
  };

  const tabs = <GoalTabs goals={goals} goal={goal} picked={picked} baseline={baseline} data={data} fmt={fmt} onPick={setGoal} partial={segment.partial} />;
  // 手機在下面的清單點一種，要回到最上面，不然變的內容又在看不到的地方（決定 113）
  const pickOther = (id: string) => { setPicked(id); setOthersOpen(false); page.current?.scrollTo({ top: 0 }); };
  const otherList = rows.length > 0 && (
    <div className="rounded-xl border border-slate-200 bg-white">
      <button onClick={() => setOthersOpen(v => !v)} aria-expanded={othersOpen} className="flex w-full items-center justify-between px-4 py-3 text-base text-slate-700">
        其他買法（{rows.length} 種）{othersOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
      </button>
      {othersOpen && (
        <div className="divide-y divide-slate-100 border-t border-slate-100">
          {rows.map(r => {
            const on = r.planId === plan.planId;
            const diff = baseline && comparable(baseline, r) ? baseline.price_total - r.price_total : 0;
            return (
              <button key={r.planId} onClick={() => pickOther(r.planId)} className={cn("flex w-full items-center justify-between gap-3 px-4 py-3 text-left", on && "bg-teal-50")}>
                <span className="min-w-0">
                  <span className={cn("block text-base font-medium", on ? "text-teal-800" : "text-slate-800")}>
                    {r.planId === BASELINE_ID ? "全部單買" : r.passWindows.map(w => passName(data, w.passId)).join("＋")}
                  </span>
                  {goalOf(r).length > 0 && <span className="mt-0.5 flex gap-1">{goalOf(r).map(t => <span key={t} className="rounded bg-teal-100 px-1.5 text-xs text-teal-800">{t}</span>)}</span>}
                </span>
                <span className="shrink-0 text-right" suppressHydrationWarning>
                  <span className="block text-base font-semibold text-slate-900">{totalText(r, fmt)}</span>
                  {r.planId !== BASELINE_ID && diff !== 0 && <span className={cn("block text-xs", diff > 0 ? "text-teal-700" : "text-slate-500")}>{diff > 0 ? `省 ${fmt(diff)}` : `貴 ${fmt(-diff)}`}</span>}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
  const table = (<>
        {/* 照天數對齊：每一列一種買法，通票橫跨它用的天數，下面一行是那天另外付的。只有桌機用，手機是上面的 otherList */}
        {/* 圖例放在表格上面、用色塊（2026-12-07 Camilla：原本一行小字放在最下面太不顯眼） */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-6 rounded bg-sky-100 ring-1 ring-sky-300" />交通票</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-3 w-6 rounded bg-violet-100 ring-1 ring-violet-300" />景點票</span>
          <span>長條＝用在哪幾天・「另付」＝那天沒被通票涵蓋的錢・點一列看原因與明細</span>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white overflow-x-auto">
          {/* 固定欄寬（2026-12-02 Camilla 選甲）：原本自動分欄，每天那格的通票長條不換行、先搶寬度，
              天數一多買法欄就被擠成一字一行。買法 240、每天 144、總金額 168 像素，放不下就左右捲 */}
          <table className="w-full table-fixed border-collapse text-base" style={{ minWidth: 240 + dayIdx.length * 144 + 168 }}>
            <colgroup>
              <col style={{ width: 240 }} />
              {dayIdx.map(d => <col key={d} style={{ width: 144 }} />)}
              <col style={{ width: 168 }} />
            </colgroup>
            <thead>
              <tr className="text-left text-sm text-slate-500">
                <th className="sticky left-0 z-10 bg-white px-4 py-2 font-medium">買法</th>
                {dayIdx.map(d => (
                  <th key={d} className="px-3 py-2 font-medium align-bottom">
                    <span className="block text-slate-700">第 {d} 天</span>
                    <span className="block font-normal truncate" title={dayLabel(d)}>{dayLabel(d)}</span>
                  </th>
                ))}
                <th className="sticky right-0 z-10 bg-white px-4 py-2 text-right font-medium">總金額</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => {
                const on = r.planId === plan.planId;
                const tags = goalOf(r);
                const diff = baseline && comparable(baseline, r) ? baseline.price_total - r.price_total : 0;
                return (
                  <tr
                    key={r.planId}
                    onClick={() => setPicked(r.planId)}
                    className={cn("group cursor-pointer border-t border-slate-100 align-top", on ? "bg-teal-50" : "hover:bg-slate-50")}
                  >
                    <td className={cn("sticky left-0 z-10 px-4 py-3", on ? "bg-teal-50" : "bg-white")}>
                      {/* 一張通票一行，三張的組合也看得清楚 */}
                      <div className={cn("font-medium leading-snug", on ? "text-teal-800" : "text-slate-800")}>
                        {r.planId === BASELINE_ID ? "全部單買" : r.passWindows.map((w, i) => (
                          <p key={w.passId} className="text-xs">{i > 0 && <span className="text-slate-600">＋</span>}{passName(data, w.passId)}</p>
                        ))}
                      </div>
                      {tags.length > 0 && <p className="mt-1 flex flex-wrap gap-1">{tags.map(t => <span key={t} className="rounded bg-teal-100 px-1.5 py-0.5 text-xs text-teal-800">{t}</span>)}</p>}
                    </td>
                    {/* 通票的天數：每張通票固定佔一行，用到的那幾天連成一條；沒用到的天留空，各天才對得齊 */}
                    {dayIdx.map(d => {
                      const lines = r.daily.find(x => x.dayIndex === d)?.lines ?? [];
                      const paid = lines.reduce((n, l) => n + l.paid, 0);
                      return (
                        <td key={d} className="px-0 py-2">
                          {layout.lanes(r).map((lane, li) => {
                            const w = lane.windows.find(x => d >= x.fromDay && d <= x.toDay);
                            const color = w && catOf(w.passId) === "transport" ? "bg-sky-100 text-sky-900" : "bg-violet-100 text-violet-900";
                            // 通票名稱寫完整、不截成「…」（2026-12-08 Camilla）：名稱可以橫跨整條長條，
                            // 一天的票放不下就換行，同一條的每一天一起變高，長條才接得起來
                            const lines = Math.max(1, ...lane.windows.map(x => nameLines(passName(data, x.passId), x)));
                            const showName = w && (d === w.fromDay || d === dayIdx[0]);
                            return (
                              <div key={li} className={cn("relative mb-1 text-xs leading-5",
                                w ? color : "",
                                w && d === w.fromDay ? "ml-1 rounded-l pl-1.5" : "",
                                w && d === w.toDay ? "mr-1 rounded-r" : "")}
                                style={{ height: lines * 20 }}
                                title={w ? passName(data, w.passId) : undefined}>
                                {showName ? (
                                  <span className="absolute left-1.5 top-0 z-[1]" style={{ width: barWidth(w) }}>{passName(data, w.passId)}</span>
                                ) : "\u00a0"}
                              </div>
                            );
                          })}
                          <div className={cn("px-3 text-xs", paid ? "text-slate-700" : "text-slate-600")} suppressHydrationWarning>
                            {paid ? `另付 ${paidText(lines, fmt)}` : "—"}
                          </div>
                        </td>
                      );
                    })}
                    <td className={cn("sticky right-0 z-10 px-4 py-3 text-right", on ? "bg-teal-50" : "bg-white")}>
                      <p className="font-semibold text-slate-900" suppressHydrationWarning>{totalText(r, fmt)}</p>
                      {r.planId !== BASELINE_ID && diff !== 0 && (
                        <p className={cn("text-xs", diff > 0 ? "text-teal-700" : "text-slate-500")} suppressHydrationWarning>{diff > 0 ? `省 ${fmt(diff)}` : `貴 ${fmt(-diff)}`}</p>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
  </>);

  const detail = (
        /* 選中的買法：左邊原因與要買的票，右邊每天的明細 */
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              {picked && <p className="mb-2 text-sm text-teal-700">正在看其他買法・<button className="underline" onClick={() => setPicked(null)}>回到{GOAL_LABEL[goal]}</button></p>}
              <PlanSummary plan={plan} segment={segment} onStartDate={onStartDate} fmt={fmt} cheapest={goals.cheap} baseline={baseline} all={results} />
            </div>
            {passes.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <p className="text-base font-semibold text-slate-900">要買的通票</p>
                {passes.map(c => (
                  <div key={c.id} className="border-t border-slate-100 pt-3 first:border-0 first:pt-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <p className="text-base text-slate-800">{passName(data, c.id!)}<span className="ml-2 text-sm text-slate-500">{c.notes}</span></p>
                        {/* 換成中文名的，原名放小字：買票頁寫的是原名（2026-12-07 Camilla 選甲） */}
                        {originalGroupName(data.passes.find(p => p.id === c.id)?.groupName) && (
                          <p className="text-xs text-slate-600">原名 {originalGroupName(data.passes.find(p => p.id === c.id)?.groupName)}</p>
                        )}
                      </div>
                      {/* 別的貨幣標價的通票（v3.25，決定 61）：括號寫原價，跟官網對得上（2026-12-09 甲） */}
                      <p className="text-base font-medium text-slate-900" suppressHydrationWarning>{fmt(c.subtotal)}{originalText(c, data) && <span className="ml-1 text-sm font-normal text-slate-500">（{originalText(c, data)}）</span>}</p>
                    </div>
                    <div className="mt-1.5"><PassPurchase comp={c} showName={false} /></div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* 桌機跟左邊等高、超過就在框內捲（2026-12-02 Camilla 選甲：天數一多右欄拉得超長）。
              框用絕對定位，列高只由左邊決定；左邊很短時至少 420 高 */}
          <div className="lg:relative lg:min-h-[420px]">
          <div className="rounded-xl border border-slate-200 bg-white p-5 lg:absolute lg:inset-0 lg:flex lg:flex-col">
            <p className="text-base font-semibold text-slate-900">每天用了什麼</p>
            <div className="mt-2 divide-y divide-slate-100 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-2">
              {plan.daily.map(d => {
                const paid = d.lines.reduce((n, l) => n + l.paid, 0);
                const legKeysOfDay = dailyLegKeys(d);
                return (
                  // 金額只佔標題那一行，下面用滿整個寬度（2026-12-30 Camilla：好擠）。以前金額自成一欄，手機上右半邊整條空著
                  <div key={d.dayIndex} className="py-3">
                    <div className="flex items-baseline justify-between gap-3" suppressHydrationWarning>
                      <p className="shrink-0 text-base font-medium text-slate-800">第 {d.dayIndex} 天</p>
                      <p className="text-right text-base text-slate-900">{paid ? `另付 ${paidText(d.lines, fmt)}` : "不用另外付"}
                        <span className="ml-2 inline-block text-xs text-slate-600">全部單買 {singleText(d.lines, fmt)}</span>
                      </p>
                    </div>
                    <ul className="mt-1.5 space-y-1.5 text-xs">
                        {d.lines.map((l, i) => {
                          const key = legKeysOfDay[i];
                          const leg = key === undefined ? undefined : legViews[key];
                          // 查到路線的路段：寫搭哪班車、幾分鐘，在這裡就能換車，不用滑回行程欄
                          if (key !== undefined && leg) {
                            const title = l.name.replace("→", " → ");
                            return <li key={i}><span className="block text-slate-500">{title}</span><LegLine id={key} title={title} view={leg} fmt={fmt} onPick={onPickOption} /></li>;
                          }
                          return <li key={i} className={l.coveredBy ? "text-teal-700" : "text-slate-600"} suppressHydrationWarning>
                            {/* 封頂折回（v3.27）是負的一行，寫「折回」不寫「單買」。倫敦、紐約上線前不會出現，版面到時再給甲乙丙 */}
                            {l.name}：{l.kind === "fare_cap" ? `折回 ${fmt(-l.paid)}` : l.coveredBy ? l.coveredBy.split("、").map(id => passName(data, id)).join("、") : l.unpriced ? "車票查不到票價" : `單買 ${originalForLine(l, data) ? `${originalForLine(l, data)} ≈ ` : ""}${fmt(l.paid)}`}
                          </li>;
                        })}
                      </ul>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        </div>
  );

  // 收據：手機全螢幕時平鋪（flat），只留外面這一層框（2026-12-07 Camilla 選甲）
  const receiptEl = (flat: boolean) => (
        /* 核對用：原本的收據（來源、抓取時間、旗標） */
        <details className="rounded-xl border border-slate-200 bg-white">
          <summary className={cn("cursor-pointer py-3 text-base text-slate-700", flat ? "px-4" : "px-5")}>看收據、來源與計算前提</summary>
          <div className={flat ? "px-4 pb-4" : "px-5 pb-5"}>
            <ComparisonTable fmt={fmt} flat={flat} results={[plan]} meta={segment.response.meta} assumptions={segment.response.assumptions} hints={segment.response.hints} demo={demoNotice(segment.data)} originalOf={c => originalText(c, segment.data)} />
          </div>
        </details>
  );
  const receipt = receiptEl(false);

  if (inline) {
    // 桌機：選中買法的摘要一直在；比較表、每天明細、收據放在可收合的區塊，預設展開
    return (
      <div className="space-y-4">
        {showName && <h3 className="text-base font-semibold text-slate-800">{segment.days}・{segment.name}</h3>}
        {tabs}
        {detail}
        <button onClick={() => setDetailOpen(v => !v)} aria-expanded={detailOpen}
          className="inline-flex items-center gap-1 text-base font-medium text-teal-700 hover:underline">
          {detailOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          {rows.length > 0 ? (detailOpen ? `收起其他買法（${rows.length} 種）與收據` : `看其他買法（${rows.length} 種）、收據與計算前提`) : detailOpen ? "收起收據" : "看收據與計算前提"}
        </button>
        {detailOpen && <>{rows.length > 0 && table}{receipt}</>}
      </div>
    );
  }

  // 手機全螢幕（2026-12-07 Camilla 選甲）：最上面一條一直黏著「‹ 比價結果」，捲到哪都回得去；
  // 手機返回鍵也是回到比價結果（外面用瀏覽紀錄處理）。原本回去的按鈕只在最上面，跟幣別切換擠在一起忽左忽右
  return (
    <div ref={page} className="fixed inset-0 z-50 bg-slate-50 overflow-y-auto">
      <div className="sticky top-0 z-20 bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-slate-200 px-2 py-2">
        <button onClick={onClose} className="inline-flex shrink-0 items-center gap-0.5 rounded-lg px-2 py-1.5 text-base font-medium text-teal-700 hover:bg-slate-100">
          <ChevronLeft className="w-5 h-5" />比價結果
        </button>
        <p className="min-w-0 flex-1 truncate text-right text-sm text-slate-500 pr-2">完整比較・{segment.name}・{segment.days}</p>
      </div>
      <PlanStrip goals={goals} goal={goal} picked={picked} fmt={fmt} onPick={setGoal} partial={segment.partial} />
      </div>
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-4 md:py-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-1 text-xs text-slate-500">
            購買前請以官網為準
            {/* 氣泡顯示（2026-12-11 Camilla）：以前點了在下面多一行字，整頁往下跳 */}
            {moneyNote && <InfoTip label="金額怎麼算的" align="left">{moneyNote}</InfoTip>}
          </p>
          <span className="flex flex-wrap items-center justify-end gap-2">{residencySwitch}{moneySwitch}</span>
        </div>
        {detail}
        {otherList}
        {receiptEl(true)}
      </div>
    </div>
  );
}
