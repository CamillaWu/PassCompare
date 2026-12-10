import { PassSchema, type Pass } from "../../types/schema";

/**
 * Go City Hong Kong All-Inclusive Pass 3 days：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish gocity_hk_ai3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-gocity_hk_ai3-2026-12-09T07-29-11；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 業者單買價（扣金額上限用）對到 21／21 個設施（pipeline 設定，官網景點頁）
 */
export const GOCITY_HK_AI3: Pass = PassSchema.parse({
  "id": "pass_ATT_HKG_GCAI3",
  "name": "全包 3 天",
  "category": "attraction",
  "price": 1649,
  "validity": {
    "type": "flexible_days",
    "days": 3,
    "withinDays": 14
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Ngong Ping 360: Cable Car & Ngong Ping Village Experiences",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 395,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Ngong Ping 360: Cable Car & Ngong Ping Village Experiences | Without a pass: up to HK$395 | Closed for maintenance Sept 8–18, 2026 | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Big Bus Hop-On Hop-Off Sightseeing Tour – Discover Ticket",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 425,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Big Bus Hop-On Hop-Off Sightseeing Tour – Discover Ticket | Without a pass: up to HK$425 | Special offer: 2nd day free until December 31st! | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Peak Tram Special Combo (Peak Tram & Sky Terrace 428)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 182,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Peak Tram Special Combo (Peak Tram & Sky Terrace 428) | Without a pass: up to HK$182 | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ocean Park Hong Kong",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 538,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Ocean Park Hong Kong | Without a pass: up to HK$538 | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Dim Sum Set Menu",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 300,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Dim Sum Set Menu | Without a pass: up to HK$300 | Booking required | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Authentic Peking Duck Lunch at Peking Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 610,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Authentic Peking Duck Lunch at Peking Garden | Without a pass: up to HK$610 | Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Madame Tussauds Hong Kong",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 300,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Madame Tussauds Hong Kong | Without a pass: up to HK$300 | Booking required | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Monopoly Dreams",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 260,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Monopoly Dreams | Without a pass: up to HK$260 | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Victoria Harbour Yacht Night Cruise with Unlimited Beverages",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 128,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Victoria Harbour Yacht Night Cruise with Unlimited Beverages | Without a pass: up to HK$128 | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hong Kong Maritime Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 30,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Hong Kong Maritime Museum | Without a pass: up to HK$30 | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Aberdeen 1773 Fishing Heritage: Sampan and Houseboat Audio Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 175,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Aberdeen 1773 Fishing Heritage: Sampan and Houseboat Audio Tour | Without a pass: up to HK$175 | All passes"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Noah's Ark",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 198,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Noah's Ark | Without a pass: up to HK$198 | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "LEGOLAND® Discovery Centre Hong Kong",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 250,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "LEGOLAND® Discovery Centre Hong Kong | Without a pass: up to HK$250 | Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hong Kong Tram Themed Candle Workshop",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 480,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Hong Kong Tram Themed Candle Workshop | Without a pass: up to HK$480 | Book your slot · Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hong Kong Heritage and History Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 450,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Hong Kong Heritage and History Tour | Without a pass: up to HK$450 | Book your slot · Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "World War 2 Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 500,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "World War 2 Walking Tour | Without a pass: up to HK$500 | Book your slot · Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Dark Side of Hong Kong Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 250,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Dark Side of Hong Kong Walking Tour | Without a pass: up to HK$250 | Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Beginners’ Chinese Ink Painting Class",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 588,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Beginners’ Chinese Ink Painting Class | Without a pass: up to HK$588 | Book your slot · Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Legend Heroes Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 430,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Legend Heroes Park | Without a pass: up to HK$430 | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Half-day Lamma Island Hiking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 500,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Half-day Lamma Island Hiking Tour | Without a pass: up to HK$500 | Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Twilight Lion Rock Hike",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "需事先預約"
        }
      ],
      "capPrice": 500,
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Twilight Lion Rock Hike | Without a pass: up to HK$500 | Booking required | Explorer | All-Inclusive"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 12
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "購買日起 90 天內未啟用的票券可申請退款",
      "evidence": [
        {
          "sourceId": "gc_faq",
          "quote": "Our cancelation policy gives you 90 days from your purchase date to return any non-activated passes."
        }
      ]
    },
    "evidence": [
      {
        "sourceId": "gc_faq",
        "quote": "Non-activated passes are valid for one year from the date of purchase, so you have plenty of time to plan ahead!"
      },
      {
        "sourceId": "gc_faq",
        "quote": "Our cancelation policy gives you 90 days from your purchase date to return any non-activated passes."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Go City Hong Kong",
      "url": "https://gocity.com/en/hong-kong/passes",
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "來源網址：https://gocity.com/en/hong-kong/attractions ；https://gocity.com/en/hong-kong/passes ；https://gocity.com/en/hong-kong/passes/explorer"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Go City Hong Kong 景點清單與通票價格（官網）",
    "source_url": "https://gocity.com/en/hong-kong/attractions",
    "fetched_at": "2026-12-09T07:10:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "gc_list",
      "tier": "terms",
      "name": "Go City Hong Kong 景點清單與通票價格（官網）",
      "url": "https://gocity.com/en/hong-kong/attractions",
      "fetched_at": "2026-12-09T07:10:00Z"
    },
    {
      "id": "gc_faq",
      "tier": "terms",
      "name": "Go City Hong Kong FAQ（官網）",
      "url": "https://gocity.com/en/hong-kong/faqs",
      "fetched_at": "2026-12-09T07:10:00Z"
    }
  ],
  "flags": [],
  "groupName": "Go City 香港",
  "valueCap": {
    "amount": 4130,
    "note": "官網 FAQ purse value（大人）"
  },
  "applicableArea": {
    "cities": [
      "香港"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。21 個景點任去，每處一次；14 天內任選 3 天用（日曆日），用掉的門票原價合計最多 HK$4,130；不含大眾運輸。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T10:08:54.925Z",
    "method": "autocheck+ai_verify"
  }
});
