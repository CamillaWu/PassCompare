import { PassSchema, type Pass } from "../../types/schema";

/**
 * Toei 1Day Pass（都營一日乗車券）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_toei_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_toei_1day-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const TOKYO_TOEI_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_TYO_TOEI1D",
  "name": "1 日",
  "category": "transport",
  "price": 700,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Toei Subway"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "toei",
            "quote": "You can make unlimited use for one day of the Toei Subway, Toei Bus (including Tama area), Tokyo Sakura Tram (Toden Arakawa Line), and Nippori-Toneri Liner."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Toei Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "toei",
            "quote": "You can make unlimited use for one day of the Toei Subway, Toei Bus (including Tama area), Tokyo Sakura Tram (Toden Arakawa Line), and Nippori-Toneri Liner."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Sakura Tram (Toden Arakawa Line)"
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "toei",
            "quote": "Tokyo Sakura Tram"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Nippori-Toneri Liner"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "toei",
            "quote": "Nippori-Toneri Liner"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Tokyo Metro",
        "kind": "not_covered",
        "note": "這張只含都營，不含東京 Metro（Metro 要買共通券）",
        "evidence": [
          {
            "sourceId": "toei",
            "quote": "1Day Ticket for Toei Subway and Tokyo Metro"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "同頁還有只含都營巴士（¥500）、只含都電（¥400）的單項一日券，沒讀。孩童半價。",
    "evidence": [
      {
        "sourceId": "toei",
        "quote": "Adult: 700 yen"
      }
    ]
  },
  "provenance": {
    "source_name": "Tickets｜TOEI TRANSPORTATION",
    "source_url": "https://www.kotsu.metro.tokyo.jp/eng/tickets/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "toei",
      "tier": "terms",
      "name": "Tickets｜TOEI TRANSPORTATION",
      "url": "https://www.kotsu.metro.tokyo.jp/eng/tickets/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "都營一日券（Toei 1Day Pass）",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。都營地下鐵、都營巴士、都電荒川線、日暮里舍人線，使用當天無限搭；不含東京 Metro。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.kotsu.metro.tokyo.jp/eng/tickets/"
    }
  ],
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:18:08.650Z",
    "method": "autocheck+session_read"
  }
});
