import { PassSchema, type Pass } from "../../types/schema";

/**
 * Interrail Czechia Pass（成人二等，首張天數）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ir_czechia_8 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ir_czechia_3-2026-12-16T14-33-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 同系列「Interrail Czechia Pass（成人二等，首張天數）」的規則，價格 216、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const IR_CZ_8: Pass = PassSchema.parse({
  "id": "pass_RAIL_IR_CZ8",
  "name": "8 日（1 個月內任選）",
  "category": "transport",
  "price": 216,
  "validity": {
    "type": "flexible_days",
    "days": 8,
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
            "nameInTerms": "České dráhy"
          },
          {
            "nameInTerms": "LEO EXPRESS"
          },
          {
            "nameInTerms": "REGIOJET"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "Czechia 境內參與業者的火車都能搭；要訂位的車另付訂位費（照官網國內訂位費頁）。不含市區地鐵、電車、巴士。",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "ČD, LEO EXPRESS, REGIOJET + European Sleeper*"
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
        "nameInTerms": "Supercity",
        "kind": "surcharge",
        "note": "SuperCity（Pendolino）必須訂位，二等 €2.90",
        "fee": 2.9,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Supercity (SC)\n2nd class: €2,90"
          }
        ]
      },
      {
        "nameInTerms": "Regiojet",
        "kind": "surcharge",
        "note": "RegioJet 必須訂位 €1.30～2.80（照上限算）",
        "fee": 2.8,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regiojet (IC)\nPrague – Pardubice – Olomouc – Ostrava – Bohumin\nPrague – Brno – Breclav\n€1.30 - €2.80"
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
      "id": "ir_cz",
      "tier": "terms",
      "name": "Trains in Czechia | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-czechia",
      "fetched_at": "2026-12-16T15:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Interrail Czechia Pass",
  "currency": "EUR",
  "applicableArea": {
    "cities": [
      "布拉格"
    ],
    "region": "捷克"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。ČD、Leo Express、RegioJet 全國火車；SuperCity、RegioJet 另付訂位費。1 個月內任選 8 天。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:33:00.334Z",
    "method": "autocheck+session_read"
  }
});
