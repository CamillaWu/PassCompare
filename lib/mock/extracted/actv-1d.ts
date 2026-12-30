import { PassSchema, type Pass } from "../../types/schema";

/**
 * ACTV 1 day VENEZIA DAILY PASS：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish actv_1d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-actv_1d-2026-12-09T19-31-04；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 * 2026-12-30 補：高鐵與長途車 6 種列進不能搭，理由同 italia-in-tour-3.ts。
 */
export const ACTV_1D: Pass = PassSchema.parse({
  "id": "pass_TRN_VCE_1D",
  "name": "1 天",
  "category": "transport",
  "price": 25,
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
            "nameInTerms": "ACTV"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "the ACTV navigation network in Venice (excluding lines 16 and 19, the Casino line, and the Alilaguna lines)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "ACTV"
          }
        ],
        "modes": [
          "monorail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "People Mover"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "the People Mover (the line connecting Piazzale Roma and Tronchetto)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "ACTV"
          }
        ],
        "modes": [
          "bus",
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "the ACTV mainland bus network (Mestre–Marghera), including the tram."
          },
          {
            "sourceId": "actv",
            "quote": "the ACTV bus network on the Lido and Pellestrina."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Trenitalia"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Venezia S. Lucia"
            },
            {
              "nameInTerms": "Venezia P.to Marghera"
            },
            {
              "nameInTerms": "Venezia Mestre"
            },
            {
              "nameInTerms": "Venezia Carpenedo"
            },
            {
              "nameInTerms": "Venezia Mestre Ospedale"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "The 24-hour ticket includes Trenitalia train service on Regional (R) and Fast Regional (RV) trains within the territory of the Municipality of Venice (Venezia S. Lucia, Venezia P.to Marghera, Venezia Mestre, Venezia Carpenedo, Venezia Mestre Ospedale)."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "lines 16 and 19",
        "kind": "not_covered",
        "note": "ACTV 水上巴士 16、19 號線不含",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "excluding lines 16 and 19, the Casino line, and the Alilaguna lines"
          }
        ]
      },
      {
        "nameInTerms": "the Casino line",
        "kind": "not_covered",
        "note": "賭場線不含",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "excluding lines 16 and 19, the Casino line, and the Alilaguna lines"
          }
        ]
      },
      {
        "nameInTerms": "Alilaguna lines",
        "kind": "not_covered",
        "note": "Alilaguna 機場水上巴士不含",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "excluding lines 16 and 19, the Casino line, and the Alilaguna lines"
          }
        ]
      },
      {
        "nameInTerms": "AEROBUS",
        "kind": "not_covered",
        "note": "往返 Marco Polo 機場的 ACTV 交通（Aerobus）不含",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "NOT INCLUDED: ACTV transport to/from  Marco Polo Airport AEROBUS"
          }
        ]
      },
      {
        "nameInTerms": "Frecciarossa",
        "kind": "not_covered",
        "note": "高鐵不能搭：條款只含區域車（R）、快速區域車（RV）",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "The 24-hour ticket includes Trenitalia train service on Regional (R) and Fast Regional (RV) trains within the territory of the Municipality of Venice"
          }
        ]
      },
      {
        "nameInTerms": "Frecciargento",
        "kind": "not_covered",
        "note": "高鐵不能搭：條款只含區域車（R）、快速區域車（RV）",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "The 24-hour ticket includes Trenitalia train service on Regional (R) and Fast Regional (RV) trains within the territory of the Municipality of Venice"
          }
        ]
      },
      {
        "nameInTerms": "Frecciabianca",
        "kind": "not_covered",
        "note": "高鐵不能搭：條款只含區域車（R）、快速區域車（RV）",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "The 24-hour ticket includes Trenitalia train service on Regional (R) and Fast Regional (RV) trains within the territory of the Municipality of Venice"
          }
        ]
      },
      {
        "nameInTerms": "Intercity",
        "kind": "not_covered",
        "note": "長途車（含夜車 Intercity Notte）不能搭：條款只含區域車（R）、快速區域車（RV）",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "The 24-hour ticket includes Trenitalia train service on Regional (R) and Fast Regional (RV) trains within the territory of the Municipality of Venice"
          }
        ]
      },
      {
        "nameInTerms": "EuroCity",
        "kind": "not_covered",
        "note": "跨國長途車不能搭：條款只含區域車（R）、快速區域車（RV）",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "The 24-hour ticket includes Trenitalia train service on Regional (R) and Fast Regional (RV) trains within the territory of the Municipality of Venice"
          }
        ]
      },
      {
        "nameInTerms": "Railjet",
        "kind": "not_covered",
        "note": "跨國長途車不能搭：條款只含區域車（R）、快速區域車（RV）",
        "evidence": [
          {
            "sourceId": "actv",
            "quote": "The 24-hour ticket includes Trenitalia train service on Regional (R) and Fast Regional (RV) trains within the territory of the Municipality of Venice"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "買到的是兌換券（voucher），不能直接上船；上車前要到威尼斯或本土的 AVM/ACTV 售票機輸入兌換券上的 PNR 碼領票，上船、上巴士前要先打卡驗票。票價含三件行李（三邊合計不超過 150 公分）。",
    "evidence": [
      {
        "sourceId": "actv",
        "quote": "The voucher you have purchased does not grant you direct access to ACTV transport services."
      },
      {
        "sourceId": "actv",
        "quote": "Remember to validate tickets before boarding ACTV waterbuses and buses."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Venezia Unica",
      "url": "https://www.veneziaunica.it/en/buy-tickets/public-trasport-in-venice",
      "obtain": "exchange_required",
      "note": "網路買兌換券，再到售票機用 PNR 碼領票",
      "evidence": [
        {
          "sourceId": "actv",
          "quote": "you must collect your public transport ticket from one of the AVM/ACTV ticket machines in Venice or on the mainland by entering the PNR code shown on the voucher"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "ACTV 交通卡 1～7 天（Venezia Unica 官網）",
    "source_url": "https://www.veneziaunica.it/en/buy-tickets/public-trasport-in-venice",
    "fetched_at": "2026-12-09T11:50:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "actv",
      "tier": "terms",
      "name": "ACTV 交通卡 1～7 天（Venezia Unica 官網）",
      "url": "https://www.veneziaunica.it/en/buy-tickets/public-trasport-in-venice",
      "fetched_at": "2026-12-09T11:50:00Z"
    }
  ],
  "flags": [],
  "groupName": "ACTV 交通卡",
  "applicableArea": {
    "cities": [
      "威尼斯"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。威尼斯水上巴士、本島外公車電車 24 小時無限搭，另含市內國鐵區域車；不含機場巴士。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:35:30.463Z",
    "method": "autocheck+session_read"
  }
});
