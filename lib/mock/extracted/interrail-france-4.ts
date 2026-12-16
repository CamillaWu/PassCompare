import { PassSchema, type Pass } from "../../types/schema";

/**
 * Interrail France Pass（成人二等，首張天數）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ir_france_4 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ir_france_3-2026-12-16T14-56-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：RENFE、Trenitalia｜鐵路｜車站清單 8 站（不完整）：Paris Gare de
 *   - 同系列「Interrail France Pass（成人二等，首張天數）」的規則，價格 196、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const IR_FR_4: Pass = PassSchema.parse({
  "id": "pass_RAIL_IR_FR4",
  "name": "4 日（1 個月內任選）",
  "category": "transport",
  "price": 196,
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
            "nameInTerms": "SNCF"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "France 境內參與業者的火車都能搭；要訂位的車另付訂位費（照官網國內訂位費頁）。不含市區地鐵、電車、巴士。",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "SNCF + Eurostar*"
          },
          {
            "sourceId": "ir_cond",
            "quote": "A One Country Pass may only be used within the country or region to which the"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "RENFE"
          },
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
              "nameInTerms": "Paris Gare de Lyon"
            },
            {
              "nameInTerms": "Lyon Part-Dieu"
            },
            {
              "nameInTerms": "Lyon Perrache"
            },
            {
              "nameInTerms": "Marseille Saint-Charles"
            },
            {
              "nameInTerms": "Modane"
            },
            {
              "nameInTerms": "Nîmes"
            },
            {
              "nameInTerms": "Montpellier Saint-Roch"
            },
            {
              "nameInTerms": "Perpignan"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫路線兩端與幾個大站，中間站沒列。法國境內的 AVE（里昂／馬賽～尼姆～蒙彼利埃～佩皮尼昂）與 Frecciarossa（巴黎～里昂～Modane／馬賽）可搭，要付訂位費；只認這幾個大站之間。",
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "RENFE high speed trains. Runs on Lyon/Marseille - Nimes - Montpellier - Perpignan"
          },
          {
            "sourceId": "ir_fees",
            "quote": "Trenitalia France high speed trains. Runs on Paris - Lyon - Modane/Marseille"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "TGV INOUI",
        "kind": "surcharge",
        "note": "TGV INOUI 必須訂位，二等 €10～20（照上限 €20 算）",
        "fee": 20,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "TGV INOUI\n(TGV)\nSNCF High speed trains around France\n2nd class: €10 - €20"
          }
        ]
      },
      {
        "nameInTerms": "OUIGO",
        "kind": "surcharge",
        "note": "OUIGO 必須訂位：高速 €10～20、一般 €5～10（照上限 €20 算）",
        "fee": 20,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "OUIGO\nGrand Vitesse (OGV)\nSNCF Low-cost High speed trains around France\nSeat reservation: €10 - €20"
          }
        ]
      },
      {
        "nameInTerms": "Intercités",
        "kind": "surcharge",
        "note": "Intercités 部分路線必須訂位 €10～20、其他建議訂位 €1.60（照上限 €20 算）",
        "fee": 20,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Intercités (IC)\nSNCF classic long distance trains around France\nRoutes with mandatory reservations\n2nd class: €10 - €20"
          }
        ]
      },
      {
        "nameInTerms": "Frecciarossa",
        "kind": "surcharge",
        "note": "法國境內的 Frecciarossa 必須訂位 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Frecciarossa\nTrenitalia France high speed trains. Runs on Paris - Lyon - Modane/Marseille\nStandard class: €10"
          }
        ]
      },
      {
        "nameInTerms": "AVE",
        "kind": "surcharge",
        "note": "法國境內的 RENFE AVE 必須訂位 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "AVE\nRENFE high speed trains. Runs on Lyon/Marseille - Nimes - Montpellier - Perpignan\nElige: €10"
          }
        ]
      },
      {
        "nameInTerms": "OUIGO Train Classique",
        "kind": "surcharge",
        "note": "OUIGO 一般列車訂位 €5～10（照上限算）",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Train Classique(OTC)\nSNCF low-cost long distance trains around France\nSeat reservation:  €5 - €10"
          }
        ]
      },
      {
        "nameInTerms": "Nomad",
        "kind": "surcharge",
        "note": "諾曼第 TER Nomad 部分班次必須訂位 €2.50（保守照付算）",
        "fee": 2.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regional trains around the Normandy region\n2nd and 1st class: €2,50"
          }
        ]
      },
      {
        "nameInTerms": "FLUO",
        "kind": "surcharge",
        "note": "大東部 TER FLUO 往返巴黎必須訂位 €1.70",
        "fee": 1.7,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regional trains around the Grand Est region\n2nd and 1st class: €1,70"
          }
        ]
      },
      {
        "nameInTerms": "TERGV",
        "kind": "surcharge",
        "note": "里爾出發的 TERGV（走高速線）要補 €2",
        "fee": 2,
        "evidence": [
          {
            "sourceId": "ir_fr",
            "quote": "trains from Lille Europe (local high speed trains) require a supplement of €2,- as they run on high-speed lines"
          }
        ]
      },
      {
        "nameInTerms": "RER",
        "kind": "not_covered",
        "note": "巴黎 RER 不含（往戴高樂、奧利機場、凡爾賽、迪士尼要另外買票）",
        "evidence": [
          {
            "sourceId": "ir_fr",
            "quote": "RER trains connect central Paris with suburban areas of the city. Please note these trains are\nNOT\nincluded in the Pass."
          }
        ]
      },
      {
        "nameInTerms": "Eurostar",
        "kind": "not_covered",
        "note": "Eurostar 是跨國車，法國單國票不能搭",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "For journeys with these trains your Pass must be valid in both the country of"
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
      "id": "ir_fr",
      "tier": "terms",
      "name": "Trains in France | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-france",
      "fetched_at": "2026-12-16T15:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Interrail France Pass",
  "currency": "EUR",
  "applicableArea": {
    "cities": [
      "巴黎",
      "里昂",
      "尼斯"
    ],
    "region": "法國"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。SNCF 全國火車；TGV、OUIGO、Intercités 另付訂位費（照上限 €20 算）。1 個月內任選 4 天。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:50.240Z",
    "method": "autocheck+session_read"
  }
});
