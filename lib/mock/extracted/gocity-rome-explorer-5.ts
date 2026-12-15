import { PassSchema, type Pass } from "../../types/schema";

/**
 * Go City Rome Explorer Pass 5 choice：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish gocity_rome_explorer_5 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-gocity_rome_explorer_5-2026-12-09T19-31-04；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const GOCITY_ROME_EXPLORER_5: Pass = PassSchema.parse({
  "id": "pass_ATT_ROM_GCEX5",
  "name": "選 5 個",
  "category": "attraction",
  "price": 164,
  "validity": {
    "type": "consecutive_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Colosseum, Roman Forum and Palatine Hill with audio tour and multimedia video",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Colosseum, Roman Forum and Palatine Hill with audio tour and multimedia video — Without a pass: up to €45 — Book Early! · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Vatican Museums and Sistine Chapel - reserved entry",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Vatican Museums and Sistine Chapel - reserved entry — Without a pass: up to €59 — Skip the line · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Big Bus Rome Hop-On Hop-Off 1-Day Discover Ticket",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Big Bus Rome Hop-On Hop-Off 1-Day Discover Ticket — Without a pass: up to €36 — Special offer: 2nd day free until December 31st!"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Pizza-Making class with Prosecco & Premium Chianti Wine",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Pizza-Making class with Prosecco & Premium Chianti Wine — Without a pass: up to €58 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Castel Sant'Angelo hosted entrance & skip the line ticket with audio guide",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Castel Sant'Angelo hosted entrance & skip the line ticket with audio guide — Without a pass: up to €37 — Skip the line · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Pasta Class",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Pasta Class — Without a pass: up to €58 — Local pick! · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "St. Peter's Basilica Reserved Access + Audioguide & Hosted Entrance",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "St. Peter's Basilica Reserved Access + Audioguide & Hosted Entrance — Without a pass: up to €22"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Pantheon: Reserved Entrance with Audioguide",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Pantheon: Reserved Entrance with Audioguide — Without a pass: up to €18 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Catacombs guided tour with transfer",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Catacombs guided tour with transfer — Without a pass: up to €59 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Pasta, Ravioli & Tiramisù Cooking Class Near the Vatican",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Pasta, Ravioli & Tiramisù Cooking Class Near the Vatican — Without a pass: up to €82 — Limited availability - available until end of April · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Food Tour in Trastevere",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Food Tour in Trastevere — Without a pass: up to €55 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Doria Pamphilj Gallery Guided Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Doria Pamphilj Gallery Guided Tour — Without a pass: up to €45 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Pizza Feast next to the Trevi Fountain",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Pizza Feast next to the Trevi Fountain — Without a pass: up to €40 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Roman Forum and Palatine Hill Experience with Multimedia Video",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Roman Forum and Palatine Hill Experience with Multimedia Video — Without a pass: up to €39 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Santa Maria Maggiore Basilica including Dome Ticket, Audio Guide and Pope Francis's Tomb",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Santa Maria Maggiore Basilica including Dome Ticket, Audio Guide and Pope Francis's Tomb — Without a pass: up to €32 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Bike rental with Caracalla Baths",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Bike rental with Caracalla Baths — Without a pass: up to €45 — Free audioguide · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Altar of Fatherland Panoramic View, Skip the Line Ticket & Audio Guide",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Altar of Fatherland Panoramic View, Skip the Line Ticket & Audio Guide — Without a pass: up to €36 — Free audioguide · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Rome Food Tour for Breakfast Lovers",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Rome Food Tour for Breakfast Lovers — Without a pass: up to €28 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Navona, Pantheon & Trevi Fountain Guided Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Navona, Pantheon & Trevi Fountain Guided Tour — Without a pass: up to €20 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Pasta Lovers next to Dolcevita Street",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Pasta Lovers next to Dolcevita Street — Without a pass: up to €49 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Wine & Cheese tasting",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Wine & Cheese tasting — Without a pass: up to €40 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Bike Rental with Circo Massimo experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Bike Rental with Circo Massimo experience — Without a pass: up to €45 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Capitoline Museum & Audio Guide of the City of Rome",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Capitoline Museum & Audio Guide of the City of Rome — Without a pass: up to €36 — Skip the line · Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Happy Hour at Angie's by the Spanish Steps",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Happy Hour at Angie's by the Spanish Steps — Without a pass: up to €32 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Archaeological Area Largo Argentina with Audio guide",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Archaeological Area Largo Argentina with Audio guide — Without a pass: up to €20 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Trevi District Underground Guided Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Trevi District Underground Guided Tour — Without a pass: up to €40 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Opera Concert Experience in Rome – A Night of Italian Classics",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Opera Concert Experience in Rome – A Night of Italian Classics — Without a pass: up to €35 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Archeological Area of Ostia and Golf Cart Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Archeological Area of Ostia and Golf Cart Tour — Without a pass: up to €40 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Castel Gandolfo, Papal Apartments, Secret Gardens & Astrological Domes Guided Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Castel Gandolfo, Papal Apartments, Secret Gardens & Astrological Domes Guided Tour — Without a pass: up to €40 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Leonardo Da Vinci Museum Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Leonardo Da Vinci Museum Experience — Without a pass: up to €16 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Leonardo da Vinci Experience Museum Interactive Guided Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 頁面標「Booking required」）；預約就算用掉一個名額，沒去也算"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Leonardo da Vinci Experience Museum Interactive Guided Tour — Without a pass: up to €35 — Booking required"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Borghese Gallery with Audioguide",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Borghese Gallery with Audioguide — Without a pass: up to €55"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "1-Hour Golf Cart Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "1-Hour Golf Cart Experience — Without a pass: up to €35 — Booking recommended"
        },
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        },
        {
          "sourceId": "gc_terms",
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
      "note": "沒啟用的票，買後 90 天內可以退（2026-05-01 起購買）；啟用或使用後不能退，提前預約景點也算啟用",
      "evidence": [
        {
          "sourceId": "gc_terms",
          "quote": "If you purchased your pass on or after May 1 2026, you can cancel and receive a refund within 90 days beginning on the date of purchase."
        },
        {
          "sourceId": "gc_terms",
          "quote": "if you pre-book an attraction before your visit that will be considered an activation of a pass and a refund will not be available"
        }
      ]
    },
    "note": "價格是每位大人。條款：買後 12 個月內要啟用，啟用後 30 個日曆天內要用完買的景點數；用預約入口預約，也算用掉一個名額，而且算啟用。頁面的「Without a pass: up to €X」是 Go City 標的導覽或代訂價，只供參考；條款的 purse value 表只寫「N-choice 可以參觀 N 個景點」，沒有金額上限。不含大眾運輸。票不能轉讓或給別人用。「Papal Audience and St. Peter’s Basilica Guided Tour」頁面標「Currently unavailable」，沒放進涵蓋清單。每個景點在票的有效期間只能進一次（官網 FAQ）。",
    "evidence": [
      {
        "sourceId": "gc_terms",
        "quote": "Your pass can be activated at any time during the period of 12 months starting from the date of purchase"
      },
      {
        "sourceId": "gc_terms",
        "quote": "If you have an Explorer Pass: your reservation will count as one of your choices."
      },
      {
        "sourceId": "gc_terms",
        "quote": "A 2-choice Explorer Pass allows you to visit 2 attractions"
      },
      {
        "sourceId": "gc_rome",
        "quote": "*Prices shown per adult"
      },
      {
        "sourceId": "gc_terms",
        "quote": "While our passes don't include public transport"
      },
      {
        "sourceId": "gc_terms",
        "quote": "Our passes cannot be resold or used by more than one person."
      },
      {
        "sourceId": "gc_terms",
        "quote": "Sorry, you can only visit each attraction once per life of your pass."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Go City 官網",
      "url": "https://gocity.com/en/rome/passes/explorer",
      "evidence": [
        {
          "sourceId": "gc_rome",
          "quote": "Pick how many attractions you want to visit - choose from 34 attractions."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Go City Rome Explorer Pass 價格與景點清單（官網）",
    "source_url": "https://gocity.com/en/rome/passes/explorer",
    "fetched_at": "2026-12-09T12:10:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "gc_rome",
      "tier": "terms",
      "name": "Go City Rome Explorer Pass 價格與景點清單（官網）",
      "url": "https://gocity.com/en/rome/passes/explorer",
      "fetched_at": "2026-12-09T12:10:00Z"
    },
    {
      "id": "gc_terms",
      "tier": "terms",
      "name": "Go City Rome 使用條款與 FAQ（官網）",
      "url": "https://gocity.com/en/rome/terms",
      "fetched_at": "2026-12-09T12:10:00Z"
    }
  ],
  "flags": [],
  "groupName": "Go City 羅馬 Explorer",
  "applicableArea": {
    "cities": [
      "羅馬"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。33 個景點與導覽任選 5 個，第一次使用起 30 天；多數要預約。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:35:35.071Z",
    "method": "autocheck+session_read"
  }
});
