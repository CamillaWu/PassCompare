import { PassSchema, type Pass } from "../../types/schema";

/**
 * The London Pass Explorer 5 choices：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ldn_explorer_5 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ldn_explorer_5-2026-12-11T13-12-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const LONDON_PASS_EXPLORER_5: Pass = PassSchema.parse({
  "id": "pass_ATT_LON_LPEX5",
  "name": "選 5 個",
  "category": "attraction",
  "price": 135,
  "validity": {
    "type": "consecutive_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The London Eye｜單買 £39｜London Pass+Explorer｜預約 REQUIRED｜Closed Jan 11–24, 2027"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Tower of London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Tower of London｜單買 £38｜London Pass+Explorer｜預約 NONE｜10% off food & shop"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "St Paul’s Cathedral",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "St Paul’s Cathedral｜單買 £27｜London Pass+Explorer｜預約 NONE｜Shop discount"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Tower Bridge｜單買 £18｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Windsor Castle",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Windsor Castle｜單買 £36｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The View from The Shard｜單買 £32｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "City Cruises 24 Hour Thames River Pass",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "City Cruises 24 Hour Thames River Pass｜單買 £24.95｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "2-Day Big Bus Hop-On Hop-Off Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "2-Day Big Bus Hop-On Hop-Off Tour｜單買 £55.99｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Westminster Abbey｜單買 £32｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Moco Museum London – Ticket with Exclusive Gift Bag",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Moco Museum London – Ticket with Exclusive Gift Bag｜單買 £36.95｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Christmas Markets Tour with Festive Bites｜單買 £59｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Madame Tussauds London｜單買 £39｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Kensington Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Kensington Palace｜單買 £16｜London Pass+Explorer｜預約 NONE｜Less busy in the afternoon"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "See Over 30 Top London Sights with Fun Local Guide｜單買 £47｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Changing of the Guard Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Up at The O2",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Up at The O2｜單買 £54｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "London Cable Car: Soar Over the Thames",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Cable Car: Soar Over the Thames｜單買 £13.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Christmas Lights Bike Tour｜單買 £44.95｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "HMS Belfast",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "HMS Belfast｜單買 £26.8｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Frameless – Immersive Art Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Frameless – Immersive Art Experience｜單買 £31.07｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "F1® DRIVE - London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "F1® DRIVE - London｜單買 £35｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Arsenal Stadium Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Arsenal Stadium Tour｜單買 £32｜London Pass+Explorer｜預約 NONE｜Behind-the-scenes!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Fun Tour: Sightseeing with Live Theatre, Comedy & Music｜單買 £49｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Christmas Lights Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED｜Available until Dec 31"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Cutty Sark",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Cutty Sark｜單買 £22｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Jack The Ripper Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "London Zoo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Zoo｜單買 £38.6｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Hampton Court Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Hampton Court Palace｜單買 £35｜London Pass+Explorer｜預約 NONE｜Exclusive offers with your pass!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Chimney Lift at Battersea Power Station",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Chimney Lift at Battersea Power Station｜單買 £21.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Household Cavalry Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Household Cavalry Museum｜單買 £11｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Chelsea FC Stadium & Museum Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Chelsea FC Stadium & Museum Tour｜單買 £34｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "London Transport Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Transport Museum｜單買 £27｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Museum of Illusions London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Museum of Illusions London｜單買 £29｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Tottenham Hotspur Stadium tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Tottenham Hotspur Stadium tour｜單買 £32.3｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Royal Albert Hall Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Albert Hall Tour｜單買 £19｜London Pass+Explorer｜預約 NONE｜10% off Cafe Bar & Verdi Restaurant"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Royal Botanic Gardens, Kew",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Botanic Gardens, Kew｜單買 £17｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Paddington Bear(™) Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Paddington Bear(™) Experience｜單買 £34｜London Pass+Explorer｜預約 NONE｜20% off food & drink"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Shakespeare's Globe Theatre Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Shakespeare's Globe Theatre Tour｜單買 £28｜London Pass+Explorer｜預約 NONE｜10% shop discount"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Wembley Stadium Tour｜單買 £28｜London Pass+Explorer｜預約 NONE｜Unavailable until September 21"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Craft Beer Tour of the Bermondsey Beer Mile｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Street Art Walking Tour of London｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Churchill & World War 2 Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Twist Museum London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Twist Museum London｜單買 £24.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Activate Oxford Street",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Activate Oxford Street｜單買 £32.45｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Flip Out Canary Wharf 2-Hour Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Flip Out Canary Wharf 2-Hour Experience｜單買 £16.95｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "American History in London Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Harry Potter Walking Tour｜單買 £17｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Painted Hall at the Old Royal Naval College Greenwich",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Painted Hall at the Old Royal Naval College Greenwich｜單買 £19｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Bicycle Tour｜單買 £49.95｜London Pass+Explorer｜預約 REQUIRED｜Expert guide"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Crazy Golf – Swingers West End",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Crazy Golf – Swingers West End｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Food Tour of Soho & Covent Garden｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Notting Hill and Kensington Garden Walk with Royal Cream Tea｜單買 £59｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Historic Pub Tour of London｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Postal Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Postal Museum｜單買 £20.5｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Monument to the Great Fire of London",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Monument to the Great Fire of London｜單買 £7｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Guards Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Guards Museum｜單買 £11｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "West End Unlocked: Shortcuts, Secrets and Sweet Treats｜單買 £59｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Courtauld Gallery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Courtauld Gallery｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Camden Walking Tour｜單買 £14｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Apsley House",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Apsley House｜單買 £10.79｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "The Dare Skywalk",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Dare Skywalk｜單買 £40.8｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Wellington Arch",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Wellington Arch｜單買 £6.88｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Florence Nightingale Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Florence Nightingale Museum｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Beatles Walking Tour of Marylebone & Abbey Road｜單買 £17｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "London Bicycle Hire",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Bicycle Hire｜單買 £8｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "QUEENS Skate Dine Bowl｜單買 £16.75｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Ramses and the Pharaohs' Gold: The Exhibition",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Ramses and the Pharaohs' Gold: The Exhibition｜單買 £32.05｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Solve a Mystery: the Murder at Trafalgar Square",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Solve a Mystery: the Murder at Trafalgar Square｜單買 £34｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Highlights of Royal London Bike Tour｜單買 £42｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Secrets of London Bike Tour: Thames, Tower Bridge & Market｜單買 £45｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Golden Hinde",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Golden Hinde｜單買 £6｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Cartoon Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Cartoon Museum｜單買 £12｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Museum of Brands",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Museum of Brands｜單買 £14｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Solve A Mystery: the Murder at Buckingham Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Solve A Mystery: the Murder at Buckingham Palace｜單買 £34｜London Pass+Explorer｜預約 NONE"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Kia Oval Tour｜單買 £22｜London Pass+Explorer｜預約 REQUIRED"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "London Stadium Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "London Stadium Tour｜單買 £27｜London Pass+Explorer｜預約 NONE｜Store and coffee shop discounts!"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "The Royal Mews, Buckingham Palace｜單買 £18｜London Pass+Explorer｜預約 NONE｜Closed for the season"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Royal Observatory Greenwich & Prime Meridian｜單買 £24｜London Pass+Explorer｜預約 NONE｜Closed for renovations – reopens Spring 2027"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Jason’s Original Little Venice Canal Boat Trip｜單買 £19｜London Pass+Explorer｜預約 NONE｜Closed - back in April"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
        },
        {
          "sourceId": "lp_terms",
          "quote": "Admission to attractions is subject to the London Pass being valid and to there being sufficient credits remaining on the London Pass. All attractions are required to accept admission as outlined in the attraction offer for the London Pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each London Pass. We reserve the right to amend included attractions at any point."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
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
      "evidence": [
        {
          "sourceId": "lp_sites",
          "quote": "Wernher Collection at Ranger’s House｜單買 £12.32｜London Pass+Explorer｜預約 NONE｜Back in May"
        },
        {
          "sourceId": "lp_price",
          "quote": "Attraction access: Choose from 80 attractions"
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
    "note": "價格是大人（5～15 歲兒童票價格另計，這次沒讀）。任選 5 個景點（5 個 choices＝5 credits），沒有金額上限；買後一年內要啟用，啟用後 30 天內用完。景點清單 115 項裡有 80 項能用 Explorer，只標「London Pass」的 35 項（餐飲、一日遊等）Explorer 不能用，沒放進涵蓋。不含大眾運輸（FAQ）；交通說明頁寫「Access to Uberboat on all pass types」，但景點清單裡只有 City Cruises 24 Hour Thames River Pass（另有 2-Day Big Bus），兩處說法不同，這次沒把 Uber Boat 放進涵蓋，請另外對。The London Eye 官網標註「Closed Jan 11–24, 2027」（2027-01-11～24 休館），行程落在這段日期要自己注意。要預約的景點，預約就算用掉一天或一個名額；沒去或沒及時取消也照算。入場要出示 Go City App 或手機／列印的 PDF，確認信不行。票不能轉讓或給別人用。每個景點在票的有效期間只能進一次（條款：You may only visit an attraction on one occasion on each London Pass）。提前預約景點就算啟用，之後不能退票（條款）。一張票限一人用。",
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
        "sourceId": "lp_terms",
        "quote": "A 5-choice London Pass Explorer allows you to visit 5 attractions = 5 Credits"
      },
      {
        "sourceId": "lp_faq",
        "quote": "If you have an Explorer or Essentials Pass: your reservation will count as one of your choices."
      },
      {
        "sourceId": "lp_price",
        "quote": "Pick 2-7 attractions"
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
          "quote": "The London Pass® Explorer — from £65 — How it works: Pick 2-7 attractions — Attraction access: Choose from 80 attractions — Pass validity: Valid for one year from date of purchase — After activation: Valid for 30 days from first attraction visit — Best for: Seeing a set number of attractions and checking off your must-sees"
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
  "groupName": "The London Pass Explorer",
  "applicableArea": {
    "cities": [
      "倫敦"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。80 個景點與導覽任選 5 個，第一次使用起 30 天；不含地鐵公車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:20.611Z",
    "method": "autocheck+session_read"
  }
});
