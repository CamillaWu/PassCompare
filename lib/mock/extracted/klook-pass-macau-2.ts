import { PassSchema, type Pass } from "../../types/schema";

/**
 * Klook Pass 澳門 2景點通票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish klook_mo_2 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-klook_mo_2-2026-12-09T11-32-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const KLOOK_PASS_MO_2: Pass = PassSchema.parse({
  "id": "pass_ATT_MFM_KLK2",
  "name": "選 2 個",
  "category": "attraction",
  "price": 957,
  "currency": "HKD",
  "validity": {
    "type": "consecutive_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門水舞間水上匯演門票 House of Dancing Water",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門水舞間水上匯演門票 House of Dancing Water"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "香港往／返澳門金光飛航船票 Cotai Water Jet",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "香港往／返澳門金光飛航船票 Cotai Water Jet"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門威尼斯人貢多拉船體驗",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門威尼斯人貢多拉船體驗"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "【澳門地標】澳門旅遊塔觀景門票",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "【澳門地標】澳門旅遊塔觀景門票"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門開蓬巴士三大夜景遊",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門開蓬巴士三大夜景遊"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門新濠影滙自助餐｜星滙餐廳 Spotlight｜自助早餐、自助午餐、自助晚餐",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門新濠影滙自助餐｜星滙餐廳 Spotlight｜自助早餐、自助午餐、自助晚餐"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "【俯瞰澳門美景】新濠影滙之星8字形摩天輪門票",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "【俯瞰澳門美景】新濠影滙之星8字形摩天輪門票"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門 teamLab 超自然空間門票 - 澳門威尼斯人",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門 teamLab 超自然空間門票 - 澳門威尼斯人"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門隨上隨下觀光巴士之旅（敞篷）",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門隨上隨下觀光巴士之旅（敞篷）"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門巴黎人酒店巴黎鐵塔門票",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門巴黎人酒店巴黎鐵塔門票"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "新濠影滙滿紛樂園",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "新濠影滙滿紛樂園"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "澳門新濠影滙傳奇英雄科技城門票",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "澳門新濠影滙傳奇英雄科技城門票"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Q立方王國 - 澳門巴黎人",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在 Klook 預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "Q立方王國 - 澳門巴黎人"
        },
        {
          "sourceId": "klook_mo",
          "quote": "任選2個一般景點通票適用景點／活動入場"
        },
        {
          "sourceId": "klook_mo",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_mo",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "如通票未過期且未曾開通，可申請全額退款",
      "evidence": [
        {
          "sourceId": "klook_mo",
          "quote": "如通票未過期且未曾開通，可申請全額退款"
        }
      ]
    },
    "evidence": [
      {
        "sourceId": "klook_mo",
        "quote": "如通票未過期且未曾開通，可申請全額退款"
      }
    ]
  },
  "provenance": {
    "source_name": "Klook 澳門景點通票（Klook 官網）",
    "source_url": "https://www.klook.com/zh-HK/activity/216131-klook-pass-macau/",
    "fetched_at": "2026-12-09T11:20:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "klook_mo",
      "tier": "terms",
      "name": "Klook 澳門景點通票（Klook 官網）",
      "url": "https://www.klook.com/zh-HK/activity/216131-klook-pass-macau/",
      "fetched_at": "2026-12-09T11:20:00Z"
    }
  ],
  "flags": [],
  "groupName": "Klook Pass 澳門",
  "applicableArea": {
    "cities": [
      "澳門"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。14 個景點任選 2 個，第一次啟用起 30 天；新濠影匯水上樂園要另外加購；不含大眾運輸。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.klook.com/zh-HK/activity/216131-klook-pass-macau/"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T13:52:31.125Z",
    "method": "autocheck+ai_verify"
  }
});
