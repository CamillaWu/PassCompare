import { PassSchema, type Pass } from "../../types/schema";

/**
 * 福岡市地下鐵 1 DAY PASS：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_subway_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_subway_1day-2026-12-10T10-34-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const FUKUOKA_SUBWAY_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_FUK_SUBWAY1D",
  "name": "1 DAY PASS",
  "category": "transport",
  "price": 640,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "purchase",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "select businesses",
      "offer": {
        "kind": "other",
        "text": "出示一日券，部分店家有折扣；細節要問地鐵客服"
      },
      "evidence": [
        {
          "sourceId": "subway",
          "quote": "Showing your day pass at select businesses will qualify you for discounts. Please ask customer service for more information."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Fukuoka City Subway",
            "aliases": [
              "福岡市地下鉄",
              "福岡市交通局"
            ]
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
            "sourceId": "subway",
            "quote": "This pass can be used for unlimited travel on all Fukuoka City Subway lines for one day (Meinohama to Fukuoka Airport, Nakasu-Kawabata to Kaizuka, and Hashimoto to Hakata)."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "售票機買的票只能當天用（買來就是當天的一日券）。",
    "evidence": [
      {
        "sourceId": "subway",
        "quote": "Tickets bought at ticket machines can be used only on the date of purchase."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "ticket_machine",
      "name": "all ticket machines",
      "note": "地鐵各站售票機",
      "evidence": [
        {
          "sourceId": "subway",
          "quote": "Where to buy : Available at all ticket machines"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "1 DAY PASS｜福岡市地下鐵",
    "source_url": "https://subway.city.fukuoka.lg.jp/eng/fare/one/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "subway",
      "tier": "terms",
      "name": "1 DAY PASS｜福岡市地下鐵",
      "url": "https://subway.city.fukuoka.lg.jp/eng/fare/one/",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "福岡市地下鐵",
  "applicableArea": {
    "cities": [
      "福岡"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。福岡市地下鐵全線（空港線、箱崎線、七隈線）一日無限搭；售票機買的只能當天用。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:34:53.491Z",
    "method": "autocheck+session_read"
  }
});
