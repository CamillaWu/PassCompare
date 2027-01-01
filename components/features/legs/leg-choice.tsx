"use client";

import { startTransition, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeftRight, Ticket, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { InfoTip } from "@/components/ui/info-tip";
import { GOAL_LABEL, totalText } from "@/lib/recommend/goals";
import type { ComparisonResult } from "@/lib/types/schema";
import { coveredText, type LegOptionView, type LegView } from "@/lib/recommend/leg-view";

/**
 * 一段路搭哪班車，加「換車」小視窗（規則 5.17，決定 104）。行程欄和比價結果的「每天用了什麼」共用這一份，
 * 兩邊寫法才會一樣，在哪邊換都行。
 */
export interface LegViewShown extends LegView {
  currency: string;
  /** 整趟總價與搭車時間。剛換完車、還沒算好時沒有 */
  trip?: ComparisonResult;
}

const CHIP = "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs";

function priceOf(o: LegOptionView, on: boolean, view: LegViewShown, fmt: (n: number) => string): React.ReactNode {
  const included = on && view.coveredBy.length > 0;
  if (o.walk) return "不用錢";
  if (included && view.paid !== undefined && o.fare !== undefined && view.paid < o.fare) {
    return <><s className="mr-1 text-slate-600">{fmt(o.fare)}</s>{fmt(view.paid)}</>;
  }
  if (included && view.paid !== undefined) return fmt(view.paid);
  if (o.fare === undefined) return <span className="text-xs text-slate-500">票價查不到{on && view.paid !== undefined ? `，先估 ${fmt(view.paid)}` : ""}</span>;
  return fmt(o.fare);
}

/** Google 的長途票價多半是特價（規則 4.24）：這段要自己付錢時才寫 */
const isLive = (o: LegOptionView, included: boolean) => !!o.liveFare && !included;
const LIVE_TIP = "Google 目前查到的最低價，越晚買可能越貴，購買前請到官網確認";

/** 正在看的方案搭的那班：「區域快車 251 分鐘　[票 Italia in Tour 3 天]　換車」 */
export function LegLine({ id, title, view, fmt, onPick, plain }: {
  id: string; title: string; view: LegViewShown; fmt: (n: number) => string; onPick?: (legKey: string, option: number) => void;
  /** 行程頁：通票只寫「通票已含」，票名收進氣泡（決定 130）；手機只留圖示，車名和分鐘數才擠得進同一行，那幾個字改寫在氣泡裡（決定 131）；手機查不到票價時不寫「先估多少」，在比價結果看就好（決定 117） */
  plain?: boolean;
}) {
  const o = view.selected === undefined ? undefined : view.options[view.selected];
  return (
    <span className="flex items-start justify-between gap-2">
      <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-800">
        {o ? (
          <>
            <span>
              <span className="font-medium">{o.label}</span>{" "}
              {/* 行程頁的通票標籤跟分鐘數綁在一起不拆行：車名很長要換行時，圖示才不會自己掉到下一行 */}
              <span className="whitespace-nowrap">{o.minutes} 分鐘{plain && coveredText(view) && (
                <span className="ml-2 inline-block align-middle">
                  <InfoTip label="看是哪張通票" align="left" trigger={<span className="inline-flex items-center gap-1 text-teal-700"><Ticket className="h-4 w-4 shrink-0 lg:h-3.5 lg:w-3.5" aria-hidden /><span className="max-lg:sr-only">{coveredText(view)}</span></span>}>{coveredText(view)}：{view.coveredBy.join("、")}</InfoTip>
                </span>
              )}</span>
            </span>
            {/* 通票已含就只寫票名；打折票還要付錢，票名後面要接金額 */}
            {!plain && view.coveredBy.map(n => <span key={n} className={cn(CHIP, "bg-teal-700 text-white")}><Ticket className="h-3 w-3 shrink-0" />{n}</span>)}
            {/* 走路不寫「不用錢」：本來就知道，少幾個字 */}
            {!o.walk && (view.coveredBy.length === 0 || (view.paid ?? 0) > 0) && <span className={cn(plain && o.fare === undefined && "max-lg:hidden")} suppressHydrationWarning>{priceOf(o, true, view, fmt)}</span>}
            {isLive(o, view.coveredBy.length > 0) && <span className="inline-flex items-center gap-1 text-xs text-slate-500">目前最低價<InfoTip label="這個票價哪裡來的" align="left">{LIVE_TIP}</InfoTip></span>}
          </>
        ) : <span className="text-slate-500">查不到路線</span>}
      </span>
      {onPick && view.choices.length > 1 && <SwapButton id={id} title={title} view={view} fmt={fmt} onPick={onPick} />}
    </span>
  );
}

function SwapButton({ id, title, view, fmt, onPick }: {
  id: string; title: string; view: LegViewShown; fmt: (n: number) => string; onPick: (legKey: string, option: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const titleId = useId();
  // 手指一點就先亮那一列，整頁的重算排在後面做（2026-12-30 Camilla：反應很慢，要點三四次）。
  // 換車會讓整頁重畫，手機上要卡將近半秒，不先亮會以為沒點到又再點一次
  const [tapped, setTapped] = useState<number>();
  useEffect(() => setTapped(undefined), [view]);
  const shown = tapped ?? view.selected;
  const pick = (option: number) => {
    if (option === shown) return;
    setTapped(option);
    startTransition(() => onPick(id, option));
  };

  // 掛到 body、用 fixed 定位：行程欄和「每天用了什麼」都是自己捲動的框，放在裡面會被裁掉（跟 InfoTip 同樣的原因）
  const place = useCallback(() => {
    if (!btn.current || !box.current) return;
    const r = btn.current.getBoundingClientRect();
    // 按鈕已經捲出畫面，就不留一個不知道在講哪段路的視窗
    if (r.bottom < 0 || r.top > window.innerHeight) { setOpen(false); return; }
    const { offsetWidth: w, offsetHeight: h } = box.current;
    const below = r.bottom + 6;
    // 下面放不下就放上面，兩邊都放不下就貼著畫面底
    const top = below + h <= window.innerHeight - 8 ? below : r.top - h - 6 >= 8 ? r.top - h - 6 : Math.max(8, window.innerHeight - h - 8);
    setPos({ left: Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8)), top });
  }, []);
  useLayoutEffect(() => { if (open) place(); else setPos(null); }, [open, place]);
  // 換完車不跟著按鈕移位：上面多一行「你改過搭的車」就會把按鈕往下推，視窗跟著跑，下一次就點歪了。只有變高到超出畫面才往上收
  useLayoutEffect(() => {
    if (!open || !box.current) return;
    const h = box.current.offsetHeight;
    setPos(p => (p && p.top + h > window.innerHeight - 8 ? { ...p, top: Math.max(8, window.innerHeight - h - 8) } : p));
  }, [open, view]);

  // 選完不自動關：馬上看得到整趟變多少，不滿意可以直接換回來。點外面、按 Esc 才關。
  // 捲動時跟著按鈕走、不關掉：手機點下去時畫面常常還在滑，一滑就關會變成「點了沒反應」
  useEffect(() => {
    if (!open) return;
    box.current?.querySelector<HTMLElement>("[aria-checked=true]")?.focus({ preventScroll: true });
    const outside = (e: Event) => {
      const t = e.target as Node;
      if (!box.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("pointerdown", outside, true);
    document.addEventListener("keydown", esc);
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      document.removeEventListener("pointerdown", outside, true);
      document.removeEventListener("keydown", esc);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open, place]);

  return (
    <>
      <button ref={btn} type="button" onClick={() => setOpen(v => !v)} aria-haspopup="dialog" aria-expanded={open} aria-label={`${title} 換車`}
        /* before：看起來一樣大，點得到的範圍往外多 10px，手指比較好點 */
        className="relative inline-flex shrink-0 touch-manipulation items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-0.5 text-xs font-medium text-teal-700 before:absolute before:-inset-2.5 before:content-[''] hover:bg-teal-50">
        <ArrowLeftRight className="h-3 w-3" />換車
      </button>
      {open && createPortal(
        // 行程欄可以拖曳，小視窗裡的點擊不能往外傳，不然會被當成在拖
        <div ref={box} role="dialog" aria-labelledby={titleId} onPointerDown={e => e.stopPropagation()} onClick={e => e.stopPropagation()}
          onTouchStart={e => e.stopPropagation()} onTouchMove={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()}
          style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? "visible" : "hidden" }}
          className="fixed z-50 max-h-[calc(100dvh-16px)] w-[min(24rem,calc(100vw-16px))] overflow-y-auto rounded-xl border border-slate-300 bg-white p-3 shadow-xl">
          <div className="flex items-start justify-between gap-2">
            <p id={titleId} className="text-sm font-semibold text-slate-900">{title}</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="關閉" className="tap -m-1 p-1 text-slate-600 hover:text-slate-900"><X className="h-4 w-4" /></button>
          </div>
          <div role="radiogroup" aria-labelledby={titleId} className="mt-2 divide-y divide-slate-200 border-y border-slate-200">
            {view.choices.map(c => (
              <ChoiceRow key={c.option} o={view.options[c.option]} on={c.option === shown} settling={tapped !== undefined} view={view} fmt={fmt}
                label={c.goals.length ? c.goals.map(g => GOAL_LABEL[g]).join("、") : "正在看的買法"} onPick={() => pick(c.option)} />
            ))}
          </div>
          <p className="mt-2 rounded-lg bg-slate-900 px-3 py-2 text-sm text-white" aria-live="polite" suppressHydrationWarning>
            {/* 有車票查不到票價時要寫「＋N 段車票」，跟方案卡同一個寫法（規則 4.22） */}
            {view.trip && tapped === undefined ? `整趟 ${totalText(view.trip, fmt)}${view.trip.transportMinutes !== undefined ? `・搭車 ${view.trip.transportMinutes} 分鐘` : ""}` : "整趟重新計算中…"}
          </p>
        </div>,
        document.body,
      )}
    </>
  );
}

/** 小視窗裡一種車一列：左邊車種和哪個方案搭的，右邊分鐘數、票價對齊成兩欄 */
function ChoiceRow({ o, on, settling, view, fmt, label, onPick }: {
  /** 剛點完、新結果還沒回來：view 還是上一班車的，不能拿它的通票和金額寫在這班上 */
  o: LegOptionView; on: boolean; settling: boolean; view: LegViewShown; fmt: (n: number) => string; label: string; onPick: () => void;
}) {
  const known = on && !settling;
  const included = known && view.coveredBy.length > 0;
  const usable = [...o.covered, ...o.discounted];
  return (
    // 整列都能點：以前只有上半部點得到，點到下面的通票說明不會有反應
    <div onClick={onPick} className={cn("cursor-pointer touch-manipulation px-2 py-2 text-sm", on && "bg-teal-50")}>
      <button type="button" role="radio" aria-checked={on} className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto_minmax(4rem,auto)] items-start gap-x-2 text-left">
        <span className={cn("mt-1 h-3.5 w-3.5 rounded-full border-2", on ? "border-4 border-teal-600 bg-white" : "border-slate-400")} />
        <span><span className="block font-medium text-slate-900">{o.label}</span><span className="block text-xs text-teal-700">{label}</span></span>
        <span className="whitespace-nowrap text-right text-slate-800">{o.minutes} 分鐘</span>
        <span className="text-right font-medium text-slate-900" suppressHydrationWarning>{priceOf(o, known, view, fmt)}{isLive(o, included) && <span className="block text-xs font-normal text-slate-500">目前最低價</span>}</span>
      </button>
      {!o.walk && (
        <div className="mt-1 flex flex-wrap items-center gap-1 pl-[22px] text-xs text-slate-500">
          {included
            ? view.coveredBy.map(n => <span key={n} className={cn(CHIP, "bg-teal-700 text-white")}><Ticket className="h-3 w-3 shrink-0" />已含在 {n}</span>)
            : known && view.singleCheaper
              ? <>
                  <span className="text-slate-600">有通票能搭，但整趟算起來單買比較便宜</span>
                  {/* 整列都能點，所以 ⓘ 的點擊不能傳出去，不然看說明會變成換車 */}
                  <span className="inline-flex" onClick={e => e.stopPropagation()}><InfoTip label="哪幾種通票能搭" align="left">能搭的通票：{o.covered.join("、")}</InfoTip></span>
                </>
            : usable.length === 1
              ? <span className={cn(CHIP, "border border-teal-200 bg-teal-50 text-teal-800")}><Ticket className="h-3 w-3 shrink-0" />{usable[0]} {o.covered.length ? "可搭" : "有折扣"}</span>
              : usable.length > 1
                ? <>
                    <span className={cn(CHIP, "border border-teal-200 bg-teal-50 text-teal-800")}><Ticket className="h-3 w-3 shrink-0" />{usable.length} 種通票可搭</span>
                    {/* 票名用氣泡，不多撐一行（2026-12-11 Camilla：補充說明一律用 ⓘ） */}
                    <span className="inline-flex" onClick={e => e.stopPropagation()}><InfoTip label="哪幾種通票可搭" align="left">{[...o.covered, ...o.discounted.map(n => `${n}（有折扣）`)].join("、")}</InfoTip></span>
                  </>
                : o.uncertain.length > 0 ? <span>不確定通票能不能搭（{o.uncertain.join("、")}）</span> : <span>沒有通票可搭，要另外買票</span>}
          {o.note && <span className="basis-full">{o.note}</span>}
        </div>
      )}
    </div>
  );
}
