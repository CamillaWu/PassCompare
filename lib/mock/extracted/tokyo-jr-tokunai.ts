import { PassSchema, type Pass } from "../../types/schema";

/**
 * Tokyo Metropolitan District Pass (Tokunai Pass)：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_jr_tokunai 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_jr_tokunai-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR EAST｜鐵路｜依範圍判斷（東京都中心 23 區內的 JR 東日本普通列車（含快速）普通
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const TOKYO_JR_TOKUNAI: Pass = PassSchema.parse({
  "id": "pass_RAIL_TYO_TOKUNAI",
  "name": "1 日",
  "category": "transport",
  "price": 870,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR EAST",
            "aliases": [
              "JR東日本",
              "東日本旅客鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "東京都中心 23 區內的 JR 東日本普通列車（含快速）普通車自由席；原文沒列車站"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「23 區內」，沒列路線或車站",
        "evidence": [
          {
            "sourceId": "tokunai",
            "quote": "unlimited hop on hop off travel using non-reserved seats in ordinary cars of ordinary trains (including rapid trains) in the 23 wards of central Tokyo"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseChannels": [
    {
      "kind": "ticket_machine",
      "name": "JR EAST reserved seat ticket vending machines in the usage area",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "tokunai",
          "quote": "JR EAST reserved seat ticket vending machines in the usage area"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tokyo Metropolitan District Pass (Tokunai Pass)｜JR-EAST",
    "source_url": "https://www.jreast.co.jp/en/multi/pass/tokunai_pass.html",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tokunai",
      "tier": "terms",
      "name": "Tokyo Metropolitan District Pass (Tokunai Pass)｜JR-EAST",
      "url": "https://www.jreast.co.jp/en/multi/pass/tokunai_pass.html",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 都區內 Pass",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。東京 23 區內 JR 東日本普通、快速列車自由席，當天無限搭；原文沒列站。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:37.000Z",
    "method": "autocheck+session_read"
  }
});
