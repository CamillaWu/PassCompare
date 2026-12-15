import { PassSchema, type Pass } from "../../types/schema";

/**
 * Tokyo 1-Day Ticket（東京フリーきっぷ）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_jr_tokyo_free 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_jr_tokyo_free-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR EAST｜鐵路｜依範圍判斷（東京都中心 23 區內的 JR 東日本普通列車（含快速）普通
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const TOKYO_JR_TOKYO_FREE: Pass = PassSchema.parse({
  "id": "pass_TRN_TYO_TOKYOFREE",
  "name": "1 日",
  "category": "transport",
  "price": 1720,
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
            "nameInTerms": "JR EAST",
            "aliases": [
              "JR東日本",
              "東日本旅客鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "東京都中心 23 區內的 JR 東日本普通列車（含快速）普通車自由席；原文沒列車站"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「23 區內」，沒列路線或車站",
        "evidence": [
          {
            "sourceId": "jrfree",
            "quote": "JR EAST lines: non-reserved seats in ordinary cars of ordinary trains (including rapid trains) in the 23 wards of central Tokyo"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Metro"
          },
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
            "sourceId": "jrfree",
            "quote": "Tokyo Metro / Toei Subway"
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
            "sourceId": "jrfree",
            "quote": "Nippori-Toneri Liner"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Sakura Tram(Toden Arakawa Line)"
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
            "sourceId": "jrfree",
            "quote": "Tokyo Sakura Tram(Toden Arakawa Line)"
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
            "sourceId": "jrfree",
            "quote": "Toei Bus: all buses (exc. late night buses and reserved seat buses)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "late night buses and reserved seat buses",
        "kind": "not_covered",
        "note": "都營巴士的深夜巴士、預約座位巴士不能搭；JR 只含普通車自由席，指定席、綠色車廂不含",
        "evidence": [
          {
            "sourceId": "jrfree",
            "quote": "Toei Bus: all buses (exc. late night buses and reserved seat buses)"
          }
        ]
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "ticket_machine",
      "name": "JR EAST reserved seat ticket vending machines in the usage area",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "jrfree",
          "quote": "JR EAST reserved seat ticket vending machines in the usage area"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tokyo 1-Day Ticket（東京フリーきっぷ）｜JR-EAST",
    "source_url": "https://www.jreast.co.jp/en/multi/pass/tokyo_free.html",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrfree",
      "tier": "terms",
      "name": "Tokyo 1-Day Ticket（東京フリーきっぷ）｜JR-EAST",
      "url": "https://www.jreast.co.jp/en/multi/pass/tokyo_free.html",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "東京一日券（東京フリーきっぷ）",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。東京 23 區內 JR 普通快速自由席、東京 Metro、都營地下鐵、都營巴士、都電、日暮里舍人線，當天無限搭；JR 範圍原文沒列站。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:37.000Z",
    "method": "autocheck+session_read"
  }
});
