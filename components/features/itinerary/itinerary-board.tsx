import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, MapPin, Ticket, Train, Trash2, GripVertical, ExternalLink, Loader2, Plus, Copy } from "lucide-react";
import { createContext, useContext } from "react";
import { Hub, ItineraryDay, ItineraryItem, LegInput } from "@/lib/types/schema";
import { effectiveLodging } from "@/lib/transport/legs";
import { LodgingSearch, type PickedLodging } from "./lodging-search";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface ItineraryBoardProps {
  days: ItineraryDay[];
  onRemoveItem?: (dayIndex: number, instanceId: string) => void;
  /** 選填的出發日期，有填就在每天標出日期與星期 */
  startDate?: string;
  /** 票券 id → 顯示名稱 */
  ticketNames?: Record<string, string>;
  /** 查好的路段（模組 5B） */
  legs?: LegInput[];
  onSetLodging?: (dayIndex: number, l: PickedLodging | undefined) => void;
  /** 可選的出發地／結束地（機場、主要車站）。決定 16：只能從清單選 */
  hubs?: Hub[];
  onSetEndpoint?: (dayIndex: number, which: "startFrom" | "endAt", hubId: string) => void;
  onSetStartTime?: (dayIndex: number, time: string) => void;
  onSetStayMinutes?: (dayIndex: number, instanceId: string, minutes: number) => void;
  /** 地點的提示（v3.6，決定 40）：去這裡常用某張票，給一個「加入」按鈕。沒有就不顯示 */
  placeHint?: (dayIndex: number, item: ItineraryItem) => { text: string; onAdd: () => void } | undefined;
  /** 天數與複製（2026-12-01 Camilla 選 7 乙、8 甲）、加入的目標天（1 乙） */
  dayActions?: DayActions;
}

export interface DayActions {
  onAddDay: () => void;
  onRemoveDay: (dayIndex: number) => void;
  onCopyItem: (fromDay: number, instanceId: string, toDay: number | "new") => void;
  /** 桌機按「加入」會加到這天；點天數標題切換 */
  targetDay?: number;
  onSelectTarget?: (dayIndex: number) => void;
}

/** 天數操作往下傳到每一天、每個項目，不用一層層加 props */
const DayActionsContext = createContext<DayActions & { dayCount: number } | undefined>(undefined);

/**
 * 停留時間：小時＋分鐘兩格（2026-12-01 Camilla 選甲：原本 7 個固定選項太僵硬）。
 * 0～12 小時、分鐘每 15 分一格；兩格都是 0 代表沒填（選填，決定 14）
 */
const STAY_HOURS = Array.from({ length: 13 }, (_, i) => i);
const STAY_MINUTES = [0, 15, 30, 45];

/** 一段路的一行摘要：最快走法的路線與時間 */
function legSummary(leg: LegInput): string {
  if (leg.status === "pending") return "交通時間更新中…";
  if (leg.status === "unavailable" || leg.options.length === 0) return "查不到大眾運輸，以一趟估算";
  const fastest = [...leg.options].sort((a, b) => a.minutes - b.minutes)[0];
  const how = fastest.steps.length ? fastest.steps.map(s => s.lineName || s.operatorName).join(" → ") : "步行";
  const more = leg.options.length > 1 ? `・另有 ${leg.options.length - 1} 種走法` : "";
  return `${how}・${fastest.minutes} 分${more}`;
}

/** 路段兩端的名稱跟行程項目比對用：去掉結尾的括號說明（路段那邊也是這樣縮短的） */
const bare = (s: string) => s.replace(/\s*[（(].*[）)]\s*$/, "").trim();

/**
 * 把路段放到行程項目之間（2026-12-01 Camilla：統一列在最下面很難對照）。
 * 路段照順序走：每個項目前面放「到這裡」為止的路段；對不到名稱的（例如沒有座標的項目）留到最後，跟以前一樣
 */
function legsBeforeItems(items: ItineraryItem[], legs: LegInput[], ticketNames?: Record<string, string>) {
  const before: LegInput[][] = items.map(() => []);
  // 每個項目上面最近的一個地點名稱：路段起點不是它時（中間的地點沒有座標、不算一站），要寫出從哪裡出發
  const prevName: (string | undefined)[] = [];
  let last: string | undefined;
  let next = 0;
  items.forEach((item, i) => {
    const name = item.type === "ticket" ? (ticketNames?.[item.refId] ?? "").split("　")[0] : item.type === "place" ? item.name : "";
    prevName[i] = last;
    if (name) last = name;
    if (!name) return;
    const hit = legs.findIndex((l, k) => k >= next && bare(l.toName) === bare(name));
    if (hit < 0) return;
    before[i] = legs.slice(next, hit + 1);
    next = hit + 1;
  });
  return { before, prevName, after: legs.slice(next) };
}

function LegRow({ leg, prev }: { leg: LegInput; prev?: string }) {
  return (
    <div className="ml-6 flex items-start gap-1.5 py-0.5 text-xs text-slate-500">
      {leg.status === "pending"
        ? <Loader2 className="w-3 h-3 mt-0.5 animate-spin shrink-0" />
        : <Train className="w-3 h-3 mt-0.5 text-blue-400 shrink-0" />}
      <span>
        {(!prev || bare(prev) !== bare(leg.fromName)) && <span className="text-slate-700">從{leg.fromName}　</span>}
        {legSummary(leg)}
      </span>
    </div>
  );
}

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

/** 第 N 天的日期文字，例如「10/30（六）」。用 UTC 計算，避免時區讓日期差一天 */
function dayLabel(startDate: string | undefined, dayIndex: number): string | null {
  if (!startDate) return null;
  const [y, m, d] = startDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + dayIndex - 1));
  return `${date.getUTCMonth() + 1}/${date.getUTCDate()}（${WEEKDAYS[date.getUTCDay()]}）`;
}

// 1. Sortable Item Component
function SortableItineraryItem({ item, dayIndex, onRemove, ticketNames, onSetStayMinutes, placeHint }: { item: ItineraryItem, dayIndex: number, onRemove?: (d: number, id: string) => void, ticketNames?: Record<string, string>, onSetStayMinutes?: (d: number, id: string, m: number) => void, placeHint?: (d: number, item: ItineraryItem) => { text: string; onAdd: () => void } | undefined }) {
  const hint = item.type === "place" ? placeHint?.(dayIndex, item) : undefined;
  const actions = useContext(DayActionsContext);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
      id: item.instanceId!, // We ensured instanceId exists now
      data: {
          type: "itinerary-item",
          item,
          dayIndex
      }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 99 : undefined,
  };

  const renderItemIcon = (type: ItineraryItem["type"]) => {
    switch (type) {
      case "transport": return <Train className="w-4 h-4 text-blue-500" />;
      // 門票用票券圖示、地點用地標（2026-12-01 Camilla：原本兩個反了，地標應該代表地點）
      case "ticket": return <Ticket className="w-4 h-4 text-orange-500" />;
      case "place": return <MapPin className="w-4 h-4 text-slate-500" />;
      default: return <div className="w-2 h-2 rounded-full bg-slate-400" />;
    }
  };

  const total = item.type !== "transport" ? item.stayMinutes ?? 0 : 0;
  const h = Math.floor(total / 60);
  // 舊資料可能不是 15 的倍數，四捨五入到最近的一格顯示
  const m = Math.min(45, Math.round((total % 60) / 15) * 15);
  const selectCls = "text-xs text-slate-600 bg-transparent border border-slate-200 rounded px-1 py-0.5";
  const stay = item.type !== "transport" && onSetStayMinutes ? (
    <span className={`inline-flex items-center gap-1 text-xs whitespace-nowrap ${total ? "text-slate-600" : "text-slate-400"}`} onPointerDown={e => e.stopPropagation()}>
      停留
      <select value={h} onChange={e => onSetStayMinutes(dayIndex, item.instanceId, Number(e.target.value) * 60 + m)} className={selectCls} aria-label="停留幾小時（選填）">
        {STAY_HOURS.map(x => <option key={x} value={x}>{x}</option>)}
      </select>
      小時
      <select value={m} onChange={e => onSetStayMinutes(dayIndex, item.instanceId, h * 60 + Number(e.target.value))} className={selectCls} aria-label="停留幾分鐘（選填）">
        {STAY_MINUTES.map(x => <option key={x} value={x}>{x}</option>)}
      </select>
      分
    </span>
  ) : null;

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      // 只對顏色做轉場：transition-all 會連 transform 一起轉場，跟拖曳函式庫自己的位移動畫打架，拖起來一頓一頓的
      className={`group flex items-center gap-3 p-2 rounded-lg border transition-colors ml-2 
        ${isDragging ? "bg-blue-50 border-blue-200" : "bg-slate-50/50 hover:bg-white border-transparent hover:border-slate-100/50 hover:shadow-sm"}`}
    >
      {/* Drag Handle */}
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 -ml-1 text-slate-300 hover:text-slate-500 transition-colors" aria-label="Drag to reorder">
         <GripVertical className="w-4 h-4" />
      </div>
      
      <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
        {renderItemIcon(item.type)}
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-base font-medium text-slate-900 truncate">
          {item.type === 'transport' ? '搭一趟車' : item.type === 'custom' || item.type === 'place' ? item.name : (ticketNames?.[item.refId] ?? item.refId)}
        </p>
        <p className="text-sm text-muted-foreground">
           {item.type === 'transport' ? '交通（以趟數估算）' : item.type === 'custom' ? '自己輸入' : item.type === 'place' ? (item.reason === 'area' ? '區域，沒有門票' : item.reason === 'other_region' ? `不在這次比價的地區${item.regionName ? `（${item.regionName}）` : ''}，不算進比價` : '價格未查，不影響比價結果') : '門票'}
        </p>
        {stay && <div className="mt-1 lg:hidden">{stay}</div>}
        {hint && (
          <p className="text-xs text-teal-700">
            {hint.text}
            <button onClick={hint.onAdd} onPointerDown={e => e.stopPropagation()} className="ml-1 underline hover:text-teal-900">加入這張票</button>
          </p>
        )}
      </div>

      {/* 停留時間：選填。填了才一路推算每段幾點出發。桌面放右邊；手機放在名稱下面，不擠壓名稱 */}
      {stay && <div className="hidden lg:block">{stay}</div>}

      {/* 複製到某一天（2026-12-01 Camilla 選甲）。用下拉選單：天數再多也只是選單變長，不會擠 */}
      {actions && (
        <label className="relative shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:opacity-0 lg:group-hover:opacity-100 focus-within:opacity-100 transition-opacity" title="複製到…" onPointerDown={e => e.stopPropagation()}>
          <Copy className="w-4 h-4" />
          <select
            value=""
            onChange={e => { const v = e.target.value; if (v) actions.onCopyItem(dayIndex, item.instanceId, v === "new" ? "new" : Number(v)); }}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label="複製到第幾天"
          >
            <option value="" disabled>複製到…</option>
            {Array.from({ length: actions.dayCount }, (_, i) => i + 1).map(d => (
              <option key={d} value={d}>第 {d} 天{d === dayIndex ? "（同一天）" : ""}</option>
            ))}
            <option value="new">新的一天</option>
          </select>
        </label>
      )}

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0 text-slate-400 hover:text-red-500 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
             e.stopPropagation(); // prevent drag
             onRemove?.(dayIndex, item.instanceId!)
        }}
        aria-label="Remove item from itinerary"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

// 2. Droppable + Sortable Lane
function DayLane({ day, onRemoveItem, startDate, ticketNames, legs, lodgingName, lodgingPlaceId, lodgingCity, lodgingLocated, inheritedLodging, onSetLodging, onSetStartTime, onSetStayMinutes, placeHint, hubs = [], onSetEndpoint }: {
    day: ItineraryDay,
    onRemoveItem?: (d: number, id: string) => void,
    startDate?: string,
    ticketNames?: Record<string, string>,
    legs: LegInput[],
    /** 實際住宿（含沿用前一晚） */
    lodgingName?: string,
    /** 住宿的 Google 地點 ID：地圖連結直接指到那個地點 */
    lodgingPlaceId?: string,
    /** 住宿經 Geocoding 判斷出來的城市 */
    lodgingCity?: string,
    /** 住宿有沒有轉成座標 */
    lodgingLocated: boolean,
    /** 這晚沒填、沿用前一晚時為 true */
    inheritedLodging: boolean,
    hubs?: Hub[],
    onSetEndpoint?: (d: number, which: "startFrom" | "endAt", hubId: string) => void,
    onSetLodging?: (d: number, l: PickedLodging | undefined) => void,
    onSetStartTime?: (d: number, time: string) => void,
    onSetStayMinutes?: (d: number, id: string, m: number) => void,
    placeHint?: (d: number, item: ItineraryItem) => { text: string; onAdd: () => void } | undefined,
}) {
    const placed = legsBeforeItems(day.items, legs, ticketNames);
    const { setNodeRef, isOver } = useDroppable({
        id: `day-${day.dayIndex}`, // Droppable ID for receiving new items
        data: { dayIndex: day.dayIndex, type: 'day-lane' }
    });
    const actions = useContext(DayActionsContext);
    // 整天可以拖曳排序（2026-12-01 Camilla 選乙），抓的是天數標題左邊的把手
    const sortable = useSortable({ id: `daysort-${day.dayIndex}`, data: { type: "day", dayIndex: day.dayIndex } });
    const isTarget = actions?.targetDay === day.dayIndex;
    const removeDay = () => {
        if (!actions) return;
        if (day.items.length && !window.confirm(`刪除第 ${day.dayIndex} 天？這天的 ${day.items.length} 個地點也會一起刪掉`)) return;
        actions.onRemoveDay(day.dayIndex);
    };

    return (
        <div ref={sortable.setNodeRef} style={{ transform: CSS.Translate.toString(sortable.transform), transition: sortable.transition, opacity: sortable.isDragging ? 0.4 : 1 }} className="space-y-3">
             {/* Day Header */}
            <div className={`group/day flex items-center gap-2 p-2 rounded-t transition-colors ${isOver ? "bg-orange-50/50" : ""}`}>
                {actions && (
                  <span {...sortable.attributes} {...sortable.listeners} className="hidden lg:inline-flex cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500" aria-label={`拖曳第 ${day.dayIndex} 天調整順序`}>
                    <GripVertical className="w-4 h-4" />
                  </span>
                )}
                {/* 點天數標題：桌機按「加入」就加到這天（2026-12-01 Camilla 選乙） */}
                <button
                  onClick={() => actions?.onSelectTarget?.(day.dayIndex)}
                  className={`text-sm font-bold px-2 py-1 rounded shadow-sm ${isTarget ? "bg-orange-500 text-white ring-2 ring-orange-200" : "bg-slate-900 text-white hover:bg-slate-700"}`}
                  title={isTarget ? "按「加入」的地點會加到這天" : "點一下，之後按「加入」就加到這天"}
                >
                DAY {day.dayIndex}
                </button>
                {isTarget && actions?.onSelectTarget && <span className="hidden lg:inline text-xs text-orange-700">加入的地點會放這天</span>}
                {dayLabel(startDate, day.dayIndex) && (
                    <span className="text-sm text-slate-500">{dayLabel(startDate, day.dayIndex)}</span>
                )}
                <Separator className="flex-1" />
                {actions && actions.dayCount > 1 && (
                  <button onClick={removeDay} className="text-slate-400 hover:text-red-500 lg:opacity-0 lg:group-hover/day:opacity-100 transition-opacity" aria-label={`刪除第 ${day.dayIndex} 天`} title="刪除這天">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
            </div>

            {/* 住宿與出發時間。住宿用搜尋框（UJM D 站，2026-11-30 Camilla 選甲）；附地圖連結讓使用者確認位置 */}
            {onSetLodging && (
              <div className="flex flex-wrap items-start gap-2 pl-3 text-sm text-slate-600">
                <LodgingSearch
                  dayIndex={day.dayIndex}
                  lodging={day.lodging}
                  inheritedName={inheritedLodging ? lodgingName : undefined}
                  onPick={l => onSetLodging(day.dayIndex, l)}
                  onClear={() => onSetLodging(day.dayIndex, undefined)}
                />
                {lodgingName && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lodgingName)}${lodgingPlaceId ? `&query_place_id=${lodgingPlaceId}` : ""}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-teal-700 hover:underline"
                  >
                    確認位置 <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
                {lodgingName && !inheritedLodging && (
                  <span className={lodgingLocated ? "text-slate-500" : "text-amber-700"}>
                    {lodgingLocated ? `📍${lodgingCity ?? "不在這個地區的城市"}` : "定位中…"}
                  </span>
                )}
                {lodgingName && onSetStartTime && (
                  <label className="inline-flex items-center gap-1">
                    出發
                    <input
                      type="time"
                      value={day.startTime ?? "09:00"}
                      onChange={e => onSetStartTime(day.dayIndex, e.target.value)}
                      className="rounded border border-slate-200 bg-white px-1 py-0.5"
                      aria-label={`第 ${day.dayIndex} 天出發時間`}
                    />
                  </label>
                )}
              </div>
            )}

            {/* 出發地／結束地：預設前一晚與今晚住宿，可以改成機場等（決定 16） */}
            {onSetEndpoint && hubs.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pl-3 text-xs text-slate-500">
                <label className="inline-flex items-center gap-1">
                  從
                  <select
                    value={day.startFrom ?? ""}
                    onChange={e => onSetEndpoint(day.dayIndex, "startFrom", e.target.value)}
                    className="rounded border border-slate-200 bg-white px-1 py-0.5"
                    aria-label={`第 ${day.dayIndex} 天出發地`}
                  >
                    <option value="">前一晚住宿</option>
                    {hubs.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                  </select>
                  出發
                </label>
                <label className="inline-flex items-center gap-1">
                  結束於
                  <select
                    value={day.endAt ?? ""}
                    onChange={e => onSetEndpoint(day.dayIndex, "endAt", e.target.value)}
                    className="rounded border border-slate-200 bg-white px-1 py-0.5"
                    aria-label={`第 ${day.dayIndex} 天結束地`}
                  >
                    <option value="">今晚住宿</option>
                    {hubs.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                  </select>
                </label>
              </div>
            )}

             {/* Day Items List (Sortable Context) */}
            <div 
                ref={setNodeRef} 
                className={`space-y-2 pl-2 border-l-2 ml-3 min-h-[50px] transition-colors rounded-r-lg ${isOver ? "border-orange-200 bg-orange-50/10" : "border-slate-100"}`}
            >
                <SortableContext 
                    id={`sortable-day-${day.dayIndex}`} // Context ID
                    items={day.items.map(i => i.instanceId!)} 
                    strategy={verticalListSortingStrategy}
                >
                    {day.items.length === 0 && !isOver ? (
                        <div className="text-sm text-muted-foreground pl-4 italic py-4 border border-dashed border-slate-200 rounded mx-2">
                            把地點拖到這裡，或點上面的 DAY 再按左邊的「加入」
                        </div>
                    ) : (
                        day.items.map((item, i) => (
                            <div key={item.instanceId}>
                            {placed.before[i].map((leg, k) => <LegRow key={k} leg={leg} prev={k === 0 ? placed.prevName[i] : placed.before[i][k - 1].toName} />)}
                            <SortableItineraryItem 
                                key={item.instanceId} 
                                item={item} 
                                dayIndex={day.dayIndex} 
                                onRemove={onRemoveItem} 
                                ticketNames={ticketNames}
                                onSetStayMinutes={onSetStayMinutes}
                                placeHint={placeHint}
                            />
                            </div>
                        ))
                    )}
                </SortableContext>
            </div>

            {/* 對不到項目的路段（多半是最後回住宿那段）：寫出起訖，才知道是哪一段 */}
            {placed.after.length > 0 && (
              <div className="ml-5 space-y-1">
                {placed.after.map((leg, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-xs text-slate-500">
                    {leg.status === "pending"
                      ? <Loader2 className="w-3 h-3 mt-0.5 animate-spin shrink-0" />
                      : <Train className="w-3 h-3 mt-0.5 text-blue-400 shrink-0" />}
                    <span><span className="text-slate-700">{leg.fromName} → {leg.toName}</span>　{legSummary(leg)}</span>
                  </div>
                ))}
              </div>
            )}
        </div>
    );
}

export function ItineraryBoard({ days, onRemoveItem, startDate, ticketNames, legs = [], onSetLodging, onSetStartTime, onSetStayMinutes, placeHint, hubs, onSetEndpoint, dayActions }: ItineraryBoardProps) {
  const lodging = effectiveLodging(days);
  return (
    <DayActionsContext.Provider value={dayActions ? { ...dayActions, dayCount: days.length } : undefined}>
    <Card className="h-full flex flex-col bg-white/50 backdrop-blur-sm border-slate-200/60 shadow-none">
      <CardHeader className="pb-3 border-b flex flex-row items-center justify-between sticky top-0 bg-white/90 z-20 backdrop-blur">
        <CardTitle className="text-lg flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          Itinerary Plan
        </CardTitle>
        <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal">
          {days.length} 天
        </Badge>
      </CardHeader>
      
      <CardContent className="flex-1 p-0 overflow-hidden relative">
        {/* Radix 捲動區的內層預設是 display: table，會被內容撐寬（手機上右邊被切掉），改成一般區塊 */}
        <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]>div]:!block">
            <div className="p-4 space-y-8 pb-20"> {/* pb-20 for bottom space */}
                <SortableContext id="sortable-days" items={days.map(d => `daysort-${d.dayIndex}`)} strategy={verticalListSortingStrategy}>
                {days.map((day) => (
                    <DayLane
                        key={day.dayIndex}
                        day={day}
                        onRemoveItem={onRemoveItem}
                        startDate={startDate}
                        ticketNames={ticketNames}
                        legs={legs.filter(l => l.dayIndex === day.dayIndex)}
                        lodgingName={lodging.get(day.dayIndex)?.name}
                        lodgingPlaceId={lodging.get(day.dayIndex)?.placeId}
                        lodgingCity={lodging.get(day.dayIndex)?.cityName}
                        lodgingLocated={lodging.get(day.dayIndex)?.lat !== undefined}
                        hubs={hubs}
                        onSetEndpoint={onSetEndpoint}
                        inheritedLodging={!day.lodging}
                        onSetLodging={onSetLodging}
                        onSetStartTime={onSetStartTime}
                        onSetStayMinutes={onSetStayMinutes}
                        placeHint={placeHint}
                    />
                ))}
                </SortableContext>
                {dayActions && (
                  <button onClick={dayActions.onAddDay} className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-slate-300 py-2 text-base text-slate-600 hover:border-slate-400 hover:bg-white">
                    <Plus className="w-4 h-4" />新增一天
                  </button>
                )}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
    </DayActionsContext.Provider>
  );
}
