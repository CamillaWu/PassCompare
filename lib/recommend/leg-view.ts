import type { ComparisonResult, LegInput, LegOption, LegSupport, SearchResults } from "../types/schema";
import { SWAP_MIN_MINUTES } from "../algorithm/pricing-engine";
import { zhGroupName } from "./display-names";
import { passName } from "./goals";

/**
 * 行程欄每段路要畫什麼（規則 5.17，決定 104）：每種車的名稱、分鐘數、票價、通票標籤，以及正在看的方案搭哪一種。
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
  /** 各種車的時間差得夠多，才全部攤開讓人選；差不多的只列搭的那種，其他收起來，不然市區每段路都佔三行 */
  spread: boolean;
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

function optionView(o: LegOption, s: LegSupport["options"][number] | undefined, data: SearchResults): LegOptionView {
  const full = o.steps.length ? o.steps.map(x => x.lineName || x.operatorName).join(" → ") : "步行";
  const m = o.steps.length === 1 ? full.match(/^(.+?)（(.+)）$/) : null;
  const covered = seriesNames(data, s?.covered ?? []);
  const discounted = seriesNames(data, s?.discounted ?? []);
  return {
    label: m ? m[1] : full, ...(m ? { note: m[2] } : {}), minutes: o.minutes, walk: o.steps.length === 0,
    ...(o.steps.length === 0 ? { fare: 0 } : o.fare === undefined ? {} : { fare: o.fare }),
    covered, discounted, uncertain: seriesNames(data, s?.uncertain ?? []),
  };
}

export function buildLegViews(input: {
  legs: LegInput[]; plan: ComparisonResult; support: LegSupport[]; data: SearchResults;
}): Record<string, LegView> {
  const { legs, plan, support, data } = input;
  const keys = legKeys(legs);
  const out: Record<string, LegView> = {};
  legs.forEach((leg, i) => {
    if (leg.drive || leg.status !== "ok" || leg.options.length === 0 || leg.estimatedFrom) return;
    const used = plan.legs.find(l => l.leg === i);
    const s = support.find(x => x.leg === i);
    const mins = leg.options.map(o => o.minutes);
    out[keys[i]] = {
      options: leg.options.map((o, k) => optionView(o, s?.options[k], data)),
      ...(used?.option === undefined ? {} : { selected: used.option }),
      // 查不到票價、沒算進總價的段不寫「先估多少」（規則 4.22）
      ...(used && !plan.unpriced?.legs.includes(used.leg) ? { paid: used.paid } : {}),
      coveredBy: (used?.coveredBy ?? []).map(id => passName(data, id)),
      spread: Math.max(...mins) - Math.min(...mins) >= SWAP_MIN_MINUTES,
    };
  });
  return out;
}
