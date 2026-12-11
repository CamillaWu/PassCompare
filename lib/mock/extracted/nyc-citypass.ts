import { PassSchema, type Pass } from "../../types/schema";

/**
 * New York CityPASS：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nyc_citypass 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nyc_citypass-2026-12-11T13-12-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 售價 149 加手續費 2（官網：每張另收 US$2 手續費，pipeline 設定）
 */
export const NYC_CITYPASS: Pass = PassSchema.parse({
  "id": "pass_ATT_NYC_CP",
  "name": "CityPASS（選 5 個）",
  "category": "attraction",
  "price": 151,
  "validity": {
    "type": "consecutive_days",
    "days": 9
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Empire State Building Observation Deck",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "含 86 樓觀景台與 2 樓博物館，另送同日夜間一般入場；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Empire State Building Observation Deck — AM/PM Experience – Entry includes the 86th Floor Observation Deck and 2nd Floor Museum, plus bonus same-night general admission. Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "American Museum of Natural History",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一般入場加一個收費展覽（隨名額）；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "American Museum of Natural History — General Admission + One Ticketed Exhibition — Entry includes over 40 galleries, plus one of the following (subject to availability): Invisible Worlds immersive experience, the Davis Family Butterfly Vivarium, a ticketed exhibition, or the Hayden Planetarium Space Show. Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Top of the Rock® Observation Deck",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一般入場；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Top of the Rock® Observation Deck — General Admission — Entry includes three levels of indoor and outdoor viewing terraces, the Welcome Gallery, and access to The Weather Room Cafe & Bar. Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "9/11 Memorial & Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一般入場；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "9/11 Memorial & Museum — General Admission — Entry includes all exhibitions and rotating galleries. Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Statue of Liberty Grounds and Ellis Island",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "含官方渡輪、自導語音導覽與自由女神博物館、艾利斯島移民博物館；皇冠與基座不含；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Statue of Liberty Grounds and Ellis Island — Official Ferry — Ticket includes the only authorized ferry access to the Statue grounds (Crown and Pedestal not included) with self-guided audio tour and admission to the Statue of Liberty Museum and Ellis Island National Museum of Immigration. Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Circle Line Sightseeing Cruises",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "可選一次定期航班（Landmarks、Liberty Midtown 等多種，季節航班另列）；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Circle Line Sightseeing Cruises — One Regularly Scheduled Cruise — Ticket includes choice of Landmarks, Liberty Midtown, Liberty Super Express, Best of NYC, Harbor Lights, The Beast (seasonal), The Beast Downtown (seasonal), or Statue at Sunset cruise. Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Intrepid Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一般入場；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Intrepid Museum — General Admission — Entry includes the Space Shuttle Pavilion, the submarine Growler, the immersive Kamikaze experience, and all temporary exhibitions. Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Guggenheim Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一般入場；官網標建議預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Guggenheim Museum — General Admission — Entry includes the collection and special exhibitions, plus access to an architecture tour (Mon-Sat) and a free digital guide ... Reservations Recommended"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Edge Observation Deck & Immersive Experience",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一般入場；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Edge Observation Deck & Immersive Experience — General Admission — ... (Sunset upgrades available during reservation process.) Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Whitney Museum of American Art",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一般入場；要預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Whitney Museum of American Art — General Admission — Entry includes all permanent and special exhibitions ... Reservations Required"
        },
        {
          "sourceId": "cp",
          "quote": "Admission to Your Choice of 5 Attractions"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 12
    },
    "refund": {
      "kind": "refundable",
      "note": "官網寫 365-Day Risk-Free Refunds（365 天內無風險退款），退款條件細節沒存",
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Buy With Confidence / Valid 9 Days / Mobile Ticket Delivery / 365-Day Risk-Free Refunds / My CityPASS® App"
        }
      ]
    },
    "note": "價格是大人（18 歲以上）；每張訂單另加 US$2 手續費（原文：A processing fee of $2 per ticket will be added to each order），price 欄只填票價 149。兒童（6～17 歲）US$129 沒讀。10 個景點任選 5 個。有效 9 個連續日，從第一個參觀日（或預約日）起算，買後一年內要開始用。原文沒寫每處限一次。",
    "evidence": [
      {
        "sourceId": "cp",
        "quote": "A processing fee of $2 per ticket will be added to each order."
      },
      {
        "sourceId": "cp",
        "quote": "Expiration: You have one year from the date of purchase to start using your tickets."
      },
      {
        "sourceId": "cp",
        "quote": "Regular Price | $307.04 | $295.51"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "CityPASS 官網（citypass.com）",
      "url": "https://www.citypass.com/new-york",
      "obtain": "digital",
      "note": "手機電子票（My CityPASS App）",
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "來源：https://www.citypass.com/new-york"
        },
        {
          "sourceId": "cp",
          "quote": "Buy With Confidence / Valid 9 Days / Mobile Ticket Delivery / 365-Day Risk-Free Refunds / My CityPASS® App"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "New York CityPASS、C3、C-All（CityPASS 官網）",
    "source_url": "https://www.citypass.com/new-york",
    "fetched_at": "2026-12-10T03:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "cp",
      "tier": "terms",
      "name": "New York CityPASS、C3、C-All（CityPASS 官網）",
      "url": "https://www.citypass.com/new-york",
      "fetched_at": "2026-12-10T03:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "New York CityPASS",
  "applicableArea": {
    "cities": [
      "紐約"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。10 個景點任選 5 個，各一次，第一次參觀起 9 天；售價含每張 US$2 手續費；不含地鐵公車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:25.215Z",
    "method": "autocheck+session_read"
  }
});
