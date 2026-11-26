"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { listTrips, tripSummary, type SavedTrip } from "@/lib/saved-trips";
import { formatTwd } from "@/lib/fx";

/** 首頁「最近的行程」（UJM H 站，2026-11-26 Camilla 選乙：最多 5 份）。只從這個瀏覽器讀，沒有就不顯示 */
const EMPTY: SavedTrip[] = [];
let cache: { raw: string; trips: SavedTrip[] } = { raw: "", trips: EMPTY };
function snapshot(): SavedTrip[] {
  const trips = listTrips();
  const raw = JSON.stringify(trips.map(t => [t.id, t.updatedAt]));
  if (raw !== cache.raw) cache = { raw, trips };
  return cache.trips;
}

export function RecentTrips() {
  // 伺服器上沒有 localStorage：伺服器畫空的，瀏覽器再補上
  const trips = useSyncExternalStore(() => () => {}, snapshot, () => EMPTY);
  if (!trips.length) return null;
  const md = (iso: string) => `${new Date(iso).getMonth() + 1}/${new Date(iso).getDate()}`;
  return (
    <div className="w-full max-w-xl mx-auto text-left space-y-2">
      <p className="text-sm font-medium text-slate-700">最近的行程</p>
      {trips.map(t => (
        <Link
          key={t.id}
          href={`/search?${new URLSearchParams({ q: t.primaryRegion, trip: t.id })}`}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-2.5 hover:border-orange-300"
        >
          <span className="min-w-0">
            <span className="block text-sm text-slate-900 truncate">{tripSummary(t)}</span>
            <span className="block text-[11px] text-slate-500">
              {md(t.updatedAt)} 編輯{t.snapshot?.tripTwd ? `・上次看整趟約 ${formatTwd(t.snapshot.tripTwd)}` : ""}
            </span>
          </span>
          <span className="shrink-0 inline-flex items-center gap-0.5 text-xs text-teal-700">繼續<ArrowRight className="w-3 h-3" /></span>
        </Link>
      ))}
      <p className="text-[11px] text-slate-400">只存在這個瀏覽器，最多 5 份</p>
    </div>
  );
}
