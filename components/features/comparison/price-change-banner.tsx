import { AlertTriangle } from "lucide-react";
import type { CompareResponse } from "@/lib/types/schema";
import { formatTwd, toTwd, type FxRates } from "@/lib/fx";
import type { PriceChange, TripSnapshot } from "@/lib/saved-trips";

interface Props {
  changes: PriceChange[];
  previous: TripSnapshot;
  segments: { name: string; currency: string; response: CompareResponse }[];
  fx: FxRates | null;
}

const money = (n: number, currency: string) =>
  new Intl.NumberFormat("zh-TW", { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(n);
const md = (iso?: string) => (iso ? `${new Date(iso).getMonth() + 1}/${new Date(iso).getDate()}` : "");

/**
 * 回來時價格有變（UJM H 站，2026-11-26）：逐張「舊價 → 新價（官方資料哪天更新）」，
 * 最後一句說每一段最划算的買法有沒有變、整趟差多少。漲價原因等找公告自動化做好再補
 */
export function PriceChangeBanner({ changes, previous, segments, fx }: Props) {
  const lines: string[] = [];
  let diffTwd: number | undefined = 0;
  for (const s of segments) {
    const best = s.response.comparisonResults.find(r => r.isBestValue) ?? s.response.comparisonResults.find(r => r.planId === "baseline_pay_as_you_go");
    const before = previous.segments.find(p => p.name === s.name && p.currency === s.currency);
    if (!best || !before) { diffTwd = undefined; continue; }
    const same = before.bestPlanName === best.planName;
    const diff = best.price_total - before.bestTotal;
    const prefix = segments.length > 1 ? `${s.name}：` : "";
    lines.push(`${prefix}${same ? "最划算的買法沒變" : `最划算的買法從「${before.bestPlanName}」改成「${best.planName}」`}${diff !== 0 ? `，比上次${diff > 0 ? "多" : "少"} ${money(Math.abs(diff), s.currency)}` : ""}`);
    const t = toTwd(diff, s.currency, fx);
    diffTwd = diffTwd === undefined || t === undefined ? undefined : diffTwd + t;
  }
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-900">
      <p className="flex items-center gap-1 text-base font-semibold">
        <AlertTriangle className="w-4 h-4" />上次看之後價格有變（上次 {md(previous.at)}）
      </p>
      {changes.map((c, i) => (
        <p key={i} className="text-sm mt-1">
          {c.name}：{money(c.before, c.currency)} → {money(c.after, c.currency)}
          {c.dataDate && `（官方資料 ${md(c.dataDate)} 更新）`}
        </p>
      ))}
      {lines.map((l, i) => <p key={`l${i}`} className="text-sm mt-1">{l}</p>)}
      {diffTwd !== undefined && diffTwd !== 0 && (
        <p className="text-sm mt-1">整趟比上次{diffTwd > 0 ? "多" : "少"}約 {formatTwd(Math.abs(diffTwd))}</p>
      )}
    </div>
  );
}
