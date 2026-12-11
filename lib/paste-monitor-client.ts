import { PASTE_EVENTS, type PasteEvent } from "./paste-monitor-labels";

/**
 * 規劃頁送「使用者讀完之後做了什麼」（2026-12-11 Camilla 選乙）。只送編號、動作名稱、一個數字，
 * 編號是首頁讀完存在這個分頁 sessionStorage 的（pastemon:<行程 id>），換分頁、換裝置就不送。
 * 用 sendBeacon：按「復原」會馬上換頁，一般請求可能送不出去
 */
export function pasteRunId(tripId: string | undefined): string | null {
  if (!tripId) return null;
  try { return window.sessionStorage.getItem(`pastemon:${tripId}`); } catch { return null; }
}

export function sendPasteEvent(runId: string | null, event: PasteEvent, n?: number) {
  if (!runId || !(event in PASTE_EVENTS)) return;
  try {
    const body = new Blob([JSON.stringify({ id: runId, e: event, ...(n ? { n } : {}) })], { type: "text/plain" });
    if (!navigator.sendBeacon?.("/api/paste-monitor", body)) fetch("/api/paste-monitor", { method: "POST", body, keepalive: true }).catch(() => undefined);
  } catch { /* 監控失敗不影響使用 */ }
}

/** 同一次讀行程只送一次（走到結果）：重新整理、來回切分頁不重複算 */
export function sendPasteEventOnce(runId: string | null, event: PasteEvent, n?: number) {
  if (!runId) return;
  try {
    const key = `pastemon-once:${runId}:${event}`;
    if (window.sessionStorage.getItem(key)) return;
    window.sessionStorage.setItem(key, "1");
  } catch { /* 存不進去就照送 */ }
  sendPasteEvent(runId, event, n);
}
