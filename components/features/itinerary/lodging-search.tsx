"use client";

import { useState } from "react";
import { BedDouble, Loader2, MapPin, Pencil, X } from "lucide-react";
import type { Lodging } from "@/lib/types/schema";
import { usePlacePick } from "@/hooks/use-place-pick";
import { QUIET_FIELD } from "./endpoint-select";
import { AreaStations, SuggestionList } from "./place-pick-parts";

/** 選定的住宿，城市由畫面照座標判斷（cityName 不在這裡算） */
export type PickedLodging = Required<Pick<Lodging, "name" | "lat" | "lng" | "placeId" | "kind">>;

const KIND_LABEL: Record<NonNullable<Lodging["kind"]>, string> = {
  hotel: "飯店",
  station: "車站",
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
    <div className="min-w-[180px] flex-1 basis-0 lg:flex-auto lg:basis-auto lg:min-w-[200px] space-y-1.5">
      <div className="flex items-center gap-2">
        {/* 手機不放床圖示（2026-12-07 Camilla）：拿掉後住宿框跟上一行「結束於」的選單左邊對齊 */}
        <BedDouble className="hidden lg:block w-3.5 h-3.5 text-slate-400 shrink-0" />
        {showBox ? (
          // min-w-0：手機輸入框字級 16px 後，框本身的最小寬度變大，會把「今晚住」擠到上一行
          <div className="relative min-w-0 flex-1">
            <input
              autoFocus={editing}
              value={input}
              onChange={e => pick.setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Escape") { setEditing(false); pick.reset(); } }}
              placeholder={inheritedName ? `沿用前一晚：${inheritedName}` : "搜尋飯店（選填）"}
              // 還沒填時用連結的顏色：沒有框，要看得出能點
              className={`w-full rounded border border-slate-200 bg-white px-2 py-1 pr-6 ${QUIET_FIELD} ${inheritedName ? "" : "lg:placeholder:text-teal-700"}`}
              aria-label={`第 ${dayIndex} 天住宿`}
            />
            {loading && <Loader2 className="absolute right-1.5 top-1.5 w-3.5 h-3.5 animate-spin text-slate-400" />}
            <SuggestionList suggestions={suggestions} onChoose={pick.choose} />
          </div>
        ) : (
          <div className="flex flex-1 flex-wrap items-center gap-1.5">
            {/* 名稱連 Google Maps（跟行程項目、左欄一樣）；以前點名稱會回到搜尋框，很奇怪（2026-12-07 Camilla）。換住宿另外一顆鉛筆 */}
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(own!)}${lodging?.placeId ? `&query_place_id=${lodging.placeId}` : ""}`}
              target="_blank" rel="noopener noreferrer" title="在 Google Maps 開啟"
              className="group/l inline-flex items-center gap-1 text-slate-800 hover:text-teal-700">
              <span className="group-hover/l:underline">{own}</span>
              <MapPin className="w-3 h-3 text-slate-400 group-hover/l:text-teal-700" />
            </a>
            {lodging?.kind && (
              <span className={`rounded px-1.5 py-0.5 text-xs ${lodging.kind === "area" ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                {KIND_LABEL[lodging.kind]}
              </span>
            )}
            <button onClick={() => setEditing(true)} className="text-slate-400 hover:text-slate-700" aria-label={`換第 ${dayIndex} 天住宿`} title="換住宿">
              <Pencil className="w-3 h-3" />
            </button>
            <button onClick={onClear} className="text-slate-400 hover:text-slate-700" aria-label={`清除第 ${dayIndex} 天住宿`} title="清除">
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
        {editing && own && (
          <button onClick={() => { setEditing(false); pick.reset(); }} className="text-slate-400 hover:text-slate-700 text-xs">取消</button>
        )}
      </div>

      {/* 以前空著時提示「可以先選車站當出發點」；起訖點改成每天開頭與結尾的下拉選單後，車站從那裡選（2026-12-07 甲） */}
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
