import type { ComparisonResult, LegInput, LegOption, LegSupport, SearchResults } from "../types/schema";
import { isLongLeg } from "../algorithm/pricing-engine";
import { zhGroupName } from "./display-names";
import { passName, type GoalKey, type Goals } from "./goals";

/**
 * 每段路要畫什麼（規則 5.17，決定 104）：每種車的名稱、分鐘數、票價、通票標籤，正在看的方案搭哪一種，以及可以換成哪幾種。
 * 只整理引擎算好的結果，不另外判斷涵蓋、不另外算錢。
 */
export interface LegOptionView {
  label: string;
  /** 車名後面括號裡的補充（例：Base 全價；早買 Economy 更便宜），小字放下面 */
  note?: string;
  minutes: number;
  walk: boolean;
  /** 沒有就是查不到票價 */
  fare?: number;
  /** 票價是 Google 當下查到的長途特價，旁邊要寫「目前最低價」（規則 4.24） */
  liveFare?: true;
  covered: string[];
  discounted: string[];
  uncertain: string[];
}
export interface LegView {
  options: LegOptionView[];
  selected?: number;
  /** 正在看的方案在這段付多少、由哪幾張票涵蓋 */
  paid?: number;
  coveredBy: string[];
  /**
   * 有通票能搭這班車，但整趟算起來單買比較便宜（2026-12-30 Camilla：看到「2 種通票可搭」，價格卻沒變，看不懂）。
   * 只有確定比過才是 true：看的是引擎挑出來的方案、沒有查不到的票價、能搭的票規則都算得了
   */
  singleCheaper: boolean;
  /**
   * 「換車」列哪幾種：只有最省錢、折衷、最省時間搭的車，和它是哪個方案的（2026-12-30 Camilla：
   * 先想好三個方案各搭什麼車再顯示，不要每種車都列）。goals 空的＝正在看的其他買法搭的
   */
  choices: { option: number; goals: GoalKey[] }[];
}

/**
 * 行程欄的短標籤（決定 130，2026-12-31 Camilla 選乙）：每段重複完整票名太搶眼，票名收進氣泡。
 * 還要補錢的（打折票、劃位費）不能寫「已含」，不然會以為不用再付；兩種都適用，所以寫「另付」不寫「有折扣」
 */
export function coveredText(view: Pick<LegView, "coveredBy" | "paid">): string | undefined {
  if (!view.coveredBy.length) return undefined;
  return (view.paid ?? 0) > 0 ? "用通票，另付" : "通票已含";
}

/** 路段的鍵。同一天同樣的起訖可能走兩次（五稜郭 → 朝市 → 五稜郭 → 朝市），所以加第幾次 */
export function legKeys(legs: LegInput[]): string[] {
  const seen = new Map<string, number>();
  return legs.map(l => {
    const base = `${l.dayIndex}|${l.fromName}|${l.toName}`;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return `${base}|${n}`;
  });
}

/** 「每天用了什麼」的每一行對到哪一段路（不是路段的行是 undefined）。引擎照路段順序寫，同名的第幾次就是第幾次 */
export function dailyLegKeys(day: ComparisonResult["daily"][number]): (string | undefined)[] {
  const seen = new Map<string, number>();
  return day.lines.map(l => {
    if (l.kind !== "leg") return undefined;
    // 引擎的行名是「起→訖」，路段鍵是「起|訖」：站名本身不會有箭頭
    const base = `${day.dayIndex}|${l.name.replace("→", "|")}`;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return `${base}|${n}`;
  });
}

/** 走法的鍵：重查路線後順序可能變，用搭的車認，不用第幾個 */
export const optionKey = (o: LegOption): string => (o.steps.length ? o.steps.map(s => `${s.operatorName}/${s.lineName}`).join(">") : "walk");

/** 旅客選過的走法（路段鍵 → 走法鍵）寫進路段。走法不在了就不寫，引擎當作沒選 */
export function applyPicks(legs: LegInput[], picks: Record<string, string>): LegInput[] {
  const keys = legKeys(legs);
  return legs.map((l, i) => {
    const want = picks[keys[i]];
    const k = want === undefined ? -1 : l.options.findIndex(o => optionKey(o) === want);
    return k < 0 ? l : { ...l, pick: k };
  });
}

/** 同系列有好幾種天數的通票合成一個名字（Interrail 3、4、5 天 → Interrail），標籤才不會塞滿 */
function seriesNames(data: SearchResults, ids: string[]): string[] {
  const groups = new Map<string, string[]>();
  for (const id of ids) {
    const p = data.passes.find(x => x.id === id);
    const key = p?.groupName ?? id;
    groups.set(key, [...(groups.get(key) ?? []), id]);
  }
  return [...groups].map(([key, list]) => (list.length === 1 ? passName(data, list[0]) : zhGroupName(key).replace(/\s*\([^)]*\)/g, "")));
}

function optionView(o: LegOption, s: LegSupport["options"][number] | undefined, data: SearchResults, long: boolean): LegOptionView {
  const full = o.steps.length ? o.steps.map(x => x.lineName || x.operatorName).join(" → ") : "步行";
  const m = o.steps.length === 1 ? full.match(/^(.+?)（(.+)）$/) : null;
  const covered = seriesNames(data, s?.covered ?? []);
  const discounted = seriesNames(data, s?.discounted ?? []);
  return {
    label: m ? m[1] : full, ...(m ? { note: m[2] } : {}), minutes: o.minutes, walk: o.steps.length === 0,
    ...(o.steps.length === 0 ? { fare: 0 } : o.fare === undefined ? {} : { fare: o.fare, ...(long && o.liveFare ? { liveFare: true as const } : {}) }),
    covered, discounted, uncertain: seriesNames(data, s?.uncertain ?? []),
  };
}

export function buildLegViews(input: {
  legs: LegInput[]; plan: ComparisonResult; goals: Pick<Goals, "cheap" | "balanced" | "fast" | "custom">; support: LegSupport[]; data: SearchResults;
}): Record<string, LegView> {
  const { legs, plan, goals, support, data } = input;
  const keys = legKeys(legs);
  const out: Record<string, LegView> = {};
  // 「單買比較便宜」只有引擎挑過最便宜買法的方案才說得準；比較表裡的其他買法、有長途車票查不到票價的都不算
  // （市區的車本來就拿單程票價估，差不多準）
  const settled = !plan.unpriced && !plan.legs.some(l => l.fareUnknown && legs[l.leg] && isLongLeg(legs[l.leg]))
    && [goals.cheap, goals.balanced, goals.fast, goals.custom].some(g => g?.planId === plan.planId);
  legs.forEach((leg, i) => {
    if (leg.drive || leg.status !== "ok" || leg.options.length === 0 || leg.estimatedFrom) return;
    const used = plan.legs.find(l => l.leg === i);
    const s = support.find(x => x.leg === i);
    const choices: LegView["choices"] = [];
    const add = (option: number | undefined, goal?: GoalKey) => {
      if (option === undefined) return;
      let c = choices.find(x => x.option === option);
      if (!c) choices.push(c = { option, goals: [] });
      if (goal) c.goals.push(goal);
    };
    for (const g of ["cheap", "balanced", "fast"] as const) add(goals[g]?.legs.find(l => l.leg === i)?.option, g);
    add(used?.option);
    const options = leg.options.map((o, k) => optionView(o, s?.options[k], data, isLongLeg(leg)));
    // 至少兩種車查得到票價才能換（決定 112）：沒有票價比不出多付多少，給了選擇也幫不上忙
    const priced = (c: { option: number }) => options[c.option].fare !== undefined;
    const swappable = choices.filter(priced).length > 1;
    const now = used?.option === undefined ? undefined : s?.options[used.option];
    out[keys[i]] = {
      options,
      ...(used?.option === undefined ? {} : { selected: used.option }),
      // 查不到票價、沒算進總價的段不寫「先估多少」（規則 4.22）
      ...(used && !plan.unpriced?.legs.includes(used.leg) ? { paid: used.paid } : {}),
      coveredBy: (used?.coveredBy ?? []).map(id => passName(data, id)),
      // 正在搭的那班就算查不到票價也要列，不然小視窗沒有一列是亮的
      choices: choices.filter(c => c.option === used?.option || (swappable && priced(c))),
      // 條款有規則還沒辦法算的票，引擎不會推薦，不能說它比較貴
      singleCheaper: settled && !!used && used.coveredBy === undefined && !!now?.covered.length
        && now.covered.every(id => !data.passes.find(p => p.id === id)?.flags.includes("RULE_NOT_MODELLED")),
    };
  });
  return out;
}
