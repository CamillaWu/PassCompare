import { PassSchema, type Pass } from "../../types/schema";

/**
 * Swiss Travel Pass Flex 3 days：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish stpflex_15 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-stpflex_3-2026-12-09T11-25-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 起算方式：讀到的值沒通過檢查，留空（不影響金額）
 *   - 效期：條款寫「N 個月」，照讀條款規則取最短天數（1 個月＝28 天）
 *   - 同系列「Swiss Travel Pass Flex 3 days」的規則，價格 519、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const SWISS_TRAVEL_PASS_FLEX_15: Pass = PassSchema.parse({
  "id": "pass_TRN_CHE_STPF15",
  "name": "15 天",
  "category": "transport",
  "price": 519,
  "validity": {
    "type": "flexible_days",
    "days": 15,
    "withinDays": 28
  },
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Rigi",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sts_flex",
          "quote": "Mountain excursions included: Rigi, Stanserhorn and Stoos"
        },
        {
          "sourceId": "sts_mtn",
          "quote": "Fully covered by the Swiss Travel Pass (Flex)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stanserhorn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sts_flex",
          "quote": "Mountain excursions included: Rigi, Stanserhorn and Stoos"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stoos",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sts_flex",
          "quote": "Mountain excursions included: Rigi, Stanserhorn and Stoos"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Jungfraujoch",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sts_mtn",
          "quote": "25% discount with the Swiss Travel Pass (Flex)"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Gornergrat",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sts_mtn",
          "quote": "50% discount with the Swiss Travel Pass (Flex)"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Free admission to more than 500 museums",
      "offer": {
        "kind": "other",
        "text": "免費參觀超過 500 間博物館"
      },
      "note": "僅在已啟用的旅行日有效",
      "evidence": [
        {
          "sourceId": "sts_flex",
          "quote": "Free admission to more than 500 museums on activated travel days."
        }
      ]
    },
    {
      "nameInTerms": "SBB RailAway",
      "offer": {
        "kind": "percent",
        "value": 50
      },
      "note": "享有最高 50% 折扣，僅在已啟用的旅行日有效",
      "evidence": [
        {
          "sourceId": "sts_flex",
          "quote": "Up to 50% discount on SBB RailAway offers"
        },
        {
          "sourceId": "sts_flex",
          "quote": "Discounts and free museum admission are valid on activated travel days only."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Swiss Travel System",
            "aliases": [
              "SBB",
              "SBB CFF FFS",
              "Schweizerische Bundesbahnen",
              "BLS",
              "BLS AG",
              "Zentralbahn",
              "PostAuto",
              "PostBus",
              "Matterhorn Gotthard Bahn",
              "Berner Oberland-Bahn",
              "Verkehrsbetriebe Zürich",
              "VBZ",
              "Verkehrsbetriebe Luzern",
              "SGV",
              "Schifffahrtsgesellschaft des Vierwaldstättersees",
              "Südostbahn",
              "Rhätische Bahn",
              "Montreux Oberland Bernois"
            ]
          }
        ],
        "modes": [
          "rail",
          "bus",
          "ferry",
          "tram",
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "sts_flex",
            "quote": "Travel anywhere in Switzerland by train, bus and boat."
          },
          {
            "sourceId": "sts_flex",
            "quote": "Unlimited travel by train, bus and boat"
          },
          {
            "sourceId": "sts_flex",
            "quote": "Unlimited use of public transport in more than 90 towns and cities"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Glacier Express",
        "kind": "surcharge",
        "note": "搭乘需預約座位或支付附加費",
        "evidence": [
          {
            "sourceId": "sts_flex",
            "quote": "Seat reservation and/or supplement is required on certain trains/buses/boats such as the Glacier Express, Bernina Express, Gotthard Panorama Express, and Palm Express."
          }
        ]
      },
      {
        "nameInTerms": "Bernina Express",
        "kind": "surcharge",
        "note": "搭乘需預約座位或支付附加費",
        "evidence": [
          {
            "sourceId": "sts_flex",
            "quote": "Seat reservation and/or supplement is required on certain trains/buses/boats such as the Glacier Express, Bernina Express, Gotthard Panorama Express, and Palm Express."
          }
        ]
      },
      {
        "nameInTerms": "Gotthard Panorama Express",
        "kind": "surcharge",
        "note": "搭乘需預約座位或支付附加費",
        "evidence": [
          {
            "sourceId": "sts_flex",
            "quote": "Seat reservation and/or supplement is required on certain trains/buses/boats such as the Glacier Express, Bernina Express, Gotthard Panorama Express, and Palm Express."
          }
        ]
      },
      {
        "nameInTerms": "Palm Express",
        "kind": "surcharge",
        "note": "搭乘需預約座位或支付附加費",
        "evidence": [
          {
            "sourceId": "sts_flex",
            "quote": "Seat reservation and/or supplement is required on certain trains/buses/boats such as the Glacier Express, Bernina Express, Gotthard Panorama Express, and Palm Express."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "常住地必須在瑞士及列支敦斯登公國以外"
    },
    "note": "每天搭車前必須至 activateyourpass.com 啟用旅行日；折扣與免費參觀博物館等優惠僅在已啟用的旅行日當天有效。",
    "evidence": [
      {
        "sourceId": "sts_flex",
        "quote": "The use of a Swiss Travel Pass Flex requires permanent residence outside of Switzerland or the Principality of Liechtenstein."
      },
      {
        "sourceId": "sts_flex",
        "quote": "Travel days must be activated before each journey at activateyourpass.com"
      },
      {
        "sourceId": "sts_flex",
        "quote": "Discounts and free museum admission are valid on activated travel days only."
      }
    ]
  },
  "provenance": {
    "source_name": "Swiss Travel Pass Flex（Swiss Travel System 官方 Travel Trade）",
    "source_url": "https://www.travelswitzerland.com/all-in-one-travel-services-tickets-and-passes/swiss-travel-pass-flex/",
    "fetched_at": "2026-12-09T11:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "sts_flex",
      "tier": "terms",
      "name": "Swiss Travel Pass Flex（Swiss Travel System 官方 Travel Trade）",
      "url": "https://www.travelswitzerland.com/all-in-one-travel-services-tickets-and-passes/swiss-travel-pass-flex/",
      "fetched_at": "2026-12-09T11:30:00Z"
    },
    {
      "id": "sts_mtn",
      "tier": "official_other",
      "name": "登山鐵道對 Swiss Travel Pass 與半價卡的折扣（Swiss Travel System 官方）",
      "url": "https://www.travelswitzerland.com/experiences/jungfraujoch/",
      "fetched_at": "2026-12-09T11:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Swiss Travel Pass Flex",
  "applicableArea": {
    "cities": [
      "蘇黎世",
      "琉森",
      "因特拉肯",
      "策馬特"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。1 個月內任選 15 天，全瑞士火車、公車、船任搭；啟用的日子 Rigi 等免費、少女峰頂 75 折、Gornergrat 5 折。每天搭車前要上網啟用。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.travelswitzerland.com/all-in-one-travel-services-tickets-and-passes/swiss-travel-pass-flex/"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T12:25:55.042Z",
    "method": "autocheck+ai_verify"
  }
});
