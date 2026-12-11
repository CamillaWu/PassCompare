import { PassSchema, type Pass } from "../../types/schema";

/**
 * 河口湖・西湖・本栖湖周遊巴士 2 日（Kawaguchiko･Saiko･Motosuko area 2DAYPASS）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kg_lake_bus_2d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kg_lake_bus_2d-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Fujikyu Bus｜巴士｜依範圍判斷（河口湖、西湖、鳴澤、精進湖、本栖湖地區內的一般路線巴
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const KAWAGUCHIKO_LAKE_BUS_2D: Pass = PassSchema.parse({
  "id": "pass_TRN_KGC_LAKEBUS2",
  "name": "2 日",
  "category": "transport",
  "price": 2000,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Fujikyu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Kawaguchiko Sightseeing Bus (Red-Line)"
            },
            {
              "nameInTerms": "Saiko Sightseeing Bus (Green-Line)"
            },
            {
              "nameInTerms": "Narusawa/Shojiko/Motosuko Sightseeing Bus (Blue-Line)"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fujibus",
            "quote": "Kawaguchiko Sightseeing Bus (Red-Line) Saiko Sightseeing Bus (Green-Line) Narusawa/Shojiko/Motosuko Sightseeing Bus (Blue-Line)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "河口湖、西湖、鳴澤、精進湖、本栖湖地區內的一般路線巴士；原文沒列路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫 general lines that operate in this ticket applied area",
        "evidence": [
          {
            "sourceId": "fujibus",
            "quote": "* You can also ride on general lines that operate in this ticket applied area."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card",
      "mobile_pay"
    ],
    "note": "兒童價 ¥1,000。只賣手機版（要用 App 買、用），可用信用卡或行動支付。同頁另有1 日券（¥1,500）。",
    "evidence": [
      {
        "sourceId": "fujibus",
        "quote": "You can use credit card or cashless payment to purchase tickets."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Jorudan Mobile Tickets（Japan Transit Planner App）",
      "obtain": "digital",
      "deviceRestriction": "要用 App 購買與使用",
      "note": "頁面由乘換案內 Jorudan 營運，不是富士急巴士自己的網站",
      "evidence": [
        {
          "sourceId": "fujibus",
          "quote": "You need an app to buy and use tickets"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Fujikyu Bus Kawaguchiko･Saiko･Motosuko area PASS｜Jorudan Mobile Tickets",
    "source_url": "https://ticket.jorudan.co.jp/fujikyubus/ksm-2d/en",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "fujibus",
      "tier": "terms",
      "name": "Fujikyu Bus Kawaguchiko･Saiko･Motosuko area PASS｜Jorudan Mobile Tickets",
      "url": "https://ticket.jorudan.co.jp/fujikyubus/ksm-2d/en",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "河口湖・西湖・本栖湖周遊巴士",
  "applicableArea": {
    "cities": [
      "河口湖"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。河口湖、西湖、鳴澤、精進湖、本栖湖地區的富士急巴士連續 2 天；手機票。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:39.000Z",
    "method": "autocheck+session_read"
  }
});
