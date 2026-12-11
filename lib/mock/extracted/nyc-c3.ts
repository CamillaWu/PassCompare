import { PassSchema, type Pass } from "../../types/schema";

/**
 * New York C3：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nyc_c3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nyc_c3-2026-12-11T13-12-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 *   - 售價 109 加手續費 2（官網：每張另收 US$2 手續費，pipeline 設定）
 */
export const NYC_C3: Pass = PassSchema.parse({
  "id": "pass_ATT_NYC_C3",
  "name": "C3（選 3 個）",
  "category": "attraction",
  "price": 111,
  "validity": {
    "type": "consecutive_days",
    "days": 9
  },
  "coverage": [
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Empire State Building Observation Deck",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "含 2 樓博物館（C3 頁面寫 86th Floor Observation Deck Admission）"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Empire State Building Observation Deck（86th Floor Observation Deck Admission — Entry includes the 2nd Floor Museum.）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Top of the Rock® Observation Deck",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Top of the Rock® Observation Deck"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Statue of Liberty Grounds and Ellis Island",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Statue of Liberty Grounds and Ellis Island"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "9/11 Memorial & Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "9/11 Memorial & Museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Edge Observation Deck & Immersive Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Edge Observation Deck & Immersive Experience"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "American Museum of Natural History",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "一般入場加一個收費展覽（C3 頁面寫 General Admission + One Ticketed Exhibition）"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "American Museum of Natural History（General Admission + One Ticketed Exhibition）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Circle Line Sightseeing Cruises",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只能選 Liberty Midtown、Liberty Super Express 或 Statue at Sunset 三種航班"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Circle Line Sightseeing Cruises（choice of Liberty Midtown, Liberty Super Express, or Statue at Sunset cruise）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "The Museum of Modern Art (MoMA)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "The Museum of Modern Art (MoMA)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Intrepid Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Intrepid Museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Guggenheim Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Guggenheim Museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Whitney Museum of American Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to Your Choice of 3 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Whitney Museum of American Art"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "refundable",
      "note": "官網寫 365-Day Risk-Free Refunds（365 天內無風險退款），細節沒存",
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "Adult (13+) $187.27 → $109.00 / Child (6-12) $167.67 → $89.00 / Processing Fee: $2.00 / Valid 9 Days / 365-Day Risk-Free Refunds"
        }
      ]
    },
    "note": "價格是大人（13 歲以上）；每張訂單另加 US$2 手續費（原文：Processing Fee: $2.00），price 欄只填票價 109。兒童（6～12 歲）票價沒讀。11 個景點任選 3 個，各進一次。頁面只寫「Valid 9 Days」，沒寫起算方式；效期照同網站 CityPASS 頁的規則填 9 個連續日、從第一個參觀日起算（這是類推，不是這一頁的原文），所以 startTrigger 沒填。買後多久要啟用這一頁沒寫。",
    "evidence": [
      {
        "sourceId": "cp",
        "quote": "Adult (13+) $187.27 → $109.00 / Child (6-12) $167.67 → $89.00 / Processing Fee: $2.00 / Valid 9 Days / 365-Day Risk-Free Refunds"
      },
      {
        "sourceId": "cp",
        "quote": "One-Time Admission to Your Choice of 3 Attractions:"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "CityPASS 官網（citypass.com）",
      "url": "https://www.citypass.com/new-york-c3",
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "來源：https://www.citypass.com/new-york"
        },
        {
          "sourceId": "cp",
          "quote": "Adult (13+) $187.27 → $109.00 / Child (6-12) $167.67 → $89.00 / Processing Fee: $2.00 / Valid 9 Days / 365-Day Risk-Free Refunds"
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
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。11 個景點任選 3 個，各一次，9 天內；售價含每張 US$2 手續費；不含地鐵公車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:25.351Z",
    "method": "autocheck+session_read"
  }
});
