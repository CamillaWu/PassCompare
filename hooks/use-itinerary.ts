import { useState, useCallback } from "react";
import { ItineraryDay, ItineraryItem } from "@/lib/types/schema";
import { arrayMove } from "@dnd-kit/sortable";
import { toast } from "sonner";

export function useItinerary(initialDays: ItineraryDay[] = []) {
  const [itineraryDays, setItineraryDays] = useState<ItineraryDay[]>(
    initialDays.length > 0 ? initialDays : [
      { dayIndex: 1, items: [] },
      { dayIndex: 2, items: [] },
      { dayIndex: 3, items: [] }
    ]
  );

  const addItem = useCallback((id: string, type: "attraction" | "pass" | "transport" | "ticket" | "custom", targetDayIndex?: number) => {
    setItineraryDays(prev => {
      const newDays = [...prev];
      const targetDay = targetDayIndex 
         ? newDays.find(d => d.dayIndex === targetDayIndex)
         : (newDays.find(d => d.items.length < 5) || newDays[newDays.length - 1]);
      
      if (!targetDay) return prev;

      // Type conversion
      let itemType: ItineraryItem["type"] = "custom";
      if (type === "attraction" || type === "ticket") itemType = "ticket";
      else if (type === "transport") itemType = "transport";
      else if (type === "pass") itemType = "custom";

      toast.success("Added to itinerary", { description: `Item added to Day ${targetDay.dayIndex}` });

      return prev.map(day => {
        if (day.dayIndex === targetDay.dayIndex) {
            return {
                ...day,
                items: [
                    ...day.items,
                    {
                        instanceId: crypto.randomUUID(),
                        type: itemType,
                        id: id
                    }
                ]
            };
        }
        return day;
      });
    });
  }, []);

  const removeItem = useCallback((dayIndex: number, instanceId: string) => {
    setItineraryDays(prev => {
       const newDays = prev.map(d => 
        d.dayIndex === dayIndex 
          ? { ...d, items: d.items.filter(i => i.instanceId !== instanceId) }
          : d
      );
      toast("Removed item", { description: "Item removed from itinerary" });
      return newDays;
    });
  }, []);

  const reorderItem = useCallback((dayIndex: number, oldIndex: number, newIndex: number) => {
    setItineraryDays(prev => 
        prev.map(d => {
            if (d.dayIndex === dayIndex) {
                return { ...d, items: arrayMove(d.items, oldIndex, newIndex) };
            }
            return d;
        })
    );
  }, []);

  const moveItemBetweenDays = useCallback((
      sourceDayIndex: number, 
      destDayIndex: number, 
      instanceId: string, 
      newIndex: number
  ) => {
      setItineraryDays(prev => {
          const sourceDay = prev.find(d => d.dayIndex === sourceDayIndex);
          const destDay = prev.find(d => d.dayIndex === destDayIndex);
          if (!sourceDay || !destDay) return prev;

          const itemIndex = sourceDay.items.findIndex(i => i.instanceId === instanceId);
          if (itemIndex === -1) return prev;
          
          const itemToMove = sourceDay.items[itemIndex];
          
          // Remove from source
          const newSourceItems = [...sourceDay.items];
          newSourceItems.splice(itemIndex, 1);

          // Add to dest
          const newDestItems = [...destDay.items];
          newDestItems.splice(newIndex, 0, itemToMove);

          return prev.map(d => {
              if (d.dayIndex === sourceDayIndex) return { ...d, items: newSourceItems };
              if (d.dayIndex === destDayIndex) return { ...d, items: newDestItems };
              return d;
          });
      });
  }, []);

  return {
    itineraryDays,
    setItineraryDays,
    addItem,
    removeItem,
    reorderItem,
    moveItemBetweenDays
  };
}
