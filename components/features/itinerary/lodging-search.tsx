"use client";

import { useState } from "react";
import { BedDouble, Loader2, X } from "lucide-react";
import type { Lodging } from "@/lib/types/schema";
import { usePlacePick } from "@/hooks/use-place-pick";
import { AreaStations, SuggestionList } from "./place-pick-parts";

/** 選定的住宿，城市由畫面照座標判斷（cityName 不在這裡算） */
export type PickedLodging = Required<Pick<Lodging, "name" | "lat" | "lng" | "placeId" | "kind">>;

const KIND_LABEL: Record<NonNullable<Lodging["kind"]>, string> = {
  hotel: "飯店",
  station: "車站・出發點",
  area: "區域・交通時間是估算",
  place: "地點",
};

/**
 * 住宿搜尋框（UJM D 站，Camilla 2026-11-30 選甲：留在每天卡片原位）。
 * 搜尋流程在 usePlacePick（跟每天的起訖點共用，v3.9 決定 43）。
 * 搜到區域不直接用：區域中心可能在公園裡，交通時間不準，先列附近 2～3 個車站讓人選（決定 42）。
 */
export function LodgingSearch({ dayIndex, lodging, inheritedName, onPick, onClear }: {
  dayIndex: number;
  /** 這晚自己填的住宿（沿用前一晚時是 undefined） */
  lodging?: Lodging;
  /** 沿用的前一晚住宿名稱 */
  inheritedName?: string;
  onPick: (l: PickedLodging) => void;
  onClear: () => void;
}) {
  const [editing, setEditing] = useState(false);
  // 住宿不存國家（只有起訖點要判斷國外），選定後收起編輯
  const pick = usePlacePick(({ countryCode: _c, ...l }) => { onPick(l); setEditing(false); });
  const { input, suggestions, loading, message, area } = pick;

  const own = lodging?.name;
  const showBox = editing || !own;

  return (
    <div className="flex-auto min-w-[200px] space-y-1.5">
      <div className="flex items-center gap-2">
        <BedDouble className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {showBox ? (
          <div className="relative flex-1">
            <input
              autoFocus={editing}
              value={input}
              onChange={e => pick.setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Escape") { setEditing(false); pick.reset(); } }}
              placeholder={inheritedName ? `沿用前一晚：${inheritedName}` : "搜尋當晚住的飯店或車站"}
              className="w-full rounded border border-slate-200 bg-white px-2 py-1 pr-6"
              aria-label={`第 ${dayIndex} 天住宿`}
            />
            {loading && <Loader2 className="absolute right-1.5 top-1.5 w-3.5 h-3.5 animate-spin text-slate-400" />}
            <SuggestionList suggestions={suggestions} onChoose={pick.choose} />
          </div>
        ) : (
          <div className="flex flex-1 flex-wrap items-center gap-1.5">
            <button onClick={() => setEditing(true)} className="text-slate-800 hover:underline text-left" title="換住宿">{own}</button>
            {lodging?.kind && (
              <span className={`rounded px-1.5 py-0.5 text-xs ${lodging.kind === "area" ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                {KIND_LABEL[lodging.kind]}
              </span>
            )}
            <button onClick={onClear} className="text-slate-400 hover:text-slate-700" aria-label={`清除第 ${dayIndex} 天住宿`}>
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
        {editing && own && (
          <button onClick={() => { setEditing(false); pick.reset(); }} className="text-slate-400 hover:text-slate-700 text-xs">取消</button>
        )}
      </div>

      {/* 空著時不擋排行程，只提示可以先選車站（UJM D 站） */}
      {!own && !inheritedName && !area && !input && (
        <p className="pl-5 text-xs text-slate-400">還沒訂飯店也可以先選一個車站當出發點，往返飯店的交通才算得進去</p>
      )}

      {area && (
        <AreaStations
          className="ml-5"
          area={area}
          lead="還沒訂飯店？選一個車站當出發點："
          onStation={pick.pickStation}
          onUseArea={() => pick.finish(area.picked)}
        />
      )}

      {message && <p className="pl-5 text-xs text-amber-800">{message}</p>}
    </div>
  );
}
