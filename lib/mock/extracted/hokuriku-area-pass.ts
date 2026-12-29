import { PassSchema, type Pass } from "../../types/schema";

/**
 * Hokuriku Area Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_hokuriku_area_pass 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_hokuriku_area_pass-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR-WEST｜鐵路｜車站清單 2 站（不完整）：Tsuruga、Kurobe-Unazuki
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（地圖上有效範圍內的 JR 西日本在來線：特急自由席、快速與普
 *   - 標不確定：業者：WEST JAPAN JR BUS｜巴士｜依範圍判斷（有效範圍內的西日本 JR 巴士一般路線，
 */
export const HOKURIKU_AREA_PASS: Pass = PassSchema.parse({
  "id": "pass_RAIL_KNZ_HAP4",
  "name": "4 日",
  "category": "transport",
  "price": 7000,
  "validity": {
    "type": "consecutive_days",
    "days": 4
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
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Tsuruga"
            },
            {
              "nameInTerms": "Kurobe-Unazukionsen"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "Non-reserved seats on Bullet Train \"HOKURIKU SHINKANSEN\" (Tsuruga&#8660;Kurobe-Unazukionsen)"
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
          "note": "地圖上有效範圍內的 JR 西日本在來線：特急自由席、快速與普通列車；原文沒列出路線名"
        },
        "certainty": "unclear",
        "certaintyNote": "只說「地圖上的有效範圍」，文字沒列出哪些在來線與車站",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "Hokuriku Area Pass is valid for unlimited travel in the valid area on the map."
          },
          {
            "sourceId": "hoku",
            "quote": "Non-reserved seats on Limited Express Trains."
          },
          {
            "sourceId": "hoku",
            "quote": "Rapid Services, and Local trains on JR-WEST Conventional lines"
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
          "note": "有效範圍內的西日本 JR 巴士一般路線，不含高速巴士"
        },
        "certainty": "unclear",
        "certaintyNote": "只說「有效範圍內的路線巴士」，沒列出路線或站名",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "The pass is only valid on WEST JAPAN JR BUS route buses within the valid area."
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
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "The IR Ishikawa Railway Line between Kanazawa and Tsubata."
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
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "The Ainokaze Toyama Railway Line between Toyama and Takaoka."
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
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "The Hapi-Line Fukui between Echizen-Hanandō and Fukui."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Bullet Train \"HOKURIKU SHINKANSEN\" (Kurobe-Unazukionsen⇔Tokyo)",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "Bullet Train \"HOKURIKU SHINKANSEN\" (Kurobe-Unazukionsen&#8660;Tokyo)"
          }
        ]
      },
      {
        "nameInTerms": "expressway buses",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "The pass cannot be used on expressway buses."
          }
        ]
      },
      {
        "nameInTerms": "IR Ishikawa Railway line (excluding Kanazawa or Tsubata)",
        "kind": "not_covered",
        "note": "只能搭完金澤～津幡整段，中途站下車就不適用",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "Travel is not covered if you disembark at any station on the IR Ishikawa Railway line, within or outside the segment (excluding Kanazawa or Tsubata)."
          }
        ]
      },
      {
        "nameInTerms": "Ainokaze Toyama Railway line (excluding Toyama or Takaoka)",
        "kind": "not_covered",
        "note": "只能搭普通列車並搭完富山～高岡整段，中途站下車就不適用",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "Travel is not covered if you disembark at any station on the Ainokaze Toyama Railway line, within or outside the segment (excluding Toyama or Takaoka)."
          }
        ]
      },
      {
        "nameInTerms": "Hapi-Line Fukui beyond Echizen-Hanandō and Fukui",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "Travel is not covered if you extend beyond these two stations on the Hapi-Line Fukui."
          }
        ]
      },
      {
        "nameInTerms": "Reserved Seating",
        "kind": "surcharge",
        "note": "特急與新幹線的對號座要另買特急券",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "* 3 Separate Express Tickets are required."
          }
        ]
      },
      {
        "nameInTerms": "First Class (Green) Car",
        "kind": "surcharge",
        "note": "要另買綠色車廂券與特急券",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "* 2 First Class (Green) Tickets and separate Express Tickets are required."
          }
        ]
      },
      {
        "nameInTerms": "GranClass seat",
        "kind": "surcharge",
        "evidence": [
          {
            "sourceId": "hoku",
            "quote": "* 1 Separate GranClass Tickets are required."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "paymentMethods": [
      "cash",
      "credit_card"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "開始使用或過期後不退款；未使用者扣票價 10%（最少 220円）手續費。已換成車票的只能在日本的兌換窗口退；網路預約的條件另有規定。停駛、誤點不退款。",
      "evidence": [
        {
          "sourceId": "hoku",
          "quote": "&middot; Refund price: the sale price minus a handling fee (10% of the price: Minimum 220 yen per one rail pass)"
        },
        {
          "sourceId": "hoku",
          "quote": "&middot; No refund will be given after a rail pass starts to be used or expires"
        }
      ]
    },
    "note": "需持外國政府核發的護照並以「短期滯在」身分入境（持外國永久居留權的日本籍不可）。同一使用期間每人限買 1 張。兌換券（MCO／E-TICKET）開立後 3 個月內要兌換。可提前 1 個月購買。IR（金沢～津幡）、あいの風（富山～高岡）、ハピライン（越前花堂～福井）只能整段直通搭乘，在中途站下車就不適用。6～11 歲兒童 3,500円。頁面另寫票價與取票方式將會變更（未寫日期）。不支援虛擬或無卡號信用卡。",
    "evidence": [
      {
        "sourceId": "hoku",
        "quote": "- A rail pass user must be holding a passport issued by a foreign government."
      },
      {
        "sourceId": "hoku",
        "quote": "- A rail pass user must be entering in Japan as a \"\n短期滞在\n(Temporary Visitor) \"."
      },
      {
        "sourceId": "hoku",
        "quote": "* Once issued, the MCO or E-TICKET must be exchanged within 3 months."
      },
      {
        "sourceId": "hoku",
        "quote": "Ticket prices and how tickets are reserved/received will change accordingly."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "obtain": "exchange_required",
      "note": "抵日後在指定車站的售票機或窗口取票（護照無 IC 晶片者只能到窗口）；可線上刷卡或到站付現／刷卡。乘車日 1 個月前日本時間 10:00 起受理。",
      "evidence": [
        {
          "sourceId": "hoku",
          "quote": "Purchase a pass via JR-WEST ONLINE TRAIN RESERVATION."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "Travel Agency outside Japan",
      "obtain": "exchange_required",
      "note": "在日本境外旅行社買兌換券。",
      "evidence": [
        {
          "sourceId": "hoku",
          "quote": "Purchase an exchange order (MCO: Miscellaneous Charges Order or E-TICKET) at sales locations outside Japan."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "travel agency in Japan",
      "evidence": [
        {
          "sourceId": "hoku",
          "quote": "&middot; Passes can be purchased from a travel agency in Japan."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Hokuriku Area Pass｜West Japan Railway Company",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/hokuriku/",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "hoku",
      "tier": "terms",
      "name": "Hokuriku Area Pass｜West Japan Railway Company",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/hokuriku/",
      "fetched_at": "2026-12-30T00:00:00Z",
      "source_updated_at": "2024-08-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "Hokuriku Area Pass",
  "applicableArea": {
    "cities": [
      "金澤",
      "加賀",
      "能登",
      "高岡",
      "富山"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。外國旅客專用：北陸新幹線敦賀～金澤～富山～黑部宇奈月溫泉自由座，加範圍內 JR 在來線，連續 4 天。在來線與 JR 巴士的範圍只有地圖（不算錢）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:08.936Z",
    "method": "autocheck+session_read"
  }
});
