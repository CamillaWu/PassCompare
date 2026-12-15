import { PassSchema, type Pass } from "../../types/schema";

/**
 * Go City Hong Kong Essentials Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish gocity_hk_es 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-gocity_hk_es-2026-12-09T07-59-25；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const GOCITY_HK_ES: Pass = PassSchema.parse({
  "id": "pass_ATT_HKG_GCES",
  "name": "Essentials",
  "category": "attraction",
  "price": 749,
  "validity": {
    "type": "consecutive_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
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
          "quote": "Choose 1 must-see (2 options)\nNgong Ping 360: Cable Car & Ngong Ping Village Experiences or Big Bus Hop-On Hop-Off Sightseeing Tour – Discover Ticket"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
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
          "quote": "Choose 1 must-see (2 options)\nNgong Ping 360: Cable Car & Ngong Ping Village Experiences or Big Bus Hop-On Hop-Off Sightseeing Tour – Discover Ticket"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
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
          "quote": "Plus 2 more attractions from 7 options"
        },
        {
          "sourceId": "gc_faq",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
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
      "quota": 2,
      "quotaGroup": "B",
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
      "quota": 2,
      "quotaGroup": "B",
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
      "quota": 2,
      "quotaGroup": "B",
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
      "quota": 2,
      "quotaGroup": "B",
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
      "quota": 2,
      "quotaGroup": "B",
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
      "name": "Go City Official Website",
      "url": "https://gocity.com/en/hong-kong/passes/essentials",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "gc_faq",
          "quote": "Essentials 頁 https://gocity.com/en/hong-kong/passes/essentials"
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
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。昂坪 360、觀光巴士二選一，加其他 7 個任選 2 個，第一次使用起 30 天內用完；不含大眾運輸。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T10:08:54.927Z",
    "method": "autocheck+ai_verify"
  }
});
