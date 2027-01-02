"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import type { DayEndpoint, Hub } from "@/lib/types/schema";
import { usePlacePick } from "@/hooks/use-place-pick";
import { AreaStations, SuggestionList } from "./place-pick-parts";

const CUSTOM = "__custom__";
const CURRENT = "__current__";
const LODGING = "__lodging__";

/**
 * 電腦版行程的欄位平常像文字，滑過或點了才出現框（決定 118，2026-12-30 Camilla 選乙：一排排的框太亂）。
 * 只在 lg 以上生效：手機的欄位在跳出來的視窗裡，要有框才看得出能填
 */
export const QUIET_FIELD = "lg:cursor-pointer lg:border-transparent lg:bg-transparent lg:hover:border-slate-300 lg:hover:bg-white lg:focus:border-slate-400 lg:focus:bg-white";

/**
 * 每天的出發地／結束地（v3.9 決定 43，Camilla 2026-12-01 選甲）。
 * 下拉選單保留清單裡常用的機場、車站，預設照樣不用動（決定 16 的理由：輸入少）；
 * 最後一項「其他地點…」才打開搜尋框，給從仙台搭新幹線進來、搭夜行巴士或渡輪這類情況。
 * 選清單存 hub id（字串），搜尋到的存地點；在別的國家的由引擎判斷不算，寫進計算前提。
 */
export function EndpointSelect({ value, hubs, emptyLabel, ariaLabel, onChange, onFillLodging }: {
  value?: DayEndpoint;
  hubs: Hub[];
  /** 沒選時的意思：前一晚住宿／今晚住宿 */
  emptyLabel: string;
  ariaLabel: string;
  onChange: (v: DayEndpoint | undefined) => void;
  /** 這天還沒填住宿時才給：選單多一項「今晚住宿」，選了帶去填（2026-12-30 Camilla：沒填時選單裡找不到住宿） */
  onFillLodging?: () => void;
}) {
  const [searching, setSearching] = useState(false);
  const pick = usePlacePick(p => { onChange(p); setSearching(false); });
  const custom = value && typeof value !== "string" ? value : undefined;
  const selectValue = custom ? CURRENT : typeof value === "string" ? value : "";

  const cancel = () => { setSearching(false); pick.reset(); };

  return (
    <span className="relative inline-flex flex-col gap-1">
      {searching ? (
        <span className="inline-flex items-center gap-1">
          <span className="relative">
            <input
              autoFocus
              value={pick.input}
              onChange={e => pick.setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Escape") cancel(); }}
              placeholder="搜尋車站、機場、港口"
              className="w-44 rounded border border-slate-200 bg-white px-1.5 py-0.5 pr-5"
              aria-label={`${ariaLabel}（搜尋）`}
            />
            {pick.loading && <Loader2 className="absolute right-1 top-1 w-3 h-3 animate-spin text-slate-600" />}
            <SuggestionList suggestions={pick.suggestions} onChoose={pick.choose} />
          </span>
          <button onClick={cancel} className="text-slate-600 hover:text-slate-900">取消</button>
        </span>
      ) : (
        <select
          value={selectValue}
          onChange={e => {
            const v = e.target.value;
            if (v === CUSTOM) { setSearching(true); return; }
            if (v === CURRENT) return;
            // 先不動原本選的：沒挑飯店就離開，車站還在（2026-12-30 Camilla）；挑了飯店才由外面換過去
            if (v === LODGING) { onFillLodging?.(); return; }
            onChange(v || undefined);
          }}
          className={`max-w-[14rem] rounded border border-slate-200 bg-white px-1 py-0.5 lg:max-w-full lg:text-base lg:font-medium lg:text-slate-900 lg:[field-sizing:content] ${QUIET_FIELD}`}
          aria-label={ariaLabel}
        >
          <option value="">{emptyLabel}</option>
          {onFillLodging && <option value={LODGING}>今晚住宿（還沒填，選了去搜尋飯店）</option>}
          {custom && <option value={CURRENT}>{custom.name}</option>}
          {hubs.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
          <option value={CUSTOM}>其他地點…</option>
        </select>
      )}
      {pick.area && (
        <AreaStations
          className="max-w-xs"
          area={pick.area}
          lead="選一個車站："
          onStation={pick.pickStation}
          onUseArea={() => pick.finish(pick.area!.picked)}
        />
      )}
      {pick.message && <span className="text-amber-800">{pick.message}</span>}
    </span>
  );
}
