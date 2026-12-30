import type { Alternatives, ComparisonResult, LegInput, SearchResults } from "../types/schema";
import { bestPlan, isCrownable } from "../algorithm/pricing-engine";
import { zhGroupName } from "./display-names";

/**
 * E、F 站（2026-11-26 Camilla）：比價結果分固定目標，每個目標附「為什麼這樣買」。
 * - 最省錢：引擎標的最划算；沒有（資料有疑點）就用總價最低的
 * - 最省時間：每段路都搭最快的車，再挑最便宜的買法（決定 104 改的。以前只從「每段搭最便宜的車」的方案裡挑，高鐵永遠不會出現）
 * - 折衷：部分路段換成較快的車，每少搭 1 分鐘多付最少錢的那個；你選的：旅客自己換過車（決定 104）
 * - 最簡單：要買的東西最少（通票張數＋另外買的門票張數；IC 卡刷的車不算），同樣多挑便宜的。
 *   2026-12-30 起不單獨一張卡（Camilla 選甲：最多三張，決定越少越好），只在完整比較表標出來
 * - 每個目標都只從能被推薦的方案挑（isCrownable，2026-12-07 Camilla 選甲）；全部單買一定能被推薦，所以一定挑得到
 * 句子裡的每個數字都來自引擎的 daily、passWindows、windowChoices，不另外算
 */
export type GoalKey = "custom" | "cheap" | "balanced" | "fast" | "simple";
export const GOAL_LABEL: Record<GoalKey, string> = { custom: "你選的", cheap: "最省錢", balanced: "折衷", fast: "最省時間", simple: "最簡單" };

export const BASELINE_ID = "baseline_pay_as_you_go";

/** 要買幾樣東西：通票＋另外買的門票（被涵蓋的不算、車不算） */
export function purchaseCount(r: ComparisonResult): number {
  const tickets = r.daily.flatMap(d => d.lines).filter(l => l.kind === "ticket" && l.paid > 0).length;
  return r.passWindows.length + tickets;
}

export interface Goals {
  cheap: ComparisonResult;
  /** 沒有路段資料時是 undefined（畫面寫「地點不到兩個，或查不到路線，算不出搭車時間」） */
  fast?: ComparisonResult;
  simple: ComparisonResult;
  /** 部分路段換成較快的車。沒有值得列的就沒有 */
  balanced?: ComparisonResult;
  /** 旅客自己換過車才有 */
  custom?: ComparisonResult;
}

export function pickGoals(results: ComparisonResult[], alternatives: Alternatives = {}): Goals | null {
  if (!results.length) return null;
  const byPrice = [...results].sort((a, b) => a.price_total - b.price_total);
  // 換匯合段差不多時沒有最划算（決定 52），取能當最划算裡最便宜的
  const cheap = bestPlan(results) ?? byPrice[0];
  // 有疑點的方案不推薦；萬一全部都有疑點（理論上全部單買不會），退回全部方案
  const ok = results.filter(isCrownable);
  const pool = ok.length ? ok : results;
  // 引擎沒給「最省時間」＝最省錢搭的已經是最快的車
  const fast = alternatives.fast ?? (cheap.transportMinutes !== undefined ? cheap : undefined);
  const simple = [...pool].sort((a, b) => purchaseCount(a) - purchaseCount(b) || a.price_total - b.price_total)[0];
  return { cheap, fast, simple, balanced: alternatives.balanced, custom: alternatives.custom };
}

/**
 * 跟最省錢比，多付多少、少搭幾分鐘（規則 5.16）。負的＝比較便宜／比較慢。
 * 換了車、而且其中一邊查不到票價時不給 extra：那個金額是拿單程票價估的，高鐵會被說成只貴一點點
 */
export function compareWithCheap(r: ComparisonResult, cheap: ComparisonResult): { extra?: number; saved?: number } {
  const unsure = r.legs.some(l => {
    const c = cheap.legs.find(x => x.leg === l.leg);
    if (!l.fareUnknown && !c?.fareUnknown) return false;
    return !(l.fareUnknown && c?.fareUnknown && l.option === c.option);
  });
  return {
    ...(unsure ? {} : { extra: r.price_total - cheap.price_total }),
    ...(r.transportMinutes !== undefined && cheap.transportMinutes !== undefined ? { saved: cheap.transportMinutes - r.transportMinutes } : {}),
  };
}

/** 總價怎麼寫：有長途車票查不到票價時扣掉估的錢，寫「€41＋2 段車票」（規則 4.22，決定 109） */
export function totalText(r: ComparisonResult, fmt: (n: number) => string): string {
  return r.unpriced ? `${fmt(r.price_total - r.unpriced.estimated)}＋${r.unpriced.legs.length} 段車票` : fmt(r.price_total);
}

/** 幾行明細另外要付多少：查不到票價的車票不加，寫「＋1 段車票」 */
export function paidText(lines: ComparisonResult["daily"][number]["lines"], fmt: (n: number) => string): string {
  const missing = lines.filter(l => l.unpriced && !l.coveredBy).length;
  return withMissing(lines.filter(l => !l.unpriced || l.coveredBy).reduce((n, l) => n + l.paid, 0), missing, fmt);
}

/** 幾行明細單買要多少 */
export function singleText(lines: ComparisonResult["daily"][number]["lines"], fmt: (n: number) => string): string {
  return withMissing(lines.filter(l => !l.unpriced).reduce((n, l) => n + l.single, 0), lines.filter(l => l.unpriced).length, fmt);
}

const withMissing = (known: number, missing: number, fmt: (n: number) => string) =>
  missing ? `${known > 0 ? `${fmt(known)}＋` : ""}${missing} 段車票` : fmt(known);

/** 兩個方案沒算到的車票一樣，總價才能相減說「省多少」「貴多少」（規則 4.22） */
export function comparable(a: ComparisonResult, b: ComparisonResult): boolean {
  return JSON.stringify(a.unpriced?.legs ?? []) === JSON.stringify(b.unpriced?.legs ?? []);
}

/** 一句「這幾段合計超過多少的話，改買哪張比較省」。規則 4.22、4.24 共用 */
function switchText(missing: number[], switchTo: { passIds: string[]; legs: number[]; above: number }, names: (ids: number[]) => string, data: SearchResults, fmt: (n: number) => string): string {
  const which = switchTo.legs.length === missing.length ? (missing.length > 1 ? `這 ${missing.length} 段合計` : "這段車票") : `其中${names(switchTo.legs)}的車票`;
  return `${which}超過 ${fmt(switchTo.above)} 的話，改買 ${switchTo.passIds.map(id => passName(data, id)).join("＋")} 比較省`;
}
const legNames = (legs: LegInput[]) => (ids: number[]) => ids.flatMap(i => (legs[i] ? [`${legs[i].fromName} → ${legs[i].toName}`] : [])).join("、");

/** Google 的長途票價多半是特價（規則 4.24，決定 114）：照算，但要講明會漲，再給一個買票時能對照的數字 */
export function liveFareNote(r: ComparisonResult, data: SearchResults, legs: LegInput[], fmt: (n: number) => string): string | undefined {
  if (!r.liveFares) return undefined;
  const { legs: live, switchTo } = r.liveFares;
  const names = legNames(legs);
  const head = `${names(live)}的車票用的是目前查到的最低價，越晚買可能越貴。`;
  return switchTo ? head + switchText(live, switchTo, names, data, fmt) : `${head}購買前請到官網確認`;
}

/** 查不到票價的提醒：哪幾段沒算進總價、超過多少改買哪張通票 */
export function unpricedNote(r: ComparisonResult, data: SearchResults, legs: LegInput[], fmt: (n: number) => string): string | undefined {
  if (!r.unpriced) return undefined;
  const names = legNames(legs);
  const { legs: missing, switchTo } = r.unpriced;
  const head = `${names(missing)}的車票查不到票價，沒算進總價。`;
  if (!switchTo) return `${head}購買前請到官網查票價`;
  return head + switchText(missing, switchTo, names, data, fmt);
}

const zhDate = (ymd: string) => { const [y, m, d] = ymd.split("-").map(Number); return `${y} 年 ${m} 月 ${d} 日`; };

/**
 * 沒填出發日時，方案裡的票最晚用到哪天（規則 4.26，決定 127，Camilla 選甲）。
 * 為什麼要寫：引擎先當作在期限內出發，旅客晚於這天才去，這個買法就不成立。
 * 只限週末的票不寫這句：那種方案不會被推薦，另有自己的警告
 */
export function lastDateNote(r: ComparisonResult, data: SearchResults, startDate?: string): string | undefined {
  if (startDate) return undefined;
  const ids = [...new Set(r.passWindows.map(w => w.passId))];
  const limited = ids.flatMap(id => {
    const v = data.passes.find(p => p.id === id)?.validity;
    if (!v) return [];
    if (v.type === "date_range") return [{ id, text: `只能在 ${zhDate(v.start)}到 ${zhDate(v.end)}之間用` }];
    return v.lastDate ? [{ id, text: `最晚用到 ${zhDate(v.lastDate)}` }] : [];
  });
  if (!limited.length) return undefined;
  // 只買一張票時上面就是票名，不用再寫一次
  const names = limited.map(l => `${ids.length === 1 ? "這張票" : passName(data, l.id)}${l.text}`).join("；");
  return `${names}。${limited.some(l => l.text.startsWith("只能")) ? "不在這段時間出發" : "之後才出發"}，結果會不同。`;
}

/** 正在看哪個方案：某個目標，或在比較表點了其他買法 */
export interface PlanView { goal: GoalKey; picked: string | null }

/** 正在看的方案。看的那個不在了（例如「你選的」還在算、行程改了）就退回最省錢 */
export function viewedPlan(goals: Goals, results: ComparisonResult[], view?: PlanView): { goal: GoalKey; picked: string | null; plan: ComparisonResult } {
  const other = view?.picked ? results.find(r => r.planId === view.picked) : undefined;
  const goal = view && goals[view.goal] ? view.goal : "cheap";
  // 自己換的車剛好跟某張卡一樣：內容用那張卡的，不然會寫「跟最省錢比：金額一樣」（2026-12-30 Camilla 的截圖）
  const plan = other ?? planCards(goals).find(c => c.goals.includes(goal))?.plan ?? goals[goal]!;
  return { goal, picked: other ? view!.picked : null, plan };
}

/** 兩個目標是不是同一個買法：同樣的票、同樣的車 */
export function samePlan(a: ComparisonResult, b: ComparisonResult): boolean {
  const key = (r: ComparisonResult) => JSON.stringify([r.price_total, r.passWindows, r.legs.map(l => [l.leg, l.option])]);
  return key(a) === key(b);
}

/** 一張方案卡。goals 是這張卡代表的所有目標，goal 是點了要看的那個 */
export interface PlanCard { goal: GoalKey; goals: GoalKey[]; plan: ComparisonResult }

/**
 * 比價結果最上面的方案卡（規則 5.1）：最省錢、折衷、最省時間，自己換過車再加「你選的」。
 * 買法一樣的合併成一張：以前三張卡都寫同一個金額，看了三次其實沒得選（2026-12-30 Camilla 的截圖）
 */
export function planCards(goals: Goals): PlanCard[] {
  const cards: PlanCard[] = [];
  for (const goal of ["cheap", "balanced", "fast"] as const) {
    const plan = goals[goal];
    if (!plan) continue;
    const same = cards.find(c => samePlan(c.plan, plan));
    if (same) same.goals.push(goal); else cards.push({ goal, goals: [goal], plan });
  }
  cards.find(c => samePlan(c.plan, goals.simple))?.goals.push("simple");
  if (goals.custom) {
    const same = cards.find(c => samePlan(c.plan, goals.custom!));
    if (same) same.goals.push("custom"); else cards.unshift({ goal: "custom", goals: ["custom"], plan: goals.custom });
  }
  return cards;
}

/** 「其他買法」列哪些（規則 5.1，決定 113）：上面已經有卡片或按鈕的不重複列；照總價排，全部單買放最後 */
export function otherPlans(results: ComparisonResult[], cards: PlanCard[]): ComparisonResult[] {
  return results.filter(r => !cards.some(c => c.plan.planId === r.planId))
    .sort((a, b) => Number(a.planId === BASELINE_ID) - Number(b.planId === BASELINE_ID) || a.price_total - b.price_total);
}
/** 卡片標題：「最省錢，也最省時間、最簡單」。自己選的剛好跟某張一樣時不寫「你選的」，亮那張就夠了 */
export function cardLabel(card: PlanCard): string {
  const [first, ...rest] = card.goals.filter(g => g !== "custom" || card.goal === "custom").map(g => GOAL_LABEL[g]);
  return rest.length ? `${first}，也${rest.join("、")}` : first;
}

/** 是不是「全部單買」：指定搭哪種車的方案 id 不一樣，看有沒有通票才準 */
export const isBaseline = (r: ComparisonResult) => r.passWindows.length === 0;

/** 通票的名稱：「氣候同行卡 短期券 (Climate Card)　3日券」→ 去掉括號英文 */
export function passName(data: SearchResults, id: string): string {
  const p = data.passes.find(x => x.id === id);
  if (!p) return id;
  const base = (p.groupName ? zhGroupName(p.groupName) : p.name).replace(/\s*\([^)]*\)/g, "").replace(/\s+短期券/, "");
  return p.groupName ? `${base} ${p.name}` : base;
}

/** 中文接數字中間空一格，接中文不空（「第 1 天的 12 趟車」「第 3 天的樂天世界」） */
const join = (a: string, b: string) => `${a}${/^[0-9]/.test(b) ? " " : ""}${b}`;

const dayRange = (from: number, to: number) => (from === to ? `第 ${from} 天` : `第 ${from}～${to} 天`);

/** 被這張通票涵蓋的東西，寫成「12 趟車、樂天世界」 */
function coveredSummary(r: ComparisonResult, passId: string): { text: string; value: number; saved: number; discounted: boolean } {
  const lines = r.daily.flatMap(d => d.lines).filter(l => l.coveredBy?.split("、").includes(passId));
  const rides = lines.filter(l => l.kind === "rides").reduce((n, l) => n + Number(l.name.match(/\d+/)?.[0] ?? 0), 0);
  const legs = lines.filter(l => l.kind === "leg").length;
  const names = [...new Set(lines.filter(l => l.kind === "ticket").map(l => l.name))];
  const parts = [...(rides ? [`${rides} 趟車`] : []), ...(legs ? [`${legs} 段路`] : []), ...names];
  // 打折票（半價卡）不是包含，是少付：有任何一行還要付錢就算打折，另外算實際省多少（2026-12-16 Camilla 選甲）
  const discounted = lines.some(l => l.paid > 0);
  return { text: parts.join("、"), value: lines.reduce((n, l) => n + l.single, 0), saved: lines.reduce((n, l) => n + l.single - l.paid, 0), discounted };
}

/**
 * 為什麼這樣買。fmt 負責幣別（台幣或當地貨幣，畫面切換）。
 * 1. 每張通票：涵蓋了什麼、單買要多少、通票多少
 * 2. 只用幾天的通票：為什麼放在這幾天（跟次好的區間比）
 * 3. 沒被涵蓋、要另外付的：最多列兩天，其他合成一句
 */
export function explain(r: ComparisonResult, data: SearchResults, fmt: (n: number) => string, cheapest?: ComparisonResult, all?: ComparisonResult[]): string[] {
  const out: string[] = [];
  if (isBaseline(r)) {
    out.push("每一趟車、每一個景點都在現場單買，不買任何通票");
    // 全部單買最划算時，說明為什麼沒有通票划算：跟最接近的那個比
    const closest = (all ?? []).filter(x => x.planId !== BASELINE_ID).sort((a, b) => a.price_total - b.price_total)[0];
    // 車票查不到票價時，說不出通票划不划算，改由 unpricedNote 提醒
    if (closest && closest.price_total > r.price_total && comparable(closest, r)) {
      const parts = closest.passWindows.map(w => {
        const p = data.passes.find(x => x.id === w.passId);
        const c = coveredSummary(closest, w.passId);
        // 打折票寫「只省 X」：寫「單買只要 354」會讓人以為比票價 150 划算，其實只省一半（2026-12-16 Camilla 選甲；全包票照舊）
        const what = c.text ? join("", c.text) : "東西";
        const tail = c.discounted ? `在${what}只省 ${fmt(c.saved)}` : `涵蓋的${what}單買只要 ${fmt(c.value)}`;
        return p ? `${closest.passWindows.length > 1 ? passName(data, p.id) + " " : "票價 "}${fmt(p.price)}，但${tail}` : "";
      }).filter(Boolean);
      out.push(`沒有通票划算。最接近的是${closest.passWindows.map(w => passName(data, w.passId)).join("＋")}，貴 ${fmt(closest.price_total - r.price_total)}${parts.length ? `：${parts.join("；")}` : ""}`);
    }
  }
  for (const w of r.passWindows) {
    const p = data.passes.find(x => x.id === w.passId);
    if (!p) continue;
    const c = coveredSummary(r, w.passId);
    if (!c.text) continue;
    const where = dayRange(w.fromDay, w.toDay);
    // 涵蓋的車票查不到單買票價時，不能說「單買要多少、划不划算」（規則 4.22）
    if (r.daily.some(d => d.lines.some(l => l.unpriced && l.coveredBy?.split("、").includes(w.passId)))) {
      out.push(`${join(where + "的", c.text)}都包含在${passName(data, p.id)}（${fmt(p.price)}），其中有車票查不到單買票價`);
      continue;
    }
    out.push(c.value >= p.price
      ? `${join(where + "的", c.text)}，單買要 ${fmt(c.value)}，${passName(data, p.id)}只要 ${fmt(p.price)}`
        : `${join(where + "的", c.text)}，單買要 ${fmt(c.value)}，比${passName(data, p.id)}的 ${fmt(p.price)} 還少，單看這張不划算`);
  }
  for (const wc of r.windowChoices) {
    if (!wc.nextBest || wc.nextBest.value <= 0 || wc.chosen.value <= wc.nextBest.value) continue;
    out.push(`${passName(data, wc.passId)}放在${dayRange(wc.chosen.fromDay, wc.chosen.toDay)}涵蓋 ${fmt(wc.chosen.value)}，比放在${dayRange(wc.nextBest.fromDay, wc.nextBest.toDay)}（${fmt(wc.nextBest.value)}）多`);
  }
  if (!isBaseline(r)) {
    const paidDays = r.daily
      .map(d => ({ day: d.dayIndex, lines: d.lines.filter(l => l.paid > 0) }))
      .filter(d => d.lines.length)
      .map(d => ({ ...d, total: d.lines.reduce((n, l) => n + l.paid, 0) }))
      .sort((a, b) => b.total - a.total);
    for (const d of paidDays.slice(0, 2)) {
      out.push(`${join(`第 ${d.day} 天的`, d.lines.map(l => l.name).join("、"))}（${paidText(d.lines, fmt)}）沒有通票涵蓋，另外付`);
    }
    const rest = paidDays.slice(2).flatMap(d => d.lines);
    if (rest.length > 0) out.push(`其他天另外付 ${paidText(rest, fmt)}`);
  }
  if (cheapest && cheapest.planId !== r.planId) {
    const { extra, saved } = compareWithCheap(r, cheapest);
    if (extra !== undefined && extra > 0) out.push(`比最省錢的買法多付 ${fmt(extra)}${saved && saved > 0 ? `，少搭 ${saved} 分鐘` : ""}`);
  }
  return out;
}
