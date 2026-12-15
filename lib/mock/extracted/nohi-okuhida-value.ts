import { PassSchema, type Pass } from "../../types/schema";

/**
 * 濃飛バス Okuhida Marugoto Value Ticket（奧飛驒まるごとバリューきっぷ）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nk_nohi_okuhida_value 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nk_nohi_okuhida_value-2026-12-11T13-20-17；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Nohi Noriai Jidosha Co., Ltd.｜巴士｜車站清單 3 站（不完整）：
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const NOHI_OKUHIDA_VALUE: Pass = PassSchema.parse({
  "id": "pass_TRN_TKY_NOHI_OKH",
  "name": "奧飛驒まるごとバリューきっぷ",
  "category": "attraction",
  "price": 7700,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Shinhotaka Ropeway",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "套票內含新穗高纜車票；原文沒寫是單程或來回"
        }
      ],
      "evidence": [
        {
          "sourceId": "nohi",
          "quote": "2. Shinhotaka Ropeway Ticket"
        }
      ]
    }
  ],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Nohi Noriai Jidosha Co., Ltd.",
            "aliases": [
              "濃飛乗合自動車",
              "濃飛バス"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Takayama"
            },
            {
              "nameInTerms": "Hirayu Onsen"
            },
            {
              "nameInTerms": "Shinhotaka"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文寫「高山～新穗高 2 日或 3 日自由乘車（從平湯溫泉出發的人是平湯溫泉～新穗高纜車 2 日自由乘車）」，沒說價格 7,700 對應 2 日還是 3 日、也沒列出各種組合的價格；有效期限寫 2 或 3 日，只能保守當 2 日。「Advantages」（特典）內容沒寫，只寫僅限濃飛巴士。",
        "evidence": [
          {
            "sourceId": "nohi",
            "quote": "1. Takayama ～ Shinhotaka two/three day free pass (or those departing from Hirayu Onsen, a two day free pass between Hirayu Onsen and Shinhotaka Ropeway.) 2. Shinhotaka Ropeway Ticket 3. Advantages *Valid only on Nohi Bus services."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "不能退款；開始旅行後纜車停駛的話，發給可在纜車設施內使用的「服務券」，不退現金差額",
      "evidence": [
        {
          "sourceId": "nohi",
          "quote": "*There are no refunds."
        }
      ]
    },
    "note": "兒童（6～12 歲）¥3,850。價格含稅。可用日數寫 2 或 3 天，7,700 是哪一種原文沒寫清楚。",
    "evidence": [
      {
        "sourceId": "nohi",
        "quote": "Validity Period: 2 or 3 days"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "Takayama Nohi bus Terminal",
      "obtain": "physical",
      "note": "Sales location",
      "evidence": [
        {
          "sourceId": "nohi",
          "quote": "Sales location\nTakayama Nohi bus Terminal"
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "Mobile Ticket",
      "obtain": "digital",
      "note": "頁面寫「Mobile Tickets Available Now!」，購買頁網址沒存",
      "evidence": [
        {
          "sourceId": "nohi",
          "quote": "Mobile Tickets Available Now!"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Economical Tickets｜濃飛乗合自動車株式会社",
    "source_url": "https://www.nouhibus.co.jp/english/ticket/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "nohi",
      "tier": "terms",
      "name": "Economical Tickets｜濃飛乗合自動車株式会社",
      "url": "https://www.nouhibus.co.jp/english/ticket/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "濃飛巴士",
  "applicableArea": {
    "cities": [
      "高山",
      "奧飛驒"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。高山～新穗高濃飛巴士自由搭加新穗高纜車票；官網寫 2 或 3 天，保守當 2 天。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:20:21.418Z",
    "method": "autocheck+session_read"
  }
});
