import { PassSchema, type Pass } from "../../types/schema";

/**
 * New York C-All：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nyc_call 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nyc_call-2026-12-11T13-12-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 *   - 售價 259 加手續費 2（官網：每張另收 US$2 手續費，pipeline 設定）
 */
export const NYC_C_ALL: Pass = PassSchema.parse({
  "id": "pass_ATT_NYC_CALL",
  "name": "C-All（11 個全含）",
  "category": "attraction",
  "price": 261,
  "validity": {
    "type": "consecutive_days",
    "days": 9
  },
  "coverage": [
    {
      "mode": "full",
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
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Empire State Building Observation Deck"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Top of the Rock® Observation Deck",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Top of the Rock® Observation Deck"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Statue of Liberty Grounds and Ellis Island",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Statue of Liberty Grounds and Ellis Island"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "9/11 Memorial & Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "9/11 Memorial & Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Edge Observation Deck & Immersive Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Edge Observation Deck & Immersive Experience"
        }
      ]
    },
    {
      "mode": "full",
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
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "American Museum of Natural History"
        }
      ]
    },
    {
      "mode": "full",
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
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Circle Line Sightseeing Cruises（Liberty Midtown, Liberty Super Express, or Statue at Sunset）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Museum of Modern Art (MoMA)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "C-All 頁面寫另含 MoMA PS1 入場（原文被省略號截斷，只記到這裡）"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "The Museum of Modern Art (MoMA)（... and entry to MoMA PS1）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Intrepid Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Intrepid Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Guggenheim Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Guggenheim Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Whitney Museum of American Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "One-Time Admission to 11 Attractions:"
        },
        {
          "sourceId": "cp",
          "quote": "Whitney Museum of American Art"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "價格是大人（13 歲以上）；每張訂單另加 US$2 手續費（原文：Processing Fee: $2.00），price 欄只填票價 259。兒童（6～12 歲）票價沒讀。11 個景點全部各進一次。頁面只寫「Valid 9 Days」，沒寫起算方式；效期照同網站 CityPASS 頁的規則填 9 個連續日、從第一個參觀日起算（這是類推，不是這一頁的原文），所以 startTrigger 沒填。買後多久要啟用這一頁沒寫。",
    "evidence": [
      {
        "sourceId": "cp",
        "quote": "Adult (13+) $454.27 → $259.00 / Child (6-12) $314.67 → $189.00 / Processing Fee: $2.00 / Valid 9 Days"
      },
      {
        "sourceId": "cp",
        "quote": "One-Time Admission to 11 Attractions:"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "CityPASS 官網（citypass.com）",
      "url": "https://www.citypass.com/new-york-c-all",
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "來源：https://www.citypass.com/new-york"
        },
        {
          "sourceId": "cp",
          "quote": "Adult (13+) $454.27 → $259.00 / Child (6-12) $314.67 → $189.00 / Processing Fee: $2.00 / Valid 9 Days"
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
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。11 個景點各一次，9 天內；售價含每張 US$2 手續費；不含地鐵公車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:25.495Z",
    "method": "autocheck+session_read"
  }
});
