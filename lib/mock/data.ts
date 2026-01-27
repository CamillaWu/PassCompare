import { SearchResults, CompareResponse, CompareRequest } from "@/lib/types/schema";

export const MOCK_SEARCH_RESULTS: SearchResults = {
  meta: {
    generated_at: "2025-08-21T08:15:30Z",
    source_count: 12,
  },
  locationInfo: {
    cityName: "東京",
    countryName: "日本",
    currencyCode: "JPY",
    currencySymbol: "¥",
  },
  attractions: [
    {
      id: "attr_TYO_001",
      name: "東京晴空塔 (Tokyo Skytree)",
      isPopular: true,
      description: "位於東京墨田區的電波塔與瞭望台，是世界最高的自立式電波塔。",
      imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Tokyo_Sky_Tree_2014_%E2%85%A2.jpg/800px-Tokyo_Sky_Tree_2014_%E2%85%A2.jpg", // Wiki Commons placeholder
      officialWebsite: "https://www.tokyo-skytree.jp/",
      ticketOptions: [
        {
          id: "tkt_SKYTREE_01",
          name: "天望甲板 + 天望回廊 (成人)",
          price: 3100,
          description: "成人票，含 350m 天望甲板與 450m 天望回廊。",
          coveredByPasses: [
            { passId: "pass_ATT_TYO_01", passName: "東京樂享周遊券" }
          ],
        },
        {
            id: "tkt_SKYTREE_02",
            name: "天望甲板 (成人)",
            price: 2100,
            description: "僅含 350m 天望甲板。",
        }
      ],
    },
    {
        id: "attr_TYO_002",
        name: "東京鐵塔 (Tokyo Tower)",
        isPopular: true,
        ticketOptions: [
            {
                id: "tkt_TOWER_01",
                name: "Main Deck (150m)",
                price: 1200,
            }
        ]
    },
    {
        id: "attr_TYO_003",
        name: "teamLab Planets TOKYO",
        isPopular: true,
        ticketOptions: [
            {
                id: "tkt_TEAMLAB_01",
                name: "入場券 (成人)",
                price: 3800,
            }
        ]
    }
  ],
  attractionPasses: [
    {
      id: "pass_ATT_TYO_01",
      name: "東京樂享周遊券 (Have Fun in Tokyo)",
      price: 5000,
      validityDescription: "啟用後連續 7 天內有效，任選 3 個景點。",
      coveredTicketIds: ["tkt_SKYTREE_01", "tkt_TOWER_01", "tkt_TEAMLAB_01"],
      hasFastPass: false,
    },
  ],
  transportPasses: [
    {
      id: "pass_group_TRN_TYO_Subway",
      name: "東京地鐵通票 (Tokyo Subway Ticket)",
      type: "subway",
      variants: [
        { id: "pass_TRN_TYO_24h", name: "24小時券", price: 800, durationHours: 24 },
        { id: "pass_TRN_TYO_48h", name: "48小時券", price: 1200, durationHours: 48 },
        { id: "pass_TRN_TYO_72h", name: "72小時券", price: 1500, durationHours: 72 },
      ],
    },
  ],
};

export const MOCK_COMPARE_REQUEST: CompareRequest = {
    searchContext: {
        locationInfo: MOCK_SEARCH_RESULTS.locationInfo,
        attractions: MOCK_SEARCH_RESULTS.attractions.map(a => ({
            id: a.id,
            ticketOptions: a.ticketOptions.map(t => ({ id: t.id, price: t.price }))
        })),
        attractionPasses: MOCK_SEARCH_RESULTS.attractionPasses.map(p => ({
            id: p.id,
            price: p.price,
            coveredTicketIds: p.coveredTicketIds
        })),
        transportPasses: MOCK_SEARCH_RESULTS.transportPasses.map(p => ({
            id: p.id,
            variants: p.variants.map(v => ({ id: v.id, price: v.price, durationHours: v.durationHours }))
        }))
    },
    itinerary: {
        days: [
            {
                dayIndex: 1,
                items: [
                    { type: 'ticket', id: 'tkt_SKYTREE_01' },
                    { type: 'ticket', id: 'tkt_TEAMLAB_01' },
                    { type: 'transport', id: 'pass_TRN_TYO_24h' } // User manually selected sub-optimal pass for demo
                ]
            },
            {
                dayIndex: 2,
                items: [
                    { type: 'ticket', id: 'tkt_TOWER_01' },
                ]
            }
        ]
    },
    userInfo: {
        language: 'zh-TW',
        adults: 1,
        children: 0,
        days: 3
    }
}


export const MOCK_COMPARE_RESPONSE: CompareResponse = {
  meta: {
    generated_at: "2025-08-22T09:00:00Z",
    source_count: 5,
  },
  comparisonResults: [
    {
      planId: "plan_best_value",
      planName: "最划算方案 (Best Value)",
      isBestValue: true,
      currency: "JPY",
      price_total: 6500, // 5000 (Pass) + 1500 (Subway 72h)
      tax_included: true,
      savings: 2400, // Baseline: 3100+3800+1200+800=8900. Savings: 8900-6500=2400.
      components: [
        {
            type: "pass",
            id: "pass_ATT_TYO_01",
            name: "東京樂享周遊券",
            qty: 1,
            unit_price: 5000,
            subtotal: 5000,
            notes: "覆蓋：晴空塔、teamLab、東京鐵塔"
        },
        {
            type: "pass",
            id: "pass_TRN_TYO_72h",
            name: "Tokyo Subway Ticket 72h",
            qty: 1,
            unit_price: 1500,
            subtotal: 1500,
            notes: "覆蓋所有地鐵交通 (建議替換原選 24h)"
        }
      ],
      coverage: [
          { id: "tkt_SKYTREE_01", name: "晴空塔", via_pass_id: "pass_ATT_TYO_01" },
          { id: "tkt_TEAMLAB_01", name: "teamLab", via_pass_id: "pass_ATT_TYO_01" },
          { id: "tkt_TOWER_01", name: "東京鐵塔", via_pass_id: "pass_ATT_TYO_01" }
      ]
    },
    {
      planId: "plan_baseline",
      planName: "單買方案 (Baseline)",
      isBestValue: false,
      currency: "JPY",
      price_total: 8900,
      tax_included: true,
      savings: 0,
      components: [
        { type: "ticket", id: "tkt_SKYTREE_01", name: "晴空塔套票", unit_price: 3100, subtotal: 3100 },
        { type: "ticket", id: "tkt_TEAMLAB_01", name: "teamLab Planets", unit_price: 3800, subtotal: 3800 },
        { type: "ticket", id: "tkt_TOWER_01", name: "東京鐵塔 Main Deck", unit_price: 1200, subtotal: 1200 },
        { type: "transport", id: "pass_TRN_TYO_24h", name: "Tokyo Subway 24h", unit_price: 800, subtotal: 800 }
      ]
    }
  ],
  aiSummary: "此行程包含三個主要景點與地鐵移動。**最划算方案**建議購買「東京樂享周遊券」搭配「地鐵 72 小時券」，總價 ¥6,500，相比單獨購票可節省 ¥2,400 (約 27%)。樂享周遊券可直接覆蓋晴空塔、teamLab 與東京鐵塔，且地鐵券升級為 72 小時更能涵蓋完整行程。"
};
