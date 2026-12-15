import { PassSchema, type Pass } from "../../types/schema";

/**
 * Barcelona Card Family 120 hours（大人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bcn_family_120h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bcn_family_120h-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：TMB｜地鐵、巴士｜全線｜沒寫清楚：Family 頁只寫「地鐵、公車、電車、近郊火車、Mont
 *   - 標不確定：業者：TRAM｜路面電車｜全線｜沒寫清楚：同上，業者名取自 Barcelona Card 頁
 *   - 標不確定：業者：Renfe Rodalies｜鐵路｜依範圍判斷（近郊火車；Family 頁沒寫區域，Barce
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 1 站（不完整）：Montjuïc funicular｜沒寫清楚：原
 */
export const BARCELONA_CARD_FAMILY_120H: Pass = PassSchema.parse({
  "id": "pass_ATT_BCN_BCF120",
  "name": "120 小時",
  "category": "attraction",
  "price": 142,
  "validity": {
    "type": "continuous_hours",
    "hours": 120
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Barcelona Zoo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Barcelona Zoo"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tibidabo Amusement Park",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Tibidabo Amusement Park"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Montjuïc Castle",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Montjuïc Castle"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CosmoCaixa Science Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "CosmoCaixa Science Museum"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Las Golondrinas (Barcelona Port and Coast route)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Las Golondrinas (Barcelona Port and Coast route)"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Barcelona Aquarium",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Barcelona Aquarium"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sant Pau Art Nouveau Site",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Sant Pau Art Nouveau Site"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Poble Espanyol",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Poble Espanyol"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Columbus Monument",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Columbus Monument"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wax Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Wax Museum"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chocolate Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Chocolate Museum"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Barcelona History Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Barcelona History Museum"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Royal Monastery of Santa María de Pedralbes",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Royal Monastery of Santa María de Pedralbes"
        },
        {
          "sourceId": "bf",
          "quote": "Free admission: Only valid once the card has been activated and during the period of validity."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Gaudí Experiencia",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Gaudí Experiencia"
        }
      ]
    },
    {
      "nameInTerms": "House of Candy",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "House of Candy"
        }
      ]
    },
    {
      "nameInTerms": "Jardí Botànic",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Jardí Botànic"
        }
      ]
    },
    {
      "nameInTerms": "Mirador Torre Glòries",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Mirador Torre Glòries"
        }
      ]
    },
    {
      "nameInTerms": "Museu de la Música",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Museu de la Música"
        }
      ]
    },
    {
      "nameInTerms": "Museu de les Ciències Natural",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Museu de les Ciències Natural"
        }
      ]
    },
    {
      "nameInTerms": "Museu Olímpic i de l'Esport Joan Antoni Samaranch",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Museu Olímpic i de l'Esport Joan Antoni Samaranch"
        }
      ]
    },
    {
      "nameInTerms": "Paradox Museum",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Paradox Museum"
        }
      ]
    },
    {
      "nameInTerms": "White Rabbit Barcelona",
      "offer": {
        "kind": "other",
        "text": "折扣（Exclusive discounts；這頁沒寫折扣幅度）"
      },
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "White Rabbit Barcelona"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "TMB"
          }
        ],
        "modes": [
          "subway",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "unclear",
        "certaintyNote": "Family 頁只寫「地鐵、公車、電車、近郊火車、Montjuïc 纜索鐵路」，沒寫業者與範圍；業者名與「Rodalies 第 1 區」是從同網站 Barcelona Card 頁寫同一組交通時取的",
        "evidence": [
          {
            "sourceId": "bf",
            "quote": "Unlimited travel on the metro, bus, tram, suburban trains and Montjuïc funicular (including direct access to Barcelona Airport)."
          },
          {
            "sourceId": "bc",
            "quote": "Metro (TMB), bus (TMB), tram (TRAM) and commuter trains (Renfe Rodalies, zone 1)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "TRAM"
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "unclear",
        "certaintyNote": "同上，業者名取自 Barcelona Card 頁",
        "evidence": [
          {
            "sourceId": "bf",
            "quote": "Unlimited travel on the metro, bus, tram, suburban trains and Montjuïc funicular (including direct access to Barcelona Airport)."
          },
          {
            "sourceId": "bc",
            "quote": "Metro (TMB), bus (TMB), tram (TRAM) and commuter trains (Renfe Rodalies, zone 1)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Renfe Rodalies"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "近郊火車；Family 頁沒寫區域，Barcelona Card 頁寫 Rodalies 第 1 區"
        },
        "certainty": "unclear",
        "certaintyNote": "Family 頁只寫 suburban trains，範圍與業者取自 Barcelona Card 頁",
        "evidence": [
          {
            "sourceId": "bf",
            "quote": "Unlimited travel on the metro, bus, tram, suburban trains and Montjuïc funicular (including direct access to Barcelona Airport)."
          },
          {
            "sourceId": "bc",
            "quote": "Metro (TMB), bus (TMB), tram (TRAM) and commuter trains (Renfe Rodalies, zone 1)."
          }
        ]
      },
      {
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Montjuïc funicular"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫含 Montjuïc 纜索鐵路，沒寫業者與站名",
        "evidence": [
          {
            "sourceId": "bf",
            "quote": "Unlimited travel on the metro, bus, tram, suburban trains and Montjuïc funicular (including direct access to Barcelona Airport)."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "refund": {
      "kind": "refundable",
      "note": "參觀日 24 小時前可免費取消",
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Free cancellation up to 24 hours before your visit"
        }
      ]
    },
    "note": "雖然叫 Family，大人也單獨賣（每人一張、個人使用不能共用）；價格是大人票，兒童（4～12 歲）另有價格（72 小時 €72、96 小時 €82、120 小時 €92），這裡沒讀；3 歲以下免費。這頁沒寫「每處限進一次」，也沒寫免費景點是否精選，13 處是頁面列出的。交通這頁沒寫是否含夜間巴士。官網寫參觀日 24 小時前可免費取消。",
    "evidence": [
      {
        "sourceId": "bf",
        "quote": "Can the Barcelona Card Family be shared? No. The card is personal and non-transferable, so it cannot be shared between different people."
      },
      {
        "sourceId": "bf",
        "quote": "Free admission: Children under 3 years old have free access to all attractions."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "thisisbarcelona.com（Turisme de Barcelona 官方商店）",
      "url": "https://thisisbarcelona.com/tickets/barcelona-card-family",
      "note": "線上購買，要到旅遊資訊點領卡",
      "evidence": [
        {
          "sourceId": "bf",
          "quote": "Collection: You can collect your card from the Turisme de Barcelona information points."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Barcelona Card Family｜Turisme de Barcelona 官方商店",
    "source_url": "https://thisisbarcelona.com/tickets/barcelona-card-family",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bf",
      "tier": "terms",
      "name": "Barcelona Card Family｜Turisme de Barcelona 官方商店",
      "url": "https://thisisbarcelona.com/tickets/barcelona-card-family",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "bc",
      "tier": "terms",
      "name": "Barcelona Card（含 Essential）｜Turisme de Barcelona 官方商店",
      "url": "https://thisisbarcelona.com/tickets/barcelona-card",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Barcelona Card Family（大人）",
  "applicableArea": {
    "cities": [
      "巴塞隆納"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。動物園、Tibidabo 遊樂園等 13 處親子景點，交通範圍原文沒寫清楚（不算錢），啟用起 120 小時。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:26.914Z",
    "method": "autocheck+session_read"
  }
});
