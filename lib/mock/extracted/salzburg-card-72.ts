import { PassSchema, type Pass } from "../../types/schema";

/**
 * Salzburg Card 72 hours：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish salzburg_card_72 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-salzburg_card_72-2026-12-08T05-58-31；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 1 站（不完整）：Acharting｜來源衝突：條款檔案 sc_in
 *   - 路線範圍拆成一條一條：Obus（共 14 條）
 *   - 路線範圍拆成一條一條：Albus（共 14 條）
 */
export const SALZBURG_CARD_72: Pass = PassSchema.parse({
  "id": "pass_ATT_SZG_CARD72",
  "name": "72 小時",
  "category": "attraction",
  "price": 49,
  "validity": {
    "type": "continuous_hours",
    "hours": 72
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Sound of Music Salzburg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Sound of Music Salzburg"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Toy Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Toy Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg Christmas Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg Christmas Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum der Moderne Salzburg Altstadt (Rupertinum)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Museum der Moderne Salzburg Altstadt (Rupertinum)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg Open Air Museum [Salzburger Freilichtmuseum]",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg Open Air Museum [Salzburger Freilichtmuseum]"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg Zoo Hellbrunn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg Zoo Hellbrunn"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Georg Trakl’s Birthplace [Georg Trakl Geburtshaus]",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Georg Trakl’s Birthplace [Georg Trakl Geburtshaus]"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bible World",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Bible World"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salzburg City Cruises",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Salzburg City Cruises"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stiegl-Brauwelt - an interactive world of beer",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Stiegl-Brauwelt - an interactive world of beer"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "DomQuartier Salzburg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "DomQuartier Salzburg"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Folklore Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Folklore Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Festival Halls - Guided Tours [Festspielhäuser Führungen]",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Festival Halls - Guided Tours [Festspielhäuser Führungen]"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hellbrunn Palace & Trick Fountains",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Hellbrunn Palace & Trick Fountains"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mönchsberg Lift",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mönchsberg Lift"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rainer Regimental Museum Salzburg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Rainer Regimental Museum Salzburg"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hohensalzburg Fortress",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Hohensalzburg Fortress"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Natural History and Technology",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Museum of Natural History and Technology"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mozart's Birthplace",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mozart's Birthplace"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum der Moderne Salzburg Mönchsberg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Museum der Moderne Salzburg Mönchsberg"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mozart Audio and Visual Collection",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mozart Audio and Visual Collection"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Orangery Salzburg – Panorama | World Heritage",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Orangery Salzburg – Panorama | World Heritage"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St. Peter's Abbey - Salzburg Archabbey",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "St. Peter's Abbey - Salzburg Archabbey"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mozart Residence",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Mozart Residence"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Funicular to the Fortress [FestungsBahn]",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Funicular to the Fortress [FestungsBahn]"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Marionette Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Marionette Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fortress Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Fortress Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Untersberg Cable Car",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sc_free",
          "quote": "Untersberg Cable Car"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "cultural events and concerts",
      "offer": {
        "kind": "other",
        "text": "attractive discounts"
      },
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "attractive discounts on cultural events and concerts"
        }
      ]
    },
    {
      "nameInTerms": "many excursion destinations",
      "offer": {
        "kind": "other",
        "text": "additional discounts"
      },
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "additional discounts at many excursion destinations"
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
        "certainty": "stated",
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
        "certaintyNote": "條款檔案 sc_intro 記載「except s-railways / S-Bahn!」，但官方常見問題 sc_faq 記載包含「Suburban rail line S1 to Acharting」。",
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
        "note": "sc_intro 說明不含 S-Bahn，但 sc_faq 例外包含 S1 至 Acharting。",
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
      "kind": "refundable",
      "note": "Unused cards may be canceled at any time free of charge. Please direct cancellation requests to cards@salzburg.info.",
      "evidence": [
        {
          "sourceId": "sc_faq",
          "quote": "Unused cards may be canceled at any time free of charge. Please direct cancellation requests to cards@salzburg.info."
        }
      ]
    },
    "note": "The booked card type (= validity period) and the name of the cardholder (= personalization) cannot be changed. Only the start date can be changed. Please direct your request to cards@salzburg.info.",
    "evidence": [
      {
        "sourceId": "sc_faq",
        "quote": "The booked card type (= validity period) and the name of the cardholder (= personalization) cannot be changed. Only the start date can be changed. Please direct your request to cards@salzburg.info."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "online",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "sc_intro",
          "quote": "Enjoy the convenience of being able to buy the digital Salzburg Card online and use it immediately on your smartphone."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "hotel reception",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_prices",
          "quote": "pick one up at your hotel reception"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "tourist information office in and around the city",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_prices",
          "quote": "at any tourist information office in and around the city"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "ticket bureaus",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_prices",
          "quote": "at ticket bureaus"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "airport",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "sc_prices",
          "quote": "at the airport"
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
      "price": 44,
      "note": "淡季價（官網價格頁 2026）"
    },
    {
      "from": "11-01",
      "to": "12-31",
      "price": 44,
      "note": "淡季價（官網價格頁 2026）"
    }
  ],
  "applicableArea": {
    "cities": [
      "薩爾斯堡"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。薩爾斯堡市區景點各免費一次，加上市區公車，開始後 72 小時。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T06:12:52.881Z",
    "method": "autocheck+ai_verify"
  }
});
