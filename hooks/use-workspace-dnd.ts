import { useState } from "react";
import { DragEndEvent, DragOverEvent, DragStartEvent, useSensor, useSensors, MouseSensor, TouchSensor, type Active, type Over, type Data } from "@dnd-kit/core";
import { ItineraryDay } from "@/lib/types/schema";
import type { NewItineraryItem } from "./use-itinerary";

interface UseWorkspaceDndProps {
    itineraryDays: ItineraryDay[];
    onAddItem: (item: NewItineraryItem, targetDayIndex?: number, atIndex?: number) => void;
    onReorderItem: (dayIndex: number, oldIndex: number, newIndex: number) => void;
    onMoveItem: (sourceDay: number, destDay: number, itemId: string, newIndex: number) => void;
    onMoveDay?: (from: number, to: number) => void;
}

/**
 * 拖進某一天時要插在哪裡（2026-12-07 Camilla：從左欄或別天拖進來，看不出會插在哪兩個地點之間）。
 * 拖的東西中線在某個地點中線的上面就插在它前面，下面就插在後面（放在那天最下面的空白處＝加到最後）。
 * 畫面上的橘色插入線（itinerary-board）跟放開後實際插入的位置用同一個函式，才不會看到的跟結果不一樣。
 * 同一天裡排序不用這個：排序函式庫自己會把其他地點讓開。
 */
export function dropPosition(active: Active, over: Over | null, days: ItineraryDay[]): { dayIndex: number; index: number } | undefined {
  if (!over) return undefined;
  const t = over.data.current?.type;
  if (t !== "itinerary-item" && t !== "day-lane") return undefined;
  const dayIndex = over.data.current?.dayIndex as number | undefined;
  const day = days.find(d => d.dayIndex === dayIndex);
  if (!day || dayIndex === undefined) return undefined;
  // 數這天有幾個地點的中線在拖曳卡片中線的上面，就插在它們後面。
  // 游標在兩個地點中間的交通那行上（算到「那天」而不是某個地點）時也對得上，不會跳到最後
  const r = active.rect.current.translated;
  if (!r || typeof document === "undefined") return { dayIndex, index: day.items.length };
  const y = r.top + r.height / 2;
  const els = day.items.map(i => document.getElementById(`item-${i.instanceId}`));
  // 那天收起來了（地點沒畫出來）：加到最後
  if (els.some(el => !el)) return { dayIndex, index: day.items.length };
  const index = els.filter(el => { const b = el!.getBoundingClientRect(); return b.top + b.height / 2 < y; }).length;
  return { dayIndex, index };
}

/** 這次拖曳要不要畫插入線：從左欄拖進來，或從別天移過來 */
export function showsInsertLine(active: Active, over: Over | null): boolean {
  const type = active.data.current?.type;
  if (type === "ticket" || type === "attraction" || type === "pass") return true;
  return type === "itinerary-item" && over?.data.current?.dayIndex !== undefined && over.data.current.dayIndex !== active.data.current?.dayIndex;
}

export function useWorkspaceDnd({ itineraryDays, onAddItem, onReorderItem, onMoveItem, onMoveDay }: UseWorkspaceDndProps) {
  // 拖曳中的東西可能是資源卡、整天或行程裡的地點，形狀不一樣，所以用 dnd-kit 自己的 Data（任意欄位的物件），
  // 不另外定型別：這裡只是把拖曳資料原樣交給預覽畫面，行為跟以前寫 any 一樣，只是不讓 lint 報錯
  const [activeDragItem, setActiveDragItem] = useState<Data | null>(null);
  const [activeDragType, setActiveDragType] = useState<"resource" | "itinerary-item" | "day" | null>(null);

  // 滑鼠：拖 8px 才算拖曳（點一下不會誤拖）。
  // 手指：要長按 250ms 才開始拖（2026-12-07 Camilla 選乙）。以前只有 PointerSensor，手指一碰把手就被瀏覽器當成捲動，手機完全拖不動；
  // 長按才拖，一般滑動照樣捲行程，手指移動超過 8px 就當作要捲、不拖
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 8 } }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const type = active.data.current?.type;
    
    // 景點卡片自契約 v3（2026-11-22）起送出的 type 是 "ticket"，漏了它就拖不進行程
    if (type === "ticket" || type === "attraction" || type === "pass") {
        setActiveDragType("resource");
        // 熱門景點沒有資源卡片的資料，只帶名稱（label）給拖曳中的預覽
        setActiveDragItem(active.data.current?.itemData ?? { label: active.data.current?.label });
    } else if (type === "day") {
        setActiveDragType("day");
        setActiveDragItem({ dayIndex: active.data.current?.dayIndex });
    } else if (type === "itinerary-item") {
        setActiveDragType("itinerary-item");
        setActiveDragItem(active.data.current?.item);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
      // In complex sortable setups, we might move items here visually.
      // For this MVP, we rely on DragEnd for the actual data mutation 
      // to keep state updates atomic and prevent jitter.
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragItem(null);
    setActiveDragType(null);

    if (!over) return;

    // 拖整天排序（2026-12-01 Camilla 選 7 乙）
    if (activeDragType === "day") {
        const from = active.data.current?.dayIndex;
        const to = over.data.current?.dayIndex;
        if (from && to && from !== to) onMoveDay?.(from, to);
        return;
    }

    // SCENARIO 1: Adding New Resource
    if (activeDragType === "resource") {
        const dayIndex = over.data.current?.dayIndex || over.data.current?.item?.dayIndex;
        if (dayIndex) {
            // 資源庫只有景點卡片可以拖進行程：一張票，或區域（沒有門票的地點，v3.5）
            const newItem = active.data.current?.newItem as NewItineraryItem | undefined;
            // 插在插入線的位置（dropPosition）；放在空白處加到最後
            const pos = dropPosition(active, over, itineraryDays);
            const day = itineraryDays.find(d => d.dayIndex === dayIndex);
            const at = pos && pos.index < (day?.items.length ?? 0) ? pos.index : undefined;
            if (newItem) onAddItem(newItem, dayIndex, at);
        }
        return;
    }

    // SCENARIO 2: Reordering / Moving
    if (activeDragType === "itinerary-item") {
        const activeInstanceId = active.id as string;
        const overId = over.id as string;
        
        const sourceDayIndex = active.data.current?.dayIndex;
        let destDayIndex = over.data.current?.dayIndex;
        
        // If dropped on an item, get that item's day
        if (!destDayIndex && over.data.current?.type === "itinerary-item") {
             destDayIndex = over.data.current?.dayIndex;
        }

        if (sourceDayIndex && destDayIndex) {
            const sourceDay = itineraryDays.find(d => d.dayIndex === sourceDayIndex);
            const destDay = itineraryDays.find(d => d.dayIndex === destDayIndex);
            if (!sourceDay || !destDay) return;

             const oldIndex = sourceDay.items.findIndex(i => i.instanceId === activeInstanceId);
             
             // Calculate New Index
             let newIndex = 0;
             if (sourceDayIndex !== destDayIndex) {
                 // 從別天移過來：跟插入線同一個位置（游標在兩個地點中間的交通那行上，也是插在中間）
                 newIndex = dropPosition(active, over, itineraryDays)?.index ?? destDay.items.length;
             } else if (over.data.current?.type === "day-lane") {
                 newIndex = destDay.items.length;
             } else {
                 const overItemIndex = destDay.items.findIndex(i => i.instanceId === overId);
                 newIndex = overItemIndex >= 0 ? overItemIndex : destDay.items.length;
             }

             if (sourceDayIndex === destDayIndex) {
                 if (oldIndex !== newIndex) {
                    onReorderItem(sourceDayIndex, oldIndex, newIndex);
                 }
             } else {
                 onMoveItem(sourceDayIndex, destDayIndex, activeInstanceId, newIndex);
             }
        }
    }
  };

  return {
      sensors,
      activeDragItem,
      activeDragType,
      handleDragStart,
      handleDragOver,
      handleDragEnd
  };
}
