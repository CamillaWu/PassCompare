import { PassSchema, type Pass } from "../../types/schema";

/**
 * Fujikyu Rail & Bus Pass 2 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kg_fujikyu_rail_bus_2d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kg_fujikyu_rail_bus_2d-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Fujikyu Bus｜巴士｜依範圍判斷（富士五湖地區的一般路線巴士；原文沒列路線）｜沒寫清楚
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const FUJIKYU_RAIL_BUS_2D: Pass = PassSchema.parse({
  "id": "pass_TRN_KGC_RAILBUS2",
  "name": "2 日",
  "category": "transport",
  "price": 4700,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "special facilities",
      "offer": {
        "kind": "other",
        "text": "特定設施有折扣"
      },
      "note": "原文沒列店家",
      "evidence": [
        {
          "sourceId": "fujikyurb",
          "quote": "It is a convenient and economical ticket that can be purchased at any time, is cashless, and includes discounts at special facilities."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Fujikyuko"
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
            "sourceId": "fujikyurb",
            "quote": "Unlimited rides for 2 days on all Fujikyuko lines and buses in the Mt. Fuji / Fuji Five Lakes area."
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
            },
            {
              "nameInTerms": "Fujiyoshida/Oshino/Lake Yamanaka Tour Bus Fujikko-go"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fujikyurb",
            "quote": "◎Kawaguchiko Sightseeing Bus (Red-Line) ◎Saiko Sightseeing Bus (Green-Line) ◎Narusawa/Shojiko/Motosuko Sightseeing Bus (Blue-Line) ◎Fujiyoshida/Oshino/Lake Yamanaka Tour Bus Fujikko-go"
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
          "note": "富士五湖地區的一般路線巴士；原文沒列路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫 General route buses in the Fuji Five Lakes area",
        "evidence": [
          {
            "sourceId": "fujikyurb",
            "quote": "◎General route buses in the Fuji Five Lakes area"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Highway Bus, Fujiyoshida City Community Bus (Town Sneaker), Umagaeshi Bus, and Mt.Fuji Climbing Bus",
        "kind": "not_covered",
        "note": "高速巴士、富士吉田市社區巴士、馬返巴士、富士山登山巴士（河口湖站／富士山站往富士昴線五合目）不能搭",
        "evidence": [
          {
            "sourceId": "fujikyurb",
            "quote": "*Highway Bus, Fujiyoshida City Community Bus (Town Sneaker), Umagaeshi Bus, and Mt.Fuji Climbing Bus (Mt.Fuji Station/Kawaguchiko Station-Fuji Subaru Line 5th Station) cannot be boarded."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "只賣手機版（要用 App 買、用）。兒童價 ¥2,360。",
    "evidence": [
      {
        "sourceId": "fujikyurb",
        "quote": "You need an app to buy and use tickets"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Jorudan Mobile Tickets（Japan Transit Planner App）",
      "obtain": "digital",
      "deviceRestriction": "要用 App 購買與使用",
      "note": "頁面由乘換案內 Jorudan 營運，不是富士急自己的網站",
      "evidence": [
        {
          "sourceId": "fujikyurb",
          "quote": "You need an app to buy and use tickets"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Fujikyu Rail & Bus Pass｜Jorudan Mobile Tickets",
    "source_url": "https://ticket.jorudan.co.jp/fujikyu-railway/rbp-2d/en/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "fujikyurb",
      "tier": "terms",
      "name": "Fujikyu Rail & Bus Pass｜Jorudan Mobile Tickets",
      "url": "https://ticket.jorudan.co.jp/fujikyu-railway/rbp-2d/en/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "富士急 Rail & Bus Pass",
  "applicableArea": {
    "cities": [
      "河口湖"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。富士急電車全線、指定路線巴士與富士五湖一般路線巴士，連續 2 天；不含高速巴士、登山巴士；手機票。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:38.000Z",
    "method": "autocheck+session_read"
  }
});
