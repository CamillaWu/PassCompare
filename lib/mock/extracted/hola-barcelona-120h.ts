import { PassSchema, type Pass } from "../../types/schema";

/**
 * Hola Barcelona Travel Card 120 hours：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bcn_hola_120h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bcn_hola_120h-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 1 站（不完整）：Montjuïc Funicular｜沒寫清楚：原
 */
export const HOLA_BARCELONA_120H: Pass = PassSchema.parse({
  "id": "pass_TRN_BCN_HOLA120",
  "name": "120 小時",
  "category": "transport",
  "price": 43.6,
  "validity": {
    "type": "continuous_hours",
    "hours": 120
  },
  "startTrigger": "first_use",
  "coverage": [],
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
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ho",
            "quote": "TMB metro and buses."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "NitBus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ho",
            "quote": "NitBus."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Ferrocarrils de la Generalitat de Catalunya (FGC)"
          }
        ],
        "modes": [
          "rail",
          "subway"
        ],
        "scope": {
          "kind": "map_area",
          "note": "FGC 第 1 區；原文沒列車站"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ho",
            "quote": "Ferrocarrils de la Generalitat de Catalunya (FGC), zone 1."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Rodalies de Catalunya"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "Rodalies 通勤火車第 1 區；原文沒列車站"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ho",
            "quote": "Rodalies de Catalunya trains, zone 1."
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
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ho",
            "quote": "TRAM."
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
              "nameInTerms": "Montjuïc Funicular"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫含 Montjuïc Funicular，沒寫業者與站名",
        "evidence": [
          {
            "sourceId": "ho",
            "quote": "Montjuïc Funicular."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Montjuïc Cable Car",
        "kind": "not_covered",
        "note": "纜車不含（纜索鐵路 funicular 才含）",
        "evidence": [
          {
            "sourceId": "ho",
            "quote": "Important: the Montjuïc Funicular is included, but the Montjuïc Cable Car is not."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "價格是原價 €43.60（官網另有「網購 95 折」價，這裡不用，跟布達佩斯、Barcelona Card 一致）。4 歲以下免費、不用買卡。每人一張、不能轉讓。額外含機場（Barcelona-El Prat）到市區地鐵一趟、回程一趟，不用另買機場地鐵加價票。這頁沒寫兒童票價。票由 TMB 發行（存檔者註，官方頁沒寫在票上）。",
    "evidence": [
      {
        "sourceId": "ho",
        "quote": "The card is personal and non-transferable: each traveller needs their own card."
      },
      {
        "sourceId": "ho",
        "quote": "It also includes one metro journey from Barcelona-El Prat Airport to Barcelona and one return journey."
      },
      {
        "sourceId": "ho",
        "quote": "Children under 4 travel free and do not need a card."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "thisisbarcelona.com（Turisme de Barcelona 官方商店 Tickets Barcelona）",
      "url": "https://thisisbarcelona.com/tickets/hola-barcelona-travel-card-transport-cards",
      "evidence": [
        {
          "sourceId": "ho",
          "quote": "Buy your Hola Barcelona Travel Card with a 5% discount from Tickets Barcelona, the official shop of Turisme de Barcelona:"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Hola Barcelona Travel Card｜Turisme de Barcelona 官方商店（TMB 票）",
    "source_url": "https://thisisbarcelona.com/tickets/hola-barcelona-travel-card-transport-cards",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ho",
      "tier": "terms",
      "name": "Hola Barcelona Travel Card｜Turisme de Barcelona 官方商店（TMB 票）",
      "url": "https://thisisbarcelona.com/tickets/hola-barcelona-travel-card-transport-cards",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Hola Barcelona Travel Card",
  "applicableArea": {
    "cities": [
      "巴塞隆納"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。TMB 地鐵公車、夜間巴士、電車不限次數，含機場地鐵；FGC、Rodalies 只在市區範圍（只有地圖，不算錢），啟用起 120 小時。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:37.698Z",
    "method": "autocheck+session_read"
  }
});
