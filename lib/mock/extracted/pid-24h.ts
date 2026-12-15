import { PassSchema, type Pass } from "../../types/schema";

/**
 * PID 24 小時票（布拉格）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish pid_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-pid_24h-2026-12-09T19-39-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 排除加短名：Airport express AE → AE
 */
export const PID_24H: Pass = PassSchema.parse({
  "id": "pass_TRN_PRG_PID24",
  "name": "24 小時",
  "category": "transport",
  "price": 140,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "PID",
            "aliases": [
              "PID",
              "Pražská integrovaná doprava",
              "DPP",
              "Dopravní podnik hl. m. Prahy",
              "Dopravní podnik hlavního města Prahy",
              "Prague Integrated Transport",
              "Prague Public Transport Company"
            ]
          }
        ],
        "modes": [
          "tram",
          "subway",
          "bus",
          "ferry",
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "pid",
            "quote": "Can be used on PID trams, subway, buses, ferries, trains in Prague, except for vintage routes K, 41, 42 and Airport express AE."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "PID",
            "aliases": [
              "PID",
              "Pražská integrovaná doprava",
              "DPP",
              "Dopravní podnik hl. m. Prahy",
              "Dopravní podnik hlavního města Prahy",
              "Prague Integrated Transport",
              "Prague Public Transport Company"
            ]
          }
        ],
        "modes": [
          "ropeway"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "funicular to Petřín"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "pid",
            "quote": "Is valid on the funicular to Petřín which otherwise costs 100 CZK one-way."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "vintage routes K, 41, 42",
        "kind": "not_covered",
        "note": "歷史電車路線 K、41、42 不含",
        "evidence": [
          {
            "sourceId": "pid",
            "quote": "Can be used on PID trams, subway, buses, ferries, trains in Prague, except for vintage routes K, 41, 42 and Airport express AE."
          }
        ]
      },
      {
        "nameInTerms": "Airport express AE",
        "kind": "not_covered",
        "note": "機場快線 AE 不含",
        "evidence": [
          {
            "sourceId": "pid",
            "quote": "Can be used on PID trams, subway, buses, ferries, trains in Prague, except for vintage routes K, 41, 42 and Airport express AE."
          }
        ]
      },
      {
        "nameInTerms": "AE",
        "kind": "not_covered",
        "note": "機場快線 AE 不含（Google 路線名多半只寫「AE」）",
        "evidence": [
          {
            "sourceId": "pid",
            "quote": "Can be used on PID trams, subway, buses, ferries, trains in Prague, except for vintage routes K, 41, 42 and Airport express AE."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "價格是 PID Litacka App 價；紙本票24 小時要 150 CZK（貴 10 CZK）。第一次上車或進地鐵站時要打印（stamp）才開始計時",
    "evidence": [
      {
        "sourceId": "pid",
        "quote": "24 hours\t140 CZK\t150 CZK"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_app",
      "name": "PID Litacka app",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "pid",
          "quote": "Short-term tickets\tPID Litacka app\tPaper ticket"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tickets and fare｜PID",
    "source_url": "https://pid.cz/en/tickets-and-fare/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "pid",
      "tier": "terms",
      "name": "Tickets and fare｜PID",
      "url": "https://pid.cz/en/tickets-and-fare/",
      "fetched_at": "2026-12-09T00:00:00Z",
      "source_updated_at": "2025-12-31T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "PID 布拉格交通票",
  "applicableArea": {
    "cities": [
      "布拉格"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。布拉格市內地鐵、電車、公車、渡輪、火車與佩特任纜車 24 小時無限搭（App 價）；不含 AE 機場快線、歷史電車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T18:59:29.988Z",
    "method": "autocheck+session_read"
  }
});
