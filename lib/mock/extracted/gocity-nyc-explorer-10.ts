import { PassSchema, type Pass } from "../../types/schema";

/**
 * Go City New York Explorer Pass 10 choices：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nyc_gc_explorer_10 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nyc_gc_explorer_10-2026-12-11T13-12-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const GOCITY_NYC_EX10: Pass = PassSchema.parse({
  "id": "pass_ATT_NYC_GCEX10",
  "name": "Explorer 選 10 個",
  "category": "attraction",
  "price": 299,
  "validity": {
    "type": "consecutive_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Empire State Building Observation Deck",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Empire State Building Observation Deck｜單買 $66｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED｜Sunset entry available"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Edge Immersive Observation Deck",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Edge Immersive Observation Deck｜單買 $68.51｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Top of the Rock Observatory",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Top of the Rock Observatory｜單買 $60｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "One World Observatory",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "One World Observatory｜單買 $51｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED｜Sunset entry available"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Big Bus 2-Day Downtown & Uptown Hop-on Hop-off Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Big Bus 2-Day Downtown & Uptown Hop-on Hop-off Tour｜單買 $87｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "American Museum of Natural History",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "American Museum of Natural History｜單買 $43｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Museum of Modern Art (MoMA)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Museum of Modern Art (MoMA)｜單買 $30｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Must See"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "9/11 Memorial and Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "9/11 Memorial and Museum｜單買 $36｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Intrepid Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Intrepid Museum｜單買 $38｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Central Park Full Day Bike Rental by Unlimited Biking",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Central Park Full Day Bike Rental by Unlimited Biking｜單買 $51.69｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Madame Tussauds New York + Jumanji: Safari Tours 4D Expedition",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Madame Tussauds New York + Jumanji: Safari Tours 4D Expedition｜單買 $37.02｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Museum of Broadway",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Museum of Broadway｜單買 $42.82｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Brand New!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Mercer Labs – Museum of Art and Technology",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Mercer Labs – Museum of Art and Technology｜單買 $56.62｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Free gift!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Circle Line NYC Landmarks Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Circle Line NYC Landmarks Cruise｜單買 $45｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Vessel",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Vessel｜單買 $15.25｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Statue of Liberty and Ellis Island Ferry",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Statue of Liberty and Ellis Island Ferry｜單買 $26｜Explorer+All-Inclusive｜預約 REQUIRED｜Book Early!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Whitney Museum of American Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Whitney Museum of American Art｜單買 $30｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Statue at Sunset Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Statue at Sunset Cruise｜單買 $34｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Exclusive to Go City"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Guggenheim Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Guggenheim Museum｜單買 $30｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Madison Square Garden Tour Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Madison Square Garden Tour Experience｜單買 $48｜Explorer+All-Inclusive｜預約 NONE｜Behind-the-scenes!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "RiseNY",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "RiseNY｜單買 $43.55｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Rockefeller Center Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Rockefeller Center Tour｜單買 $35｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Luna Park at Coney Island",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Luna Park at Coney Island｜單買 $54.99｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Yankee Stadium - Classic Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Yankee Stadium - Classic Tour｜單買 $47.95｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Beast Speedboat Ride",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Beast Speedboat Ride｜單買 $34｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Central Park Bike Tour by Unlimited Biking",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Central Park Bike Tour by Unlimited Biking｜單買 $48.99｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Barclays Center Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Barclays Center Tour｜單買 $35｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "NYC Bus Tour of Bronx, Brooklyn, and Queens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "NYC Bus Tour of Bronx, Brooklyn, and Queens｜單買 $85｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Museum of Sex New York",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Museum of Sex New York｜單買 $44.64｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Harbor Lights Cruise: Circle Line Sightseeing",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Harbor Lights Cruise: Circle Line Sightseeing｜單買 $55｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Harlem Gospel Tour (Sunday Service)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Harlem Gospel Tour (Sunday Service)｜單買 $59｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "9/11 Museum Workshop: Hands-On 9/11 Exhibit",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "9/11 Museum Workshop: Hands-On 9/11 Exhibit｜單買 $32.89｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Central Park Electric Scooter Rental – 1 HR",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Central Park Electric Scooter Rental – 1 HR｜單買 $24.5｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "SPYSCAPE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "SPYSCAPE｜單買 $53.35｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "LEGOLAND Goshen",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "LEGOLAND Goshen｜單買 $89｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Best of NYC Cruise: Circle Line Sightseeing",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Best of NYC Cruise: Circle Line Sightseeing｜單買 $52｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Radio City Music Hall Tour Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Radio City Music Hall Tour Experience｜單買 $44｜Explorer+All-Inclusive｜預約 NONE｜Behind-the-scenes!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Brooklyn Bridge and DUMBO Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Brooklyn Bridge and DUMBO Walking Tour｜單買 $49｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "NYC TV & Movie Bus Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "NYC TV & Movie Bus Tour｜單買 $70.55｜Explorer+All-Inclusive｜預約 REQUIRED｜Special discounts on additional tours!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "St. Patrick's Cathedral Tour with Express Entry",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "St. Patrick's Cathedral Tour with Express Entry｜單買 $22.97｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Liberty Cruise: Circle Line Sightseeing",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Liberty Cruise: Circle Line Sightseeing｜單買 $34｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Carnegie Hall Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Carnegie Hall Tour｜單買 $25｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Food On Foot Tours",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Food On Foot Tours｜單買 $59｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Brooklyn Bridge Bike Rental (Full Day) by Unlimited Biking",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Brooklyn Bridge Bike Rental (Full Day) by Unlimited Biking｜單買 $51.69｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "See 30+ Top New York Sights Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "See 30+ Top New York Sights Walking Tour｜單買 $63.05｜Explorer+All-Inclusive｜預約 REQUIRED｜Exclusive to Go City"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Speakeasy Pub and Prohibition History Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Speakeasy Pub and Prohibition History Tour｜單買 $42.4｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Pride Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Pride Walking Tour｜單買 $34.46｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "SEA LIFE Aquarium New Jersey",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "SEA LIFE Aquarium New Jersey｜單買 $41.37｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "LEGOLAND® Discovery Center New Jersey",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "LEGOLAND® Discovery Center New Jersey｜單買 $41.37｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Catacombs by Candlelight Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Catacombs by Candlelight Tour｜單買 $38｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "SoHo – Little Italy – Chinatown Neighborhood Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "SoHo – Little Italy – Chinatown Neighborhood Walking Tour｜單買 $39｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "New York Highlights Bike Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "New York Highlights Bike Tour｜單買 $86.16｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Liberty Super Express Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Liberty Super Express Cruise｜單買 $29｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Brooklyn Bridge Guided Bike Tour by Unlimited Biking",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Brooklyn Bridge Guided Bike Tour by Unlimited Biking｜單買 $63.18｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "ARTECHOUSE New York",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "ARTECHOUSE New York｜單買 $26.13｜Explorer+All-Inclusive｜預約 NONE｜50% off drinks!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Clipper City Tall Ship: Daytime Sail - Manhattan by Sail",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Clipper City Tall Ship: Daytime Sail - Manhattan by Sail｜單買 $79.32｜Explorer+All-Inclusive｜預約 REQUIRED｜Special discounts on additional sails!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Brooklyn Botanic Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Brooklyn Botanic Garden｜單買 $22｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Central Park TV & Movie Sites Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Central Park TV & Movie Sites Walking Tour｜單買 $42.8｜Explorer+All-Inclusive｜預約 REQUIRED｜Special discounts on additional tours!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Museum of The City of New York",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Museum of The City of New York｜單買 $23｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Marvel & DC Superheroes Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Marvel & DC Superheroes Walking Tour｜單買 $39｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "How Money Was Made: Wall Street Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "How Money Was Made: Wall Street Walking Tour｜單買 $49｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Official Chinatown Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Official Chinatown Walking Tour｜單買 $38｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The New York Botanical Garden: Garden Pass",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The New York Botanical Garden: Garden Pass｜單買 $35｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Graffiti & Street Art Walking Tour in Brooklyn",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Graffiti & Street Art Walking Tour in Brooklyn｜單買 $32｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Deno's Wonder Wheel at Coney Island",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Deno's Wonder Wheel at Coney Island｜單買 $12｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Official Little Italy Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Official Little Italy Walking Tour｜單買 $38｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Bar Lounge & Rooftop Tour NYC",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Bar Lounge & Rooftop Tour NYC｜單買 $38.16｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Shake, Rattle & Roll Dueling Pianos Show",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Weekends only」，標註期間或過了期限就用不了"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Shake, Rattle & Roll Dueling Pianos Show｜單買 $35.99｜Explorer+All-Inclusive｜預約 NONE｜Weekends only"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Harlem Jazz Series",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Harlem Jazz Series｜單買 $32.5｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Harlem Gospel Concert by Harlem One Stop",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Harlem Gospel Concert by Harlem One Stop｜單買 $30｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Cathedral Church of St. John the Divine - General Admission",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Cathedral Church of St. John the Divine - General Admission｜單買 $15｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Museum of Arts and Design",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Museum of Arts and Design｜單買 $20｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Cooper Hewitt, Smithsonian Design Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Cooper Hewitt, Smithsonian Design Museum｜單買 $22｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "NYC Boroughs: Brooklyn, The Bronx, Harlem, Queens and Coney Island",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "NYC Boroughs: Brooklyn, The Bronx, Harlem, Queens and Coney Island｜單買 $99｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Bowery Historic District Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Bowery Historic District Walking Tour｜單買 $38｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Lower East Side Food and Culture Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Lower East Side Food and Culture Walking Tour｜單買 $40｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "New York City News Media Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "New York City News Media Walking Tour｜單買 $39｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Greenwich Village at Night Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Greenwich Village at Night Walking Tour｜單買 $39｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Masters of the Camera NYC Rooftop Photoshoot",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Masters of the Camera NYC Rooftop Photoshoot｜單買 $50｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Cultural Walking Tours of Harlem by Harlem One Stop",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Cultural Walking Tours of Harlem by Harlem One Stop｜單買 $30｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The New York Historical",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The New York Historical｜單買 $24｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Museum of Jewish Heritage",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Museum of Jewish Heritage｜單買 $18｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Best of Brooklyn Walking Tour in Williamsburg",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Best of Brooklyn Walking Tour in Williamsburg｜單買 $32｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Fraunces Tavern® Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Fraunces Tavern® Museum｜單買 $10｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "NYC Slavery & Underground Railroad Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "NYC Slavery & Underground Railroad Walking Tour｜單買 $49｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Ghosts of Greenwich Village Tours",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Ghosts of Greenwich Village Tours｜單買 $39｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Museum at Eldridge Street",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Museum at Eldridge Street｜單買 $15｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "International Center of Photography",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "International Center of Photography｜單買 $18｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "South Street Seaport Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "South Street Seaport Museum｜單買 $20｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Staten Island Zoo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Staten Island Zoo｜單買 $10｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Surrey Bike Rental on Governors Island",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Surrey Bike Rental on Governors Island｜單買 $47.1｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Snug Harbor Cultural Center & Botanical Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Snug Harbor Cultural Center & Botanical Garden｜單買 $5｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "The Paley Center for Media",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Paley Center for Media｜單買 $21.5｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Solve The Murder by The Empire State Building",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Solve The Murder by The Empire State Building｜單買 $21｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "MoMA PS1",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "MoMA PS1｜單買 $0｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Staten Island Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Staten Island Museum｜單買 $8｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Staten Island Children's Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Staten Island Children's Museum｜單買 $8｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "New York Yankees Game Tickets",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "官網標註「Closed - back in spring」，標註期間或過了期限就用不了"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "New York Yankees Game Tickets｜單買 $55.8｜Explorer+All-Inclusive｜預約 NONE｜Closed - back in spring"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Holiday Markets & Christmas Lights Walking Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        },
        {
          "kind": "other",
          "text": "官網標註「Seasonal」，標註期間或過了期限就用不了"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Holiday Markets & Christmas Lights Walking Tour｜單買 $49｜Explorer+All-Inclusive｜預約 REQUIRED｜Seasonal"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Christmas Lights Walking Tour of Brooklyn",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Christmas Lights Walking Tour of Brooklyn｜單買 $25｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Snug Harbor Winter Lantern Festival",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Snug Harbor Winter Lantern Festival｜單買 $28.57｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Banksy Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Banksy Museum｜單買 $30｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Spanish Guided Tour - NYC Boroughs: Brooklyn, The Bronx, Harlem, Queens and Coney Island",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Spanish Guided Tour - NYC Boroughs: Brooklyn, The Bronx, Harlem, Queens and Coney Island｜單買 $99｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "2 Hour Rollerblade Rental in Central Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "2 Hour Rollerblade Rental in Central Park｜單買 $28｜Explorer+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 10,
      "nameInTerms": "Starship Landmarks Downtown 90-minute Sightseeing Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Starship Landmarks Downtown 90-minute Sightseeing Cruise｜單買 $39.99｜Explorer+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_price",
          "quote": "Pick 2-10 attractions"
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Mercer Labs – Museum of Art and Technology",
      "offer": {
        "kind": "gift",
        "text": "官網標註 Free gift!，沒寫是什麼"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Mercer Labs – Museum of Art and Technology｜單買 $56.62｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Free gift!"
        }
      ]
    },
    {
      "nameInTerms": "NYC TV & Movie Bus Tour",
      "offer": {
        "kind": "other",
        "text": "官網只寫「Special discounts on additional tours!」，沒寫折扣多少"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "NYC TV & Movie Bus Tour｜單買 $70.55｜Explorer+All-Inclusive｜預約 REQUIRED｜Special discounts on additional tours!"
        }
      ]
    },
    {
      "nameInTerms": "ARTECHOUSE New York",
      "offer": {
        "kind": "percent",
        "value": 50
      },
      "note": "折扣範圍：drinks（官網標註原文：50% off drinks!）",
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "ARTECHOUSE New York｜單買 $26.13｜Explorer+All-Inclusive｜預約 NONE｜50% off drinks!"
        }
      ]
    },
    {
      "nameInTerms": "Clipper City Tall Ship: Daytime Sail - Manhattan by Sail",
      "offer": {
        "kind": "other",
        "text": "官網只寫「Special discounts on additional sails!」，沒寫折扣多少"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Clipper City Tall Ship: Daytime Sail - Manhattan by Sail｜單買 $79.32｜Explorer+All-Inclusive｜預約 REQUIRED｜Special discounts on additional sails!"
        }
      ]
    },
    {
      "nameInTerms": "Central Park TV & Movie Sites Walking Tour",
      "offer": {
        "kind": "other",
        "text": "官網只寫「Special discounts on additional tours!」，沒寫折扣多少"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Central Park TV & Movie Sites Walking Tour｜單買 $42.8｜Explorer+All-Inclusive｜預約 REQUIRED｜Special discounts on additional tours!"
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
      "note": "沒啟用的票，買後 90 天內可退；2026-05-01 以前買的是 30 天；啟用後不能退",
      "evidence": [
        {
          "sourceId": "gc_price",
          "quote": "How can I get a refund? Our cancelation policy gives you 90 days from your purchase date to return any non-activated passes. If you purchased before May 1, 2026, you'll still be entitled to our 30-day refund policy."
        },
        {
          "sourceId": "gc_price",
          "quote": "Free cancellation within 90 days of purchase: Yes / Yes / Yes"
        }
      ]
    },
    "note": "價格是大人（3～12 歲兒童票價格另計，這次沒讀）。任選 10 個景點，買後一年內要啟用、啟用後 30 天內用完。景點清單 109 項裡 105 項能用 Explorer，只標「All-Inclusive」的 4 項（Artisanal Lunch、Butterbeer、Rodney's 喜劇秀、Ghirardelli 熱可可）Explorer 不能用，沒放進涵蓋。每個景點在票的有效期間只能進一次（FAQ）。不含大眾運輸（FAQ）。票不能轉讓或給別人用。沒啟用的票買後 90 天內可退（2026-05-01 以前買的是 30 天）。官網景點清單的預約欄標 REQUIRED 的要先預約。條款全文（2026-09）搜尋過，沒有像倫敦那樣的金額上限（credits／purse value）段落，所以全包票沒有金額上限可填。",
    "evidence": [
      {
        "sourceId": "gc_price",
        "quote": "Pass validity: Valid for one year from date of purchase（三種都是）"
      },
      {
        "sourceId": "gc_terms",
        "quote": "Your pass will be activated on the date when you first use it at an attraction (the activation date). Your pass can be activated at any time during the period of 12 months starting from the date of purchase (a period of 24 months for passes purchased before 1 April 2025)."
      },
      {
        "sourceId": "gc_price",
        "quote": "Sorry, you can only visit each attraction once per life of your pass."
      },
      {
        "sourceId": "gc_terms",
        "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
      },
      {
        "sourceId": "gc_price",
        "quote": "While our passes don't include public transport, they do have a variety of tours and sightseeing buses to choose from."
      },
      {
        "sourceId": "gc_price",
        "quote": "Can other people use my pass? ... Our passes cannot be resold or used by more than one person."
      },
      {
        "sourceId": "gc_price",
        "quote": "How it works: Pick 1 viewing deck + 2 top attractions / Pick 2-10 attractions / Pick 1-10 days"
      },
      {
        "sourceId": "gc_price",
        "quote": "Explorer Pass: Pick how many attractions you want to visit - choose from 105 attractions."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Go City 紐約官網（gocity.com）",
      "url": "https://gocity.com/en/new-york/passes/explorer",
      "evidence": [
        {
          "sourceId": "gc_price",
          "quote": "來源：https://gocity.com/en/new-york/passes/essentials"
        },
        {
          "sourceId": "gc_price",
          "quote": "Explorer Pass: Pick how many attractions you want to visit - choose from 105 attractions."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Go City New York 票種、價格與 FAQ（官網）",
    "source_url": "https://gocity.com/en/new-york/passes/all-inclusive",
    "fetched_at": "2026-12-10T03:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "gc_price",
      "tier": "terms",
      "name": "Go City New York 票種、價格與 FAQ（官網）",
      "url": "https://gocity.com/en/new-york/passes/all-inclusive",
      "fetched_at": "2026-12-10T03:00:00Z"
    },
    {
      "id": "gc_sites",
      "tier": "terms",
      "name": "Go City New York 景點清單（官網）",
      "url": "https://gocity.com/en/new-york/attractions?productType=all-inclusive",
      "fetched_at": "2026-12-10T03:00:00Z"
    },
    {
      "id": "gc_terms",
      "tier": "terms",
      "name": "Go City New York 使用條款（官網，節錄）",
      "url": "https://gocity.com/en/new-york/terms",
      "fetched_at": "2026-12-10T03:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Go City 紐約",
  "applicableArea": {
    "cities": [
      "紐約"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。100 多個景點與導覽任選 10 個，第一次使用起 30 天；不含地鐵公車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:24.943Z",
    "method": "autocheck+session_read"
  }
});
