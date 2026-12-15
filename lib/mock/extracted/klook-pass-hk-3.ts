import { PassSchema, type Pass } from "../../types/schema";

/**
 * Klook Pass 香港 3景點通票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish klook_hk_3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-klook_hk_3-2026-12-09T11-27-02；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const KLOOK_PASS_HK_3: Pass = PassSchema.parse({
  "id": "pass_ATT_HKG_KLK3",
  "name": "選 3 個",
  "category": "attraction",
  "price": 875,
  "validity": {
    "type": "calendar_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港太平山頂纜車車票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：香港太平山頂纜車車票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港杜莎夫人蠟像館門票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港杜莎夫人蠟像館門票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港 Big Bus 隨上隨下觀光巴士（敞篷）",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港 Big Bus 隨上隨下觀光巴士（敞篷）"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港往／返澳門金光飛航船票 Cotai Water Jet"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "M+博物館門票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / M+博物館門票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港樂高®探索中心Legoland門票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港樂高®探索中心Legoland門票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "機場快綫優惠車票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 機場快綫優惠車票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "維多利亞港夕陽/夜景-天際線之旅【含無限小食飲品+專人攝影+金牌導遊現場介紹】",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 維多利亞港夕陽/夜景-天際線之旅【含無限小食飲品+專人攝影+金牌導遊現場介紹】"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "昂坪360纜車門票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 昂坪360纜車門票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港星光夜遊 西式豪華遊艇暢遊維多利亞港 (含無限小食飲品＋維港攝影)",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港星光夜遊 西式豪華遊艇暢遊維多利亞港 (含無限小食飲品＋維港攝影)"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港大富翁夢想世界門票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港大富翁夢想世界門票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "浪遊漁港1773｜香港仔漁村深度遊 +《食神》取景地太白海鮮舫 + 地道艇仔粉",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 浪遊漁港1773｜香港仔漁村深度遊 +《食神》取景地太白海鮮舫 + 地道艇仔粉"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港馬灣公園挪亞方舟",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港馬灣公園挪亞方舟"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "「觀光城巴」-- 隨上隨下開篷巴士",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 「觀光城巴」-- 隨上隨下開篷巴士"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港浩海立方探游館 | 親子好去處",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港浩海立方探游館 | 親子好去處"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港故宮文化博物館入場門票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港故宮文化博物館入場門票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "JOYPOLIS SPORTS HONG KONG ( JP 超動感世界) 門票",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / JOYPOLIS SPORTS HONG KONG ( JP 超動感世界) 門票"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港迪士尼樂園度假區優惠餐券",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港迪士尼樂園度假區優惠餐券"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "香港往／返澳門噴射飛航船票 TurboJET",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 香港往／返澳門噴射飛航船票 TurboJET"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "永安號 - 維多利亞港遊船之旅（無限暢飲） | 幻彩詠香江 | 璀璨夜遊",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 永安號 - 維多利亞港遊船之旅（無限暢飲） | 幻彩詠香江 | 璀璨夜遊"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "維多利亞港夜景夢幻摘星之旅 (含無限小食飲品＋維港攝影)【今期流行】",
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
          "sourceId": "klook_hk",
          "quote": "一般產品 (21)：... / 維多利亞港夜景夢幻摘星之旅 (含無限小食飲品＋維港攝影)【今期流行】"
        },
        {
          "sourceId": "klook_hk",
          "quote": "各景點限預約入場1次"
        },
        {
          "sourceId": "klook_hk",
          "quote": "選擇喜好商品，點選「預約時段」完成預約"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "通票未過期且未曾開通可免費取消、申請全額退款；如已預約1個以上景點／活動，恕無法退款",
      "evidence": [
        {
          "sourceId": "klook_hk",
          "quote": "通票未開通可免費取消"
        },
        {
          "sourceId": "klook_hk",
          "quote": "如已預約1個以上景點／活動，恕無法退款"
        },
        {
          "sourceId": "klook_hk",
          "quote": "如通票未過期且未曾開通，可申請全額退款"
        }
      ]
    },
    "note": "請在預訂確認後的30天內預訂至少一個景點的日期和時段以啟用通行證。完成預約第1個商品後，須於30天內完成剩餘商品預約。部分景點要求兒童必須由成人陪同，為避免預訂問題，請務必購買至少一張成人 Klook Pass 香港。",
    "evidence": [
      {
        "sourceId": "klook_hk",
        "quote": "由預訂確認日期起有效30日\n啟用您的通行證：請在預訂確認後的30天內，預訂至少一個景點的日期和時段"
      },
      {
        "sourceId": "klook_hk",
        "quote": "完成預約第1個商品後，請於30天內完成剩餘商品預約"
      },
      {
        "sourceId": "klook_hk",
        "quote": "部分景點要求兒童必須由成人陪同。為避免預訂問題，請務必購買至少一張成人 Klook Pass 香港。若因未遵守此規定而產生預訂問題，恕不接受退款。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Klook",
      "url": "https://www.klook.com/zh-HK/activity/80363-klook-pass-hong-kong/",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "klook_hk",
          "quote": "來源：https://www.klook.com/zh-HK/activity/80363-klook-pass-hong-kong/ ；2026-12-09 19:30（台灣）用 Camilla 的 Chrome 讀頁面文字，貨幣切成 HKD。"
        },
        {
          "sourceId": "klook_hk",
          "quote": "請前往「訂單」頁面，選擇通票訂單以預約商品"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Klook 香港景點通行證（Klook 官網）",
    "source_url": "https://www.klook.com/zh-HK/activity/80363-klook-pass-hong-kong/",
    "fetched_at": "2026-12-09T11:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "klook_hk",
      "tier": "terms",
      "name": "Klook 香港景點通行證（Klook 官網）",
      "url": "https://www.klook.com/zh-HK/activity/80363-klook-pass-hong-kong/",
      "fetched_at": "2026-12-09T11:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Klook Pass 香港",
  "applicableArea": {
    "cities": [
      "香港"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。21 個一般景點任選 3 個，第一次啟用起 30 天；迪士尼、海洋公園要另外加購；不含大眾運輸。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T13:52:31.124Z",
    "method": "autocheck+ai_verify"
  }
});
