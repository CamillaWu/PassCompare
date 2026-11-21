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
    for (const req of requests) {
      if (results[req.key] || inFlight.current.has(req.key)) continue;
      inFlight.current.add(req.key);
      fetchLeg(req)
        .then(r => setResults(prev => ({ ...prev, [req.key]: r })))
        .finally(() => inFlight.current.delete(req.key));
    }
  }, [requests, results]);

  const legs: LegInput[] = useMemo(
    () =>
      requests.map(req => {
        const r = results[req.key];
        return {
          dayIndex: req.dayIndex,
          fromName: req.fromName,
          toName: req.toName,
          status: r?.status ?? "pending",
          options: r?.options ?? [],
        };
      }),
    [requests, results]
  );

  return { legs, requests };
}

async function fetchLeg(req: LegRequest): Promise<LegResult> {
  try {
    const res = await fetch("/api/routes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ origin: req.origin, destination: req.destination, departureTime: req.departureTime }),
    });
    if (!res.ok) return { status: "unavailable", options: [] };
    const body = await res.json();
    return { status: body.status === "ok" ? "ok" : "unavailable", options: body.options ?? [] };
  } catch {
    return { status: "unavailable", options: [] };
  }
}
