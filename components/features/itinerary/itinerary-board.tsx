"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, MapPin, Train, Trash2, GripVertical } from "lucide-react";
import { ItineraryDay, ItineraryItem } from "@/lib/types/schema";

interface ItineraryBoardProps {
  days: ItineraryDay[];
  onRemoveItem?: (dayIndex: number, itemId: string) => void;
}

export function ItineraryBoard({ days, onRemoveItem }: ItineraryBoardProps) {
  
  const renderItemIcon = (type: ItineraryItem["type"]) => {
    switch (type) {
      case "transport":
        return <Train className="w-4 h-4 text-blue-500" />;
      case "ticket":
        return <MapPin className="w-4 h-4 text-orange-500" />;
      default:
        return <div className="w-2 h-2 rounded-full bg-slate-400" />;
    }
  };

  return (
    <Card className="h-full flex flex-col bg-white/50 backdrop-blur-sm">
      <CardHeader className="pb-3 border-b flex flex-row items-center justify-between sticky top-0 bg-white/80 z-10 backdrop-blur">
        <CardTitle className="text-lg flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-primary" />
          Itinerary Plan
        </CardTitle>
        <Badge variant="outline" className="text-muted-foreground">
          {days.length} Days
        </Badge>
      </CardHeader>
      
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-[400px] md:h-[500px] w-full p-4">
          <div className="space-y-6">
            {days.map((day) => (
              <div key={day.dayIndex} className="space-y-3">
                {/* Day Header */}
                <div className="flex items-center gap-3">
                  <div className="bg-slate-900 text-white text-xs font-bold px-2 py-1 rounded">
                    DAY {day.dayIndex}
                  </div>
                  <Separator className="flex-1" />
                </div>

                {/* Day Items */}
                <div className="space-y-2 pl-2 border-l-2 border-slate-100 ml-3">
                  {day.items.length === 0 ? (
                    <div className="text-xs text-muted-foreground pl-4 italic py-2">
                      No items added yet. Drop items here.
                    </div>
                  ) : (
                    day.items.map((item, idx) => (
                      <div 
                        key={`${day.dayIndex}-${item.id || idx}`}
                        className="group flex items-center gap-3 p-2 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-100 transition-all ml-2 bg-slate-50/50"
                      >
                        <GripVertical className="w-4 h-4 text-slate-300 opacity-0 group-hover:opacity-100 cursor-grab" />
                        
                        <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                          {renderItemIcon(item.type)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">
                            {item.type === 'transport' ? 'Transport Pass' : (item.id || 'Custom Item')}
                          </p>
                          <p className="text-xs text-muted-foreground">
                             {item.type.toUpperCase()}
                          </p>
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => item.id && onRemoveItem?.(day.dayIndex, item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
