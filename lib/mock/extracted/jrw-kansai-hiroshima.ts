import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 西日本 Kansai-Hiroshima Area Pass 5 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_jrw_kansai_hiroshima 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_jrw_kansai_hiroshima-2026-12-16T14-56-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（關西到廣島一帶（岡山、鳥取、城崎、白濱等）的 JR 西日本在
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（有效範圍內特急列車的對號座）｜沒寫清楚：原文只舉例幾班特急，
 *   - 標不確定：業者：WEST JAPAN JR BUS｜巴士｜依範圍判斷（有效範圍內的西日本 JR 巴士一般路線（
 */
export const JRW_KANSAI_HIROSHIMA: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRW_KH5",
  "name": "5 日",
  "category": "transport",
  "price": 17000,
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
          "note": "關西到廣島一帶（岡山、鳥取、城崎、白濱等）的 JR 西日本在來線（官網只有地圖圖片）"
        },
        "certainty": "unclear",
        "certaintyNote": "官網只說「有效範圍看地圖」，地圖是圖片，原文沒有列路線或車站。",
        "evidence": [
          {
            "sourceId": "jrw_kh",
            "quote": "Kansai-Hiroshima Area Pass is valid for unlimited travel in the valid area on the map."
          },
          {
            "sourceId": "jrw_kh",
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
              "nameInTerms": "Hiroshima"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "山陽新幹線只有 Shin-Osaka～Hiroshima 能搭，可以劃對號座。",
        "evidence": [
          {
            "sourceId": "jrw_kh",
            "quote": "Reserved seats on Bullet Train \"SANYO SHINKANSEN\" (Shin-Osaka⇔Hiroshima)"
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
            "sourceId": "jrw_kh",
            "quote": "Reserved seats on Limited Express Trains HARUKA, KUROSHIO, KONOTORI, KINOSAKI, etc."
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
            "sourceId": "jrw_kh",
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
            "sourceId": "jrw_kh",
            "quote": "The pass is only valid on WEST JAPAN JR BUS route buses within the valid area. The pass cannot be used on expressway buses."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "\"SANYO SHINKANSEN\" (Hiroshima⇔Hakata)",
        "kind": "not_covered",
        "note": "廣島到博多的山陽新幹線不能搭",
        "evidence": [
          {
            "sourceId": "jrw_kh",
            "quote": "Bullet Train \"SANYO SHINKANSEN\" (Hiroshima⇔Hakata)"
          }
        ]
      },
      {
        "nameInTerms": "\"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)",
        "kind": "not_covered",
        "note": "東海道新幹線（JR 東海）不能搭",
        "evidence": [
          {
            "sourceId": "jrw_kh",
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
            "sourceId": "jrw_kh",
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
            "sourceId": "jrw_kh",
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
            "sourceId": "jrw_kh",
            "quote": "First Class (Green) Tickets and separate Express Tickets are required."
          }
        ]
      },
      {
        "nameInTerms": "A-seat",
        "kind": "surcharge",
        "note": "關西的新快速 A-Seat 等付費座位要另付",
        "evidence": [
          {
            "sourceId": "jrw_kh",
            "quote": "Separate charges are required when using paid seating services (such as A-seat) on Local, Rapid, and Special Rapid trains in the Kansai area."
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
            "sourceId": "jrw_kh",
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
    "note": "只有持外國政府護照、以「短期滯在」入境的旅客能用；日本國籍（含在國外有永住權）不能用。領票要出示護照；同一個使用期間不能買或換超過一張同樣的票。兒童（6～11 歲）¥8,500。兌換券開出後 3 個月內要換票。開始使用後或過期不能退；之前退要扣 10%（每張最少 ¥220）手續費。",
    "evidence": [
      {
        "sourceId": "jrw_kh",
        "quote": "A rail pass user must be holding a passport issued by a foreign government."
      },
      {
        "sourceId": "jrw_kh",
        "quote": "Individual customers are not allowed to purchase or exchange more than one of the same ticket for the same use period."
      },
      {
        "sourceId": "jrw_kh",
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
          "sourceId": "jrw_kh",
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
          "sourceId": "jrw_kh",
          "quote": "Purchase a pass via JR-WEST ONLINE TRAIN RESERVATION."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "travel agency in Japan",
      "evidence": [
        {
          "sourceId": "jrw_kh",
          "quote": "Passes can be purchased from a travel agency in Japan."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Kansai-Hiroshima Area Pass Information | West Japan Railway Company",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/",
    "fetched_at": "2026-12-16T13:51:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrw_kh",
      "tier": "terms",
      "name": "Kansai-Hiroshima Area Pass Information | West Japan Railway Company",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_hiroshima/",
      "fetched_at": "2026-12-16T13:51:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 西日本 Kansai-Hiroshima Area Pass",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "神戶",
      "岡山",
      "廣島"
    ],
    "region": "關西＋岡山＋廣島"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。關西到廣島的 JR 西日本在來線、山陽新幹線新大阪－廣島、宮島渡輪連續 5 天（範圍依地圖）；要外國護照、短期滯在。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:33.928Z",
    "method": "autocheck+session_read"
  }
});
