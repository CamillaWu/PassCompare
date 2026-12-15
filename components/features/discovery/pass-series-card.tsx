"use client";

import { ExternalLink } from "lucide-react";
import type { Pass } from "@/lib/types/schema";
import type { PassSeries } from "@/lib/recommend/pass-series";
import { agencyRetailNote, originalGroupName, zhGroupName } from "@/lib/recommend/display-names";

/**
 * 同系列好幾個版本的通票合併成一張卡（2026-12-16 Camilla 選丙：像價目表，天數一行一行列）。
 * 名稱與共用說明寫一次，下面每個版本一行（左版本名、右價格）。
 * 跟單張通票卡一樣只顯示不給加：要不要買、買哪個天數是引擎算的。
 */
export function PassSeriesCard({ series, formatPrice, describe }: {
  series: PassSeries;
  /** 每張票照自己的標價貨幣寫（v3.25，決定 61） */
  formatPrice: (pass: Pass) => string;
  describe: (pass: Pass) => string;
}) {
  const { passes, groupName, sharedDescription } = series;

  const title = groupName ? zhGroupName(groupName) : passes[0].name;
  const originalName = originalGroupName(groupName);
  const agencyNote = passes.map(agencyRetailNote).find(Boolean);

  // 來源與抓取日期：整組同一個就寫在卡片底部一次，不一樣就寫在每一行（信任層：用詞只能說「抓取」）
  const provKey = (p: Pass) => `${p.provenance.source_url}|${fetchedText(p)}`;
  const sharedProv = passes.every(p => provKey(p) === provKey(passes[0]));

  return (
    <div className="rounded-lg border border-slate-200 bg-white hover:border-slate-300" aria-label={title}>
      <div className="px-3 pt-2 pb-1">
        <h3 className="break-words text-base font-medium text-slate-900">{title}</h3>
        {originalName && <p className="text-xs text-slate-400 break-words">原名 {originalName}</p>}
        {series.blocks.length === 1 && sharedDescription && <p className="text-xs text-muted-foreground leading-relaxed">{sharedDescription}</p>}
        {agencyNote && <p className="text-xs text-orange-800">{agencyNote}</p>}
      </div>
      <ul>
        {series.blocks.map((block, bi) => {
          // 整張卡只有一段：說明已經寫在名稱下面。好幾段：多版本的段落把說明寫在段落最上面一次，
          // 只有一個版本的段落寫在那一行下面（例：首爾 Pick 3 不含主題樂園，不能被別的版本的說明蓋掉）
          const multi = series.blocks.length > 1;
          const head = multi && block.passes.length > 1 && block.description;
          return (
            <li key={bi} className="border-t border-slate-100">
              {head && <p className="px-3 pt-1.5 text-xs text-muted-foreground leading-relaxed">{head}</p>}
              <ul>
                {block.passes.map((p, pi) => (
                  <li key={p.id} className={`px-3 py-1.5 ${head && pi === 0 ? "" : pi > 0 ? "border-t border-slate-100" : ""}`}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="min-w-0 break-words text-sm text-slate-800">{p.name}</span>
                      <span className="shrink-0 text-sm font-semibold text-primary" suppressHydrationWarning>{formatPrice(p)}</span>
                    </div>
                    {multi && !head && describe(p) && <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{describe(p)}</p>}
                    {!sharedProv && <p className="flex flex-wrap items-center gap-x-1.5 text-xs"><Provenance pass={p} /></p>}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
      <p className="flex flex-wrap items-center gap-x-1.5 border-t border-slate-100 px-3 py-1.5 text-xs">
        <span className="text-slate-400">由系統判斷是否划算、買哪一種</span>
        {sharedProv && <Provenance pass={passes[0]} />}
      </p>
    </div>
  );
}

function fetchedText(p: Pass) {
  return new Date(p.provenance.fetched_at).toLocaleDateString("zh-TW", { month: "2-digit", day: "2-digit" });
}

function Provenance({ pass }: { pass: Pass }) {
  return <>
    <a href={pass.provenance.source_url} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 text-slate-500 hover:text-teal-700 hover:underline">
      來源<ExternalLink className="w-2.5 h-2.5" />
    </a>
    <span className="text-slate-400" suppressHydrationWarning>{fetchedText(pass)} 抓取</span>
  </>;
}
