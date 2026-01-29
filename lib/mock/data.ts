import { SearchResults, CompareResponse, CompareRequest } from "@/lib/types/schema";

// --- Tokyo Data ---
export const TOKYO_DATA: SearchResults = {
  meta: { generated_at: "2025-08-21T08:15:30Z", source_count: 12 },
  locationInfo: { cityName: "東京", countryName: "日本", currencyCode: "JPY", currencySymbol: "¥" },
  attractions: [
    {
      id: "attr_TYO_001",
      name: "東京晴空塔 (Tokyo Skytree)",
      isPopular: true,
      description: "東京的天際線地標，高達 634 公尺。在天望甲板可俯瞰關東平原，天氣好時更能遠眺富士山絕景。",
      imageUrl: "https://placehold.co/800x600?text=Tokyo+Skytree",
      officialWebsite: "https://www.tokyo-skytree.jp/",
      ticketOptions: [
        {
          id: "tkt_SKYTREE_01",
          name: "天望甲板 + 天望回廊 (成人)",
          price: 3100,
          description: "包含 350m 天望甲板與 450m 天望回廊的完整體驗套票。",
          coveredByPasses: [{ passId: "pass_ATT_TYO_01", passName: "東京樂享周遊券" }],
        },
        {
            id: "tkt_SKYTREE_02",
            name: "天望甲板 (成人)",
            price: 2100,
            description: "僅參觀 350m 天望甲板區域。",
        }
      ],
    },
    {
        id: "attr_TYO_002",
        name: "東京鐵塔 (Tokyo Tower)",
        isPopular: true,
        description: "象徵東京的經典紅塔，浪漫與歷史的結合。Main Deck (150m) 提供迷人的城市夜景體驗。",
        ticketOptions: [{ id: "tkt_TOWER_01", name: "Main Deck (150m)", price: 1200 }]
    },
    {
        id: "attr_TYO_003",
        name: "teamLab Planets TOKYO",
        isPopular: true,
        description: "身臨其境的數位藝術展，赤腳走入水中與花朵交織的夢幻世界，是全球最熱門的打卡聖地。",
        ticketOptions: [{ id: "tkt_TEAMLAB_01", name: "入場券 (成人)", price: 3800 }]
    }
  ],
  attractionPasses: [
    {
      id: "pass_ATT_TYO_01",
      name: "東京樂享周遊券 (Have Fun in Tokyo)",
      price: 5000,
      validityDescription: "啟用後連續 7 天內有效，任選 3 個熱門設施或體驗 (如晴空塔、teamLab、美食券)。",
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

// --- Osaka Data ---
export const OSAKA_DATA: SearchResults = {
    meta: { generated_at: "2025-08-21T08:15:30Z", source_count: 8 },
    locationInfo: { cityName: "大阪", countryName: "日本", currencyCode: "JPY", currencySymbol: "¥" },
    attractions: [
        {
            id: "attr_OSA_001",
            name: "日本環球影城 (USJ)",
            isPopular: true,
            description: "亞洲首屈一指的主題樂園，盡情探索哈利波特魔法世界與超級任天堂世界的無限樂趣。",
            imageUrl: "https://placehold.co/800x600?text=Universal+Studios+Japan",
            ticketOptions: [
                { id: "tkt_USJ_1DAY", name: "1日券 (成人)", price: 8600 }
            ]
        },
        {
            id: "attr_OSA_002",
            name: "大阪城天守閣 (Osaka Castle)",
            isPopular: true,
            description: "豐臣秀吉的歷史名城，登上天守閣可一覽大阪公園四季美景，是大阪最具代表性的歷史地標。",
            ticketOptions: [
                { 
                    id: "tkt_OSACASTLE", 
                    name: "入館券", 
                    price: 600,
                    coveredByPasses: [{ passId: "pass_ATT_OSA_AMAZING", passName: "大阪周遊卡" }]
                }
            ]
        },
        {
            id: "attr_OSA_003",
            name: "梅田藍天大廈 (Umeda Sky Building)",
            isPopular: true,
            description: "被譽為未來凱旋門的壯觀建築，其空中庭園展望台可享受 360 度無死角的大阪璀璨夜景。",
            ticketOptions: [
                { 
                    id: "tkt_UMEDA_SKY", 
                    name: "空中庭園展望台", 
                    price: 1500,
                    coveredByPasses: [{ passId: "pass_ATT_OSA_AMAZING", passName: "大阪周遊卡" }]
                }
            ]
        }
    ],
    attractionPasses: [
        {
            id: "pass_ATT_OSA_AMAZING",
            name: "大阪周遊卡 (Osaka Amazing Pass)",
            price: 2800,
            validityDescription: "1日無限次搭乘大阪地鐵巴士，並可免費進入 40+ 個觀光景點 (含大阪城、通天閣、摩天輪等)。",
            coveredTicketIds: ["tkt_OSACASTLE", "tkt_UMEDA_SKY"],
            hasFastPass: true
        }
    ],
    transportPasses: [
        {
            id: "pass_group_TRN_OSA_METRO",
            name: "大阪地鐵巴士乘車券 (Osaka Metro Pass)",
            type: "subway",
            variants: [
                { id: "pass_TRN_OSA_1DAY", name: "1日券", price: 820, durationHours: 24 } // Approx price
            ]
        }
    ]
};

const MOCK_DB: Record<string, SearchResults> = {
    "tokyo": TOKYO_DATA,
    "東京": TOKYO_DATA,
    "osaka": OSAKA_DATA,
    "大阪": OSAKA_DATA
};

export function getMockData(city: string): SearchResults {
    const normalizedCity = city.toLowerCase().trim();
    return MOCK_DB[normalizedCity] || TOKYO_DATA; // Default to Tokyo
}

export const MOCK_SEARCH_RESULTS: SearchResults = {
    ...TOKYO_DATA, // Base metadata
    attractions: [...TOKYO_DATA.attractions, ...OSAKA_DATA.attractions],
    attractionPasses: [...TOKYO_DATA.attractionPasses, ...OSAKA_DATA.attractionPasses],
    transportPasses: [...TOKYO_DATA.transportPasses, ...OSAKA_DATA.transportPasses]
};

export const MOCK_COMPARE_REQUEST: CompareRequest = {
    searchContext: {
        locationInfo: TOKYO_DATA.locationInfo,
        attractions: TOKYO_DATA.attractions.map(a => ({
            id: a.id,
            ticketOptions: a.ticketOptions.map(t => ({ id: t.id, price: t.price }))
        })),
        attractionPasses: TOKYO_DATA.attractionPasses.map(p => ({
            id: p.id,
            price: p.price,
            coveredTicketIds: p.coveredTicketIds
        })),
        transportPasses: TOKYO_DATA.transportPasses.map(p => ({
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
                    { type: 'transport', id: 'pass_TRN_TYO_24h' }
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
