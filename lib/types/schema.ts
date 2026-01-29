import { z } from "zod";

// ==========================================
// Shared Schemas
// ==========================================

export const MetaSchema = z.object({
  generated_at: z.string().datetime(),
  source_count: z.number().int().nonnegative(),
  flags: z.array(z.string()).optional(), // e.g., 'FX_STALE', 'PARTIAL_DATA'
});

export const LocationInfoSchema = z.object({
  cityName: z.string(),
  countryName: z.string(),
  currencyCode: z.string(), // ISO 4217, e.g., 'JPY'
  currencySymbol: z.string(), // e.g., '¥'
});

// ==========================================
// Context_Out_1: Search Results
// ==========================================

export const TicketOptionSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().nonnegative(),
  description: z.string().optional(),
  termsUrl: z.string().url().optional(),
  buyUrl: z.string().url().optional(),
  last_update: z.string().datetime().optional(),
  coveredByPasses: z.array(
    z.object({
      passId: z.string(),
      passName: z.string(),
    })
  ).optional(),
});

export const AttractionSchema = z.object({
  id: z.string(),
  name: z.string(),
  isPopular: z.boolean().optional(),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
  officialWebsite: z.string().url().optional(),
  ticketOptions: z.array(TicketOptionSchema).min(1),
});

export const AttractionPassSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().nonnegative(),
  validityDescription: z.string(),
  coveredTicketIds: z.array(z.string()),
  hasFastPass: z.boolean().optional(),
  termsUrl: z.string().url().optional(),
  buyUrl: z.string().url().optional(),
  last_update: z.string().datetime().optional(),
});

export const TransportVariantSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number().nonnegative(),
  durationHours: z.number().int().positive(),
});

export const TransportPassSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(["subway", "jr", "bus", "tram", "ferry"]),
  variants: z.array(TransportVariantSchema).min(1),
  termsUrl: z.string().url().optional(),
  buyUrl: z.string().url().optional(),
  last_update: z.string().datetime().optional(),
});

export const SearchResultsSchema = z.object({
  meta: MetaSchema,
  locationInfo: LocationInfoSchema,
  attractions: z.array(AttractionSchema),
  attractionPasses: z.array(AttractionPassSchema),
  transportPasses: z.array(TransportPassSchema),
});

export type SearchResults = z.infer<typeof SearchResultsSchema>;

// ==========================================
// Context_In_2: Compare Request
// ==========================================

export const SearchContextSchema = z.object({
  locationInfo: z.object({
    cityName: z.string(),
    countryName: z.string().optional(),
    currencyCode: z.string(),
    currencySymbol: z.string().optional(),
  }),
  attractions: z.array(
    z.object({
      id: z.string(),
      ticketOptions: z.array(z.object({ id: z.string(), price: z.number() })),
    })
  ),
  attractionPasses: z.array(
    z.object({
      id: z.string(),
      price: z.number(),
      coveredTicketIds: z.array(z.string()),
    })
  ),
  transportPasses: z.array(
    z.object({
      id: z.string(),
      variants: z.array(
        z.object({
          id: z.string(),
          price: z.number(),
          durationHours: z.number(),
        })
      ),
    })
  ),
});

export const ItineraryItemSchema = z.object({
  instanceId: z.string().optional(), // Unique ID for Drag&Drop (added in Phase 7)
  type: z.enum(["ticket", "transport", "custom"]),
  id: z.string().optional(), // Required if type is ticket or transport
  name: z.string().optional(), // Required if type is custom
});

export const ItineraryDaySchema = z.object({
  dayIndex: z.number().int().positive(),
  items: z.array(ItineraryItemSchema),
});

export const UserInfoSchema = z.object({
  language: z.string(),
  adults: z.number().int().nonnegative(),
  children: z.number().int().nonnegative(),
  days: z.number().int().positive(),
  constraints: z.object({
    sort: z.enum(["price", "value", "time", "coverage", "custom"]).optional(),
    currency: z.string().optional(),
  }).optional(),
});

export const CompareRequestSchema = z.object({
  searchContext: SearchContextSchema,
  itinerary: z.object({
    days: z.array(ItineraryDaySchema),
  }),
  userInfo: UserInfoSchema,
});

export type CompareRequest = z.infer<typeof CompareRequestSchema>;

// ==========================================
// Context_Out_2: Compare Response (Comparison Results)
// ==========================================

export const ComponentSchema = z.object({
  type: z.enum(["ticket", "pass", "transport"]),
  id: z.string().optional(),
  name: z.string(),
  qty: z.number().optional(),
  unit_price: z.number().optional(),
  subtotal: z.number(),
  tax_included: z.boolean().optional(),
  terms_url: z.string().url().optional(),
  buy_url: z.string().url().optional(),
  notes: z.string().optional(),
});

export const ComparisonResultSchema = z.object({
  planId: z.string().optional(),
  planName: z.string(),
  isBestValue: z.boolean(),
  currency: z.string(),
  price_total: z.number(),
  tax_included: z.boolean(),
  savings: z.number().optional(),
  validity: z.object({
      type: z.enum(["continuous_hours", "consecutive_days", "calendar_days", "date_range"]).optional(),
      value: z.number().optional(),
      start: z.string().optional(),
      end: z.string().optional(),
      notes: z.string().optional(),
  }).optional(),
  coverage: z.array(
      z.object({
          id: z.string(), 
          name: z.string().optional(), 
          type: z.enum(["ticket", "pass", "transport"]).optional(),
          via_pass_id: z.string().optional()
      })
  ).optional(),
  flags: z.array(z.string()).optional(),
  confidence: z.number().min(0).max(1).optional(),
  components: z.array(ComponentSchema),
});

export const CompareResponseSchema = z.object({
  meta: MetaSchema,
  comparisonResults: z.array(ComparisonResultSchema),
  aiSummary: z.string().optional(),
});

export type CompareResponse = z.infer<typeof CompareResponseSchema>;

// Export inferred types for UI components
export type Attraction = z.infer<typeof AttractionSchema>;
export type AttractionPass = z.infer<typeof AttractionPassSchema>;
export type TransportVariant = z.infer<typeof TransportVariantSchema>;
export type ItineraryDay = z.infer<typeof ItineraryDaySchema>;
export type ItineraryItem = z.infer<typeof ItineraryItemSchema>;
export type ComparisonResult = z.infer<typeof ComparisonResultSchema>;
export type ComparisonComponent = z.infer<typeof ComponentSchema>;

