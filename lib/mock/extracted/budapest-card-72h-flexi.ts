import { PassSchema, type Pass } from "../../types/schema";

/**
 * Budapest Card 72 小時 FLEXI：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bp_card_72h_flexi 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bp_card_72h_flexi-2026-12-09T19-39-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 排除加短名：100E Airport Express → 100E
 */
export const BUDAPEST_CARD_72H_FLEXI: Pass = PassSchema.parse({
  "id": "pass_ATT_BUD_BC72F",
  "name": "72 小時 FLEXI",
  "category": "attraction",
  "price": 27990,
  "validity": {
    "type": "continuous_hours",
    "hours": 72,
    "lastDate": "2027-04-30"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Lukács Thermal Bath",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "只收 14 歲以上入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "admission to Lukács Thermal Bath"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "guided walking tour in Pest and/or Buda",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文寫「Pest 和／或 Buda」，不確定能不能兩邊都參加；這裡保守只算選 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "guided walking tour in Pest and/or Buda"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Folklore Show with dinner at GastroCellar",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "a themed Folklore Show with dinner at GastroCellar"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "nameInTerms": "Official Budapest Castle Bus",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "travel on the Official Budapest Castle Bus"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "6",
      "nameInTerms": "BKV cruise",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 6 項：4 種遊船只能選 1 種，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "one of the following sightseeing cruises: BKV cruise / Sightseeing Cruise / Duna Bella daytime sightseeing cruise / Daytime & evening historical sightseeing cruise"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "6",
      "nameInTerms": "Sightseeing Cruise",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 6 項：4 種遊船只能選 1 種，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "one of the following sightseeing cruises: BKV cruise / Sightseeing Cruise / Duna Bella daytime sightseeing cruise / Daytime & evening historical sightseeing cruise"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "6",
      "nameInTerms": "Duna Bella daytime sightseeing cruise",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 6 項：4 種遊船只能選 1 種，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "one of the following sightseeing cruises: BKV cruise / Sightseeing Cruise / Duna Bella daytime sightseeing cruise / Daytime & evening historical sightseeing cruise"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "6",
      "nameInTerms": "Daytime & evening historical sightseeing cruise",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 6 項：4 種遊船只能選 1 種，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "one of the following sightseeing cruises: BKV cruise / Sightseeing Cruise / Duna Bella daytime sightseeing cruise / Daytime & evening historical sightseeing cruise"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "7",
      "nameInTerms": "Budapest History Museum – Castle Museum and the St. Stephen’s Hall",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 7 項：4 處景點只能選 1 處，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "free admission to one of the following popular attractions: Budapest History Museum – Castle Museum and the St. Stephen’s Hall / Hungarian National Gallery / Hungarian National Museum / MOL Campus SkyDeck"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "7",
      "nameInTerms": "Hungarian National Gallery",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 7 項：4 處景點只能選 1 處，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "free admission to one of the following popular attractions: Budapest History Museum – Castle Museum and the St. Stephen’s Hall / Hungarian National Gallery / Hungarian National Museum / MOL Campus SkyDeck"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "7",
      "nameInTerms": "Hungarian National Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 7 項：4 處景點只能選 1 處，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "free admission to one of the following popular attractions: Budapest History Museum – Castle Museum and the St. Stephen’s Hall / Hungarian National Gallery / Hungarian National Museum / MOL Campus SkyDeck"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 5,
      "quotaSlot": "7",
      "nameInTerms": "MOL Campus SkyDeck",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "第 7 項：4 處景點只能選 1 處，佔 1 個名額"
        }
      ],
      "evidence": [
        {
          "sourceId": "bpterms",
          "quote": "With the card, you can freely choose 5 out of the following 7 programmes, which you can use free of charge:"
        },
        {
          "sourceId": "bpterms",
          "quote": "free admission to one of the following popular attractions: Budapest History Museum – Castle Museum and the St. Stephen’s Hall / Hungarian National Gallery / Hungarian National Museum / MOL Campus SkyDeck"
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
            "sourceId": "bpterms",
            "quote": "With the card, you can also use the Budapest public transport system free of charge."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "100E Airport Express",
        "kind": "not_covered",
        "note": "100E 機場快線來回是 7 項任選 5 的其中一項（佔名額），這裡不放進涵蓋，一律當作要付錢（保守）",
        "evidence": [
          {
            "sourceId": "bpterms",
            "quote": "round-trip travel between the airport and the city centre on the 100E Airport Express bus"
          }
        ]
      },
      {
        "nameInTerms": "100E",
        "kind": "not_covered",
        "note": "100E 機場快線來回是 7 項任選 5 的其中一項（佔名額），這裡不放進涵蓋，一律當作要付錢（保守）（Google 路線名多半只寫「100E」）",
        "evidence": [
          {
            "sourceId": "bpterms",
            "quote": "round-trip travel between the airport and the city centre on the 100E Airport Express bus"
          }
        ]
      }
    ]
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
    "source_name": "Budapest Card 72 hours PLUS／FLEXI／Terms and conditions of the physical Budapest Card｜BKK",
    "source_url": "https://bkk.hu/en/tickets-and-passes/budapest-card/terms-and-conditions-of-the-physical-budapest-card/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bpterms",
      "tier": "terms",
      "name": "Budapest Card 72 hours PLUS／FLEXI／Terms and conditions of the physical Budapest Card｜BKK",
      "url": "https://bkk.hu/en/tickets-and-passes/budapest-card/terms-and-conditions-of-the-physical-budapest-card/",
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
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。BKK 大眾運輸 72 小時，加 7 項任選 5 項（盧卡奇溫泉、徒步導覽、民俗晚餐秀、城堡巴士、遊船 4 選 1、景點 4 選 1；100E 機場快線那項不算錢）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T18:59:29.987Z",
    "method": "autocheck+session_read"
  }
});
