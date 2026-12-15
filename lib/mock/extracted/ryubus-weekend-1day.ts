import { PassSchema, type Pass } from "../../types/schema";

/**
 * 那覇バス・琉球バス交通 土日祝1日限定フリー乗車券：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish oki_ryubus_weekend1 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-oki_ryubus_weekend1-2026-12-09T19-19-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：沖縄バス｜巴士｜依範圍判斷（只限琉球バス交通與沖縄バス「共同運行」的路線；頁面沒列出是哪些路線
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const RYUBUS_WEEKEND_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_OKA_WKND1",
  "name": "土日祝1日限定フリー乗車券",
  "category": "transport",
  "price": 2520,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "usableOn": {
    "weekdays": [
      0,
      6
    ],
    "holidays": true
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "那覇バス",
            "aliases": [
              "那覇バス株式会社"
            ]
          },
          {
            "nameInTerms": "琉球バス交通",
            "aliases": [
              "琉球バス"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "naha",
            "quote": "土曜・日曜・祝祭日に限り那覇バスと琉球バス交通の路線バスが1日乗り放題になります。琉球バス交通と沖縄バスの共同運行路線では沖縄バスの路線バスでもご利用いただけます。高速バスはご利用になれませんのでご注意ください。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "沖縄バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "只限琉球バス交通與沖縄バス「共同運行」的路線；頁面沒列出是哪些路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「共同運行路線」，沒列出路線",
        "evidence": [
          {
            "sourceId": "naha",
            "quote": "琉球バス交通と沖縄バスの共同運行路線では沖縄バスの路線バスでもご利用いただけます。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "高速バス",
        "kind": "not_covered",
        "note": "高速巴士不能搭",
        "evidence": [
          {
            "sourceId": "naha",
            "quote": "那覇バスの全線で那覇市内区間が1日乗り放題になります。高速バスはご利用になれませんのでご注意ください。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "「1日」是日曆日還是 24 小時，頁面沒寫（這裡先填日曆日）。兒童價是大人的一半。只有週六、週日、國定假日能用；販売窓口比其他兩張票多（那覇バス 7 處、琉球バス交通 8 處，見原文）。",
    "evidence": [
      {
        "sourceId": "naha",
        "quote": "お得な乗車券をご用意しています。アプリや那覇バス、琉球バス交通の販売窓口でお買い求めください。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "那覇バス・琉球バス交通の販売窓口（営業所など）",
      "note": "各票列出的販売窓口不同（見原文）",
      "evidence": [
        {
          "sourceId": "naha",
          "quote": "お得な乗車券をご用意しています。アプリや那覇バス、琉球バス交通の販売窓口でお買い求めください。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "お得な乗車券｜琉球バス交通・那覇バス",
    "source_url": "https://daiichibus.co.jp/scheduled-bus/service/#discount",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "naha",
      "tier": "terms",
      "name": "お得な乗車券｜琉球バス交通・那覇バス",
      "url": "https://daiichibus.co.jp/scheduled-bus/service/#discount",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "那覇バス・琉球バス交通",
  "applicableArea": {
    "cities": [
      "那霸",
      "中部",
      "北部"
    ],
    "region": "沖繩"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。週六日與假日，那霸巴士、琉球巴士交通全線一天無限搭；跟沖繩巴士共同運行的路線官網沒列，當不確定。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:33.989Z",
    "method": "autocheck+session_read"
  }
});
