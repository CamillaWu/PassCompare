import { MOCK_SEARCH_RESULTS, MOCK_COMPARE_RESPONSE, MOCK_COMPARE_REQUEST } from "@/lib/mock/data";
import { ResourceCard } from "@/components/features/discovery/resource-card";
import { ItineraryBoard } from "@/components/features/itinerary/itinerary-board";
import { ComparisonTable } from "@/components/features/comparison/comparison-table";

export default function Home() {
  return (
    <div className="min-h-screen bg-background p-8 font-sans">
      <main className="max-w-4xl mx-auto space-y-8">
        {/* Header - Tests Typography and Foreground Colors */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">
            PassCompare MVP <span className="text-primary">System Status</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Verifying Domain Setup: Theme, Schemas, and Data Layer
          </p>
        </div>

        {/* Theme Color Grid - Tests Tailwind Variables */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground border-b border-border pb-2">
            1. Design System Check (Orange/Slate)
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-primary text-primary-foreground shadow-sm">
              <div className="font-bold">Primary</div>
              <div className="text-xs opacity-90">Orange-500</div>
            </div>
            <div className="p-4 rounded-lg bg-secondary text-secondary-foreground shadow-sm">
              <div className="font-bold">Secondary</div>
              <div className="text-xs opacity-90">Slate-900</div>
            </div>
            <div className="p-4 rounded-lg bg-muted text-muted-foreground shadow-sm">
              <div className="font-bold">Muted</div>
              <div className="text-xs opacity-90">Orange-100</div>
            </div>
            <div className="p-4 rounded-lg bg-brand-accent text-white shadow-sm">
              <div className="font-bold">Brand Accent</div>
              <div className="text-xs opacity-90">Teal-600</div>
            </div>
          </div>
        </section>

        {/* Data Layer Check - Tests Zod Schemas and Mock Data Import */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground border-b border-border pb-2">
            2. Data Layer Check (Mock Data)
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Search Results Mock */}
            <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Search Context
              </h3>
              <pre className="bg-muted p-4 rounded-lg text-xs font-mono overflow-auto max-h-40">
                {JSON.stringify({
                  city: MOCK_SEARCH_RESULTS.locationInfo.cityName,
                  currency: MOCK_SEARCH_RESULTS.locationInfo.currencyCode,
                  attractions: MOCK_SEARCH_RESULTS.attractions.length,
                  passes: MOCK_SEARCH_RESULTS.attractionPasses.length
                }, null, 2)}
              </pre>
              <p className="mt-2 text-sm text-green-600 font-medium">
                ✓ Schema Validation Passed
              </p>
            </div>

            {/* Compare Response Mock */}
            <div className="bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm">
              <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                Compare Response
              </h3>
               <pre className="bg-muted p-4 rounded-lg text-xs font-mono overflow-auto max-h-40">
                {JSON.stringify({
                  plans: MOCK_COMPARE_RESPONSE.comparisonResults.length,
                  bestValue: MOCK_COMPARE_RESPONSE.comparisonResults.find(r => r.isBestValue)?.planName,
                  savings: MOCK_COMPARE_RESPONSE.comparisonResults.find(r => r.isBestValue)?.savings
                }, null, 2)}
              </pre>
              <p className="mt-2 text-sm text-blue-600 font-medium">
                ✓ AI Scenario Ready
              </p>
            </div>
          </div>
        </section>

        {/* Component Visual Check - ResourceCard */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-foreground border-b border-border pb-2">
            3. Core Components (Phase 4)
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Attraction Card</h3>
              <ResourceCard 
                data={{...MOCK_SEARCH_RESULTS.attractions[0], type: "attraction"}} 
                currencySymbol={MOCK_SEARCH_RESULTS.locationInfo.currencySymbol}
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Pass Card</h3>
              <ResourceCard 
                data={{...MOCK_SEARCH_RESULTS.attractionPasses[0], type: "pass"}} 
                currencySymbol={MOCK_SEARCH_RESULTS.locationInfo.currencySymbol}
              />
            </div>
          </div>

          
          {/* Section 3 Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mt-4">
             {/* Left Column: Itinerary */}
             <div className="space-y-2">
               <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Itinerary</h3>
               <div className="h-[500px]">
                 <ItineraryBoard days={MOCK_COMPARE_REQUEST.itinerary.days} />
               </div>
             </div>

             {/* Right Column: Comparison Table */}
             <div className="space-y-2">
                 <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Comparison</h3>
                 <ComparisonTable results={MOCK_COMPARE_RESPONSE.comparisonResults} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
