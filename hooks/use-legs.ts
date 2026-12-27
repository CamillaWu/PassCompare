import { useEffect, useMemo, useRef, useState } from "react";
import type { ItineraryDay, LegInput, SearchResults } from "@/lib/types/schema";
import { buildLegRequests, LegRequest, LegResult, toLegInput } from "@/lib/transport/legs";
import { noteDegraded } from "@/lib/degraded";
import { NAVITIME_GAP_MS, spacedQueue } from "@/lib/transport/spaced-queue";

// 整個分頁共用一條隊伍：NAVITIME 免費方案同時送太多會被擋（規則 6.17）。Google 沒這個限制，照舊同時送
const navitimeQueue = spacedQueue(NAVITIME_GAP_MS);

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
  // 現在行程還需要的路段：排隊中被刪掉的不查，省 NAVITIME 額度
  const wantedKeys = useRef(new Set<string>());
  useEffect(() => {
    wantedKeys.current = new Set(perGroup.flatMap(g => g.requests.map(r => r.key)));
    return () => { wantedKeys.current = new Set(); };
  }, [perGroup]);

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
        const job = req.provider === "navitime"
          // 額度用完時伺服器沒有真的打出去，後面的段不用再隔
          ? navitimeQueue(() => fetchLeg(req, g.offset), { wanted: () => wantedKeys.current.has(req.key), noGap: r => r.reason === "quota" })
          : fetchLeg(req, g.offset);
        job
          .then(r => {
            if (!r) return; // 輪到時已經不需要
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
      // 轉成引擎的路段（含 NAVITIME 額度用完時的估算走法，v3.29）寫在 lib/transport/legs.ts，驗收腳本也測得到
      perGroup.map(g => g.requests.map(req => toLegInput(req, results[req.key]))),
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
    // reason 留著：額度用完（"quota"）時改用景點的到達路線估算（v3.29，決定 65）。只放記憶體，跟查到的路線一樣不存
    return { status: body.status === "ok" ? "ok" : "unavailable", options: body.options ?? [], ...(typeof body.reason === "string" ? { reason: body.reason } : {}) };
  } catch {
    return { status: "unavailable", options: [] };
  }
}
