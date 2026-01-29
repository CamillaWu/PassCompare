import { useState } from "react";
import { DragEndEvent, DragOverEvent, useSensor, useSensors, PointerSensor, closestCorners } from "@dnd-kit/core";
import { ItineraryDay, ItineraryItem } from "@/lib/types/schema";

interface UseWorkspaceDndProps {
    itineraryDays: ItineraryDay[];
    onAddItem: (id: string, type: ItineraryItem["type"], targetDayIndex?: number) => void;
    onReorderItem: (dayIndex: number, oldIndex: number, newIndex: number) => void;
    onMoveItem: (sourceDay: number, destDay: number, itemId: string, newIndex: number) => void;
}

export function useWorkspaceDnd({ itineraryDays, onAddItem, onReorderItem, onMoveItem }: UseWorkspaceDndProps) {
  const [activeDragItem, setActiveDragItem] = useState<any>(null);
  const [activeDragType, setActiveDragType] = useState<"resource" | "itinerary-item" | null>(null);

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
    
    if (type === "attraction" || type === "pass" || type === "transport") {
        setActiveDragType("resource");
        setActiveDragItem(active.data.current?.itemData);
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

    // SCENARIO 1: Adding New Resource
    if (activeDragType === "resource") {
        const dayIndex = over.data.current?.dayIndex || over.data.current?.item?.dayIndex;
        if (dayIndex) {
            onAddItem(active.data.current?.id, active.data.current?.type, dayIndex);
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
