import { PassSchema, type Pass } from "../../types/schema";

/**
 * Interrail Austria Pass（成人二等，首張天數）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ir_austria_5 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ir_austria_3-2026-12-16T14-56-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 同系列「Interrail Austria Pass（成人二等，首張天數）」的規則，價格 223、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const IR_AT_5: Pass = PassSchema.parse({
  "id": "pass_RAIL_IR_AT5",
  "name": "5 日（1 個月內任選）",
  "category": "transport",
  "price": 223,
  "validity": {
    "type": "flexible_days",
    "days": 5,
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
            "nameInTerms": "ÖBB"
          },
          {
            "nameInTerms": "Westbahn"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "Austria 境內參與業者的火車都能搭；要訂位的車另付訂位費（照官網國內訂位費頁）。不含市區地鐵、電車、巴士。薩爾斯堡 S-Bahn 的 S1、S11 不免費；RegioJet（維也納～布拉格）要全歐通票。",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "ÖBB + Westbahn + European Sleeper* + Snälltåget"
          },
          {
            "sourceId": "ir_cond",
            "quote": "A One Country Pass may only be used within the country or region to which the"
          },
          {
            "sourceId": "ir_at",
            "quote": "With an Interrail Pass, journeys are FREE on the S-Bahn in Vienna, Salzburg (except for lines S1 and S11) and Innsbruck"
          },
          {
            "sourceId": "ir_at",
            "quote": "The yellow RegioJet trains connect Vienna with Brno and Prague (Czechia). You need a Global Pass to travel on this train."
          }
        ]
      }
    ],
    "exclusions": []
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
      "id": "ir_at",
      "tier": "terms",
      "name": "Trains in Austria | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-austria",
      "fetched_at": "2026-12-16T15:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Interrail Austria Pass",
  "currency": "EUR",
  "applicableArea": {
    "cities": [
      "維也納",
      "薩爾斯堡",
      "因斯布魯克"
    ],
    "region": "奧地利"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。ÖBB、WESTbahn 全國火車。1 個月內任選 5 天。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:32.892Z",
    "method": "autocheck+session_read"
  }
});
