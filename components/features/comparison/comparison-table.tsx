"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, ExternalLink, AlertTriangle, Info, Lightbulb, ChevronDown } from "lucide-react";
import { ComparisonResult, CompareResponse, DataFlag, FLAG_MESSAGES } from "@/lib/types/schema";
import { cn } from "@/lib/utils";

// 超過這個天數就在畫面上標「資料可能過期」。
// 門檻寫在這裡是刻意的：它是產品決策，不是實作細節。
const STALE_AFTER_DAYS = 7;

interface ComparisonTableProps {
  results: ComparisonResult[];
  meta?: CompareResponse["meta"];
  assumptions?: CompareResponse["assumptions"];
  hints?: CompareResponse["hints"];
}

/** 收據上要顯示的旗標。MOCK_DATA 已經在最上方整體警告，不在每一列重複 */
const CHANNEL_LABEL = { official_site: "官網", official_app: "官方 App", counter: "窗口", ticket_machine: "售票機", authorized_agent: "官方授權代理商", official_info: "官方說明頁" } as const;
const OBTAIN_LABEL = { digital: "手機 QR 碼直接用", exchange_required: "要到窗口換票", physical: "當場拿到實體票", card_then_charge: "要先買實體卡再儲值" } as const;
// PURCHASE_RESTRICTED 不在這裡：v3.4 起改成方案卡第一層的提醒標籤
const ROW_FLAGS: DataFlag[] = ["RULE_NOT_MODELLED", "NAME_UNMATCHED", "USER_PROVIDED", "BROKEN_COVERAGE", "SOURCE_NOT_OFFICIAL", "PRICE_OUTLIER", "SOURCES_DISAGREE", "COVERAGE_UNCERTAIN"];

function daysSince(iso: string) {
  return (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24);
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}`;
}

export function ComparisonTable({ results, meta, assumptions, hints }: ComparisonTableProps) {
  // Helper to format currency
  // 幣別跟著方案走（首爾是韓元），不能寫死日圓
  const currency = results[0]?.currency ?? "JPY";
  const fmt = (price: number) =>
    new Intl.NumberFormat('zh-TW', { style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(price);

  return (
    <Card className="w-full overflow-hidden border-teal-100 shadow-sm">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-white border-b pb-4">
            <CardTitle className="text-xl flex items-center gap-2">
                <TrendingDown className="text-primary w-6 h-6" />
                Price Comparison
            </CardTitle>
            {/* 信任機制 2：資料抓取時間與來源數量，必顯。 */}
            {meta && (
              <p className="text-xs text-slate-500 mt-1" suppressHydrationWarning>
                資料抓取時間 {formatDate(meta.generated_at)}
                {typeof meta.source_count === "number" && ` ・ 引用 ${meta.source_count} 個資料來源`}
              </p>
            )}
            {/* 票券用不上的提示：只說差幾天、挪了能省多少，不幫使用者改行程（PRD） */}
            {hints && hints.length > 0 && (
              <div className="mt-2 space-y-1.5">
                {hints.map(h => (
                  <div key={h.passId} className="flex items-start gap-1.5 rounded-md border border-teal-200 bg-teal-50 px-3 py-2">
                    <Lightbulb className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-teal-900" suppressHydrationWarning>{h.message}</p>
                  </div>
                ))}
              </div>
            )}
            {/* 示範資料警告。假的來源與時間戳如果長得跟真的一樣，
                信任機制會變成誤導工具，比沒有機制更危險。 */}
            {meta?.flags?.includes("MOCK_DATA") && (
              <div className="flex items-start gap-1.5 mt-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-900">
                  <span className="font-semibold">示範資料，請勿依此購票。</span>
                  以下所有票價、來源連結與更新時間都是人工編造的，沒有經過查證。
                  接上真實資料來源之後這段警告才會消失。
                </p>
              </div>
            )}
        </CardHeader>
      <CardContent className="p-0">
        {/* 一個方案一張卡片、上下排（2026-11-25 Camilla 決定）：並排表格在窄欄位放不下，
            使用者要的是「該買什麼」，不需要逐列對照。最划算的放最上面、預設展開 */}
        <div className="divide-y">
          {[...results]
            .sort((a, b) => Number(b.isBestValue) - Number(a.isBestValue) || a.price_total - b.price_total)
            .map(plan => (
              <PlanCard key={plan.planId} plan={plan} fmt={fmt} defaultOpen={plan.isBestValue} />
            ))}
        </div>

        {/* 信任機制 4：計算前提公開。假設變了，結果就必須重算。 */}
        {assumptions && assumptions.length > 0 && (
          <div className="border-t bg-slate-50/60 px-6 py-4">
            <h4 className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 mb-2">
              <Info className="w-4 h-4 text-slate-400" />
              這個結果建立在以下前提上
            </h4>
            <ul className="space-y-1">
              {assumptions.map(a => (
                <li key={a.key} className="text-xs text-slate-600 flex gap-2">
                  <span className="text-slate-400 shrink-0 w-28">{a.label}</span>
                  <span>{a.value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/** 一個方案：標題列（名稱、總價、省多少、警告）＋可展開的收據 */
function PlanCard({ plan, fmt, defaultOpen }: { plan: ComparisonResult; fmt: (n: number) => string; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cn(plan.isBestValue && "bg-orange-50/40")}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-slate-50/60 transition-colors"
      >
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {plan.isBestValue && (
              <Badge className="bg-teal-600 hover:bg-teal-700 text-white">Best Value</Badge>
            )}
            <span className={cn("font-bold leading-snug", plan.isBestValue ? "text-primary" : "text-slate-700")}>
              {plan.planName}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {plan.savings !== undefined && plan.savings > 0 && (
              <span className="text-xs font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full" suppressHydrationWarning>
                省 {fmt(plan.savings)}
              </span>
            )}
            {plan.savings !== undefined && plan.savings < 0 && (
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full" suppressHydrationWarning>
                比全部單買貴 {fmt(-plan.savings)}
              </span>
            )}
            {/* 不確定的路段（v3.3）：排名已算成自付，這裡只顯示上限，不算進總價 */}
            {plan.uncertainSavings !== undefined && plan.uncertainSavings > 0 && (
              <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-dashed border-amber-300 px-2 py-0.5 rounded-full" suppressHydrationWarning>
                可能再省 {fmt(plan.uncertainSavings)}
              </span>
            )}
            {/* 交通時間（模組 5B）：跟每段都挑最快的走法比，多花幾分鐘 */}
            {plan.transportMinutes !== undefined && (
              <span className="text-[11px] text-slate-500">
                搭車 {plan.transportMinutes} 分
                {plan.fastestTransportMinutes !== undefined && plan.transportMinutes > plan.fastestTransportMinutes
                  ? `（比最快多 ${plan.transportMinutes - plan.fastestTransportMinutes} 分）`
                  : "（最快）"}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="text-xl font-outfit font-bold text-slate-900" suppressHydrationWarning>
            {fmt(plan.price_total)}
          </span>
          <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform", open && "rotate-180")} />
        </div>
      </button>

      {/* 購買前的提醒（v3.4，UJM G 站）：有限制才出現，收合時也看得到，比價時就知道買不買得了 */}
      {(() => {
        const passes = plan.components.filter(c => c.type === "pass" && c.purchase_warnings?.length);
        if (!passes.length) return null;
        return (
          <div className="px-4 pb-2 flex flex-wrap gap-1">
            {passes.flatMap(c => c.purchase_warnings!.map(w => (
              <span key={`${c.id}-${w}`} className="inline-flex items-center gap-1 text-[11px] text-rose-800 bg-rose-50 border border-rose-200 rounded px-1.5 py-0.5">
                <AlertTriangle className="w-3 h-3 shrink-0" />
                {passes.length > 1 ? `${c.name}：${w}` : w}
              </span>
            )))}
          </div>
        );
      })()}

      {/* 方案層級的警告：例如沒填日期無法確認限定日的票，所以不列為最划算。收合時也要看得到 */}
      {plan.warnings.length > 0 && (
        <div className="px-4 pb-2 space-y-1">
          {plan.warnings.map((w, i) => (
            <div key={i} className="flex items-start gap-1 text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1">
              <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />
              {w}
            </div>
          ))}
        </div>
      )}

      {open && (
        <div className="px-4 pb-4 space-y-3">
          {plan.components.map((comp, idx) => {
            const prov = comp.provenance;
            const stale = prov && daysSince(prov.fetched_at) > STALE_AFTER_DAYS;
            return (
              <div key={idx} className="flex items-start gap-2 text-sm border-b border-dashed border-slate-100 last:border-0 pb-2 last:pb-0">
                <div className="mt-0.5 text-slate-400">{comp.qty && comp.qty > 1 ? `${comp.qty}x` : "•"}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-800">{comp.name}</div>
                  {comp.notes && <div className="text-xs text-slate-500 mt-0.5">{comp.notes}</div>}
                  {/* 涵蓋條件、預約提醒、購買須知 */}
                  {comp.details.map((d, i) => (
                    <div key={i} className="text-[11px] text-slate-500 mt-0.5">{d}</div>
                  ))}
                  {/* 購買管道（v3.4）。official_info：還不知道有哪些管道，連到官方說明頁 */}
                  {comp.purchase_channels?.map((ch, i) => (
                    <div key={`ch-${i}`} className="text-[11px] text-slate-600 mt-0.5">
                      {ch.kind === "official_info" ? "購買方式見官方頁面" : `購買：${CHANNEL_LABEL[ch.kind]}・${ch.name}`}
                      {ch.obtain && `（${OBTAIN_LABEL[ch.obtain]}）`}
                      {ch.deviceRestriction && `｜${ch.deviceRestriction}`}
                      {ch.note && `｜${ch.note}`}
                      {ch.url && (
                        <a href={ch.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 ml-1 text-teal-700 hover:underline">
                          {ch.kind === "official_info" ? "開啟" : "去買"}
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  ))}
                  {/* 旗標：每一個都對應一句可以直接顯示的話 */}
                  {comp.flags.filter(f => ROW_FLAGS.includes(f)).map(f => (
                    <div key={f} className="flex items-start gap-1 text-[11px] text-amber-700 mt-0.5">
                      <AlertTriangle className="w-2.5 h-2.5 shrink-0 mt-0.5" />
                      {FLAG_MESSAGES[f]}
                    </div>
                  ))}
                  {/* 信任層：每一筆金額的來源連結與抓取時間。用詞是「抓取」不是「查證」。 */}
                  {prov && (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
                      <a href={prov.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-[11px] text-teal-700 hover:underline">
                        {prov.source_name}
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                      <span className={cn("inline-flex items-center gap-0.5 text-[11px]", stale ? "text-amber-700 font-medium" : "text-slate-400")} suppressHydrationWarning>
                        {stale && <AlertTriangle className="w-2.5 h-2.5" />}
                        {formatDate(prov.fetched_at)} 抓取
                        {stale && "（可能過期）"}
                      </span>
                    </div>
                  )}
                </div>
                <div className="text-slate-600 font-mono text-xs shrink-0" suppressHydrationWarning>{fmt(comp.subtotal)}</div>
              </div>
            );
          })}
          <div className="flex justify-between border-t pt-2 text-sm font-bold">
            <span className="text-slate-600">合計</span>
            <span className={plan.isBestValue ? "text-primary" : "text-slate-700"} suppressHydrationWarning>{fmt(plan.price_total)}</span>
          </div>
        </div>
      )}
    </div>
  );
}

