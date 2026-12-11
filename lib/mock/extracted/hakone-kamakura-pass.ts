import { PassSchema, type Pass } from "../../types/schema";

/**
 * Hakone Kamakura Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish hk_kamakura_pass 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-hk_kamakura_pass-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Hakone Tozan Bus、KANKO SHISETSU-MEGURI Bus、Odak
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const HAKONE_KAMAKURA_PASS: Pass = PassSchema.parse({
  "id": "pass_TRN_HKN_KAMAKURA3",
  "name": "3 日",
  "category": "transport",
  "price": 8520,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "tourist spots across both areas",
      "offer": {
        "kind": "other",
        "text": "箱根、鎌倉江之島兩區的景點出示票券有優惠"
      },
      "note": "原文沒列出店家",
      "evidence": [
        {
          "sourceId": "hkkama",
          "quote": "Exclusive discounts at tourist spots across both areas."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Odakyu"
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
            "sourceId": "hkkama",
            "quote": "Unlimited rides of all Odakyu lines for 3 days"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Enoshima Electric Railway (Enoden)"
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
            "sourceId": "hkkama",
            "quote": "Enoshima Electric Railway (Enoden)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Tozan Train"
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
            "sourceId": "hkkama",
            "quote": "Hakone Tozan Train"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Tozan Cable Car"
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
            "sourceId": "hkkama",
            "quote": "Hakone Tozan Cable Car"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Ropeway"
          }
        ],
        "modes": [
          "ropeway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "hkkama",
            "quote": "Hakone Ropeway"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Sightseeing Cruise"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "hkkama",
            "quote": "Hakone Sightseeing Cruise"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Tozan Bus"
          },
          {
            "nameInTerms": "KANKO SHISETSU-MEGURI Bus"
          },
          {
            "nameInTerms": "Odakyu Highway Bus"
          },
          {
            "nameInTerms": "Tokai Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "只含「指定區域」（designated areas）的巴士；原文沒列出路線或站名（地圖是圖片）"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫 designated areas，沒列範圍",
        "evidence": [
          {
            "sourceId": "hkkama",
            "quote": "Hakone Tozan Bus (designated areas)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Limited Express Romancecar",
        "kind": "surcharge",
        "note": "搭浪漫特快要另外買特急券（Shinjuku–Hakone-Yumoto 單程 +¥1,200 起）",
        "evidence": [
          {
            "sourceId": "hkkama",
            "quote": "A separate Limited Express Romancecar ticket is required to use the Romancecar."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "頁面沒寫出發站、也沒寫新宿來回車票是否包含；「Odakyu 全線 3 天不限次」（含新宿～小田原）寫在特色欄。兒童價適用 6～11 歲。數位票每人一張。",
    "evidence": [
      {
        "sourceId": "hkkama",
        "quote": "Notes: • Child fares apply to children aged 6 to 11 years."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "EMot Online Tickets",
      "obtain": "digital",
      "deviceRestriction": "數位票只能用智慧型手機（日本兒童手機不行）；一支手機同時只能用一張，每張一人，帶小孩要選 For Group 或轉讓",
      "evidence": [
        {
          "sourceId": "hkkama",
          "quote": "Access the ticket site (EMot Online Tickets) from the “Buy Ticket Online” button, and enter the necessary information to make the purchase."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Odakyu Sightseeing Service Center",
      "obtain": "physical",
      "note": "給紙本票",
      "evidence": [
        {
          "sourceId": "hkkama",
          "quote": "Purchase the pass at Odakyu Sight Seeing Service Center. A paper ticket will be issued."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Hakone Kamakura Pass｜Odakyu Railway",
    "source_url": "https://odakyu-global.com/passes/hakone-kamakura-pass/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "hkkama",
      "tier": "terms",
      "name": "Hakone Kamakura Pass｜Odakyu Railway",
      "url": "https://odakyu-global.com/passes/hakone-kamakura-pass/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Hakone Kamakura Pass",
  "applicableArea": {
    "cities": [
      "東京",
      "箱根",
      "鎌倉"
    ],
    "region": "東京＋箱根＋鎌倉"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。小田急全線、江之電、箱根登山電車、纜車、空中纜車、海賊船，連續 3 天；浪漫特快要另買；箱根巴士只寫指定區域。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:38.000Z",
    "method": "autocheck+session_read"
  }
});
