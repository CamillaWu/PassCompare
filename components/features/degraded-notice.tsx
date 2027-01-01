"use client";

import { AlertTriangle, X } from "lucide-react";
import { dismissDegraded, useDegraded } from "@/lib/degraded";

/** 配額用完的提示：頁面最上方一條，可以關掉；同一頁只顯示一次（lib/degraded.ts） */
export function DegradedNotice() {
  const d = useDegraded();
  if (!d) return null;
  return (
    <div role="status" className="sticky top-0 z-40 flex items-start gap-2 border-b border-amber-300 bg-amber-50 px-4 py-2 text-sm text-amber-900">
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="flex-1">{d.message}</p>
      <button onClick={dismissDegraded} aria-label="關閉提示" className="tap shrink-0 rounded p-0.5 hover:bg-amber-100">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
