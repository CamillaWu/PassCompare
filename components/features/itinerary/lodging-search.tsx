"use client";

import { useEffect, useRef, useState } from "react";
import { BedDouble, Loader2, MapPin, Train, X } from "lucide-react";
import { noteDegraded } from "@/lib/degraded";
import { searchNotice } from "@/lib/places/search-notice";
import type { Lodging } from "@/lib/types/schema";

interface Suggestion { placeId: string; mainText: string; secondaryText: string }
interface Station { placeId: string; name: string; lat: number; lng: number }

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
 * 跟加地點用同一套自動建議（session token，選定後查基本欄位結束 session，PRD 4.2 計費）。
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
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  /** 搜到區域時暫存：等使用者選車站或「就用這個區域」 */
  const [area, setArea] = useState<{ picked: PickedLodging; stations: Station[] } | null>(null);
  const session = useRef("");
  const newSession = () => { session.current = crypto.randomUUID(); };

  useEffect(() => {
    if (!session.current) newSession();
    const text = input.trim();
    if (!text) return;
    // 打字停 300 毫秒才查：每次建議都算一次請求（前 12 次計費）
    const t = setTimeout(async () => {
      const res = await fetch("/api/places/autocomplete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: text, sessionToken: session.current }),
      }).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ suggestions: [], error: "連線失敗" }));
      setSuggestions(res.suggestions ?? []);
      // 出錯或找不到都要說出來，不然看起來像沒反應
      setMessage(searchNotice(res, text));
    }, 300);
    return () => clearTimeout(t);
  }, [input]);

  const finish = (l: PickedLodging) => {
    onPick(l);
    setArea(null);
    setEditing(false);
    setInput("");
    setMessage(null);
  };

  const choose = async (s: Suggestion) => {
    setLoading(true);
    setMessage(null);
    setSuggestions([]);
    const q = new URLSearchParams({ placeId: s.placeId, sessionToken: session.current });
    const res = await fetch(`/api/places/details?${q}`).then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ found: false }));
    newSession();
    if (!res.found) { setLoading(false); setMessage("查不到這個地方的位置，換個寫法再試一次"); return; }
    // 示範地點（配額用完時）沒有 kind，當一般地點
    const picked: PickedLodging = { name: s.mainText, placeId: s.placeId, lat: res.lat, lng: res.lng, kind: res.kind ?? "place" };
    if (picked.kind !== "area") { setLoading(false); finish(picked); return; }
    const near = await fetch(`/api/places/stations?${new URLSearchParams({ lat: String(res.lat), lng: String(res.lng) })}`)
      .then(r => r.json()).then(j => { noteDegraded(j); return j; }).catch(() => ({ stations: [], error: "連線失敗" }));
    setLoading(false);
    // 附近找不到車站（或配額用完、出錯）：直接用區域，比價時計算前提會寫是估算。
    // 出錯時多說一句，不然使用者不知道為什麼沒有車站可選
    if (!near.stations?.length) {
      finish(picked);
      if (near.error) setMessage("暫時查不到附近車站，先用區域估算；之後可以點住宿名稱換成車站");
      return;
    }
    setArea({ picked, stations: near.stations });
  };

  const own = lodging?.name;
  const showBox = editing || !own;

  return (
    <div className="flex-1 min-w-[200px] space-y-1.5">
      <div className="flex items-center gap-2">
        <BedDouble className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        {showBox ? (
          <div className="relative flex-1">
            <input
              autoFocus={editing}
              value={input}
              onChange={e => { setInput(e.target.value); setArea(null); if (!e.target.value.trim()) { setSuggestions([]); setMessage(null); } }}
              onKeyDown={e => { if (e.key === "Escape") { setEditing(false); setInput(""); setSuggestions([]); } }}
              placeholder={inheritedName ? `沿用前一晚：${inheritedName}` : "搜尋當晚住的飯店或車站"}
              className="w-full rounded border border-slate-200 bg-white px-2 py-1 pr-6"
              aria-label={`第 ${dayIndex} 天住宿`}
            />
            {loading && <Loader2 className="absolute right-1.5 top-1.5 w-3.5 h-3.5 animate-spin text-slate-400" />}
            {suggestions.length > 0 && (
              <div className="absolute z-20 mt-1 w-full rounded-lg border border-slate-200 bg-white shadow-lg overflow-hidden">
                {suggestions.map(s => (
                  <button key={s.placeId} onClick={() => choose(s)} className="w-full flex items-start gap-2 px-3 py-2 text-left hover:bg-slate-50">
                    <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-slate-400" />
                    <span>
                      <span className="block text-slate-900">{s.mainText}</span>
                      {s.secondaryText && <span className="block text-[11px] text-slate-500">{s.secondaryText}</span>}
                    </span>
                  </button>
                ))}
                {/* Google 條款：自動建議要標示 */}
                <div className="px-3 py-1 text-right text-[10px] text-slate-400 border-t border-slate-100">Powered by Google</div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-1 flex-wrap items-center gap-1.5">
            <button onClick={() => setEditing(true)} className="text-slate-800 hover:underline text-left" title="換住宿">{own}</button>
            {lodging?.kind && (
              <span className={`rounded px-1.5 py-0.5 text-[10px] ${lodging.kind === "area" ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-600"}`}>
                {KIND_LABEL[lodging.kind]}
              </span>
            )}
            <button onClick={onClear} className="text-slate-400 hover:text-slate-700" aria-label={`清除第 ${dayIndex} 天住宿`}>
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
        {editing && own && (
          <button onClick={() => { setEditing(false); setInput(""); setSuggestions([]); setArea(null); }} className="text-slate-400 hover:text-slate-700 text-[11px]">取消</button>
        )}
      </div>

      {/* 空著時不擋排行程，只提示可以先選車站（UJM D 站） */}
      {!own && !inheritedName && !area && !input && (
        <p className="pl-5 text-[11px] text-slate-400">還沒訂飯店也可以先選一個車站當出發點，交通時間才算得出來</p>
      )}

      {area && (
        <div className="ml-5 rounded border border-amber-200 bg-amber-50 px-2 py-1.5 text-[11px] text-amber-900 space-y-1.5">
          <p>「{area.picked.name}」是一個區域，範圍太大，交通時間會不準。還沒訂飯店？選一個車站當出發點：</p>
          <div className="flex flex-wrap gap-1.5">
            {area.stations.map(st => (
              <button
                key={st.placeId}
                onClick={() => finish({ name: st.name, placeId: st.placeId, lat: st.lat, lng: st.lng, kind: "station" })}
                className="inline-flex items-center gap-1 rounded border border-amber-300 bg-white px-2 py-0.5 text-slate-800 hover:border-primary hover:text-primary"
              >
                <Train className="w-3 h-3" />{st.name}
              </button>
            ))}
            <button onClick={() => finish(area.picked)} className="px-1 text-amber-800 underline">就用「{area.picked.name}」</button>
          </div>
        </div>
      )}

      {message && <p className="pl-5 text-[11px] text-amber-800">{message}</p>}
    </div>
  );
}
