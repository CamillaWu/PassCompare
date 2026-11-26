"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { SearchResults, CompareResponse, CONTRACT_VERSION, ItineraryDay, type ItineraryItem } from "@/lib/types/schema";
import { comparePlans } from "@/lib/algorithm/pricing-engine";
import { ResourceCard } from "@/components/features/discovery/resource-card";
import { ItineraryBoard } from "@/components/features/itinerary/itinerary-board";
import { ComparisonTable } from "@/components/features/comparison/comparison-table";
import { Button } from "@/components/ui/button";
import { Loader2, AlertTriangle } from "lucide-react";
import { PlaceSearch, type PickedPlace } from "@/components/features/home/place-search";
import { PopularPlaces } from "@/components/features/discovery/popular-places";
import { placeToItem, REGIONS } from "@/lib/regions";
import { servingAttraction, servingHint } from "@/lib/places/same-place";
import { passPicks } from "@/lib/recommend/pass-picks";
import { Badge } from "@/components/ui/badge";

interface WorkspaceClientProps {
  initialData: SearchResults;
  city: string;
  /** 首頁帶進來的地點或範例行程（UJM A 站） */
  initialDays?: ItineraryDay[];
}

import { DndContext, DragOverlay, defaultDropAnimationSideEffects, DropAnimation, closestCorners } from "@dnd-kit/core";
import { createPortal } from "react-dom";
import { useItinerary, type NewItineraryItem } from "@/hooks/use-itinerary";
import { useWorkspaceDnd } from "@/hooks/use-workspace-dnd";
import { useLegs } from "@/hooks/use-legs";
import { nearestCity } from "@/lib/transport/legs";

export function WorkspaceClient({ initialData, city, initialDays }: WorkspaceClientProps) {
  // 1. State Management (Custom Hook)
  const { 
      itineraryDays, 
      addItem, 
      removeItem, 
      reorderItem, 
      moveItemBetweenDays,
      setLodging,
      setEndpoint,
      setStartTime,
      setStayMinutes,
  } = useItinerary(initialDays);

  // Discovery State
  // 地區由打開這一頁的地點決定（PRD 4.2）；不再有切換城市
  const currentCity = city;
  const currentData = initialData;
  const isLoadingCity = false;

  // 搜尋框選定地點（C 站 C1）：同一個地區就對景點加進行程；別的地區照樣加，標「不在這次比價的地區」（決定 39a）
  const currentRegion = REGIONS.find(r => r.key === currentCity.toLowerCase() || r.name === currentCity || r.name === currentData.locationInfo.cityName);
  // 熱門 10 個已經列過的景點，下面不重複
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const passPickResult = useMemo(() => passPicks(currentData, matchedIds), [currentData, matchedIds]);

  const handlePicked = (place: PickedPlace): string | void => {
    if (place.region.key !== currentRegion?.key) {
      addItem({ type: "place", name: place.name, reason: "other_region", regionName: place.region.name, lat: place.lat, lng: place.lng, placeId: place.placeId });
      return `「${place.name}」在${place.region.name}，已加進行程，但這份行程比的是${currentData.locationInfo.cityName}的通票，所以它不算進比價。一份行程同時比好幾個地區還在做`;
    }
    const { instanceId: _id, ...item } = placeToItem(currentData, place);
    addItem(item as NewItineraryItem);
  };

  // 地點的提示（v3.6，決定 40）：去這裡常用某張票，只提示、不自動加；同一天已經有那張票就不再提示
  const placeHint = useCallback((dayIndex: number, item: ItineraryItem) => {
    if (item.type !== "place" || item.reason === "other_region") return undefined;
    const a = servingAttraction(item.placeId, currentData.attractions);
    if (!a) return undefined;
    const ids = new Set(a.ticketOptions.map(t => t.id));
    const day = itineraryDays.find(d => d.dayIndex === dayIndex);
    if (day?.items.some(i => i.type === "ticket" && ids.has(i.refId))) return undefined;
    const h = servingHint(currentData, a);
    return { text: h.text, onAdd: () => addItem({ type: "ticket", refId: h.ticketId }, dayIndex) };
  }, [currentData, itineraryDays, addItem]);

  // 行程卡片顯示票券名稱，不顯示 id
  const ticketNames = useMemo(() => {
    const m: Record<string, string> = {};
    for (const a of currentData.attractions) for (const t of a.ticketOptions) m[t.id] = `${a.name.replace(/\s*\(.*\)$/, "")}　${t.name}`;
    return m;
  }, [currentData]);

  // 出發日期選填（契約 v3 決定 1）。有填才檢查限定日的票
  const [startDate, setStartDate] = useState<string>("");

  // 填了住宿的日子，路段由這裡非同步查回來（模組 5B）；查到之前引擎以一趟估算
  const { legs } = useLegs(itineraryDays, currentData, startDate || undefined);
  const hasLodging = itineraryDays.some(d => d.lodging || d.startFrom || d.endAt);

  // 住宿打字後經 Geocoding 轉座標，再判斷最近的城市（決定 15）。先存名字，查到座標再補上
  const handleSetLodging = async (dayIndex: number, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return setLodging(dayIndex, undefined);
    setLodging(dayIndex, { name: trimmed });
    try {
      const country = currentData.locationInfo.countryName;
      const region = country === "日本" ? "jp" : country === "韓國" ? "kr" : undefined;
      const res = await fetch("/api/geocode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: trimmed, ...(region ? { region } : {}) }),
      });
      const geo = await res.json();
      if (geo.found) {
        setLodging(dayIndex, { name: trimmed, lat: geo.lat, lng: geo.lng, cityName: nearestCity(currentData, geo) });
      }
    } catch {
      // 查不到就只留名字，路段改用城市大站或地址文字估算
    }
  };

  // 引擎在前端即時重算（PRD v0.4）：純規則計算、不呼叫 AI、不打 API，
  // 所以行程一變就重算，不需要按鈕。
  const hasItems = itineraryDays.some(d => d.items.length > 0);
  const comparison: CompareResponse | null = useMemo(() => {
    if (!hasItems) return null;
    const { results, assumptions, hints } = comparePlans({
      searchResults: currentData,
      itinerary: { days: itineraryDays, ...(startDate ? { startDate } : {}) },
      legs,
      userInfo: { language: "zh-TW" },
    });
    return {
      meta: {
        contract_version: CONTRACT_VERSION,
        generated_at: currentData.meta.generated_at,
        // 沿用搜尋結果的來源數與旗標。比價不會新增來源，也不會讓假資料變真。
        source_count: currentData.meta.source_count,
        flags: currentData.meta.flags,
      },
      comparisonResults: results,
      assumptions,
      hints,
    };
  }, [currentData, itineraryDays, startDate, hasItems, legs]);
  const comparisonResults = comparison?.comparisonResults ?? null;
  
  // 2. Drag & Drop Logic (Custom Hook)
  const { 
      sensors, 
      activeDragItem, 
      activeDragType, 
      handleDragStart, 
      handleDragOver, 
      handleDragEnd 
  } = useWorkspaceDnd({
      itineraryDays,
      onAddItem: addItem,
      onReorderItem: reorderItem,
      onMoveItem: moveItemBetweenDays
  });

  // Hydration fix
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
        styles: {
            active: { opacity: '0.4' },
        },
    }),
  };

  return (
    <DndContext 
        id="workspace-dnd-context"
        sensors={sensors} 
        onDragStart={handleDragStart} 
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        collisionDetection={closestCorners}
    >
    <div className="grid lg:grid-cols-12 gap-6 lg:h-[calc(100vh-8rem)] h-auto">
      
      {/* LEFT: Discovery (3 cols) */}
      <div className="lg:col-span-3 space-y-4 lg:overflow-y-auto overflow-visible pr-2 pb-10 lg:pb-20 scrollbar-hide flex flex-col">
        <div className="sticky top-0 bg-background z-10 py-2 space-y-2 border-b pb-4 mb-2">
            <h2 className="text-lg font-semibold flex items-center gap-2">
                加入要去的地方
                {isLoadingCity && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
            </h2>
            {/* C 站 C1（2026-11-26）：不讓使用者選城市，跟首頁同一個搜尋框。地區由地點決定（PRD 4.2） */}
            <PlaceSearch compact onPicked={handlePicked} />
            <p className="text-[11px] text-slate-500">比價的地區：{currentData.locationInfo.cityName}（由行程的地點決定）</p>
        </div>
        
        {/* 示範資料警告。整個資源庫的票價與時間戳都是編造的，要在最上面講清楚。 */}
        {currentData.meta?.flags?.includes("MOCK_DATA") && (
            <div className="flex items-start gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-3 py-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-900">
                    <span className="font-semibold">示範資料。</span>
                    票價、來源連結與更新時間皆未經查證，請勿依此購票。
                </p>
            </div>
        )}

        <div className="space-y-6 flex-1">
             <div className={isLoadingCity ? "opacity-50 pointer-events-none" : "space-y-6"}>

                {/* 1. 熱門 10 個：Google 即時查（C 站 C2） */}
                <PopularPlaces data={currentData} regionKey={currentRegion?.key} itineraryDays={itineraryDays} onAdd={addItem} onMatched={setMatchedIds} />

                {/* 2. 用通票可以省錢的 5 個（C 站 C3，2026-11-26 Camilla 選丙：先做門票涵蓋，交通涵蓋之後做）。熱門清單已經列過的不重複列 */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                         <h3 className="text-sm font-semibold text-slate-900 border-l-4 border-teal-500 pl-2">用通票可以省錢</h3>
                         <Badge variant="secondary" className="text-[10px]">拖進行程</Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground">這些景點的門票有通票涵蓋。要不要買通票，排完行程系統會算</p>
                    {passPickResult.picks.length === 0 ? (
                        <p className="text-xs text-slate-500">
                            {passPickResult.coveredTotal > 0
                              ? "通票涵蓋的景點都在上面的熱門景點裡（標「○○涵蓋」）"
                              : "這個地區的通票沒有包含景點門票，省錢主要在交通"}
                        </p>
                    ) : passPickResult.picks.map(({ attraction: attr, label }) => (
                        <ResourceCard
                            key={attr.id}
                            data={{ kind: "attraction", attraction: attr }}
                            currencySymbol={currentData.locationInfo.currencySymbol}
                            onAdd={(item) => addItem(item)}
                            draggableId={`source-${attr.id}`}
                            note={label}
                        />
                    ))}
                </div>

                {/* 3. 通票：只顯示不給加。要不要買是引擎算出來的結論 */}
                {["attraction", "transport"].map(category => {
                    const passes = currentData.passes.filter(p => p.category === category);
                    if (passes.length === 0) return null;
                    return (
                      <div key={category} className="space-y-3">
                        <h3 className={`text-sm font-semibold text-slate-900 border-l-4 pl-2 ${category === "attraction" ? "border-teal-500" : "border-blue-500"}`}>
                            {category === "attraction" ? "景點通票" : "交通通票"}
                        </h3>
                        <p className="text-[10px] text-muted-foreground">不用自己選，排完行程系統會算要不要買</p>
                        <div className="space-y-3">
                            {passes.map(pass => (
                                <ResourceCard
                                    key={pass.id}
                                    data={{ kind: "pass", pass }}
                                    currencySymbol={currentData.locationInfo.currencySymbol}
                                />
                            ))}
                        </div>
                      </div>
                    );
                })}

            </div>
        </div>
      </div>

      {/* MIDDLE: Itinerary (4 cols) */}
      <div className="lg:col-span-4 flex flex-col lg:h-full h-[600px] min-h-[500px]">
         <div className="flex flex-col gap-4 mb-4">
             <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">My Plan</h2>
                {/* 沒填住宿才需要手動加「搭一趟車」；填了住宿，路段會自動產生 */}
                {!hasLodging && (
                <div className="flex gap-2">
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-orange-600 bg-orange-50 hover:bg-orange-100"
                        onClick={() => addItem({ type: "transport" })}
                    >
                        + 搭一趟車
                    </Button>
                </div>
                )}
             </div>

             {/* 出發日期：選填。只限週末、季節性的票要有日期才判斷得了 */}
             <label className="flex items-center gap-2 text-sm text-slate-600">
                <span className="shrink-0">出發日期</span>
                <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    className="flex-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-sm"
                    aria-label="出發日期（選填）"
                />
                <span className="text-[11px] text-slate-400 shrink-0">選填</span>
             </label>
         </div>
         <div className="flex-1 overflow-hidden border rounded-xl shadow-inner bg-slate-50/50">
            <ItineraryBoard
                days={itineraryDays}
                onRemoveItem={removeItem}
                startDate={startDate}
                ticketNames={ticketNames}
                legs={legs}
                onSetLodging={handleSetLodging}
                hubs={currentData.hubs}
                onSetEndpoint={setEndpoint}
                onSetStartTime={setStartTime}
                onSetStayMinutes={setStayMinutes}
                placeHint={placeHint}
            />
         </div>
      </div>

      {/* RIGHT: Comparison (5 cols) */}
      <div className="lg:col-span-5 lg:h-full h-auto lg:overflow-y-auto overflow-visible pb-20">
         <h2 className="text-lg font-semibold mb-4">Analysis</h2>
         {comparisonResults ? (
             <ComparisonTable
                results={comparisonResults}
                meta={comparison?.meta}
                assumptions={comparison?.assumptions}
                hints={comparison?.hints}
             />
         ) : (
             <div className="h-64 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-muted-foreground p-8 text-center bg-slate-50">
                 <p className="mb-2">把景點拖進行程，這裡會即時算出最划算的買法</p>
                 <p className="text-xs">行程每改一次就重算一次，不用按按鈕</p>
             </div>
         )}
      </div>
      
      {/* Drag Overlay - Client Only Portal */}
      {mounted && createPortal(
          <DragOverlay dropAnimation={dropAnimation}>
            {activeDragItem ? (
                <div className="w-[300px] cursor-grabbing">
                    <div className="shadow-2xl ring-2 ring-primary rounded-xl overflow-hidden bg-background scale-105">
                         {activeDragType === "resource" ? (
                             <ResourceCard 
                             data={{...activeDragItem, type: "attraction"}} 
                             currencySymbol={currentData.locationInfo.currencySymbol} 
                          />
                         ) : (
                             // Itinerary Item Preview
                             <div className="bg-white border p-3 rounded-lg shadow-lg flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">?</div>
                                 <div className="font-bold text-sm">{activeDragItem.id || 'Item'}</div>
                             </div>
                         )}
                    </div>
                </div>
            ) : null}
        </DragOverlay>,
        document.body
      )}

    </div>
    </DndContext>
  );
}
