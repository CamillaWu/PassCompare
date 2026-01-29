import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Image from "next/image";
import { Attraction, AttractionPass, TransportVariant } from "@/lib/types/schema";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

// Union type for the data prop as per spec 5.3 + supporting TransportVariant for completeness
type ResourceData = 
  | (Attraction & { type: "attraction" })
  | (AttractionPass & { type: "pass" })
  | (TransportVariant & { type: "transport"; description?: string });

interface ResourceCardProps {
  data: ResourceData;
  currencySymbol?: string;
  onAdd?: (id: string, type: "attraction" | "pass" | "transport") => void;
  draggableId?: string; // Prop meant to be here
}

export function ResourceCard({ data, currencySymbol = "¥", onAdd, draggableId }: ResourceCardProps) {
  // Determine display values based on type
  const isAttraction = data.type === "attraction";
  const isPass = data.type === "pass";
  
  const title = data.name;
  const price = isAttraction 
    ? Math.min(...data.ticketOptions.map(t => t.price)) 
    : data.price;
  const description = isAttraction 
    ? data.description 
    : isPass 
      ? data.validityDescription 
      : data.description || `${data.durationHours} Hours Validity`;

  const imageUrl = isAttraction ? data.imageUrl : undefined;
  
  // Format Price
  const formattedPrice = new Intl.NumberFormat('ja-JP', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(price);

  // DnD Hook
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: draggableId || `resource-${data.id}`,
    data: { 
        type: data.type,
        id: data.id,
        itemData: data 
    },
    disabled: !draggableId
  });

  const style = transform ? {
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 50 : undefined,
    opacity: isDragging ? 0.8 : 1
  } : undefined;

  return (
    <Card 
        ref={draggableId ? setNodeRef : undefined}
        style={style}
        {...listeners} 
        {...attributes}
        className={`flex flex-row overflow-hidden hover:shadow-md transition-shadow h-28 group relative cursor-grab active:cursor-grabbing ${isDragging ? "shadow-xl ring-2 ring-primary" : ""}`}
        aria-label={`Draggable resource: ${title}`}
    >
      {/* Visual Section (Left) */}
      <div className="w-24 relative bg-muted shrink-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="96px"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center text-xs p-2 text-center font-medium ${isPass ? "bg-teal-50 text-teal-700" : "bg-orange-50 text-orange-700"}`}>
            {isPass ? "PASS" : "TICKET"}
          </div>
        )}
      </div>

      {/* Content Section (Right) */}
      <div className="flex-1 flex flex-col justify-between p-2 min-w-0">
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-semibold text-sm leading-tight text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
            {/* Price Badge */}
            <span className="shrink-0 font-outfit font-bold text-primary text-sm" suppressHydrationWarning>
              {currencySymbol}{formattedPrice}
            </span>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action Footer */}
        <div className="flex justify-between items-end pt-1">
           <div className="flex gap-1">
            {isAttraction && data.isPopular && (
              <Badge variant="secondary" className="text-[9px] h-4 px-1 bg-amber-100 text-orange-800 border-0">
                Popular
              </Badge>
            )}
            {isPass && data.hasFastPass && (
              <Badge variant="outline" className="text-[9px] h-4 px-1 border-teal-200 text-teal-700">
                Fast Pass
              </Badge>
            )}
           </div>

          <Button 
            size="sm" 
            variant="ghost" 
            className="h-6 text-[10px] hover:bg-orange-50 hover:text-orange-600 gap-1 px-2"
            onClick={(e) => {
                e.stopPropagation(); // Prevent drag start when clicking add
                onAdd?.(data.id, data.type);
            }}
          >
            <Plus className="w-3 h-3" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
}
