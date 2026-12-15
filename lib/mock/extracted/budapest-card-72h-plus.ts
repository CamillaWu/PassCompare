import { PassSchema, type Pass } from "../../types/schema";

/**
 * Budapest Card 72 小時 PLUS：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bp_card_72h_plus 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bp_card_72h_plus-2026-12-09T19-39-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const BUDAPEST_CARD_72H_PLUS: Pass = PassSchema.parse({
  "id": "pass_ATT_BUD_BC72P",
  "name": "72 小時 PLUS",
  "category": "attraction",
  "price": 39990,
  "validity": {
    "type": "continuous_hours",
    "hours": 72,
    "lastDate": "2027-04-30"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "St. Stephen’s Hall",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nSt. Stephen’s Hall"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hungarian National Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nHungarian National Museum"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hungarian National Gallery",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nHungarian National Gallery"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Fine Arts",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nMuseum of Fine Arts"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kunsthalle Budapest (Műcsarnok)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nKunsthalle Budapest (Műcsarnok)"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Memento Park ‒ Statue Park Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nMemento Park ‒ Statue Park Museum"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ludwig Museum ‒ Museum of Contemporary Art",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nLudwig Museum ‒ Museum of Contemporary Art"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Budapest History Museum ‒ Medieval Jewish Prayer House",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nBudapest History Museum ‒ Medieval Jewish Prayer House"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Budapest History Museum ‒ Budapest Gallery",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nBudapest History Museum ‒ Budapest Gallery"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Budapest History Museum ‒ Kiscelli Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nBudapest History Museum ‒ Kiscelli Museum"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Budapest History Museum ‒ Aquincum Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nBudapest History Museum ‒ Aquincum Museum"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Budapest History Museum ‒ Castle Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nBudapest History Museum ‒ Castle Museum"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Budapest Hisotry Museum – Varga Imre Collection",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nBudapest Hisotry Museum – Varga Imre Collection"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Vasarely Museum Budapest",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nVasarely Museum Budapest"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Robert Capa Contemporary Photography Center",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nRobert Capa Contemporary Photography Center"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "House of the Hungarian Photographers ‒ Mai Manó House",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nHouse of the Hungarian Photographers ‒ Mai Manó House"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ferenc Hopp Museum of Asiatic Arts",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nFerenc Hopp Museum of Asiatic Arts"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Underground Railway Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nUnderground Railway Museum"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hungarian Museum of Trade and Tourism",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nHungarian Museum of Trade and Tourism"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Óbuda",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nMuseum of Óbuda"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Goldberger Textile Industry Collection",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "Free\nGoldberger Textile Industry Collection"
        },
        {
          "sourceId": "bpprice",
          "quote": "30+ free museums and attractions await you"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St. Lukács Thermal Bath and Swimming Pool",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "只收 14 歲以上入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nSt. Lukács Thermal Bath and Swimming Pool"
        },
        {
          "sourceId": "bpprice",
          "quote": "Enjoy free access to one of Budapest's oldest and most impressive thermal baths, the Szent Lukács Thermal Bath"
        },
        {
          "sourceId": "bpterms",
          "quote": "St. Lukács Thermal Bath and Swimming Pool is only open to visitors aged 14 and over."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lupa Beach",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nLupa Beach"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "遊船",
      "nameInTerms": "Cruise on the Danube",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "5 種觀光遊船任選 1 種，只能免費搭 1 次（原文沒列出這 5 種船的名稱）"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nCruise on the Danube"
        },
        {
          "sourceId": "bpterms",
          "quote": "You can choose from 5 sightseeing cruises, but you get only one free trip, if you hold a Budapest Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Walking tour Pest",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "英語導覽，週一、三、五、六、日 10:00 出發，不用事先報名，到集合點出示卡片就能參加"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nWalking tour Pest"
        },
        {
          "sourceId": "bpterms",
          "quote": "Tours starts at 10:00 on Mon, Wed, Fri, Sat, Sun."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Walking tour Buda",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nWalking tour Buda"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Zugliget Chairlift (Libegő)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nZugliget Chairlift (Libegő)"
        },
        {
          "sourceId": "bpterms",
          "quote": "The chairlift is free of charge in both directions with a Budapest Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Historic vehicles",
      "conditions": [
        {
          "kind": "other",
          "text": "官網產品頁寫歷史電車只在 5～10 月行駛（清單項目叫 Historic vehicles，這裡當作是同一項）"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nHistoric vehicles"
        },
        {
          "sourceId": "bpprice",
          "quote": "Between May and October, you can take a ride aboard the transport heritage trams running along the Danube"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Official budapest Castle Bus",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "清單標 Free，原文沒寫詳細條件"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nOfficial budapest Castle Bus"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "纜車",
      "nameInTerms": "Buda Castle Funicular",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先預訂票。產品頁寫一次免費搭乘，細項頁寫雙向免費，這裡保守照一次算"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "You can enjoy one free ride on one of Budapest’s most unique attractions: the more than 150-year-old Buda Castle Funicular, which connects Clark Ádám Square at the Buda end of the Chain Bridge with Buda Castle."
        },
        {
          "sourceId": "bpterms",
          "quote": "With Budapest Card Plus, it is free in both directions with a pre-booked ticket."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Széchenyi Thermal Bath and Swimming Pool",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "20% Discount\nSzéchenyi Thermal Bath and Swimming Pool"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Rudas Thermal Bath and Swimming Pool",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "20% Discount\nRudas Thermal Bath and Swimming Pool"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Palatinus Thermal Bath, Public and Wave Pool",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "20% Discount\nPalatinus Thermal Bath, Public and Wave Pool"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Római Bath",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "20% Discount\nRómai Bath"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Madame Tussauds Budapest",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "20% Discount\nMadame Tussauds Budapest"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "IKONO Budapest",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "15% Discount\nIKONO Budapest"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Museum of Illusions",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "15% Discount\nMuseum of Illusions"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Hungarian Jewish Museum and Archives",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "10% Discount\nHungarian Jewish Museum and Archives"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Synagogue in Kazinczy utca",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "10% Discount\nSynagogue in Kazinczy utca"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Hospital in the Rock — Nuclear Bunker",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpmus",
          "quote": "10% Discount\nHospital in the Rock — Nuclear Bunker"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "MAHART Evening Cruises",
      "offer": {
        "kind": "percent",
        "value": 25
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "25% Discount\nMAHART Evening Cruises"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Legenda City Cruises",
      "offer": {
        "kind": "percent",
        "value": 25
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "25% Discount\nLegenda City Cruises"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Jewish heritage tours",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "10% Discount\nJewish heritage tours"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Door-to-door airport transfer ‒ BUD airport, miniBUD",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "出示 Budapest Card 打折（價格不含，另外付錢）",
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "20% Discount\nDoor-to-door airport transfer ‒ BUD airport, miniBUD"
        },
        {
          "sourceId": "bpprice",
          "quote": "Choose from more than 30 discounted activities and services: you can take advantage of discounts between 10% and 25% with your city card"
        }
      ]
    },
    {
      "nameInTerms": "Brick – charge on-the-go, wherever you are",
      "offer": {
        "kind": "other",
        "text": "清單標「Free」，原文沒寫是什麼、有沒有次數或時間限制（名稱看起來是行動電源租借）"
      },
      "note": "只有清單標籤，沒有細項頁",
      "evidence": [
        {
          "sourceId": "bpspa",
          "quote": "Free\nBrick – charge on-the-go, wherever you are"
        }
      ]
    },
    {
      "nameInTerms": "Molnár's Lángos",
      "offer": {
        "kind": "gift",
        "text": "免費 1 份 lángos（匈牙利炸麵餅）"
      },
      "note": "只有 72 小時 PLUS 才有",
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "one free lángos at Molnár's Lángos"
        }
      ]
    },
    {
      "nameInTerms": "Molnár's Kürtőskalács",
      "offer": {
        "kind": "gift",
        "text": "免費 1 份 kürtőskalács（煙囪捲）"
      },
      "note": "只有 72 小時 PLUS 才有",
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "one free kürtőskalács at Molnár's Kürtőskalács"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "BKK",
            "aliases": [
              "BKV",
              "BKV Zrt.",
              "Budapesti Közlekedési Központ",
              "Budapesti Közlekedési Zrt.",
              "Budapest Transport Centre"
            ]
          }
        ],
        "modes": [
          "subway",
          "tram",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bpspa",
            "quote": "Travel unlimited in the capital during the validity period of the Budapest Card on BKK tram, trolleybus, metro and bus lines (including night routes), as well as on the suburban railways, regional buses, MÁV and GYSEV trains, and interurban buses, within the administrative boundaries of Budapest."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "MÁV",
            "aliases": [
              "MÁV-START",
              "MÁV Személyszállítási Zrt.",
              "MÁV-csoport",
              "MÁV Group"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "只限布達佩斯行政區界內的 MÁV 火車；原文沒寫艙等與加價列車的規定"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bpspa",
            "quote": "Travel unlimited in the capital during the validity period of the Budapest Card on BKK tram, trolleybus, metro and bus lines (including night routes), as well as on the suburban railways, regional buses, MÁV and GYSEV trains, and interurban buses, within the administrative boundaries of Budapest."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "GYSEV",
            "aliases": [
              "GYSEV Zrt.",
              "Győr-Sopron-Ebenfurti Vasút"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "只限布達佩斯行政區界內的 GYSEV 火車"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bpspa",
            "quote": "Travel unlimited in the capital during the validity period of the Budapest Card on BKK tram, trolleybus, metro and bus lines (including night routes), as well as on the suburban railways, regional buses, MÁV and GYSEV trains, and interurban buses, within the administrative boundaries of Budapest."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "BKK",
            "aliases": [
              "BKV",
              "BKV Zrt.",
              "Budapesti Közlekedési Központ",
              "Budapesti Közlekedési Zrt.",
              "Budapest Transport Centre"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "100E Airport Express"
            }
          ]
        },
        "certainty": "stated",
        "maxRides": 2,
        "evidence": [
          {
            "sourceId": "bpspa",
            "quote": "With the Budapest Card 72 hours PLUS, you can use the 100E Airport Express bus service once upon arrival and once upon departure at no cost."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "refund": {
      "kind": "refundable",
      "note": "只有熱感紙印的卡，在開始日期之前可到 BKK 櫃台退，每張收手續費 1,000 HUF；塑膠卡、網路購買的兌換券的退款規則原文沒寫（網路購買另有條款）。遺失、被偷、毀損不退款",
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "Budapest Cards issued on thermal paper may be refunded at any BKK in-person sales point prior to their start date of validity. The handling fee of 1,000 HUF per Budapest Card applies for refunds"
        },
        {
          "sourceId": "bpterms",
          "quote": "In the event of the loss, theft or destruction of the Budapest Card, the purchase price is non-refundable."
        }
      ]
    },
    "note": "卡片要填開始日期與時間，並寫上證件號碼（身分證或護照號碼）才有效；塗改、無法辨識或沒填完整的卡作廢、不補發",
    "evidence": [
      {
        "sourceId": "bpterms",
        "quote": "In the case of Budapest Cards issued as plastic cards, the cardholder must write the start date of validity (date, hour, minute) onto the card and validate it by providing an identification number (ID card number or passport number); while Budapest Cards issued on thermal paper contain this information in the printout. Based on the above, it is mandatory to indicate the start date of validity and the identification number (in the case of a thermal paper purchase: these details must be provided at the time of purchase) on the Budapest Card. Depending on the type of Budapest Card, it can be used for 24, 48, 72 or 96 hours from the start date of validity indicated on it."
      },
      {
        "sourceId": "bpterms",
        "quote": "Budapest Cards that have been altered, corrected, rendered illegible or not fully completed are invalid, and BKK Zrt. will not replace them."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "BKK in-person sales points",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "The Budapest Card can be purchased at the BKK in-person sales points listed in Annex 1, at BKK ticket vending machines, and through the BKK webshop accessible via the following link: https://bkk.hu/en/tickets-and-passes/budapest-card/. When purchasing via the webshop, you will receive a voucher for the cards you have purchased, which you can exchange for a Budapest Card at one of the redemption points listed on the voucher or at ticket vending machines (TVM)."
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "BKK ticket vending machines",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "The Budapest Card can be purchased at the BKK in-person sales points listed in Annex 1, at BKK ticket vending machines, and through the BKK webshop accessible via the following link: https://bkk.hu/en/tickets-and-passes/budapest-card/. When purchasing via the webshop, you will receive a voucher for the cards you have purchased, which you can exchange for a Budapest Card at one of the redemption points listed on the voucher or at ticket vending machines (TVM)."
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "BKK webshop",
      "url": "https://bkk.hu/en/tickets-and-passes/budapest-card/",
      "obtain": "exchange_required",
      "note": "網路買到的是兌換券（voucher），要到兌換點或售票機換成實體卡",
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "The Budapest Card can be purchased at the BKK in-person sales points listed in Annex 1, at BKK ticket vending machines, and through the BKK webshop accessible via the following link: https://bkk.hu/en/tickets-and-passes/budapest-card/. When purchasing via the webshop, you will receive a voucher for the cards you have purchased, which you can exchange for a Budapest Card at one of the redemption points listed on the voucher or at ticket vending machines (TVM)."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Budapest Card for 24 hours（四種標準卡價格與內容）｜BKK",
    "source_url": "https://bkk.hu/en/tickets-and-passes/prices/budapest-card-for-24-hours-valid-from-1-may-2026/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bpprice",
      "tier": "terms",
      "name": "Budapest Card for 24 hours（四種標準卡價格與內容）｜BKK",
      "url": "https://bkk.hu/en/tickets-and-passes/prices/budapest-card-for-24-hours-valid-from-1-may-2026/",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "bpterms",
      "tier": "terms",
      "name": "Budapest Card 72 hours PLUS／FLEXI／Terms and conditions of the physical Budapest Card｜BKK",
      "url": "https://bkk.hu/en/tickets-and-passes/budapest-card/terms-and-conditions-of-the-physical-budapest-card/",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "bpmus",
      "tier": "terms",
      "name": "Museums｜Budapest Card places of acceptance｜BKK",
      "url": "https://bkk.hu/en/tickets-and-passes/budapest-card/places-of-acceptance/museums/",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "bpspa",
      "tier": "terms",
      "name": "Budapest Card places of acceptance：Spa／Sightseeing／City transport｜BKK",
      "url": "https://bkk.hu/en/tickets-and-passes/budapest-card/places-of-acceptance/",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Budapest Card",
  "applicableArea": {
    "cities": [
      "布達佩斯"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。72 小時卡的全部內容，再加 100E 機場快線 2 趟、布達城堡纜車一次。2026 版卡用到 2027-04-30。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:32:58.736Z",
    "method": "autocheck+session_read"
  }
});
