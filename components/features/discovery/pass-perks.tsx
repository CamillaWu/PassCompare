"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { Pass } from "@/lib/types/schema";
import { perkList } from "@/lib/recommend/pass-perks";

/**
 * 通票卡片裡「看 N 項折扣與優惠」那一行（規則 5.18，決定 106）。
 * 點開才展開：項數從 1 到 63，直接攤開卡片會比價錢還長。做法跟「看全部 N 種」一樣
 */
export function PassPerks({ passes, currency }: { passes: Pass[]; currency: string }) {
  const [open, setOpen] = useState(false);
  const list = perkList(passes, currency);
  if (!list) return null;
  // 沒有全列的先講明是重點，免得點開只有 5 項以為壞了
  const label = list.moreUrl ? `${list.total} 項折扣與優惠，看重點` : `看 ${list.total} 項折扣與優惠`;
  return (
    <div className="border-t border-slate-100 text-xs">
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open}
        className="w-full px-3 py-1.5 text-left text-sky-700 hover:underline">
        {open ? "收起折扣與優惠 ▴" : `${label} ▾`}
      </button>
      {open && (
        <div className="px-3 pb-2 text-slate-700">
          <p className="text-slate-500">出示票券才有，不算進比價</p>
          {list.sharedNote && <p className="break-words text-slate-500">{list.sharedNote}</p>}
          <ul className="divide-y divide-slate-100">
            {list.lines.map((l, i) => (
              <li key={i} className="py-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 break-words">{l.name}</span>
                  {/* 有些優惠是一整句話，最多佔一半寬，免得把店名擠成一字一行 */}
                  <span className="max-w-[50%] shrink-0 break-words text-right">{l.offer}</span>
                </div>
                {(l.versions || l.note) && <p className="break-words text-slate-500">{[l.versions, l.note].filter(Boolean).join("；")}</p>}
              </li>
            ))}
          </ul>
          {list.moreUrl && (
            <a href={list.moreUrl} data-track="official" target="_blank" rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-0.5 text-sky-700 hover:underline">
              全部 {list.total} 項到官網看<ExternalLink className="w-2.5 h-2.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}
