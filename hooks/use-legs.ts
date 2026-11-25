import { useEffect, useMemo, useRef, useState } from "react";
import type { ItineraryDay, LegInput, LegOption, SearchResults } from "@/lib/types/schema";
import { buildLegRequests, LegRequest } from "@/lib/transport/legs";

type LegResult = { status: "ok" | "pending" | "unavailable"; options: LegOption[] };

/**
 * 查行程裡每一段路（模組 5B）。
 *
 * 引擎在前端即時重算，但查路線要經過伺服器（金鑰不能放瀏覽器），所以是非同步的：
 * 新的路段先標「查詢中」，引擎照樣算（以一趟估算並標示），查回來再重算一次。
 * 查過的路段留在這個 hook 裡重複使用，拖曳同一段不會重複付費。
 */
export function useLegs(days: ItineraryDay[], data: SearchResults, startDate: string | undefined) {
  const requests = useMemo(() => buildLegRequests(days, data, startDate), [days, data, startDate]);
  const [results, setResults] = useState<Record<string, LegResult>>({});
  const inFlight = useRef(new Set<string>());

  useEffect(() => {
    const offset = data.locationInfo.utcOffsetMinutes ?? 540;
    for (const req of requests) {
      // 手動整理的觀光巴士不用查（5C）
      if (req.manual || results[req.key] || inFlight.current.has(req.key)) continue;
      inFlight.current.add(req.key);
      fetchLeg(req, offset)
        .then(r => setResults(prev => ({ ...prev, [req.key]: r })))
        .finally(() => inFlight.current.delete(req.key));
    }
  }, [requests, results, data]);

  const legs: LegInput[] = useMemo(
    () =>
      requests.map(req => {
        const r: LegResult | undefined = req.manual ? { status: "ok", options: req.manual.options } : results[req.key];
        return {
          dayIndex: req.dayIndex,
          fromName: req.fromName,
          toName: req.toName,
          status: r?.status ?? "pending",
          options: r?.options ?? [],
          // 兩端位置：查不到路線時，引擎用來判斷在不在通票的公車範圍附近
          ...("lat" in req.origin ? { from: { name: req.fromName, lat: req.origin.lat, lng: req.origin.lng } } : {}),
          ...("lat" in req.destination ? { to: { name: req.toName, lat: req.destination.lat, lng: req.destination.lng } } : {}),
        };
      }),
    [requests, results]
  );

  return { legs, requests };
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
    return { status: body.status === "ok" ? "ok" : "unavailable", options: body.options ?? [] };
  } catch {
    return { status: "unavailable", options: [] };
  }
}
