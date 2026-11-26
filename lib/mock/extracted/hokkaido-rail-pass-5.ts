import { PassSchema, type Pass } from "../../types/schema";

/**
 * Hokkaido Rail Pass 5日券（成人，事先購買）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish hokkaido_rail 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-hokkaido_rail-2026-11-26T12-50-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const HOKKAIDO_RAIL_PASS_5: Pass = PassSchema.parse({
  "id": "pass_RAIL_HOKKAIDO5",
  "name": "連續5日",
  "category": "transport",
  "price": 22000,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "Special Offer",
      "offer": {
        "kind": "gift",
        "text": "“Travel with Shimaenaga” pass case"
      },
      "note": "When you exchange or purchase a rail pass, you'll receive a “Travel with Shimaenaga” pass case as a special gift!",
      "evidence": [
        {
          "sourceId": "hrp_page",
          "quote": "When you exchange or purchase a rail pass, you'll receive a “Travel with Shimaenaga” pass case as a special gift!"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR Hokkaido",
            "aliases": [
              "JR北海道",
              "北海道旅客鉄道"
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
            "sourceId": "hrp_page",
            "quote": "The rail pass allows the unlimited rides on all JR Hokkaido Lines (except Hokkaido Shinkansen) within validity period."
          },
          {
            "sourceId": "hrp_page",
            "quote": "You can take reserved and non-reserved seats in ordinary cars on limited express trains, rapid trains and local trains on JR Hokkaido lines."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Hokkaido Bus",
            "aliases": [
              "ジェイ・アール北海道バス",
              "JR北海道バス"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "JR Hokkaido Bus running in Sapporo and express bus between Sapporo and Otaru (excluding specific non-included routes)"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "hrp_bus",
            "quote": "You can take JR Hokkaido Bus running in Sapporo with your Hokkaido Rail Pass."
          },
          {
            "sourceId": "hrp_bus",
            "quote": "You can take an express bus between Sapporo and Otaru. (Limited to JR Hokkaido Bus. Chuo Bus is not available.)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Hokkaido Shinkansen",
        "kind": "not_covered",
        "note": "The rail pass cannot be used for the Hokkaido Shinkansen.",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "The rail pass cannot be used for the Hokkaido Shinkansen, the South Hokkaido Railway, the streetcar and the subway."
          }
        ]
      },
      {
        "nameInTerms": "South Hokkaido Railway",
        "kind": "not_covered",
        "note": "The rail pass cannot be used for the South Hokkaido Railway.",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "The rail pass cannot be used for the Hokkaido Shinkansen, the South Hokkaido Railway, the streetcar and the subway."
          }
        ]
      },
      {
        "nameInTerms": "streetcar",
        "kind": "not_covered",
        "note": "The rail pass cannot be used for the streetcar.",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "The rail pass cannot be used for the Hokkaido Shinkansen, the South Hokkaido Railway, the streetcar and the subway."
          }
        ]
      },
      {
        "nameInTerms": "subway",
        "kind": "not_covered",
        "note": "The rail pass cannot be used for the subway.",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "The rail pass cannot be used for the Hokkaido Shinkansen, the South Hokkaido Railway, the streetcar and the subway."
          }
        ]
      },
      {
        "nameInTerms": "SL Fuyu-no-Shitsugen Train",
        "kind": "surcharge",
        "note": "An additional reserved seat charge is required.",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "*Hokkaido Rail Pass users only: The additional reserved seat charge is required for taking SL Fuyu-no-Shitsugen Train."
          }
        ]
      },
      {
        "nameInTerms": "Green car",
        "kind": "surcharge",
        "note": "Pay the limited express charge in addition to Green car charge.",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "If you wish to use a first-class car (Green car) on the limited express train, please pay the limited express charge in addition to Green car charge."
          }
        ]
      },
      {
        "nameInTerms": "Chuo Bus",
        "kind": "not_covered",
        "note": "Chuo Bus is not available.",
        "evidence": [
          {
            "sourceId": "hrp_bus",
            "quote": "You can take an express bus between Sapporo and Otaru. (Limited to JR Hokkaido Bus. Chuo Bus is not available.)"
          }
        ]
      },
      {
        "nameInTerms": "Sapporo to Asahikawa/ Monbetsu/ Hiroo/ Obihiro/ Erimo, Tomakomai to Erimo, JR Shin-Sapporo Station to Atsubetsu Stadium, JR Shiroishi Station to Sapporo Dome, JR Teine Station to Teine Highland and temporary buses",
        "kind": "not_covered",
        "note": "The specified bus routes and temporary buses are not included.",
        "evidence": [
          {
            "sourceId": "hrp_bus",
            "quote": "The following bus routes are NOT included. Sapporo to Asahikawa/ Monbetsu/ Hiroo/ Obihiro/ Erimo, Tomakomai to Erimo, JR Shin-Sapporo Station to Atsubetsu Stadium, JR Shiroishi Station to Sapporo Dome, JR Teine Station to Teine Highland and temporary buses"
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
    "activationDeadline": {
      "monthsAfterPurchase": 3
    },
    "note": "Purchase at station is ￥23,000 for adult 5-day pass. Apple Pay etc. cannot be used for payment. An Exchange Order is valid for 3 months from the date of issue (E-ticket exchange order is valid for 90 days). Residence card and passport copies are not acceptable.",
    "evidence": [
      {
        "sourceId": "hrp_page",
        "quote": "Consecutive 5-day Purchase at station *2 Adult ￥23,000"
      },
      {
        "sourceId": "hrp_page",
        "quote": "All non-Japanese passport holders can use the rail passes. At the time of exchange and purchase, you will be asked to present your valid passport. (Residence card and a copy of passport etc. not acceptable)"
      },
      {
        "sourceId": "hrp_page",
        "quote": "paying in cash (Japanese yen only) or by credit card. *Apple Pay etc. cannot be used for payment."
      },
      {
        "sourceId": "hrp_page",
        "quote": "An Exchange Order is valid for 3 months from the date of issue. (An E-ticket exchange order is valid for 90 days.)"
      }
    ]
  },
  "provenance": {
    "source_name": "JR 北海道 Rail Pass 官方頁",
    "source_url": "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html",
    "fetched_at": "2026-11-26T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "hrp_page",
      "tier": "terms",
      "name": "JR 北海道 Rail Pass 官方頁",
      "url": "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html",
      "fetched_at": "2026-11-26T00:00:00Z"
    },
    {
      "id": "hrp_pamphlet",
      "tier": "terms",
      "name": "JR 北海道 Rail Pass 手冊",
      "url": "https://www.jrhokkaido.co.jp/global/pdf/e-railpass_pamphlet.pdf",
      "fetched_at": "2026-11-26T00:00:00Z",
      "source_updated_at": "2026-04-01T00:00:00.000Z"
    },
    {
      "id": "hrp_bus",
      "tier": "terms",
      "name": "JR 北海道 Rail Pass 可搭巴士路線",
      "url": "https://www.jrhokkaido.co.jp/global/pdf/e-railpass-busroute.pdf",
      "fetched_at": "2026-11-26T00:00:00Z",
      "source_updated_at": "2024-12-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "北海道鐵路周遊券 (Hokkaido Rail Pass)",
  "applicableArea": {
    "cities": [
      "札幌",
      "函館",
      "洞爺湖"
    ],
    "region": "北海道"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。JR 北海道全線（不含北海道新幹線、道南漁火鐵道）與部分 JR 北海道巴士，連續 5 天。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-26T13:35:37.181Z",
    "method": "autocheck+ai_verify"
  }
});
