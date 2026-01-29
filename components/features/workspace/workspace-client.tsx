"use client";

import { useState, useEffect } from "react";
import { SearchResults, ComparisonResult } from "@/lib/types/schema";
import { ResourceCard } from "@/components/features/discovery/resource-card";
import { ItineraryBoard } from "@/components/features/itinerary/itinerary-board";
import { ComparisonTable } from "@/components/features/comparison/comparison-table";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api-client";
import { Loader2, ArrowRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

interface WorkspaceClientProps {
  initialData: SearchResults;
  city: string;
}

import { DndContext, DragOverlay, defaultDropAnimationSideEffects, DropAnimation, closestCorners } from "@dnd-kit/core";
import { createPortal } from "react-dom";
import { useItinerary } from "@/hooks/use-itinerary";
import { useWorkspaceDnd } from "@/hooks/use-workspace-dnd";

export function WorkspaceClient({ initialData, city }: WorkspaceClientProps) {
  // 1. State Management (Custom Hook)
  const { 
      itineraryDays, 
      addItem, 
      removeItem, 
      reorderItem, 
      moveItemBetweenDays 
  } = useItinerary();

  // Discovery State
  const [currentCity, setCurrentCity] = useState(city);
  const [currentData, setCurrentData] = useState(initialData);
  const [isLoadingCity, setIsLoadingCity] = useState(false);

  // Switch City Logic
  const handleSwitchCity = async (newCity: string) => {
    if (newCity === currentCity) return;
    setIsLoadingCity(true);
    try {
        const newData = await apiClient.search(newCity);
        setCurrentData(newData);
        setCurrentCity(newCity);
    } catch (error) {
        console.error("Failed to switch city", error);
    } finally {
        setIsLoadingCity(false);
    }
  };

  const [comparisonResults, setComparisonResults] = useState<ComparisonResult[] | null>(null);
  const [isComparing, setIsComparing] = useState(false);
  
  // 2. Drag & Drop Logic (Custom Hook)
  const { 
      sensors, 
      activeDragItem, 
      activeDragType, 
      handleDragStart, 
      handleDragOver, 
      handleDragEnd 
  } = useWorkspaceDnd({
      itineraryDays,
      onAddItem: addItem,
      onReorderItem: reorderItem,
      onMoveItem: moveItemBetweenDays
  });

  // 3. Comparison Logic (Could be extracted too, but simple enough here)
  const handleCompare = async () => {
    setIsComparing(true);
    try {
      const response = await apiClient.compare({
        searchContext: {
            locationInfo: currentData.locationInfo,
            attractions: [], 
            attractionPasses: [], 
            transportPasses: []
        },
        itinerary: { days: itineraryDays },
        userInfo: { language: 'en', adults: 1, children: 0, days: 3 }
      });
      setComparisonResults(response.comparisonResults);
    } catch (err) {
        console.error("Comparison failed", err);
    } finally {
        setIsComparing(false);
    }
  };
  
  // Hydration fix
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
        styles: {
            active: { opacity: '0.4' },
        },
    }),
  };

  return (
    <DndContext 
        id="workspace-dnd-context"
        sensors={sensors} 
        onDragStart={handleDragStart} 
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        collisionDetection={closestCorners}
    >
    <div className="grid lg:grid-cols-12 gap-6 lg:h-[calc(100vh-8rem)] h-auto">
      
      {/* LEFT: Discovery (3 cols) */}
      <div className="lg:col-span-3 space-y-4 lg:overflow-y-auto overflow-visible pr-2 pb-10 lg:pb-20 scrollbar-hide flex flex-col">
        <div className="sticky top-0 bg-background z-10 py-2 space-y-2 border-b pb-4 mb-2">
            <h2 className="text-lg font-semibold flex items-center gap-2">
                Explore
                {isLoadingCity && <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />}
            </h2>
            {/* City Switcher (Select) */}
            <Select value={currentCity} onValueChange={handleSwitchCity} disabled={isLoadingCity}>
                <SelectTrigger className="w-full bg-slate-50 border-slate-200">
                    <SelectValue placeholder="Select Destination" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="Tokyo">🇯🇵 Tokyo (東京)</SelectItem>
                    <SelectItem value="Osaka">🇯🇵 Osaka (大阪)</SelectItem>
                    <SelectItem value="Kyoto" disabled>🇯🇵 Kyoto (Coming Soon)</SelectItem>
                    <SelectItem value="Seoul" disabled>🇰🇷 Seoul (Coming Soon)</SelectItem>
                </SelectContent>
            </Select>
        </div>
        
        <div className="space-y-6 flex-1">
             <div className={isLoadingCity ? "opacity-50 pointer-events-none" : "space-y-6"}>
                
                {/* 1. Attractions */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                         <h3 className="text-sm font-semibold text-slate-900 border-l-4 border-orange-500 pl-2">Top Attractions</h3>
                         <Badge variant="secondary" className="text-[10px]">Must Visit</Badge>
                    </div>
                    <div className="space-y-3">
                        {currentData.attractions.map(attr => (
                            <ResourceCard 
                                key={attr.id} 
                                data={{...attr, type: "attraction"}} 
                                currencySymbol={currentData.locationInfo.currencySymbol}
                                onAdd={(id, type) => addItem(id, type)}
                                draggableId={`source-${attr.id}`}
                            />
                        ))}
                    </div>
                </div>

                {/* 2. City Passes */}
                 <div className="space-y-3">
                    <div className="flex items-center justify-between">
                         <h3 className="text-sm font-semibold text-slate-900 border-l-4 border-teal-500 pl-2">City Passes</h3>
                         <Badge variant="outline" className="text-[10px] text-teal-600 border-teal-200">Best Value</Badge>
                    </div>
                     <p className="text-[10px] text-muted-foreground">Add to check coverage</p>
                    <div className="space-y-3">
                        {currentData.attractionPasses.map(pass => (
                            <ResourceCard 
                                key={pass.id} 
                                data={{...pass, type: "pass"}} 
                                currencySymbol={currentData.locationInfo.currencySymbol}
                                onAdd={(id, type) => addItem(id, type)}
                                draggableId={`source-${pass.id}`}
                            />
                        ))}
                    </div>
                </div>
                
                 {/* 3. Transport */}
                 <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-slate-900 border-l-4 border-blue-500 pl-2">Transport</h3>
                    <div className="space-y-3">
                        {currentData.transportPasses.map(passGroup => (
                            // Render each variant or just the group? For simplified MVP, let's render standard tickets
                            // Or better: Render the "Group" as a pass card, but maybe just the first variant for display?
                            // Actually ResourceCard supports 'transport' type with 'price'
                            passGroup.variants.map(variant => (
                                <ResourceCard 
                                    key={variant.id}
                                    data={{
                                        id: variant.id,
                                        name: `${passGroup.name} - ${variant.name}`,
                                        price: variant.price,
                                        description: `${variant.durationHours} Hours Unlimited Subway`,
                                        type: "transport"
                                    }}
                                    currencySymbol={currentData.locationInfo.currencySymbol}
                                    onAdd={(id, type) => addItem(id, type)}
                                    draggableId={`source-${variant.id}`}
                                />
                            ))
                        ))}
                    </div>
                </div>

            </div>
        </div>
      </div>

      {/* MIDDLE: Itinerary (4 cols) */}
      <div className="lg:col-span-4 flex flex-col lg:h-full h-[600px] min-h-[500px]">
         <div className="flex flex-col gap-4 mb-4">
             <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">My Plan</h2>
                <div className="flex gap-2">
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-orange-600 bg-orange-50 hover:bg-orange-100"
                        onClick={() => addItem("transport_ride", "transport")}
                    >
                        + Subway Ride
                    </Button>
                </div>
             </div>

             <div className="flex gap-2 w-full">
                {comparisonResults ? (
                    <Button variant="outline" className="w-full" onClick={() => setComparisonResults(null)}>
                        Edit Plan
                    </Button>
                ) : (
                    <Button 
                        onClick={handleCompare} 
                        disabled={isComparing || itineraryDays.every(d => d.items.length === 0)}
                        className="w-full gap-2 shadow-sm"
                    >
                        {isComparing ? <Loader2 className="animate-spin w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                        Run Comparison
                    </Button>
                )}
             </div>
         </div>
         <div className="flex-1 overflow-hidden border rounded-xl shadow-inner bg-slate-50/50">
            <ItineraryBoard days={itineraryDays} onRemoveItem={removeItem} />
         </div>
      </div>

      {/* RIGHT: Comparison (5 cols) */}
      <div className="lg:col-span-5 lg:h-full h-auto lg:overflow-y-auto overflow-visible pb-20">
         <h2 className="text-lg font-semibold mb-4">Analysis</h2>
         {comparisonResults ? (
             <ComparisonTable results={comparisonResults} />
         ) : (
             <div className="h-64 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-muted-foreground p-8 text-center bg-slate-50">
                 <p className="mb-2">Drag items to your plan and click Compare</p>
                 <p className="text-xs">We will calculate the best combination of passes for you.</p>
             </div>
         )}
      </div>
      
      {/* Drag Overlay - Client Only Portal */}
      {mounted && createPortal(
          <DragOverlay dropAnimation={dropAnimation}>
            {activeDragItem ? (
                <div className="w-[300px] cursor-grabbing">
                    <div className="shadow-2xl ring-2 ring-primary rounded-xl overflow-hidden bg-background scale-105">
                         {activeDragType === "resource" ? (
                             <ResourceCard 
                             data={{...activeDragItem, type: "attraction"}} 
                             currencySymbol={currentData.locationInfo.currencySymbol} 
                          />
                         ) : (
                             // Itinerary Item Preview
                             <div className="bg-white border p-3 rounded-lg shadow-lg flex items-center gap-3">
                                 <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">?</div>
                                 <div className="font-bold text-sm">{activeDragItem.id || 'Item'}</div>
                             </div>
                         )}
                    </div>
                </div>
            ) : null}
        </DragOverlay>,
        document.body
      )}

    </div>
    </DndContext>
  );
}
