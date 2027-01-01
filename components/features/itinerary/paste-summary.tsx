import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import type { PasteSummary } from "@/lib/paste/place";

/** 首頁讀完行程交給規劃頁的東西：總結與原文（復原時放回輸入框）。只在這個分頁的 sessionStorage */
export interface PasteNote { summary: PasteSummary; text: string }

/**
 * 貼上行程讀完的總結列（UJM 入口二，2026-12-02 Camilla 選甲）：
 * 「讀到 8 天、26 個地點；2 行沒讀懂（已放進自訂項目）；1 筆要你確認」＋復原。
 * 要確認的筆數照目前的行程算（確認一筆就少一筆），點了跳到下一筆
 */
export function PasteSummaryBar({ note, pendingIds, unscheduledCount, noCityCount, showTransport, onToggleTransport, onUndo, onClose }: {
  note: PasteNote;
  pendingIds: string[];
  unscheduledCount: number;
  /** 還沒排裡看不出城市的地點數（規則 2.1）。照目前的行程算，刪掉或排進某天就少一個 */
  noCityCount: number;
  showTransport: boolean;
  onToggleTransport: () => void;
  onUndo: () => void;
  onClose: () => void;
}) {
  const s = note.summary;
  const jump = () => {
    const el = document.getElementById(`item-${pendingIds[0]}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const parts = [
    s.days ? `讀到 ${s.days} 天、${s.places} 個地點` : `讀到 ${s.places} 個地點（看不出是哪一天，先放進「還沒排」）`,
    s.custom ? `${s.custom} 行沒讀懂或不是地點（已放進自訂項目，可以補價格或刪掉）` : "",
    // 原因可能是今天的配額、這個月的額度或記帳連不上，總結列不細分（2026-12-07 失敗對照表缺口四：原本一律寫「今天」）
    s.unsearched ? `${s.unsearched} 個地點的地圖查詢量用完或暫時查不到，沒搜到（已放進自訂項目）` : "",
    unscheduledCount && s.days ? `${unscheduledCount} 個還沒排（含備選）` : "",
  ].filter(Boolean);
  // 預設只顯示一行（2026-12-02 Camilla 選丙：行程區太矮），要確認的筆數排最前面；點「詳細」才看全文
  const [open, setOpen] = useState(false);
  const pending = pendingIds.length > 0 && <><button onClick={jump} className="font-semibold underline">{pendingIds.length} 筆要你確認</button>（確認前不算進比價）</>;
  // 跟「要你確認」一樣排在最前面：沒處理的話，這些地點不會算進比價
  const noCity = noCityCount > 0 && <><button onClick={() => document.getElementById("unscheduled")?.scrollIntoView({ behavior: "smooth", block: "center" })} className="font-semibold underline">{noCityCount} 個地點看不出在哪個城市</button>（放在「還沒排」）</>;
  const transport = s.transportLines.length > 0 && <><button onClick={onToggleTransport} className="underline">{s.transportLines.length} 行交通沒放進行程</button>（交通費照景點之間的路段算）</>;
  const hasMore = parts.length > 1 || s.transportLines.length > 0;
  return (
    <div className={`rounded-xl border px-4 py-2 text-sm ${pendingIds.length || noCityCount ? "border-amber-300 bg-amber-50 text-amber-950" : "border-teal-200 bg-teal-50 text-teal-950"}`}>
      <div className="flex items-start gap-2">
        {open ? (
          <p className="flex-1">
            {parts.join("；")}
            {pending && <>；{pending}</>}
            {noCity && <>；{noCity}</>}
            {transport && <>；{transport}</>}
          </p>
        ) : (
          <p className="flex-1 min-w-0 truncate">
            {pending && <>{pending}・</>}
            {noCity && <>{noCity}・</>}
            {parts[0]}
          </p>
        )}
        {hasMore && (
          <button onClick={() => setOpen(o => !o)} className="shrink-0 inline-flex items-center gap-0.5 underline" aria-expanded={open}>
            {open ? <>收起<ChevronUp className="w-3.5 h-3.5" /></> : <>詳細<ChevronDown className="w-3.5 h-3.5" /></>}
          </button>
        )}
        <button onClick={onUndo} className="shrink-0 underline" title="刪掉這份行程，回首頁，原文放回輸入框">復原</button>
        <button onClick={onClose} className="tap shrink-0 opacity-60 hover:opacity-100" aria-label="關閉總結"><X className="w-4 h-4" /></button>
      </div>
      {open && showTransport && s.transportLines.length > 0 && (
        <ul className="mt-2 list-disc pl-5 text-xs opacity-80">
          {s.transportLines.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
      )}
    </div>
  );
}
