import { useEffect, useMemo, useRef, useState } from "react";
import type { ItineraryDay, LegInput, LegOption, SearchResults } from "@/lib/types/schema";
import { buildLegRequests, LegRequest } from "@/lib/transport/legs";
import { noteDegraded } from "@/lib/degraded";

type LegResult = { status: "ok" | "pending" | "unavailable"; options: LegOption[] };

/**
 * 查行程裡每一段路（模組 5B）。
 *
 * 引擎在前端即時重算，但查路線要經過伺服器（金鑰不能放瀏覽器），所以是非同步的：
 * 新的路段先標「查詢中」，引擎照樣算（以一趟估算並標示），查回來再重算一次。
 * 查過的路段留在這個 hook 裡重複使用，拖曳同一段不會重複付費。
 * 只放記憶體、只在這次開著的頁面（2026-11-26 Camilla 選乙，Google 條款）：不寫 localStorage、不送回伺服器存；存行程時也不存路線，重開時重查
 */
export function useLegs(groups: { days: ItineraryDay[]; data: SearchResults }[], startDate: string | undefined) {
  // 多地區（UJM B 站）：每一段用自己的資料包查（日本走 NAVITIME、韓國走 Google），時區也各自的
  const perGroup = useMemo(
    () => groups.map(g => ({
      offset: g.data.locationInfo.utcOffsetMinutes ?? 540,
      requests: buildLegRequests(g.days, g.data, startDate),
    })),
    [groups, startDate]
  );
  const [results, setResults] = useState<Record<string, LegResult>>({});
  const inFlight = useRef(new Set<string>());
  // 查回來的路段先放這裡，每 200 毫秒併成一次更新（2026-12-02 Camilla 回報刪住宿很卡）：
  // 換住宿、刪地點時整天的路段會一起重查，原本每回來一段就整份重算比價一次，20 段就重算 20 次
  const arrived = useRef<Record<string, LegResult>>({});
  const flushTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(flushTimer.current), []);

  useEffect(() => {
    const flush = () => {
      flushTimer.current = undefined;
      const batch = arrived.current;
      arrived.current = {};
      setResults(prev => ({ ...prev, ...batch }));
    };
    for (const g of perGroup) {
      for (const req of g.requests) {
        // 手動整理的觀光巴士不用查（5C）
        // 開車的路段不查（決定 51）
        if (req.manual || req.drive || results[req.key] || inFlight.current.has(req.key)) continue;
        inFlight.current.add(req.key);
        fetchLeg(req, g.offset)
          .then(r => {
            arrived.current[req.key] = r;
            flushTimer.current ??= setTimeout(flush, 200);
          })
          // 等併進結果才從「查詢中」拿掉，不然這 200 毫秒內會被當成沒查過、再查一次
          .finally(() => setTimeout(() => inFlight.current.delete(req.key), 250));
      }
    }
  }, [perGroup, results]);

  /** 每一段各自的路段，順序跟 groups 一樣 */
  const legsByGroup: LegInput[][] = useMemo(
    () =>
      perGroup.map(g => g.requests.map(req => {
        const r: LegResult | undefined = req.manual ? { status: "ok", options: req.manual.options }
          : req.drive ? { status: "ok", options: [] } : results[req.key];
        return {
          dayIndex: req.dayIndex,
          fromName: req.fromName,
          toName: req.toName,
          status: r?.status ?? "pending",
          options: r?.options ?? [],
          // 推算的出發時刻：引擎算小時票用（v3.15）
          departMinute: req.departMinute,
          // 兩端位置：查不到路線時，引擎用來判斷在不在通票的公車範圍附近
          ...("lat" in req.origin ? { from: { name: req.fromName, lat: req.origin.lat, lng: req.origin.lng } } : {}),
          ...("lat" in req.destination ? { to: { name: req.toName, lat: req.destination.lat, lng: req.destination.lng } } : {}),
          ...(req.drive ? { drive: true } : {}),
        };
      })),
    [perGroup, results]
  );

  return { legsByGroup };
}

async function fetchLeg(req: LegRequest, utcOffsetMinutes: number): Promise<LegResult> {
  try {
    const res = await fetch("/api/routes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        origin: req.origin,
        destination: req.destination,
        departureTime: req.departureTime,
        provider: req.provider,
        utcOffsetMinutes,
      }),
    });
    if (!res.ok) return { status: "unavailable", options: [] };
    const body = await res.json();
    noteDegraded(body);
    return { status: body.status === "ok" ? "ok" : "unavailable", options: body.options ?? [] };
  } catch {
    return { status: "unavailable", options: [] };
  }
}
