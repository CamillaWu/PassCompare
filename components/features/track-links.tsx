"use client";

import { useEffect } from "react";
import { linkKind, trackLink } from "@/lib/track-client";

/**
 * 全站聽「點了外部連結」（埋點第 3 件事，2026-12-08）。只記種類（來源、前往、官網、地圖），不記網址。
 * 用捕獲階段聽：有些連結自己會擋掉冒泡（拖曳卡片裡的連結），這樣也聽得到
 */
export function TrackLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href.startsWith("http") || a.host === location.host) return;
      const kind = linkKind(a);
      if (kind) trackLink(kind);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}

/** 首頁打開（漏斗第 1 步） */
export function TrackHome() {
  useEffect(() => {
    import("@/lib/track-client").then(m => m.trackStep("home"));
  }, []);
  return null;
}
