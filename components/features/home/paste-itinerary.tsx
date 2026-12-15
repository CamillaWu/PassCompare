"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FileText, Image as ImageIcon, Loader2, Paperclip, X } from "lucide-react";
import { pickFile } from "@/lib/paste/browser-files";
import { redact } from "@/lib/paste/redact";
import Link from "next/link";
import { DOC_MAX_CHARS, MAX_FILES, MAX_FILE_BYTES, base64Bytes } from "@/lib/paste/files";
import type { PasteFile } from "@/lib/paste/read";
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
  | { status: "ok"; region: string; regionName?: string; undated: boolean; days: ItineraryDay[]; unscheduled: ItineraryItem[]; summary: PasteSummary; remaining: number; runId?: string; linkText?: string }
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
  // 附檔（2026-12-09 Camilla 選甲：框下加上傳按鈕，文字和檔案可以一起送；只收截圖、照片、PDF，試算表走貼連結）。一個檔案一個標籤，長截圖切成的好幾段算同一個標籤
  // doc：有文字的 PDF 在瀏覽器取出的文字（12-09 Camilla 選甲），files 是空的
  const [attached, setAttached] = useState<{ id: string; name: string; files: PasteFile[]; doc?: string }[]>([]);
  const [fileMessage, setFileMessage] = useState<string | null>(null);
  const [reading, setReading] = useState(false);
  // 自動遮掉幾處個資（電話、email、護照號、訂位代號），顯示在字數旁邊
  const [maskNote, setMaskNote] = useState(0);
  const fileInput = useRef<HTMLInputElement>(null);
  const length = [...text].length;
  const parts = attached.flatMap(a => a.files);
  const imageCount = parts.filter(f => f.mime === "image/jpeg").length;
  const docs = attached.flatMap(a => a.doc ? [{ name: a.name, text: a.doc }] : []);
  const pdfCount = attached.filter(a => a.doc || a.files[0]?.mime === "application/pdf").length;
  const hasInput = !!text.trim() || parts.length > 0 || docs.length > 0;

  /** 選了檔案：截圖、PDF 變成標籤，按「讀成行程」時跟文字一起送 */
  const addFiles = async (list: FileList | null) => {
    if (!list?.length) return;
    setReading(true);
    setResult(null);
    const errors: string[] = [];
    let next = [...attached];
    let masked = 0;
    for (const file of Array.from(list)) {
      const r = await pickFile(file);
      if (r.kind === "error") { errors.push(r.message); continue; }
      if (r.kind === "doc") {
        // 取出的文字一進來就遮個資，跟貼上的文字一樣
        const m = redact(r.text);
        masked += m.count;
        const total = [...next.flatMap(a => a.doc ? [a.doc] : []), m.text].reduce((n, t) => n + [...t].length, 0);
        if (total > DOC_MAX_CHARS) { errors.push(`${r.name}：PDF 的文字加起來太多（最多 ${DOC_MAX_CHARS.toLocaleString()} 字），請刪掉不需要的頁或少傳一份`); continue; }
        next = [...next, { id: crypto.randomUUID(), name: r.name, files: [], doc: m.text }];
        continue;
      }
      const count = next.reduce((n, a) => n + a.files.length, 0) + r.files.length;
      const bytes = [...next.flatMap(a => a.files), ...r.files].reduce((n, f) => n + base64Bytes(f.data), 0);
      if (count > MAX_FILES) { errors.push(`${r.name}：一次最多 ${MAX_FILES} 張圖（很長的截圖會切成好幾張），請分開讀或少傳幾張`); continue; }
      if (bytes > MAX_FILE_BYTES) { errors.push(`${r.name}：檔案加起來太大了，PDF 請刪掉不需要的頁再傳`); continue; }
      next = [...next, { id: crypto.randomUUID(), name: r.name, files: r.files }];
    }
    setAttached(next);
    setFileMessage(errors.length ? errors.join("\n") : null);
    if (masked) setMaskNote(n => n + masked);
    setReading(false);
  };

  useEffect(() => {
    fetch("/api/paste-itinerary").then(r => r.json()).then(j => setRemaining(j.remaining ?? null)).catch(() => setRemaining(null));
  }, []);

  const submit = async () => {
    if (loading || reading || !hasInput || length > MAX) return;
    setLoading(true);
    setResult(null);
    // 送出前在瀏覽器先遮個資（2026-12-09 Camilla 選甲），遮過的文字放回框裡，使用者看到的就是送出去的
    const safe = redact(text);
    if (safe.count) { setText(safe.text); setMaskNote(n => n + safe.count); }
    const res: Result = await fetch("/api/paste-itinerary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: safe.text, ...(parts.length ? { files: parts } : {}), ...(docs.length ? { docs } : {}) }),
    }).then(r => r.json()).catch(() => ({ status: "error", message: "連線失敗，請稍後再試" }));
    setLoading(false);
    if ("remaining" in res && typeof res.remaining === "number") setRemaining(res.remaining);
    // 讀到的網頁文字放回框裡：使用者看得到讀了什麼；讀不懂、太長時可以直接改了再送
    if ("linkText" in res && res.linkText) setText(res.linkText);
    if (res.status !== "ok") { setResult(res); return; }
    // 讀完直接放進行程（Camilla 選甲）：存成一份新的行程，打開規劃頁；總結與原文放 sessionStorage 給規劃頁的總結列
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    // 行程名稱用主要地區（2026-12-16 以前寫死「北海道」）
    saveTrip({ id, primaryRegion: res.region, title: res.regionName ?? "北海道", days: res.days, ...(res.unscheduled.length ? { unscheduled: res.unscheduled } : {}), updatedAt: now, coordsSince: now });
    try {
      // 只有檔案沒有文字時，總結列的「原文」寫讀了哪些檔案（檔案本身不存）
      const note: PasteNote = { summary: res.summary, text: res.linkText ?? (safe.text.trim() || `（從 ${attached.map(a => a.name).join("、")} 讀出）`) };
      window.sessionStorage.setItem(`paste:${id}`, JSON.stringify(note));
      // 上線監控（2026-12-11 Camilla 選乙）：這份行程是哪一次讀出來的。另外存一個鍵，關掉總結列後還能記
      if (res.runId) window.sessionStorage.setItem(`pastemon:${id}`, res.runId);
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
        placeholder="貼上行程文字或行程網址（Funliday、Google 文件／試算表，要設成公開），或用下面的按鈕上傳截圖、PDF"
        aria-label="貼上的行程"
        className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-base shadow-sm focus:outline-none focus:border-primary"
      />
      <div className="flex flex-wrap items-center gap-2">
        <input ref={fileInput} type="file" multiple hidden
          accept="image/*,.heic,.pdf,application/pdf"
          onChange={e => { void addFiles(e.target.files); e.target.value = ""; }} />
        <button onClick={() => fileInput.current?.click()} disabled={reading || loading}
          className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-primary disabled:opacity-50">
          {reading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Paperclip className="w-4 h-4" />}
          {reading ? "處理檔案中…" : "上傳截圖、PDF"}
        </button>
        {attached.map(a => (
          <span key={a.id} className="inline-flex max-w-full items-center gap-1 rounded-full border border-slate-300 bg-slate-50 px-2.5 py-1 text-sm text-slate-700">
            {a.doc || a.files[0]?.mime === "application/pdf" ? <FileText className="w-3.5 h-3.5 shrink-0" /> : <ImageIcon className="w-3.5 h-3.5 shrink-0" />}
            <span className="truncate">{a.name}{a.doc ? `（取出 ${[...a.doc].length.toLocaleString()} 字）` : a.files.length > 1 ? `（切成 ${a.files.length} 張）` : ""}</span>
            <button onClick={() => { setAttached(attached.filter(x => x.id !== a.id)); setResult(null); }} aria-label={`移除 ${a.name}`} className="text-slate-400 hover:text-slate-700">
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
      </div>
      {fileMessage && <p className="whitespace-pre-line text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{fileMessage}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className={length > MAX ? "text-red-600" : "text-slate-500"}>
          {length.toLocaleString()} / {MAX.toLocaleString()} 字
          {imageCount > 0 && `・${imageCount} 張圖`}{pdfCount > 0 && `・${pdfCount} 份 PDF`}
          {maskNote > 0 && <span className="text-teal-700">・已遮掉 {maskNote} 處個資</span>}
        </span>
        <span className="flex items-center gap-3">
          <button onClick={() => onExit()} className="text-slate-500 hover:underline">改成搜尋地點</button>
          <button onClick={submit} disabled={loading || reading || !hasInput || length > MAX || remaining === 0}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-40">
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? (isLink(text) ? "讀網頁與行程中，約 20～40 秒…" : "讀行程中，約 20～40 秒…") : `讀成行程${remaining !== null ? `（今天還能讀 ${remaining} 次）` : ""}`}
          </button>
        </span>
      </div>
      {/* 小字只留一行（2026-12-09 Camilla：小字太多）；個資由程式遮，細節放隱私權聲明。可以貼網址的說明移到框裡的提示字 */}
      <p className="text-xs text-slate-400">AI 只取出天數和地點，文字裡的電話、訂位代號會先自動遮掉，檔案不存在伺服器。<Link href="/privacy" className="underline">隱私說明</Link></p>

      {message && <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{message}</p>}

      {/* 情況 ④ 完全不像行程（UJM 入口二，乙＋丙）：說明原因＋範例格式，原文留著可改；每一行列成待整理，點一下帶進搜尋框 */}
      {result?.status === "unreadable" && (
        <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p>讀不出行程：{result.reason}。這次已算進今天的次數。{parts.length > 0 && "截圖如果太小或模糊，可以放大一點再截；"}可以改成像這樣再試一次：</p>
          <pre className="whitespace-pre-wrap rounded-lg bg-white p-3 text-xs text-slate-700">{EXAMPLE}</pre>
          {/* 只傳檔案、沒有文字時沒有「行」可以列 */}
          {lines.length > 0 && <div>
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
          </div>}
        </div>
      )}
    </div>
  );
}
