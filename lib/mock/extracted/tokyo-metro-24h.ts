import { PassSchema, type Pass } from "../../types/schema";

/**
 * Tokyo Metro 24-hour Ticket：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_metro_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_metro_24h-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const TOKYO_METRO_24H: Pass = PassSchema.parse({
  "id": "pass_TRN_TYO_METRO24",
  "name": "24 小時",
  "category": "transport",
  "price": 700,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Metro"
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
            "sourceId": "metro",
            "quote": "All Tokyo Metro lines"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 6
    },
    "refund": {
      "kind": "refundable",
      "note": "沒用過、還沒過期的票可退，手續費 ¥220；用信用卡買的只能在 Tokyo Metro 定期券販售處退",
      "evidence": [
        {
          "sourceId": "metro",
          "quote": "Refunds are available for unused tickets that have yet to expire. Refunds will incur a 220 yen handling fee."
        }
      ]
    },
    "note": "這裡讀的是第一種（事先買或當天買、第一次使用起 24 小時）。事先買的要在購買後 6 個月內開始用；當天買的必須當天開始用，沒用就失效。同頁另有 IC 版（PASMO，從購買起算 24 小時）與 QR 版，價格相同，沒另外讀。",
    "evidence": [
      {
        "sourceId": "metro",
        "quote": "Valid for 24 hours after first use on the day of purchase(Please be aware that the ticket will become invalid if not used on the day of purchase.)"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Online Store",
      "note": "事先買的票只能在官網商店買",
      "evidence": [
        {
          "sourceId": "metro",
          "quote": "Advance tickets are only available via the online store."
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "Ticket machines at all Tokyo Metro Stations",
      "obtain": "physical",
      "note": "當天票",
      "evidence": [
        {
          "sourceId": "metro",
          "quote": "Ticket machines at all Tokyo Metro Stations"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "1-Day Open Tickets｜Tokyo Metro",
    "source_url": "https://www.tokyometro.jp/en/ticket/1day/index.html",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "metro",
      "tier": "terms",
      "name": "1-Day Open Tickets｜Tokyo Metro",
      "url": "https://www.tokyometro.jp/en/ticket/1day/index.html",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "東京 Metro 24 小時券",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。只含東京 Metro 9 條線（不含都營），第一次過閘門起 24 小時無限搭。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:36.000Z",
    "method": "autocheck+session_read"
  }
});
