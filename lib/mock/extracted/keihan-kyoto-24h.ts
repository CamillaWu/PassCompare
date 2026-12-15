import { PassSchema, type Pass } from "../../types/schema";

/**
 * 京阪 KYOTO SIGHTSEEING PASS 24hours：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kh_k_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kh_k_24h-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Keihan Railway｜鐵路｜車站清單 2 站（不完整）：Tambabashi、Iwas
 */
export const KEIHAN_KYOTO_24H: Pass = PassSchema.parse({
  "id": "pass_TRN_KYO_KHK24",
  "name": "24hours",
  "category": "transport",
  "price": 1300,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "Special Coupons",
      "offer": {
        "kind": "other",
        "text": "出示票券可在多處設施享折扣、服務或贈品；內容要掃票面上的 QR 碼才看得到"
      },
      "note": "官網沒列店家與折扣內容",
      "evidence": [
        {
          "sourceId": "kh",
          "quote": "Show this ticket at a variety of locations to receive special discounts, services, and gifts!"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Keihan Railway"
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
              "nameInTerms": "Tambabashi"
            },
            {
              "nameInTerms": "Iwashimizuhachimangu"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "京都票只到石清水八幡宮（Keihan 本線 出町柳～石清水八幡宮）；圖上只畫主要站，持票人可搭涵蓋路線的所有站。樞方市（Hirakatashi）以東以南與交野線的站圖上是灰色，不能用。",
        "evidence": [
          {
            "sourceId": "khmap_k",
            "quote": "Only major stations shown. Holders of this pass can use any station on the available lines."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Keihan Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Uji Line"
            }
          ]
        },
        "certainty": "stated",
        "certaintyNote": "線名來自範圍圖上的彩色路線（圖上線名是圖片，不在文字層）。",
        "evidence": [
          {
            "sourceId": "khmap_k",
            "quote": "Valid area"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Keihan Railway"
          }
        ],
        "modes": [
          "ropeway"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Iwashimizu-hachimangu-sando-cable"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "khmap_k",
            "quote": "Iwashimizuhachimangusando-cable"
          },
          {
            "sourceId": "khmap_k",
            "quote": "Cable-hachimangu-sanjo"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Lines in gray",
        "kind": "not_covered",
        "note": "範圍圖上灰色的路線與站不能用（京都票只含石清水八幡宮以北）",
        "evidence": [
          {
            "sourceId": "khmap_k",
            "quote": "Lines in gray cannot be used with this pass."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "京阪官網寫「給訪日旅客的觀光票」；京都市官網寫 KYOTO SIGHTSEEING PASS 只供短期入境外國旅客、購買要護照（引自存檔註記）"
    },
    "note": "可以選自己要用的日期購買（官網寫「three months or more before the date of use」，字面看不出是提前最多或至少三個月）。1 日券要在當天凌晨 3:00 以後開始使用；24 小時券可任意時間開始。",
    "evidence": [
      {
        "sourceId": "kh",
        "quote": "Available for purchase on a day of your choice, three months or more before the date of use"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "[Digital Ticket] KYOTO SIGHTSEEING PASS 1 day / 24 hours",
      "obtain": "digital",
      "note": "官網連到另一個售票網站，用 QR 碼過有 QR 的自動剪票口",
      "evidence": [
        {
          "sourceId": "kh",
          "quote": "You can purchase a digital ticket at the linked website and scan it at a QR-code-enabled automatic ticket gate."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Special Sightseeing Pass｜Keihan Electric Railway",
    "source_url": "https://www.keihan.co.jp/travel/en/trains/passes-for-visitors-to-japan/kyoto-osaka.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "kh",
      "tier": "terms",
      "name": "Special Sightseeing Pass｜Keihan Electric Railway",
      "url": "https://www.keihan.co.jp/travel/en/trains/passes-for-visitors-to-japan/kyoto-osaka.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "khmap_k",
      "tier": "official_other",
      "name": "KYOTO SIGHTSEEING PASS Valid area（2026-04）",
      "url": "https://www.keihan.co.jp/travel/en/pdf/trains/passes-for-visitors-to-japan/Kyoto_Validarea.pdf",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "京阪 KYOTO SIGHTSEEING PASS",
  "applicableArea": {
    "cities": [
      "京都"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。京阪電車京都範圍第一次使用起 24 小時無限搭（範圍依地圖）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:56.673Z",
    "method": "autocheck+session_read"
  }
});
