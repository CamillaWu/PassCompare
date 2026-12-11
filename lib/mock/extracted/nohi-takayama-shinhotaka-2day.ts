import { PassSchema, type Pass } from "../../types/schema";

/**
 * 濃飛バス Takayama & Shin-Hotaka Two-Day Open Ticket：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nk_nohi_takayama_shinhotaka_2day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nk_nohi_takayama_shinhotaka_2day-2026-12-11T13-20-17；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const NOHI_TAKAYAMA_SHINHOTAKA_2DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_TKY_NOHI_SH2",
  "name": "高山＆新穗高 2 日",
  "category": "transport",
  "price": 4400,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Nohi Noriai Jidosha Co., Ltd.",
            "aliases": [
              "濃飛乗合自動車",
              "濃飛バス"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Shin-Hotaka Line"
            }
          ]
        },
        "certainty": "stated",
        "certaintyNote": "區間是 JR 高山站～新穗高溫泉的濃飛巴士（新穗高線，沿線平湯溫泉等站原文沒逐站列）。",
        "evidence": [
          {
            "sourceId": "nohi",
            "quote": "Good for two consecutive days of unlimited travel on buses between JR Takayama station and Shin-Hotaka Onsen. (Shin-Hotaka Line)"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "兒童（6～12 歲）¥2,200。原文沒寫從哪一天開始算（只寫連續兩天）、沒寫退款規則。價格含稅。",
    "evidence": [
      {
        "sourceId": "nohi",
        "quote": "*Two-Day Open Tickets can be purchased at Ticket Office in Takayama Nohi Bus Center."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "Ticket Office in Takayama Nohi Bus Center",
      "obtain": "physical",
      "note": "原文只寫在高山濃飛巴士中心的售票處買",
      "evidence": [
        {
          "sourceId": "nohi",
          "quote": "*Two-Day Open Tickets can be purchased at Ticket Office in Takayama Nohi Bus Center."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Economical Tickets｜濃飛乗合自動車株式会社",
    "source_url": "https://www.nouhibus.co.jp/english/ticket/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "nohi",
      "tier": "terms",
      "name": "Economical Tickets｜濃飛乗合自動車株式会社",
      "url": "https://www.nouhibus.co.jp/english/ticket/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "濃飛巴士",
  "applicableArea": {
    "cities": [
      "高山",
      "奧飛驒"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。JR 高山站～平湯溫泉～新穗高溫泉的濃飛巴士，連續 2 天無限搭。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:20:21.634Z",
    "method": "autocheck+session_read"
  }
});
