import { attractionLink, googleMapsSearchUrl } from "@/lib/places/same-place";
import { agencyRetailNote, dropLatinParen, originalGroupName, zhGroupName } from "@/lib/recommend/display-names";
import { PassPerks } from "./pass-perks";
import { PassRidesLine } from "./pass-rides";
import type { PassRides } from "@/lib/recommend/pass-rides";
import type { NewItineraryItem } from "@/hooks/use-itinerary";
import { Plus, ExternalLink, MapPin, GripVertical } from "lucide-react";
import { Attraction, Pass } from "@/lib/types/schema";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { amountText } from "@/lib/money";

/**
 * 資源卡片有兩種：景點與通票。
 *
 * 只有景點可以加進行程，因為使用者買的是一張具體的票。
 * 通票只顯示不給加，**要不要買通票是引擎算出來的結論，不是使用者要先做的選擇**。
 * 這正是這個產品存在的理由。
 */
export type ResourceData =
  | { kind: "attraction"; attraction: Attraction }
  | { kind: "pass"; pass: Pass };

interface ResourceCardProps {
  data: ResourceData;
  currencySymbol?: string;
  /** 地區貨幣代碼，通票卡片寫折抵金額用 */
  currency?: string;
  /** 只有景點會呼叫。refId 是被選中的票券 id */
  /** 景點加門票；區域加成沒有門票的地點（v3.5） */
  onAdd?: (item: NewItineraryItem) => void;
  draggableId?: string;
  /** 取代說明文字的一行重點（C3：「○○券涵蓋」） */
  note?: string;
  /** 加入按鈕的字（決定 1 乙：桌機寫加到第幾天） */
  addLabel?: string;
  /** 金額格式：跟比價結果的「台幣／當地」切換同一套（2026-12-07 Camilla：選台幣時左欄還是日圓）。沒給就用當地貨幣 */
  formatPrice?: (n: number) => string;
  /** 卡片內、資訊列下面多放的東西（同一張任選票的其他景點，2026-12-08 Camilla 選乙） */
  extra?: React.ReactNode;
  /** 只有通票用：行程的車這張能搭幾段（規則 5.19）；沒有就不出現 */
  rides?: PassRides;
}

/** 「由 AI 讀官方條款產生（模型），經程式檢查與 AI 核對，每條規則附原文。」這一句 */
// 出處那句的判斷放在 lib（驗收題不靠 Next.js 也要跑得到）
export { AI_NOTE, aiNoteOf, stripAiNote } from "@/lib/recommend/display-names";
import { stripAiNote } from "@/lib/recommend/display-names";

/** 同一個景點有多種票時，預設挑最便宜的。這個決定有寫進計算前提。 */
function cheapestTicket(attraction: Attraction) {
  if (!attraction.ticketOptions.length) return undefined; // 區域沒有票種（v3.5）
  return attraction.ticketOptions.reduce((a, b) => (b.price < a.price ? b : a));
}

export function ResourceCard({ data, currencySymbol = "¥", currency = "JPY", onAdd, draggableId, note, addLabel = "加入", formatPrice, extra, rides }: ResourceCardProps) {
  const isAttraction = data.kind === "attraction";

  const ticket = isAttraction ? cheapestTicket(data.attraction) : undefined;
  const area = isAttraction && data.attraction.kind === "area";
  // 加進行程的項目：門票，或區域（沒有門票的地點）
  const newItem: NewItineraryItem | undefined = !isAttraction ? undefined
    : area ? { type: "place", name: data.attraction.name, reason: "area", ...(data.attraction.location ?? {}) }
    : ticket ? { type: "ticket", refId: ticket.id } : undefined;

  // 顯示名稱換中文（2026-12-07 Camilla 選甲）：景點名去掉括號英文、通票有官方中文名就用中文，原名放下面小字
  const title = isAttraction
    ? dropLatinParen(data.attraction.name)
    : data.pass.groupName
      ? `${zhGroupName(data.pass.groupName)}　${data.pass.name}`
      : data.pass.name;
  const originalName = isAttraction ? undefined : originalGroupName(data.pass.groupName);

  const price = isAttraction ? ticket?.price ?? 0 : data.pass.price;

  // AI 產生的通票，條款摘要前面有一句固定的出處說明。卡片只有兩行，這句改成在「通票」區塊標題下統一說一次
  // （2026-12-01 Camilla：太佔簡介的空間），卡片只留真正的涵蓋範圍
  const description = isAttraction
    ? data.attraction.description
    : stripAiNote(data.pass.rawTerms);

  // 信任層：來源連結與抓取時間。用詞只能說「抓取」不能說「查證」。
  const provenance = isAttraction ? ticket?.provenance : data.pass.provenance;

  const priceText = formatPrice ? formatPrice(price) : `${currencySymbol}${amountText(price)}`;

  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, isDragging } = useDraggable({
    id: draggableId || `resource-${isAttraction ? data.attraction.id : data.pass.id}`,
    data: {
      type: isAttraction ? "ticket" : "pass",
      refId: ticket?.id,
      newItem,
      itemData: data,
    },
    disabled: !draggableId,
  });

  const style = transform
    ? {
        transform: CSS.Translate.toString(transform),
        zIndex: isDragging ? 50 : undefined,
        opacity: isDragging ? 0.8 : 1,
      }
    : undefined;

  // 版面跟「熱門景點」同一種列（2026-12-08 Camilla 看過：熱門景點是白底細框一列、沒有左邊格子）。
  // 以前這裡是另一種卡片：左邊固定 96px 一格只寫「門票／通票」，約 1024px 寬時左欄剩 330px，
  // 官網／來源／抓取日期被擠成一字一行、「加到第 N 天」被切掉；同一欄兩種長相也像兩個不同的東西
  const provenanceLinks = provenance && <>
    <a href={provenance.source_url} target="_blank" rel="noopener noreferrer"
      onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}
      className="inline-flex items-center gap-0.5 text-slate-500 hover:text-teal-700 hover:underline">
      來源<ExternalLink className="w-2.5 h-2.5" />
    </a>
    {/* 信任層：用詞只能說「抓取」不能說「查證」 */}
    <span className="text-slate-600" suppressHydrationWarning>
      {new Date(provenance.fetched_at).toLocaleDateString("zh-TW", { month: "2-digit", day: "2-digit" })} 抓取
    </span>
  </>;

  return (
    <div
      ref={draggableId ? setNodeRef : undefined}
      style={style}
      {/* 整張卡只掛滑鼠、觸控的拖曳；「這是按鈕」那些屬性掛在把手上，不掛整張卡：
          不然按鈕裡面又有「加入」「看 N 項折扣與優惠」，讀螢幕的人聽不到裡面那幾顆（2026-12-30、12-31 總體檢） */
      ...(draggableId ? listeners : {})}
      className={`group rounded-lg border bg-white px-3 py-2 ${
        draggableId ? "lg:cursor-grab lg:active:cursor-grabbing" : ""
      } ${isDragging ? "border-orange-300 shadow-xl" : "border-slate-200 hover:border-slate-300"}`}
      aria-label={title}
    >
      {/* extra（展開清單）放在這一列下面、跟整張卡同寬，裡面的「加入」才跟右上角的對齊（2026-12-08 Camilla：沒對齊很難看） */}
      <div className="flex items-start justify-between gap-2">
      {draggableId && <span ref={setActivatorNodeRef} {...attributes} aria-label={`拖曳「${title}」到某一天`} className="hidden lg:block mt-1 -ml-1 shrink-0 self-start text-slate-500 group-hover:text-slate-700"><GripVertical className="w-4 h-4" aria-hidden /></span>}
      <div className="min-w-0 flex-1">
        {isAttraction ? (
          // 標題一律連 Google Maps（用名稱查），官網另外放小字（2026-11-27 Camilla 選甲）
          // 名稱換行顯示完整、不截成「…」（2026-12-08 Camilla）：同一景點常有好幾種票，後半段才是票種
          <a href={googleMapsSearchUrl(data.attraction.name.replace(/\s*\(.*\)$/, ""))} target="_blank" rel="noopener noreferrer" title="在 Google Maps 開啟"
            onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}
            className="group/t inline-flex max-w-full items-center gap-1 text-base font-medium text-slate-900 hover:text-teal-700">
            <span className="min-w-0 break-words group-hover/t:underline">{title}</span>
            <MapPin className="w-3 h-3 shrink-0 text-slate-600 group-hover/t:text-teal-700" />
          </a>
        ) : (
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="min-w-0 break-words text-base font-medium text-slate-900">{title}</h3>
            <span className="shrink-0 font-semibold text-primary text-sm" suppressHydrationWarning>{priceText}</span>
          </div>
        )}
        {!isAttraction && originalName && <p className="text-xs text-slate-600 break-words">原名 {originalName}</p>}

        {isAttraction ? (
          <p className="flex flex-wrap items-center gap-x-1.5 text-xs text-slate-700">
            {area ? <span className="text-slate-500">區域，沒有門票</span> : <span suppressHydrationWarning>門票 {priceText}</span>}
            {note && <span className="text-teal-700">{note}</span>}
            {data.attraction.isPopular && <span className="rounded bg-amber-100 px-1 text-orange-800">熱門</span>}
            {attractionLink(data.attraction) && (
              <a href={attractionLink(data.attraction)!.url} target="_blank" rel="noopener noreferrer"
                onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}
                className="inline-flex items-center gap-0.5 text-sky-700 hover:underline">
                官網<ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
            {provenanceLinks}
          </p>
        ) : null}
        {isAttraction ? null : (
          <>
            {description && <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>}
            {agencyRetailNote(data.pass) && <p className="text-xs text-orange-800">{agencyRetailNote(data.pass)}</p>}
            <p className="flex flex-wrap items-center gap-x-1.5 text-xs">
              <span className="text-slate-600">由系統判斷是否划算</span>
              {provenanceLinks}
            </p>
          </>
        )}
      </div>

      {isAttraction && (
        <button
          onClick={e => { e.stopPropagation(); if (newItem) onAdd?.(newItem); }}
          onPointerDown={e => e.stopPropagation()}
          className="shrink-0 inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-slate-600 hover:bg-orange-50 hover:text-primary">
          <Plus className="w-3 h-3" />{addLabel}
        </button>
      )}
      </div>
      {/* 卡片左右內距是 px-3，拉回來讓分隔線貼齊卡片邊，跟系列卡同一個樣子 */}
      {!isAttraction && <div className="-mx-3 -mb-2 mt-2 empty:hidden"><PassRidesLine rides={rides} /><PassPerks passes={[data.pass]} currency={currency} /></div>}
      {/* 縮排跟名稱對齊：桌機左邊有拖曳把手（w-4、-ml-1，加 gap-2） */}
      {isAttraction && extra && <div className={draggableId ? "lg:pl-5" : ""}>{extra}</div>}
    </div>
  );
}
