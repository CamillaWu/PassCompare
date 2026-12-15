import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 西日本 Kansai WIDE Area Pass 5 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish jr_kansai_wide 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-jr_kansai_wide-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（關西、岡山、高松、鳥取、敦賀一帶（城崎溫泉、天橋立、鳥取、白
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（HARUKA、KUROSHIO、KONOTORI、SUPER
 *   - 標不確定：業者：WEST JAPAN JR BUS｜巴士｜依範圍判斷（有效範圍內的 JR 西日本巴士路線）｜沒
 */
export const JR_KANSAI_WIDE: Pass = PassSchema.parse({
  "id": "pass_RAIL_KSI_JRWIDE",
  "name": "5 日",
  "category": "transport",
  "price": 12000,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "specified_date",
  "coverage": [],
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
          "note": "關西、岡山、高松、鳥取、敦賀一帶（城崎溫泉、天橋立、鳥取、白濱）的 JR 西日本與 JR 四國在來線（官網只有地圖圖片）"
        },
        "certainty": "unclear",
        "certaintyNote": "官網只說「有效範圍看地圖」，地圖是圖片，原文沒有列路線或車站。",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Kansai WIDE Area Pass is valid for unlimited travel in the valid area on the map."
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
              "nameInTerms": "Okayama"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "certaintyNote": "山陽新幹線只有新大阪～岡山能搭，可以劃對號座。",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Reserved seats on Bullet Train \"SANYO SHINKANSEN\" (Shin-Osaka⇔Okayama)"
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
          "note": "HARUKA、KUROSHIO、KONOTORI、SUPER HAKUTO 等特急的對號座，在有效範圍內"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只舉例 HARUKA、KUROSHIO 等，後面接「etc.」，沒有完整列出哪些特急。",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Reserved seats on Limited Express Trains HARUKA, KUROSHIO, KONOTORI, SUPER HAKUTO, etc."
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
          "note": "有效範圍內的 JR 西日本巴士路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫範圍內的路線巴士能搭，沒列路線。",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "The pass is only valid on WEST JAPAN JR BUS route buses within the valid area. The pass cannot be used on expressway buses."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "TOKAIDO SHINKANSEN",
        "kind": "not_covered",
        "note": "東海道新幹線（新大阪～東京）不能搭",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Bullet Train \"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)"
          }
        ]
      },
      {
        "nameInTerms": "SANYO SHINKANSEN (Okayama⇔Hakata)",
        "kind": "not_covered",
        "note": "山陽新幹線岡山～博多不能搭",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "Bullet Train \"SANYO SHINKANSEN\" (Okayama⇔Hakata)"
          }
        ]
      },
      {
        "nameInTerms": "KYUSHU SHINKANSEN",
        "kind": "not_covered",
        "note": "九州新幹線不能搭",
        "evidence": [
          {
            "sourceId": "jrwide",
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
            "sourceId": "jrwide",
            "quote": "The pass is only valid on WEST JAPAN JR BUS route buses within the valid area. The pass cannot be used on expressway buses."
          }
        ]
      },
      {
        "nameInTerms": "A Seat",
        "kind": "surcharge",
        "note": "特別快速的付費座位 A Seat 要另付費",
        "evidence": [
          {
            "sourceId": "jrwide",
            "quote": "* Separate charges apply when reserving and using the Special Rapid \"A Seat\" paid seating service."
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
    "note": "只有持外國護照、以「短期滯在」入境的旅客能買；領票要出示護照；同一個使用期間不能買或換超過一張同樣的票。日本國籍（含在國外有永住權者）不能用。換票券（E-TICKET）發出後 3 個月內要到日本換成實體票。開始日、天數、票種領票後不能改；誤點停駛也不會延長效期。 對號座位最多 6 次以內可以在售票機劃位，之後要到 JR 售票處（官網寫「seats must be reserved at the JR ticket office from the 7th booking」）。",
    "evidence": [
      {
        "sourceId": "jrwide",
        "quote": "A rail pass user must be holding a passport issued by a foreign government."
      },
      {
        "sourceId": "jrwide",
        "quote": "You must present your passport to receive a pass."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Travel Agency outside Japan",
      "obtain": "exchange_required",
      "note": "在日本境外的旅行社買兌換券（E-TICKET），入境後帶護照到兌換處換票",
      "evidence": [
        {
          "sourceId": "jrwide",
          "quote": "Step 1. Purchase an exchange order (E-TICKET) at sales locations outside Japan."
        },
        {
          "sourceId": "jrwide",
          "quote": "Once issued, the E-TICKET must be exchanged within 3 months."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "exchange locations",
      "obtain": "exchange_required",
      "evidence": [
        {
          "sourceId": "jrwide",
          "quote": "Step 2. After entering in Japan, present the E-TICKET with a passport at exchange locations, fill out an application with necessary details, and exchange for Pass."
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "obtain": "digital",
      "note": "要用信用卡付款，車站不收款",
      "evidence": [
        {
          "sourceId": "jrwide",
          "quote": "Purchasing a pass via JR-WEST ONLINE TRAIN RESERVATION"
        },
        {
          "sourceId": "jrwide",
          "quote": "Payment must be made by credit card when reserving tickets. Payment cannot be accepted at the station."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Kansai WIDE Area Pass｜JR-WEST RAIL PASS",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_wide/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrwide",
      "tier": "terms",
      "name": "Kansai WIDE Area Pass｜JR-WEST RAIL PASS",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansai_wide/",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 西日本 Kansai WIDE Area Pass",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "奈良",
      "神戶"
    ],
    "region": "關西＋岡山＋高松"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。關西到岡山、高松、城崎、天橋立、白濱的 JR（含新大阪－岡山新幹線、HARUKA 指定席）連續 5 天；要護照、短期滯在。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:26.145Z",
    "method": "autocheck+session_read"
  }
});
