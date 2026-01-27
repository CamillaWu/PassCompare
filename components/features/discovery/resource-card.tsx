"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Image from "next/image";
import { Attraction, AttractionPass, TransportVariant } from "@/lib/types/schema";

// Union type for the data prop as per spec 5.3 + supporting TransportVariant for completeness
type ResourceData = 
  | (Attraction & { type: "attraction" })
  | (AttractionPass & { type: "pass" })
  | (TransportVariant & { type: "transport"; description?: string });

interface ResourceCardProps {
  data: ResourceData;
  currencySymbol?: string;
  onAdd?: (id: string, type: "attraction" | "pass" | "transport") => void;
}

export function ResourceCard({ data, currencySymbol = "¥", onAdd }: ResourceCardProps) {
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

  return (
    <Card className="flex flex-row overflow-hidden hover:shadow-md transition-shadow h-32 group">
      {/* Visual Section (Left) */}
      <div className="w-24 md:w-32 relative bg-muted shrink-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 96px, 128px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-xs p-2 text-center bg-orange-50/50">
            {isPass ? "PASS" : "TICKET"}
          </div>
        )}
      </div>

      {/* Content Section (Right) */}
      <div className="flex-1 flex flex-col justify-between p-3 min-w-0">
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-semibold text-sm md:text-base text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
            {/* Price Badge - Orange High-Energy */}
            <span className="shrink-0 font-outfit font-bold text-primary">
              {currencySymbol}{formattedPrice}
            </span>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2">
            {description}
          </p>
          
          {/* Tags/Badges */}
          <div className="flex flex-wrap gap-1 mt-1">
            {isAttraction && data.isPopular && (
              <Badge variant="secondary" className="text-[10px] h-5 bg-amber-100 text-orange-700 hover:bg-amber-200 border-0">
                Popular
              </Badge>
            )}
            {isPass && data.hasFastPass && (
              <Badge variant="outline" className="text-[10px] h-5 border-teal-200 text-teal-700">
                Fast Pass
              </Badge>
            )}
           
          </div>
        </div>

        {/* Action Footer */}
        <div className="flex justify-end pt-1">
          <Button 
            size="sm" 
            variant="ghost" 
            className="h-7 text-xs hover:bg-orange-50 hover:text-orange-600 gap-1 px-2"
            onClick={() => onAdd?.(data.id, data.type)}
          >
            <Plus className="w-3 h-3" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
}
