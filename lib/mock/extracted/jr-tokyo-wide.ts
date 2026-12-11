import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR TOKYO Wide Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kg_jr_tokyo_wide 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kg_jr_tokyo_wide-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const JR_TOKYO_WIDE: Pass = PassSchema.parse({
  "id": "pass_RAIL_TYO_JRWIDE3",
  "name": "3 日",
  "category": "transport",
  "price": 16000,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "startTrigger": "specified_date",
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
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "JR EAST Lines"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Monorail",
            "aliases": [
              "東京モノレール"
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
            "sourceId": "jrwide",
            "quote": "Tokyo Monorail"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Izu Kyuko Line"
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
            "sourceId": "jrwide",
            "quote": "Izu Kyuko Line"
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
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Fujikyu Railway Lines"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Joshin Dentetsu"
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
            "sourceId": "jrwide",
            "quote": "Joshin Dentetsu Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Saitama New Urban Transit"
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
              "nameInTerms": "Omiya"
            },
            {
              "nameInTerms": "the Railway Museum"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Saitama New Urban Transit (Omiya - the Railway Museum)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Waterfront Area Rapid Transit"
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
            "sourceId": "jrwide",
            "quote": "Tokyo Waterfront Area Rapid Transit Line (Rinkai Line)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tobu Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Nikko"
            },
            {
              "nameInTerms": "Kinugawa"
            },
            {
              "nameInTerms": "SPACIA Kinugawa"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Reserved seats in ordinary cars of the following express trains with through operations between JR EAST and Tobu Railway lines: Nikko, Kinugawa, and SPACIA Kinugawa trains."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tobu Railway"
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
              "nameInTerms": "Shimo-imaichi",
              "aliases": [
                "下今市"
              ]
            },
            {
              "nameInTerms": "Tobu-nikko",
              "aliases": [
                "東武日光"
              ]
            },
            {
              "nameInTerms": "Kinugawa-onsen",
              "aliases": [
                "鬼怒川温泉"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "You can also use regular trains (including rapid trains) from Shimo-imaichi to Tobu-nikko and Kinugawa-onsen on the Tobu Railway line."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Tokaido Shinkansen",
        "kind": "not_covered",
        "note": "東海道新幹線是 JR 東海營運，不能搭",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "You cannot use the JR TOKYO Wide Pass to travel on the Tokaido Shinkansen."
          }
        ]
      },
      {
        "nameInTerms": "Fujisan Express and Fujisan View Express trains as well as Fuji Tozan Densha",
        "kind": "surcharge",
        "note": "富士急線上的富士山特急、富士山 View 特急、富士登山電車的指定席要另付費",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "*Additional fees are required for travel on reserverd seats of Fujisan Express and Fujisan View Express trains as well as Fuji Tozan Densha trains operating on Fujikyu Railway lines."
          }
        ]
      },
      {
        "nameInTerms": "Green Car or GranClass",
        "kind": "surcharge",
        "note": "綠色車廂、GranClass 要另付費",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "A separate fee is applicable if you wish to use the Green Car or GranClass."
          }
        ]
      },
      {
        "nameInTerms": "limited express trains that depart from or terminate at TOBU RAILWAY stations",
        "kind": "not_covered",
        "note": "只能搭 JR 與東武直通運轉的特急；東武自己出發或終點的特急不能搭",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Limited express trains that depart from or terminate at TOBU RAILWAY stations cannot be used."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "兒童（6～11 歲）以購買日的年齡算，要出示護照等證件；6 歲以下不需要指定席就不用買票。不提供青年或學生折扣。同一時間在日本只能用一張 JR TOKYO Wide Pass，效期重疊的不能買兩張。購買方式、換票處原文只有小標題，沒有內容，沒讀。",
    "evidence": [
      {
        "sourceId": "jrwide",
        "quote": "You can only use one JR TOKYO Wide Pass at a time while travelling in Japan."
      }
    ]
  },
  "provenance": {
    "source_name": "JR TOKYO Wide Pass｜JR-EAST",
    "source_url": "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrwide",
      "tier": "terms",
      "name": "JR TOKYO Wide Pass｜JR-EAST",
      "url": "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR TOKYO Wide Pass",
  "applicableArea": {
    "cities": [
      "東京",
      "鎌倉",
      "河口湖"
    ],
    "region": "關東"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。關東 JR 東日本（含新幹線指定區間）、東京單軌、富士急、伊豆急等，連續 3 天；不含東海道新幹線；綠色車廂要另付。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html"
    }
  ],
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:38.000Z",
    "method": "autocheck+session_read"
  }
});
