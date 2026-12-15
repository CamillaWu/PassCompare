import { PassSchema, type Pass } from "../../types/schema";

/**
 * Amsterdam Travel Ticket 2 days：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ams_travel_ticket_2d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ams_travel_ticket_2d-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const AMSTERDAM_TRAVEL_TICKET_2D: Pass = PassSchema.parse({
  "id": "pass_TRN_AMS_ATT2",
  "name": "2 日",
  "category": "transport",
  "price": 28.5,
  "validity": {
    "type": "calendar_days",
    "days": 2
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "GVB"
          }
        ],
        "modes": [
          "tram",
          "subway",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "gt",
            "quote": "the ticket offers unlimited access to all trams, buses, night buses, and metros of GVB"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "NS"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Schiphol",
              "aliases": [
                "Schiphol Airport",
                "Amsterdam Airport Schiphol",
                "Luchthaven Schiphol"
              ]
            },
            {
              "nameInTerms": "Amsterdam",
              "aliases": [
                "Amsterdam Centraal",
                "Amsterdam Zuid",
                "Amsterdam Sloterdijk",
                "Amsterdam Lelylaan",
                "Amsterdam RAI",
                "Amsterdam Amstel",
                "Amsterdam Muiderpoort",
                "Amsterdam Bijlmer ArenA",
                "Amsterdam Science Park",
                "Amsterdam Holendrecht",
                "Amsterdam Duivendrecht"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "gt",
            "quote": "valid for unlimited travel by train (NS)"
          },
          {
            "sourceId": "gt",
            "quote": "The Amsterdam Travel Ticket is valid for unlimited travel by train (NS), the Amsterdam Airport Express bus 397, and the Niteliner N97 (Connexxion) between Schiphol and Amsterdam."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Connexxion"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Amsterdam Airport Express bus 397"
            },
            {
              "nameInTerms": "Niteliner N97"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "gt",
            "quote": "the Amsterdam Airport Express bus 397, and the Niteliner N97 (Connexxion) between Schiphol and Amsterdam"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "價格用 2027 年（2027-01-01 起）€28.50（2026 年是 €27.00）。一天是 00:00 到隔天 04:00；第一次刷卡進站才開始算，搭乘時每次都要進出站刷卡（連換業者也要）。這張只含 GVB 全線與 Schiphol 往返阿姆斯特丹的 NS 火車、機場快線 397、夜間 N97；要去 Volendam、Zaanse Schans、Haarlem 要買 Amsterdam & Region Travel Ticket。買到的是 OV-chipkaart（或兌換券換卡）。",
    "evidence": [
      {
        "sourceId": "gt",
        "quote": "With your OV-chipkaart, you always check in at the beginning and check out at the end of your journey."
      },
      {
        "sourceId": "gt",
        "quote": "Are you buying the ticket directly at a machine or counter? Then you will receive an OV-chipkaart immediately upon purchasing the Amsterdam Travel Ticket."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Tiqets (online)",
      "obtain": "exchange_required",
      "note": "買到的是兌換券（voucher），要在售票機或櫃台掃條碼換 OV-chipkaart",
      "evidence": [
        {
          "sourceId": "gt",
          "quote": "Tiqets (online)"
        },
        {
          "sourceId": "gt",
          "quote": "Then pick up your OV-chipkaart at a ticket machine"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "I Amsterdam Visitor Centre, Amsterdam Schiphol Airport",
      "obtain": "exchange_required",
      "note": "賣兌換券，要在售票機或櫃台換 OV-chipkaart",
      "evidence": [
        {
          "sourceId": "gt",
          "quote": "I Amsterdam Visitor Centre, Amsterdam Schiphol Airport"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "NS Tickets & Service Schiphol",
      "obtain": "physical",
      "note": "現場買直接拿到 OV-chipkaart",
      "evidence": [
        {
          "sourceId": "gt",
          "quote": "NS Tickets & Service Schiphol"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "GVB Sales and recharge machine",
      "obtain": "physical",
      "note": "地點在 GVB app 查",
      "evidence": [
        {
          "sourceId": "gt",
          "quote": "GVB Sales and recharge machine (locations can be found in the GVB app)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "GVB Service point",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "gt",
          "quote": "GVB Service point"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "GVB Service & Tickets",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "gt",
          "quote": "GVB Service & Tickets"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Amsterdam Travel Ticket、Amsterdam & Region Travel Ticket 產品頁｜GVB",
    "source_url": "https://gvb.nl/en/travel-products/tourists/amsterdam-travel-ticket",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "gt",
      "tier": "terms",
      "name": "Amsterdam Travel Ticket、Amsterdam & Region Travel Ticket 產品頁｜GVB",
      "url": "https://gvb.nl/en/travel-products/tourists/amsterdam-travel-ticket",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "gp",
      "tier": "terms",
      "name": "GVB prices（含 Amsterdam & Region Travel Ticket 使用規則）｜GVB、I amsterdam",
      "url": "https://gvb.nl/en/prices",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Amsterdam Travel Ticket",
  "applicableArea": {
    "cities": [
      "阿姆斯特丹"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。GVB 全線＋NS 火車 Schiphol 機場往返市區＋Connexxion 機場巴士，2 個日曆日（到隔天 04:00）。2027 價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:31:31.034Z",
    "method": "autocheck+session_read"
  }
});
