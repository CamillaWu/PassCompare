import { PassSchema, type Pass } from "../../types/schema";

/**
 * Interrail Italy Pass（成人二等，首張天數）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ir_italy_4 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ir_italy_3-2026-12-16T14-56-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 同系列「Interrail Italy Pass（成人二等，首張天數）」的規則，價格 196、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const IR_IT_4: Pass = PassSchema.parse({
  "id": "pass_RAIL_IR_IT4",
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
            "nameInTerms": "Trenitalia"
          },
          {
            "nameInTerms": "Trenord"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "Italy 境內參與業者的火車都能搭；要訂位的車另付訂位費（照官網國內訂位費頁）。不含市區地鐵、電車、巴士。",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "Trenitalia + European Sleeper*"
          },
          {
            "sourceId": "ir_it",
            "quote": "Trenord regionale (R)"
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
        "nameInTerms": "Frecciarossa",
        "kind": "surcharge",
        "note": "Frecciarossa 必須訂位，二等 €13",
        "fee": 13,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Frecciarossa (FR)\n2nd class: €13"
          }
        ]
      },
      {
        "nameInTerms": "Frecciargento",
        "kind": "surcharge",
        "note": "Frecciargento 必須訂位，二等 €13",
        "fee": 13,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Frecciargento (FA)\n2nd class: €13"
          }
        ]
      },
      {
        "nameInTerms": "Frecciabianca",
        "kind": "surcharge",
        "note": "Frecciabianca 必須訂位，二等 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Frecciabianca (FB)\n2nd class: €10"
          }
        ]
      },
      {
        "nameInTerms": "Intercity",
        "kind": "surcharge",
        "note": "Intercity 必須訂位，€3（夜車 ICN 的臥鋪另計，沒算）",
        "fee": 3,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Intercity (IC)\nClassic long distance trains\n1st and 2nd\nclass: €3\nReservation compulsory"
          }
        ]
      },
      {
        "nameInTerms": "EuroCity",
        "kind": "surcharge",
        "note": "EuroCity 進出或在義大利境內要付附加費 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "Mandatory supplement if you are travelling to/from/within Italy.\n1st class: €15 (including supplement)\n2nd class: €10 (including supplement)"
          }
        ]
      },
      {
        "nameInTerms": "Railjet",
        "kind": "surcharge",
        "note": "Railjet 進出或在義大利境內要付附加費 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "Mandatory supplement if you are travelling to/from/within Italy.\n1st class: €15 (including supplement)\n2nd class: €10 (including supplement)"
          }
        ]
      },
      {
        "nameInTerms": "Leonardo Express",
        "kind": "not_covered",
        "note": "全車頭等，二等票不能搭（羅馬～機場可改搭 Frecciarossa）",
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "All seats are 1st class, therefore a 1st class Interrail Pass is required to travel on this train. If you have a 2nd Class Interrail Pass you will need to buy a ticket."
          }
        ]
      },
      {
        "nameInTerms": "Malpensa Express",
        "kind": "not_covered",
        "note": "米蘭～Malpensa 機場的火車不含",
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "Trains between Milan and Malpensa airport are not included in your Pass."
          }
        ]
      },
      {
        "nameInTerms": "Lecco and Piona",
        "kind": "not_covered",
        "note": "Lecco～Piona 之間的火車不含（路線名稱多半不寫這段，可能比對不到）",
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "Trains between Lecco and Piona are not included in your Pass."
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
      "id": "ir_it",
      "tier": "terms",
      "name": "Trains in Italy | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-italy",
      "fetched_at": "2026-12-16T15:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Interrail Italy Pass",
  "currency": "EUR",
  "applicableArea": {
    "cities": [
      "羅馬",
      "佛羅倫斯",
      "威尼斯",
      "米蘭"
    ],
    "region": "義大利"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。Trenitalia 全國火車；Frecce 高鐵另付訂位費 €10～13；不含 Italo、Leonardo Express、Malpensa Express。1 個月內任選 4 天。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:33.412Z",
    "method": "autocheck+session_read"
  }
});
