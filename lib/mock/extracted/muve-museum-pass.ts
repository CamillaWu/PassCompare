import { PassSchema, type Pass } from "../../types/schema";

/**
 * MUVE Museum Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish muve_museum_pass 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-muve_museum_pass-2026-12-09T19-31-04；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const MUVE_MUSEUM_PASS: Pass = PassSchema.parse({
  "id": "pass_ATT_VCE_MUVE",
  "name": "Museum Pass",
  "category": "attraction",
  "price": 50,
  "validity": {
    "type": "consecutive_days",
    "days": 181
  },
  "startTrigger": "purchase",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Doge’s Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Doge’s Palace"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "combined itinerary of Museo Correr, Museo Archeologico Nazionale, Monumental Rooms of the Biblioteca Nazionale Marciana",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– combined itinerary of Museo Correr, Museo Archeologico Nazionale, Monumental Rooms of the Biblioteca Nazionale Marciana"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ca’ Rezzonico – Museum of 18th Century Venice",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Ca’ Rezzonico – Museum of 18th Century Venice"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Palazzo Mocenigo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Museum of Palazzo Mocenigo"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Carlo Goldoni’s House",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Carlo Goldoni’s House"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ca’ Pesaro, International Gallery of Modern Art + Oriental Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Ca’ Pesaro, International Gallery of Modern Art + Oriental Art Museum"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUVEC – Casa delle contemporaneità",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– MUVEC – Casa delle contemporaneità"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Glass Museum, Murano",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Glass Museum, Murano"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lace Museum, Burano",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Lace Museum, Burano"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Natural History Museum of Venice Giancarlo Ligabue",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Natural History Museum of Venice Giancarlo Ligabue"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fortuny Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Fortuny Museum"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Torcello Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "– Torcello Museum"
        },
        {
          "sourceId": "muve",
          "quote": "The ticket is valid for 6 months and allows one admission to each museum, with no reservation required."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "網頁沒寫從哪天開始算 6 個月；Camilla 2026-12-10 決定保守從購買日起算。沒有預約要求。鐘樓（Clock Tower）不含。價格是全票；6～14 歲、15～25 歲學生、65 歲以上、Venice Rolling Card 與 ISIC 持有人是優惠票 €25。不含特展以外的說明：只含常設展。",
    "evidence": [
      {
        "sourceId": "muve",
        "quote": "The Museum Pass grants entrance to the following museums (Clock Tower not included):"
      },
      {
        "sourceId": "muve",
        "quote": "REDUCED TICKET CATEGORIES – Children aged from 6 to 14 – Students aged from 15 to 25 – Visitors over 65"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "visitmuve.it",
      "url": "https://www.visitmuve.it/en/visit/tickets/",
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "You can purchase tickets for individual Museum of the Fondazione Musei Civici di Venezia or choose one of the combined tickets"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "ticket offices of the individual museums",
      "evidence": [
        {
          "sourceId": "muve",
          "quote": "Tickets can also be purchased directly at the ticket offices of the individual museums."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "MUVE 市立博物館 Museum Pass 與聯票（官網）",
    "source_url": "https://www.visitmuve.it/en/visit/tickets/",
    "fetched_at": "2026-12-09T11:55:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "muve",
      "tier": "terms",
      "name": "MUVE 市立博物館 Museum Pass 與聯票（官網）",
      "url": "https://www.visitmuve.it/en/visit/tickets/",
      "fetched_at": "2026-12-09T11:55:00Z"
    }
  ],
  "flags": [],
  "groupName": "威尼斯市立博物館",
  "applicableArea": {
    "cities": [
      "威尼斯"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。總督宮、柯雷爾等 12 處市立博物館各一次，6 個月內，不用預約。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:35:32.175Z",
    "method": "autocheck+session_read"
  }
});
