import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, MapPin, Ticket, Train, Trash2, GripVertical, ExternalLink, Loader2, Plus, Copy, ChevronDown, ChevronUp, Car } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { DayEndpoint, Hub, ItineraryDay, ItineraryItem, LegInput } from "@/lib/types/schema";
import { EndpointSelect } from "./endpoint-select";
import { effectiveLodging, lastNightOf } from "@/lib/transport/legs";
import { LodgingSearch, type PickedLodging } from "./lodging-search";
import { useDndMonitor, useDroppable, type Active, type Over } from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { dropPosition, showsInsertLine } from "@/hooks/use-workspace-dnd";
import { amountText } from "@/lib/money";
import { cn } from "@/lib/utils";
import { legKeys, type LegOptionView, type LegView } from "@/lib/recommend/leg-view";

interface ItineraryBoardProps {
  days: ItineraryDay[];
  onRemoveItem?: (dayIndex: number, instanceId: string) => void;
  /** 選填的出發日期，有填就在每天標出日期與星期 */
  startDate?: string;
  /** 票券 id → 顯示名稱 */
  ticketNames?: Record<string, string>;
  /** 查好的路段（模組 5B） */
  legs?: LegInput[];
  /** 每段路列出每種車、通票標籤、亮起正在看的方案搭的那種（規則 5.17，決定 104）。鍵是 legKeys */
  legViews?: Record<string, LegView & { currency: string }>;
  onPickOption?: (legKey: string, option: number) => void;
  /** 旅客改過車才有：一下回到最省錢 */
  onResetPicks?: () => void;
  onSetLodging?: (dayIndex: number, l: PickedLodging | undefined) => void;
  /** 可選的出發地／結束地（機場、主要車站）。決定 16：只能從清單選 */
  hubs?: Hub[];
  onSetEndpoint?: (dayIndex: number, which: "startFrom" | "endAt", value: DayEndpoint | undefined) => void;
  onSetStartTime?: (dayIndex: number, time: string) => void;
  /** 這天自駕（決定 51）：開關與在哪取車、還車 */
  onSetDrive?: (dayIndex: number, drive: ItineraryDay["drive"]) => void;
  onSetStayMinutes?: (dayIndex: number, instanceId: string, minutes: number) => void;
  /** 地點的提示（v3.6，決定 40）：去這裡常用某張票，給一個「加入」按鈕。沒有就不顯示 */
  placeHint?: (dayIndex: number, item: ItineraryItem) => { text: string; onAdd: () => void } | undefined;
  /** 天數與複製（2026-12-01 Camilla 選 7 乙、8 甲）、加入的目標天（1 乙） */
  dayActions?: DayActions;
  /** 還沒排（v3.11，決定 45）：不算進比價，放在行程最上方（2026-12-02 Camilla 選甲） */
  unscheduled?: ItineraryItem[];
  itemActions?: ItemActions;
  /** 自訂項目價格前面的幣別符號（當地貨幣） */
  currencySymbol?: string;
  /** 自訂項目價格跟著「台幣／當地」切換；沒給就用當地貨幣 */
  customMoney?: CustomMoney;
  /** 門票價格與連結（2026-12-07） */
  ticketInfo?: Record<string, TicketInfo>;
  /** 金額格式：跟「台幣／當地」切換同一套 */
  formatPrice?: (n: number) => string;
  /** 照門票自己的貨幣格式化（多地區：首爾的門票在東京頁也要顯示 ₩，不是 ¥） */
  formatPriceIn?: (currency: string) => (n: number) => string;
}

/** price 是門票所在地區的貨幣（currency），沒換匯過的原價 */
export interface TicketInfo { price: number; currency?: string; mapsUrl: string; officialUrl?: string; sourceUrl?: string }
/** 門票價格、連結、金額格式往下傳到每個項目 */
const TicketInfoContext = createContext<{ info: Record<string, TicketInfo>; fmt: (n: number) => string; fmtIn?: (currency: string) => (n: number) => string }>({ info: {}, fmt: n => n.toLocaleString() });

/** 項目的 Google Maps 連結：門票用景點，地點用名稱＋地點 ID */
function useMapsUrl(item: ItineraryItem): string | undefined {
  const { info } = useContext(TicketInfoContext);
  if (item.type === "ticket") return info[item.refId]?.mapsUrl;
  if (item.type === "place") return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}${item.placeId ? `&query_place_id=${item.placeId}` : ""}`;
  return undefined;
}

/**
 * 項目名稱：跟左欄一樣，標題本身連 Google Maps、後面一個地標圖示（2026-12-07 Camilla：行程裡另外寫「地圖」跟左欄不一致）。
 * 2026-11-27 Camilla 選甲「同一個位置永遠代表同一件事」：標題＝地圖
 * 名稱太長就換行、不截成「…」（2026-12-08 Camilla：地點要顯示完整）：「纜車＋迷你纜車來回 (成人)」這種票種被截掉就分不出是哪張票
 */
function ItemTitle({ item, name }: { item: ItineraryItem; name: string }) {
  const maps = useMapsUrl(item);
  if (!maps) return <p className="text-base font-medium text-slate-900 break-words">{name}</p>;
  return (
    <a href={maps} target="_blank" rel="noopener noreferrer" title="在 Google Maps 開啟" onPointerDown={e => e.stopPropagation()}
      className="group/t flex min-w-0 items-center gap-1 text-base font-medium text-slate-900 hover:text-teal-700">
      <span className="min-w-0 break-words group-hover/t:underline">{name}</span>
      <MapPin className="w-3 h-3 shrink-0 text-slate-400 group-hover/t:text-teal-700" />
    </a>
  );
}

/** 官網、來源連結，跟左欄卡片一樣（2026-12-07 Camilla）；地圖改由標題連 */
function ItemLinks({ item }: { item: ItineraryItem }) {
  const { info } = useContext(TicketInfoContext);
  const t = item.type === "ticket" ? info[item.refId] : undefined;
  if (!t?.officialUrl && !t?.sourceUrl) return null;
  const cls = "inline-flex items-center gap-0.5 hover:underline";
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 text-xs" onPointerDown={e => e.stopPropagation()}>
      {t?.officialUrl && <a href={t.officialUrl} target="_blank" rel="noopener noreferrer" className={`${cls} text-sky-700`}>官網<ExternalLink className="w-2.5 h-2.5" /></a>}
      {t?.sourceUrl && <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer" className={`${cls} text-slate-500`}>來源<ExternalLink className="w-2.5 h-2.5" /></a>}
    </span>
  );
}

/** 貼上行程之後要用的操作（v3.11）：確認、換地點、排到某天、自訂項目 */
export interface ItemActions {
  onConfirm: (instanceId: string) => void;
  onPickCandidate: (instanceId: string, index: number) => void;
  onSchedule: (instanceId: string, dayIndex: number) => void;
  onRemoveUnscheduled: (instanceId: string) => void;
  onSetCustom: (instanceId: string, name: string, price: number | undefined) => void;
  onAddCustom: (dayIndex: number, name: string, price: number | undefined) => void;
}
/**
 * 自訂項目價格用哪個幣別輸入：跟「台幣／當地」切換連動（2026-12-07 Camilla）。
 * 一律存當地貨幣（比價引擎只算當地貨幣）；選台幣時照匯率換算顯示、輸入的台幣換回當地貨幣存
 */
export interface CustomMoney { symbol: string; toShown: (local: number) => number; fromShown: (shown: number) => number }
const SAME: Omit<CustomMoney, "symbol"> = { toShown: n => n, fromShown: n => n };
const ItemActionsContext = createContext<(ItemActions & { money: CustomMoney }) | undefined>(undefined);

/** 價格輸入：空白＝沒填（v3.11：不用 0，0 是免費） */
const parsePrice = (s: string) => { const n = Number(s.replace(/[,\s]/g, "")); return s.trim() && Number.isFinite(n) && n >= 0 ? Math.round(n) : undefined; };

/** 自訂項目的價格，就地改（看板第 3 張，2026-12-02 Camilla 選甲） */
function CustomPrice({ item }: { item: Extract<ItineraryItem, { type: "custom" }> }) {
  const ia = useContext(ItemActionsContext);
  const shown = (p: number | undefined) => (p === undefined || !ia ? "" : ia.money.toShown(p).toString());
  const [v, setV] = useState(shown(item.price));
  if (!ia) return null;
  const commit = () => {
    const typed = parsePrice(v);
    // 沒改數字就不存：台幣換回當地貨幣再換回台幣可能差 1 元，不要因為點一下就改掉原本的價格
    if (v === shown(item.price)) return;
    const p = typed === undefined ? undefined : ia.money.fromShown(typed);
    if (p !== item.price) ia.onSetCustom(item.instanceId, item.name, p);
  };
  return (
    <span className="inline-flex items-center gap-1" onPointerDown={e => e.stopPropagation()}>
      {ia.money.symbol}
      <input value={v} onChange={e => setV(e.target.value)} onBlur={commit} onKeyDown={e => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
        inputMode="numeric" placeholder="價格（選填）" aria-label={`${item.name} 的價格（選填）`}
        className="w-24 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-sm text-slate-700" />
      {item.price === undefined && <span className="text-xs text-slate-400">沒填不算進總額</span>}
    </span>
  );
}

/**
 * 自訂項目的表單：就地填名稱與價格（選填）（看板第 3 張，2026-12-02 Camilla 選甲）。
 * 打開的按鈕在天數標題列（2026-12-07 Camilla 選甲：原本放在每天最下面、交通那行上面，位置奇怪又不像按鈕）
 */
function AddCustomForm({ dayIndex, onClose }: { dayIndex: number; onClose: () => void }) {
  const ia = useContext(ItemActionsContext);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  if (!ia) return null;
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const typed = parsePrice(price);
    ia.onAddCustom(dayIndex, name.trim().slice(0, 100), typed === undefined ? undefined : ia.money.fromShown(typed));
    onClose();
  };
  return (
    <form onSubmit={add} onKeyDown={e => { if (e.key === "Escape") onClose(); }} className="ml-3 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 text-sm">
      <input autoFocus value={name} onChange={e => setName(e.target.value)} placeholder="自訂項目名稱，例如：一日團、租車" aria-label="自訂項目名稱" className="min-w-0 basis-full sm:basis-0 flex-1 rounded border border-slate-200 px-2 py-1" />
      <span className="inline-flex items-center gap-1">{ia.money.symbol}
        <input value={price} onChange={e => setPrice(e.target.value)} inputMode="numeric" placeholder="價格（選填）" aria-label="自訂項目價格（選填）" className="w-28 rounded border border-slate-200 px-2 py-1" />
      </span>
      <button className="rounded bg-slate-900 px-3 py-1 text-white disabled:opacity-40" disabled={!name.trim()}>加入</button>
      <button type="button" onClick={onClose} className="text-slate-500 hover:underline">取消</button>
    </form>
  );
}

/** 還沒排（v3.11）：放在行程最上方，用「排到第 N 天」移進去 */
function UnscheduledSection({ items, dayCount, ticketNames }: { items: ItineraryItem[]; dayCount: number; ticketNames?: Record<string, string> }) {
  const ia = useContext(ItemActionsContext);
  if (!items.length || !ia) return null;
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50/60 p-3 space-y-2">
      <p className="text-sm font-semibold text-slate-800">還沒排 <span className="font-normal text-slate-500">（{items.length} 個，不算進比價；排到某一天才算）</span></p>
      {items.map(item => (
        <div key={item.instanceId} className="flex flex-wrap items-center gap-2 rounded-md bg-white px-2 py-1.5 text-sm">
          <span className="min-w-0 flex-1 break-words text-slate-900">{itemName(item, ticketNames)}</span>
          {item.alternative && <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">備選</span>}
          <select value="" onChange={e => { if (e.target.value) ia.onSchedule(item.instanceId, Number(e.target.value)); }}
            className="rounded border border-slate-200 bg-white px-1 py-0.5 text-sm text-primary" aria-label={`把「${itemName(item, ticketNames)}」排到第幾天`}>
            <option value="" disabled>排到第幾天…</option>
            {Array.from({ length: dayCount }, (_, i) => i + 1).map(d => <option key={d} value={d}>第 {d} 天</option>)}
          </select>
          <button onClick={() => ia.onRemoveUnscheduled(item.instanceId)} className="text-slate-400 hover:text-red-500" aria-label={`刪除「${itemName(item, ticketNames)}」`}>
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

const itemName = (item: ItineraryItem, ticketNames?: Record<string, string>) =>
  item.type === "transport" ? "搭一趟車" : item.type === "ticket" ? (ticketNames?.[item.refId] ?? item.refId) : item.name;

export interface DayActions {
  onAddDay: () => void;
  onRemoveDay: (dayIndex: number) => void;
  onCopyItem: (fromDay: number, instanceId: string, toDay: number | "new") => void;
  /** 桌機按「加入」會加到這天；點天數標題切換 */
  targetDay?: number;
  onSelectTarget?: (dayIndex: number) => void;
  /** 把第 from 天移到第 to 天的位置（天數列的「⇅ 排序」用） */
  onMoveDay?: (from: number, to: number) => void;
}

/** 天數操作往下傳到每一天、每個項目，不用一層層加 props */
const DayActionsContext = createContext<DayActions & { dayCount: number } | undefined>(undefined);
/** 正在拖整天：每天都先收起來，只剩標題，才拖得動（2026-12-02 Camilla：天數展開時太長、很難拖） */
const DraggingDayContext = createContext(false);
/** 從左欄或別天拖進來時，要插在哪一天的第幾個位置（畫橘色插入線） */
const InsertAtContext = createContext<{ dayIndex: number; index: number } | undefined>(undefined);

/** 插入線：放開就插在這裡（2026-12-07 Camilla：拖進來看不出會插在哪兩個地點之間） */
function InsertLine() {
  return (
    // 高度 0、線疊在上面：出現時不推動下面的地點，不然地點一移動、插入位置又跟著變，會一直跳
    <div className="relative h-0" aria-hidden>
      <div className="pointer-events-none absolute inset-x-0 -top-1.5 z-10 ml-2 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
        <span className="h-0.5 flex-1 rounded bg-orange-500" />
        <span className="rounded bg-orange-500 px-1.5 text-xs text-white">放這裡</span>
      </div>
    </div>
  );
}

/** 手機左滑：現在滑開的是哪一個（同時只開一個） */
const SwipeContext = createContext<{ openId: string | null; setOpenId: (id: string | null) => void; demoId?: string | null; onDemoDone?: () => void }>({ openId: null, setOpenId: () => {} });
/** 手勢示範看過了就記在這個瀏覽器，不再出現 */
const GESTURE_DEMO_KEY = "pc-gesture-demo-seen";
/** 滑開後露出的寬度：複製、刪除兩顆，各 64px（手指好按的大小） */
const SWIPE_W = 128;

/** 哪幾天收起來：由整個行程記（照位置），排序、刪天時跟著那一天走，不留在原本的位置 */
/** 跟 workspace 的手機判斷同一個寬度（lg 以下） */
const NARROW_QUERY = "(max-width: 1023px)";
function subscribeNarrow(cb: () => void) {
  const m = window.matchMedia(NARROW_QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

const FoldContext = createContext<{ folded: (d: number) => boolean; toggle: (d: number) => void }>({ folded: () => false, toggle: () => {} });

/**
 * 停留時間：小時＋分鐘兩格（2026-12-01 Camilla 選甲：原本 7 個固定選項太僵硬）。
 * 0～12 小時、分鐘每 15 分一格；兩格都是 0 代表沒填（選填，決定 14）
 */
const STAY_HOURS = Array.from({ length: 13 }, (_, i) => i);
const STAY_MINUTES = [0, 15, 30, 45];

/** 一段路的一行摘要：最快走法的路線與時間 */
function legSummary(leg: LegInput): string {
  if (leg.status === "pending") return "交通時間更新中…";
  if (leg.status === "unavailable" || leg.options.length === 0) return "查不到大眾運輸，以一趟估算";
  // 估算走法（v3.29）：分鐘數是預設值，不寫出來，免得看起來像查到的
  if (leg.estimatedFrom === "access") return `依到達路線估算：${estimatedHow(leg)}・時間不準`;
  const fastest = [...leg.options].sort((a, b) => a.minutes - b.minutes)[0];
  const how = fastest.steps.length ? fastest.steps.map(s => s.lineName || s.operatorName).join(" → ") : "步行";
  const more = leg.options.length > 1 ? `・另有 ${leg.options.length - 1} 種走法` : "";
  return `${how}・${fastest.minutes} 分鐘${more}`;
}

/** 估算走法只有一種（lib/transport/access.ts）：寫出拼出來的線 */
function estimatedHow(leg: LegInput): string {
  const steps = leg.options[0]?.steps ?? [];
  return steps.length ? steps.map(s => s.lineName || s.operatorName).join(" → ") : "步行";
}

/** 路段兩端的名稱跟行程項目比對用：去掉結尾的括號說明（路段那邊也是這樣縮短的） */
const bare = (s: string) => s.replace(/\s*[（(].*[）)]\s*$/, "").trim();

/**
 * 把路段放到行程項目之間（2026-12-01 Camilla：統一列在最下面很難對照）。
 * 路段照順序走：每個項目前面放「到這裡」為止的路段；對不到名稱的（例如沒有座標的項目）留到最後，跟以前一樣
 */
function legsBeforeItems(items: ItineraryItem[], legs: LegInput[], ticketNames?: Record<string, string>) {
  const before: LegInput[][] = items.map(() => []);
  let next = 0;
  items.forEach((item, i) => {
    const name = item.type === "ticket" ? (ticketNames?.[item.refId] ?? "").split("　")[0] : item.type === "place" ? item.name : "";
    if (!name) return;
    const hit = legs.findIndex((l, k) => k >= next && bare(l.toName) === bare(name));
    if (hit < 0) return;
    before[i] = legs.slice(next, hit + 1);
    next = hit + 1;
  });
  return { before, after: legs.slice(next) };
}

/** 手機收合時的一行：只寫時間與第一段車（2026-12-07 Camilla 選甲：原本起訖＋走法在手機折成三行，比景點還搶眼） */
function legShort(leg: LegInput): string {
  if (leg.status === "pending") return "交通時間更新中…";
  if (leg.status === "unavailable" || leg.options.length === 0) return "以一趟估算";
  if (leg.estimatedFrom === "access") return `估算・${estimatedHow(leg)}`;
  const fastest = [...leg.options].sort((a, b) => a.minutes - b.minutes)[0];
  const names = fastest.steps.map(s => s.lineName || s.operatorName);
  const how = names.length === 0 ? "步行" : names.length === 1 ? names[0] : `${names[0]} 等 ${names.length} 段`;
  return `${fastest.minutes} 分鐘・${how}`;
}

/** 每種走法一行，展開後用 */
function legOptions(leg: LegInput): string[] {
  if (leg.status !== "ok" || leg.options.length === 0) return [];
  if (leg.estimatedFrom === "access") return [`${estimatedHow(leg)}・暫時查不到路線，依景點官網的到達路線估算，時間與轉車不準`];
  return [...leg.options].sort((a, b) => a.minutes - b.minutes)
    .map(o => `${o.steps.length ? o.steps.map(s => s.lineName || s.operatorName).join(" → ") : "步行"}・${o.minutes} 分鐘`);
}

/**
 * 兩個地點之間的交通。
 * - 桌機：一行寫出起訖與走法，跟原本列在最下面的寫法一樣（2026-12-01 Camilla：只寫走法看不出是哪一段）
 * - 手機：收成一行「72 分・JR 快速 等 3 段 ›」，點了才展開起訖站與每種走法（2026-12-07 Camilla 選甲）。
 *   起訖站就是上下兩個項目，收合時省掉不會看不懂
 */
const LegChoiceContext = createContext<{ viewOf: (leg: LegInput) => { key: string; view: LegView & { currency: string } } | undefined; onPick?: (key: string, option: number) => void }>({ viewOf: () => undefined });

/** 一種車一格：車種、分鐘數、票價、哪張通票能搭。wide＝有得選，畫成可以點的格子 */
function LegOptionRow({ o, on, view, onPick, boxed }: { o: LegOptionView; on: boolean; view: LegView & { currency: string }; onPick?: () => void; boxed: boolean }) {
  const { fmtIn, fmt } = useContext(TicketInfoContext);
  const money = fmtIn?.(view.currency) ?? fmt;
  const [names, setNames] = useState(false);
  const included = on && view.coveredBy.length > 0;
  const usable = [...o.covered, ...o.discounted];
  const chip = "inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs";
  const price = o.walk ? "不用錢" : included && view.paid !== undefined && o.fare !== undefined && view.paid < o.fare
    ? <><s className="mr-1 text-slate-400">{money(o.fare)}</s>{money(view.paid)}</>
    : included && view.paid !== undefined ? money(view.paid)
    : o.fare === undefined ? <span className="text-xs text-slate-500">票價查不到{on && view.paid !== undefined ? `，先估 ${money(view.paid)}` : ""}</span> : money(o.fare);
  return (
    <div className={cn("text-sm", boxed && "rounded-lg border px-2.5 py-1.5", boxed && (on ? "border-teal-600 bg-teal-50" : "border-slate-200 bg-white"))}>
      <button type="button" role={boxed ? "radio" : undefined} aria-checked={boxed ? on : undefined} disabled={!onPick} onClick={onPick}
        className="flex w-full items-start gap-2 text-left">
        {boxed && <span className={cn("mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2", on ? "border-4 border-teal-600 bg-white" : "border-slate-400")} />}
        <span className="min-w-0 flex-1 text-slate-800"><span className={boxed ? "font-medium" : ""}>{o.label}</span> <span className="whitespace-nowrap">{o.minutes} 分鐘</span></span>
        <span className="shrink-0 text-right text-slate-800" suppressHydrationWarning>{price}</span>
      </button>
      {!o.walk && (
        <div className={cn("mt-0.5 flex flex-wrap items-center gap-1 text-xs text-slate-500", boxed && "pl-[22px]")}>
          {included
            ? view.coveredBy.map(n => <span key={n} className={cn(chip, "bg-teal-700 text-white")}><Ticket className="h-3 w-3 shrink-0" />已含在 {n}</span>)
            : usable.length === 1
              ? <span className={cn(chip, "border border-teal-200 bg-teal-50 text-teal-800")}><Ticket className="h-3 w-3 shrink-0" />{usable[0]} {o.covered.length ? "可搭" : "有折扣"}</span>
              : usable.length > 1
                ? <button type="button" onClick={() => setNames(v => !v)} aria-expanded={names} className={cn(chip, "border border-teal-200 bg-teal-50 text-teal-800")}>
                    <Ticket className="h-3 w-3 shrink-0" />{usable.length} 種通票可搭{names ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                  </button>
                : o.uncertain.length > 0 ? <span>不確定通票能不能搭（{o.uncertain.join("、")}）</span> : <span>沒有通票可搭，要另外買票</span>}
          {names && !included && usable.length > 1 && <span className="basis-full text-slate-600">{[...o.covered, ...o.discounted.map(n => `${n}（有折扣）`)].join("、")}</span>}
          {o.note && <span className="basis-full">{o.note}</span>}
        </div>
      )}
    </div>
  );
}

/** 查好、也比過價的路段（規則 5.17）。時間差不多的走法只列搭的那種，其他收在「另有 N 種走法」 */
function LegChoice({ leg, id, view }: { leg: LegInput; id: string; view: LegView & { currency: string } }) {
  const { onPick } = useContext(LegChoiceContext);
  const [more, setMore] = useState(false);
  const all = view.options.length > 1 && (view.spread || more);
  // 快的排前面還是慢的排前面：照分鐘數，跟以前「最快」在第一個一樣
  const order = view.options.map((_, i) => i).sort((a, b) => view.options[a].minutes - view.options[b].minutes);
  const list = all ? order : [view.selected ?? order[0]];
  return (
    <div className="ml-0 pl-2 md:ml-2 lg:ml-6 md:pl-0 py-1">
      <p className="mb-1 flex items-start gap-1.5 text-sm text-slate-700"><Train className="w-3.5 h-3.5 mt-1 text-blue-400 shrink-0" />{leg.fromName} → {leg.toName}</p>
      <div className={cn("space-y-1", !all && "pl-5")} role={all ? "radiogroup" : undefined} aria-label={all ? `${leg.fromName} 到 ${leg.toName} 搭哪種車` : undefined}>
        {list.map(i => <LegOptionRow key={i} o={view.options[i]} on={i === view.selected} view={view} boxed={all} {...(all && onPick ? { onPick: () => onPick(id, i) } : {})} />)}
      </div>
      {view.options.length > 1 && !view.spread && (
        <button type="button" onClick={() => setMore(v => !v)} aria-expanded={more} className="mt-0.5 pl-5 text-xs text-slate-500 underline">
          {more ? "收起其他走法" : `另有 ${view.options.length - 1} 種走法`}
        </button>
      )}
    </div>
  );
}

function LegRow({ leg }: { leg: LegInput }) {
  const [open, setOpen] = useState(false);
  const found = useContext(LegChoiceContext).viewOf(leg);
  // 剛重查完、比價還沒跟上時，走法數量會對不上，先照舊的寫法顯示
  if (found && leg.status === "ok" && found.view.options.length === leg.options.length) return <LegChoice leg={leg} id={found.key} view={found.view} />;
  // 開車的路段（決定 51）：沒查路線，只寫自駕、不算車資
  if (leg.drive) {
    return (
      <div className="ml-0 pl-2 md:ml-2 lg:ml-6 md:pl-0 flex items-start gap-1.5 py-1 text-sm text-orange-700">
        <Car className="w-3.5 h-3.5 mt-1 shrink-0" />
        <span><span className="hidden md:inline">{leg.fromName} → {leg.toName}　</span>自駕・不算車資</span>
      </div>
    );
  }
  const icon = leg.status === "pending"
    ? <Loader2 className="w-3.5 h-3.5 mt-1 animate-spin shrink-0" />
    : <Train className="w-3.5 h-3.5 mt-1 text-blue-400 shrink-0" />;
  const unavailable = leg.status === "unavailable" || (leg.status === "ok" && leg.options.length === 0);
  return (
    <>
      <div className="hidden md:flex ml-2 lg:ml-6 items-start gap-1.5 py-1 text-sm text-slate-500">
        {icon}
        <span><span className="text-slate-700">{leg.fromName} → {leg.toName}</span>　{legSummary(leg)}</span>
      </div>
      <div className="md:hidden pl-2 py-0.5 text-sm text-slate-500">
        <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}
          className="flex w-full items-start gap-1.5 py-0.5 text-left" disabled={leg.status === "pending"}>
          {icon}
          <span className="min-w-0 truncate">{legShort(leg)}</span>
          {leg.status !== "pending" && (open ? <ChevronUp className="w-3.5 h-3.5 mt-1 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 mt-1 shrink-0" />)}
        </button>
        {open && (
          <div className="mt-0.5 mb-1 rounded-lg border border-slate-200/70 bg-white px-2.5 py-1.5 text-xs leading-relaxed">
            <p className="text-slate-700">{leg.fromName} → {leg.toName}</p>
            {unavailable
              ? <p>查不到大眾運輸，車資以一趟估算</p>
              : legOptions(leg).map((t, i) => <p key={i}>{i === 0 ? "最快：" : ""}{t}</p>)}
          </div>
        )}
      </div>
    </>
  );
}

/**
 * 自駕的那天：在哪取車、在哪還車（決定 51，2026-12-08 Camilla 選甲，並補「早上搭車、下午才租車」與還車）。
 * 取車前、還車後照算大眾運輸，中間算開車。都不選＝整天開車
 */
function DriveRow({ day, names, onChange }: { day: ItineraryDay; names: { id: string; name: string }[]; onChange: (d: ItineraryDay["drive"]) => void }) {
  const drive = day.drive ?? {};
  // 選的項目被刪了：當作沒選（跟 legs.ts 一樣），選單顯示預設
  const pick = names.some(n => n.id === drive.pickUp) ? drive.pickUp : "";
  const drop = names.some(n => n.id === drive.dropOff) ? drive.dropOff : "";
  const set = (k: "pickUp" | "dropOff", v: string) => onChange({ ...drive, [k]: v || undefined });
  const cls = "max-w-[11rem] truncate rounded border border-orange-300 bg-white px-1 py-0.5 text-orange-800";
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pl-2 lg:pl-3 text-sm text-orange-800">
      <span className="inline-flex items-center gap-1">
        <Car className="w-3.5 h-3.5" />在
        <select value={pick} onChange={e => set("pickUp", e.target.value)} className={cls} aria-label={`第 ${day.dayIndex} 天在哪裡取車`}>
          <option value="">出發地（一出發就開車）</option>
          {names.map(n => <option key={n.id} value={n.id}>{n.name}</option>)}
        </select>
        取車
      </span>
      <span className="inline-flex items-center gap-1">
        在
        <select value={drop} onChange={e => set("dropOff", e.target.value)} className={cls} aria-label={`第 ${day.dayIndex} 天在哪裡還車`}>
          <option value="">結束地（開到最後）</option>
          {names.map(n => <option key={n.id} value={n.id}>{n.name}</option>)}
        </select>
        還車
      </span>
    </div>
  );
}

const WEEKDAYS = ["日", "一", "二", "三", "四", "五", "六"];

/** 第 N 天的日期文字，例如「10/30（六）」。用 UTC 計算，避免時區讓日期差一天 */
function dayLabel(startDate: string | undefined, dayIndex: number): string | null {
  if (!startDate) return null;
  const [y, m, d] = startDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + dayIndex - 1));
  return `${date.getUTCMonth() + 1}/${date.getUTCDate()}（${WEEKDAYS[date.getUTCDay()]}）`;
}

// 1. Sortable Item Component
function SortableItineraryItem({ item, dayIndex, onRemove, ticketNames, onSetStayMinutes, placeHint }: { item: ItineraryItem, dayIndex: number, onRemove?: (d: number, id: string) => void, ticketNames?: Record<string, string>, onSetStayMinutes?: (d: number, id: string, m: number) => void, placeHint?: (d: number, item: ItineraryItem) => { text: string; onAdd: () => void } | undefined }) {
  const hint = item.type === "place" && !item.pending ? placeHint?.(dayIndex, item) : undefined;
  const actions = useContext(DayActionsContext);
  const ia = useContext(ItemActionsContext);
  const tinfo = useContext(TicketInfoContext);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
      id: item.instanceId!, // We ensured instanceId exists now
      data: {
          type: "itinerary-item",
          item,
          dayIndex
      }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 99 : undefined,
  };

  const renderItemIcon = (type: ItineraryItem["type"]) => {
    switch (type) {
      case "transport": return <Train className="w-4 h-4 text-blue-500" />;
      // 門票用票券圖示、地點用地標（2026-12-01 Camilla：原本兩個反了，地標應該代表地點）
      case "ticket": return <Ticket className="w-4 h-4 text-orange-500" />;
      case "place": return <MapPin className="w-4 h-4 text-slate-500" />;
      default: return <div className="w-2 h-2 rounded-full bg-slate-400" />;
    }
  };

  // 手機左滑（2026-12-07 Camilla 選乙）：平常只露名稱，往左滑才出現「複製／刪除」。
  // 一次只開一個：打開別的就把這個收回去，免得畫面上好幾列都滑開
  const swipe = useContext(SwipeContext);
  const isOpen = swipe.openId === item.instanceId;
  const [dx, setDx] = useState<number | null>(null);
  const touch = useRef<{ x: number; y: number; base: number; dir?: "h" | "v" } | null>(null);
  const shown = dx ?? (isOpen ? -SWIPE_W : 0);
  const [staySheet, setStaySheet] = useState(false);
  // 手勢示範（2026-12-07 Camilla 選乙）：左滑和長按 ⋮⋮ 都是看不出來的手勢。
  // 第一次看到行程時，第一張卡自己滑開一半露出「複製／刪除」再收回，接著 ⋮⋮ 旁冒泡泡「按住拖曳換順序」。
  // 不用常駐文字：示範一次比讀一行字好記，示範完畫面就乾淨（手機要省空間）。
  // 等這張卡真的出現在畫面上才演：行程分頁沒打開時演了也沒人看到
  const rowRef = useRef<HTMLDivElement | null>(null);
  const [demo, setDemo] = useState<"open" | "bubble" | null>(null);
  const isDemo = swipe.demoId === item.instanceId;
  const onDemoDone = swipe.onDemoDone;
  useEffect(() => {
    if (!isDemo || !rowRef.current) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      onDemoDone?.();
      timers.push(setTimeout(() => setDemo("open"), 500));
      timers.push(setTimeout(() => setDemo(null), 1500));
      timers.push(setTimeout(() => setDemo("bubble"), 1900));
      timers.push(setTimeout(() => setDemo(null), 5400));
    }, { threshold: 1 });
    io.observe(rowRef.current);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, [isDemo, onDemoDone]);
  const shownWithDemo = demo === "open" ? -SWIPE_W : shown;
  const swipeHandlers = {
    onTouchStart: (e: React.TouchEvent) => {
      // 使用者自己動手了，泡泡就收掉，不擋字
      setDemo(null);
      // 桌機寬度不用滑：複製、刪除本來就在右邊
      if (window.innerWidth >= 1024) return;
      const t = e.touches[0];
      touch.current = { x: t.clientX, y: t.clientY, base: isOpen ? -SWIPE_W : 0 };
    },
    onTouchMove: (e: React.TouchEvent) => {
      const s = touch.current;
      if (!s) return;
      const t = e.touches[0];
      const ddx = t.clientX - s.x, ddy = t.clientY - s.y;
      // 先判斷手指往哪個方向走：上下就交給捲動，左右才算滑開，不然捲行程時會一直誤開
      if (!s.dir) {
        if (Math.abs(ddx) > 8 && Math.abs(ddx) > Math.abs(ddy)) s.dir = "h";
        else if (Math.abs(ddy) > 8) s.dir = "v";
      }
      if (s.dir === "h") setDx(Math.max(-SWIPE_W, Math.min(0, s.base + ddx)));
    },
    onTouchEnd: () => {
      const s = touch.current;
      touch.current = null;
      if (s?.dir === "h" && dx !== null) swipe.setOpenId(dx < -SWIPE_W / 2 ? item.instanceId : null);
      setDx(null);
    },
    // 滑開時點這列：先收回，不要順便點到名稱上的地圖連結
    onClickCapture: (e: React.MouseEvent) => {
      if (isOpen) { e.preventDefault(); e.stopPropagation(); swipe.setOpenId(null); }
    },
  };

  const total = item.type !== "transport" ? item.stayMinutes ?? 0 : 0;
  const h = Math.floor(total / 60);
  // 舊資料可能不是 15 的倍數，四捨五入到最近的一格顯示
  const m = Math.min(45, Math.round((total % 60) / 15) * 15);
  const selectCls = "text-xs text-slate-600 bg-transparent border border-slate-200 rounded px-1 py-0.5";
  const stay = item.type !== "transport" && onSetStayMinutes ? (
    <span className={`inline-flex items-center gap-1 text-xs whitespace-nowrap ${total ? "text-slate-600" : "text-slate-400"}`} onPointerDown={e => e.stopPropagation()}>
      停留
      <select value={h} onChange={e => onSetStayMinutes(dayIndex, item.instanceId, Number(e.target.value) * 60 + m)} className={selectCls} aria-label="停留幾小時（選填）">
        {STAY_HOURS.map(x => <option key={x} value={x}>{x}</option>)}
      </select>
      小時
      <select value={m} onChange={e => onSetStayMinutes(dayIndex, item.instanceId, h * 60 + Number(e.target.value))} className={selectCls} aria-label="停留幾分鐘（選填）">
        {STAY_MINUTES.map(x => <option key={x} value={x}>{x}</option>)}
      </select>
      分鐘
    </span>
  ) : null;

  return (
    <div
      ref={el => { setNodeRef(el); rowRef.current = el; }}
      id={`item-${item.instanceId}`}
      style={style}
      className="relative lg:ml-2 overflow-hidden rounded-lg"
    >
      {/* 滑開後露出的按鈕（只有手機）。沒滑開就不畫，免得從半透明的卡片底下透出來 */}
      {shownWithDemo < 0 && actions && (
        <div className="absolute inset-y-0 right-0 flex lg:hidden" style={{ width: SWIPE_W }}>
          <label className="relative flex flex-1 flex-col items-center justify-center gap-0.5 bg-slate-200 text-xs text-slate-700">
            <Copy className="w-4 h-4" />
            複製
            {/* 用原生選單選第幾天：手機上會跳系統的滾輪，天數再多也好選 */}
            <select
              value=""
              onChange={e => { const v = e.target.value; if (v) { actions.onCopyItem(dayIndex, item.instanceId, v === "new" ? "new" : Number(v)); swipe.setOpenId(null); } }}
              className="absolute inset-0 opacity-0"
              aria-label="複製到第幾天"
            >
              <option value="" disabled>複製到…</option>
              {Array.from({ length: actions.dayCount }, (_, i) => i + 1).map(d => (
                <option key={d} value={d}>第 {d} 天{d === dayIndex ? "（同一天）" : ""}</option>
              ))}
              <option value="new">新的一天</option>
            </select>
          </label>
          <button
            onClick={() => { swipe.setOpenId(null); onRemove?.(dayIndex, item.instanceId); }}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 bg-red-500 text-xs text-white"
          >
            <Trash2 className="w-4 h-4" />
            刪除
          </button>
        </div>
      )}
    <div
      {...swipeHandlers}
      // 只對顏色做轉場：transition-all 會連 transform 一起轉場，跟拖曳函式庫自己的位移動畫打架，拖起來一頓一頓的。
      // 手機底色要不透明，滑開時才蓋得住後面的按鈕；touch-action: pan-y 讓左右滑交給我們、上下照樣捲動
      style={{ transform: shownWithDemo ? `translateX(${shownWithDemo}px)` : undefined, transition: dx === null ? `transform ${isDemo ? 300 : 150}ms ease-out` : undefined, touchAction: "pan-y" }}
      className={`group relative flex items-center gap-2 lg:gap-3 p-2 rounded-lg border transition-colors
        ${isDragging ? "bg-blue-50 border-blue-200" : item.pending ? "bg-amber-50 border-amber-300" : "bg-white border-slate-200/70 lg:bg-slate-50/50 lg:border-transparent hover:bg-white hover:border-slate-100/50 hover:shadow-sm"}`}
    >
      {/* 拖曳把手：桌機按住就拖；手機要長按（TouchSensor 的 delay），不然一碰就搶走捲動 */}
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-2 -m-1 lg:p-1 lg:m-0 lg:-ml-1 text-slate-300 hover:text-slate-500 transition-colors" style={{ touchAction: "manipulation" }} aria-label="按住拖曳排序">
         <GripVertical className="w-4 h-4" />
      </div>
      {demo === "bubble" && (
        <span className="pointer-events-none absolute left-9 top-1/2 z-10 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs text-white shadow lg:hidden">
          <span className="absolute -left-1 top-1/2 -translate-y-1/2 border-y-4 border-r-4 border-y-transparent border-r-slate-900" />
          按住 <GripVertical className="inline w-3 h-3 -mt-0.5" /> 拖曳換順序
        </span>
      )}

      {/* 手機省下圖示的寬度給名稱（以前名稱常被切成「五稜郭塔 …」）；門票、地點看下一行的「門票 ¥…」「未查價」就分得出來 */}
      <div className="hidden lg:flex w-8 h-8 rounded-full bg-white border border-slate-100 items-center justify-center shrink-0 shadow-sm">
        {renderItemIcon(item.type)}
      </div>
      
      <div className="flex-1 min-w-0">
        <ItemTitle item={item} name={itemName(item, ticketNames)} />
        {item.pending ? (
          // 待確認（v3.11）：就地標黃，確認前不算進比價（2026-12-02 Camilla 選甲）
          <div className="text-sm text-amber-900" onPointerDown={e => e.stopPropagation()}>
            <p>要你確認，確認前不算進比價{item.pending.note ? `：${item.pending.note}` : ""}</p>
            {ia && (
              <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                <button onClick={() => ia.onConfirm(item.instanceId)} className="font-medium underline hover:text-amber-950">對，是這裡</button>
                {item.pending.candidates?.map((c, k) => (
                  <button key={k} onClick={() => ia.onPickCandidate(item.instanceId, k)} className="underline hover:text-amber-950">換成「{c.name}」</button>
                ))}
                {item.type === "place" && item.placeId && (
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.name)}&query_place_id=${item.placeId}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-teal-700 hover:underline">
                    看地圖 <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </p>
            )}
          </div>
        ) : (
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
          {/* 自訂項目只留價格框，不再寫「自己輸入」；門票寫出價格（2026-12-07 Camilla 同意建議） */}
          {item.type === 'transport' ? '交通（以趟數估算）'
            : item.type === 'custom' ? (ia ? <CustomPrice key={ia.money.symbol} item={item} /> : null)
            : item.type === 'ticket' ? <span>門票 {tinfo.info[item.refId] ? (tinfo.fmtIn && tinfo.info[item.refId].currency ? tinfo.fmtIn(tinfo.info[item.refId].currency!) : tinfo.fmt)(tinfo.info[item.refId].price) : ""}</span>
            : item.reason === 'area' ? '區域，沒有門票'
            : item.reason === 'other_region' ? `不在這次比價的地區${item.regionName ? `（${item.regionName}）` : ''}，不算進比價`
            // 沒有門票資料的地點：以前每個都寫一整行「價格未查，不影響比價結果」，又煩又佔空間（2026-12-07 Camilla），改成小標籤，滑過看原因
            : <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-500" title="沒有這裡的門票資料，不算進比價">未查價</span>}
          <ItemLinks item={item} />
        </p>
        )}
        {/* 貼上的原文跟顯示的名稱不一樣時，寫出原文，才對得起來（v3.11 pastedText） */}
        {item.pastedText && item.type !== "custom" && <p className="text-xs text-slate-400 truncate">原文：{item.pastedText}</p>}
        {/* 手機：停留時間只寫一行字，點了從下面跳出選單（2026-12-07 Camilla 選乙）。以前兩個下拉選單一直攤著，一個地點佔四分之一個螢幕 */}
        {stay && (
          <button
            onClick={() => setStaySheet(true)}
            onPointerDown={e => e.stopPropagation()}
            className={`lg:hidden mt-0.5 text-xs underline decoration-dotted underline-offset-2 ${total ? "text-slate-600" : "text-slate-400"}`}
          >
            {total ? `停留 ${stayText(total)}` : "＋ 停留多久"}
          </button>
        )}
        {staySheet && onSetStayMinutes && createPortal(
          <StaySheet
            name={itemName(item, ticketNames)}
            minutes={total}
            onPick={min => onSetStayMinutes(dayIndex, item.instanceId, min)}
            onClose={() => setStaySheet(false)}
          />,
          document.body,
        )}
        {hint && (
          <p className="text-xs text-teal-700">
            {hint.text}
            <button onClick={hint.onAdd} onPointerDown={e => e.stopPropagation()} className="ml-1 underline hover:text-teal-900">加入這張票</button>
          </p>
        )}
        {stay && <div className="mt-1 hidden lg:block xl:hidden">{stay}</div>}
      </div>

      {/* 停留時間：選填。填了才一路推算每段幾點出發。寬桌機（1280px 以上）放右邊；手機放在名稱下面，不擠壓名稱。
          1024～1279px 放右邊會把名稱擠到只剩一兩個字寬、斷成四五行（名稱改成顯示完整後更明顯，2026-12-08），所以這段寬度改放名稱下面 */}
      {stay && <div className="hidden xl:block">{stay}</div>}

      {/* 複製、刪除兩顆鍵包在一起、貼齊右邊（2026-12-08 Camilla：不要擠到名稱）：兩顆之間不留空隙。
          一律左右並排，試過窄桌機上下疊，她覺得奇怪；放不下時讓名稱換行。手機不顯示，改成往左滑才出現 */}
      <div className="hidden lg:flex shrink-0 -mr-1">
      {/* 複製到某一天（2026-12-01 Camilla 選甲）。用下拉選單：天數再多也只是選單變長，不會擠 */}
      {actions && (
        // 手機不顯示：改成往左滑才出現
        <label className="relative shrink-0 hidden lg:inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:opacity-0 lg:group-hover:opacity-100 focus-within:opacity-100 transition-opacity" title="複製到…" onPointerDown={e => e.stopPropagation()}>
          <Copy className="w-4 h-4" />
          <select
            value=""
            onChange={e => { const v = e.target.value; if (v) actions.onCopyItem(dayIndex, item.instanceId, v === "new" ? "new" : Number(v)); }}
            className="absolute inset-0 cursor-pointer opacity-0"
            aria-label="複製到第幾天"
          >
            <option value="" disabled>複製到…</option>
            {Array.from({ length: actions.dayCount }, (_, i) => i + 1).map(d => (
              <option key={d} value={d}>第 {d} 天{d === dayIndex ? "（同一天）" : ""}</option>
            ))}
            <option value="new">新的一天</option>
          </select>
        </label>
      )}

      <Button
        variant="ghost"
        size="icon"
        className="hidden lg:inline-flex h-7 w-7 shrink-0 text-slate-400 hover:text-red-500 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity"
        onClick={(e) => {
             e.stopPropagation(); // prevent drag
             onRemove?.(dayIndex, item.instanceId!)
        }}
        aria-label="從行程刪除"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
      </div>
    </div>
    </div>
  );
}

/** 「1 小時 30 分鐘」「45 分鐘」。時間一律寫完整的「分鐘」（2026-12-30 Camilla） */
function stayText(min: number): string {
  const h = Math.floor(min / 60), m = min % 60;
  return [h ? `${h} 小時` : "", m ? `${m} 分鐘` : ""].filter(Boolean).join(" ");
}

/** 常用的停留時間：一點就好，不用轉兩個選單；其他長度再用下面的小時、分鐘 */
const STAY_QUICK = [30, 60, 90, 120, 180, 240];

/** 手機的停留時間選單：從畫面下面跳出來（跟「加到第幾天」同一種樣子） */
function StaySheet({ name, minutes, onPick, onClose }: { name: string; minutes: number; onPick: (m: number) => void; onClose: () => void }) {
  const h = Math.floor(minutes / 60);
  const m = Math.min(45, Math.round((minutes % 60) / 15) * 15);
  const chip = (on: boolean) => `rounded-lg border px-3 py-2 text-sm ${on ? "border-teal-600 bg-teal-50 text-teal-800 font-medium" : "border-slate-200 text-slate-700"}`;
  return (
    <div className="lg:hidden fixed inset-0 z-50 flex items-end bg-black/30" onClick={onClose}>
      <div className="w-full rounded-t-2xl bg-white p-4 pb-6 space-y-3" onClick={e => e.stopPropagation()}>
        <p className="font-medium text-slate-900">「{name}」停留多久？<span className="ml-1 text-xs font-normal text-slate-400">選填，填了才推算幾點出發</span></p>
        <div className="grid grid-cols-3 gap-2">
          {STAY_QUICK.map(q => (
            <button key={q} onClick={() => { onPick(q); onClose(); }} className={chip(minutes === q)}>{stayText(q)}</button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-sm text-slate-600">
          其他
          <select value={h} onChange={e => onPick(Number(e.target.value) * 60 + m)} className="rounded border border-slate-200 px-2 py-1" aria-label="停留幾小時">
            {STAY_HOURS.map(x => <option key={x} value={x}>{x}</option>)}
          </select>
          小時
          <select value={m} onChange={e => onPick(h * 60 + Number(e.target.value))} className="rounded border border-slate-200 px-2 py-1" aria-label="停留幾分鐘">
            {STAY_MINUTES.map(x => <option key={x} value={x}>{x}</option>)}
          </select>
          分鐘
        </div>
        <div className="flex gap-2 pt-1">
          {minutes > 0 && <button onClick={() => { onPick(0); onClose(); }} className="flex-1 rounded-lg py-2 text-sm text-slate-500">清除</button>}
          <button onClick={onClose} className="flex-1 rounded-lg bg-slate-900 py-2 text-sm text-white">完成</button>
        </div>
      </div>
    </div>
  );
}

// 2. Droppable + Sortable Lane
function DayLane({ day, onRemoveItem, startDate, ticketNames, legs, lodgingName, lastNightName, lodgingCity, lodgingLocated, inheritedLodging, onSetLodging, onSetStartTime, onSetDrive, onSetStayMinutes, placeHint, hubs = [], onSetEndpoint }: {
    day: ItineraryDay,
    onRemoveItem?: (d: number, id: string) => void,
    startDate?: string,
    ticketNames?: Record<string, string>,
    legs: LegInput[],
    /** 實際住宿（含沿用前一晚） */
    lodgingName?: string,
    /** 前一晚實際住宿：沒選出發地時從這裡出發（跟 legs.ts 同一套） */
    lastNightName?: string,
    /** 住宿經 Geocoding 判斷出來的城市 */
    lodgingCity?: string,
    /** 住宿有沒有轉成座標 */
    lodgingLocated: boolean,
    /** 這晚沒填、沿用前一晚時為 true */
    inheritedLodging: boolean,
    hubs?: Hub[],
    onSetEndpoint?: (d: number, which: "startFrom" | "endAt", value: DayEndpoint | undefined) => void,
    onSetLodging?: (d: number, l: PickedLodging | undefined) => void,
    onSetStartTime?: (d: number, time: string) => void,
    onSetDrive?: (d: number, drive: ItineraryDay["drive"]) => void,
    onSetStayMinutes?: (d: number, id: string, m: number) => void,
    placeHint?: (d: number, item: ItineraryItem) => { text: string; onAdd: () => void } | undefined,
}) {
    const placed = legsBeforeItems(day.items, legs, ticketNames);
    // 沒選起訖點時實際用的是哪裡，直接寫出名稱（以前只寫「前一晚住宿」，看不出是哪裡）。
    // 跟 legs.ts 同一套：出發＝前一晚住宿，第一天沒有前一晚就用今晚住宿；都沒有就從第一個地點開始（決定 44）
    const startLabel = lastNightName ? `昨晚：${lastNightName}` : lodgingName ? `今晚住宿：${lodgingName}` : "第一個地點";
    // 結尾的住宿名稱就寫在選單旁邊（今晚住），選單不重複寫名稱
    const endLabel = lodgingName ? "今晚住宿" : "最後一個地點";
    const { setNodeRef, isOver } = useDroppable({
        id: `day-${day.dayIndex}`, // Droppable ID for receiving new items
        data: { dayIndex: day.dayIndex, type: 'day-lane' }
    });
    const actions = useContext(DayActionsContext);
    const ia = useContext(ItemActionsContext);
    const insertAt = useContext(InsertAtContext);
    const [adding, setAdding] = useState(false);
    // 整天可以拖曳排序（2026-12-01 Camilla 選乙），抓的是天數標題左邊的把手
    // 拆開取用而不是 sortable.xxx（setNodeRef 改名 setSortRef，跟上面放下區的 setNodeRef 分開）：整包物件裡有 setNodeRef，lint（React Compiler 規則）會把整包當成 ref，
    // 在畫面上讀 transform、attributes 就報「render 時讀 ref」。拆開後每個值各自判斷，跟原本讀的是同樣的東西，行為不變
    const { setNodeRef: setSortRef, transform, transition, isDragging, attributes, listeners } = useSortable({ id: `daysort-${day.dayIndex}`, data: { type: "day", dayIndex: day.dayIndex } });
    const isTarget = actions?.targetDay === day.dayIndex;
    // 每天可以收合（2026-12-02 Camilla）；拖整天時全部暫時收起
    const fold = useContext(FoldContext);
    const draggingDay = useContext(DraggingDayContext);
    const collapsed = fold.folded(day.dayIndex) || draggingDay;
    const itemNames = day.items.flatMap(i => i.type === "ticket" ? [(ticketNames?.[i.refId] ?? "門票").split("　")[0]] : i.type === "transport" ? [] : [i.name]);
    // 取車、還車可以選的項目（決定 51）：這天的每個項目，用名稱顯示
    const driveChoices = day.items.flatMap(i => i.type === "transport" ? [] : [{
      id: i.instanceId!,
      name: i.type === "ticket" ? (ticketNames?.[i.refId] ?? "門票").split("　")[0] : i.name,
    }]);
    const removeDay = () => {
        if (!actions) return;
        if (day.items.length && !window.confirm(`刪除第 ${day.dayIndex} 天？這天的 ${day.items.length} 個地點也會一起刪掉`)) return;
        actions.onRemoveDay(day.dayIndex);
    };

    return (
        <div ref={setSortRef} id={`day-${day.dayIndex}`} data-day={day.dayIndex} style={{ transform: CSS.Translate.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }} className="space-y-2 scroll-mt-2">
             {/* Day Header */}
            <div className={`group/day flex items-center gap-2 py-2 pl-2 pr-0 lg:p-2 rounded-t transition-colors ${isOver ? "bg-orange-50/50" : ""}`}>
                {actions && (
                  <span {...attributes} {...listeners} className="hidden lg:inline-flex cursor-grab active:cursor-grabbing text-slate-300 hover:text-slate-500" aria-label={`拖曳第 ${day.dayIndex} 天調整順序`}>
                    <GripVertical className="w-4 h-4" />
                  </span>
                )}
                {/* 點天數標題：桌機按「加入」就加到這天（2026-12-01 Camilla 選乙）。
                    手機原本試過長按這裡拖整天，看不出能拖（2026-12-07 Camilla），改成天數列的「⇅ 排序」 */}
                <button
                  onClick={() => actions?.onSelectTarget?.(day.dayIndex)}
                  className={`text-sm font-bold px-2 py-1 rounded shadow-sm ${isTarget ? "bg-orange-500 text-white ring-2 ring-orange-200" : "bg-slate-900 text-white hover:bg-slate-700"}`}
                  title={isTarget ? "按「加入」的地點會加到這天" : "點一下，之後按「加入」就加到這天"}
                >
                DAY {day.dayIndex}
                </button>
                {dayLabel(startDate, day.dayIndex) && (
                    <span className="text-sm text-slate-500">{dayLabel(startDate, day.dayIndex)}</span>
                )}
                {/* 提示放在日期後面：會出現、消失的字不推動日期（2026-12-07 Camilla） */}
                {isTarget && actions?.onSelectTarget && <span className="hidden lg:inline text-xs text-orange-700">加入的地點會放這天</span>}
                <Separator className="flex-1" />
                {/* 這天自駕（決定 51，2026-12-08 Camilla 選甲）：開了，開車的路段不查大眾運輸、不算車資 */}
                {onSetDrive && (
                  <button onClick={() => onSetDrive(day.dayIndex, day.drive ? undefined : {})} aria-pressed={!!day.drive}
                    title={day.drive ? "這天有開車：開車的路段不算車資。點一下關掉" : "這天租車自駕？點一下打開，開車的路段就不算電車公車的車資"}
                    className={`inline-flex shrink-0 items-center gap-0.5 rounded-md border px-2 py-0.5 text-xs ${day.drive ? "border-orange-300 bg-orange-50 text-orange-700" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"}`}>
                    <Car className="w-3 h-3" />{day.drive ? "自駕中" : "自駕"}
                  </button>
                )}
                {ia && (
                  <button onClick={() => { setAdding(true); if (collapsed) fold.toggle(day.dayIndex); }}
                    className="inline-flex shrink-0 items-center gap-0.5 rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600 hover:border-slate-400 hover:text-slate-900">
                    <Plus className="w-3 h-3" />自訂項目
                  </button>
                )}
                {actions && actions.dayCount > 1 && (
                  // 一直顯示，不用滑過才出現（2026-12-07 Camilla：太隱藏，手機也沒有滑過）
                  <button onClick={removeDay} className="text-slate-300 hover:text-red-500" aria-label={`刪除第 ${day.dayIndex} 天`} title="刪除這天">
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                {/* 收合放最右邊（2026-12-02 Camilla：左邊已經有把手與天數，太雜）。
                    手機不給收合（2026-12-07 Camilla：緊貼刪除鍵，很容易按到刪除；手機有天數跳轉列，不需要收） */}
                <button onClick={() => fold.toggle(day.dayIndex)} className="hidden lg:inline-flex text-slate-400 hover:text-slate-700" aria-expanded={!collapsed} aria-label={collapsed ? `展開第 ${day.dayIndex} 天` : `收起第 ${day.dayIndex} 天`}>
                  {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                </button>
            </div>

            {collapsed ? (
              // 收起來時只留一行摘要；還是可以把地點拖進來
              <div ref={setNodeRef} className={`ml-3 rounded-lg border-l-2 pl-3 py-1.5 text-sm text-slate-500 truncate ${isOver ? "border-orange-200 bg-orange-50/40" : "border-slate-100"}`}>
                {lodgingName && <span className="text-slate-600">住 {lodgingName}・</span>}
                {itemNames.length ? `${itemNames.length} 個地點：${itemNames.join("、")}` : "還沒有地點"}
              </div>
            ) : (<>
            {/* 每天開頭：從哪裡、幾點出發（2026-12-07 Camilla 選甲：照一天的時間順序，開頭寫昨晚、結尾寫今晚）。
                以前今晚住宿擺在開頭、旁邊寫「出發」，貼上行程時「住函館車站附近」看起來就像從函館站出發 */}
            {(onSetEndpoint || onSetStartTime) && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pl-2 lg:pl-3 text-sm text-slate-600">
                {onSetEndpoint && (
                  <span className="inline-flex items-center gap-1">
                    從
                    <EndpointSelect
                      value={day.startFrom}
                      hubs={hubs}
                      emptyLabel={startLabel}
                      ariaLabel={`第 ${day.dayIndex} 天出發地`}
                      onChange={v => onSetEndpoint(day.dayIndex, "startFrom", v)}
                    />
                    出發
                  </span>
                )}
                {onSetStartTime && (
                  <input
                    type="time"
                    value={day.startTime ?? "09:00"}
                    onChange={e => onSetStartTime(day.dayIndex, e.target.value)}
                    className="rounded border border-slate-200 bg-white px-1 py-0.5"
                    aria-label={`第 ${day.dayIndex} 天出發時間`}
                  />
                )}
              </div>
            )}

            {onSetDrive && day.drive && (
              <DriveRow day={day} names={driveChoices} onChange={d => onSetDrive(day.dayIndex, d)} />
            )}

             {/* Day Items List (Sortable Context) */}
            <div 
                ref={setNodeRef} 
                // 手機拿掉左邊時間軸的縮排（2026-12-07 Camilla：整體偏右、交通列對不齊）：天數標題、出發、交通、地點、結束都從同一條左邊開始
                className={`space-y-2 lg:pl-2 lg:border-l-2 lg:ml-3 min-h-[50px] transition-colors rounded-r-lg ${isOver ? "border-orange-200 bg-orange-50/10" : "border-slate-100"}`}
            >
                <SortableContext 
                    id={`sortable-day-${day.dayIndex}`} // Context ID
                    items={day.items.map(i => i.instanceId!)} 
                    strategy={verticalListSortingStrategy}
                >
                    {insertAt?.dayIndex === day.dayIndex && day.items.length === 0 ? <InsertLine /> : day.items.length === 0 && !isOver ? (
                        <div className="text-sm text-muted-foreground pl-4 italic py-4 border border-dashed border-slate-200 rounded mx-2">
                            <span className="hidden lg:inline">把地點拖到這裡，或點上面的 DAY 再按左邊的「加入」</span>
                            {/* 手機不能拖，也沒有左邊：到「找地點」按加入會問加到第幾天 */}
                            <span className="lg:hidden">到「找地點」按「加入」，選這一天</span>
                        </div>
                    ) : (
                        day.items.map((item, i) => (
                            <div key={item.instanceId}>
                            {insertAt?.dayIndex === day.dayIndex && insertAt.index === i && <InsertLine />}
                            {placed.before[i].map((leg, k) => <LegRow key={k} leg={leg} />)}
                            <SortableItineraryItem 
                                key={item.instanceId} 
                                item={item} 
                                dayIndex={day.dayIndex} 
                                onRemove={onRemoveItem} 
                                ticketNames={ticketNames}
                                onSetStayMinutes={onSetStayMinutes}
                                placeHint={placeHint}
                            />
                            {insertAt?.dayIndex === day.dayIndex && insertAt.index === day.items.length && i === day.items.length - 1 && <InsertLine />}
                            </div>
                        ))
                    )}
                </SortableContext>
            </div>

            {adding && <AddCustomForm dayIndex={day.dayIndex} onClose={() => setAdding(false)} />}

            {/* 對不到項目的路段（多半是最後回住宿那段）：寫出起訖，才知道是哪一段 */}
            {placed.after.length > 0 && (
              <div className="space-y-0.5">
                {placed.after.map((leg, i) => <LegRow key={i} leg={leg} />)}
              </div>
            )}

            {/* 每天結尾：結束於哪裡、今晚住哪裡（甲）。住宿搜尋框只放飯店；還沒訂飯店時用「結束於」選車站（Camilla 2026-12-07） */}
            {(onSetEndpoint || onSetLodging) && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pl-2 lg:pl-3 text-sm text-slate-600">
                {onSetEndpoint && (
                  <span className="inline-flex items-center gap-1">
                    結束於
                    <EndpointSelect
                      value={day.endAt}
                      hubs={hubs}
                      emptyLabel={endLabel}
                      ariaLabel={`第 ${day.dayIndex} 天結束地`}
                      onChange={v => onSetEndpoint(day.dayIndex, "endAt", v)}
                    />
                  </span>
                )}
                {onSetLodging && (
                  // 「今晚住」跟住宿框綁在一起換行（2026-12-07 Camilla：手機上「今晚住」留在上一行、框掉到下一行，對不起來）
                  // 手機間距跟「結束於」一樣（gap-1），兩行的框才會對齊
                  <span className="flex min-w-0 basis-full lg:basis-auto flex-wrap items-center gap-x-1 lg:gap-x-3 gap-y-1.5">
                    <span className="shrink-0">今晚住</span>
                    <LodgingSearch
                      dayIndex={day.dayIndex}
                      lodging={day.lodging}
                      // 結束地另外選了（例如車站）時，今晚不是沿用前一晚的住宿，不寫「沿用」
                      inheritedName={inheritedLodging && !day.endAt ? lodgingName : undefined}
                      onPick={l => onSetLodging(day.dayIndex, l)}
                      onClear={() => onSetLodging(day.dayIndex, undefined)}
                    />
                    {/* 「確認位置」併進住宿名稱（名稱本身連地圖） */}
                    {lodgingName && !inheritedLodging && (
                      <>
                        <span className={lodgingLocated ? "text-slate-500" : "text-amber-700"}>
                          {lodgingLocated ? `📍${lodgingCity ?? "不在這個地區的城市"}` : "定位中…"}
                        </span>
                      </>
                    )}
                  </span>
                )}
              </div>
            )}
            </>)}
        </div>
    );
}

/**
 * 行程區上方固定一排天數（2026-12-07 Camilla 選甲，看過甲乙丙草圖）：點了捲到那天，捲動時亮起現在看到的那天。
 * 每天照樣全部列出（不是一次只看一天的分頁，乙），地點才能直接從一天拖到另一天。
 * 放在捲動區外面，所以一直看得到
 */
function DayTabs({ days, startDate, scrollRoot, ticketNames }: { days: ItineraryDay[]; startDate?: string; scrollRoot: React.RefObject<HTMLDivElement | null>; ticketNames?: Record<string, string> }) {
  const actions = useContext(DayActionsContext);
  const [sorting, setSorting] = useState(false);
  const [current, setCurrent] = useState<number | undefined>(days[0]?.dayIndex);
  const rowRef = useRef<HTMLDivElement>(null);
  const clickedRef = useRef<number | undefined>(undefined);
  useEffect(() => {
    const vp = scrollRoot.current?.querySelector<HTMLElement>("[data-radix-scroll-area-viewport]");
    if (!vp) return;
    // 現在看到的那天：捲動區頂端往下一點的位置落在哪一天
    const update = () => {
      const top = vp.getBoundingClientRect().top + 48;
      let cur: number | undefined = days[0]?.dayIndex;
      for (const el of vp.querySelectorAll<HTMLElement>("[data-day]")) {
        if (el.getBoundingClientRect().top <= top) cur = Number(el.dataset.day);
      }
      // 捲到底了：最後幾天捲不到頂端。剛剛點的那天在畫面裡就亮它，不然亮最後一天
      if (vp.scrollTop + vp.clientHeight >= vp.scrollHeight - 4) {
        const vpr = vp.getBoundingClientRect();
        const clicked = clickedRef.current !== undefined ? vp.querySelector<HTMLElement>(`#day-${clickedRef.current}`)?.getBoundingClientRect() : undefined;
        cur = clicked && clicked.top < vpr.bottom && clicked.bottom > vpr.top ? clickedRef.current : days[days.length - 1]?.dayIndex;
      }
      setCurrent(cur);
    };
    update();
    vp.addEventListener("scroll", update, { passive: true });
    return () => vp.removeEventListener("scroll", update);
  }, [days, scrollRoot]);
  // 亮起的那天要看得到：天數多時這排會左右捲，跟著捲過去
  // 只捲這一排（不用 scrollIntoView：它會連外層一起捲，打斷正在捲到那天的動畫）
  useEffect(() => {
    const row = rowRef.current;
    const tab = row?.querySelector<HTMLElement>(`[data-tab="${current}"]`);
    if (!row || !tab) return;
    if (tab.offsetLeft < row.scrollLeft) row.scrollLeft = tab.offsetLeft - 12;
    else if (tab.offsetLeft + tab.offsetWidth > row.scrollLeft + row.clientWidth) row.scrollLeft = tab.offsetLeft + tab.offsetWidth - row.clientWidth + 12;
  }, [current]);
  if (days.length < 2) return null;
  const go = (d: number) => {
    clickedRef.current = d;
    setCurrent(d);
    const vp = scrollRoot.current?.querySelector<HTMLElement>("[data-radix-scroll-area-viewport]");
    const el = vp?.querySelector<HTMLElement>(`#day-${d}`);
    if (!vp || !el) return;
    const target = () => vp.scrollTop + el.getBoundingClientRect().top - vp.getBoundingClientRect().top - 8;
    vp.scrollTo({ top: target(), behavior: "smooth" });
    // 捲動途中上面的內容高度可能變（交通時間載入），捲完再對齊一次
    vp.addEventListener("scrollend", () => { if (Math.abs(target() - vp.scrollTop) > 4) vp.scrollTo({ top: target() }); }, { once: true });
  };
  return (
    <div className="flex shrink-0 items-center border-b border-slate-200/70 lg:bg-white/80">
    <div ref={rowRef} className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto px-2 lg:px-3 py-2" role="tablist" aria-label="跳到第幾天">
      {/* 寫出「跳到」、按鈕寫 DAY N 跟下面每天的標題一樣（2026-12-07 Camilla：只有數字看不懂是做什麼的） */}
      <span className="shrink-0 text-sm text-slate-500">跳到</span>
      {days.map(d => {
        const date = dayLabel(startDate, d.dayIndex)?.replace(/（.）$/, "");
        const on = d.dayIndex === current;
        return (
          <button key={d.dayIndex} data-tab={d.dayIndex} role="tab" aria-selected={on} onClick={() => go(d.dayIndex)}
            className={`shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1 text-sm ${on ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"}`}>
            DAY {d.dayIndex}{date && <span className={`ml-1 text-xs ${on ? "text-slate-300" : "text-slate-400"}`}>{date}</span>}
          </button>
        );
      })}
    </div>
    {/* 調整天數順序（2026-12-07 Camilla 選乙，看過甲乙丙草圖）：放在天數列外面，天數多、列在左右捲時也一直看得到 */}
    {actions?.onMoveDay && (
      <button onClick={() => setSorting(true)} className="shrink-0 whitespace-nowrap px-2 lg:px-3 py-1 text-sm font-medium text-teal-700 hover:underline">
        ⇅ 排序
      </button>
    )}
    {sorting && actions?.onMoveDay && typeof document !== "undefined" && createPortal(
      <DaySorter days={days} ticketNames={ticketNames} onMove={actions.onMoveDay} onClose={() => setSorting(false)} />,
      document.body,
    )}
    </div>
  );
}

/**
 * 調整天數順序的清單（乙）：每天一行、寫出那天去哪，按 ↑↓ 移一格。
 * 不用拖：排順序時最需要知道「那天去哪」，上方 tab 只寫 DAY 幾看不出來；也不靠長按這種看不出來的手勢。
 * 手機從下面跳出、桌機在中間，同一套
 */
function DaySorter({ days, ticketNames, onMove, onClose }: { days: ItineraryDay[]; ticketNames?: Record<string, string>; onMove: (from: number, to: number) => void; onClose: () => void }) {
  // 剛移過的那天框起來，連按 ↑↓ 時眼睛跟得上
  const [moved, setMoved] = useState<number | null>(null);
  const move = (from: number, to: number) => { onMove(from, to); setMoved(to); };
  const summary = (d: ItineraryDay) => {
    const names = d.items.flatMap(i => i.type === "transport" ? [] : [itemName(i, ticketNames).split("　")[0]]);
    return names.length ? names.join("、") : "還沒有地點";
  };
  return (
    <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center bg-black/30" onClick={onClose}>
      <div className="w-full lg:max-w-md max-h-[80vh] overflow-y-auto rounded-t-2xl lg:rounded-2xl bg-white p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-xl" onClick={e => e.stopPropagation()} role="dialog" aria-label="調整天數順序">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-base font-semibold text-slate-900">調整天數順序</p>
          <button onClick={onClose} className="text-base font-semibold text-teal-700">完成</button>
        </div>
        <ul className="space-y-2">
          {days.map((d, i) => (
            <li key={d.dayIndex} className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${moved === d.dayIndex ? "border-teal-600 ring-1 ring-teal-600" : "border-slate-200"}`}>
              <span className="shrink-0 text-sm font-bold text-slate-900">DAY {d.dayIndex}</span>
              <span className="min-w-0 flex-1 truncate text-sm text-slate-500">{summary(d)}</span>
              <button onClick={() => move(d.dayIndex, d.dayIndex - 1)} disabled={i === 0} aria-label={`第 ${d.dayIndex} 天往前移`}
                className="rounded-md border border-slate-200 p-1.5 text-slate-600 disabled:opacity-30"><ChevronUp className="w-4 h-4" /></button>
              <button onClick={() => move(d.dayIndex, d.dayIndex + 1)} disabled={i === days.length - 1} aria-label={`第 ${d.dayIndex} 天往後移`}
                className="rounded-md border border-slate-200 p-1.5 text-slate-600 disabled:opacity-30"><ChevronDown className="w-4 h-4" /></button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * 行程頂端一行「N 個地點未查價」的說明（2026-12-08 Camilla 選乙，「說明適當即可」）。
 * 為什麼：「未查價」標籤的原因以前只寫在滑鼠滑過的提示裡，手機點不出來，使用者會以為壞了或以為是免費。
 * 為什麼放頂端講一次、不放每個標籤：同樣的話講一次就夠；手機只留一句，點「為什麼？」才展開，省空間。
 * 為什麼只講一段共用的原因：沒收錄、餐飲商店、名稱對不上三種原因對使用者結果都一樣（不算進比價），
 * 要分開講得改資料契約，不值得。
 * 位置：手機在行程分頁頂端；桌機放左欄搜尋框下面（2026-12-08 Camilla：不想佔右邊行程的高度）
 * 只數「已經在行程裡」的地點，不數左邊清單的候選景點。桌機放在左欄清單上方，使用者會以為在數下面那一排，
 * 所以字面寫成「行程裡有 N 個」（2026-12-16 Camilla：清單明明很多個未查價，卻只寫 1）
 */
export function UnpricedNote({ days, className = "" }: { days: ItineraryDay[]; className?: string }) {
  const [open, setOpen] = useState(false);
  // 跟地點那行同一套判斷：區域、別的地區有自己的說明；待確認的地點另外標黃，不算在這裡
  const n = days.reduce((sum, d) => sum + d.items.filter(it => it.type === "place" && !it.pending && it.reason !== "area" && it.reason !== "other_region").length, 0);
  if (!n) return null;
  return (
    <div className={`mx-1 lg:mx-0 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs leading-relaxed text-slate-500 ${className}`}>
      <p>
        行程裡有 {n} 個地點「未查價」，不影響比價
        <button type="button" onClick={() => setOpen(v => !v)} aria-expanded={open} className="ml-1.5 text-teal-700 underline underline-offset-2">
          {open ? "收起" : "為什麼？"}
        </button>
      </p>
      {open && <p className="mt-0.5">門票資料裡沒有這些地點：多半不用門票，也可能還沒收錄。每個方案都一樣要自付，所以不算進比價。</p>}
    </div>
  );
}

export function ItineraryBoard({ days, onRemoveItem, startDate, ticketNames, legs = [], legViews, onPickOption, onResetPicks, onSetLodging, onSetStartTime, onSetDrive, onSetStayMinutes, placeHint, hubs, onSetEndpoint, dayActions, unscheduled = [], itemActions, currencySymbol = "", customMoney, ticketInfo = {}, formatPrice, formatPriceIn }: ItineraryBoardProps) {
  const lodging = effectiveLodging(days);
  const scrollRoot = useRef<HTMLDivElement>(null);
  // 前一晚的名稱，跟 legs.ts 同一套（lastNightOf）：前一天只選了結束地（車站）也算
  const lastNightName = (prev: ItineraryDay | undefined) => {
    const n = lastNightOf(prev, lodging);
    if (!n) return undefined;
    if (n.lodging) return n.lodging.name;
    const e = n.endpoint;
    return typeof e === "string" ? (hubs?.find(h => h.id === e)?.name ?? e) : e.name;
  };
  const [draggingDay, setDraggingDay] = useState(false);
  const [foldedDays, setFoldedDays] = useState<Set<number>>(new Set());
  const [insertAt, setInsertAt] = useState<{ dayIndex: number; index: number } | undefined>();
  // 拖曳中一直更新插入線位置；位置沒變就不更新，避免一直重畫
  const trackInsert = (e: { active: Active; over: Over | null }) => {
    const pos = showsInsertLine(e.active, e.over) ? dropPosition(e.active, e.over, days) : undefined;
    setInsertAt(prev => (prev?.dayIndex === pos?.dayIndex && prev?.index === pos?.index ? prev : pos));
  };
  useDndMonitor({
    onDragStart: e => setDraggingDay(e.active.data.current?.type === "day"),
    onDragMove: trackInsert,
    onDragOver: trackInsert,
    onDragEnd: e => {
      setInsertAt(undefined);
      setDraggingDay(false);
      // 整天換位置（跟 moveDay 同一套）：收合狀態跟著那一天走
      const from = e.active.data.current?.type === "day" ? e.active.data.current?.dayIndex : undefined;
      const to = e.over?.data.current?.dayIndex;
      if (!from || !to || from === to) return;
      setFoldedDays(prev => {
        const flags = days.map(d => prev.has(d.dayIndex));
        const [moved] = flags.splice(from - 1, 1);
        flags.splice(to - 1, 0, moved);
        return new Set(flags.flatMap((f, i) => (f ? [i + 1] : [])));
      });
    },
    onDragCancel: () => { setDraggingDay(false); setInsertAt(undefined); },
  });
  // 手機沒有收合鈕，桌機收起來的天切到窄螢幕也要展開，不然打不開
  const narrow = useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW_QUERY).matches, () => false);
  const fold = {
    folded: (d: number) => !narrow && foldedDays.has(d),
    toggle: (d: number) => setFoldedDays(prev => { const n = new Set(prev); if (n.has(d)) n.delete(d); else n.add(d); return n; }),
  };
  // 手機左滑：同時只開一列
  const [swipeOpenId, setSwipeOpenId] = useState<string | null>(null);
  // 手勢示範只給第一張能滑的卡（不是交通）；看過記在瀏覽器。桌機有按鈕不用示範
  // 選定後就不換：不然那張卡被刪掉，示範會換到下一張再演一次
  const [demoId, setDemoId] = useState<string | null>(null);
  const firstSwipeable = days.flatMap(d => d.items).find(i => i.type !== "transport" && !i.pending)?.instanceId;
  useEffect(() => {
    if (demoId || !narrow || !dayActions || !firstSwipeable || localStorage.getItem(GESTURE_DEMO_KEY) === "1") return;
    // lint 建議別在 effect 裡設狀態，但這裡要讀 localStorage（瀏覽器才有，伺服器算畫面時讀不到），
    // 只能等掛到瀏覽器後在 effect 裡判斷；而且只會設一次（設了 demoId 就不再進來），不會連鎖重畫
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDemoId(firstSwipeable);
  }, [demoId, narrow, dayActions, firstSwipeable]);
  const onDemoDone = useCallback(() => { localStorage.setItem(GESTURE_DEMO_KEY, "1"); }, []);
  // 刪掉一天：後面的天往前補，收合狀態也往前補
  const actionsWithFold = dayActions && {
    ...dayActions,
    // 用「⇅ 排序」移動時，收合狀態跟著那一天走（跟拖曳同一套）
    onMoveDay: dayActions.onMoveDay && ((from: number, to: number) => {
      setFoldedDays(prev => {
        const flags = days.map(d => prev.has(d.dayIndex));
        const [m] = flags.splice(from - 1, 1);
        flags.splice(to - 1, 0, m);
        return new Set(flags.flatMap((f, i) => (f ? [i + 1] : [])));
      });
      dayActions.onMoveDay!(from, to);
    }),
    onRemoveDay: (d: number) => {
      setFoldedDays(prev => new Set([...prev].flatMap(x => (x === d ? [] : [x > d ? x - 1 : x]))));
      dayActions.onRemoveDay(d);
    },
  };
  const legChoice = useMemo(() => {
    const keys = legKeys(legs);
    const byLeg = new Map(legs.map((l, i) => [l, keys[i]]));
    return {
      viewOf: (l: LegInput) => {
        const key = byLeg.get(l);
        const view = key === undefined ? undefined : legViews?.[key];
        return view ? { key: key!, view } : undefined;
      },
      ...(onPickOption ? { onPick: onPickOption } : {}),
    };
  }, [legs, legViews, onPickOption]);

  return (
    <LegChoiceContext.Provider value={legChoice}>
    <SwipeContext.Provider value={{ openId: swipeOpenId, setOpenId: setSwipeOpenId, demoId, onDemoDone }}>
    <DraggingDayContext.Provider value={draggingDay}>
    <InsertAtContext.Provider value={insertAt}>
    <FoldContext.Provider value={fold}>
    <DayActionsContext.Provider value={actionsWithFold ? { ...actionsWithFold, dayCount: days.length } : undefined}>
    <ItemActionsContext.Provider value={itemActions ? { ...itemActions, money: customMoney ?? { symbol: currencySymbol, ...SAME } } : undefined}>
    <TicketInfoContext.Provider value={{ info: ticketInfo, fmt: formatPrice ?? (n => `${currencySymbol}${amountText(n)}`), fmtIn: formatPriceIn }}>
    {/* 拿掉「Itinerary Plan／N 天」標題列（2026-12-02 Camilla 選丙：行程區太矮），天數移到上面 My Plan 那一列 */}
    {/* 手機不用卡片框（2026-12-07 Camilla：桌機用框分左右兩欄；手機一次只看一個分頁，框只是佔空間、把字擠窄） */}
    <Card className="h-full flex flex-col gap-0 py-0 shadow-none rounded-none border-0 bg-transparent lg:rounded-xl lg:border lg:bg-white/50 lg:backdrop-blur-sm lg:border-slate-200/60">
      <DayTabs days={days} startDate={startDate} scrollRoot={scrollRoot} ticketNames={ticketNames} />
      <CardContent ref={scrollRoot} className="flex-1 min-h-0 p-0 overflow-hidden relative">
        {/* Radix 捲動區的內層預設是 display: table，會被內容撐寬（手機上右邊被切掉），改成一般區塊 */}
        {/* 手機不顯示捲軸（2026-12-07 Camilla：捲軸蓋在最右邊，擋住刪除鍵）。手機本來就靠手指捲、不需要捲軸；桌機保留 */}
        <ScrollArea className="h-full w-full [&>[data-radix-scroll-area-viewport]>div]:!block max-lg:[&>[data-slot=scroll-area-scrollbar]]:hidden">
            {/* 手機留白縮小：外框裡又有每天的框，兩層 16px 留白把名稱擠窄了 */}
            <div className="px-0 py-2 lg:p-4 space-y-5 pb-20"> {/* pb-20 for bottom space */}
                {/* 桌機放左欄（2026-12-08 Camilla：右邊行程要盡量多顯示地點），這裡只給手機 */}
                <UnpricedNote days={days} className="lg:hidden" />
                <UnscheduledSection items={unscheduled} dayCount={days.length} ticketNames={ticketNames} />
                {onResetPicks && (
                    <p className="px-2 text-sm text-teal-700">你改過搭的車・<button type="button" onClick={onResetPicks} className="underline">回到最省錢</button></p>
                )}
                <SortableContext id="sortable-days" items={days.map(d => `daysort-${d.dayIndex}`)} strategy={verticalListSortingStrategy}>
                {days.map((day, i) => (
                    <DayLane
                        key={day.dayIndex}
                        day={day}
                        onRemoveItem={onRemoveItem}
                        startDate={startDate}
                        ticketNames={ticketNames}
                        legs={legs.filter(l => l.dayIndex === day.dayIndex)}
                        lodgingName={lodging.get(day.dayIndex)?.name}
                        lastNightName={lastNightName(days[i - 1])}
                        lodgingCity={lodging.get(day.dayIndex)?.cityName}
                        lodgingLocated={lodging.get(day.dayIndex)?.lat !== undefined}
                        hubs={hubs}
                        onSetEndpoint={onSetEndpoint}
                        inheritedLodging={!day.lodging}
                        onSetLodging={onSetLodging}
                        onSetStartTime={onSetStartTime}
                        onSetDrive={onSetDrive}
                        onSetStayMinutes={onSetStayMinutes}
                        placeHint={placeHint}
                    />
                ))}
                </SortableContext>
                {dayActions && (
                  <button onClick={dayActions.onAddDay} className="flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-slate-300 py-2 text-base text-slate-600 hover:border-slate-400 hover:bg-white">
                    <Plus className="w-4 h-4" />新增一天
                  </button>
                )}
            </div>
        </ScrollArea>
      </CardContent>
    </Card>
    </TicketInfoContext.Provider>
    </ItemActionsContext.Provider>
    </DayActionsContext.Provider>
    </FoldContext.Provider>
    </InsertAtContext.Provider>
    </DraggingDayContext.Provider>
    </SwipeContext.Provider>
    </LegChoiceContext.Provider>
  );
}
