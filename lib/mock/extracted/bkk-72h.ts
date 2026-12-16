import { PassSchema, type Pass } from "../../types/schema";

/**
 * BKK 72 小時交通票（72-hour Budapest-travelcard）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bkk_72h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bkk_72h-2026-12-09T19-39-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：VOLÁN｜巴士｜依範圍判斷（只有部分（selected）VOLÁN 郊區巴士，原文沒列是哪幾
 *   - 排除加短名：100E Airport Express → 100E
 */
export const BKK_72H: Pass = PassSchema.parse({
  "id": "pass_TRN_BUD_BKK72",
  "name": "72 小時",
  "category": "transport",
  "price": 5750,
  "validity": {
    "type": "continuous_hours",
    "hours": 72
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "BKK",
            "aliases": [
              "BKV",
              "BKV Zrt.",
              "Budapesti Közlekedési Központ",
              "Budapesti Közlekedési Zrt.",
              "Budapest Transport Centre"
            ]
          }
        ],
        "modes": [
          "subway",
          "tram",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bkk",
            "quote": "Within the administrative boundaries of Budapest for almost all BKK services and suburban buses (lines 1-99, 101-299, 900-999, M1, M2, M3, M4, D14), on HÉV suburban railway lines H5, H6, H7, H8, H9, as well as on trains of MÁV in 2nd class (except on trains with supplementary charges, but if the journey is only within Budapest, you can take any train and you do not need to pay a seat reservation) and selected suburban buses by VOLÁN. This travelcard is not valid on the 100E Airport Express"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "HÉV",
            "aliases": [
              "MÁV-HÉV",
              "MÁV-HÉV Zrt.",
              "HÉV"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "H5"
            },
            {
              "nameInTerms": "H6"
            },
            {
              "nameInTerms": "H7"
            },
            {
              "nameInTerms": "H8"
            },
            {
              "nameInTerms": "H9"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bkk",
            "quote": "Within the administrative boundaries of Budapest for almost all BKK services and suburban buses (lines 1-99, 101-299, 900-999, M1, M2, M3, M4, D14), on HÉV suburban railway lines H5, H6, H7, H8, H9, as well as on trains of MÁV in 2nd class (except on trains with supplementary charges, but if the journey is only within Budapest, you can take any train and you do not need to pay a seat reservation) and selected suburban buses by VOLÁN. This travelcard is not valid on the 100E Airport Express"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "MÁV",
            "aliases": [
              "MÁV-START",
              "MÁV Személyszállítási Zrt.",
              "MÁV-csoport",
              "MÁV Group"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "只限布達佩斯行政區界內、2 等艙；加價列車不含，但全程在布達佩斯內的行程可搭任何列車、不用付訂位費"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bkk",
            "quote": "Within the administrative boundaries of Budapest for almost all BKK services and suburban buses (lines 1-99, 101-299, 900-999, M1, M2, M3, M4, D14), on HÉV suburban railway lines H5, H6, H7, H8, H9, as well as on trains of MÁV in 2nd class (except on trains with supplementary charges, but if the journey is only within Budapest, you can take any train and you do not need to pay a seat reservation) and selected suburban buses by VOLÁN. This travelcard is not valid on the 100E Airport Express"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "VOLÁN",
            "aliases": [
              "Volánbusz",
              "Volánbusz Zrt."
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "只有部分（selected）VOLÁN 郊區巴士，原文沒列是哪幾條"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「selected suburban buses by VOLÁN」，沒列路線",
        "evidence": [
          {
            "sourceId": "bkk",
            "quote": "Within the administrative boundaries of Budapest for almost all BKK services and suburban buses (lines 1-99, 101-299, 900-999, M1, M2, M3, M4, D14), on HÉV suburban railway lines H5, H6, H7, H8, H9, as well as on trains of MÁV in 2nd class (except on trains with supplementary charges, but if the journey is only within Budapest, you can take any train and you do not need to pay a seat reservation) and selected suburban buses by VOLÁN. This travelcard is not valid on the 100E Airport Express"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "100E Airport Express",
        "kind": "not_covered",
        "note": "機場快線 100E 不能用這張票搭",
        "evidence": [
          {
            "sourceId": "bkk",
            "quote": "This travelcard is not valid on the 100E Airport Express"
          }
        ]
      },
      {
        "nameInTerms": "100E",
        "kind": "not_covered",
        "note": "機場快線 100E 不能用這張票搭（Google 路線名多半只寫「100E」）",
        "evidence": [
          {
            "sourceId": "bkk",
            "quote": "This travelcard is not valid on the 100E Airport Express"
          }
        ]
      }
    ]
  },
  "provenance": {
    "source_name": "24-hour / 72-hour Budapest-travelcard｜BKK",
    "source_url": "https://bkk.hu/en/tickets-and-passes/prices/travelcards/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bkk",
      "tier": "terms",
      "name": "24-hour / 72-hour Budapest-travelcard｜BKK",
      "url": "https://bkk.hu/en/tickets-and-passes/prices/travelcards/",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "BKK 布達佩斯交通票",
  "applicableArea": {
    "cities": [
      "布達佩斯"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。布達佩斯 BKK 地鐵、電車、公車與市內 HÉV、MÁV 火車 72 小時無限搭；不含 100E 機場快線。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://bkk.hu/en/tickets-and-passes/prices/travelcards/"
    }
  ],
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T18:59:29.987Z",
    "method": "autocheck+session_read"
  }
});
