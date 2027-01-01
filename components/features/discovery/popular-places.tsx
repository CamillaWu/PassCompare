"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, ExternalLink, GripVertical, Loader2, MapPin, Plus } from "lucide-react";
import { useDraggable } from "@dnd-kit/core";
import type { ItineraryDay, SearchResults } from "@/lib/types/schema";
import type { NewItineraryItem } from "@/hooks/use-itinerary";
import { attractionLink, googleMapsUrl, matchAttraction, matchIncludedPlace, servingAttraction, servingHint, type GooglePlace } from "@/lib/places/same-place";
import { plainName } from "@/lib/itinerary/shared-ticket";
import { coverageLabel } from "@/lib/recommend/pass-picks";
import { popularCities } from "@/lib/recommend/popular-cities";
import { noteDegraded } from "@/lib/degraded";
import { amountText } from "@/lib/money";

interface Props {
  data: SearchResults;
  regionKey?: string;
  itineraryDays: ItineraryDay[];
  onAdd: (item: NewItineraryItem) => void;
  /** 對到我們景點的 ID，讓下面「有門票資料的景點」不重複列 */
  onMatched?: (attractionIds: string[]) => void;
  /** 搜尋框選到的城市（2026-11-30 Camilla 選甲）：離這裡最近的城市排第一個查 */
  focus?: { lat: number; lng: number };
  /** 加入按鈕的字：桌機寫加到第幾天（決定 1 乙） */
  addLabel?: string;
  /** 金額格式：跟「台幣／當地」切換同一套 */
  formatPrice?: (n: number) => string;
}

/** 同一個瀏覽器分頁裡查過的就不再查（每次打開地區算一次 Google 費用）。只放記憶體、不存 */
const memo = new Map<string, GooglePlace[]>();

/**
 * C 站 C2（2026-11-26）：熱門 10 個從 Google 即時查，對到我們的景點就顯示門票價格與「○○券涵蓋」。
 * 行程裡的每個城市一個分頁，只查打開的那個（規則 5.3）。
 */
export function PopularPlaces({ data, regionKey, itineraryDays, onAdd, onMatched, focus, addLabel = "加入", formatPrice }: Props) {
  const sym = data.locationInfo.currencySymbol;
  const money = formatPrice ?? ((n: number) => `${sym}${amountText(n)}`);

  // 行程裡的每個城市一個分頁（2026-12-30 Camilla：收合成往下排，不滑到下面不知道有威尼斯）
  const cities = useMemo(() => popularCities(data, regionKey, itineraryDays, focus), [data, regionKey, itineraryDays, focus]);
  const [tab, setTab] = useState<string>();

  // 查回來的結果；還沒回來的城市顯示「查詢中」（從 memo 讀，不在 effect 裡同步設定狀態）
  const [results, setResults] = useState<Record<string, GooglePlace[] | "error">>({});
  const keyOf = (c: { name: string; center: { lat: number; lng: number } }) => `${c.name}@${c.center.lat},${c.center.lng}`;
  // 選的城市被移出行程了，就回到第一個
  const current = cities.find(c => c.name === tab) ?? cities[0];
  // 只查打開的那個城市：點到別的 tab 才查，城市再多也不會一次花很多 Google 額度
  useEffect(() => {
    for (const c of current ? [current] : []) {
      const key = keyOf(c);
      if (memo.has(key)) continue;
      const q = new URLSearchParams({ city: c.query, lat: String(c.center.lat), lng: String(c.center.lng) });
      fetch(`/api/places/popular?${q}`).then(r => r.json()).then(j => {
        noteDegraded(j);
        if (j.error && !j.places?.length) { setResults(r => ({ ...r, [key]: "error" })); return; }
        memo.set(key, j.places);
        setResults(r => ({ ...r, [key]: j.places }));
      }).catch(() => setResults(r => ({ ...r, [key]: "error" })));
    }
  }, [current]);

  const rows = cities.map(c => {
    const r = (memo.get(keyOf(c)) ?? results[keyOf(c)] ?? "loading") as GooglePlace[] | "error" | "loading";
    const places = Array.isArray(r) ? r : [];
    return { city: c.name, state: r, items: places.map(p => { const inside = matchIncludedPlace(p, data.attractions); return { p, a: inside?.attraction ?? matchAttraction(p, data.attractions), site: inside?.site }; }) };
  });

  const [allOpen, setAllOpen] = useState(true);

  const matchedIds = rows.flatMap(r => r.items.map(x => x.a?.id).filter(Boolean)) as string[];
  const matchedKey = matchedIds.join(",");
  useEffect(() => { onMatched?.(matchedKey ? matchedKey.split(",") : []); }, [matchedKey, onMatched]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <button onClick={() => setAllOpen(v => !v)} aria-expanded={allOpen}
          className="flex items-center gap-1 text-base font-semibold text-slate-900 border-l-4 border-primary pl-2 hover:text-slate-600">
          {allOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}熱門景點
        </button>
        <span className="text-xs text-slate-600">來源：Google Maps</span>
      </div>
      {allOpen && rows.length > 1 && (
        // 底線樣式，跟上面「地區」的膠囊按鈕分得出上下層；放不下就換行，不藏在右邊
        <div className="flex flex-wrap gap-x-5 border-b border-slate-300/70" role="tablist" aria-label="熱門景點的城市">
          {rows.map(r => (
            <button key={r.city} role="tab" aria-selected={r.city === current?.name} onClick={() => setTab(r.city)}
              className={`-mb-px border-b-2 px-1 py-1.5 text-base ${r.city === current?.name ? "border-primary font-semibold text-slate-900" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
              {r.city}
            </button>
          ))}
        </div>
      )}
      {allOpen && rows.filter(r => r.city === current?.name).map(row => (
        <div key={row.city} className="space-y-2">
          {row.state === "loading" && <p className="flex items-center gap-1 text-sm text-slate-500"><Loader2 className="w-3 h-3 animate-spin" />查詢中…</p>}
          {row.state === "error" && <p className="text-sm text-amber-800">熱門景點暫時查不到，可以直接用上面的搜尋框加地點</p>}
          {row.items.map(({ p, a, site }) => {
            const ticket = a?.ticketOptions.length ? [...a.ticketOptions].sort((x, y) => x.price - y.price)[0] : undefined;
            const covered = a ? coverageLabel(data, a) : "";
            // 對不到票、但去這裡常用某張票（v3.6，決定 40）：只提示
            const serving = !a ? servingAttraction(p.id, data.attractions) : undefined;
            const item: NewItineraryItem = a?.kind === "area"
              ? { type: "place", name: a.name, reason: "area", lat: p.lat, lng: p.lng }
              : ticket ? { type: "ticket", refId: ticket.id, ...(site ? { siteId: site.id } : {}) }
              : { type: "place", name: p.name, reason: "unpriced", lat: p.lat, lng: p.lng, placeId: p.id, ...(p.stayKind ? { stayKind: p.stayKind } : {}) };
            return (
              <DraggableRow key={p.id} id={`popular-${p.id}`} item={item} label={p.name}>
                <div className="min-w-0 flex-1">
                  {/* 標題一律連 Google Maps（2026-11-27 Camilla 選甲：同一個位置永遠代表同一件事） */}
                  <a href={googleMapsUrl(p)} target="_blank" rel="noopener noreferrer" title="在 Google Maps 開啟"
                    className="group inline-flex max-w-full items-center gap-1 text-base font-medium text-slate-900 hover:text-teal-700">
                    <span className="min-w-0 break-words group-hover:underline">{p.name}</span>
                    <MapPin className="w-3 h-3 shrink-0 text-slate-600 group-hover:text-teal-700" />
                  </a>
                  {a?.kind === "area" ? (
                    <p className="text-xs text-slate-500">區域，沒有門票</p>
                  ) : ticket ? (
                    <p className="text-xs text-slate-700">
                      門票 {money(ticket.price)}{site && a && `（${plainName(a.name)}門票）`}
                      {covered && <span className="ml-1 text-teal-700">・{covered}</span>}
                      {a && attractionLink(a) && (
                        <a href={attractionLink(a)!.url} target="_blank" rel="noopener noreferrer" className="ml-1.5 inline-flex items-center gap-0.5 text-sky-700 hover:underline">
                          官網<ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </p>
                  ) : (
                    <>
                      {/* 跟行程裡一樣用短標籤（2026-12-07 Camilla：每個地點都一整行很煩） */}
                      <p><span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-500" title="沒有這裡的門票資料，不算進比價">未查價</span></p>
                      {serving && <p className="text-xs text-teal-700">{servingHint(data, serving).text}</p>}
                    </>
                  )}
                </div>
                <button onClick={() => onAdd(item)} className="shrink-0 inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-slate-600 hover:bg-orange-50 hover:text-primary">
                  <Plus className="w-3 h-3" />{addLabel}
                </button>
              </DraggableRow>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/**
 * 熱門景點可以直接拖進某一天（桌機）。2026-11-26 熱門清單改成 Google 即時查之後漏了拖曳，
 * 只剩「用通票可以省錢」能拖（2026-12-01 Camilla 發現）。手機沒有拖曳，靠「加入」選天數
 */
function DraggableRow({ id, item, label, children }: { id: string; item: NewItineraryItem; label: string; children: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, isDragging } = useDraggable({
    id,
    data: { type: "ticket", newItem: item, label },
  });
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      className={`group flex items-start justify-between gap-2 rounded-lg border bg-white px-3 py-2 lg:cursor-grab lg:active:cursor-grabbing ${isDragging ? "border-orange-300 opacity-40" : "border-slate-200 hover:border-slate-300"}`}
    >
      {/* 鍵盤用的拖曳把手。拖曳屬性會把掛上的東西標成「按鈕」，掛在整張卡上就變成按鈕裡面又有「加入」按鈕，
          讀螢幕的人聽不到裡面那顆（2026-12-31 總體檢）；滑鼠照樣按住整張卡就能拖 */}
      <span ref={setActivatorNodeRef} {...attributes} aria-label={`拖曳「${label}」到某一天`} className="hidden lg:block mt-1 -ml-1 shrink-0 self-start text-slate-500 group-hover:text-slate-700"><GripVertical className="w-4 h-4" aria-hidden /></span>
      {children}
    </div>
  );
}
