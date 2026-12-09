import { PassSchema, type Pass } from "../../types/schema";

/**
 * Sanyo-San'in Northern Kyushu Pass（成人 7 日）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ssnk 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ssnk-2026-12-08T19-47-25；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：JR Bus Chugoku｜巴士｜只有這些路線：route buses、Super Hagi
 *   - 標不確定：業者：JR Kyushu Bus｜巴士｜只有這些路線：Hitahikosan Line BRT｜寫清
 *   - 加進來（只有第 2 次讀到、已確認）：visitation tax of 100 yen（要補費）｜造訪宮島搭乘渡輪時，須另行支付 100
 */
export const SSNK: Pass = PassSchema.parse({
  "id": "pass_RAIL_SSNK",
  "name": "7日",
  "category": "transport",
  "price": 26000,
  "validity": {
    "type": "consecutive_days",
    "days": 7
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shin-Osaka"
            },
            {
              "nameInTerms": "Hakata"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Reserved seats on SANYO SHINKANSEN (Shin-Osaka⇔Hakata)"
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
              "nameInTerms": "Hakata"
            },
            {
              "nameInTerms": "Kumamoto"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Reserved seats on KYUSHU SHINKANSEN (Hakata⇔Kumamoto)"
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
              "nameInTerms": "Takeo-Onsen"
            },
            {
              "nameInTerms": "Nagasaki"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Reserved seats on Nishi-KYUSHU SHINKANSEN(Takeo-Onsen⇔Nagasaki)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR-WEST"
          },
          {
            "nameInTerms": "JR-KYUSHU"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "有效區域地圖範圍內的特急列車、新快速、快速及普通列車"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Sanyo-San’in Northern Kyushu Pass is valid for unlimited travel in the valid area on the map."
          },
          {
            "sourceId": "ssnk_page",
            "quote": "Reserved seats on Limited Express Train HARUKA, YAKUMO, SUPER HAKUTO, YUFUIN NO MORI etc."
          },
          {
            "sourceId": "ssnk_page",
            "quote": "Special Rapid Services, Rapid Services, and Local trains on JR-WEST and JR-KYUSHU JR Lines."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR West Miyajima Ferry"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Miyajimaguchi",
              "aliases": [
                "宮島口"
              ]
            },
            {
              "nameInTerms": "Miyajima",
              "aliases": [
                "宮島"
              ]
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "JR West Miyajima Ferry (Miyajimaguchi⇔Miyajima)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "WEST JAPAN JR BUS"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "一般路線巴士（route buses）"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "The pass is only valid on WEST JAPAN JR BUS (route buses), JR Bus Chugoku (route buses and “Super Hagi”bus) and JR Kyushu Bus (Hitahikosan Line BRT)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Bus Chugoku"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "route buses"
            },
            {
              "nameInTerms": "Super Hagi"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案明確記載「JR Bus Chugoku (route buses and “Super Hagi”bus)」。",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "The pass is only valid on WEST JAPAN JR BUS (route buses), JR Bus Chugoku (route buses and “Super Hagi”bus) and JR Kyushu Bus (Hitahikosan Line BRT)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Kyushu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Hitahikosan Line BRT"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案明確記載「JR Kyushu Bus (Hitahikosan Line BRT)」。",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "The pass is only valid on WEST JAPAN JR BUS (route buses), JR Bus Chugoku (route buses and “Super Hagi”bus) and JR Kyushu Bus (Hitahikosan Line BRT)."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Bullet Train \"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)",
        "kind": "not_covered",
        "note": "東海道新幹線（新大阪至東京）不可搭乘",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Bullet Train \"TOKAIDO SHINKANSEN\" (Shin-Osaka⇔Tokyo)"
          }
        ]
      },
      {
        "nameInTerms": "Bullet Train \"KYUSHU SHINKANSEN\" (Kumamoto⇔Kagoshima-Chuo)",
        "kind": "not_covered",
        "note": "九州新幹線（熊本至鹿兒島中央）不可搭乘",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Bullet Train \"KYUSHU SHINKANSEN\" (Kumamoto⇔Kagoshima-Chuo)"
          }
        ]
      },
      {
        "nameInTerms": "Twilight Express MIZUKAZE, Seven Stars in Kyushu and “ARU RESSHA” trains",
        "kind": "not_covered",
        "note": "觀光寢台列車及指定觀光列車不可搭乘",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Twilight Express MIZUKAZE, Seven Stars in Kyushu and “ARU RESSHA” trains"
          }
        ]
      },
      {
        "nameInTerms": "Fukuoka City Subway between Hakata Station and Fukuoka Airport",
        "kind": "not_covered",
        "note": "福岡市地下鐵（博多站至福岡機場站）不可搭乘",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Fukuoka City Subway between Hakata Station and Fukuoka Airport"
          }
        ]
      },
      {
        "nameInTerms": "B&S Miyazaki buses",
        "kind": "not_covered",
        "note": "不可搭乘 B&S 宮崎巴士",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "B&S Miyazaki buses"
          }
        ]
      },
      {
        "nameInTerms": "Kyoto City buses",
        "kind": "not_covered",
        "note": "不可搭乘京都市營巴士",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "Kyoto City buses"
          }
        ]
      },
      {
        "nameInTerms": "Special Rapid “A Seat” paid seating service",
        "kind": "surcharge",
        "note": "搭乘關西地區普通、快速、新快速列車之指定席（如 A-Seat）需另外收費，票券僅涵蓋基本乘車費用",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "* Separate charges apply when reserving and using the Special Rapid “A Seat” paid seating service."
          },
          {
            "sourceId": "ssnk_page",
            "quote": "* 5 The pass covers only the fare for assigned seating (such as A-Seat) on Local, Rapid, and Special Rapid trains in the Kansai area."
          }
        ]
      },
      {
        "nameInTerms": "First Class (Green)/Sleeper Tickets",
        "kind": "surcharge",
        "note": "搭乘頭等車廂（綠色車廂）或臥鋪時，需另購頭等車廂票／臥鋪票及特急票",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "* 1 First Class (Green)/Sleeper Tickets and separate Express Tickets are required."
          }
        ]
      },
      {
        "nameInTerms": "JR West Miyajima Ferry",
        "kind": "surcharge",
        "note": "搭乘宮島渡輪造訪宮島時，需在登船時另行支付宮島訪問稅 100 日圓",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "* 6 Only JR West Miyajima Ferry is valid. When visiting Miyajima, a visitation tax of 100 yen must be paid upon boarding the Miyajima Ferry (as of October 2023)."
          }
        ]
      },
      {
        "nameInTerms": "visitation tax of 100 yen",
        "kind": "surcharge",
        "note": "造訪宮島搭乘渡輪時，須另行支付 100 日圓的宮島訪問稅",
        "evidence": [
          {
            "sourceId": "ssnk_page",
            "quote": "* 6 Only JR West Miyajima Ferry is valid. When visiting Miyajima, a visitation tax of 100 yen must be paid upon boarding the Miyajima Ferry (as of October 2023)."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "paymentMethods": [
      "credit_card"
    ],
    "activationDeadline": {
      "monthsAfterPurchase": 3
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "已兌換之票券僅能在日本國內兌換窗口辦理退票，退票手續費為售價的 10%（每張票券最低 220 日圓）；開始使用後或過期恕不受理退款，亦不因停駛或延誤退費。海外購買未兌換之 MCO 可於原購買旅行社退款（需另付手續費）。",
      "evidence": [
        {
          "sourceId": "ssnk_page",
          "quote": "If a rail pass has already been exchanged, refunds are only possible at the ticket counters of exchange locations in Japan."
        },
        {
          "sourceId": "ssnk_page",
          "quote": "Refund price: the sale price minus a handling fee (10% of the price: Minimum 220 yen per one rail pass)"
        },
        {
          "sourceId": "ssnk_page",
          "quote": "No refund will be given after a rail pass starts to be used or expires"
        },
        {
          "sourceId": "ssnk_page",
          "quote": "No refund will be given due to non-availability of service, delays, or similar issues"
        },
        {
          "sourceId": "ssnk_page",
          "quote": "The MCO that could not be exchanged can be refunded at the overseas travel agency where the pass was originally purchased. (*A separate handling fee will be applied.)"
        }
      ]
    },
    "note": "持外國政府核發護照且在留資格為「短期滯在（Temporary Visitor）」之旅客方可使用（具外國永久居留權之日本國籍者不可使用）。同一位旅客不可在相同使用期間內購買或兌換多張相同票券。使用售票機領票需備有 IC 晶片之護照。如預約指定席座位，第 7 次起需至 JR 綠色窗口預訂。",
    "evidence": [
      {
        "sourceId": "ssnk_page",
        "quote": "- A rail pass user must be holding a passport issued by a foreign government.\n※外国での永住権を持っているお客様を含め、日本国籍のお客様は使用できません。\n- A rail pass user must be entering in Japan as a \"短期滞在(Temporary Visitor) \"."
      },
      {
        "sourceId": "ssnk_page",
        "quote": "- Individual customers are not allowed to purchase or exchange more than one of the same ticket for the same use period."
      },
      {
        "sourceId": "ssnk_page",
        "quote": "* A passport with an IC chip is required to receive a pass from a ticket vending machine."
      },
      {
        "sourceId": "ssnk_page",
        "quote": "* For passes with unlimited seat reservations, seats must be reserved at the JR ticket office from the 7th booking."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Travel Agency outside Japan",
      "obtain": "exchange_required",
      "note": "在日本境外的指定銷售點購買兌換券（MCO），自開票日起 3 個月內需於入境日本後至兌換地點出示護照兌換成實體通票。",
      "evidence": [
        {
          "sourceId": "ssnk_page",
          "quote": "Purchase an exchange order (MCO: Miscellaneous Charges Order) at sales locations outside Japan. Once issued, the MCO must be exchanged within 3 months."
        },
        {
          "sourceId": "ssnk_page",
          "quote": "After entering in Japan, present the MCO with a passport at exchange locations, fill out an application with necessary details, and exchange for a rail pass."
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "obtain": "exchange_required",
      "note": "可於搭乘日前 1 個月起（前月同日 10:00 JST）預約。僅接受信用卡線上付款，車站窗口不收付款，不可使用虛擬卡及無卡號信用卡。抵達日本後至指定售票機（需具 IC 晶片護照）或綠色窗口領票。",
      "evidence": [
        {
          "sourceId": "ssnk_page",
          "quote": "Purchase a pass via JR-WEST ONLINE TRAIN RESERVATION. Payment must be made by credit card when reserving tickets. Payment cannot be accepted at the station. Virtual and numberless credit cards cannot be used."
        },
        {
          "sourceId": "ssnk_page",
          "quote": "Use the following at a station ticket vending machine or station ticket office to receive your pass, after arriving in Japan: (1) Reservation number (2) Identification number (3) Credit card (4) Passport"
        },
        {
          "sourceId": "ssnk_page",
          "quote": "Reservations are accepted via JR-WEST ONLINE TRAIN RESERVATION from one month before boarding (starting at 10:00 am (JST) on the same day of the preceding month)."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "JR Ticket Office and a travel agency",
      "obtain": "physical",
      "note": "可在日本國內的 JR 車站售票處或旅行社直接購買，最早可於使用首日 1 個月前預購。",
      "evidence": [
        {
          "sourceId": "ssnk_page",
          "quote": "Passes can be purchased from JR Ticket Office and a travel agency in Japan."
        },
        {
          "sourceId": "ssnk_page",
          "quote": "A rail pass is purchasable up to 1 month in advance of the first day of use."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "JR 西日本 Sanyo-San'in Northern Kyushu Pass 官方頁（文字）",
    "source_url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/ssnk/",
    "fetched_at": "2026-12-08T19:40:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ssnk_page",
      "tier": "terms",
      "name": "JR 西日本 Sanyo-San'in Northern Kyushu Pass 官方頁（文字）",
      "url": "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/ssnk/",
      "fetched_at": "2026-12-08T19:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Sanyo-San'in Northern Kyushu Pass",
  "applicableArea": {
    "cities": [
      "大阪",
      "廣島",
      "福岡"
    ],
    "region": "關西＋山陽山陰＋北九州"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。關西到北九州的 JR 西日本、JR 九州，山陽新幹線新大阪－博多、九州新幹線博多－熊本，連續 7 天。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T20:01:37.581Z",
    "method": "autocheck+ai_verify"
  }
});
