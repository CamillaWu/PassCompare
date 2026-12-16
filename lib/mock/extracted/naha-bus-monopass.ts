import { PassSchema, type Pass } from "../../types/schema";

/**
 * 那覇バス バスモノパス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish oki_naha_busmono 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-oki_naha_busmono-2026-12-09T19-19-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：那覇バス｜巴士｜依範圍判斷（那覇バスの全線、ただし那覇市内区間のみ。頁面沒有列出「那覇市内区間
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const NAHA_BUS_MONOPASS: Pass = PassSchema.parse({
  "id": "pass_TRN_OKA_BUSMONO",
  "name": "バスモノパス",
  "category": "transport",
  "price": 1500,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "那覇バス",
            "aliases": [
              "那覇バス株式会社"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "那覇バスの全線、ただし那覇市内区間のみ。頁面沒有列出「那覇市内区間」包含哪些站或路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「那覇市内区間」，沒有列出區間範圍",
        "evidence": [
          {
            "sourceId": "naha",
            "quote": "那覇バスの路線バスで那覇市内区間が1日乗り放題になります。合わせてモノレールが1日乗り放題になります。高速バスはご利用になれませんのでご注意ください。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "モノレール",
            "aliases": [
              "沖縄都市モノレール",
              "ゆいレール"
            ]
          }
        ],
        "modes": [
          "monorail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "naha",
            "quote": "那覇バスの路線バスで那覇市内区間が1日乗り放題になります。合わせてモノレールが1日乗り放題になります。高速バスはご利用になれませんのでご注意ください。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "高速バス",
        "kind": "not_covered",
        "note": "高速巴士不能搭",
        "evidence": [
          {
            "sourceId": "naha",
            "quote": "那覇バスの全線で那覇市内区間が1日乗り放題になります。高速バスはご利用になれませんのでご注意ください。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "「1日」是日曆日還是 24 小時，頁面沒寫（這裡先填日曆日）。兒童價是大人的一半。モノレール的業者名原文只寫「モノレール」（沖縄都市モノレール＝ゆいレール，但頁面沒寫這句）。",
    "evidence": [
      {
        "sourceId": "naha",
        "quote": "お得な乗車券をご用意しています。アプリや那覇バス、琉球バス交通の販売窓口でお買い求めください。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "那覇バス・琉球バス交通の販売窓口（営業所など）",
      "note": "各票列出的販売窓口不同（見原文）",
      "evidence": [
        {
          "sourceId": "naha",
          "quote": "お得な乗車券をご用意しています。アプリや那覇バス、琉球バス交通の販売窓口でお買い求めください。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "お得な乗車券｜琉球バス交通・那覇バス",
    "source_url": "https://daiichibus.co.jp/scheduled-bus/service/#discount",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "naha",
      "tier": "terms",
      "name": "お得な乗車券｜琉球バス交通・那覇バス",
      "url": "https://daiichibus.co.jp/scheduled-bus/service/#discount",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "那覇バス",
  "applicableArea": {
    "cities": [
      "那霸"
    ],
    "region": "沖繩"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。那霸巴士那霸市內區間＋單軌一天無限搭（巴士市內區間當不確定）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:33.773Z",
    "method": "autocheck+session_read"
  }
});
