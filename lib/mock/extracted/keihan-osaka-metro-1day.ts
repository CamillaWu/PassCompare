import { PassSchema, type Pass } from "../../types/schema";

/**
 * 京阪 KYOTO-OSAKA SIGHTSEEING PASS 1day（Osaka Metro 版）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kh_osaka_metro 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kh_osaka_metro-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Osaka City Bus｜巴士｜全線｜沒寫清楚：原文只寫「Some routes are 
 */
export const KEIHAN_OSAKA_METRO_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_KSI_KHOM1",
  "name": "1day（Osaka Metro 版）",
  "category": "transport",
  "price": 2160,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-04-30"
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
          "sourceId": "khosaka",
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
            "nameInTerms": "Keihan Electric Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Keihan Main Line"
            },
            {
              "nameInTerms": "Uji Line"
            },
            {
              "nameInTerms": "Katano Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "khosaka",
            "quote": "Keihan Main Line (Otsu Line not included), Uji Line,\nKatano Line, Iwashimizu-hachimangu-sando-cable Line,"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Keihan Electric Railway"
          }
        ],
        "modes": [
          "ropeway"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Iwashimizu-hachimangu-sando-cable Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "khosaka",
            "quote": "Katano Line, Iwashimizu-hachimangu-sando-cable Line,"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Osaka Metro"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "khosaka",
            "quote": "Osaka Metro, Osaka City Bus (Some routes are excluded)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Osaka City Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「Some routes are excluded」，沒列哪些路線不能搭（Enjoy Eco Card 頁面寫宜家鶴濱等特定路線除外，但那是另一張票）。",
        "evidence": [
          {
            "sourceId": "khosaka",
            "quote": "Osaka Metro, Osaka City Bus (Some routes are excluded)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Otsu Line",
        "kind": "not_covered",
        "note": "京阪大津線不能搭",
        "evidence": [
          {
            "sourceId": "khosaka",
            "quote": "Keihan Main Line (Otsu Line not included)"
          }
        ]
      },
      {
        "nameInTerms": "Osaka City Bus",
        "kind": "not_covered",
        "note": "部分大阪市巴士路線除外，原文沒列哪些",
        "evidence": [
          {
            "sourceId": "khosaka",
            "quote": "Osaka Metro, Osaka City Bus (Some routes are excluded)"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "原文沒寫資格限制（京阪頁面說是給訪日旅客的票）"
    },
    "activationDeadline": {
      "monthsAfterPurchase": 3,
      "latestStartDate": "2027-04-30"
    },
    "note": "販售期間 2026-04-01 至 2027-03-31；可選日期購買；從購買日起 3 個月內、且在效期內使用；請在使用當天凌晨 3:00 以後開始用。",
    "evidence": [
      {
        "sourceId": "khosaka",
        "quote": "Sales period\nApril 1, 2026 to March 31, 2027"
      },
      {
        "sourceId": "khosaka",
        "quote": "*Limited to within three months from the date of purchase, within the period of validity"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "[Digital Ticket] KYOTO-OSAKA SIGHTSEEING PASS (Osaka Metro Version)",
      "obtain": "digital",
      "note": "在連結的網站購買數位票，用 QR 碼過自動剪票口",
      "evidence": [
        {
          "sourceId": "khosaka",
          "quote": "You can purchase a digital ticket at the linked website and scan it at a QR-code-enabled automatic ticket gate."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro)｜Keihan Electric Railway",
    "source_url": "https://www.keihan.co.jp/travel/en/trains/passes-for-visitors-to-japan/osaka-subway.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "khosaka",
      "tier": "terms",
      "name": "KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro)｜Keihan Electric Railway",
      "url": "https://www.keihan.co.jp/travel/en/trains/passes-for-visitors-to-japan/osaka-subway.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "京阪 KYOTO-OSAKA SIGHTSEEING PASS",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。京阪本線、宇治線、交野線加大阪地鐵、市營巴士一天無限搭。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:25.661Z",
    "method": "autocheck+session_read"
  }
});
