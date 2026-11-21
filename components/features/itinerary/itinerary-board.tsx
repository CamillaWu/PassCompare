import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, MapPin, Train, Trash2, GripVertical } from "lucide-react";
import { ItineraryDay, ItineraryItem } from "@/lib/types/schema";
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
function SortableItineraryItem({ item, dayIndex, onRemove, ticketNames }: { item: ItineraryItem, dayIndex: number, onRemove?: (d: number, id: string) => void, ticketNames?: Record<string, string> }) {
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
      case "ticket": return <MapPin className="w-4 h-4 text-orange-500" />;
      default: return <div className="w-2 h-2 rounded-full bg-slate-400" />;
    }
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      className={`group flex items-center gap-3 p-2 rounded-lg border transition-all ml-2 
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
        <p className="text-sm font-medium text-slate-900 truncate">
          {item.type === 'transport' ? '搭一趟車' : item.type === 'custom' ? item.name : (ticketNames?.[item.refId] ?? item.refId)}
        </p>
        <p className="text-xs text-muted-foreground">
           {item.type === 'transport' ? '交通（以趟數估算）' : item.type === 'custom' ? '自己輸入' : '門票'}
        </p>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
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
function DayLane({ day, onRemoveItem, startDate, ticketNames }: { day: ItineraryDay, onRemoveItem?: (d: number, id: string) => void, startDate?: string, ticketNames?: Record<string, string> }) {
    const { setNodeRef, isOver } = useDroppable({
        id: `day-${day.dayIndex}`, // Droppable ID for receiving new items
        data: { dayIndex: day.dayIndex, type: 'day-lane' }
    });

    return (
        <div className="space-y-3">
             {/* Day Header */}
            <div className={`flex items-center gap-3 p-2 rounded-t transition-colors ${isOver ? "bg-orange-50/50" : ""}`}>
                <div className="bg-slate-900 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">
                DAY {day.dayIndex}
                </div>
                {dayLabel(startDate, day.dayIndex) && (
                    <span className="text-xs text-slate-500">{dayLabel(startDate, day.dayIndex)}</span>
                )}
                <Separator className="flex-1" />
            </div>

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
                        <div className="text-xs text-muted-foreground pl-4 italic py-4 border border-dashed border-slate-200 rounded mx-2">
                            Drop items here...
                        </div>
                    ) : (
                        day.items.map((item) => (
                            <SortableItineraryItem 
                                key={item.instanceId} 
                                item={item} 
                                dayIndex={day.dayIndex} 
                                onRemove={onRemoveItem} 
                                ticketNames={ticketNames}
                            />
                        ))
                    )}
                </SortableContext>
            </div>
        </div>
    );
}

export function ItineraryBoard({ days, onRemoveItem, startDate, ticketNames }: ItineraryBoardProps) {
  return (
    <Card className="h-full flex flex-col bg-white/50 backdrop-blur-sm border-slate-200/60 shadow-none">
      <CardHeader className="pb-3 border-b flex flex-row items-center justify-between sticky top-0 bg-white/90 z-20 backdrop-blur">
        <CardTitle className="text-lg flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          Itinerary Plan
        </CardTitle>
        <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-normal">
          {days.length} Days
        </Badge>
      </CardHeader>
      
      <CardContent className="flex-1 p-0 overflow-hidden relative">
        <ScrollArea className="h-full w-full">
            <div className="p-4 space-y-8 pb-20"> {/* pb-20 for bottom space */}
                {days.map((day) => (
                    <DayLane key={day.dayIndex} day={day} onRemoveItem={onRemoveItem} startDate={startDate} ticketNames={ticketNames} />
                ))}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
