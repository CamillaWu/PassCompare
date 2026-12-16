import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 西日本／JR 東日本 Hokuriku Arch Pass 7 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_jrw_hokuriku_arch 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_jrw_hokuriku_arch-2026-12-16T15-36-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR-WEST、JR-EAST｜鐵路｜依範圍判斷（關西（大阪、京都、神戶、奈良、關西機場）經敦
 *   - 標不確定：業者：JR-WEST、JR-EAST｜鐵路｜依範圍判斷（有效範圍內特急列車的對號座）｜沒寫清楚：原文
 */
export const JRW_HOKURIKU_ARCH: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRW_ARCH7",
  "name": "7 日",
  "category": "transport",
  "price": 35000,
  "validity": {
    "type": "consecutive_days",
    "days": 7
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR-WEST"
          },
          {
            "nameInTerms": "JR-EAST"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "關西（大阪、京都、神戶、奈良、關西機場）經敦賀、北陸到東京一帶的 JR 西日本、JR 東日本路線（官網只有地圖）"
        },
        "certainty": "unclear",
        "certaintyNote": "官網只說「有效範圍看地圖」；JR 東日本頁的地圖有站名，範圍照地圖端點算。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Hokuriku Arch Pass is valid for unlimited travel in the valid area on the map."
          },
          {
            "sourceId": "jrw_arch",
            "quote": "Special Rapid Services, Rapid Services, and Local trains on JR-WEST and JR-EAST JR Lines."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-WEST"
          },
          {
            "nameInTerms": "JR-EAST"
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
              "nameInTerms": "Tsuruga"
            },
            {
              "nameInTerms": "Tokyo"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "北陸新幹線敦賀～東京整條可劃對號座（GranClass 另付）。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Reserved seats on HOKURIKU SHINKANSEN (Tsuruga⇔Tokyo)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-EAST"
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
              "nameInTerms": "Tokyo"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "東北／山形新幹線大宮～東京可搭（HAYABUSA、KOMACHI 另付特急券）。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Bullet Train \"TOHOKU/YAMAGATA SHINKANSEN\" in the valid area (Omiya⇔Tokyo)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-EAST"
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
              "nameInTerms": "Takasaki"
            },
            {
              "nameInTerms": "Tokyo"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "上越新幹線高崎～東京可搭。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Bullet Train \"JOETSU SHINKANSEN\" in the valid area (Takasaki⇔Tokyo)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-WEST"
          },
          {
            "nameInTerms": "JR-EAST"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "有效範圍內特急列車的對號座"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只舉例 HARUKA、THUNDERBIRD，後面接「etc.」，沒有完整列出哪些特急。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Reserved seats on Limited Express Trains. HARUKA, THUNDERBIRD, etc."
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
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "東京單軌電車（濱松町～羽田機場）全線。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Tokyo Monorail lines"
          },
          {
            "sourceId": "jre_arch",
            "quote": "Tokyo Monorail Line (Tokyo Panorama Line)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "IR Ishikawa Railway",
            "aliases": [
              "IRいしかわ鉄道"
            ]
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
              "nameInTerms": "Kanazawa",
              "aliases": [
                "金沢"
              ]
            },
            {
              "nameInTerms": "Tsubata",
              "aliases": [
                "津幡"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "只能金澤～津幡整段搭（普通或特急），中途任何站下車都不算。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "The IR Ishikawa Railway Line between Kanazawa and Tsubata. However, travel must be conducted on local or limited express trains and must encompass the full segment between these two stations."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Ainokaze Toyama Railway",
            "aliases": [
              "あいの風とやま鉄道"
            ]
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
              "nameInTerms": "Toyama",
              "aliases": [
                "富山"
              ]
            },
            {
              "nameInTerms": "Takaoka",
              "aliases": [
                "高岡"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "只能富山～高岡整段搭普通車，中途下車不算（あいの風ライナー要另付座位費）。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "The Ainokaze Toyama Railway Line between Toyama and Takaoka. However, travel must be conducted on local trains and must encompass the full segment between these two stations."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hapi-Line Fukui"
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
              "nameInTerms": "Echizen-Hanandō",
              "aliases": [
                "越前花堂"
              ]
            },
            {
              "nameInTerms": "Fukui",
              "aliases": [
                "福井"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "只能越前花堂～福井之間搭普通車，超出這兩站不算。",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "The Hapi-Line Fukui between Echizen-Hanandō and Fukui. However, travel must be conducted only on local trains and only between these two stations (Echizen-Hanandō or Fukui)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Noto Railway"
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
              "nameInTerms": "Nanao"
            },
            {
              "nameInTerms": "Wakuraonsen"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "能登鐵道七尾～和倉溫泉（JR 東日本頁有寫，JR 西日本頁沒寫）。",
        "evidence": [
          {
            "sourceId": "jre_arch",
            "quote": "Noto Railway (between Nanao and Wakuraonsen stations)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "TOKAIDO SHINKANSEN",
        "kind": "not_covered",
        "note": "東海道新幹線（JR 東海）不能搭",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Bullet Train \"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)"
          },
          {
            "sourceId": "jre_arch",
            "quote": "The Hokuriku Arch Pass cannot be used on the Tokaido Shinkansen."
          }
        ]
      },
      {
        "nameInTerms": "SANYO SHINKANSEN",
        "kind": "not_covered",
        "note": "山陽新幹線不能搭",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Bullet Train \"SANYO SHINKANSEN\" (Shin-Osaka⇔Hakata)"
          }
        ]
      },
      {
        "nameInTerms": "HAYABUSA",
        "kind": "surcharge",
        "note": "東北新幹線「HAYABUSA」（東京～大宮）要另買特急券，金額原文沒寫",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "A separate limited express ticket is required for Tohoku/Hokkaido Shinkansen \"HAYABUSA\" and Akita Shinkansen \"KOMACHI\"."
          }
        ]
      },
      {
        "nameInTerms": "KOMACHI",
        "kind": "surcharge",
        "note": "秋田新幹線「KOMACHI」（東京～大宮）要另買特急券，金額原文沒寫",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "A separate limited express ticket is required for Tohoku/Hokkaido Shinkansen \"HAYABUSA\" and Akita Shinkansen \"KOMACHI\"."
          }
        ]
      },
      {
        "nameInTerms": "First Class (Green) Car",
        "kind": "surcharge",
        "note": "綠色車廂要另買綠色車廂券與特急券",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "First Class (Green) Tickets and separate Express Tickets are required."
          }
        ]
      },
      {
        "nameInTerms": "GranClass seat",
        "kind": "surcharge",
        "note": "北陸新幹線 GranClass 要另買",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Separate GranClass Tickets are required."
          }
        ]
      },
      {
        "nameInTerms": "Ainokaze Liner",
        "kind": "surcharge",
        "note": "あいの風ライナー要另付座位費，金額原文沒寫",
        "evidence": [
          {
            "sourceId": "jre_arch",
            "quote": "a liner fee is required if you wish to use the Ainokaze Liner rapid train"
          }
        ]
      },
      {
        "nameInTerms": "IR Ishikawa / Ainokaze Toyama / Hapi-Line Fukui (other stations)",
        "kind": "not_covered",
        "note": "這三家第三部門鐵道在指定兩站以外上下車，整段不算",
        "evidence": [
          {
            "sourceId": "jrw_arch",
            "quote": "Travel is not covered if you disembark at any station on the IR Ishikawa Railway line, within or outside the segment (excluding Kanazawa or Tsubata)."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "activationDeadline": {
      "monthsAfterPurchase": 3
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "開始使用前可退，扣 10%（每張最少 ¥220）手續費；開始使用後或過期不能退",
      "evidence": [
        {
          "sourceId": "jrw_arch",
          "quote": "Refund price: the sale price minus a handling fee (10% of the price: Minimum 220 yen per one rail pass)"
        },
        {
          "sourceId": "jrw_arch",
          "quote": "No refund will be given after a rail pass starts to be used or expires"
        }
      ]
    },
    "note": "只有持外國政府護照、以「短期滯在」入境的旅客能用；日本國籍（含在國外有永住權）不能用。領票要出示護照；同一個使用期間不能買或換超過一張。兒童（6～11 歲）¥17,500。兌換券開出後 3 個月內要換票。開始使用後或過期不能退；之前退要扣 10%（每張最少 ¥220）手續費。JR 西日本頁寫資訊（含價格）是 2026-01-28 的版本。",
    "evidence": [
      {
        "sourceId": "jrw_arch",
        "quote": "A rail pass user must be holding a passport issued by a foreign government."
      },
      {
        "sourceId": "jrw_arch",
        "quote": "Individual customers are not allowed to purchase or exchange more than one of the same ticket for the same use period."
      },
      {
        "sourceId": "jrw_arch",
        "quote": "Refund price: the sale price minus a handling fee (10% of the price: Minimum 220 yen per one rail pass)"
      },
      {
        "sourceId": "jrw_arch",
        "quote": "Displayed information (including prices) is current as of January 28, 2026"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Travel Agency outside Japan",
      "obtain": "exchange_required",
      "note": "在日本境外的旅行社買兌換券，入境後帶護照到兌換處換票",
      "evidence": [
        {
          "sourceId": "jrw_arch",
          "quote": "Purchase an exchange order (MCO: Miscellaneous Charges Order or E-TICKET) at sales locations outside Japan."
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "note": "線上刷卡買，到日本後在售票機或窗口用護照領票；乘車前一個月開放",
      "evidence": [
        {
          "sourceId": "jrw_arch",
          "quote": "Purchase a pass via JR-WEST ONLINE TRAIN RESERVATION."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "travel agency in Japan",
      "evidence": [
        {
          "sourceId": "jrw_arch",
          "quote": "Passes can be purchased from a travel agency in Japan."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Hokuriku Arch Pass | West Japan Railway Company",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/",
    "fetched_at": "2026-12-16T15:05:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrw_arch",
      "tier": "terms",
      "name": "Hokuriku Arch Pass | West Japan Railway Company",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/",
      "fetched_at": "2026-12-16T15:05:00Z"
    },
    {
      "id": "jre_arch",
      "tier": "terms",
      "name": "Hokuriku Arch Pass | Find Your Pass | JR-EAST",
      "url": "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html",
      "fetched_at": "2026-12-16T15:05:00Z"
    }
  ],
  "flags": [],
  "groupName": "Hokuriku Arch Pass",
  "applicableArea": {
    "cities": [
      "東京",
      "金澤",
      "富山",
      "福井",
      "京都",
      "大阪"
    ],
    "region": "東京＋北陸＋關西"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。東京經北陸新幹線、金澤、福井到關西的 JR 東日本、JR 西日本連續 7 天（範圍依地圖，不含東海道、山陽新幹線）；要外國護照、短期滯在。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T15:36:24.988Z",
    "method": "autocheck+session_read"
  }
});
