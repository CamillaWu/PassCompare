import { PassSchema, type Pass } from "../../types/schema";

/**
 * 7 Tage WIEN：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish wien_7d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-wien_7d-2026-12-08T05-47-35；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - Wiener Linien：依路線圖（Kernzone Wien）改成全線（pipeline 設定，業者只在範圍內營運）
 *   - 售價與查詢日期：2027-01-01 起的新價（舊價 25.2），維也納觀光局 wien.info 2027-01-01 的票價頁寫數位版 €26.10
 */
export const WIEN_7D: Pass = PassSchema.parse({
  "id": "pass_TRN_VIE_7D",
  "name": "7 Tage WIEN（數位票）",
  "category": "transport",
  "price": 26.1,
  "validity": {
    "type": "consecutive_days",
    "days": 7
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
          "rail",
          "bus",
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Sieben Tage freie Fahrt in der Kernzone Wien. Start frei wählbar!"
          },
          {
            "sourceId": "wl_24h",
            "quote": "Ihr Ticket gilt während der angegeben Dauer für beliebig viele Fahrten mit allen öffentlichen Verkehrsmitteln in der Kernzone Wien. Hier stehen Ihnen auch die ÖBB (z.B. Schnellbahn) und die Wiener Lokalbahnen (bis zur Station Vösendorf-Siebenhirten) zur Verfügung."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat)",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Nicht enthalten sind Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat), Flughafenbusse, Flixbus, City Airport Train, touristische Verkehre, RegioJet und Westbahn."
          }
        ]
      },
      {
        "nameInTerms": "Flughafenbusse",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Nicht enthalten sind Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat), Flughafenbusse, Flixbus, City Airport Train, touristische Verkehre, RegioJet und Westbahn."
          }
        ]
      },
      {
        "nameInTerms": "Flixbus",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Nicht enthalten sind Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat), Flughafenbusse, Flixbus, City Airport Train, touristische Verkehre, RegioJet und Westbahn."
          }
        ]
      },
      {
        "nameInTerms": "City Airport Train",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Nicht enthalten sind Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat), Flughafenbusse, Flixbus, City Airport Train, touristische Verkehre, RegioJet und Westbahn."
          }
        ]
      },
      {
        "nameInTerms": "touristische Verkehre",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Nicht enthalten sind Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat), Flughafenbusse, Flixbus, City Airport Train, touristische Verkehre, RegioJet und Westbahn."
          }
        ]
      },
      {
        "nameInTerms": "RegioJet",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Nicht enthalten sind Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat), Flughafenbusse, Flixbus, City Airport Train, touristische Verkehre, RegioJet und Westbahn."
          }
        ]
      },
      {
        "nameInTerms": "Westbahn",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "wl_7d",
            "quote": "Nicht enthalten sind Fahrten zum bzw. vom Flughafen Wien (Kernzonengrenze Schwechat), Flughafenbusse, Flixbus, City Airport Train, touristische Verkehre, RegioJet und Westbahn."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "Das Digitalticket ist personengebunden und nicht übertragbar. Das Papierticket muss vor der ersten Fahrt entwertet werden, ist übertragbar und gilt ab der Entwertung.",
    "evidence": [
      {
        "sourceId": "wl_7d",
        "quote": "Das Digitalticket gilt sieben Tage ab Startdatum bis 00:59 Uhr am achten Tag, ist personengebunden und nicht übertragbar. Das Papierticket muss vor der ersten Fahrt entwertet werden, ist übertragbar und gilt ab der Entwertung."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "WienMobil Ticketshop (Web)",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "wl_7d",
          "quote": "Digitalticket im WienMobil Ticketshop (App und Web)."
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "WienMobil Ticketshop (App)",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "wl_7d",
          "quote": "Digitalticket im WienMobil Ticketshop (App und Web)."
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "U-Bahn-Ticketautomaten",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "wl_7d",
          "quote": "Papierticket an U-Bahn-Ticketautomaten, in den Info- und Ticketstellen der Wiener Linien und im WienMobil Ticketshop."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Info- und Ticketstellen der Wiener Linien",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "wl_7d",
          "quote": "Papierticket an U-Bahn-Ticketautomaten, in den Info- und Ticketstellen der Wiener Linien und im WienMobil Ticketshop."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Wiener Linien 7 Tage Wien（德文官網，摘錄）",
    "source_url": "https://www.wienerlinien.at/de/7-tage-wien",
    "fetched_at": "2026-12-08T05:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "wl_7d",
      "tier": "terms",
      "name": "Wiener Linien 7 Tage Wien（德文官網，摘錄）",
      "url": "https://www.wienerlinien.at/de/7-tage-wien",
      "fetched_at": "2026-12-08T05:30:00Z"
    },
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
    },
    {
      "id": "wien_info_fares",
      "name": "維也納觀光局：大眾運輸票價",
      "url": "https://www.wien.info/en/travel-info/transport/tickets-361374",
      "tier": "official_other",
      "fetched_at": "2027-01-01T09:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Wiener Linien",
  "applicableArea": {
    "cities": [
      "維也納"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。維也納核心區所有大眾運輸，選定日起 7 天（到第 8 天 00:59）。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2027-01-01T09:12:10.926Z",
    "method": "autocheck+ai_verify"
  }
});
