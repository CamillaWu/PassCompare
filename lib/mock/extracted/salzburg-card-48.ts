import { PassSchema, type Pass } from "../../types/schema";

/**
 * Salzburg Card 48 hours：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish salzburg_card_48 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-salzburg_card_48-2026-12-08T05-54-59；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：Postbus｜巴士｜只有這些路線：120/121 as far as Elixhausen、
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 1 站（不完整）：Acharting｜來源衝突：sc_intro s
 *   - 不加（只有第 2 次、沒確認）：業者：Postbus｜巴士｜車站清單 6 站（不完整）：Elixhausen、Eugendorf、E
 *   - 路線範圍拆成一條一條：Obus（共 14 條）
 *   - 路線範圍拆成一條一條：Albus（共 14 條）
 *   - 「One-time free admission／One-time free admission; the ride back down the mountain is registered separately and must begin before the card has expired」28 條換成每處限一次（pipeline 設定，原文一字不差才換）
 */
export const SALZBURG_CARD_48: Pass = PassSchema.parse({
  "id": "pass_ATT_SZG_CARD48",
  "name": "48 小時",
  "category": "attraction",
  "price": 45,
  "validity": {
    "type": "continuous_hours",
    "hours": 48
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Sound of Music Salzburg",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Sound of Music Salzburg"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Toy Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Toy Museum"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg Christmas Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg Christmas Museum"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum der Moderne Salzburg Altstadt (Rupertinum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Museum der Moderne Salzburg Altstadt (Rupertinum)"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg Open Air Museum [Salzburger Freilichtmuseum]",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg Open Air Museum [Salzburger Freilichtmuseum]"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg Zoo Hellbrunn",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg Zoo Hellbrunn"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Georg Trakl’s Birthplace [Georg Trakl Geburtshaus]",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Georg Trakl’s Birthplace [Georg Trakl Geburtshaus]"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bible World",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Bible World"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg City Cruises",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg City Cruises"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stiegl-Brauwelt - an interactive world of beer",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Stiegl-Brauwelt - an interactive world of beer"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "DomQuartier Salzburg",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "DomQuartier Salzburg"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Folklore Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Folklore Museum"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Festival Halls - Guided Tours [Festspielhäuser Führungen]",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Festival Halls - Guided Tours [Festspielhäuser Führungen]"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hellbrunn Palace & Trick Fountains",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Hellbrunn Palace & Trick Fountains"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mönchsberg Lift",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mönchsberg Lift"
        },
        {
          "sourceId": "sc_faq",
          "quote": "Important: If you use the Untersbergbahn lift, the funicular at the fortress or the Mönchsberg Lift, the ride back down the mountain is registered separately: in other words, you must begin your ride down before the card has expired."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rainer Regimental Museum Salzburg",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Rainer Regimental Museum Salzburg"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hohensalzburg Fortress",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Hohensalzburg Fortress"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Natural History and Technology",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Museum of Natural History and Technology"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mozart's Birthplace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mozart's Birthplace"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum der Moderne Salzburg Mönchsberg",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Museum der Moderne Salzburg Mönchsberg"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mozart Audio and Visual Collection",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mozart Audio and Visual Collection"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Orangery Salzburg – Panorama | World Heritage",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Orangery Salzburg – Panorama | World Heritage"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St. Peter's Abbey - Salzburg Archabbey",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "St. Peter's Abbey - Salzburg Archabbey"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mozart Residence",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mozart Residence"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Funicular to the Fortress [FestungsBahn]",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Funicular to the Fortress [FestungsBahn]"
        },
        {
          "sourceId": "sc_faq",
          "quote": "Important: If you use the Untersbergbahn lift, the funicular at the fortress or the Mönchsberg Lift, the ride back down the mountain is registered separately: in other words, you must begin your ride down before the card has expired."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Marionette Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Marionette Museum"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fortress Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Fortress Museum"
        },
        {
          "sourceId": "sc_intro",
          "quote": "one-time FREE admission to all city tourist attractions and museums"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Untersberg Cable Car",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Untersberg Cable Car"
        },
        {
          "sourceId": "sc_faq",
          "quote": "Important: If you use the Untersbergbahn lift, the funicular at the fortress or the Mönchsberg Lift, the ride back down the mountain is registered separately: in other words, you must begin your ride down before the card has expired."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Obus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "1"
            },
            {
              "nameInTerms": "2"
            },
            {
              "nameInTerms": "3"
            },
            {
              "nameInTerms": "4"
            },
            {
              "nameInTerms": "5"
            },
            {
              "nameInTerms": "6"
            },
            {
              "nameInTerms": "7"
            },
            {
              "nameInTerms": "8"
            },
            {
              "nameInTerms": "9"
            },
            {
              "nameInTerms": "10"
            },
            {
              "nameInTerms": "11"
            },
            {
              "nameInTerms": "12"
            },
            {
              "nameInTerms": "13"
            },
            {
              "nameInTerms": "14"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "sc_faq",
            "quote": "Obus lines 1-14"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Albus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "20"
            },
            {
              "nameInTerms": "21"
            },
            {
              "nameInTerms": "22"
            },
            {
              "nameInTerms": "23"
            },
            {
              "nameInTerms": "24"
            },
            {
              "nameInTerms": "25"
            },
            {
              "nameInTerms": "26"
            },
            {
              "nameInTerms": "27"
            },
            {
              "nameInTerms": "28"
            },
            {
              "nameInTerms": "31"
            },
            {
              "nameInTerms": "34"
            },
            {
              "nameInTerms": "35"
            },
            {
              "nameInTerms": "36"
            },
            {
              "nameInTerms": "151"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "sc_faq",
            "quote": "Albus lines 20-28, 31, 34, 35, 36, 151"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Postbus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "120/121 as far as Elixhausen"
            },
            {
              "nameInTerms": "130/140 as far as Eugendorf"
            },
            {
              "nameInTerms": "160 as far as Elsbethen"
            },
            {
              "nameInTerms": "170 as far as Rif/Taxach"
            },
            {
              "nameInTerms": "180 as far as Großgmain"
            },
            {
              "nameInTerms": "181 as far as Walserberg"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案 sc_faq 明確列出 Postbus 指定路線及乘車上限範圍（如 120/121 至 Elixhausen 等）。",
        "evidence": [
          {
            "sourceId": "sc_faq",
            "quote": "Postbus lines\n120/121 as far as Elixhausen\n130/140 as far as Eugendorf\n160 as far as Elsbethen\n170 as far as Rif/Taxach\n180 as far as Großgmain\n181 as far as Walserberg"
          }
        ]
      },
      {
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Acharting"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "sc_intro states 'free travel on public transportation (except s-railways / S-Bahn!)', whereas sc_faq states that 'Suburban rail line S1 to Acharting' is included.",
        "evidence": [
          {
            "sourceId": "sc_intro",
            "quote": "free travel on public transportation (except s-railways / S-Bahn!)"
          },
          {
            "sourceId": "sc_faq",
            "quote": "Suburban rail line S1 to Acharting"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "s-railways / S-Bahn",
        "kind": "not_covered",
        "note": "sc_intro states s-railways / S-Bahn are excluded, while sc_faq includes line S1 up to Acharting.",
        "evidence": [
          {
            "sourceId": "sc_intro",
            "quote": "free travel on public transportation (except s-railways / S-Bahn!)"
          },
          {
            "sourceId": "sc_faq",
            "quote": "Suburban rail line S1 to Acharting"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "Unused cards may be canceled at any time free of charge. Please direct cancellation requests to cards@salzburg.info.",
      "evidence": [
        {
          "sourceId": "sc_faq",
          "quote": "Unused cards may be canceled at any time free of charge. Please direct cancellation requests to cards@salzburg.info."
        }
      ]
    },
    "note": "The booked card type (= validity period) and the name of the cardholder (= personalization) cannot be changed. Only the start date can be changed by directing a request to cards@salzburg.info.",
    "evidence": [
      {
        "sourceId": "sc_faq",
        "quote": "The booked card type (= validity period) and the name of the cardholder (= personalization) cannot be changed.\nOnly the start date can be changed. Please direct your request to cards@salzburg.info."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "online",
      "url": "https://www.salzburg.info/en/hotels-offers/salzburg-card",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "Digital: Enjoy the convenience of being able to buy the digital Salzburg Card online and use it immediately on your smartphone."
        },
        {
          "sourceId": "sc_prices",
          "quote": "You can go ahead and book your Salzburg Card online right now"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "hotel reception",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "In bank card format: Of course, you can also purchase a Salzburg Card that looks like a bank card. Available at the reception of your hotel, at all tourist information offices in and around Salzburg, at ticket bureaus and at the airport."
        },
        {
          "sourceId": "sc_prices",
          "quote": "pick one up at your hotel reception, at any tourist information office in and around the city, at ticket bureaus or at the airport."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "tourist information offices in and around Salzburg",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "Available at the reception of your hotel, at all tourist information offices in and around Salzburg, at ticket bureaus and at the airport."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "ticket bureaus",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "Available at the reception of your hotel, at all tourist information offices in and around Salzburg, at ticket bureaus and at the airport."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "airport",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "Available at the reception of your hotel, at all tourist information offices in and around Salzburg, at ticket bureaus and at the airport."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Salzburg Card Prices（英文官網）",
    "source_url": "https://www.salzburg.info/en/hotels-offers/salzburg-card/prices",
    "fetched_at": "2026-12-08T05:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "sc_prices",
      "tier": "terms",
      "name": "Salzburg Card Prices（英文官網）",
      "url": "https://www.salzburg.info/en/hotels-offers/salzburg-card/prices",
      "fetched_at": "2026-12-08T05:30:00Z"
    },
    {
      "id": "sc_intro",
      "tier": "terms",
      "name": "Salzburg Card 介紹（英文官網）",
      "url": "https://www.salzburg.info/en/hotels-offers/salzburg-card",
      "fetched_at": "2026-12-08T05:30:00Z"
    },
    {
      "id": "sc_free",
      "tier": "terms",
      "name": "Free with the Salzburg Card（免費入場清單，英文官網）",
      "url": "https://www.salzburg.info/en/hotels-offers/salzburg-card/free-admission",
      "fetched_at": "2026-12-08T05:30:00Z"
    },
    {
      "id": "sc_faq",
      "tier": "official_other",
      "name": "FAQs about the Salzburg Card（英文官網）",
      "url": "https://www.salzburg.info/en/hotels-offers/salzburg-card/faq",
      "fetched_at": "2026-12-08T05:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Salzburg Card",
  "priceByDate": [
    {
      "from": "01-01",
      "to": "03-31",
      "price": 41,
      "note": "淡季價（官網價格頁 2026）"
    },
    {
      "from": "11-01",
      "to": "12-31",
      "price": 41,
      "note": "淡季價（官網價格頁 2026）"
    }
  ],
  "applicableArea": {
    "cities": [
      "薩爾斯堡"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。薩爾斯堡市區景點各免費一次，加上市區公車，開始後 48 小時。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T06:12:52.881Z",
    "method": "autocheck+ai_verify"
  }
});
