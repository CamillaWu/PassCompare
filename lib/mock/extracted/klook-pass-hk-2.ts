import { PassSchema, type Pass } from "../../types/schema";

/**
 * Klook Pass 香港 2景點通票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish klook_hk_2 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-klook_hk_2-2026-12-09T11-24-25；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const KLOOK_PASS_HK_2: Pass = PassSchema.parse({
  "id": "pass_ATT_HKG_KLK2",
  "name": "選 2 個",
  "category": "attraction",
  "price": 580,
  "validity": {
    "type": "calendar_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 2,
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
      "quota": 2,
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
          "quote": "香港杜莎夫人蠟像館門票"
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
      "quota": 2,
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
          "quote": "香港 Big Bus 隨上隨下觀光巴士（敞篷）"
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
          "sourceId": "klook_hk",
          "quote": "香港往／返澳門金光飛航船票 Cotai Water Jet"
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
      "quota": 2,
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
          "quote": "M+博物館門票"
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
      "quota": 2,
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
          "quote": "香港樂高®探索中心Legoland門票"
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
      "quota": 2,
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
          "quote": "機場快綫優惠車票"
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
      "quota": 2,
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
          "quote": "維多利亞港夕陽/夜景-天際線之旅【含無限小食飲品+專人攝影+金牌導遊現場介紹】"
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
      "quota": 2,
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
          "quote": "昂坪360纜車門票"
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
      "quota": 2,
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
          "quote": "香港星光夜遊 西式豪華遊艇暢遊維多利北港 (含無限小食飲品＋維港攝影)"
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
      "quota": 2,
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
          "quote": "香港大富翁夢想世界門票"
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
      "quota": 2,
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
          "quote": "浪遊漁港1773｜香港仔漁村深度遊 +《食神》取景地太白海鮮舫 + 地道艇仔粉"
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
      "quota": 2,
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
          "quote": "香港馬灣公園挪亞方舟"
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
      "quota": 2,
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
          "quote": "「觀光城巴」-- 隨上隨下開篷巴士"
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
      "quota": 2,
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
          "quote": "香港浩海立方探游館 | 親子好去處"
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
      "quota": 2,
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
          "quote": "香港故宮文化博物館入場門票"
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
      "quota": 2,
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
          "quote": "JOYPOLIS SPORTS HONG KONG ( JP 超動感世界) 門票"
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
      "quota": 2,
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
          "quote": "香港迪士尼樂園度假區優惠餐券"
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
      "quota": 2,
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
          "quote": "香港往／返澳門噴射飛航船票 TurboJET"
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
      "quota": 2,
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
          "quote": "永安號 - 維多利亞港遊船之旅（無限暢飲） | 幻彩詠香江 | 璀璨夜遊"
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
      "quota": 2,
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
          "quote": "維多利亞港夜景夢幻摘星之旅 (含無限小食飲品＋維港攝影)【今期流行】"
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
      "note": "通票未開通可免費取消；如已預約1個以上景點／活動，恕無法退款；如通票未過期且未曾開通，可申請全額退款。在兌換憑證或預訂任何活動前，皆可進行更改。",
      "evidence": [
        {
          "sourceId": "klook_hk",
          "quote": "取消政策 通票未開通可免費取消 如已預約1個以上景點／活動，恕無法退款 如通票未過期且未曾開通，可申請全額退款 更改政策 在兌換憑證或預訂任何活動前，皆可進行更改"
        }
      ]
    },
    "note": "請在預訂確認後的30天內，預訂至少一個景點的日期和時段以啟用通行證。完成預約第1個商品後，請於30天內完成剩餘商品預約。部分景點要求兒童必須由成人陪同，請務必購買至少一張成人 Klook Pass 香港。",
    "evidence": [
      {
        "sourceId": "klook_hk",
        "quote": "請在預訂確認後的30天內，預訂至少一個景點的日期和時段"
      },
      {
        "sourceId": "klook_hk",
        "quote": "請務必在首次啟用後的30天內，預訂所有剩餘的活動及時段"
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
          "quote": "來源：https://www.klook.com/zh-HK/activity/80363-klook-pass-hong-kong/"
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
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。21 個一般景點任選 2 個，第一次啟用起 30 天；迪士尼、海洋公園要另外加購；不含大眾運輸。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T13:52:31.124Z",
    "method": "autocheck+ai_verify"
  }
});
