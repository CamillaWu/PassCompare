import { useState, useCallback } from "react";
import { DayEndpoint, ItineraryDay, ItineraryItem, Lodging } from "@/lib/types/schema";

/** 新增項目時要帶的資料。instanceId 由 hook 產生，所以不在這裡 */
export type NewItineraryItem =
  | { type: "ticket"; refId: string }
  | { type: "transport" }
  | { type: "custom"; name: string; price: number }
  | { type: "place"; name: string; reason: "area" | "unpriced" | "other_region"; regionName?: string; lat?: number; lng?: number; placeId?: string };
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

  /**
   * 加入行程。
   *
   * 契約 v2 之後 `refId` 指向的是**票券**不是景點，因為使用者買的是一張具體的票。
   * 由誰決定買哪一種票，是產品決定：目前由資源卡片挑最便宜的那張，
   * 並在計算前提裡揭露這件事。
   */
  const addItem = useCallback((item: NewItineraryItem, targetDayIndex?: number) => {
    setItineraryDays(prev => {
      const targetDay = targetDayIndex
         ? prev.find(d => d.dayIndex === targetDayIndex)
         : (prev.find(d => d.items.length < 5) || prev[prev.length - 1]);

      if (!targetDay) return prev;

      toast.success("已加入行程", { description: `加到第 ${targetDay.dayIndex} 天` });

      return prev.map(day => {
        if (day.dayIndex === targetDay.dayIndex) {
            return {
                ...day,
                items: [
                    ...day.items,
                    { instanceId: crypto.randomUUID(), ...item } as ItineraryItem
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
      toast("已移除", { description: "項目已從行程移除" });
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

  /** 當晚住宿。undefined 代表清除（改回沿用前一晚） */
  const setLodging = useCallback((dayIndex: number, lodging: Lodging | undefined) => {
    setItineraryDays(prev => prev.map(d => {
      if (d.dayIndex !== dayIndex) return d;
      const { lodging: _old, ...rest } = d;
      void _old;
      return lodging ? { ...rest, lodging } : rest;
    }));
  }, []);

  /** 出發地／結束地（hub id）。空字串代表改回預設（前一晚／今晚住宿） */
  /** 出發地／結束地：清單的 hub id 或搜尋到的地點（v3.9 決定 43）；undefined 或空字串＝回到住宿 */
  const setEndpoint = useCallback((dayIndex: number, which: "startFrom" | "endAt", value: DayEndpoint | undefined) => {
    setItineraryDays(prev => prev.map(d => (d.dayIndex === dayIndex ? { ...d, [which]: value || undefined } : d)));
  }, []);

  /** 當天出發時間 HH:MM */
  const setStartTime = useCallback((dayIndex: number, time: string) => {
    setItineraryDays(prev => prev.map(d => (d.dayIndex === dayIndex ? { ...d, startTime: time || undefined } : d)));
  }, []);

  /** 停留時間（分鐘），選填。0 代表清除 */
  const setStayMinutes = useCallback((dayIndex: number, instanceId: string, minutes: number) => {
    setItineraryDays(prev => prev.map(d => {
      if (d.dayIndex !== dayIndex) return d;
      return {
        ...d,
        items: d.items.map(i => {
          if (i.instanceId !== instanceId || i.type === "transport") return i;
          return { ...i, stayMinutes: minutes > 0 ? minutes : undefined };
        }),
      };
    }));
  }, []);

  return {
    itineraryDays,
    setItineraryDays,
    setLodging,
    setEndpoint,
    setStartTime,
    setStayMinutes,
    addItem,
    removeItem,
    reorderItem,
    moveItemBetweenDays
  };
}
