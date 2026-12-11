import { PassSchema, type Pass } from "../../types/schema";

/**
 * Enoshima-Kamakura Freepass（新宿出發）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish km_enoshima_shinjuku 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-km_enoshima_shinjuku-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Odakyu｜鐵路｜依範圍判斷（江之島・鎌倉區的小田急電車；原文只寫「local trains
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const ENOSHIMA_KAMAKURA_SHINJUKU: Pass = PassSchema.parse({
  "id": "pass_TRN_KMK_ENO_SJK",
  "name": "新宿出發",
  "category": "transport",
  "price": 1640,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "popular temples, aquariums, and local attractions",
      "offer": {
        "kind": "other",
        "text": "知名寺院、水族館等景點出示票券有優惠"
      },
      "note": "原文沒列出店家",
      "evidence": [
        {
          "sourceId": "enoshima",
          "quote": "Discounts available at popular temples, aquariums, and local attractions."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Odakyu"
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
              "nameInTerms": "Shinjuku"
            },
            {
              "nameInTerms": "Katase-Enoshima"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "maxRides": 2,
        "evidence": [
          {
            "sourceId": "enoshima",
            "quote": "Round-trip discount tickets from Shinjuku, Tokyo."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Odakyu"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "江之島・鎌倉區的小田急電車；原文只寫「local trains in the Enoshima-Kamakura area」，沒列路線或車站"
        },
        "certainty": "unclear",
        "certaintyNote": "原文沒列區域內的路線",
        "evidence": [
          {
            "sourceId": "enoshima",
            "quote": "Unlimited rides on local trains in the Enoshima-Kamakura area."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Enoshima Electric Railway (Enoden)"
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
            "sourceId": "enoshima",
            "quote": "Enoshima Electric Railway (Enoden)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Limited Express Romancecar",
        "kind": "surcharge",
        "note": "搭浪漫特快要另外買特急券",
        "evidence": [
          {
            "sourceId": "enoshima",
            "quote": "A separate Limited Express Romancecar ticket is required to use the Romancecar."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "這張是「From Shinjuku」版；頁面同時有新宿出發（含新宿來回）與藤澤出發兩種價格。兒童價適用 6～11 歲。",
    "evidence": [
      {
        "sourceId": "enoshima",
        "quote": "Notes: • Child fares apply to children aged 6 to 11 years."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "EMot Online Tickets",
      "obtain": "digital",
      "deviceRestriction": "數位票只能用智慧型手機（日本兒童手機不行）；一支手機同時只能用一張，每張一人，帶小孩要選 For Group 或轉讓",
      "evidence": [
        {
          "sourceId": "enoshima",
          "quote": "Access the ticket site (EMot Online Tickets) from the “Buy Ticket Online” button, and enter the necessary information to make the purchase."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Odakyu Sightseeing Service Center",
      "obtain": "physical",
      "note": "給紙本票",
      "evidence": [
        {
          "sourceId": "enoshima",
          "quote": "Buy the pass at Odakyu Sightseeing Service Center or vending machine. A paper ticket will be issued."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Enoshima-Kamakura Freepass｜Odakyu Railway",
    "source_url": "https://odakyu-global.com/passes/enoshima-kamakura-freepass/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "enoshima",
      "tier": "terms",
      "name": "Enoshima-Kamakura Freepass｜Odakyu Railway",
      "url": "https://odakyu-global.com/passes/enoshima-kamakura-freepass/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Enoshima-Kamakura Freepass",
  "applicableArea": {
    "cities": [
      "東京",
      "鎌倉"
    ],
    "region": "東京＋鎌倉"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。新宿⇔藤澤來回小田急，加江之電全線與江之島鎌倉區小田急，1 天；區內小田急路線原文沒列。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:38.000Z",
    "method": "autocheck+session_read"
  }
});
