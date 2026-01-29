import { 
  CompareRequest, 
  ComparisonResult, 
  ComparisonComponent,
  ItineraryItem,
  SearchContext
} from "@/lib/types/schema";
import { MOCK_SEARCH_RESULTS } from "@/lib/mock/data"; // For MVP we access mock DB directly

// Constants for MVP Simulation
const AVG_SUBWAY_RIDE_COST = 210; // JPY (Approx. Tokyo Metro avg)

export class PricingEngine {
  
  /**
   * Main Entry Point: Analyze itinerary and return comparison results
   */
  static async calculate(request: CompareRequest): Promise<ComparisonResult[]> {
    const results: ComparisonResult[] = [];
    const itineraryItems = request.itinerary.days.flatMap(d => d.items);

    // 1. Calculate Baseline (All single tickets / Pay-as-you-go)
    const baseline = this.calculateBaseline(itineraryItems);
    results.push(baseline);

    // 2. Evaluate Strategies (e.g., Tokyo Subway Ticket 24h/48h/72h)
    // For MVP, we specifically check the "Tokyo Subway Ticket" variants
    const subwayPassGroup = MOCK_SEARCH_RESULTS.transportPasses.find(p => p.id === "pass_transport_tokyo_subway_01");
    
    if (subwayPassGroup) {
      for (const variant of subwayPassGroup.variants) {
         const strategy = this.evaluatePassStrategy(itineraryItems, variant, baseline.price_total);
         results.push(strategy);
      }
    }

    // 3. Rank Results (Find best value)
    // Sort by Total Price Ascending
    results.sort((a, b) => a.price_total - b.price_total);

    // Mark the winner
    // If savings < 0 (i.e. pass is more expensive), baseline wins.
    const winner = results[0];
    winner.isBestValue = true;
    winner.savings = baseline.price_total - winner.price_total;

    return results;
  }

  // -- Private Helpers --

  private static calculateBaseline(items: ItineraryItem[]): ComparisonResult {
    const components: ComparisonComponent[] = [];
    let total = 0;

    // A. Aggregate Ticket Costs
    const ticketItems = items.filter(i => i.type === 'ticket');
    // Group by ID to make receipt cleaner
    const ticketGroups = this.groupBy(ticketItems, i => i.id || 'unknown');
    
    for (const [id, group] of Object.entries(ticketGroups)) {
       // Look up price in "DB" (Mock Data)
       const attraction = MOCK_SEARCH_RESULTS.attractions.find(a => a.id === id);
       const price = attraction ? Math.min(...attraction.ticketOptions.map(t => t.price.amount)) : 0;
       
       const subtotal = price * group.length;
       total += subtotal;
       
       components.push({
         name: attraction?.name || 'Unknown Ticket',
         type: 'ticket',
         qty: group.length,
         price_unit: price,
         subtotal: subtotal
       });
    }

    // B. Aggregate Transport Costs (Pay-as-you-go)
    const transportItems = items.filter(i => i.type === 'transport');
    if (transportItems.length > 0) {
       const subtotal = transportItems.length * AVG_SUBWAY_RIDE_COST;
       total += subtotal;
       components.push({
           name: "Standard Metro Fare (IC Card)",
           type: "transport",
           qty: transportItems.length,
           price_unit: AVG_SUBWAY_RIDE_COST,
           subtotal: subtotal,
           notes: "Estimated based on average ride"
       });
    }

    return {
        planId: "baseline_pay_as_you_go",
        planName: "Pay As You Go (IC Card)",
        price_total: total,
        components,
        isBestValue: false,
        savings: 0 // Baseline has 0 savings relative to self
    };
  }

  private static evaluatePassStrategy(items: ItineraryItem[], passVariant: any, baselineTotal: number): ComparisonResult {
      const components: ComparisonComponent[] = [];
      let total = 0;

      // 1. Cost of the Pass itself
      total += passVariant.price.amount;
      components.push({
          name: passVariant.name,
          type: "pass",
          qty: 1,
          price_unit: passVariant.price.amount,
          subtotal: passVariant.price.amount,
          notes: "Unlimited Rides Covered"
      });

      // 2. Add cost of UNCOVERED items (Tickets)
      // (Assumption: Subway Pass covers ALL 'transport' items, covers NO 'ticket' items)
      // In a real engine, we would check `pass.covered_types`
      
      const ticketItems = items.filter(i => i.type === 'ticket');
      const ticketGroups = this.groupBy(ticketItems, i => i.id || 'unknown');

      for (const [id, group] of Object.entries(ticketGroups)) {
        const attraction = MOCK_SEARCH_RESULTS.attractions.find(a => a.id === id);
        const price = attraction ? Math.min(...attraction.ticketOptions.map(t => t.price.amount)) : 0;
        
        const subtotal = price * group.length;
        total += subtotal;
        
        components.push({
          name: attraction?.name || 'Unknown Ticket',
          type: 'ticket',
          qty: group.length,
          price_unit: price,
          subtotal: subtotal,
          notes: "Not covered by pass"
        });
     }

     // 3. Transport Items -> Cost is 0 (Covered)
     // We don't add them to components as cost, or maybe show them as 0?
     // Let's show "Transport Savings" implicitly by not charging for them.

     return {
         planId: `strategy_${passVariant.id}`,
         planName: passVariant.name,
         price_total: total,
         components,
         isBestValue: false, // Calculated later
         savings: baselineTotal - total
     };
  }

  // Utility
  private static groupBy<T>(array: T[], keyFn: (item: T) => string): Record<string, T[]> {
      return array.reduce((acc, item) => {
          const key = keyFn(item);
          if (!acc[key]) acc[key] = [];
          acc[key].push(item);
          return acc;
      }, {} as Record<string, T[]>);
  }
}
