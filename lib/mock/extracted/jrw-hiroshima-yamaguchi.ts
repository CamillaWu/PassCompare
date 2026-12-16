import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 西日本 Hiroshima-Yamaguchi Area Pass 5 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_jrw_hiroshima_yamaguchi 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_jrw_hiroshima_yamaguchi-2026-12-16T14-56-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（廣島、山口到博多一帶的 JR 西日本在來線（官網只有地圖圖片
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（有效範圍內特急列車的對號座）｜沒寫清楚：原文只寫「特急列車的
 */
export const JRW_HIROSHIMA_YAMAGUCHI: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRW_HY5",
  "name": "5 日",
  "category": "transport",
  "price": 15000,
  "validity": {
    "type": "consecutive_days",
    "days": 5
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
          "note": "廣島、山口到博多一帶的 JR 西日本在來線（官網只有地圖圖片）"
        },
        "certainty": "unclear",
        "certaintyNote": "官網只說「有效範圍看地圖」，地圖是圖片，原文沒有列路線或車站。",
        "evidence": [
          {
            "sourceId": "jrw_hy",
            "quote": "Hiroshima-Yamaguchi Area Pass is valid for unlimited travel in the valid area on the map."
          },
          {
            "sourceId": "jrw_hy",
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
              "nameInTerms": "Mihara"
            },
            {
              "nameInTerms": "Hakata"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "山陽新幹線只有 Mihara～Hakata 能搭，可以劃對號座。",
        "evidence": [
          {
            "sourceId": "jrw_hy",
            "quote": "Reserved seats on Bullet Train \"SANYO SHINKANSEN\" (Mihara⇔Hakata)"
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
        "certaintyNote": "原文只寫「特急列車的對號座」，沒列是哪些特急，範圍看地圖。",
        "evidence": [
          {
            "sourceId": "jrw_hy",
            "quote": "Reserved seats on Limited Express Trains"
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
            "sourceId": "jrw_hy",
            "quote": "JR West Miyajima Ferry (Miyajimaguchi⇔Miyajima)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "\"SANYO SHINKANSEN\" (Mihara⇔Shin-Osaka)",
        "kind": "not_covered",
        "note": "三原到新大阪的山陽新幹線不能搭",
        "evidence": [
          {
            "sourceId": "jrw_hy",
            "quote": "Bullet Train \"SANYO SHINKANSEN\" (Mihara⇔Shin-Osaka)"
          }
        ]
      },
      {
        "nameInTerms": "\"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)",
        "kind": "not_covered",
        "note": "東海道新幹線（JR 東海）不能搭",
        "evidence": [
          {
            "sourceId": "jrw_hy",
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
            "sourceId": "jrw_hy",
            "quote": "Bullet Train \"KYUSHU SHINKANSEN\" (Hakata⇔Kagoshima-Chuo)"
          }
        ]
      },
      {
        "nameInTerms": "First Class (Green) Car",
        "kind": "surcharge",
        "note": "綠色車廂要另買綠色車廂券與特急券",
        "evidence": [
          {
            "sourceId": "jrw_hy",
            "quote": "First Class (Green) Tickets and separate Express Tickets are required."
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
            "sourceId": "jrw_hy",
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
    "note": "只有持外國政府護照、以「短期滯在」入境的旅客能用；日本國籍（含在國外有永住權）不能用。領票要出示護照；同一個使用期間不能買或換超過一張同樣的票。兒童（6～11 歲）¥7,500。兌換券開出後 3 個月內要換票。開始使用後或過期不能退；之前退要扣 10%（每張最少 ¥220）手續費。",
    "evidence": [
      {
        "sourceId": "jrw_hy",
        "quote": "A rail pass user must be holding a passport issued by a foreign government."
      },
      {
        "sourceId": "jrw_hy",
        "quote": "Individual customers are not allowed to purchase or exchange more than one of the same ticket for the same use period."
      },
      {
        "sourceId": "jrw_hy",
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
          "sourceId": "jrw_hy",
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
          "sourceId": "jrw_hy",
          "quote": "Purchase a pass via JR-WEST ONLINE TRAIN RESERVATION."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "travel agency in Japan",
      "evidence": [
        {
          "sourceId": "jrw_hy",
          "quote": "Passes can be purchased from a travel agency in Japan."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Hiroshima-Yamaguchi Area Pass Information | West Japan Railway Company",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/hiroshima_yamaguchi/",
    "fetched_at": "2026-12-16T13:51:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrw_hy",
      "tier": "terms",
      "name": "Hiroshima-Yamaguchi Area Pass Information | West Japan Railway Company",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/hiroshima_yamaguchi/",
      "fetched_at": "2026-12-16T13:51:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 西日本 Hiroshima-Yamaguchi Area Pass",
  "applicableArea": {
    "cities": [
      "廣島",
      "福岡"
    ],
    "region": "廣島＋山口＋福岡"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。廣島、山口的 JR 西日本在來線、山陽新幹線三原－博多、宮島渡輪連續 5 天（範圍依地圖）；要外國護照、短期滯在。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:34.084Z",
    "method": "autocheck+session_read"
  }
});
