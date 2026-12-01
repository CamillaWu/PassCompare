"use client";

import { MapPin, Train } from "lucide-react";
import type { NearbyStation, PickedPlace, PlaceSuggestion } from "@/hooks/use-place-pick";

/** 自動建議清單（住宿、起訖點共用） */
export function SuggestionList({ suggestions, onChoose }: { suggestions: PlaceSuggestion[]; onChoose: (s: PlaceSuggestion) => void }) {
  if (!suggestions.length) return null;
  return (
    <div className="absolute z-20 mt-1 w-full min-w-[220px] rounded-lg border border-slate-200 bg-white shadow-lg overflow-hidden">
      {suggestions.map(s => (
        <button key={s.placeId} onClick={() => onChoose(s)} className="w-full flex items-start gap-2 px-3 py-2 text-left hover:bg-slate-50">
          <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-slate-400" />
          <span>
            <span className="block text-slate-900">{s.mainText}</span>
            {s.secondaryText && <span className="block text-xs text-slate-500">{s.secondaryText}</span>}
          </span>
        </button>
      ))}
      {/* Google 條款：自動建議要標示 */}
      <div className="px-3 py-1 text-right text-xs text-slate-400 border-t border-slate-100">Powered by Google</div>
    </div>
  );
}

/** 搜到區域時列附近車站（決定 42）。lead 是開頭那句說明，住宿與起訖點措辭不同 */
export function AreaStations({ area, lead, onStation, onUseArea, className = "" }: {
  area: { picked: PickedPlace; stations: NearbyStation[] };
  lead: string;
  onStation: (st: NearbyStation) => void;
  onUseArea: () => void;
  className?: string;
}) {
  return (
    <div className={`rounded border border-amber-200 bg-amber-50 px-2 py-1.5 text-xs text-amber-900 space-y-1.5 ${className}`}>
      <p>「{area.picked.name}」是一個區域，範圍太大，交通時間會不準。{lead}</p>
      <div className="flex flex-wrap gap-1.5">
        {area.stations.map(st => (
          <button
            key={st.placeId}
            onClick={() => onStation(st)}
            className="inline-flex items-center gap-1 rounded border border-amber-300 bg-white px-2 py-0.5 text-slate-800 hover:border-primary hover:text-primary"
          >
            <Train className="w-3 h-3" />{st.name}
          </button>
        ))}
        <button onClick={onUseArea} className="px-1 text-amber-800 underline">就用「{area.picked.name}」</button>
      </div>
    </div>
  );
}
