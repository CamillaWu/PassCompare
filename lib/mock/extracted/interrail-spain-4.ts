import { PassSchema, type Pass } from "../../types/schema";

/**
 * Interrail Spain Pass（成人二等，首張天數）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ir_spain_4 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ir_spain_3-2026-12-16T14-30-08；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 同系列「Interrail Spain Pass（成人二等，首張天數）」的規則，價格 223、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const IR_ES_4: Pass = PassSchema.parse({
  "id": "pass_RAIL_IR_ES4",
  "name": "4 日（1 個月內任選）",
  "category": "transport",
  "price": 223,
  "validity": {
    "type": "flexible_days",
    "days": 4,
    "withinDays": 30
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "RENFE"
          },
          {
            "nameInTerms": "IRYO"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "Spain 境內參與業者的火車都能搭；要訂位的車另付訂位費（照官網國內訂位費頁）。不含市區地鐵、電車、巴士。",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "RENFE + IRYO"
          },
          {
            "sourceId": "ir_cond",
            "quote": "A One Country Pass may only be used within the country or region to which the"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "AVE",
        "kind": "surcharge",
        "note": "AVE 必須訂位，二等 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "AVE\n2nd class -\nElige\n: €10"
          }
        ]
      },
      {
        "nameInTerms": "Euromed",
        "kind": "surcharge",
        "note": "Euromed 必須訂位，二等 €6.50",
        "fee": 6.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Euromed\n2nd class -\nElige:\n€6,50"
          }
        ]
      },
      {
        "nameInTerms": "iryo",
        "kind": "surcharge",
        "note": "iryo 必須訂位，二等 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "iryo\n2nd class -\nInicial Superior\n: €10"
          }
        ]
      },
      {
        "nameInTerms": "Alvia",
        "kind": "surcharge",
        "note": "Alvia 必須訂位，二等 €6.50",
        "fee": 6.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Alvia\n2nd class -\nElige\n: €6,50"
          }
        ]
      },
      {
        "nameInTerms": "Intercity",
        "kind": "surcharge",
        "note": "Intercity 必須訂位，二等 €6.50",
        "fee": 6.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Intercity\n2nd class -\nElige\n: €6,50\n1st class -\nElige Confort\n: €10\nReservation compulsory"
          }
        ]
      },
      {
        "nameInTerms": "Avant",
        "kind": "surcharge",
        "note": "Avant 必須訂位 €4",
        "fee": 4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Avant\n2nd class -\nElige\n: €4"
          }
        ]
      },
      {
        "nameInTerms": "Media Distancia",
        "kind": "surcharge",
        "note": "Media Distancia 必須訂位 €4",
        "fee": 4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Media Distancia\n2nd class -\nElige\n: €4"
          }
        ]
      },
      {
        "nameInTerms": "Regional Exprés",
        "kind": "surcharge",
        "note": "Regional Exprés 有的班次要訂位 €4（保守照付算）",
        "fee": 4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regional Exprés\n2nd class -\nElige\n: €4\nReservations are not always mandatory"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "不能用在自己居住的國家（台灣旅客不受影響）；不含進出該國的跨國段"
    },
    "note": "成人（28～59 歲）二等價。1 個月內任選天數，每個旅行日到當地 23:59 結束。高速、夜車多半要另外訂位付費（照官網訂位費頁計入）。未使用可退換；促銷版可能不能退。",
    "evidence": [
      {
        "sourceId": "ir_cond",
        "quote": "4.4.2. A One Country Pass cannot be used within your Country of Residence, except for"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Interrail.com",
      "note": "官網依居住國顯示，台灣選 Outside Europe",
      "evidence": [
        {
          "sourceId": "ir_price",
          "quote": "以下逐字取自 interrail.com 官網各通票頁載入價格用的 JSON"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Interrail Pass prices (pass_innovator.settings JSON)",
    "source_url": "https://www.interrail.com/en-int/interrail-passes/one-country-pass",
    "fetched_at": "2026-12-16T15:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ir_price",
      "tier": "terms",
      "name": "Interrail Pass prices (pass_innovator.settings JSON)",
      "url": "https://www.interrail.com/en-int/interrail-passes/one-country-pass",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_fees",
      "tier": "terms",
      "name": "Domestic train reservation fees | Interrail.com",
      "url": "https://www.interrail.com/en-int/book-reservations/reservation-fees/domestic-train-reservation-fees",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_cond",
      "tier": "terms",
      "name": "Interrail Pass Conditions of Use v19",
      "url": "https://www.interrail.com/content/dam/_new-structure/doc/terms/v19_interrail_pass_conditions_of_use.pdf",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_es",
      "tier": "terms",
      "name": "Trains in Spain | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-spain",
      "fetched_at": "2026-12-16T15:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Interrail Spain Pass",
  "currency": "EUR",
  "applicableArea": {
    "cities": [
      "巴塞隆納",
      "馬德里"
    ],
    "region": "西班牙"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。RENFE、iryo 全國火車；AVE 等另付訂位費 €4～10。1 個月內任選 4 天。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:30:21.442Z",
    "method": "autocheck+session_read"
  }
});
