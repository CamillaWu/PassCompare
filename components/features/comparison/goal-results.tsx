"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Maximize2, X } from "lucide-react";
import type { ComparisonResult, CompareResponse, SearchResults } from "@/lib/types/schema";
import { cn } from "@/lib/utils";
import { BASELINE_ID, explain, GOAL_LABEL, passName, pickGoals, purchaseCount, type GoalKey } from "@/lib/recommend/goals";
import { ComparisonTable, PassPurchase } from "./comparison-table";
import { demoNotice } from "@/lib/demo-notice";

/**
 * E、F 站比價結果（2026-11-26 Camilla 看草圖決定）：
 * - 三個固定目標（最省錢、最省時間、最簡單），點了看那個目標的買法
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
}

interface Props {
  segment: SegmentResult;
  fmt: (n: number) => string;
  /** 只有一段時不顯示段落名稱 */
  showName: boolean;
  onExpand: () => void;
}

const GOALS: GoalKey[] = ["cheap", "fast", "simple"];

function useGoalState(results: ComparisonResult[]) {
  const goals = useMemo(() => pickGoals(results), [results]);
  const [goal, setGoal] = useState<GoalKey>("cheap");
  const [picked, setPicked] = useState<string | null>(null);
  const goalPlan = goals ? (goals[goal] ?? goals.cheap) : undefined;
  const plan = (picked ? results.find(r => r.planId === picked) : undefined) ?? goalPlan;
  return { goals, goal, setGoal: (g: GoalKey) => { setGoal(g); setPicked(null); }, picked, setPicked, plan };
}

/** 三個目標標籤 */
function GoalTabs({ goals, goal, picked, baseline, fmt, onPick, size }: {
  goals: NonNullable<ReturnType<typeof pickGoals>>; goal: GoalKey; picked: string | null; baseline?: ComparisonResult;
  fmt: (n: number) => string; onPick: (g: GoalKey) => void; size: "sm" | "lg";
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {GOALS.map(g => {
        const r = goals[g];
        const on = !picked && g === goal;
        const sub = !r ? "地點不到兩個，或查不到路線，算不出搭車時間"
          : g === "fast" ? (r.planId === goals.cheap.planId ? "跟最省錢一樣" : `搭車 ${r.transportMinutes} 分`)
          : g === "simple" ? `買 ${purchaseCount(r)} 樣`
          : baseline && baseline.price_total > r.price_total ? `比全部單買省 ${fmt(baseline.price_total - r.price_total)}` : "全部單買最划算";
        return (
          <button
            key={g}
            onClick={() => r && onPick(g)}
            disabled={!r}
            className={cn(
              "rounded-xl border bg-white text-left transition-colors",
              size === "lg" ? "px-4 py-3" : "px-2.5 py-2",
              on ? "border-teal-600 ring-1 ring-teal-600" : "border-slate-200 hover:border-slate-300",
              !r && "bg-slate-50 cursor-default",
            )}
          >
            <p className="text-xs text-slate-500">{GOAL_LABEL[g]}</p>
            <p className={cn("font-semibold text-slate-900 leading-tight", size === "lg" ? "text-xl" : "text-base", !r && "text-base text-slate-400")} suppressHydrationWarning>
              {r ? fmt(r.price_total) : "算不準"}
            </p>
            <p className="text-xs text-slate-500 leading-snug mt-0.5">{sub}</p>
          </button>
        );
      })}
    </div>
  );
}

/** 一個買法的結論與原因 */
function PlanSummary({ plan, data, fmt, cheapest, baseline, max, all }: {
  plan: ComparisonResult; data: SearchResults; fmt: (n: number) => string; cheapest: ComparisonResult; baseline?: ComparisonResult; max?: number; all: ComparisonResult[];
}) {
  const reasons = explain(plan, data, fmt, cheapest, all);
  const diff = baseline ? baseline.price_total - plan.price_total : 0;
  const title = plan.planId === BASELINE_ID ? "全部單買" : plan.passWindows.map(w => passName(data, w.passId)).join("＋");
  return (
    <div>
      <p className="text-[15px] font-semibold text-slate-900 leading-snug">{title}</p>
      <p className={cn("text-base mt-0.5", diff > 0 ? "text-teal-700" : "text-slate-500")} suppressHydrationWarning>
        總共 {fmt(plan.price_total)}
        {plan.planId !== BASELINE_ID && (diff > 0 ? `，比全部單買省 ${fmt(diff)}` : diff < 0 ? `，比全部單買貴 ${fmt(-diff)}` : "")}
      </p>
      {plan.uncertainSavings ? <p className="text-sm text-amber-700 mt-0.5">有些路段不確定有沒有涵蓋，可能再省 {fmt(plan.uncertainSavings)}</p> : null}
      {reasons.length > 0 && (
        <>
          <p className="text-sm font-semibold text-slate-700 mt-3">為什麼這樣買</p>
          <ul className="mt-1 space-y-1 text-[13px] leading-relaxed text-slate-700 list-disc pl-4">
            {reasons.slice(0, max ?? reasons.length).map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </>
      )}
    </div>
  );
}

/** 右欄的精簡版 */
export function GoalResults({ segment, fmt, showName, onExpand }: Props) {
  const results = segment.response.comparisonResults;
  const { goals, goal, setGoal, picked, plan } = useGoalState(results);
  if (!goals || !plan) return null;
  const baseline = results.find(r => r.planId === BASELINE_ID);
  return (
    <div className="space-y-3">
      {showName && <h3 className="text-base font-semibold text-slate-800">{segment.days}・{segment.name}</h3>}
      <GoalTabs goals={goals} goal={goal} picked={picked} baseline={baseline} fmt={fmt} onPick={setGoal} size="sm" />
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <PlanSummary plan={plan} data={segment.data} fmt={fmt} cheapest={goals.cheap} baseline={baseline} max={3} all={results} />
        <button onClick={onExpand} className="mt-3 inline-flex items-center gap-1 text-base font-medium text-teal-700 hover:underline">
          <Maximize2 className="w-3.5 h-3.5" />看完整比較（每天的明細、其他買法）
        </button>
      </div>
    </div>
  );
}

/**
 * 通票排成固定的軌道，各天才對得齊、不會上上下下（2026-11-27 Camilla：天數的呈現像波浪）：
 * 交通票一條、景點票一條，順序固定；同一種票天數不重疊就放同一條（3 日券接 7 日券像一條時間軸），重疊才多開一條。
 * 軌道數由整張表一起決定，每一列的軌道位置都一樣
 */
type Lane = { category: string; windows: ComparisonResult["passWindows"] };
function laneLayout(rows: ComparisonResult[], data: SearchResults): { lanes: (r: ComparisonResult) => Lane[]; laneCount: Record<string, number> } {
  const cat = (id: string) => data.passes.find(p => p.id === id)?.category ?? "attraction";
  const pack = (r: ComparisonResult, category: string) => {
    const lanes: ComparisonResult["passWindows"][] = [];
    for (const w of [...r.passWindows].filter(w => cat(w.passId) === category).sort((a, b) => a.fromDay - b.fromDay)) {
      const lane = lanes.find(l => l.every(x => x.toDay < w.fromDay || x.fromDay > w.toDay));
      if (lane) lane.push(w); else lanes.push([w]);
    }
    return lanes;
  };
  const order = ["transport", "attraction"];
  const laneCount: Record<string, number> = {};
  for (const c of order) laneCount[c] = Math.max(0, ...rows.map(r => pack(r, c).length));
  return {
    laneCount,
    lanes: r => order.flatMap(c => {
      const packed = pack(r, c);
      return Array.from({ length: laneCount[c] }, (_, i) => ({ category: c, windows: packed[i] ?? [] }));
    }),
  };
}

/** 整個畫面寬度的完整比較 */
export function FullCompare({ segment, fmt, currencyToggle, onClose, inline, showName }: {
  segment: SegmentResult; fmt: (n: number) => string; currencyToggle?: React.ReactNode; onClose?: () => void;
  /** 桌機直接放在比價結果下方（2026-12-01 Camilla 選甲）：不蓋住整個畫面，明細可收合、預設展開 */
  inline?: boolean;
  showName?: boolean;
}) {
  const [detailOpen, setDetailOpen] = useState(true);
  const results = segment.response.comparisonResults;
  const { goals, goal, setGoal, picked, setPicked, plan } = useGoalState(results);
  if (!goals || !plan) return null;
  const baseline = results.find(r => r.planId === BASELINE_ID);
  const data = segment.data;
  const dayIdx = [...new Set(results.flatMap(r => r.daily.map(d => d.dayIndex)))].sort((a, b) => a - b);
  const passes = plan.components.filter(c => c.type === "pass");

  // 表格的列：照總價排；全部單買固定放最後
  const rows = [...results].filter(r => r.planId !== BASELINE_ID).sort((a, b) => a.price_total - b.price_total).concat(baseline ? [baseline] : []);
  const layout = laneLayout(rows, data);
  const goalOf = (r: ComparisonResult) => GOALS.filter(g => goals[g]?.planId === r.planId).map(g => GOAL_LABEL[g]);
  const dayLabel = (d: number) => {
    const lines = baseline?.daily.find(x => x.dayIndex === d)?.lines ?? [];
    return lines.filter(l => l.kind !== "rides").map(l => l.name).slice(0, 3).join("、");
  };

  const tabs = <GoalTabs goals={goals} goal={goal} picked={picked} baseline={baseline} fmt={fmt} onPick={setGoal} size="lg" />;
  const table = (<>

        {/* 照天數對齊：每一列一種買法，通票橫跨它用的天數，下面一行是那天另外付的 */}
        {/* 手機：不放寬表格，改成每種買法一行，點了看細節 */}
        <div className="md:hidden rounded-xl border border-slate-200 bg-white divide-y divide-slate-100">
          {rows.map(r => {
            const on = r.planId === plan.planId;
            const diff = baseline ? baseline.price_total - r.price_total : 0;
            return (
              <button key={r.planId} onClick={() => setPicked(r.planId)} className={cn("flex w-full items-center justify-between gap-3 px-4 py-3 text-left", on && "bg-teal-50")}>
                <span className="min-w-0">
                  <span className={cn("block text-base font-medium", on ? "text-teal-800" : "text-slate-800")}>
                    {r.planId === BASELINE_ID ? "全部單買" : r.passWindows.map(w => passName(data, w.passId)).join("＋")}
                  </span>
                  {goalOf(r).length > 0 && <span className="mt-0.5 flex gap-1">{goalOf(r).map(t => <span key={t} className="rounded bg-teal-100 px-1.5 text-xs text-teal-800">{t}</span>)}</span>}
                </span>
                <span className="shrink-0 text-right" suppressHydrationWarning>
                  <span className="block text-base font-semibold text-slate-900">{fmt(r.price_total)}</span>
                  {r.planId !== BASELINE_ID && diff !== 0 && <span className={cn("block text-xs", diff > 0 ? "text-teal-700" : "text-slate-500")}>{diff > 0 ? `省 ${fmt(diff)}` : `貴 ${fmt(-diff)}`}</span>}
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden md:block rounded-xl border border-slate-200 bg-white overflow-x-auto">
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
                const diff = baseline ? baseline.price_total - r.price_total : 0;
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
                          <p key={w.passId} className="text-[13px]">{i > 0 && <span className="text-slate-400">＋</span>}{passName(data, w.passId)}</p>
                        ))}
                      </div>
                      {tags.length > 0 && <p className="mt-1 flex flex-wrap gap-1">{tags.map(t => <span key={t} className="rounded bg-teal-100 px-1.5 py-0.5 text-xs text-teal-800">{t}</span>)}</p>}
                    </td>
                    {/* 通票的天數：每張通票固定佔一行，用到的那幾天連成一條；沒用到的天留空，各天才對得齊 */}
                    {dayIdx.map(d => {
                      const paid = r.daily.find(x => x.dayIndex === d)?.lines.reduce((n, l) => n + l.paid, 0) ?? 0;
                      return (
                        <td key={d} className="px-0 py-2">
                          {layout.lanes(r).map((lane, li) => {
                            const w = lane.windows.find(x => d >= x.fromDay && d <= x.toDay);
                            const color = lane.category === "transport" ? "bg-sky-100 text-sky-900" : "bg-violet-100 text-violet-900";
                            return (
                              <div key={li} className={cn("mb-1 h-5 truncate text-xs leading-5",
                                w ? color : "",
                                w && d === w.fromDay ? "ml-1 rounded-l pl-1.5" : "",
                                w && d === w.toDay ? "mr-1 rounded-r" : "")}
                                title={w ? passName(data, w.passId) : undefined}>
                                {w && (d === w.fromDay || d === dayIdx[0]) ? passName(data, w.passId) : "\u00a0"}
                              </div>
                            );
                          })}
                          <div className={cn("px-3 text-xs", paid ? "text-slate-700" : "text-slate-400")} suppressHydrationWarning>
                            {paid ? `另付 ${fmt(paid)}` : "—"}
                          </div>
                        </td>
                      );
                    })}
                    <td className={cn("sticky right-0 z-10 px-4 py-3 text-right", on ? "bg-teal-50" : "bg-white")}>
                      <p className="font-semibold text-slate-900" suppressHydrationWarning>{fmt(r.price_total)}</p>
                      {r.planId !== BASELINE_ID && diff !== 0 && (
                        <p className={cn("text-xs", diff > 0 ? "text-teal-700" : "text-slate-500")} suppressHydrationWarning>{diff > 0 ? `省 ${fmt(diff)}` : `貴 ${fmt(-diff)}`}</p>
                      )}
                      <ChevronRight className={cn("ml-auto mt-1 w-4 h-4", on ? "text-teal-600" : "text-slate-300")} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="sticky left-0 px-4 py-2 text-xs text-slate-500 border-t border-slate-100">藍色是交通票、紫色是景點票，長條是它用的天數；天數多時可以左右捲動；「另付」是那天沒被通票涵蓋、要另外付的錢。點一列看那種買法的原因與明細</p>
        </div>
  </>);

  const detail = (
        /* 選中的買法：左邊原因與要買的票，右邊每天的明細 */
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              {picked && <p className="mb-2 text-sm text-teal-700">正在看其他買法・<button className="underline" onClick={() => setPicked(null)}>回到{GOAL_LABEL[goal]}</button></p>}
              <PlanSummary plan={plan} data={data} fmt={fmt} cheapest={goals.cheap} baseline={baseline} all={results} />
            </div>
            {passes.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <p className="text-base font-semibold text-slate-900">要買的通票</p>
                {passes.map(c => (
                  <div key={c.id} className="border-t border-slate-100 pt-3 first:border-0 first:pt-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-base text-slate-800">{passName(data, c.id!)}<span className="ml-2 text-sm text-slate-500">{c.notes}</span></p>
                      <p className="text-base font-medium text-slate-900" suppressHydrationWarning>{fmt(c.subtotal)}</p>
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
                const single = d.lines.reduce((n, l) => n + l.single, 0);
                return (
                  <div key={d.dayIndex} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-2.5">
                    <div>
                      <p className="text-base font-medium text-slate-800">第 {d.dayIndex} 天</p>
                      <ul className="mt-0.5 space-y-0.5 text-[13px]">
                        {d.lines.map((l, i) => (
                          <li key={i} className={l.coveredBy ? "text-teal-700" : "text-slate-600"} suppressHydrationWarning>
                            {l.name}：{l.coveredBy ? l.coveredBy.split("、").map(id => passName(data, id)).join("、") : `單買 ${fmt(l.paid)}`}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-right" suppressHydrationWarning>
                      <p className="text-base text-slate-900">{paid ? `另付 ${fmt(paid)}` : "不用另外付"}</p>
                      <p className="text-xs text-slate-400">全部單買 {fmt(single)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          </div>
        </div>
  );

  const receipt = (
        /* 核對用：原本的收據（來源、抓取時間、旗標） */
        <details className="rounded-xl border border-slate-200 bg-white">
          <summary className="cursor-pointer px-5 py-3 text-base text-slate-700">看收據、來源與計算前提</summary>
          <div className="px-5 pb-5">
            <ComparisonTable results={[plan]} meta={segment.response.meta} assumptions={segment.response.assumptions} hints={segment.response.hints} demo={demoNotice(segment.data)} />
          </div>
        </details>
  );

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
          {detailOpen ? "收起其他買法與收據" : "看其他買法、收據與計算前提"}
        </button>
        {detailOpen && <>{table}{receipt}</>}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-5 md:py-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500">完整比較</p>
            <h2 className="text-xl font-semibold text-slate-900">{segment.name}・{segment.days}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {currencyToggle}
            <button onClick={onClose} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-base text-slate-700 hover:bg-slate-100">
              <X className="w-4 h-4" />回到行程
            </button>
          </div>
        </div>
        {tabs}
        {table}
        {detail}
        {receipt}
      </div>
    </div>
  );
}
