import { useState, useCallback } from "react";
import { DayEndpoint, ItineraryDay, ItineraryItem, Lodging } from "@/lib/types/schema";

/** 新增項目時要帶的資料。instanceId 由 hook 產生，所以不在這裡 */
export type NewItineraryItem =
  | { type: "ticket"; refId: string }
  /** 價格選填（v3.11，決定 45）：沒填就不算進總額 */
  | { type: "custom"; name: string; price?: number }
  | { type: "place"; name: string; reason: "area" | "unpriced" | "other_region"; regionName?: string; lat?: number; lng?: number; placeId?: string };
import { arrayMove } from "@dnd-kit/sortable";
import { toast } from "sonner";

export function useItinerary(initialDays: ItineraryDay[] = [], initialUnscheduled: ItineraryItem[] = []) {
  // 還沒排（v3.11，決定 45）：不屬於任何一天，不算進比價。用「排到第 N 天」移進某天（Camilla 2026-12-02 選甲：不靠拖曳，手機也能用）
  const [unscheduled, setUnscheduled] = useState<ItineraryItem[]>(initialUnscheduled);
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
  const addItem = useCallback((item: NewItineraryItem, targetDayIndex?: number, atIndex?: number) => {
    setItineraryDays(prev => {
      const targetDay = targetDayIndex
         ? prev.find(d => d.dayIndex === targetDayIndex)
         : (prev.find(d => d.items.length < 5) || prev[prev.length - 1]);

      if (!targetDay) return prev;

      toast.success("已加入行程", { description: `加到第 ${targetDay.dayIndex} 天` });

      return prev.map(day => {
        if (day.dayIndex === targetDay.dayIndex) {
            const added = { instanceId: crypto.randomUUID(), ...item } as ItineraryItem;
            const items = [...day.items];
            items.splice(atIndex ?? items.length, 0, added);
            return { ...day, items };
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

  /** 這天自駕（決定 51）：undefined＝關掉；{ pickUp, dropOff }＝在哪個項目取車、還車，沒填就是一出發就開、開到結束 */
  const setDrive = useCallback((dayIndex: number, drive: ItineraryDay["drive"]) => {
    setItineraryDays(prev => prev.map(d => {
      if (d.dayIndex !== dayIndex) return d;
      const { drive: _old, ...rest } = d;
      return drive ? { ...rest, drive } : rest;
    }));
  }, []);

  // ---------- 天數（2026-12-01 Camilla 選乙：拖曳天數標題排序、每天可刪、最下面新增一天） ----------
  // dayIndex 同時是「第幾天」：新增、刪除、排序之後一律重新編號成 1..N，住宿、出發時間跟著那一天走
  const renumber = (days: ItineraryDay[]) => days.map((d, i) => ({ ...d, dayIndex: i + 1 }));

  /** 在最後面加一天，回傳新的天數 */
  const addDay = useCallback(() => {
    setItineraryDays(prev => [...prev, { dayIndex: prev.length + 1, items: [] }]);
  }, []);

  /** 刪掉一天，後面的天往前補。至少留一天（契約：days 至少 1 天） */
  const removeDay = useCallback((dayIndex: number) => {
    setItineraryDays(prev => (prev.length <= 1 ? prev : renumber(prev.filter(d => d.dayIndex !== dayIndex))));
  }, []);

  /** 把第 from 天移到第 to 天的位置 */
  const moveDay = useCallback((from: number, to: number) => {
    setItineraryDays(prev => {
      const a = prev.findIndex(d => d.dayIndex === from);
      const b = prev.findIndex(d => d.dayIndex === to);
      if (a < 0 || b < 0 || a === b) return prev;
      return renumber(arrayMove(prev, a, b));
    });
  }, []);

  /**
   * 複製一個項目到某一天的最後（2026-12-01 Camilla 選甲：車站之類的地點不用重查）。
   * 停留時間一起複製；"new" 代表新開一天放進去
   */
  const copyItem = useCallback((fromDay: number, instanceId: string, toDay: number | "new") => {
    setItineraryDays(prev => {
      const item = prev.find(d => d.dayIndex === fromDay)?.items.find(i => i.instanceId === instanceId);
      if (!item) return prev;
      const copy = { ...item, instanceId: crypto.randomUUID() } as ItineraryItem;
      const days = toDay === "new" ? [...prev, { dayIndex: prev.length + 1, items: [] }] : prev;
      const target = toDay === "new" ? prev.length + 1 : toDay;
      toast.success("已複製", { description: `加到第 ${target} 天最後` });
      return days.map(d => (d.dayIndex === target ? { ...d, items: [...d.items, copy] } : d));
    });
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

  /** 還沒排的項目排到某一天的最後。排進去就是要去了，拿掉備選標記 */
  const scheduleItem = useCallback((instanceId: string, dayIndex: number) => {
    const item = unscheduled.find(i => i.instanceId === instanceId);
    if (!item) return;
    const { alternative: _alt, ...rest } = item;
    void _alt;
    setUnscheduled(prev => prev.filter(i => i.instanceId !== instanceId));
    setItineraryDays(prev => prev.map(d => (d.dayIndex === dayIndex ? { ...d, items: [...d.items, rest as ItineraryItem] } : d)));
    toast.success("已排進行程", { description: `加到第 ${dayIndex} 天最後，算進比價了` });
  }, [unscheduled]);

  const removeUnscheduled = useCallback((instanceId: string) => {
    setUnscheduled(prev => prev.filter(i => i.instanceId !== instanceId));
  }, []);

  /**
   * 改一個項目（不管在哪一天或還沒排）：確認待確認的地點、換成候選地點、改自訂項目的名稱與價格。
   * 傳回 null 代表不改
   */
  const updateItem = useCallback((instanceId: string, change: (item: ItineraryItem) => ItineraryItem | null) => {
    const apply = (items: ItineraryItem[]) => {
      let hit = false;
      const out = items.map(i => {
        if (i.instanceId !== instanceId) return i;
        const next = change(i);
        if (!next) return i;
        hit = true;
        return next;
      });
      return hit ? out : items;
    };
    setItineraryDays(prev => prev.map(d => { const items = apply(d.items); return items === d.items ? d : { ...d, items }; }));
    setUnscheduled(prev => apply(prev));
  }, []);

  return {
    unscheduled,
    setUnscheduled,
    scheduleItem,
    removeUnscheduled,
    updateItem,
    addDay,
    removeDay,
    moveDay,
    copyItem,
    itineraryDays,
    setItineraryDays,
    setLodging,
    setEndpoint,
    setStartTime,
    setDrive,
    setStayMinutes,
    addItem,
    removeItem,
    reorderItem,
    moveItemBetweenDays
  };
}
