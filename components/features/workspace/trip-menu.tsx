"use client";

import { useEffect, useRef, useState } from "react";
import { MoreHorizontal } from "lucide-react";

/** 手機行程標題右邊的「⋯」：存檔說明和刪除行程很少用，收起來讓標題只佔一行（2026-12-30 Camilla）。桌機寬度夠，照舊直接寫 */
export function TripMenu({ note, onDelete }: { note: string; onDelete?: () => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", outside, true); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={box} className="relative shrink-0 lg:hidden">
      <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-label="更多：存檔說明、刪除行程"
        className="tap rounded-md p-1 text-slate-500 hover:bg-slate-100"><MoreHorizontal className="h-5 w-5" /></button>
      {open && (
        // 天數那一排固定時是 z-20，選單要在它上面
        <div className="absolute right-0 top-full z-30 mt-1 w-max max-w-[16rem] rounded-xl border border-slate-300 bg-white p-3 text-sm shadow-xl">
          <p className="text-slate-600">{note}</p>
          {onDelete && <button type="button" onClick={() => { setOpen(false); onDelete(); }} className="mt-2 block w-full border-t border-slate-200 pt-2 text-left text-red-700">刪除這份行程</button>}
        </div>
      )}
    </div>
  );
}
