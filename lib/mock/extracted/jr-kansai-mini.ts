import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 西日本 Kansai Mini Pass 3 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish jr_kansai_mini 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-jr_kansai_mini-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR-WEST｜鐵路｜依範圍判斷（京都、環球影城（USJ）、大阪、難波、神戶、奈良一帶的 JR
 */
export const JR_KANSAI_MINI: Pass = PassSchema.parse({
  "id": "pass_RAIL_KSI_JRMINI",
  "name": "3 日",
  "category": "transport",
  "price": 3000,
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
            "nameInTerms": "JR-WEST"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "京都、環球影城（USJ）、大阪、難波、神戶、奈良一帶的 JR 西日本路線（官網只有地圖圖片）"
        },
        "certainty": "unclear",
        "certaintyNote": "官網只說「有效範圍看地圖」，地圖是圖片，原文沒有列路線或車站。",
        "evidence": [
          {
            "sourceId": "jrmini",
            "quote": "Kansai Mini Pass is valid for unlimited travel in the valid area on the map."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Limited Express",
        "kind": "surcharge",
        "note": "特急（關西機場特急 HARUKA 等）要另買特急券",
        "evidence": [
          {
            "sourceId": "jrmini",
            "quote": "A separate Limited Express ticket is requied for the Kansai-Airport Express \"HARUKA\" and other Limited Express trains."
          }
        ]
      },
      {
        "nameInTerms": "TOKAIDO SHINKANSEN",
        "kind": "not_covered",
        "note": "東海道新幹線（新大阪～東京）不能搭",
        "evidence": [
          {
            "sourceId": "jrmini",
            "quote": "Bullet Train \"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)"
          }
        ]
      },
      {
        "nameInTerms": "SANYO SHINKANSEN",
        "kind": "not_covered",
        "note": "山陽新幹線（新大阪～博多）不能搭",
        "evidence": [
          {
            "sourceId": "jrmini",
            "quote": "Bullet Train \"SANYO SHINKANSEN\" (Shin-Osaka⇔Hakata)"
          }
        ]
      },
      {
        "nameInTerms": "First Class (Green)",
        "kind": "surcharge",
        "note": "綠色車廂要另買綠色車廂券",
        "evidence": [
          {
            "sourceId": "jrmini",
            "quote": "* 3 Separate First Class (Green) Tickets for Local Services are required."
          }
        ]
      },
      {
        "nameInTerms": "A-seat",
        "kind": "surcharge",
        "note": "關西地區普通、快速、特別快速的付費座位服務（如 A seat）要另付費",
        "evidence": [
          {
            "sourceId": "jrmini",
            "quote": "* 4 Separate charges are required when using paid seating services (such as A-seat) on Local, Rapid, and Special Rapid trains in the Kansai area."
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
    "note": "只有持外國護照、以「短期滯在」入境的旅客能買；領票要出示護照；同一個使用期間不能買或換超過一張同樣的票。日本國籍（含在國外有永住權者）不能用。換票券（E-TICKET）發出後 3 個月內要到日本換成實體票。開始日、天數、票種領票後不能改；誤點停駛也不會延長效期。",
    "evidence": [
      {
        "sourceId": "jrmini",
        "quote": "A rail pass user must be holding a passport issued by a foreign government."
      },
      {
        "sourceId": "jrmini",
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
          "sourceId": "jrmini",
          "quote": "Step 1. Purchase an exchange order (E-TICKET) at sales locations outside Japan."
        },
        {
          "sourceId": "jrmini",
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
          "sourceId": "jrmini",
          "quote": "Step 2. After entering in Japan, present the E-TICKET with a passport at exchange locations, fill out an application with necessary details, and exchange for Pass."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Kansai Mini Pass｜JR-WEST RAIL PASS",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansaimini/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrmini",
      "tier": "terms",
      "name": "Kansai Mini Pass｜JR-WEST RAIL PASS",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/jrwest-rail-pass/kansaimini/",
      "fetched_at": "2026-12-09T00:00:00Z",
      "source_updated_at": "2024-08-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "JR 西日本 Kansai Mini Pass",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "奈良",
      "神戶"
    ],
    "region": "關西"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。京都、大阪、神戶、奈良一帶 JR 普通、快速連續 3 天（範圍依地圖）；要護照、短期滯在、海外旅行社買兌換券。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:25.921Z",
    "method": "autocheck+session_read"
  }
});
