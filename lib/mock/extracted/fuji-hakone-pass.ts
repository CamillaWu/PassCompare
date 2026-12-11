import { PassSchema, type Pass } from "../../types/schema";

/**
 * Fuji Hakone Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kg_fuji_hakone 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kg_fuji_hakone-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Hakone Tozan Bus、KANKO SHISETSU-MEGURI Bus、Odak
 *   - 標不確定：業者：Fujikyu Bus｜巴士｜依範圍判斷（富士山區只含「指定區域」的巴士；原文沒列路線）｜沒寫
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const FUJI_HAKONE_PASS: Pass = PassSchema.parse({
  "id": "pass_TRN_KGC_FUJIHAKONE",
  "name": "3 日",
  "category": "transport",
  "price": 11100,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "major attractions and transport services",
      "offer": {
        "kind": "other",
        "text": "主要景點與交通出示票券有折扣"
      },
      "note": "原文沒列店家（有「Locations providing perks and discounts」連結）",
      "evidence": [
        {
          "sourceId": "fujihakone",
          "quote": "Enjoy discounts at major attractions and transport services."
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
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shinjuku"
            },
            {
              "nameInTerms": "Odawara"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "maxRides": 2,
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "A discounted round-trip ticket on the Odakyu Lines(between Shinjuku station and Odawara Station) is included."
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
            "sourceId": "fujihakone",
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
            "sourceId": "fujihakone",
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
            "sourceId": "fujihakone",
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
            "sourceId": "fujihakone",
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
          "note": "箱根區只含「指定區域」的巴士；原文沒列路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫 designated areas",
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "Hakone Tozan Bus (designated areas)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyu Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Otsuki"
            },
            {
              "nameInTerms": "Kawaguchiko"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "Entire Fujikyu Railway (Otsuki Sta.‒Kawaguchiko Sta.)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "富士山區只含「指定區域」的巴士；原文沒列路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫 designated areas at Mount Fuji",
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "Fujikyu Bus (designated areas at Mount Fuji)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "JR Chuo Line: From Shinjuku Station to Otsuki Station",
        "kind": "not_covered",
        "note": "新宿到大月的 JR 中央線要另付",
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "-JR Chuo Line: From Shinjuku Station to Otsuki Station"
          }
        ]
      },
      {
        "nameInTerms": "Highway bus (Chuo Expressway)",
        "kind": "not_covered",
        "note": "新宿高速巴士總站到河口湖站、富士急樂園、富士山站的中央道高速巴士要另付",
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "-Highway bus (Chuo Expressway): From Shinjuku Highway Bus Terminal ⇒ Kawaguchiko Station/Fujikyu Highland/Mt. Fuji Station"
          }
        ]
      },
      {
        "nameInTerms": "Odakyu Highway Bus: Shinjuku Expressway Bus Terminal ⇒Tomei-Gotemba",
        "kind": "not_covered",
        "note": "新宿到東名御殿場的小田急高速巴士要另付（東名御殿場～御殿場站之間不限次）",
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "-Odakyu Highway Bus: Shinjuku Expressway Bus Terminal ⇒Tomei-Gotemba (unlimited between Tomei-Gotemba and Gotemba Station)"
          }
        ]
      },
      {
        "nameInTerms": "Limited Express Romancecar",
        "kind": "surcharge",
        "note": "搭浪漫特快要另外買特急券",
        "evidence": [
          {
            "sourceId": "fujihakone",
            "quote": "A separate Limited Express Romancecar ticket is required to use the Romancecar."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "兒童價適用 6～11 歲。票價的一部分會捐給富士山保護。頁面寫的購買方式只有「在新宿西口或小田原的小田急觀光服務中心買紙本票」；數位版在這個頁面沒寫。",
    "evidence": [
      {
        "sourceId": "fujihakone",
        "quote": "Notes: • Child fares apply to children aged 6 to 11 years. • A separate Limited Express Romancecar ticket is required to use the Romancecar. • A portion of the proceeds from ticket sales will be donated to Mt. Fuji conservation efforts."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "Odakyu Sightseeing Service Center Shinjuku West or Odawara",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "fujihakone",
          "quote": "You can buy the Fuji Hakone Pass at the Odakyu Sightseeing Service Center Shinjuku West or Odawara. A paper ticket will be issued."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Fuji Hakone Pass｜Odakyu Railway",
    "source_url": "https://odakyu-global.com/passes/fuji-hakone-pass/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "fujihakone",
      "tier": "terms",
      "name": "Fuji Hakone Pass｜Odakyu Railway",
      "url": "https://odakyu-global.com/passes/fuji-hakone-pass/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Fuji Hakone Pass",
  "applicableArea": {
    "cities": [
      "東京",
      "箱根",
      "河口湖"
    ],
    "region": "東京＋箱根＋富士山"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。新宿⇔小田原小田急、箱根周遊交通、富士急電車與指定巴士，連續 3 天；新宿⇔大月 JR、高速巴士要另付；兩區巴士只寫指定區域。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:38.000Z",
    "method": "autocheck+session_read"
  }
});
