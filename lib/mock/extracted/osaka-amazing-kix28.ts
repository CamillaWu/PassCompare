import { PassSchema, type Pass } from "../../types/schema";

/**
 * OSAKA AMAZING PASS 關西機場版 28 小時券：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish osk_amazing_kix28 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-osk_amazing_kix28-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：（不限）｜地鐵、鐵路、巴士｜車站清單 1 站（不完整）：Osaka City area｜沒寫清
 */
export const OSAKA_AMAZING_KIX28: Pass = PassSchema.parse({
  "id": "pass_ATT_OSA_AMAZINGKIX",
  "name": "關西機場版 28 小時",
  "category": "attraction",
  "price": 5300,
  "validity": {
    "type": "continuous_hours",
    "hours": 28,
    "lastDate": "2027-04-01"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Umeda Sky Building KUCHU-TEIEN OBSERVATORY",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "time_window",
          "until": "15:00",
          "otherwise": {
            "kind": "percent",
            "value": 10
          }
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Umeda Sky Building KUCHU-TEIEN OBSERVATORY"
        },
        {
          "sourceId": "osk_free",
          "quote": "Hours: 9:30 - 22:30 (Admission with pass applies until 15:00)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Umeda Sky Building Koji Kinutani Tenku Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Umeda Sky Building Koji Kinutani Tenku Art Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "HEP FIVE Ferris Wheel",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "HEP FIVE Ferris Wheel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka Museum of Housing and Living",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "2026-09-01",
              "end": "2027-01-05"
            }
          ],
          "text": "2026-09-01 至 2027-01-05 暫停營業"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka Museum of Housing and Living"
        },
        {
          "sourceId": "osk_free",
          "quote": "Temporary Closure: Sep. 1, 2026 to Jan. 5, 2027"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The National Museum of Art, Osaka",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "2026-11-04",
              "end": "2027-03-31"
            }
          ],
          "text": "2026-11-04 至 2027-03-31 通票不能入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "The National Museum of Art, Osaka"
        },
        {
          "sourceId": "osk_free",
          "quote": "The Osaka Amazing Pass is not valid for admission during the following period. Nov. 4, 2026 – Mar. 31, 2027"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Entrepreneurial Museum of Challenge and Innovation",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Entrepreneurial Museum of Challenge and Innovation"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tombori River Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "當天要先到櫃檯換成指定時段的乘船券，只能在票上的時間登船；晚上班次很快賣完"
        },
        {
          "kind": "reservation_required",
          "note": "座位客滿就不能上船"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Tombori River Cruise"
        },
        {
          "sourceId": "osk_free",
          "quote": "On the day of boarding, tickets must be exchanged at the reception desk for a designated time slot."
        },
        {
          "sourceId": "osk_free",
          "quote": "You can't go on board when all seats are taken."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "WONDER CRUISE",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "到場要先在櫃檯換票，只能在票上的時間入場；建議先預約，客滿時可能只能候補"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "WONDER CRUISE"
        },
        {
          "sourceId": "osk_free",
          "quote": "Ticket exchange is required at the reception desk upon arrival."
        },
        {
          "sourceId": "osk_free",
          "quote": "Advance reservations are recommended."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kamigata Ukiyoe Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "浮世繪版畫體驗要另外付費"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Kamigata Ukiyoe Museum"
        },
        {
          "sourceId": "osk_free",
          "quote": "Separate fee applies to a Ukiyoe printing experience."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tsutenkaku Tower(Observation deck)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在設施預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Tsutenkaku Tower(Observation deck)"
        },
        {
          "sourceId": "osk_free",
          "quote": "It's required to book a time slot at the facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tower slider (Tsutenkaku)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在設施預約時段；限身高 120 cm 以上、體重未滿 120 kg、年齡 7～65 歲；天候不佳會停駛"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Tower slider (Tsutenkaku)"
        },
        {
          "sourceId": "osk_free",
          "quote": "It's required to book a time slot at the facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Dive＆Walk (Tsutenkaku)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "限身高 130 cm 以上、體重未滿 120 kg、年齡 9～65 歲；天候不佳可能停止營運"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Dive＆Walk (Tsutenkaku)"
        },
        {
          "sourceId": "osk_free",
          "quote": "Height, weight, and age restrictions apply."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka Tennoji Zoo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka Tennoji Zoo"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Keitakuen Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Keitakuen Garden"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Shinsekai ZAZA",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只有日文；場地是 ZAZA POCKETS"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Shinsekai ZAZA"
        },
        {
          "sourceId": "osk_free",
          "quote": "Language is Japanese only."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Shitennoji Temple",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "庭園每月 1～10 日（4、8、12、1 月除外）及 4/22、1/12～14 休園；官網參考價 ¥800＝中心伽藍 ¥500＋庭園 ¥300"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Shitennoji Temple"
        },
        {
          "sourceId": "osk_free",
          "quote": "Closed: Open all year round. (Except for the garden.)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka City Museum of Fine Arts",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "通票只限常設展，特別展另收費"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka City Museum of Fine Arts"
        },
        {
          "sourceId": "osk_free",
          "quote": "Admission with pass applies to the regular exhibition only."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka Castle Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "含大阪城天守閣與豐臣石垣博物館，同一天內可入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka Castle Museum"
        },
        {
          "sourceId": "osk_free",
          "quote": "Includes admission to Osaka Castle Main Tower and Osaka Castle Toyotomi Stone Wall Museum."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka Castle Nishinomaru Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka Castle Nishinomaru Garden"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Important Cultural Property Osaka Castle Yagura (Turret)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "只在限定期間開放"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Important Cultural Property Osaka Castle Yagura (Turret)"
        },
        {
          "sourceId": "osk_free",
          "quote": "Limited period showings."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "KAIYODO FIGURE MUSEUM MIRAIZA OSAKA-JO",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "贈品要在館內的扭蛋機領取"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "KAIYODO FIGURE MUSEUM MIRAIZA OSAKA-JO"
        },
        {
          "sourceId": "osk_free",
          "quote": "The gift can be collected from a special capsule toy machine inside the museum."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka-jo Gozabune Boat",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "到場要先換票，只能在票上的時間登船；座位有限，建議白天先換票；國中生以下要大人陪同；風雨大時可能停駛"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka-jo Gozabune Boat"
        },
        {
          "sourceId": "osk_free",
          "quote": "Ticket exchange is required upon arrival at the attraction."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka Suijyo Bus Aqua-Liner",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只限大阪城港～中之島來回路線，出示票券換指定班次乘船券"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "03-25",
              "end": "04-10"
            }
          ],
          "text": "3/25～4/10（櫻花季）不能用"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka Suijyo Bus Aqua-Liner"
        },
        {
          "sourceId": "osk_free",
          "quote": "Required to show the pass at the ticket counter and exchange for the designated cruise's boarding pass."
        },
        {
          "sourceId": "osk_free",
          "quote": "Period excluded: Mar. 25 to Apr. 10."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "YORIMICHI Sunset Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只從八軒家濱碼頭出發、約 25 分鐘、全部對號入座要換票"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "09-01",
              "end": "10-31",
              "weekdays": [
                0,
                1,
                2,
                3,
                4
              ]
            },
            {
              "start": "11-01",
              "end": "08-31"
            }
          ],
          "text": "只在 9、10 月的週五、週六營運（原文沒寫其他月份，保守當作不營運）"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "YORIMICHI Sunset Cruise"
        },
        {
          "sourceId": "osk_free",
          "quote": "Operates in Sep and Oct only on Fri. and Sat."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Okawa River Sakura Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "不能預約；天氣不好或櫻花季可能要久候；到場要先換票"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Okawa River Sakura Cruise"
        },
        {
          "sourceId": "osk_free",
          "quote": "Advance reservations are not available."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka Museum of History",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "通票只限常設展，特別展另收費"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka Museum of History"
        },
        {
          "sourceId": "osk_free",
          "quote": "Admission with pass applies to the regular exhibition only."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Peace Osaka",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Peace Osaka"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tempozan Giant Ferris Wheel",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Tempozan Giant Ferris Wheel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cruise Ship Santa Maria Day Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "12-31",
              "end": "12-31"
            },
            {
              "start": "01-12",
              "end": "02-05"
            }
          ],
          "text": "12/31 與 1/12～2/5 休航，可能另有臨時休航日"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Cruise Ship Santa Maria Day Cruise"
        },
        {
          "sourceId": "osk_free",
          "quote": "Closed: Dec. 31, and Jan. 12 to Feb. 5."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cruise Ship Santa Maria Twilight Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "只在限定期間營運"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Cruise Ship Santa Maria Twilight Cruise"
        },
        {
          "sourceId": "osk_free",
          "quote": "Limited-period services."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Captain Line",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "上船前要先換票"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Captain Line"
        },
        {
          "sourceId": "osk_free",
          "quote": "Ticket exchange is required before boarding."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "LEGOLAND® Discovery Center Osaka",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先在樂高樂園官網用「Pre-purchased ticket reservation」預約指定日期時間，沒預約不能入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "LEGOLAND® Discovery Center Osaka"
        },
        {
          "sourceId": "osk_free",
          "quote": "Advance reservation with a designated date and time is required via the attraction's official website."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "GLION MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "GLION MUSEUM"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sakishima Cosmo Tower Observatory",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "01-01",
              "end": "01-01"
            },
            {
              "start": "06-06",
              "end": "06-06"
            }
          ],
          "text": "1/1（新年日出特別營運）與 6/6（特別營運）不能用"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Sakishima Cosmo Tower Observatory"
        },
        {
          "sourceId": "osk_free",
          "quote": "Closed on Jan. 1 due to special New Year's sunrise operations."
        },
        {
          "sourceId": "osk_free",
          "quote": "Closed on June. 6 due to special operations."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sakuya Konohana Kan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Sakuya Konohana Kan"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Osaka Museum of Natural History",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "通票只限常設展，特別展另收費；含長居植物園入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Osaka Museum of Natural History"
        },
        {
          "sourceId": "osk_free",
          "quote": "Including admission to Nagai Botanical Garden."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nagai Botanical Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Nagai Botanical Garden"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sakai Risho no Mori (Sakai Plaza of Rikyu and Akiko)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Sakai Risho no Mori (Sakai Plaza of Rikyu and Akiko)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sakai City Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含常設展與企劃展"
        }
      ],
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "Sakai City Museum"
        },
        {
          "sourceId": "osk_free",
          "quote": "Admission for regular exhibitions and planned exhibitions only."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Umeda Sky Building KUCHU-TEIEN OBSERVATORY",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "15:00 以後入場，出示票券享入場 9 折",
      "evidence": [
        {
          "sourceId": "osk_free",
          "quote": "From 15:00, you get 10% off admission by presenting the pass."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Nankai Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Kansai Airport Station"
            },
            {
              "nameInTerms": "Namba Station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "maxRides": 1,
        "evidence": [
          {
            "sourceId": "osk_info",
            "quote": "The pass allows a one-way Nankai Railway ticket from Kansai Airport Station to Namba Station, along with unlimited rides on buses and trains within the Osaka City area."
          }
        ]
      },
      {
        "modes": [
          "subway",
          "rail",
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Osaka City area"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "大阪市區的電車與巴士；官網的交通範圍只有路線圖圖片（service_about_train.html），文字版沒有列業者或路線。",
        "evidence": [
          {
            "sourceId": "osk_info",
            "quote": "The pass allows a one-way Nankai Railway ticket from Kansai Airport Station to Namba Station, along with unlimited rides on buses and trains within the Osaka City area."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Namba Station to Kansai Airport Station",
        "kind": "not_covered",
        "note": "不能從大阪市區坐回關西機場站",
        "evidence": [
          {
            "sourceId": "osk_info",
            "quote": "This ticket cannot be used for travel from the Osaka Unlimited Ride Area to Kansai Airport Station."
          }
        ]
      },
      {
        "nameInTerms": "Kansai Airport Station to Rinku-Town Station",
        "kind": "not_covered",
        "note": "關西機場站到臨空城站不能搭；關西機場站到堺站之間不能中途下車",
        "evidence": [
          {
            "sourceId": "osk_info",
            "quote": "（NOT Allowed）Kansai Airport Station to Rinku-Town Station."
          },
          {
            "sourceId": "osk_info",
            "quote": "Stopovers are not permitted between Kansai Airport Station and Sakai Station."
          }
        ]
      },
      {
        "nameInTerms": "reserved-seat limited express trains",
        "kind": "surcharge",
        "note": "對號座特急要另付費",
        "evidence": [
          {
            "sourceId": "osk_info",
            "quote": "An additional fee is required for reserved-seat limited express trains."
          }
        ]
      },
      {
        "nameInTerms": "Airport Limousine buses",
        "kind": "not_covered",
        "note": "機場利木津巴士不能搭",
        "evidence": [
          {
            "sourceId": "osk_info",
            "quote": "Airport Limousine buses are not covered."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "activationDeadline": {
      "monthsAfterPurchase": 3,
      "latestStartDate": "2027-03-31"
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "沒使用且還在效期內可以退，無手續費；開始使用後不能退，即使交通停駛或設施臨時休館",
      "evidence": [
        {
          "sourceId": "osk_info",
          "quote": "Refunds may be issued if tickets are unused and still valid."
        },
        {
          "sourceId": "osk_info",
          "quote": "There will be no refund for the OSAKA AMAZING PASS after you start using it, even if some public transport becomes unavailable for operational reasons or facilities are temporarily closed."
        }
      ]
    },
    "note": "只在官網販售的電子票（手機 QR 碼），不發實體票；只收有效的信用卡（不收簽帳金融卡），需有鏡頭的智慧型手機或平板；一次最多買 4 張，購買後可轉給別人；不能用螢幕截圖或列印出示；通常不能與其他優惠併用；有些設施的特別展要另付費。 28 小時券要在入場時出示有效的 QR 碼，過了效期就不能入場；搭車中效期到了，可以搭到目的地。",
    "evidence": [
      {
        "sourceId": "osk_info",
        "quote": "Please use the credit card (it must be valid) you used for making the purchase and an internet-ready smartphone or tablet with a camera."
      },
      {
        "sourceId": "osk_info",
        "quote": "It is possible to buy up to four tickets per transaction. After purchase, the tickets can be transferred to someone else."
      },
      {
        "sourceId": "osk_info",
        "quote": "Please note that the ticket is valid for three months from the date of purchase (Must be activated by March 31, 2027)."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "OSAKA AMAZING PASS 官網（只在線上販售）",
      "obtain": "digital",
      "note": "電子票，不發實體票",
      "evidence": [
        {
          "sourceId": "osk_info",
          "quote": "Online sales only."
        },
        {
          "sourceId": "osk_info",
          "quote": "The tickets issued through this service are e-tickets and will not be available in physical form."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "INFORMATION｜OSAKA AMAZING PASS",
    "source_url": "https://osaka-amazing-pass.com/en/info.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "osk_info",
      "tier": "terms",
      "name": "INFORMATION｜OSAKA AMAZING PASS",
      "url": "https://osaka-amazing-pass.com/en/info.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "osk_free",
      "tier": "terms",
      "name": "Participating attractions with the OSAKA AMAZING PASS",
      "url": "https://osaka-amazing-pass.com/en/service_free.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "OSAKA AMAZING PASS",
  "applicableArea": {
    "cities": [
      "大阪"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。南海關西機場到難波單程一次，加 28 小時大阪市內交通與約 40 處景點各一次；不能從市區回機場。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:24.721Z",
    "method": "autocheck+session_read"
  }
});
