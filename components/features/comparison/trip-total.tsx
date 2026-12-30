import type { CompareResponse } from "@/lib/types/schema";
import { bestPlan } from "@/lib/algorithm/pricing-engine";
import { comparable } from "@/lib/recommend/goals";
import { FX_SOURCE, formatTwd, toTwd, type FxRates } from "@/lib/fx";

interface Props {
  segments: { name: string; currency: string; response: CompareResponse }[];
  fx: FxRates | null;
}

/**
 * 整趟大約多少台幣（UJM B 站，2026-11-26 Camilla 選乙）：每一段取最划算的方案（沒有最划算就用全部單買）加總，
 * 跟每一段全部單買的加總比。只是換算顯示，不影響各段買哪些票。匯率抓不到就不顯示
 */
export function TripTotal({ segments, fx }: Props) {
  if (!fx) return null;
  let best = 0;
  let baseline = 0;
  let missing = 0;
  let same = true;
  for (const s of segments) {
    const results = s.response.comparisonResults;
    const base = results.find(r => r.planId === "baseline_pay_as_you_go");
    const pick = bestPlan(results);
    const b = pick ? toTwd(pick.price_total - (pick.unpriced?.estimated ?? 0), s.currency, fx) : undefined;
    const p = base ? toTwd(base.price_total - (base.unpriced?.estimated ?? 0), s.currency, fx) : undefined;
    // 任何一段沒有匯率就整個不顯示，不給不完整的總計
    if (b === undefined || p === undefined) return null;
    missing += pick?.unpriced?.legs.length ?? 0;
    if (pick && base && !comparable(pick, base)) same = false;
    best += b;
    baseline += p;
  }
  const saved = baseline - best;
  return (
    <div className="rounded-xl border border-slate-300 bg-white px-4 py-3">
      <div className="flex items-baseline justify-between">
        <span className="text-base font-semibold text-slate-900">整趟大約</span>
        <span className="text-lg font-bold text-slate-900">{formatTwd(best)}{missing > 0 ? `＋${missing} 段車票` : ""}</span>
      </div>
      <p className="text-xs text-slate-500 mt-0.5">
        {saved > 0 && same ? `比全部單買省約 ${formatTwd(saved)}・` : ""}
        每一段照最划算的買法加總；
        <a href={FX_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">{FX_SOURCE.name}</a>
        {` ${fx.date} 匯率換算，實際依刷卡匯率`}
      </p>
    </div>
  );
}
