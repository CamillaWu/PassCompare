"use client";

import { useState } from "react";
import { Bus, CableCar, Ship, Train, TramFront } from "lucide-react";
import type { TransportMode } from "@/lib/types/schema";
import { RIDES_FIRST, RIDES_LIST_ALL, ridesText, type PassRides } from "@/lib/recommend/pass-rides";

const ICON: Record<TransportMode, typeof Bus> = { subway: Train, rail: Train, monorail: TramFront, tram: TramFront, bus: Bus, ferry: Ship, ropeway: CableCar };
const STATE_NOTE = { covered: "", discounted: "有折扣", uncertain: "不確定能不能搭" };

/** 通票卡片裡「你行程的 8 段車，能搭 3 段」那一行（規則 5.19，決定 137）。樣子跟「看 N 項折扣與優惠」一樣，點開才列出是哪幾段 */
export function PassRidesLine({ rides }: { rides?: PassRides }) {
  const [open, setOpen] = useState(false);
  const [all, setAll] = useState(false);
  if (!rides) return null;
  // 一段都不能搭：點開沒東西可看，寫成灰字，不要做成能點的樣子
  if (!rides.lines.length) return <p className="border-t border-slate-100 px-3 py-1.5 text-xs text-slate-500">{ridesText(rides)}</p>;
  const lines = all || rides.lines.length <= RIDES_LIST_ALL ? rides.lines : rides.lines.slice(0, RIDES_FIRST);
  return (
    <div className="border-t border-slate-100 text-xs">
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} className="w-full px-3 py-1.5 text-left text-sky-700 hover:underline">
        {ridesText(rides)} {open ? "▴" : "▾"}
      </button>
      {open && (
        <div className="px-3 pb-2 text-slate-700">
          <ul className="divide-y divide-slate-100">
            {lines.map((l, i) => {
              const Icon = ICON[l.mode];
              const note = [STATE_NOTE[l.state], l.versions].filter(Boolean).join("；");
              return (
                <li key={i} className="flex items-start gap-2 py-1">
                  <span className="shrink-0 tabular-nums text-slate-500">第 {l.dayIndex} 天</span>
                  <span className="min-w-0 flex-1 break-words">{l.from} → {l.to}{note && <span className="block text-slate-500">{note}</span>}</span>
                  {/* 轉好幾次車的名稱很長，最多佔一半寬，免得把地名擠成一字一行 */}
                  <span className="inline-flex max-w-[45%] shrink-0 items-start gap-1 text-teal-700"><Icon className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden /><span className="min-w-0 break-words">{l.label}</span></span>
                </li>
              );
            })}
          </ul>
          {lines.length < rides.lines.length && (
            <button type="button" onClick={() => setAll(true)} className="py-1 text-sky-700 hover:underline">看全部 {rides.lines.length} 段 ▾</button>
          )}
          {rides.unknown > 0 && <p className="text-slate-500">另有 {rides.unknown} 段還沒查到路線，沒算在內</p>}
          {/* 24 小時票可能每天都有一段能搭，但一張只能用一天：段數多不等於划算 */}
          <p className="text-slate-500">一張票只在有效時間內能搭，要不要買由比價決定</p>
        </div>
      )}
    </div>
  );
}
