import { PassSchema, type Pass } from "../../types/schema";

/**
 * 近鐵 KINTETSU RAIL PASS 5day plus：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kintetsu_5dayplus 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kintetsu_5dayplus-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Nara Kotsu｜巴士｜車站清單 6 站（不完整）：Nara Park、Nishinoky
 *   - 標不確定：業者：Mie Kotsu、Toba City "Kamome" (Seagull) Bus｜巴士｜車
 */
export const KINTETSU_RAIL_PASS_5DAYPLUS: Pass = PassSchema.parse({
  "id": "pass_TRN_KSI_KRP5P",
  "name": "5day plus",
  "category": "transport",
  "price": 6700,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "Special benefits offered by approx. 70 facilities",
      "offer": {
        "kind": "other",
        "text": "約 70 處設施出示票券有優惠，設施與內容官網另頁，這裡沒存"
      },
      "note": "原文沒列設施",
      "evidence": [
        {
          "sourceId": "kintetsu",
          "quote": "Special benefits offered by approx. 70 facilities."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Kintetsu"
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
            "sourceId": "kintetsu",
            "quote": "Unlimited rides on all Kintetsu lines and Iga Tetsudo line for 5days."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Iga Tetsudo"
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
            "sourceId": "kintetsu",
            "quote": "Unlimited rides on all Kintetsu lines and Iga Tetsudo line for 5days."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Nara Kotsu"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Nara Park"
            },
            {
              "nameInTerms": "Nishinokyo"
            },
            {
              "nameInTerms": "Horyuji Temple"
            },
            {
              "nameInTerms": "Asuka"
            },
            {
              "nameInTerms": "Muro"
            },
            {
              "nameInTerms": "Yamanobe-no-Michi"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫區域名稱，沒列路線或站牌，所以清單標不完整。",
        "evidence": [
          {
            "sourceId": "kintetsu",
            "quote": "Nara Kotsu Bus: Nara Park, Nishinokyo, Horyuji Temple, Asuka, Muro and Yamanobe-no-Michi areas"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Mie Kotsu"
          },
          {
            "nameInTerms": "Toba City \"Kamome\" (Seagull) Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Matsusaka"
            },
            {
              "nameInTerms": "Ise"
            },
            {
              "nameInTerms": "Toba"
            },
            {
              "nameInTerms": "Shima"
            },
            {
              "nameInTerms": "Nabari Sta. west exit"
            },
            {
              "nameInTerms": "Akame-guchi Sta."
            },
            {
              "nameInTerms": "Akamedaki"
            },
            {
              "nameInTerms": "Aqua-ignis"
            },
            {
              "nameInTerms": "Kintetsu Yunoyama-Onsen Station"
            },
            {
              "nameInTerms": "Gozaisho Ropeway"
            },
            {
              "nameInTerms": "Kuwana"
            },
            {
              "nameInTerms": "Kintetsu-Nagashima Station"
            },
            {
              "nameInTerms": "Nabana-no-sato"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫區域與起訖點，沒列路線或站牌。",
        "evidence": [
          {
            "sourceId": "kintetsu",
            "quote": "Mie Kotsu Bus and Toba City \"Kamome\" (Seagull) Bus Lines: Matsusaka/Ise/Toba/Shima area; Nabari Sta. west exit/Akame-guchi Sta. - Akamedaki area; Aqua-ignis - Kintetsu Yunoyama-Onsen Station - Gozaisho Ropeway area; and Kuwana/Kintetsu-Nagashima Station - Nabana-no-sato area"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Limited Express",
        "kind": "surcharge",
        "note": "搭特急列車要另買特急券",
        "evidence": [
          {
            "sourceId": "kintetsu",
            "quote": "KINTETSU RAIL PASS alone does not allow you to board Limited Express trains."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "兒童（6～11 歲）半價；全年販售；頁面沒寫購買方式與退款。",
    "evidence": [
      {
        "sourceId": "kintetsu",
        "quote": "Availability all year"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.kintetsu.co.jp/foreign/english/ticket/krp_1day.html"
    }
  ],
  "provenance": {
    "source_name": "KINTETSU RAIL PASS｜Kintetsu Railway",
    "source_url": "https://www.kintetsu.co.jp/foreign/english/ticket/krp_1day.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "kintetsu",
      "tier": "terms",
      "name": "KINTETSU RAIL PASS｜Kintetsu Railway",
      "url": "https://www.kintetsu.co.jp/foreign/english/ticket/krp_1day.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "KINTETSU RAIL PASS",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "奈良"
    ],
    "region": "關西＋三重＋名古屋"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。近鐵全線連續 5 天，加奈良交通、三重交通指定巴士；特急要另買特急券。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:27.381Z",
    "method": "autocheck+session_read"
  }
});
