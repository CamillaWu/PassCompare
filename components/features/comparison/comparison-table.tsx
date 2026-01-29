"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, TrendingDown } from "lucide-react";
import { ComparisonResult, ComparisonComponent } from "@/lib/types/schema";
import { cn } from "@/lib/utils";

interface ComparisonTableProps {
  results: ComparisonResult[];
}

export function ComparisonTable({ results }: ComparisonTableProps) {
  // Find key plans
  const bestValuePlan = results.find(r => r.isBestValue);
  const baselinePlan = results.find(r => !r.isBestValue) || results[0];

  // Helper to format currency
  const fmt = (price: number) => 
    new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY', maximumFractionDigits:0 }).format(price);

  return (
    <Card className="w-full overflow-hidden border-teal-100 shadow-sm">
        <CardHeader className="bg-gradient-to-r from-orange-50 to-white border-b pb-4">
            <CardTitle className="text-xl flex items-center gap-2">
                <TrendingDown className="text-primary w-6 h-6" />
                Price Comparison
            </CardTitle>
        </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[40%] pl-6">Component</TableHead>
              {results.map((plan) => (
                <TableHead 
                    key={plan.planId} 
                    className={cn(
                        "text-center align-bottom pb-4",
                        plan.isBestValue ? "bg-orange-50/50" : ""
                    )}
                >
                  <div className="flex flex-col items-center gap-2">
                    {plan.isBestValue && (
                        <Badge className="bg-teal-600 hover:bg-teal-700 text-white mb-1">
                            Best Value
                        </Badge>
                    )}
                    <span className={cn("font-bold text-lg", plan.isBestValue ? "text-primary" : "text-slate-700")}>
                        {plan.planName}
                    </span>
                    <span className="text-2xl font-outfit font-bold text-slate-900" suppressHydrationWarning>
                        {fmt(plan.price_total)}
                    </span>
                    {plan.savings && plan.savings > 0 && (
                        <span className="text-xs font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full" suppressHydrationWarning>
                            Save {fmt(plan.savings)}
                        </span>
                    )}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* Normalize rows is complex, for MVP simply iterating components of Best Value and trying to match or just listing totals? 
                Actually, simpler to list distinct components found across plans or just show totals?
                Spec 5.5 implies "Matrix View".
                Let's list all distinctive components from all plans combined (union of IDs).
            */} 
            {/* Simplified for MVP: Just render rows based on the components of the Baseline (Standard) and show how they are covered in Best Value */}
            
             <TableRow>
                <TableCell className="font-medium pl-6 py-4 text-slate-500">
                    Configuration
                </TableCell>
                {results.map(plan => (
                    <TableCell key={plan.planId} className={cn("align-top p-4", plan.isBestValue ? "bg-orange-50/30" : "")}>
                         <div className="space-y-3">
                            {plan.components.map((comp, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-sm border-b border-dashed border-slate-100 last:border-0 pb-2 last:pb-0">
                                    <div className="mt-0.5 text-slate-400">
                                        {comp.qty && comp.qty > 1 ? `${comp.qty}x` : '•'}
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-medium text-slate-800">
                                            {comp.name}
                                        </div>
                                        {comp.notes && (
                                            <div className="text-xs text-slate-500 mt-0.5">
                                                {comp.notes}
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-slate-600 font-mono text-xs" suppressHydrationWarning>
                                        {fmt(comp.subtotal)}
                                    </div>
                                </div>
                            ))}
                         </div>
                    </TableCell>
                ))}
             </TableRow>

             {/* Total Row */}
             <TableRow className="bg-slate-50/50 font-bold">
                 <TableCell className="pl-6">Total Estimated</TableCell>
                 {results.map(plan => (
                     <TableCell key={plan.planId} className={cn("text-center text-lg", plan.isBestValue ? "text-primary bg-orange-100/50" : "text-slate-600")}>
                         {fmt(plan.price_total)}
                     </TableCell>
                 ))}
             </TableRow>

          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
