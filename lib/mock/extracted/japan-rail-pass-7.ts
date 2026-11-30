import { PassSchema, type Pass } from "../../types/schema";

/**
 * JAPAN RAIL PASS 7日（普通車，成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish jrp 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-jrp-2026-11-26T13-01-52；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：JR Hokkaido Bus、JR Bus Tohoku、JR Bus Kanto、JR T
 *   - 不加（只有第 2 次、沒確認）：業者：JR Hokkaido Bus、JR Bus Tohoku、JR Bus Kanto、JR T
 *   - 加進來（只有第 2 次讀到、已確認）：Shinkansen TRAIN DESK cars, Cars for passengers tr
 */
export const JAPAN_RAIL_PASS_7: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRP7",
  "name": "7日",
  "category": "transport",
  "price": 50000,
  "validity": {
    "type": "consecutive_days",
    "days": 7
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Japan Railways (JR Line)",
            "aliases": [
              "JR北海道",
              "JR東日本",
              "JR東海",
              "JR西日本",
              "JR四国",
              "JR九州"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "The PASS can be used for ordinary cars on all of Japan Railways (JR Line) Shinkansen \"bullet trains\" (excluding\n\"NOZOMI\" and \"MIZUHO\"\ntrains), limited express trains, express trains, and local trains"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Japan Railways (JR Line)",
            "aliases": [
              "JR北海道",
              "JR東日本",
              "JR東海",
              "JR西日本",
              "JR四国",
              "JR九州"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "as well as the BRT (Bus Rapid Transit) system"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Monorail",
            "aliases": [
              "東京モノレール"
            ]
          }
        ],
        "modes": [
          "monorail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_route",
            "quote": "JAPAN RAIL PASS holders can also use the Tokyo Monorail."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR WEST",
            "aliases": [
              "JR西日本"
            ]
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
              "nameInTerms": "Miyajima",
              "aliases": [
                "宮島"
              ]
            },
            {
              "nameInTerms": "Miyajimaguchi",
              "aliases": [
                "宮島口"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "JR WEST Miyajima Ferry between Miyajima and Miyajimaguchi (you will be required to additionally pay a Miyajima Visitor Tax of 100 yen when visiting the island)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Hokkaido Bus",
            "aliases": [
              "ジェイ・アール北海道バス",
              "JR北海道バス"
            ]
          },
          {
            "nameInTerms": "JR Bus Tohoku"
          },
          {
            "nameInTerms": "JR Bus Kanto"
          },
          {
            "nameInTerms": "JR Tokai Bus"
          },
          {
            "nameInTerms": "West Japan JR Bus"
          },
          {
            "nameInTerms": "Chugoku JR Bus"
          },
          {
            "nameInTerms": "JR Shikoku Bus"
          },
          {
            "nameInTerms": "JR Kyushu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "Local lines of JR Bus (excluding some local lines and express/highway bus routes)"
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案 jrp_route 載明可搭乘 8 家 JR 巴士公司之 Local lines（排除部分路線及高速巴士）。",
        "evidence": [
          {
            "sourceId": "jrp_route",
            "quote": "Local lines of JR Bus (excluding some local lines. Pass validity for particular routes is subject to change.)\n(JR Bus : JR Hokkaido Bus, JR Bus Tohoku, JR Bus Kanto, JR Tokai Bus, West Japan JR Bus, Chugoku JR Bus, JR Shikoku Bus, JR Kyushu Bus)\nThe PASS is not valid for travel on express bus routes operated by JR Bus."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Aoimori Railway",
            "aliases": [
              "青い森鉄道"
            ]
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
              "nameInTerms": "Hachinohe",
              "aliases": [
                "八戸"
              ]
            },
            {
              "nameInTerms": "Aomori",
              "aliases": [
                "青森"
              ]
            },
            {
              "nameInTerms": "Noheji",
              "aliases": [
                "野辺地"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "The Aoimori Railway between Hachinohe and Aomori, Aomori and Noheji, or Hachinohe and Noheji (Valid only for use on ordinary trains)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "IR Ishikawa Railway",
            "aliases": [
              "IRいしかわ鉄道"
            ]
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
              "nameInTerms": "Kanazawa",
              "aliases": [
                "金沢"
              ]
            },
            {
              "nameInTerms": "Tsubata",
              "aliases": [
                "津幡"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "The IR Ishikawa Railway between Kanazawa and Tsubata (Excluding travel on trains other than JR lines extending beyond that section)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Ainokaze Toyama Railway",
            "aliases": [
              "あいの風とやま鉄道"
            ]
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
              "nameInTerms": "Toyama",
              "aliases": [
                "富山"
              ]
            },
            {
              "nameInTerms": "Takaoka",
              "aliases": [
                "高岡"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "The Ainokaze Toyama Railway between Toyama and Takaoka (Valid only for use on ordinary trains, excluding travel on trains other than JR lines extending beyond that section)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hapi-Line Fukui Railway",
            "aliases": [
              "ハピラインふくい"
            ]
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
              "nameInTerms": "Echizen-Hanandō",
              "aliases": [
                "越前花堂"
              ]
            },
            {
              "nameInTerms": "Fukui",
              "aliases": [
                "福井"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "The Hapi-Line Fukui Railway between Echizen-Hanandō and Fukui (Excluding travel on trains other than JR lines extending beyond that section)."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "NOZOMI and MIZUHO",
        "kind": "surcharge",
        "note": "搭乘希望號（NOZOMI）與瑞穗號（MIZUHO）新幹線（包含自由席）時不適用本票券，須另行購買專用車票配合本票券使用，或支付基本車資及特急費用。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "You cannot use\n“NOZOMI” or “MIZUHO”\nShinkansen bullet trains (including non-reserved seats). In order to board these trains, you must pay for the basic fare and the limited express charge.\nOnly when an [ONLY WITH JAPAN RAIL PASS] NOZOMI MIZUHO Ticket is purchased separately before boarding the train and used together with a valid JAPAN RAIL PASS, a \"NOZOMI\" or \"MIZUHO\" train can be used for the section and facility indicated on the purchased ticket."
          }
        ]
      },
      {
        "nameInTerms": "highway buses operated by the JR Group and some local bus routes",
        "kind": "not_covered",
        "note": "JR 巴士所營運的高速巴士及部分一般公車路線不可搭乘。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "However, please note that the PASS is not valid for travel on highway buses operated by the JR Group and some local bus routes."
          }
        ]
      },
      {
        "nameInTerms": "JR Kyushu Jet Ferry between Hakata and Busan (Korea)",
        "kind": "not_covered",
        "note": "博多與韓國釜山之間的 JR 九州高速船不在範圍內。",
        "evidence": [
          {
            "sourceId": "jrp_route",
            "quote": "JR Kyushu Jet Ferry between Hakata and Busan (Korea) is not covered."
          }
        ]
      },
      {
        "nameInTerms": "Miyajima Visitor Tax",
        "kind": "surcharge",
        "note": "搭乘宮島渡輪造訪宮島時需另行支付宮島訪問稅 100 日圓。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "you will be required to additionally pay a Miyajima Visitor Tax of 100 yen when visiting the island"
          }
        ]
      },
      {
        "nameInTerms": "Green Car",
        "kind": "surcharge",
        "note": "使用普通車廂票券搭乘綠色車廂（頭等車廂）需另外支付綠色車廂費用及特急或急行費用。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "If you ride in a Green Car using an ordinary car pass, you will be required to pay the Green Car charge, as well as the limited or regular express service charge"
          }
        ]
      },
      {
        "nameInTerms": "Gran Class Car, DX Green Car, Premium Green Car, sleeping car, private compartment",
        "kind": "surcharge",
        "note": "搭乘 Gran Class、DX 綠色車廂、Premium 綠色車廂、臥鋪車廂或包廂需補付相應車廂追加費用及特急費用。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "Also, if you wish to travel in a private compartment on a Shinkansen or a limited express train, you will be required to pay the limited express charge for the private compartment, as well as the Green Car charge if the private compartment is a Green Car accommodation. If you wish to travel in a sleeping car, a DX Green Car, Premium Green Car, or Gran Class Car, you will be required to pay the sleeping car charge, the Green Car charge applicable to a DX Green Car, the Premium Green Car charge, or the Gran Class Car charge, as well as the limited or regular express service charge."
          }
        ]
      },
      {
        "nameInTerms": "Ainokaze Liner",
        "kind": "surcharge",
        "note": "搭乘 Ainokaze Liner 需另購 Liner 券。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "You must purchase a Liner ticket in addition to the PASS to use the “Ainokaze Liner.”"
          }
        ]
      },
      {
        "nameInTerms": "lines operated by companies other than JR Railways",
        "kind": "surcharge",
        "note": "搭乘直通運轉至非 JR 鐵路公司路段的列車時，須補付該路段的額外車資與費用（特定直通區間除外）。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "When using the PASS to travel on JR Trains that extend through lines operated by companies other than JR Railways, JR West Miyajima Ferry, JR Bus(excluding some routes such as express bus routes), and the Tokyo Monorail, you must pay a separate fare and other charges of the distance traveled on such sections."
          }
        ]
      },
      {
        "nameInTerms": "Shinkansen TRAIN DESK cars, Cars for passengers traveling with children, and S Work cars",
        "kind": "not_covered",
        "note": "新幹線 TRAIN DESK 車廂、孩童隨行專用車廂、S Work 車廂不適用本票券。",
        "evidence": [
          {
            "sourceId": "jrp_conditions",
            "quote": "Shinkansen TRAIN DESK cars, Cars for passengers traveling with children, and S Work cars are not covered."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "以「短期停留（Temporary Visitor）」簽證居留資格由國外訪日的觀光客，或符合特定條件（如在國外連續居住 10 年以上並持有證明）的海外居留日本籍人士。"
    },
    "paymentMethods": [
      "credit_card"
    ],
    "note": "在海外指定旅行社等購買兌換券（Exchange Order）的普通車 7 日成人票價為 53,000 日圓。兌換與使用時護照內頁必須具備 Temporary Visitor 戳記或貼紙。票券遺失或被竊無法補發。",
    "evidence": [
      {
        "sourceId": "jrp_price",
        "quote": "When purchasing at an overseas JR-designated agency, etc.\n■Prices of Exchange Orders\nType Green Ordinary\nDuration Adult Child Adult Child\n7-day 74,000 YEN 37,000 YEN 53,000 YEN 27,000 YEN"
      },
      {
        "sourceId": "jrp_riyou",
        "quote": "You are a foreign tourist visiting Japan from abroad for sight-seeing, under the entry status of \"temporary visitor.\""
      },
      {
        "sourceId": "jrp_riyou",
        "quote": "Japanese people living abroad who meet the following conditions"
      },
      {
        "sourceId": "jrp_conditions",
        "quote": "To request a refund after picking up your PASS at the ticket office (valid and unused passes only), you must present the credit card used to pay for the PASS."
      },
      {
        "sourceId": "jrp_conditions",
        "quote": "Please note that the PASS cannot be reissued in the event that it is lost or stolen."
      }
    ]
  },
  "provenance": {
    "source_name": "JAPAN RAIL PASS 使用條件",
    "source_url": "https://japanrailpass.net/en/use/conditions-for-use/",
    "fetched_at": "2026-11-26T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrp_conditions",
      "tier": "terms",
      "name": "JAPAN RAIL PASS 使用條件",
      "url": "https://japanrailpass.net/en/use/conditions-for-use/",
      "fetched_at": "2026-11-26T00:00:00Z",
      "source_updated_at": "2026-04-01T00:00:00.000Z"
    },
    {
      "id": "jrp_riyou",
      "tier": "terms",
      "name": "JAPAN RAIL PASS 可搭乘範圍",
      "url": "https://japanrailpass.net/en/about_jrp/riyou/",
      "fetched_at": "2026-11-26T00:00:00Z"
    },
    {
      "id": "jrp_route",
      "tier": "terms",
      "name": "JAPAN RAIL PASS 路線",
      "url": "https://japanrailpass.net/en/about_jrp/route/",
      "fetched_at": "2026-11-26T00:00:00Z"
    },
    {
      "id": "jrp_price",
      "tier": "terms",
      "name": "JAPAN RAIL PASS 價格",
      "url": "https://japanrailpass.net/en/purchase/price/",
      "fetched_at": "2026-11-26T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JAPAN RAIL PASS（普通車）",
  "applicableArea": {
    "cities": [
      "札幌",
      "函館",
      "洞爺湖"
    ],
    "region": "全國"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。全國 JR（希望號、瑞穗號要另購專用車票），連續 7 天。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://japanrailpass.net/en/use/conditions-for-use/"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-26T13:35:52.865Z",
    "method": "autocheck+ai_verify"
  }
});
