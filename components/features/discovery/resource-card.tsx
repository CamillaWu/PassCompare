import { attractionLink, googleMapsSearchUrl } from "@/lib/places/same-place";
import { dropLatinParen, originalGroupName, zhGroupName } from "@/lib/recommend/display-names";
import type { NewItineraryItem } from "@/hooks/use-itinerary";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, ExternalLink, MapPin } from "lucide-react";
import Image from "next/image";
import { Attraction, Pass } from "@/lib/types/schema";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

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
}

/** 「由 AI 讀官方條款產生（模型），經程式檢查與 AI 核對，每條規則附原文。」這一句 */
export const AI_NOTE = /^由 AI 讀官方條款產生（([^）]*)），經程式檢查與 AI 核對，每條規則附原文。/;
export function stripAiNote(text: string | undefined): string {
  return (text ?? "").replace(AI_NOTE, "");
}

/** 同一個景點有多種票時，預設挑最便宜的。這個決定有寫進計算前提。 */
function cheapestTicket(attraction: Attraction) {
  if (!attraction.ticketOptions.length) return undefined; // 區域沒有票種（v3.5）
  return attraction.ticketOptions.reduce((a, b) => (b.price < a.price ? b : a));
}

export function ResourceCard({ data, currencySymbol = "¥", onAdd, draggableId, note, addLabel = "加入", formatPrice }: ResourceCardProps) {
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

  const imageUrl = isAttraction ? data.attraction.imageUrl : undefined;

  // 信任層：來源連結與抓取時間。用詞只能說「抓取」不能說「查證」。
  const provenance = isAttraction ? ticket?.provenance : data.pass.provenance;

  const priceText = formatPrice ? formatPrice(price) : `${currencySymbol}${new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 0 }).format(price)}`;

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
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

  return (
    <Card
      ref={draggableId ? setNodeRef : undefined}
      style={style}
      {...listeners}
      {...attributes}
      className={`flex flex-row overflow-hidden hover:shadow-md transition-shadow min-h-28 group relative ${
        draggableId ? "cursor-grab active:cursor-grabbing" : ""
      } ${isDragging ? "shadow-xl ring-2 ring-primary" : ""}`}
      aria-label={title}
    >
      {/* 左側視覺區 */}
      <div className="w-24 relative bg-muted shrink-0">
        {imageUrl ? (
          <Image src={imageUrl} alt={title} fill className="object-cover" sizes="96px" />
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center text-sm p-2 text-center font-medium ${
              isAttraction ? "bg-orange-50 text-orange-700" : "bg-teal-50 text-teal-700"
            }`}
          >
            {isAttraction ? "門票" : "通票"}
          </div>
        )}
      </div>

      {/* 右側內容區 */}
      <div className="flex-1 flex flex-col justify-between p-2 min-w-0">
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            {/* 標題一律連 Google Maps（用名稱查），官網另外放小字（2026-11-27 Camilla 選甲） */}
            {isAttraction ? (
              <a href={googleMapsSearchUrl(data.attraction.name.replace(/\s*\(.*\)$/, ""))} target="_blank" rel="noopener noreferrer" title="在 Google Maps 開啟"
                onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}
                className="font-semibold text-base leading-tight text-foreground line-clamp-1 hover:text-teal-700 hover:underline">
                {title}<MapPin className="inline w-3 h-3 ml-1 -mt-0.5 text-slate-400" />
              </a>
            ) : (
              <div className="min-w-0">
                <h3 className="font-semibold text-base leading-tight text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                  {title}
                </h3>
                {originalName && <p className="text-xs text-slate-400 line-clamp-1">原名 {originalName}</p>}
              </div>
            )}
            {area ? (
              <span className="shrink-0 text-sm text-slate-500">區域，沒有門票</span>
            ) : (
              <span className="shrink-0 font-outfit font-bold text-primary text-base" suppressHydrationWarning>
                {priceText}
              </span>
            )}
          </div>

          {note
            ? <p className="text-sm text-teal-700 line-clamp-2 leading-relaxed">單買 {priceText}・{note}</p>
            : <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>}
        </div>

        <div className="flex justify-between items-end pt-1">
          <div className="flex items-center gap-1">
            {isAttraction && data.attraction.isPopular && (
              <Badge variant="secondary" className="text-xs h-5 px-1 bg-amber-100 text-orange-800 border-0">
                熱門
              </Badge>
            )}
            {isAttraction && attractionLink(data.attraction) && (
              <a href={attractionLink(data.attraction)!.url} target="_blank" rel="noopener noreferrer"
                onClick={e => e.stopPropagation()} onPointerDown={e => e.stopPropagation()}
                className="inline-flex items-center gap-0.5 text-xs h-5 px-1 text-sky-700 hover:underline">
                官網<ExternalLink className="w-3 h-3" />
              </a>
            )}
            {provenance && <>
            <a
              href={provenance.source_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-0.5 text-xs h-5 px-1 text-slate-500 hover:text-teal-700 hover:underline"
            >
              來源
              <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-xs h-5 px-1 leading-5 text-slate-400" suppressHydrationWarning>
              {new Date(provenance.fetched_at).toLocaleDateString("zh-TW", {
                month: "2-digit",
                day: "2-digit",
              })}{" "}
              抓取
            </span>
            </>}
          </div>

          {isAttraction ? (
            <Button
              size="sm"
              variant="ghost"
              className="h-6 text-xs hover:bg-orange-50 hover:text-orange-600 gap-1 px-2"
              onClick={(e) => {
                e.stopPropagation();
                if (newItem) onAdd?.(newItem);
              }}
            >
              <Plus className="w-3 h-3" />
              {addLabel}
            </Button>
          ) : (
            <span className="text-xs text-slate-400 px-2">由系統判斷是否划算</span>
          )}
        </div>
      </div>
    </Card>
  );
}
