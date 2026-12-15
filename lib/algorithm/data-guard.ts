import type { DataFlag, Pass, SearchResults, Ticket } from "../types/schema";
import { quotaPools, quotaSlotKey } from "../types/schema";

/**
 * 資料守門（PRD 2.3、4.2 2026-11-26）。純規則，不呼叫 AI，同樣的輸入永遠得到同樣的輸出。
 *
 * 依嚴重度分兩級（F6：誤報太多使用者會學會忽略警告，所以只有真的會算錯錢的才擋）：
 *  - block：會讓錢算錯，擋下。比價引擎不拿它比價；上線流程不准 approve
 *  - flag：可疑但可能是真的，標旗標。帶旗標的方案不能當最划算，改用「可能再省」呈現
 *
 * 上線流程（scripts/extract/pipeline.ts）與比價引擎共用這一份；之後冷門地區背景讀取也用它。
 */

export interface GuardIssue {
  level: "block" | "flag";
  flag?: DataFlag;
  reason: string;
}

/** 門檻先保守，之後用 F6 量誤報率調整 */
export const GUARD_LIMITS = {
  /** 通票比它涵蓋的單買總和貴這麼多倍 → 擋（多半是讀錯單位或多一個 0） */
  maxRatio: 10,
  /** 通票便宜到不到單買總和的這個比例 → 可疑 */
  minRatio: 0.1,
  /** 價格比上次讀到的變動超過這個比例 → 要找官方改正公告 */
  priceChange: 0.2,
};

/** 帶這些旗標的方案不能當最划算 */
export const GUARD_FLAGS: DataFlag[] = ["PRICE_OUTLIER", "PASS_COSTS_MORE", "SOURCES_DISAGREE", "SOURCE_NOT_OFFICIAL", "BROKEN_COVERAGE"];

/**
 * 通票涵蓋的單買總和。算不出來就回 null，不做比較：
 *  - 含交通的票：交通的價值算不出總和（交接決定 ③）
 *  - 有涵蓋項目對不到票券：總和會偏低，硬比會誤報
 *  - 有打折的涵蓋（v3.22）：票價不是「省下的錢」，跟單買總和比沒有意義
 * 任選 N 個的票取單買最貴的 N 個（跟引擎一致）
 */
export function coveredTicketTotal(pass: Pass, tickets: Map<string, Ticket>): number | null {
  // 有打折的涵蓋（v3.22，決定 58）不比單買總和：打折票本來就可能比涵蓋項目單買總和貴
  if (pass.transportCoverage || !pass.coverage.length || pass.coverage.some(c => c.mode === "discount")) return null;
  // 全額的都算；額度制每組各取最貴的 N 個（v3.19 分組，決定 54）。
  // 同一個選項（v3.26 quotaSlot，決定 62）只算最貴的那一項，再跟別的選項比
  let total = 0;
  const bySlot = new Map<string, { group: string; price: number }>();
  for (const [i, c] of pass.coverage.entries()) {
    const t = c.match?.ticketId ? tickets.get(c.match.ticketId) : undefined;
    if (!t) return null;
    if (c.mode === "quota") {
      const k = quotaSlotKey(c, String(i));
      const prev = bySlot.get(k);
      if (!prev || t.price > prev.price) bySlot.set(k, { group: c.quotaGroup ?? "", price: t.price });
    } else total += t.price;
  }
  const byGroup = new Map<string, number[]>();
  for (const { group, price } of bySlot.values()) byGroup.set(group, [...(byGroup.get(group) ?? []), price]);
  const pools = quotaPools(pass.coverage);
  for (const [g, prices] of byGroup) total += [...prices].sort((a, b) => b - a).slice(0, pools.get(g) ?? 0).reduce((s, p) => s + p, 0);
  return total > 0 ? total : null;
}

export function guardPass(pass: Pass, tickets: Map<string, Ticket>): GuardIssue[] {
  const issues: GuardIssue[] = [];
  if (!(pass.price > 0)) {
    issues.push({ level: "block", reason: `價格是 ${pass.price}，不可能是真的` });
    return issues;
  }
  const broken = pass.coverage.filter(c => c.match?.ticketId && !tickets.has(c.match.ticketId)).map(c => c.nameInTerms);
  if (broken.length) issues.push({ level: "flag", flag: "BROKEN_COVERAGE", reason: `涵蓋項目指向不存在的票券：${broken.join("、")}` });
  if (!pass.provenance.is_official) issues.push({ level: "flag", flag: "SOURCE_NOT_OFFICIAL", reason: "來源不是官方網站" });

  const total = coveredTicketTotal(pass, tickets);
  if (total !== null) {
    if (pass.price > total * GUARD_LIMITS.maxRatio) {
      issues.push({ level: "block", reason: `價格 ${pass.price} 是它涵蓋的單買總和 ${total} 的 ${Math.round(pass.price / total)} 倍，多半是讀錯` });
    } else if (pass.price > total) {
      issues.push({ level: "flag", flag: "PASS_COSTS_MORE", reason: `比它涵蓋的單買總和 ${total} 還貴` });
    } else if (pass.price < total * GUARD_LIMITS.minRatio) {
      issues.push({ level: "flag", flag: "PRICE_OUTLIER", reason: `只有它涵蓋的單買總和 ${total} 的 ${Math.round((pass.price / total) * 100)}%，便宜得不合理` });
    }
  }
  return issues;
}

/** 兩次讀取價格不同：擋下，要人工挑（上線流程） */
export function guardTwoReads(a: number | undefined, b: number | undefined): GuardIssue | null {
  if (a === undefined || b === undefined || a === b) return null;
  return { level: "block", reason: `兩次讀到的價格不同：${a}、${b}` };
}

/**
 * 價格比上次讀到的變動太大：擋下，要找到官方改正公告才照新價格上線（PRD 4.2，Camilla 選甲）。
 * 門檻以內視為一般調價，不查
 */
export function guardPriceChange(previous: number | undefined, next: number): GuardIssue | null {
  if (!previous || previous <= 0) return null;
  const change = Math.abs(next - previous) / previous;
  if (change <= GUARD_LIMITS.priceChange) return null;
  return { level: "block", reason: `價格從 ${previous} 變成 ${next}（${Math.round(change * 100)}%），要找到官方改正公告才能上線` };
}

/** 整份搜尋結果：每張通票的問題。比價引擎每次比價都跑 */
export function guardSearchResults(data: SearchResults): Map<string, GuardIssue[]> {
  const tickets = new Map<string, Ticket>();
  for (const a of data.attractions) for (const t of a.ticketOptions) tickets.set(t.id, t);
  const out = new Map<string, GuardIssue[]>();
  for (const p of data.passes) {
    const issues = guardPass(p, tickets);
    if (issues.length) out.set(p.id, issues);
  }
  return out;
}
