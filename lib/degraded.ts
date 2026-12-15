"use client";

import { useSyncExternalStore } from "react";

/**
 * Google 配額用完時的降級提示（2026-11-27，後端由資料與驗證那邊做，分支 feat/quota-degrade）。
 * 任何一個 API 回應帶 degraded: { reason, message }，就記下來；畫面同一頁只顯示一次。
 * 只放記憶體，重新整理就重來（明天會恢復，不用存）
 */
export interface Degraded { reason: string; message: string }

let current: Degraded | null = null;
let dismissed = false;
const listeners = new Set<() => void>();

/** 檢查 API 回應，有 degraded 就記下來（同一則訊息不重複通知） */
export function noteDegraded(body: unknown): void {
  const d = (body as { degraded?: Degraded } | null)?.degraded;
  if (!d?.message || current?.message === d.message) return;
  current = d;
  listeners.forEach(l => l());
}

export function dismissDegraded(): void {
  dismissed = true;
  listeners.forEach(l => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}

/** 現在要顯示的降級訊息；沒有或已經關掉就是 null */
export function useDegraded(): Degraded | null {
  return useSyncExternalStore(subscribe, () => (dismissed ? null : current), () => null);
}

/** 選地點時地圖服務出錯（連不上、逾時、配額）的提示，跟「真的查不到座標」分開（2026-12-10 Camilla 選甲） */
export const PLACE_SERVICE_DOWN = "地圖服務暫時連不上，請稍後再點一次";
