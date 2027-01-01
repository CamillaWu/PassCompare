import { PassSchema, type Pass } from "../../types/schema";

/**
 * Vienna City Card 24h：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish vienna_city_card_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-vienna_city_card_24h-2026-12-08T05-50-30；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - Wiener Linien：依路線圖（Vienna core zone (including Nightline buses)）改成全線（pipeline 設定，業者只在範圍內營運）
 *   - 售價與查詢日期：2027-01-01 起的新價（舊價 19），維也納觀光局 wien.info 寫 24h €19.90
 */
export const VIENNA_CITY_CARD_24H: Pass = PassSchema.parse({
  "id": "pass_TRN_VIE_VCC24",
  "name": "24h",
  "category": "transport",
  "price": 19.9,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "over 200 partners (museums, restaurants, tours, theatres, concerts, shops)",
      "offer": {
        "kind": "other",
        "text": "savings / discounts"
      },
      "note": "Each benefit can only be redeemed once. Not combinable with other discounts such as student or disability cards.",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "Discounts: savings at over 200 partners (museums, restaurants, tours, theatres, concerts, shops). \"Each benefit can only be redeemed once.\" Not combinable with other discounts such as student or disability cards."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Wiener Linien"
          }
        ],
        "modes": [
          "subway",
          "tram",
          "rail",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "vcc",
            "quote": "From this time onwards, you can use public transport operated by Wiener Linien."
          },
          {
            "sourceId": "vcc",
            "quote": "Explore Vienna by metro, tram, S-Bahn or bus and experience the thriving city up close."
          },
          {
            "sourceId": "vcc",
            "quote": "your ticket will be valid in the Vienna core zone (including Nightline buses)."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "outer airport zone",
        "kind": "not_covered",
        "note": "Without the Airport Transfer, a separate ticket is required for the outer airport zone.",
        "evidence": [
          {
            "sourceId": "vcc",
            "quote": "No - Without the Airport Transfer, a separate ticket is required for the outer airport zone."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "Once configured, the validity period can't be changed, and tickets can't be cancelled or refunded.",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "Once configured, the validity period can't be changed, and tickets can't be cancelled or refunded."
        }
      ]
    },
    "note": "If an app ticket is selected, the Vienna City Card can only be linked to the ivie app once.",
    "evidence": [
      {
        "sourceId": "vcc",
        "quote": "If an app ticket is selected, the Vienna City Card can only be linked to the ivie app once."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "viennacitycard.at",
      "url": "https://viennacitycard.at/en/vienna-city-card",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "viennacitycard.at and the ivie app; Vienna Sightseeing service center, ticket shop in Opernpassage, airport counter and tourist info, Wiener Linien and ÖBB channels, partner hotels."
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "ivie app",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "viennacitycard.at and the ivie app; Vienna Sightseeing service center, ticket shop in Opernpassage, airport counter and tourist info, Wiener Linien and ÖBB channels, partner hotels."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Vienna Sightseeing service center",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "Vienna Sightseeing service center, ticket shop in Opernpassage, airport counter and tourist info, Wiener Linien and ÖBB channels, partner hotels."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "ticket shop in Opernpassage",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "Vienna Sightseeing service center, ticket shop in Opernpassage, airport counter and tourist info, Wiener Linien and ÖBB channels, partner hotels."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "airport counter and tourist info",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "Vienna Sightseeing service center, ticket shop in Opernpassage, airport counter and tourist info, Wiener Linien and ÖBB channels, partner hotels."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "Wiener Linien and ÖBB channels",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "Wiener Linien and ÖBB channels, partner hotels."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "partner hotels",
      "evidence": [
        {
          "sourceId": "vcc",
          "quote": "Wiener Linien and ÖBB channels, partner hotels."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Vienna City Card（英文官網，摘錄）",
    "source_url": "https://viennacitycard.at/en/vienna-city-card",
    "fetched_at": "2026-12-08T05:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "vcc",
      "tier": "terms",
      "name": "Vienna City Card（英文官網，摘錄）",
      "url": "https://viennacitycard.at/en/vienna-city-card",
      "fetched_at": "2026-12-08T05:30:00Z"
    },
    {
      "id": "wien_info_vcc",
      "name": "維也納觀光局：Vienna City Card 價格",
      "url": "https://www.wien.info/en/travel-info/vienna-card",
      "tier": "official_other",
      "fetched_at": "2027-01-01T09:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Vienna City Card",
  "applicableArea": {
    "cities": [
      "維也納"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。維也納核心區大眾運輸 24 小時，加上 200 多家合作店家的出示折扣（不是免費入場）。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2027-01-01T09:12:10.926Z",
    "method": "autocheck+ai_verify"
  }
});
