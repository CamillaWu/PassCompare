import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 西日本 JR-WEST All Area Pass 7 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_jrw_all_area 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_jrw_all_area-2026-12-16T14-56-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（JR 西日本全區（關西、北陸、山陽、山陰到博多）的在來線（官
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（有效範圍內特急列車的對號座）｜沒寫清楚：原文只舉例幾班特急，
 *   - 標不確定：業者：WEST JAPAN JR BUS｜巴士｜依範圍判斷（有效範圍內的西日本 JR 巴士一般路線（
 */
export const JRW_ALL_AREA: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRW_ALL7",
  "name": "7 日",
  "category": "transport",
  "price": 26000,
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
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "JR 西日本全區（關西、北陸、山陽、山陰到博多）的在來線（官網只有地圖圖片）"
        },
        "certainty": "unclear",
        "certaintyNote": "官網只說「有效範圍看地圖」，地圖是圖片，原文沒有列路線或車站。",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "JR-WEST All Area Pass is valid for unlimited travel in the valid area on the map."
          },
          {
            "sourceId": "jrw_all",
            "quote": "Special Rapid Services, Rapid Services, and Local trains on JR-WEST Conventional lines"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-WEST"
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
              "nameInTerms": "Shin-Osaka"
            },
            {
              "nameInTerms": "Hakata"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "山陽新幹線只有 Shin-Osaka～Hakata 能搭，可以劃對號座。",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "SANYO SHINKANSEN (Shin-Osaka⇔Hakata)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-WEST"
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
              "nameInTerms": "Joetsu-Myoko"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "北陸新幹線只有敦賀～上越妙高能搭。",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "HOKURIKU SHINKANSEN (Tsuruga⇔Joetsu-Myoko)"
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
            "sourceId": "jrw_all",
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
        "certaintyNote": "只能富山～高岡整段搭普通車，中途下車不算。",
        "evidence": [
          {
            "sourceId": "jrw_all",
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
            "sourceId": "jrw_all",
            "quote": "The Hapi-Line Fukui between Echizen-Hanandō and Fukui. However, travel must be conducted only on local trains and only between these two stations (Echizen-Hanandō or Fukui)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-WEST"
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
        "certaintyNote": "原文只舉例幾班特急，後面接「etc.」，沒有完整列出哪些特急。",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "Reserved seats on Limited Express Trains HARUKA,THUNDERBIRD,KUROSHIO,KONOTORI,YAKUMO etc."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR West Miyajima Ferry"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Miyajimaguchi",
              "aliases": [
                "宮島口"
              ]
            },
            {
              "nameInTerms": "Miyajima",
              "aliases": [
                "宮島"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "只有 JR 西日本宮島渡輪能搭（另一家宮島松大汽船不行）。",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "JR West Miyajima Ferry (Miyajimaguchi⇔Miyajima)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "WEST JAPAN JR BUS"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "有效範圍內的西日本 JR 巴士一般路線（高速巴士不行）"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只說範圍內的路線巴士，沒有列出路線。",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "The pass is only valid on WEST JAPAN JR BUS route buses within the valid area. The pass cannot be used on expressway buses."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "\"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)",
        "kind": "not_covered",
        "note": "東海道新幹線（JR 東海）不能搭",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "Bullet Train \"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)"
          }
        ]
      },
      {
        "nameInTerms": "\"KYUSHU SHINKANSEN\" (Hakata⇔Kagoshima-Chuo)",
        "kind": "not_covered",
        "note": "九州新幹線（JR 九州）不能搭",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "Bullet Train \"KYUSHU SHINKANSEN\" (Hakata⇔Kagoshima-Chuo)"
          }
        ]
      },
      {
        "nameInTerms": "expressway buses",
        "kind": "not_covered",
        "note": "高速巴士不能搭",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "The pass cannot be used on expressway buses."
          }
        ]
      },
      {
        "nameInTerms": "First Class (Green) Car",
        "kind": "surcharge",
        "note": "綠色車廂要另買綠色車廂券與特急券",
        "evidence": [
          {
            "sourceId": "jrw_all",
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
            "sourceId": "jrw_all",
            "quote": "Separate GranClass Tickets are required."
          }
        ]
      },
      {
        "nameInTerms": "A-seat",
        "kind": "surcharge",
        "note": "關西的新快速 A-Seat 等付費座位要另付",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "Separate charges are required when using paid seating services (such as A-seat) on Local, Rapid, and Special Rapid trains in the Kansai area."
          }
        ]
      },
      {
        "nameInTerms": "IR Ishikawa / Ainokaze Toyama / Hapi-Line Fukui (other stations)",
        "kind": "not_covered",
        "note": "這三家第三部門鐵道在指定兩站以外上下車，整段不算",
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "Travel is not covered if you disembark at any station on the IR Ishikawa Railway line, within or outside the segment (excluding Kanazawa or Tsubata)."
          }
        ]
      },
      {
        "nameInTerms": "Miyajima visitation tax",
        "kind": "surcharge",
        "note": "上宮島要付 100 日圓訪問稅（搭渡輪時收）",
        "fee": 100,
        "evidence": [
          {
            "sourceId": "jrw_all",
            "quote": "When visiting Miyajima, a visitation tax of 100 yen must be paid upon boarding the Miyajima Ferry (as of October 2023)."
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
    "note": "只有持外國政府護照、以「短期滯在」入境的旅客能用；日本國籍（含在國外有永住權）不能用。領票要出示護照；同一個使用期間不能買或換超過一張同樣的票。兒童（6～11 歲）¥13,000。兌換券開出後 3 個月內要換票。開始使用後或過期不能退；之前退要扣 10%（每張最少 ¥220）手續費。",
    "evidence": [
      {
        "sourceId": "jrw_all",
        "quote": "A rail pass user must be holding a passport issued by a foreign government."
      },
      {
        "sourceId": "jrw_all",
        "quote": "Individual customers are not allowed to purchase or exchange more than one of the same ticket for the same use period."
      },
      {
        "sourceId": "jrw_all",
        "quote": "Refund price: the sale price minus a handling fee (10% of the price: Minimum 220 yen per one rail pass)"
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
          "sourceId": "jrw_all",
          "quote": "Purchase an exchange order (E-TICKET) at sales locations outside Japan."
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "note": "線上刷卡買，到日本後在售票機或窗口用護照領票；乘車前一個月開放",
      "evidence": [
        {
          "sourceId": "jrw_all",
          "quote": "Purchase a pass via JR-WEST ONLINE TRAIN RESERVATION."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "travel agency in Japan",
      "evidence": [
        {
          "sourceId": "jrw_all",
          "quote": "Passes can be purchased from a travel agency in Japan."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "JR-WEST All Area Pass Information | West Japan Railway Company",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/all/",
    "fetched_at": "2026-12-16T13:51:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrw_all",
      "tier": "terms",
      "name": "JR-WEST All Area Pass Information | West Japan Railway Company",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/all/",
      "fetched_at": "2026-12-16T13:51:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR-WEST All Area Pass",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "金澤",
      "廣島",
      "福岡"
    ],
    "region": "JR 西日本全區"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。JR 西日本全區在來線、山陽新幹線新大阪－博多、北陸新幹線敦賀－上越妙高、宮島渡輪連續 7 天；要外國護照、短期滯在。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:34.248Z",
    "method": "autocheck+session_read"
  }
});
