"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingDown, ExternalLink, AlertTriangle, Info, Lightbulb, ChevronDown } from "lucide-react";
import { ComparisonComponent, ComparisonResult, CompareResponse, DataFlag, FLAG_MESSAGES, PurchaseQuote } from "@/lib/types/schema";
import { totalText } from "@/lib/recommend/goals";
import { cn } from "@/lib/utils";
import { dropLatinParen } from "@/lib/recommend/display-names";
import { formatTwd, toTwd, type FxRates } from "@/lib/fx";
import { formatMoney } from "@/lib/money";

// 超過這個天數就在畫面上標「資料可能過期」。
// 門檻寫在這裡是刻意的：它是產品決策，不是實作細節。
// 2026-12-07 Camilla 選甲：7 天改 90 天。票價通常一年調一次（常在 4 月），資料讀完後沒有自動更新，
// 7 天一過每一筆都變黃，使用者會全部略過（警示疲勞），真的該提醒的那筆反而看不到
const STALE_AFTER_DAYS = 90;

interface ComparisonTableProps {
  results: ComparisonResult[];
  meta?: CompareResponse["meta"];
  assumptions?: CompareResponse["assumptions"];
  hints?: CompareResponse["hints"];
  /** 約略台幣（UJM B 站）。沒有就不顯示 */
  fx?: FxRates | null;
  /** 示範資料警告（lib/demo-notice.ts）。null＝不顯示 */
  demo?: { title: string; body: string } | null;
  /** 外面已經切好幣別的格式（台幣／當地）。有給就照它，不另外加約略台幣：
   *  完整比較切到台幣時，收據原本還是顯示日圓（2026-12-07 Camilla 真手機試出） */
  fmt?: (n: number) => string;
  /** 平鋪：拿掉卡片外框與每層左右留白，只用細線分段。手機完整比較用（2026-12-07 Camilla 選甲：框套框，字越擠越窄） */
  flat?: boolean;
  /** 換匯合段（決定 52）：換算過的一筆的原價，例如「Ft 3,000」。沒換算過回 undefined */
  originalOf?: (comp: ComparisonComponent) => string | undefined;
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

export function ComparisonTable({ results, meta, assumptions, hints, fx, demo, fmt: fmtOverride, flat, originalOf }: ComparisonTableProps) {
  // 抓取日期的範圍：取這些方案裡每一筆金額的來源時間。
  // 原本顯示 meta.generated_at，那是「這次算出結果」的時間（永遠是現在），看起來像資料剛查過，會誤導
  const fetched = results.flatMap(r => r.components.map(c => c.provenance?.fetched_at)).filter((t): t is string => !!t).sort();
  const fetchedRange = fetched.length
    ? formatDate(fetched[0]) === formatDate(fetched[fetched.length - 1]) ? formatDate(fetched[0]) : `${formatDate(fetched[0])}～${formatDate(fetched[fetched.length - 1])}`
    : null;
  // Helper to format currency
  // 幣別跟著方案走（首爾是韓元），不能寫死日圓
  const currency = results[0]?.currency ?? "JPY";
  const fmt = fmtOverride ?? ((price: number) =>
    formatMoney(price, currency));
  // 約略台幣（Camilla 選乙）：本來就是台幣、或沒有匯率就不寫
  const twd = (price: number) => {
    if (fmtOverride || currency === "TWD" || price === 0) return undefined;
    const n = toTwd(price, currency, fx);
    return n === undefined ? undefined : `約 ${formatTwd(n)}`;
  };

  return (
    <Card className={cn("w-full overflow-hidden shadow-none", flat ? "border-0 rounded-none bg-transparent" : "border-slate-200")}>
        {/* 標題列用白底：原本橘色漸層放在收合區塊裡，看起來像跑版（2026-12-02 Camilla） */}
        <CardHeader className={cn("bg-white border-b pb-4", flat && "px-0 pt-1 bg-transparent")}>
            {/* 平鋪時外面的收合標題已經寫了「看收據、來源」，不再重複 */}
            {!flat && <CardTitle className="text-lg flex items-center gap-2">
                <TrendingDown className="text-primary w-5 h-5" />
                收據與資料來源
            </CardTitle>}
            {/* 信任機制 2：資料抓取時間與來源數量，必顯。 */}
            {(fetchedRange || typeof meta?.source_count === "number") && (
              <p className="text-sm text-slate-500 mt-1" suppressHydrationWarning>
                {fetchedRange && `資料抓取於 ${fetchedRange}`}
                {fetchedRange && typeof meta?.source_count === "number" && " ・ "}
                {typeof meta?.source_count === "number" && `引用 ${meta.source_count} 個資料來源`}
              </p>
            )}
            {/* 票券用不上的提示：只說差幾天、挪了能省多少，不幫使用者改行程（PRD） */}
            {hints && hints.length > 0 && (
              <div className="mt-2 space-y-1.5">
                {hints.map(h => (
                  <div key={h.passId} className="flex items-start gap-1.5 rounded-md border border-teal-200 bg-teal-50 px-3 py-2">
                    <Lightbulb className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-teal-900" suppressHydrationWarning>{h.message}</p>
                  </div>
                ))}
              </div>
            )}
            {/* 示範資料警告。假的來源與時間戳如果長得跟真的一樣，
                信任機制會變成誤導工具，比沒有機制更危險。 */}
            {demo && (
              <div className="flex items-start gap-1.5 mt-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-sm text-amber-900">
                  <span className="font-semibold">{demo.title}</span>
                  {demo.body}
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
              <PlanCard key={plan.planId} plan={plan} fmt={fmt} twd={twd} defaultOpen={plan.isBestValue} flat={flat} originalOf={originalOf} />
            ))}
        </div>

        {/* 信任機制 4：計算前提公開。假設變了，結果就必須重算。 */}
        {assumptions && assumptions.length > 0 && (
          <div className={cn("border-t py-4", flat ? "px-0" : "bg-slate-50/60 px-6")}>
            <h4 className="flex items-center gap-1.5 text-base font-semibold text-slate-700 mb-2">
              <Info className="w-4 h-4 text-slate-600" />
              這個結果建立在以下前提上
            </h4>
            <ul className="space-y-1">
              {/* 同一種前提可能有好幾條（兩張門票各含別的景點），只用 a.key 會重複，React 可能漏畫 */}
              {assumptions.map((a, n) => (
                <li key={`${a.key}-${n}`} className="text-sm text-slate-600 flex gap-2">
                  <span className="text-slate-600 shrink-0 w-28">{a.label}</span>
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
function PlanCard({ plan, fmt, twd, defaultOpen, flat, originalOf }: { plan: ComparisonResult; fmt: (n: number) => string; twd: (n: number) => string | undefined; defaultOpen: boolean; flat?: boolean; originalOf?: (comp: ComparisonComponent) => string | undefined }) {
  const [open, setOpen] = useState(defaultOpen);
  // 平鋪時左右不留白：外面已經有一層框的邊距
  const px = flat ? "px-0" : "px-4";
  return (
    <div className={cn(plan.isBestValue && !flat && "bg-orange-50/40")}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className={cn("w-full text-left py-3 flex items-start gap-3 hover:bg-slate-50/60 transition-colors", px)}
      >
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {plan.isBestValue && (
              <Badge className="bg-teal-600 hover:bg-teal-700 text-white">最省錢</Badge>
            )}
            <span className={cn("font-bold leading-snug", plan.isBestValue ? "text-primary" : "text-slate-700")}>
              {plan.planName}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {plan.savings !== undefined && plan.savings > 0 && (
              <span className="text-sm font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full" suppressHydrationWarning>
                省 {fmt(plan.savings)}{twd(plan.savings) && `（${twd(plan.savings)}）`}
              </span>
            )}
            {plan.savings !== undefined && plan.savings < 0 && (
              <span className="text-sm font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full" suppressHydrationWarning>
                比全部單買貴 {fmt(-plan.savings)}{twd(-plan.savings) && `（${twd(-plan.savings)}）`}
              </span>
            )}
            {/* 不確定的路段（v3.3）：排名已算成自付，這裡只顯示上限，不算進總價 */}
            {plan.uncertainSavings !== undefined && plan.uncertainSavings > 0 && (
              <span className="text-sm font-medium text-amber-700 bg-amber-50 border border-dashed border-amber-300 px-2 py-0.5 rounded-full" suppressHydrationWarning>
                可能再省 {fmt(plan.uncertainSavings)}
              </span>
            )}
            {/* 交通時間（模組 5B）：跟每段都挑最快的走法比，多花幾分鐘 */}
            {plan.transportMinutes !== undefined && (
              <span className="text-xs text-slate-500">
                搭車 {plan.transportMinutes} 分鐘
                {plan.fastestTransportMinutes !== undefined && plan.transportMinutes > plan.fastestTransportMinutes
                  ? `（比最快多 ${plan.transportMinutes - plan.fastestTransportMinutes} 分鐘）`
                  : "（最快）"}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <span className="flex flex-col items-end leading-tight">
            <span className="text-xl font-outfit font-bold text-slate-900" suppressHydrationWarning>
              {totalText(plan, fmt)}
            </span>
            {!plan.unpriced && twd(plan.price_total) && <span className="text-xs text-slate-500">{twd(plan.price_total)}</span>}
          </span>
          <ChevronDown className={cn("w-4 h-4 text-slate-600 transition-transform", open && "rotate-180")} />
        </div>
      </button>

      {/* 購買前的提醒（v3.4，UJM G 站）：有限制才有標籤，收合時也看得到；每張通票各自一個「怎麼買」（2026-11-26 Camilla 選甲） */}
      {(() => {
        const passes = plan.components.filter(c => c.type === "pass");
        if (!passes.length) return null;
        return (
          <div className={cn(px, "pb-2 space-y-2")}>
            {passes.map(c => <PassPurchase key={c.id ?? c.name} comp={c} showName={passes.length > 1} />)}
          </div>
        );
      })()}

      {/* 方案層級的警告：例如沒填日期無法確認限定日的票，所以不列為最划算。收合時也要看得到 */}
      {plan.warnings.length > 0 && (
        <div className={cn(px, "pb-2 space-y-1")}>
          {plan.warnings.map((w, i) => (
            <div key={i} className="flex items-start gap-1 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1">
              <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />
              {w}
            </div>
          ))}
        </div>
      )}

      {open && (
        <div className={cn(px, "pb-4 space-y-3")}>
          {plan.components.map((comp, idx) => {
            const prov = comp.provenance;
            const stale = prov && daysSince(prov.fetched_at) > STALE_AFTER_DAYS;
            return (
              <div key={idx} className="flex items-start gap-2 text-base border-b border-dashed border-slate-100 last:border-0 pb-2 last:pb-0">
                <div className="mt-0.5 text-slate-600">{comp.qty && comp.qty > 1 ? `${comp.qty}x` : "•"}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-800">{dropLatinParen(comp.name)}</div>
                  {comp.notes && <div className="text-sm text-slate-500 mt-0.5">{comp.notes}</div>}
                  {/* 涵蓋條件、預約提醒、購買須知 */}
                  {comp.details.map((d, i) => (
                    <div key={i} className="text-xs text-slate-500 mt-0.5">{d}</div>
                  ))}
                  {/* 旗標：每一個都對應一句可以直接顯示的話 */}
                  {comp.flags.filter(f => ROW_FLAGS.includes(f)).map(f => (
                    <div key={f} className="flex items-start gap-1 text-xs text-amber-700 mt-0.5">
                      <AlertTriangle className="w-2.5 h-2.5 shrink-0 mt-0.5" />
                      {FLAG_MESSAGES[f]}
                    </div>
                  ))}
                  {/* 信任層：每一筆金額的來源連結與抓取時間。用詞是「抓取」不是「查證」。 */}
                  {prov && (
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
                      <a href={prov.source_url} data-track="source" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-xs text-teal-700 hover:underline">
                        {prov.source_name}
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                      <span className={cn("inline-flex items-center gap-0.5 text-xs", stale ? "text-amber-700 font-medium" : "text-slate-600")} suppressHydrationWarning>
                        {stale && <AlertTriangle className="w-2.5 h-2.5" />}
                        {formatDate(prov.fetched_at)} 抓取
                        {stale && "（可能過期）"}
                      </span>
                    </div>
                  )}
                </div>
                <div className="text-slate-600 font-mono text-sm shrink-0 text-right" suppressHydrationWarning>
                  {/* 換算過的寫原價在前（Camilla 選甲：看得到哪裡是換算的，也對得上官網） */}
                  {originalOf?.(comp) && <span className="text-slate-500">{originalOf(comp)} <span className="text-teal-700">≈ </span></span>}
                  {/* 路段那一列扣掉估的車票，加起來才等於下面的合計（規則 4.22） */}
                  {plan.unpriced && comp.name.startsWith("交通路段") ? `${fmt(comp.subtotal - plan.unpriced.estimated)}＋${plan.unpriced.legs.length} 段車票` : fmt(comp.subtotal)}
                </div>
              </div>
            );
          })}
          <div className="flex justify-between border-t pt-2 text-base font-bold">
            <span className="text-slate-600">合計</span>
            <span className={plan.isBestValue ? "text-primary" : "text-slate-700"} suppressHydrationWarning>{totalText(plan, fmt)}</span>
          </div>
        </div>
      )}
    </div>
  );
}


/** 一句原文＋來源連結 */
function Quote({ q }: { q: PurchaseQuote }) {
  return (
    <p className="text-xs text-slate-500 border-l-2 border-slate-300 pl-2 my-1">
      「{q.text}」
      {q.sourceName && (q.sourceUrl ? (
        <a href={q.sourceUrl} data-track="source" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 ml-1 text-teal-700 hover:underline">
          — {q.sourceName}<ExternalLink className="w-2.5 h-2.5" />
        </a>
      ) : <span className="ml-1">— {q.sourceName}</span>)}
    </p>
  );
}

/**
 * 一張通票的提醒標籤＋「怎麼買」（UJM G 站，2026-11-26 Camilla 選甲）。
 * 「怎麼買」一律在原地展開（不直接開外部網頁，Camilla：「去買」聽起來是外開網頁）：
 * 有限制的先列須知與官方原文，最後是購買管道；沒有限制的只列購買管道
 */
export function PassPurchase({ comp, showName }: { comp: ComparisonComponent; showName: boolean }) {
  const [open, setOpen] = useState(false);
  const warnings = comp.purchase_warnings ?? [];
  const info = comp.purchase_info;
  const channels = comp.purchase_channels ?? [];
  return (
    <div>
      <div className="flex flex-wrap items-center gap-1">
        {showName && <span className="text-xs font-medium text-slate-600 mr-1">{comp.name}</span>}
        {warnings.map(w => (
          <span key={w} className="inline-flex items-center gap-1 text-xs text-rose-800 bg-rose-50 border border-rose-200 rounded px-1.5 py-0.5">
            <AlertTriangle className="w-3 h-3 shrink-0" />
            {w}
          </span>
        ))}
        <button
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          className="ml-auto inline-flex items-center gap-0.5 text-xs text-slate-700 border border-slate-300 rounded px-2 py-0.5 hover:bg-slate-50"
        >
          怎麼買<ChevronDown className={cn("w-3 h-3 transition-transform", open && "rotate-180")} />
        </button>
      </div>
      {open && (
        // 展開的說明可能很長：框內捲動，不把整欄撐長（2026-12-07 Camilla，跟每天明細同一個做法）
        <div className="mt-2 border-t border-slate-200 pt-2 space-y-1 max-h-72 overflow-y-auto pr-1">
          {info && (info.notes.length > 0 || info.quotes.length > 0) && <>
            <p className="text-sm font-medium text-slate-800">買之前要知道</p>
            {info.notes.map((n, i) => (
              <div key={i}>
                <p className="text-xs text-slate-700">{n.text}</p>
                {n.quotes.map((q, j) => <Quote key={j} q={q} />)}
              </div>
            ))}
            {info.quotes.length > 0 && <>
              <p className="text-xs text-slate-500 pt-1">官方原文</p>
              {info.quotes.map((q, j) => <Quote key={j} q={q} />)}
            </>}
          </>}
          <p className="text-sm font-medium text-slate-800 pt-1">購買管道</p>
          <p className="text-xs text-slate-500">比價用官方價格，其他管道價格可能不同</p>
          {channels.length === 0 && <p className="text-xs text-slate-500">官方頁面沒有寫購買管道，請點收據裡的來源確認</p>}
          {channels.map((ch, i) => (
            <div key={i} className="flex items-start justify-between gap-2 border-t border-slate-100 py-1 text-xs text-slate-700">
              <span>
                {ch.kind === "official_info" ? `購買方式見${ch.name}` : `${CHANNEL_LABEL[ch.kind]}：${ch.name}`}
                {ch.obtain && `・${OBTAIN_LABEL[ch.obtain]}`}
                {ch.deviceRestriction && `・${ch.deviceRestriction}`}
                {ch.note && `・${ch.note}`}
              </span>
              {ch.url && (
                <a href={ch.url} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-0.5 text-teal-700 hover:underline">
                  前往<ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
