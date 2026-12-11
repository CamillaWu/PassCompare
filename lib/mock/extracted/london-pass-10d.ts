import { PassSchema, type Pass } from "../../types/schema";

/**
 * The London Pass 10 days（consecutive）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ldn_pass_10d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ldn_pass_10d-2026-12-11T13-12-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 業者單買價（扣金額上限用）對到 115／115 個設施（pipeline 設定，官網景點頁）
 */
export const LONDON_PASS_10D: Pass = PassSchema.parse({
  "id": "pass_ATT_LON_LP10",
  "name": "連續 10 天",
  "category": "attraction",
  "price": 305,
  "validity": {
    "type": "consecutive_days",
    "days": 10
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "The London Eye",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 39,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The London Eye｜單買 £39｜London Pass+Explorer｜預約 REQUIRED｜Closed Jan 11–24, 2027"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tower of London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 38,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Tower of London｜單買 £38｜London Pass+Explorer｜預約 NONE｜10% off food & shop"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St Paul’s Cathedral",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 27,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "St Paul’s Cathedral｜單買 £27｜London Pass+Explorer｜預約 NONE｜Shop discount"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tower Bridge",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 18,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Tower Bridge｜單買 £18｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Windsor Castle",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 36,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Windsor Castle｜單買 £36｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The View from The Shard",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 32,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The View from The Shard｜單買 £32｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "City Cruises 24 Hour Thames River Pass",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 24.95,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "City Cruises 24 Hour Thames River Pass｜單買 £24.95｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "2-Day Big Bus Hop-On Hop-Off Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 55.99,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "2-Day Big Bus Hop-On Hop-Off Tour｜單買 £55.99｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Westminster Abbey",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 32,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Westminster Abbey｜單買 £32｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Moco Museum London – Ticket with Exclusive Gift Bag",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 36.95,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Moco Museum London – Ticket with Exclusive Gift Bag｜單買 £36.95｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Christmas Markets Tour with Festive Bites",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 59,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Christmas Markets Tour with Festive Bites｜單買 £59｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Madame Tussauds London",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 39,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Madame Tussauds London｜單買 £39｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "English Breakfast at Bill's Soho",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 17.78,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "English Breakfast at Bill's Soho｜單買 £17.78｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kensington Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 16,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Kensington Palace｜單買 £16｜London Pass+Explorer｜預約 NONE｜Less busy in the afternoon"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "See Over 30 Top London Sights with Fun Local Guide",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 47,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "See Over 30 Top London Sights with Fun Local Guide｜單買 £47｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bath Christmas Market Day Trip",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 79,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Bath Christmas Market Day Trip｜單買 £79｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Afternoon Tea at Huffkins Oxford Street",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 32.5,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Afternoon Tea at Huffkins Oxford Street｜單買 £32.5｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stonehenge Half Day Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 59,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Stonehenge Half Day Tour｜單買 £59｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Changing of the Guard Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Changing of the Guard Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Up at The O2",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 54,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Up at The O2｜單買 £54｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Cable Car: Soar Over the Thames",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 13.5,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Cable Car: Soar Over the Thames｜單買 £13.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Christmas Lights Bike Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 44.95,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Christmas Lights Bike Tour｜單買 £44.95｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "HMS Belfast",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 26.8,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "HMS Belfast｜單買 £26.8｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bites & Drinks at Burger & Lobster Restaurant Oxford Circus",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 25,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Bites & Drinks at Burger & Lobster Restaurant Oxford Circus｜單買 £25｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Frameless – Immersive Art Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 31.07,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Frameless – Immersive Art Experience｜單買 £31.07｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Traditional English Scone Making and Tea Workshop",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 35,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Traditional English Scone Making and Tea Workshop｜單買 £35｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "F1® DRIVE - London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 35,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "F1® DRIVE - London｜單買 £35｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "2.5 GB Mobile Data",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 6.51,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "2.5 GB Mobile Data｜單買 £6.51｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Arsenal Stadium Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 32,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Arsenal Stadium Tour｜單買 £32｜London Pass+Explorer｜預約 NONE｜Behind-the-scenes!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Fun Tour: Sightseeing with Live Theatre, Comedy & Music",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 49,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Fun Tour: Sightseeing with Live Theatre, Comedy & Music｜單買 £49｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Christmas Lights Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        },
        {
          "kind": "other",
          "text": "官網標註「Available until Dec 31」，標註期間或過了期限就用不了"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Christmas Lights Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED｜Available until Dec 31"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Steak & Ale Pie with Beer at a Waterside Pub - The Moby Dick",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 20,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Steak & Ale Pie with Beer at a Waterside Pub - The Moby Dick｜單買 £20｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cutty Sark",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 22,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Cutty Sark｜單買 £22｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "A Gin Tasting Journey Through Maritime Greenwich",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 26,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "A Gin Tasting Journey Through Maritime Greenwich｜單買 £26｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Classic Afternoon Sweet Treats at Bill’s Greenwich",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 8.43,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Classic Afternoon Sweet Treats at Bill’s Greenwich｜單買 £8.43｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jack The Ripper Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Jack The Ripper Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fuller’s Brewery Tour & Beer Tasting",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 28,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Fuller’s Brewery Tour & Beer Tasting｜單買 £28｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Zoo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 38.6,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Zoo｜單買 £38.6｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pick & Cheese Conveyor Belt Cheese Experience in Camden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 29,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Pick & Cheese Conveyor Belt Cheese Experience in Camden｜單買 £29｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hampton Court Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 35,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Hampton Court Palace｜單買 £35｜London Pass+Explorer｜預約 NONE｜Exclusive offers with your pass!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Timeless British Sweets & Tea at Henry's Kitchen (Hampton Court)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 11,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Timeless British Sweets & Tea at Henry's Kitchen (Hampton Court)｜單買 £11｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Chimney Lift at Battersea Power Station",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 21.5,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Chimney Lift at Battersea Power Station｜單買 £21.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Household Cavalry Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 11,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Household Cavalry Museum｜單買 £11｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Chocolate Cocktail Club",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 11,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Chocolate Cocktail Club｜單買 £11｜London Pass｜預約 NONE｜Free cocktail!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Soho Comedy Factory",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Soho Comedy Factory｜單買 £14｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chelsea FC Stadium & Museum Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 34,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Chelsea FC Stadium & Museum Tour｜單買 £34｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fish and Chips Lunch at The Seashell of Lisson Grove, Marylebone",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 25,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Fish and Chips Lunch at The Seashell of Lisson Grove, Marylebone｜單買 £25｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sipsmith Gin Distillery Tour and Tutored Tasting",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 25,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Sipsmith Gin Distillery Tour and Tutored Tasting｜單買 £25｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bicester Village Shopping Express Coach",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 45,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Bicester Village Shopping Express Coach｜單買 £45｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Transport Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 27,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Transport Museum｜單買 £27｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Illusions London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 29,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Museum of Illusions London｜單買 £29｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tottenham Hotspur Stadium tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 32.3,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Tottenham Hotspur Stadium tour｜單買 £32.3｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Royal Albert Hall Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 19,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Albert Hall Tour｜單買 £19｜London Pass+Explorer｜預約 NONE｜10% off Cafe Bar & Verdi Restaurant"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Royal Botanic Gardens, Kew",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 17,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Botanic Gardens, Kew｜單買 £17｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Paddington Bear(™) Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 34,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Paddington Bear(™) Experience｜單買 £34｜London Pass+Explorer｜預約 NONE｜20% off food & drink"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Shakespeare's Globe Theatre Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 28,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Shakespeare's Globe Theatre Tour｜單買 £28｜London Pass+Explorer｜預約 NONE｜10% shop discount"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wembley Stadium Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Unavailable until September 21」，標註期間或過了期限就用不了"
        }
      ],
      "capPrice": 28,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Wembley Stadium Tour｜單買 £28｜London Pass+Explorer｜預約 NONE｜Unavailable until September 21"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "British Museum Express Tour with English-Speaking Guide",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 18,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "British Museum Express Tour with English-Speaking Guide｜單買 £18｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Craft Beer Tour of the Bermondsey Beer Mile",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Craft Beer Tour of the Bermondsey Beer Mile｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Street Art Walking Tour of London",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Street Art Walking Tour of London｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Dilly Health Club Day Pass - Swimming Pool, Gym and Steam Room Usage",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 26,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Dilly Health Club Day Pass - Swimming Pool, Gym and Steam Room Usage｜單買 £26｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Churchill & World War 2 Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Churchill & World War 2 Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Blenheim Palace Day Trip with Admission",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 69,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Blenheim Palace Day Trip with Admission｜單買 £69｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Brick Lane Indian Curry at The Standard Restaurant",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 25,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Brick Lane Indian Curry at The Standard Restaurant｜單買 £25｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Afternoon tea at Clarence Brasserie & Tea Room (Windsor)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 20,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Afternoon tea at Clarence Brasserie & Tea Room (Windsor)｜單買 £20｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Twist Museum London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 24.5,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Twist Museum London｜單買 £24.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Activate Oxford Street",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 32.45,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Activate Oxford Street｜單買 £32.45｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Flip Out Canary Wharf 2-Hour Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 16.95,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Flip Out Canary Wharf 2-Hour Experience｜單買 £16.95｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "American History in London Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "American History in London Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Natural History Museum souvenir guidebook",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 6,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Natural History Museum souvenir guidebook｜單買 £6｜London Pass｜預約 NONE｜10% off shop purchases!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Harry Potter Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 17,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Harry Potter Walking Tour｜單買 £17｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Imperial War Museum London with Souvenir Guidebook",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 6,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Imperial War Museum London with Souvenir Guidebook｜單買 £6｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Painted Hall at the Old Royal Naval College Greenwich",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 19,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Painted Hall at the Old Royal Naval College Greenwich｜單買 £19｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lunch at Hard Rock Cafe London (Old Park Lane)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 27.56,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Lunch at Hard Rock Cafe London (Old Park Lane)｜單買 £27.56｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Bicycle Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 49.95,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Bicycle Tour｜單買 £49.95｜London Pass+Explorer｜預約 REQUIRED｜Expert guide"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Crazy Golf – Swingers West End",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 12,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Crazy Golf – Swingers West End｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wicked The Musical",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 45,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Wicked The Musical｜單買 £45｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Food Tour of Soho & Covent Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Food Tour of Soho & Covent Garden｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Notting Hill and Kensington Garden Walk with Royal Cream Tea",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 59,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Notting Hill and Kensington Garden Walk with Royal Cream Tea｜單買 £59｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Historic Pub Tour of London",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Historic Pub Tour of London｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Postal Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 20.5,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Postal Museum｜單買 £20.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Monument to the Great Fire of London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 7,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Monument to the Great Fire of London｜單買 £7｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Guards Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 11,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Guards Museum｜單買 £11｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "West End Unlocked: Shortcuts, Secrets and Sweet Treats",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 59,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "West End Unlocked: Shortcuts, Secrets and Sweet Treats｜單買 £59｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Royal Museums Greenwich - Complimentary Souvenir Guide",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 6,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Museums Greenwich - Complimentary Souvenir Guide｜單買 £6｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Courtauld Gallery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 12,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Courtauld Gallery｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Camden Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Camden Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Apsley House",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 10.79,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Apsley House｜單買 £10.79｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Dare Skywalk",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 40.8,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Dare Skywalk｜單買 £40.8｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wellington Arch",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 6.88,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Wellington Arch｜單買 £6.88｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Florence Nightingale Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 12,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Florence Nightingale Museum｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Beatles Walking Tour of Marylebone & Abbey Road",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 17,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Beatles Walking Tour of Marylebone & Abbey Road｜單買 £17｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Bicycle Hire",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 8,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Bicycle Hire｜單買 £8｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "LEGOLAND® Windsor Resort",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 45,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "LEGOLAND® Windsor Resort｜單買 £45｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "QUEENS Skate Dine Bowl",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 16.75,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "QUEENS Skate Dine Bowl｜單買 £16.75｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ramses and the Pharaohs' Gold: The Exhibition",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 32.05,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Ramses and the Pharaohs' Gold: The Exhibition｜單買 £32.05｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Solve a Mystery: the Murder at Trafalgar Square",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 34,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Solve a Mystery: the Murder at Trafalgar Square｜單買 £34｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Highlights of Royal London Bike Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 42,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Highlights of Royal London Bike Tour｜單買 £42｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Secrets of London Bike Tour: Thames, Tower Bridge & Market",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 18,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Secrets of London Bike Tour: Thames, Tower Bridge & Market｜單買 £45｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Golden Hinde",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 6,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Golden Hinde｜單買 £6｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cartoon Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 12,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Cartoon Museum｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chessington World of Adventures Resort",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 34,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Chessington World of Adventures Resort｜單買 £34｜London Pass｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Brands",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Museum of Brands｜單買 £14｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Solve A Mystery: the Murder at Buckingham Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 34,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Solve A Mystery: the Murder at Buckingham Palace｜單買 £34｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Watch a 3D Movie in IMAX Cinema, Science Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 14,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Watch a 3D Movie in IMAX Cinema, Science Museum｜單買 £14｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Royal Pavilion, Brighton",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 21.5,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Pavilion, Brighton｜單買 £21.5｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Brighton Museum & Art Gallery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 10.5,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Brighton Museum & Art Gallery｜單買 £10.5｜London Pass｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Kia Oval Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（官網景點清單標預約 REQUIRED）；預約就算用掉一天或一個名額，沒去也算（FAQ）"
        }
      ],
      "capPrice": 22,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Kia Oval Tour｜單買 £22｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "London Stadium Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 27,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Stadium Tour｜單買 £27｜London Pass+Explorer｜預約 NONE｜Store and coffee shop discounts!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Guildhall Art Gallery - Complimentary Guidebook",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "capPrice": 9.95,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Guildhall Art Gallery - Complimentary Guidebook｜單買 £9.95｜London Pass｜預約 NONE｜Free guidebook"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Royal Mews, Buckingham Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Closed for the season」，標註期間或過了期限就用不了"
        }
      ],
      "capPrice": 18,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Royal Mews, Buckingham Palace｜單買 £18｜London Pass+Explorer｜預約 NONE｜Closed for the season"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Royal Observatory Greenwich & Prime Meridian",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Closed for renovations – reopens Spring 2027」，標註期間或過了期限就用不了"
        }
      ],
      "capPrice": 24,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Observatory Greenwich & Prime Meridian｜單買 £24｜London Pass+Explorer｜預約 NONE｜Closed for renovations – reopens Spring 2027"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jason’s Original Little Venice Canal Boat Trip",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Closed - back in April」，標註期間或過了期限就用不了"
        }
      ],
      "capPrice": 19,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Jason’s Original Little Venice Canal Boat Trip｜單買 £19｜London Pass+Explorer｜預約 NONE｜Closed - back in April"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wernher Collection at Ranger’s House",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Back in May」，標註期間或過了期限就用不了"
        }
      ],
      "capPrice": 12.32,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Wernher Collection at Ranger’s House｜單買 £12.32｜London Pass+Explorer｜預約 NONE｜Back in May"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Windsor Hop-on Hop-off Bus Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Closed for the season」，標註期間或過了期限就用不了"
        }
      ],
      "capPrice": 20,
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Windsor Hop-on Hop-off Bus Tour｜單買 £20｜London Pass｜預約 NONE｜Closed for the season"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Access 115 attractions, including 35 exclusive experiences"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Tower of London",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "折扣範圍：food & shop（官網標註原文：10% off food & shop）",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Tower of London｜單買 £38｜London Pass+Explorer｜預約 NONE｜10% off food & shop"
        }
      ]
    },
    {
      "nameInTerms": "St Paul’s Cathedral",
      "offer": {
        "kind": "other",
        "text": "官網只寫「Shop discount」，沒寫折扣多少"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "St Paul’s Cathedral｜單買 £27｜London Pass+Explorer｜預約 NONE｜Shop discount"
        }
      ]
    },
    {
      "nameInTerms": "Hampton Court Palace",
      "offer": {
        "kind": "other",
        "text": "官網只寫「Exclusive offers with your pass!」，沒寫折扣多少"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Hampton Court Palace｜單買 £35｜London Pass+Explorer｜預約 NONE｜Exclusive offers with your pass!"
        }
      ]
    },
    {
      "nameInTerms": "Royal Albert Hall Tour",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "折扣範圍：Cafe Bar & Verdi Restaurant（官網標註原文：10% off Cafe Bar & Verdi Restaurant）",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Albert Hall Tour｜單買 £19｜London Pass+Explorer｜預約 NONE｜10% off Cafe Bar & Verdi Restaurant"
        }
      ]
    },
    {
      "nameInTerms": "The Paddington Bear(™) Experience",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "折扣範圍：food & drink（官網標註原文：20% off food & drink）",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Paddington Bear(™) Experience｜單買 £34｜London Pass+Explorer｜預約 NONE｜20% off food & drink"
        }
      ]
    },
    {
      "nameInTerms": "Shakespeare's Globe Theatre Tour",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "商店折扣（官網標註原文：10% shop discount）",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Shakespeare's Globe Theatre Tour｜單買 £28｜London Pass+Explorer｜預約 NONE｜10% shop discount"
        }
      ]
    },
    {
      "nameInTerms": "Natural History Museum souvenir guidebook",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "折扣範圍：shop purchases（官網標註原文：10% off shop purchases!）",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Natural History Museum souvenir guidebook｜單買 £6｜London Pass｜預約 NONE｜10% off shop purchases!"
        }
      ]
    },
    {
      "nameInTerms": "London Stadium Tour",
      "offer": {
        "kind": "other",
        "text": "官網只寫「Store and coffee shop discounts!」，沒寫折扣多少"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Stadium Tour｜單買 £27｜London Pass+Explorer｜預約 NONE｜Store and coffee shop discounts!"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card",
      "mobile_pay"
    ],
    "activationDeadline": {
      "monthsAfterPurchase": 12
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "沒啟用的票，買後 90 天內可退（官網：Free cancellation within 90 days of purchase）；2026-05-01 以前買的是 30 天；啟用後不能退",
      "evidence": [
        {
          "sourceId": "lp_faq",
          "quote": "Refunds: If the attraction you were looking forward to visiting is no longer offered and you no longer want your pass, you can request a refund. Our cancelation policy gives you 90 days from your purchase date to return any non-activated passes. If you purchased before May 1, 2026, you'll still be entitled to our 30-day refund policy."
        },
        {
          "sourceId": "lp_terms",
          "quote": "If you purchased your pass on or after May 1 2026, you can cancel and receive a refund within 90 days beginning on the date of purchase."
        },
        {
          "sourceId": "lp_price",
          "quote": "Free cancellation within 90 days of purchase: Yes / Yes"
        }
      ]
    },
    "note": "價格是大人（5～15 歲兒童票價格另計，這次沒讀）。這是 credits 制：官網寫明有最高額度，進場時扣景點的單買成人價（1 credit＝£1），大人 10 日票最多 £1,700，超過要自己付（原文：10-day London Pass: adult 1,700 max credit / child 1,300 max credit）。每天到午夜為止，是日曆日、不是 24 小時。不含大眾運輸（FAQ）；交通說明頁寫「Access to Uberboat on all pass types」，但景點清單裡只有 City Cruises 24 Hour Thames River Pass（另有 2-Day Big Bus），兩處說法不同，這次沒把 Uber Boat 放進涵蓋，請另外對。The London Eye 官網標註「Closed Jan 11–24, 2027」（2027-01-11～24 休館），行程落在這段日期要自己注意。要預約的景點，預約就算用掉一天或一個名額；沒去或沒及時取消也照算。入場要出示 Go City App 或手機／列印的 PDF，確認信不行。票不能轉讓或給別人用。每個景點在票的有效期間只能進一次（條款：You may only visit an attraction on one occasion on each London Pass）。提前預約景點就算啟用，之後不能退票（條款）。一張票限一人用。",
    "evidence": [
      {
        "sourceId": "lp_terms",
        "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
      },
      {
        "sourceId": "lp_terms",
        "quote": "Please note that if you pre-book an attraction before your visit that will be considered an activation of the London Pass and a refund will not be available."
      },
      {
        "sourceId": "lp_terms",
        "quote": "There is a limit of one person per London Pass, although you may purchase London Pass for the use of others, in which case the other persons will be the sole users of their respective London Pass."
      },
      {
        "sourceId": "lp_terms",
        "quote": "Your London Pass will be activated on the date when you first use it at an attraction (the activation date). Your London Pass can be activated at any time during the period of 12 months starting from the date of purchase (a period of 24 months for passes purchased before 1 April 2025)."
      },
      {
        "sourceId": "lp_faq",
        "quote": "We accept PayPal, Google Pay, and Apple Pay as well as most debit and credit cards including Visa, Mastercard, and American Express."
      },
      {
        "sourceId": "lp_faq",
        "quote": "Non-activated passes are valid for one year from the date of purchase, so you have plenty of time to plan ahead!"
      },
      {
        "sourceId": "lp_faq",
        "quote": "While our passes don't include public transport, they do have a variety of tours and sightseeing buses to choose from. Some might say that's even better than a busy public bus. Just saying."
      },
      {
        "sourceId": "lp_faq",
        "quote": "Unfortunately not. You'll need to have your pass on the Go City app, or have the PDF downloaded to your phone or printed in order to enter attractions."
      },
      {
        "sourceId": "lp_faq",
        "quote": "Pfft, this isn't your ex's Netflix account. Our passes cannot be resold or used by more than one person. We're sorry about that!"
      },
      {
        "sourceId": "lp_faq",
        "quote": "If you fail to show up, or do not cancel in enough time, your reservation will still count as one of your days/choices."
      },
      {
        "sourceId": "lp_faq",
        "quote": "來源：https://londonpass.com/en/faqs 、https://londonpass.com/en/london-transport 。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器，只留跟效期、額度、涵蓋、退款有關的問答原文。完整條款網址：https://londonpass.com/en/terms （沒存全文）。注意：交通頁說「Access to Uberboat on all pass types」，但景點清單裡是 City Cruises 24 Hour Thames River Pass，兩處說法不同。"
      },
      {
        "sourceId": "lp_sites",
        "quote": "The London Eye｜單買 £39｜London Pass+Explorer｜預約 REQUIRED｜Closed Jan 11–24, 2027"
      },
      {
        "sourceId": "lp_sites",
        "quote": "City Cruises 24 Hour Thames River Pass｜單買 £24.95｜London Pass+Explorer｜預約 NONE"
      },
      {
        "sourceId": "lp_faq",
        "quote": "The London Pass® has a maximum credit limit that you can use, based on the duration of your pass."
      },
      {
        "sourceId": "lp_faq",
        "quote": "One credit is worth £1 and your credits are redeemed when you enter attractions, reducing by the amount of the standard gate price of the attraction you enter. For example, with a 5-day adult London Pass credits package you can visit attractions up to the total attraction cost of £1,010."
      },
      {
        "sourceId": "lp_faq",
        "quote": "10-day London Pass: adult 1,700 max credit / child 1,300 max credit"
      },
      {
        "sourceId": "lp_terms",
        "quote": "Each London Pass is subject to a maximum number of credits and you are unable to exceed this. 1 credit is worth £1 and your credits are redeemed when you enter attractions, reducing by the amount of the standard gate price of the attraction you enter."
      },
      {
        "sourceId": "lp_terms",
        "quote": "10-day London Pass: adult 1,700 max credit / child 1,300 max credit"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "The London Pass 官網（londonpass.com）",
      "url": "https://londonpass.com/en/passes/the-london-pass",
      "obtain": "digital",
      "note": "入場出示 Go City App，或下載到手機／列印的 PDF",
      "evidence": [
        {
          "sourceId": "lp_price",
          "quote": "來源：https://londonpass.com/en/passes/the-london-pass"
        },
        {
          "sourceId": "lp_faq",
          "quote": "Unfortunately not. You'll need to have your pass on the Go City app, or have the PDF downloaded to your phone or printed in order to enter attractions."
        },
        {
          "sourceId": "lp_price",
          "quote": "The London Pass® — from £105 — How it works: Pick 1-10 days — Attraction access: Access 115 attractions, including 35 exclusive experiences — Pass validity: Valid for one year from date of purchase — After activation: Valid for the number of days selected — Best for: Flexible sightseeing with unlimited attraction visits over a set number of days"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "The London Pass 與 London Pass Explorer 票種、價格（官網）",
    "source_url": "https://londonpass.com/en/passes/the-london-pass",
    "fetched_at": "2026-12-10T03:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "lp_price",
      "tier": "terms",
      "name": "The London Pass 與 London Pass Explorer 票種、價格（官網）",
      "url": "https://londonpass.com/en/passes/the-london-pass",
      "fetched_at": "2026-12-10T03:00:00Z"
    },
    {
      "id": "lp_sites",
      "tier": "terms",
      "name": "The London Pass 與 Explorer 景點清單（官網）",
      "url": "https://londonpass.com/en/london-attractions?productType=the-london-pass",
      "fetched_at": "2026-12-10T03:00:00Z"
    },
    {
      "id": "lp_faq",
      "tier": "terms",
      "name": "The London Pass FAQ 與交通說明（官網）",
      "url": "https://londonpass.com/en/faqs",
      "fetched_at": "2026-12-10T03:00:00Z"
    },
    {
      "id": "lp_terms",
      "tier": "terms",
      "name": "The London Pass 使用條款（官網，節錄）",
      "url": "https://londonpass.com/en/terms",
      "fetched_at": "2026-12-10T03:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "The London Pass",
  "valueCap": {
    "amount": 1700,
    "note": "官網 FAQ 與條款 credits 上限（大人，1 credit＝£1）"
  },
  "applicableArea": {
    "cities": [
      "倫敦"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。倫敦 100 多個景點與導覽任去，每處一次；連續 10 個日曆日，用掉的門票原價合計最多 £1,700（credits）；不含地鐵公車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:19.867Z",
    "method": "autocheck+session_read"
  }
});
