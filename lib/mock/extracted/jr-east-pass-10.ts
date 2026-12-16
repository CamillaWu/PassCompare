import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 東日本 JR EAST PASS 5 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_jre_pass_10 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_jre_pass_5-2026-12-16T14-56-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Echigo Tokimeki Railway｜鐵路｜車站清單 2 站（不完整）：Naoets
 *   - 標不確定：業者：Tobu Railway｜鐵路｜車站清單 3 站（不完整）：Shimo-imaichi、Tōb
 *   - 標不確定：業者：JR buses｜巴士｜依範圍判斷（有效範圍內的 JR 巴士（高速巴士與部分路線巴士除外），路
 *   - 同系列「JR 東日本 JR EAST PASS 5 日」的規則，價格 50000、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const JR_EAST_PASS_10: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRE_PASS10",
  "name": "10 日",
  "category": "transport",
  "price": 50000,
  "validity": {
    "type": "consecutive_days",
    "days": 10
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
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
        "certaintyNote": "JR 東日本全線（含 BRT），包括新幹線。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "JR EAST (including BRT*)"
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
        "certaintyNote": "東京單軌電車全線。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Tokyo Monorail (Tokyo Panorama Line)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Aoimori Railway",
            "aliases": [
              "青い森鉄道"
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
        "certaintyNote": "青い森鐵道全線。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Aoimori Railway Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Iwate Galaxy Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "IGR 岩手銀河鐵道全線。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Iwate Galaxy Railway (IGR) Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Sendai Airport Transit",
            "aliases": [
              "仙台空港鉄道"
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
        "certaintyNote": "仙台機場鐵道全線。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Sendai Airport Transit Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Sanriku Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "三陸鐵道全線。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Sanriku Railway"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hokuetsu Express"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "北越急行全線。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Hokuetsu Express"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Echigo Tokimeki Railway"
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
              "nameInTerms": "Naoetsu"
            },
            {
              "nameInTerms": "Arai"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "越後心動鐵道只有直江津～新井；中間站原文沒列。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Echigo Tokimeki Railway (between Naoetsu and Arai)"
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
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Shimo-imaichi",
              "aliases": [
                "下今市"
              ]
            },
            {
              "nameInTerms": "Tōbu-nikkō"
            },
            {
              "nameInTerms": "Kinugawa-onsen",
              "aliases": [
                "鬼怒川温泉"
              ]
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "東武只有下今市～東武日光、下今市～鬼怒川溫泉的普通與快速；中間站原文沒列。栗橋～下今市只能搭跟 JR 直通的特急（日光、鬼怒川、SPACIA 鬼怒川）。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "This pass can also be used on the Tobu Railway local trains (including rapid services) from Shimo-imaichi to Tōbu-nikkō and Kinugawa-onsen."
          },
          {
            "sourceId": "jre_pass",
            "quote": "Reserved seats in ordinary cars of the following express trains with through operations between JR EAST and Tobu Railway lines: Nikko, Kinugawa, and SPACIA Kinugawa trains."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tobu Railway"
          },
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
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Nikko",
              "aliases": [
                "特急日光"
              ]
            },
            {
              "nameInTerms": "Kinugawa",
              "aliases": [
                "特急きぬがわ"
              ]
            },
            {
              "nameInTerms": "SPACIA Kinugawa",
              "aliases": [
                "スペーシアきぬがわ",
                "特急スペーシアきぬがわ"
              ]
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "Reserved seats in ordinary cars of the following express trains with through operations between JR EAST and Tobu Railway lines: Nikko, Kinugawa, and SPACIA Kinugawa trains."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR buses"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "有效範圍內的 JR 巴士（高速巴士與部分路線巴士除外），路線看巴士地圖 PDF"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只說範圍內的 JR 巴士、部分路線除外，沒列是哪些。",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "JR buses in the valid area (excluding highway buses and some route buses)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Tokaido Shinkansen",
        "kind": "not_covered",
        "note": "東海道新幹線（JR 東海）不能搭",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "The JR EAST PASS cannot be used for the Tokaido Shinkansen."
          }
        ]
      },
      {
        "nameInTerms": "Izu Kyuko Line or Fujikyu Railway Line",
        "kind": "not_covered",
        "note": "伊豆急行線、富士急行線不在範圍內",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "The pass cannot be used for the Izu Kyuko Line or Fujikyu Railway Line. (Because they are outside of the valid area)"
          }
        ]
      },
      {
        "nameInTerms": "Tobu limited express trains that both begin and end at Tobu Railway stations",
        "kind": "not_covered",
        "note": "起訖都在東武站的特急不能搭，只能搭從 JR 直通的",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "The pass cannot be used for limited express trains that both begin and end at Tobu Railway stations."
          }
        ]
      },
      {
        "nameInTerms": "highway buses",
        "kind": "not_covered",
        "note": "高速巴士不能搭",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "JR buses in the valid area (excluding highway buses and some route buses)"
          }
        ]
      },
      {
        "nameInTerms": "Green Car or GranClass",
        "kind": "surcharge",
        "note": "綠色車廂、GranClass 要另付",
        "evidence": [
          {
            "sourceId": "jre_pass",
            "quote": "A separate fee is applicable if you wish to use the Green Car or GranClass."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "anyone",
    "note": "這張不限外國旅客（購買頁列出 JR EAST PASS 不受「外國護照＋短期滯在」的限制）。5 日 ¥35,000、10 日 ¥50,000，兒童（6～11 歲）各半價，年齡以購買日為準。同一期間只能用一張。另有 JR 租車 9 折（只記錄，不算錢）。",
    "evidence": [
      {
        "sourceId": "jre_pass",
        "quote": "The following passes do not have this requirement.\nJR EAST PASS"
      },
      {
        "sourceId": "jre_pass",
        "quote": "While visiting Japan, you can only use one JR EAST PASS at a time."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "JR-EAST Train Reservation",
      "evidence": [
        {
          "sourceId": "jre_pass",
          "quote": "Purchasing a pass online on the JR-EAST Train Reservation website"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "travel agency in another country",
      "evidence": [
        {
          "sourceId": "jre_pass",
          "quote": "Purchasing a pass from a travel agency in another country"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "ticket office in Japan",
      "evidence": [
        {
          "sourceId": "jre_pass",
          "quote": "Purchasing at a ticket office in Japan"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "JR EAST PASS | Find Your Pass | JR-EAST（＋How to Buy a Pass 的資格段落）",
    "source_url": "https://www.jreast.co.jp/en/multi/pass/eastpass.html",
    "fetched_at": "2026-12-16T14:10:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jre_pass",
      "tier": "terms",
      "name": "JR EAST PASS | Find Your Pass | JR-EAST（＋How to Buy a Pass 的資格段落）",
      "url": "https://www.jreast.co.jp/en/multi/pass/eastpass.html",
      "fetched_at": "2026-12-16T14:10:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR EAST PASS",
  "applicableArea": {
    "cities": [
      "東京",
      "仙台",
      "青森",
      "長野",
      "新潟"
    ],
    "region": "東日本"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。JR 東日本全線（含新幹線、BRT）、東京單軌電車、青い森、IGR、三陸鐵道、北越急行等連續 10 天；不含東海道新幹線。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:33.764Z",
    "method": "autocheck+session_read"
  }
});
