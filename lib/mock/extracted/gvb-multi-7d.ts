import { PassSchema, type Pass } from "../../types/schema";

/**
 * GVB Multi-day ticket 7 days (168 hours)：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ams_gvb_multi_7d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ams_gvb_multi_7d-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const GVB_MULTI_7D: Pass = PassSchema.parse({
  "id": "pass_TRN_AMS_GVB7",
  "name": "7 日（168 小時）",
  "category": "transport",
  "price": 45.5,
  "validity": {
    "type": "continuous_hours",
    "hours": 168
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "GVB"
          }
        ],
        "modes": [
          "tram",
          "subway",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "gd",
            "quote": "With all GVB trams, (night) buses and metros in Amsterdam, Diemen, Duivendrecht, Amstelveen, Uithoorn, Schiphol and Weesp."
          },
          {
            "sourceId": "gd",
            "quote": "Travel unlimitedly on all GVB trams, buses and metros, day and night"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "價格用 2027 年（2027-01-01 起）€45.50（2026 年較便宜）。兒童（4～11 歲）要另外加買 GVB Day ticket child（€5.00、24 小時）。原文只寫「7 days (168 hours)」，沒寫從何時開始算（沒猜）。條碼電子票只有 2～5 日票、售票機只賣 2～4 日票，所以 7 日票只能用 QR 碼（Distribution）、Wallet 或紙本票買。渡輪原文沒列，沒算。",
    "evidence": [
      {
        "sourceId": "gd",
        "quote": "We apply a lower rate for children aged 4 through 11."
      },
      {
        "sourceId": "gd",
        "quote": "Please note, only available for the 2 to 5 day GVB Multi-day ticket."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_app",
      "name": "GVB app（條碼電子票）",
      "obtain": "digital",
      "note": "條碼電子票只有 2～5 日票；也可加進 Apple／Google Wallet",
      "evidence": [
        {
          "sourceId": "gd",
          "quote": "Barcode ticket via the GVB app"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "GVB Ticket Vending machine",
      "obtain": "physical",
      "note": "售票機只賣 2～4 日票",
      "evidence": [
        {
          "sourceId": "gd",
          "quote": "GVB Ticket Vending machine (find a location in the GVB app)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "GVB service points (such as Primera)",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "gd",
          "quote": "GVB service points (such as Primera)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "GVB Service & Tickets",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "gd",
          "quote": "GVB Service & Tickets"
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "gvb.nl",
      "url": "https://www.gvb.nl/en/travel-products/gvb-multi-day-ticket",
      "evidence": [
        {
          "sourceId": "gd",
          "quote": "Buy a GVB Multi-Day ticket (2 - 7 days) using the button and add it to your Wallet."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "GVB Day ticket、GVB Multi-day ticket 產品頁｜GVB",
    "source_url": "https://www.gvb.nl/en/travel-products/hour-and-day-tickets/gvb-day-ticket",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "gd",
      "tier": "terms",
      "name": "GVB Day ticket、GVB Multi-day ticket 產品頁｜GVB",
      "url": "https://www.gvb.nl/en/travel-products/hour-and-day-tickets/gvb-day-ticket",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "gp",
      "tier": "terms",
      "name": "GVB prices（含 Amsterdam & Region Travel Ticket 使用規則）｜GVB、I amsterdam",
      "url": "https://gvb.nl/en/prices",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "GVB 交通票",
  "applicableArea": {
    "cities": [
      "阿姆斯特丹"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。GVB 電車、公車（含夜間）、地鐵不限次數，168 小時。2027 價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T18:59:51.214Z",
    "method": "autocheck+session_read"
  }
});
