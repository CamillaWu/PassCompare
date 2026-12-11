import { PassSchema, type Pass } from "../../types/schema";

/**
 * Common One-day Ticket for Tokyo Metro & Toei Subway：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_metro_toei_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_metro_toei_1day-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const TOKYO_METRO_TOEI_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_TYO_COMMON1D",
  "name": "1 日",
  "category": "transport",
  "price": 1100,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Metro"
          },
          {
            "nameInTerms": "Toei Subway"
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
            "quote": "All Tokyo Metro and Toei Subway lines"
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
      "note": "沒用過、還沒過期的票可在原購買處退，手續費 ¥220",
      "evidence": [
        {
          "sourceId": "metro",
          "quote": "Tickets can be refunded at the location from which they were purchased, provided that they are presented before they have been used and within their validity period. This will incur a handling fee of 220 yen."
        }
      ]
    },
    "note": "事先買的票是「購買後 6 個月內任選一天」；當天買的只限購買當天。同頁另有 IC 版（PASMO），價格相同。",
    "evidence": [
      {
        "sourceId": "metro",
        "quote": "Valid for the day of purchase"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "Toei Subway station offices (advance)",
      "obtain": "physical",
      "note": "事先買：都營地下鐵各站窗口（押上、目黑、白金台、白金高輪、新宿線新宿站除外）",
      "evidence": [
        {
          "sourceId": "metro",
          "quote": "Toei Subway: Offices at all Toei Subway stations (except Oshiage Station, Meguro Station, Shirokanedai Station, Shirokane-Takanawa Station, and Shinjuku Station on the Shinjuku Line)"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "Ticket machines at Tokyo Metro stations and Toei Subway stations",
      "obtain": "physical",
      "note": "當天票",
      "evidence": [
        {
          "sourceId": "metro",
          "quote": "Ticket machines at Tokyo Metro stations and Toei Subway stations"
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
  "groupName": "東京 Metro・都營地下鐵共通一日券",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。東京 Metro 與都營地下鐵全線，使用當天到末班車無限搭。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:36.000Z",
    "method": "autocheck+session_read"
  }
});
