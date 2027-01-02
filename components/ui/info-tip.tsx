"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Info } from "lucide-react";

/**
 * ⓘ 說明氣泡（2026-12-11 Camilla：「i 就氣泡顯示就好，網站上其他類似功能也這樣」）。
 * 滑鼠移上去或鍵盤移到就顯示，離開就收；手機沒有滑過，點一下開、點別處就收。
 * 點擊只「打開」不「切換」：手機點一下會先觸發 focus 再觸發 click，切換的話會一開就關
 * 氣泡浮在下方，不推動下面的內容：以前點了會多一行字，整頁往下跳。
 * align：氣泡從 ⓘ 往哪邊展開。放在畫面右側的用 "right"（往左長），左側的用 "left"
 */
export function InfoTip({ label, children, align = "right", trigger }: { label: string; children: React.ReactNode; align?: "left" | "right"; /** 不用 ⓘ，改用這段文字當按鈕（行程欄的「通票已含」）。報讀軟體會先唸文字再唸 label */ trigger?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  // 滑過打開的才在移開時收：手機點一下後，瀏覽器會補一個「滑鼠移開」，點開的氣泡會馬上被關掉（2026-12-30）
  const byHover = useRef(false);
  const btn = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number; arrow: number } | null>(null);

  // 氣泡掛到 body、用 fixed 定位，再夾在畫面裡（2026-12-16 Camilla：左欄的氣泡被切掉）。
  // 為什麼：左欄、行程區都是自己捲動的框（overflow），氣泡放在框裡面，超出框的部分會被裁掉
  useLayoutEffect(() => {
    if (!open || !btn.current || !bubble.current) { setPos(null); return; }
    const r = btn.current.getBoundingClientRect();
    const w = bubble.current.offsetWidth;
    const want = align === "right" ? r.right + 8 - w : r.left - 8;
    const left = Math.max(8, Math.min(want, window.innerWidth - w - 8));
    setPos({ left, top: r.bottom + 8, arrow: r.left + r.width / 2 - left });
  }, [open, align]);

  // fixed 定位不會跟著捲動走：一捲動就收起來，不留一個飄在原處的氣泡
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => { window.removeEventListener("scroll", close, true); window.removeEventListener("resize", close); };
  }, [open]);

  // 點氣泡和按鈕以外的地方就收（2026-12-31 Camilla 用 iPhone 回報點空白處不會消失）。
  // 不能只靠 onBlur：iPhone 的 Safari 點按鈕不會給 focus，沒有 focus 就不會有 blur
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!btn.current?.contains(t) && !bubble.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [open]);

  return (
    <span className="relative inline-flex">
      <button ref={btn} type="button" onClick={() => setOpen(true)} onPointerEnter={e => { if (e.pointerType === "mouse") { byHover.current = true; setOpen(true); } }}
        onPointerLeave={() => { if (byHover.current) { byHover.current = false; setOpen(false); } }}
        onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setOpen(true); }} onBlur={() => setOpen(false)}
        className={trigger ? "relative cursor-help touch-manipulation text-left before:absolute before:-inset-1.5 max-lg:before:-inset-2.5 before:content-['']" : "tap-sm p-1 -m-1 text-slate-600 hover:text-slate-900"} aria-label={trigger ? undefined : label} aria-expanded={open}>
        {trigger ? <>{trigger}<span className="sr-only">，{label}</span></> : <Info className="w-3.5 h-3.5" />}
      </button>
      {open && createPortal(
        <span ref={bubble} role="tooltip" style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? "visible" : "hidden" }}
          className="fixed z-50 w-max max-w-[18rem] whitespace-normal rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-normal leading-relaxed text-white shadow-md">
          {/* 小尖角對著 ⓘ */}
          <span className="absolute -top-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-800" style={{ left: pos?.arrow ?? 0 }} />
          {children}
        </span>,
        document.body,
      )}
    </span>
  );
}
