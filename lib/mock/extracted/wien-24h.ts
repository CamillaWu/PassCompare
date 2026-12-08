import { PassSchema, type Pass } from "../../types/schema";

/**
 * 24 Stunden WIEN：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish wien_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-wien_24h-2026-12-08T06-19-29；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：Wiener Linien｜地鐵、路面電車、巴士｜依範圍判斷（Kernzone Wien）｜寫
 *   - 標不確定：業者：Wiener Lokalbahnen｜鐵路、路面電車｜車站清單 1 站（不完整）：Vösend
 *   - 不加（只有第 2 次、沒確認）：業者：Wiener Linien｜地鐵、鐵路、巴士、路面電車｜依範圍判斷（Kernzone Wien
 */
export const WIEN_24H: Pass = PassSchema.parse({
  "id": "pass_TRN_VIE_24H",
  "name": "24 Stunden WIEN（數位票）",
  "category": "transport",
  "price": 9.7,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Wiener Linien"
          }
        ],
        "modes": [
          "subway",
          "tram",
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "Kernzone Wien"
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：wl_24h 載明在維也納核心區內適用於所有大眾運輸工具「allen öffentlichen Verkehrsmitteln in der Kernzone Wien」，包含地鐵、路面電車與巴士。",
        "evidence": [
          {
            "sourceId": "wl_24h",
            "quote": "Ihr Ticket gilt während der angegeben Dauer für beliebig viele Fahrten mit allen öffentlichen Verkehrsmitteln in der Kernzone Wien."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "ÖBB"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "Kernzone Wien"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "wl_24h",
            "quote": "Hier stehen Ihnen auch die ÖBB (z.B. Schnellbahn) und die Wiener Lokalbahnen (bis zur Station Vösendorf-Siebenhirten) zur Verfügung."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Wiener Lokalbahnen"
          }
        ],
        "modes": [
          "rail",
          "tram"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Vösendorf-Siebenhirten"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：wl_24h 明確說明 Wiener Lokalbahnen 可搭乘至 Vösendorf-Siebenhirten 站為止（bis zur Station Vösendorf-Siebenhirten）。",
        "evidence": [
          {
            "sourceId": "wl_24h",
            "quote": "Hier stehen Ihnen auch die ÖBB (z.B. Schnellbahn) und die Wiener Lokalbahnen (bis zur Station Vösendorf-Siebenhirten) zur Verfügung."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "紙本票規則：若持紙本票，須於首次乘車前打票（entwerten），自打票起算有效24小時。數位票規則：於 WienMobil Ticketshop 或 WienMobil App 購買的數位票為記名票，僅限本人使用且不可轉讓，搭乘時須出示附照片的官方身分證明文件。",
    "evidence": [
      {
        "sourceId": "wl_24h",
        "quote": "Wenn Sie ein Papier-Ticket haben, müssen Sie es vor der ersten Fahrt entwerten. Ab der Entwertung gilt es dann 24 Stunden lang."
      },
      {
        "sourceId": "wl_24h",
        "quote": "Digitale Tickets, die im WienMobil Ticketshop oder in der WienMobil App gekauft werden, sind auf eine Person ausgestellt und nur in Verbindung mit einem auf den Fahrgast lautenden behördlichen Lichtbildausweis gültig. Sie sind also nicht übertragbar."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "WienMobil Ticketshop",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "wl_24h",
          "quote": "im WienMobil Ticketshop"
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "WienMobil App",
      "obtain": "digital",
      "note": "Anzeige in der App, Ausdruck nicht möglich",
      "evidence": [
        {
          "sourceId": "wl_24h",
          "quote": "und in der WienMobil App (Anzeige in der App, Ausdruck nicht möglich)"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Wiener Linien 24 Stunden Wien（德文官網，逐字）",
    "source_url": "https://www.wienerlinien.at/de/24-stunden-wien",
    "fetched_at": "2026-12-08T05:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "wl_24h",
      "tier": "terms",
      "name": "Wiener Linien 24 Stunden Wien（德文官網，逐字）",
      "url": "https://www.wienerlinien.at/de/24-stunden-wien",
      "fetched_at": "2026-12-08T05:30:00Z"
    },
    {
      "id": "wl_fares_2026",
      "tier": "official_other",
      "name": "Wiener Linien 2026 新票價（官方新聞，摘錄）",
      "url": "https://www.wienerlinien.at/web/wl-en/news/new-fare-structure-from-1-january-2026",
      "fetched_at": "2026-12-08T05:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Wiener Linien",
  "applicableArea": {
    "cities": [
      "維也納"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。維也納核心區所有大眾運輸（含 ÖBB 市郊火車），開始後 24 小時。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T06:33:49.110Z",
    "method": "autocheck+ai_verify"
  }
});
