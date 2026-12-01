import { useState } from "react";
import { DragEndEvent, DragOverEvent, useSensor, useSensors, PointerSensor, closestCorners } from "@dnd-kit/core";
import { ItineraryDay } from "@/lib/types/schema";
import type { NewItineraryItem } from "./use-itinerary";

interface UseWorkspaceDndProps {
    itineraryDays: ItineraryDay[];
    onAddItem: (item: NewItineraryItem, targetDayIndex?: number, atIndex?: number) => void;
    onReorderItem: (dayIndex: number, oldIndex: number, newIndex: number) => void;
    onMoveItem: (sourceDay: number, destDay: number, itemId: string, newIndex: number) => void;
    onMoveDay?: (from: number, to: number) => void;
}

export function useWorkspaceDnd({ itineraryDays, onAddItem, onReorderItem, onMoveItem, onMoveDay }: UseWorkspaceDndProps) {
  const [activeDragItem, setActiveDragItem] = useState<any>(null);
  const [activeDragType, setActiveDragType] = useState<"resource" | "itinerary-item" | "day" | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: any) => {
    const { active } = event;
    const type = active.data.current?.type;
    
    // 景點卡片自契約 v3（2026-11-22）起送出的 type 是 "ticket"，漏了它就拖不進行程
    if (type === "ticket" || type === "attraction" || type === "pass" || type === "transport") {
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
            // 放在某個項目上就插在它前面，放在空白處才加到最後
            const day = itineraryDays.find(d => d.dayIndex === dayIndex);
            const at = over.data.current?.type === "itinerary-item" ? day?.items.findIndex(i => i.instanceId === over.id) : undefined;
            if (newItem) onAddItem(newItem, dayIndex, at !== undefined && at >= 0 ? at : undefined);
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
             if (over.data.current?.type === "day-lane") {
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
