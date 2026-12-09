"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { saveTrip } from "@/lib/saved-trips";
import type { ItineraryDay, ItineraryItem } from "@/lib/types/schema";
import type { PasteSummary } from "@/lib/paste/place";
import type { PasteNote } from "@/components/features/itinerary/paste-summary";
import { linkOnly } from "@/lib/paste/link";

/**
 * 有換行或超過 40 字就當行程（Camilla 2026-12-02：搜尋與貼上共用同一個框，程式判斷）。
 * 網址也是（2026-12-09 貼連結選甲）：短網址不到 40 字，不加這條會被當成搜尋地點
 */
export const looksLikeItinerary = (s: string) => s.includes("\n") || [...s.trim()].length > 40 || /https?:\/\//i.test(s);
/** 框裡是一個網址：伺服器去讀那一頁。跟伺服器用同一個判斷，畫面說法才不會跟實際做的不一樣 */
const isLink = (s: string) => !!linkOnly(s);

const MAX = 5000;
const EXAMPLE = `Day 1 函館
函館朝市、五稜郭塔、函館山夜景
住：湯の川溫泉

Day 2
大沼公園 → 札幌`;

/** linkText：貼的是網址時，伺服器從那一頁讀到的文字 */
type Result =
  | { status: "ok"; region: string; undated: boolean; days: ItineraryDay[]; unscheduled: ItineraryItem[]; summary: PasteSummary; remaining: number; linkText?: string }
  | { status: "unreadable"; reason: string; remaining: number; linkText?: string }
  | { status: "too_long"; length: number; max: number; linkText?: string }
  | { status: "limit"; which: "person" | "site" | "monthly" | "not_configured" }
  | { status: "error"; message: string; linkText?: string };

/**
 * 貼上行程（UJM 入口二）。讀一次就扣一次每人每天的次數，所以要按按鈕才送：
 * Enter 是換行，Ctrl／⌘＋Enter 才送出
 */
export function PasteItinerary({ text, setText, onExit }: { text: string; setText: (s: string) => void; onExit: (line?: string) => void }) {
  const router = useRouter();
  const [remaining, setRemaining] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [showAllLines, setShowAllLines] = useState(false);
  const length = [...text].length;

  useEffect(() => {
    fetch("/api/paste-itinerary").then(r => r.json()).then(j => setRemaining(j.remaining ?? null)).catch(() => setRemaining(null));
  }, []);

  const submit = async () => {
    if (loading || !text.trim() || length > MAX) return;
    setLoading(true);
    setResult(null);
    const res: Result = await fetch("/api/paste-itinerary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    }).then(r => r.json()).catch(() => ({ status: "error", message: "連線失敗，請稍後再試" }));
    setLoading(false);
    if ("remaining" in res && typeof res.remaining === "number") setRemaining(res.remaining);
    // 讀到的網頁文字放回框裡：使用者看得到讀了什麼；讀不懂、太長時可以直接改了再送
    if ("linkText" in res && res.linkText) setText(res.linkText);
    if (res.status !== "ok") { setResult(res); return; }
    // 讀完直接放進行程（Camilla 選甲）：存成一份新的行程，打開規劃頁；總結與原文放 sessionStorage 給規劃頁的總結列
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    saveTrip({ id, primaryRegion: res.region, title: "北海道", days: res.days, ...(res.unscheduled.length ? { unscheduled: res.unscheduled } : {}), updatedAt: now, coordsSince: now });
    try {
      const note: PasteNote = { summary: res.summary, text: res.linkText ?? text };
      window.sessionStorage.setItem(`paste:${id}`, JSON.stringify(note));
    } catch { /* 存不進去就沒有總結列，行程照樣在 */ }
    router.push(`/search?${new URLSearchParams({ q: res.region, trip: id })}`);
  };

  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  const message = !result ? null
    : result.status === "too_long" && result.linkText ? `這一頁讀到 ${result.length.toLocaleString()} 字，一次最多 ${result.max.toLocaleString()} 字。讀到的文字已經放進框裡，刪掉不是行程的部分再送`
    : result.status === "too_long" ? `目前 ${result.length.toLocaleString()} 字，一次最多 ${result.max.toLocaleString()} 字。請刪掉不是行程的部分（例如心得、交通說明）再貼`
    : result.status === "limit" ? (result.which === "person" ? "今天讀行程的 10 次用完了，明天再試；也可以用搜尋框一個一個加地點"
      : result.which === "site" ? "今天全站讀行程的次數用完了（測試期間每天有上限），明天再試；也可以用搜尋框一個一個加地點"
      : result.which === "monthly" ? "這個月讀行程的地點搜尋額度用完了，下個月恢復，請用搜尋框一個一個加"
      : "讀行程暫時不能用，請用搜尋框一個一個加地點")
    : result.status === "error" ? result.message
    : null;

  return (
    <div className="space-y-2">
      <textarea
        autoFocus
        value={text}
        onChange={e => { setText(e.target.value); setResult(null); }}
        onKeyDown={e => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submit(); } }}
        rows={10}
        aria-label="貼上的行程"
        className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-base shadow-sm focus:outline-none focus:border-primary"
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className={length > MAX ? "text-red-600" : "text-slate-500"}>{length.toLocaleString()} / {MAX.toLocaleString()} 字</span>
        <span className="flex items-center gap-3">
          <button onClick={() => onExit()} className="text-slate-500 hover:underline">改成搜尋地點</button>
          <button onClick={submit} disabled={loading || length > MAX || remaining === 0}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-40">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? (isLink(text) ? "讀網頁與行程中，約 20～40 秒…" : "讀行程中，約 20～40 秒…") : `讀成行程${remaining !== null ? `（今天還能讀 ${remaining} 次）` : ""}`}
          </button>
        </span>
      </div>
      <p className="text-xs text-slate-400">也可以只貼一個行程網址（Funliday、Google 文件／試算表／我的地圖，要設成公開）。AI 只讀天數與地點名稱，地點由程式在 Google 地圖上搜尋。行程不會存在我們的伺服器</p>

      {message && <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{message}</p>}

      {/* 情況 ④ 完全不像行程（UJM 入口二，乙＋丙）：說明原因＋範例格式，原文留著可改；每一行列成待整理，點一下帶進搜尋框 */}
      {result?.status === "unreadable" && (
        <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p>讀不出行程：{result.reason}。這次已算進今天的次數。可以改成像這樣再試一次：</p>
          <pre className="whitespace-pre-wrap rounded-lg bg-white p-3 text-xs text-slate-700">{EXAMPLE}</pre>
          <div>
            <p className="mb-1.5">或是點一行，帶進搜尋框一個一個找：</p>
            <div className="flex flex-wrap gap-1.5">
              {(showAllLines ? lines : lines.slice(0, 30)).map((l, i) => (
                <button key={i} onClick={() => onExit(l.slice(0, 60))} className="max-w-full truncate rounded-md border border-amber-300 bg-white px-2 py-1 text-left text-slate-700 hover:border-primary">
                  {l}
                </button>
              ))}
              {lines.length > 30 && !showAllLines && (
                <button onClick={() => setShowAllLines(true)} className="underline">還有 {lines.length - 30} 行</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
