import { PassSchema, type Pass } from "../../types/schema";

/**
 * 近鐵 KINTETSU RAIL PASS 5day：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kintetsu_5day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kintetsu_5day-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KINTETSU_RAIL_PASS_5DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_KSI_KRP5",
  "name": "5day",
  "category": "transport",
  "price": 4900,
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
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。近鐵全線（到伊勢、名古屋）連續 5 天；特急要另買特急券。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:27.173Z",
    "method": "autocheck+session_read"
  }
});
