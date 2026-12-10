import { PassSchema, type Pass } from "../../types/schema";

/**
 * Go City Hong Kong Explorer Pass 7 choice：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish gocity_hk_ex7 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-gocity_hk_ex7-2026-12-09T07-57-01；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const GOCITY_HK_EX7: Pass = PassSchema.parse({
  "id": "pass_ATT_HKG_GCEX7",
  "name": "Explorer 選 7 個",
  "category": "attraction",
  "price": 1599,
  "validity": {
    "type": "consecutive_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Ngong Ping 360: Cable Car & Ngong Ping Village Experiences",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Big Bus Hop-On Hop-Off Sightseeing Tour – Discover Ticket",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Peak Tram Special Combo (Peak Tram & Sky Terrace 428)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Ocean Park Hong Kong",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Dim Sum Set Menu",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Authentic Peking Duck Lunch at Peking Garden",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Cantonese Cuisine Dinner - Set Menu",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Cantonese Cuisine Dinner - Set Menu | Without a pass: up to HK$468 | Booking required | Explorer"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Madame Tussauds Hong Kong",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Monopoly Dreams",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Big Bus Night Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "Big Bus Night Tour | Without a pass: up to HK$350 | Explorer | Essentials"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "8-course Peking Duck Dinner at Peking Garden",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_list",
          "quote": "8-course Peking Duck Dinner at Peking Garden | Without a pass: up to HK$610 | Booking required | Explorer"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Victoria Harbour Yacht Night Cruise with Unlimited Beverages",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Hong Kong Maritime Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Aberdeen 1773 Fishing Heritage: Sampan and Houseboat Audio Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Noah's Ark",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "LEGOLAND® Discovery Centre Hong Kong",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Hong Kong Tram Themed Candle Workshop",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Hong Kong Heritage and History Tour",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "World War 2 Walking Tour",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Dark Side of Hong Kong Walking Tour",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Beginners’ Chinese Ink Painting Class",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Legend Heroes Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Half-day Lamma Island Hiking Tour",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Twilight Lion Rock Hike",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "需提前預約"
        },
        {
          "kind": "once_per_pass"
        }
      ],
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
      "note": "未啟用的票券可於購買日起 90 天內申請退款（若於 2026 年 5 月 1 日前購買則適用 30 天退款政策）。",
      "evidence": [
        {
          "sourceId": "gc_faq",
          "quote": "Our cancelation policy gives you 90 days from your purchase date to return any non-activated passes."
        },
        {
          "sourceId": "gc_faq",
          "quote": "If you purchased before May 1, 2026, you'll still be entitled to our 30-day refund policy."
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
      "url": "https://gocity.com/en/hong-kong/passes/explorer",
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
  "applicableArea": {
    "cities": [
      "香港"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。24 個景點任選 7 個，第一次使用起 30 天內用完；不含大眾運輸。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T10:08:54.929Z",
    "method": "autocheck+ai_verify"
  }
});
