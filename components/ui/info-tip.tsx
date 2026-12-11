"use client";

import { useState } from "react";
import { Info } from "lucide-react";

/**
 * ⓘ 說明氣泡（2026-12-11 Camilla：「i 就氣泡顯示就好，網站上其他類似功能也這樣」）。
 * 滑鼠移上去或鍵盤移到就顯示，離開就收；手機沒有滑過，點一下開、點別處就收。
 * 點擊只「打開」不「切換」：手機點一下會先觸發 focus 再觸發 click，切換的話會一開就關
 * 氣泡浮在下方（absolute），不推動下面的內容：以前點了會多一行字，整頁往下跳。
 * align：氣泡從 ⓘ 往哪邊展開。放在畫面右側的用 "right"（往左長），左側的用 "left"
 */
export function InfoTip({ label, children, align = "right" }: { label: string; children: React.ReactNode; align?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <button type="button" onClick={() => setOpen(true)} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}
        onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setOpen(true); }} onBlur={() => setOpen(false)}
        className="p-1 -m-1 text-slate-400 hover:text-slate-600" aria-label={label} aria-expanded={open}>
        <Info className="w-3.5 h-3.5" />
      </button>
      {open && (
        <span role="tooltip" className={`absolute top-full z-30 mt-2 w-max max-w-[18rem] whitespace-normal rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-normal leading-relaxed text-white shadow-md ${align === "right" ? "-right-2" : "-left-2"}`}>
          {/* 小尖角對著 ⓘ */}
          <span className={`absolute -top-1 h-2 w-2 rotate-45 bg-slate-800 ${align === "right" ? "right-3" : "left-3"}`} />
          {children}
        </span>
      )}
    </span>
  );
}
