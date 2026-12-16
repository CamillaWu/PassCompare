import { PassSchema, type Pass } from "../../types/schema";

/**
 * Interrail Global Pass（成人二等，首張天數）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ir_global_5 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ir_global_4-2026-12-16T14-56-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 同系列「Interrail Global Pass（成人二等，首張天數）」的規則，價格 318、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const IR_GL_5: Pass = PassSchema.parse({
  "id": "pass_RAIL_IR_GL5",
  "name": "5 日（1 個月內任選）",
  "category": "transport",
  "price": 318,
  "validity": {
    "type": "flexible_days",
    "days": 5,
    "withinDays": 30
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "ÖBB"
          },
          {
            "nameInTerms": "Westbahn"
          },
          {
            "nameInTerms": "SNCB/NMBS",
            "aliases": [
              "SNCB",
              "NMBS"
            ]
          },
          {
            "nameInTerms": "Nederlandse Spoorwegen"
          },
          {
            "nameInTerms": "CFL"
          },
          {
            "nameInTerms": "České dráhy"
          },
          {
            "nameInTerms": "LEO EXPRESS"
          },
          {
            "nameInTerms": "REGIOJET"
          },
          {
            "nameInTerms": "SNCF"
          },
          {
            "nameInTerms": "Deutsche Bahn"
          },
          {
            "nameInTerms": "MÁV",
            "aliases": [
              "MAV-START",
              "MÁV-START",
              "MÁV Személyszállítási Zrt.",
              "MÁV-csoport",
              "MÁV Group"
            ]
          },
          {
            "nameInTerms": "GYSEV",
            "aliases": [
              "Raaberbahn",
              "GYSEV Zrt.",
              "Győr-Sopron-Ebenfurti Vasút"
            ]
          },
          {
            "nameInTerms": "Trenitalia"
          },
          {
            "nameInTerms": "Trenord"
          },
          {
            "nameInTerms": "RENFE"
          },
          {
            "nameInTerms": "IRYO"
          },
          {
            "nameInTerms": "SBB/CFF/FFS",
            "aliases": [
              "SBB",
              "SBB CFF FFS"
            ]
          },
          {
            "nameInTerms": "BLS"
          },
          {
            "nameInTerms": "European Sleeper"
          },
          {
            "nameInTerms": "Snälltåget"
          },
          {
            "nameInTerms": "ŽFBH"
          },
          {
            "nameInTerms": "ŽRS"
          },
          {
            "nameInTerms": "BDZ"
          },
          {
            "nameInTerms": "DSB"
          },
          {
            "nameInTerms": "ELRON"
          },
          {
            "nameInTerms": "Hellenic train"
          },
          {
            "nameInTerms": "Attica"
          },
          {
            "nameInTerms": "NIR"
          },
          {
            "nameInTerms": "LTG Link"
          },
          {
            "nameInTerms": "ŽPCG"
          },
          {
            "nameInTerms": "ZRSM"
          },
          {
            "nameInTerms": "Go-Ahead"
          },
          {
            "nameInTerms": "PKP Intercity"
          },
          {
            "nameInTerms": "CFR"
          },
          {
            "nameInTerms": "ZSSK"
          },
          {
            "nameInTerms": "TCDD Taşımacılık"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "33 國參與業者的火車都能搭（附錄 1 列的業者；兩個字的縮寫如 VR、CP、SJ 沒放，比對會誤認）；要訂位的車另付訂位費。同名車種各國費用不同時照最高算。不含市區地鐵、電車、巴士。",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "Participating Companies"
          },
          {
            "sourceId": "ir_cond",
            "quote": "ÖBB + Westbahn + European Sleeper* + Snälltåget"
          },
          {
            "sourceId": "ir_cond",
            "quote": "DB + Eurostar*+ European Sleeper* + Snälltåget"
          },
          {
            "sourceId": "ir_cond",
            "quote": "SNCF + Eurostar*"
          },
          {
            "sourceId": "ir_cond",
            "quote": "Trenitalia + European Sleeper*"
          },
          {
            "sourceId": "ir_cond",
            "quote": "RENFE + IRYO"
          },
          {
            "sourceId": "ir_cond",
            "quote": "MÁV + GYSEV"
          },
          {
            "sourceId": "ir_cond",
            "quote": "ČD, LEO EXPRESS, REGIOJET + European Sleeper*"
          },
          {
            "sourceId": "ir_cond",
            "quote": "NS + Eurostar* + European Sleeper*"
          },
          {
            "sourceId": "ir_cond",
            "quote": "SBB/CFF/FFS + BLS"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Avanti West Coast"
          },
          {
            "nameInTerms": "c2c"
          },
          {
            "nameInTerms": "Chiltern Railways"
          },
          {
            "nameInTerms": "CrossCountry"
          },
          {
            "nameInTerms": "East Midlands Railway"
          },
          {
            "nameInTerms": "Gatwick Express"
          },
          {
            "nameInTerms": "Grand Central"
          },
          {
            "nameInTerms": "Great Northern"
          },
          {
            "nameInTerms": "Great Western Railway"
          },
          {
            "nameInTerms": "Greater Anglia"
          },
          {
            "nameInTerms": "Hull Trains"
          },
          {
            "nameInTerms": "LNER"
          },
          {
            "nameInTerms": "London Northwestern Railway"
          },
          {
            "nameInTerms": "Lumo"
          },
          {
            "nameInTerms": "Northern"
          },
          {
            "nameInTerms": "ScotRail"
          },
          {
            "nameInTerms": "Southeastern"
          },
          {
            "nameInTerms": "Southern"
          },
          {
            "nameInTerms": "South Western Railway"
          },
          {
            "nameInTerms": "Stansted Express"
          },
          {
            "nameInTerms": "Thameslink"
          },
          {
            "nameInTerms": "TransPennine Express"
          },
          {
            "nameInTerms": "Transport for Wales"
          },
          {
            "nameInTerms": "West Midlands Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "英國：官網列的鐵路公司都能搭、訂位免費；倫敦地鐵（Underground）、Heathrow Express 不在名單。",
        "evidence": [
          {
            "sourceId": "ir_gb",
            "quote": "However, Interrail is not valid on all carriers. See a list of all carriers included below:"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Frecciarossa",
        "kind": "surcharge",
        "note": "Frecciarossa 必須訂位，二等 €13",
        "fee": 13,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Frecciarossa (FR)\n2nd class: €13"
          }
        ]
      },
      {
        "nameInTerms": "Frecciargento",
        "kind": "surcharge",
        "note": "Frecciargento 必須訂位，二等 €13",
        "fee": 13,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Frecciargento (FA)\n2nd class: €13"
          }
        ]
      },
      {
        "nameInTerms": "Frecciabianca",
        "kind": "surcharge",
        "note": "Frecciabianca 必須訂位，二等 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Frecciabianca (FB)\n2nd class: €10"
          }
        ]
      },
      {
        "nameInTerms": "Intercity",
        "kind": "surcharge",
        "note": "Intercity 必須訂位，二等 €6.50",
        "fee": 6.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Intercity\n2nd class -\nElige\n: €6,50\n1st class -\nElige Confort\n: €10\nReservation compulsory"
          }
        ]
      },
      {
        "nameInTerms": "TGV INOUI",
        "kind": "surcharge",
        "note": "TGV INOUI 必須訂位，二等 €10～20（照上限 €20 算）",
        "fee": 20,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "TGV INOUI\n(TGV)\nSNCF High speed trains around France\n2nd class: €10 - €20"
          }
        ]
      },
      {
        "nameInTerms": "OUIGO",
        "kind": "surcharge",
        "note": "OUIGO 必須訂位：高速 €10～20、一般 €5～10（照上限 €20 算）",
        "fee": 20,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "OUIGO\nGrand Vitesse (OGV)\nSNCF Low-cost High speed trains around France\nSeat reservation: €10 - €20"
          }
        ]
      },
      {
        "nameInTerms": "Intercités",
        "kind": "surcharge",
        "note": "Intercités 部分路線必須訂位 €10～20、其他建議訂位 €1.60（照上限 €20 算）",
        "fee": 20,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Intercités (IC)\nSNCF classic long distance trains around France\nRoutes with mandatory reservations\n2nd class: €10 - €20"
          }
        ]
      },
      {
        "nameInTerms": "AVE",
        "kind": "surcharge",
        "note": "法國境內的 RENFE AVE 必須訂位 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "AVE\nRENFE high speed trains. Runs on Lyon/Marseille - Nimes - Montpellier - Perpignan\nElige: €10"
          }
        ]
      },
      {
        "nameInTerms": "OUIGO Train Classique",
        "kind": "surcharge",
        "note": "OUIGO 一般列車訂位 €5～10（照上限算）",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Train Classique(OTC)\nSNCF low-cost long distance trains around France\nSeat reservation:  €5 - €10"
          }
        ]
      },
      {
        "nameInTerms": "Nomad",
        "kind": "surcharge",
        "note": "諾曼第 TER Nomad 部分班次必須訂位 €2.50（保守照付算）",
        "fee": 2.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regional trains around the Normandy region\n2nd and 1st class: €2,50"
          }
        ]
      },
      {
        "nameInTerms": "FLUO",
        "kind": "surcharge",
        "note": "大東部 TER FLUO 往返巴黎必須訂位 €1.70",
        "fee": 1.7,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regional trains around the Grand Est region\n2nd and 1st class: €1,70"
          }
        ]
      },
      {
        "nameInTerms": "TERGV",
        "kind": "surcharge",
        "note": "里爾出發的 TERGV（走高速線）要補 €2",
        "fee": 2,
        "evidence": [
          {
            "sourceId": "ir_fr",
            "quote": "trains from Lille Europe (local high speed trains) require a supplement of €2,- as they run on high-speed lines"
          }
        ]
      },
      {
        "nameInTerms": "Euromed",
        "kind": "surcharge",
        "note": "Euromed 必須訂位，二等 €6.50",
        "fee": 6.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Euromed\n2nd class -\nElige:\n€6,50"
          }
        ]
      },
      {
        "nameInTerms": "iryo",
        "kind": "surcharge",
        "note": "iryo 必須訂位，二等 €10",
        "fee": 10,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "iryo\n2nd class -\nInicial Superior\n: €10"
          }
        ]
      },
      {
        "nameInTerms": "Alvia",
        "kind": "surcharge",
        "note": "Alvia 必須訂位，二等 €6.50",
        "fee": 6.5,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Alvia\n2nd class -\nElige\n: €6,50"
          }
        ]
      },
      {
        "nameInTerms": "Avant",
        "kind": "surcharge",
        "note": "Avant 必須訂位 €4",
        "fee": 4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Avant\n2nd class -\nElige\n: €4"
          }
        ]
      },
      {
        "nameInTerms": "Media Distancia",
        "kind": "surcharge",
        "note": "Media Distancia 必須訂位 €4",
        "fee": 4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Media Distancia\n2nd class -\nElige\n: €4"
          }
        ]
      },
      {
        "nameInTerms": "Regional Exprés",
        "kind": "surcharge",
        "note": "Regional Exprés 有的班次要訂位 €4（保守照付算）",
        "fee": 4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regional Exprés\n2nd class -\nElige\n: €4\nReservations are not always mandatory"
          }
        ]
      },
      {
        "nameInTerms": "Supercity",
        "kind": "surcharge",
        "note": "SuperCity（Pendolino）必須訂位，二等 €2.90",
        "fee": 2.9,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Supercity (SC)\n2nd class: €2,90"
          }
        ]
      },
      {
        "nameInTerms": "Regiojet",
        "kind": "surcharge",
        "note": "RegioJet 必須訂位 €1.30～2.80（照上限算）",
        "fee": 2.8,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Regiojet (IC)\nPrague – Pardubice – Olomouc – Ostrava – Bohumin\nPrague – Brno – Breclav\n€1.30 - €2.80"
          }
        ]
      },
      {
        "nameInTerms": "Bernina Express",
        "kind": "surcharge",
        "note": "Bernina Express 觀景車訂位 €30～39（照上限算）",
        "fee": 39,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Long routes** High season: €39 (36 CHF)"
          }
        ]
      },
      {
        "nameInTerms": "Glacier Express",
        "kind": "surcharge",
        "note": "Glacier Express 訂位 €37～53（照上限算）",
        "fee": 53,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Glacier Express (PE)\nShort routes*: €37 (44 CHF)\nLong routes: €53 (49 CHF)"
          }
        ]
      },
      {
        "nameInTerms": "Golden Pass",
        "kind": "surcharge",
        "note": "GoldenPass 訂位 €4.40～24.40（照上限算）",
        "fee": 24.4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "for more information, fees range from €4.40 – €24.40."
          }
        ]
      },
      {
        "nameInTerms": "Gotthard Panoramic Express",
        "kind": "not_covered",
        "note": "只有頭等，二等票不能搭",
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Gotthard Panoramic Express (PE)\n1st class: €15"
          }
        ]
      },
      {
        "nameInTerms": "Intercity Direct",
        "kind": "surcharge",
        "note": "Intercity Direct 在 Schiphol～Rotterdam 之間要補 €3（保守照補算）",
        "fee": 3,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "Intercity Direct/Eurocity Direct (ICD/ECD)\n1st & 2nd class: €3*"
          }
        ]
      },
      {
        "nameInTerms": "RER",
        "kind": "not_covered",
        "note": "巴黎 RER 不含（往戴高樂、奧利機場、凡爾賽、迪士尼要另外買票）",
        "evidence": [
          {
            "sourceId": "ir_fr",
            "quote": "RER trains connect central Paris with suburban areas of the city. Please note these trains are\nNOT\nincluded in the Pass."
          }
        ]
      },
      {
        "nameInTerms": "Diabolo",
        "kind": "surcharge",
        "note": "到布魯塞爾機場要付 Diabolo 附加費 €6.40（路線資料多半不寫，可能沒算到）",
        "fee": 6.4,
        "evidence": [
          {
            "sourceId": "ir_fees",
            "quote": "In Belgium, trains to Brussels Airport require a ‘Diabolo supplement’.\nCost of the supplement?\n€6,40 in first or second class"
          }
        ]
      },
      {
        "nameInTerms": "Eurostar",
        "kind": "surcharge",
        "note": "Eurostar 要訂位，訂位費另頁沒存：不算涵蓋",
        "evidence": [
          {
            "sourceId": "ir_cond",
            "quote": "For journeys with these trains your Pass must be valid in both the country of"
          }
        ]
      },
      {
        "nameInTerms": "Leonardo Express",
        "kind": "not_covered",
        "note": "全車頭等，二等票不能搭（羅馬～機場可改搭 Frecciarossa）",
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "All seats are 1st class, therefore a 1st class Interrail Pass is required to travel on this train. If you have a 2nd Class Interrail Pass you will need to buy a ticket."
          }
        ]
      },
      {
        "nameInTerms": "Malpensa Express",
        "kind": "not_covered",
        "note": "米蘭～Malpensa 機場的火車不含",
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "Trains between Milan and Malpensa airport are not included in your Pass."
          }
        ]
      },
      {
        "nameInTerms": "Lecco and Piona",
        "kind": "not_covered",
        "note": "Lecco～Piona 之間的火車不含（路線名稱多半不寫這段，可能比對不到）",
        "evidence": [
          {
            "sourceId": "ir_it",
            "quote": "Trains between Lecco and Piona are not included in your Pass."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "anyone",
    "note": "成人（28～59 歲）二等價。33 國的參與業者都能搭；在自己居住國只能搭出入境各一趟。高速、夜車多半要另外訂位付費（照官網訂位費頁計入）。",
    "evidence": [
      {
        "sourceId": "ir_cond",
        "quote": "4.3.2. Restriction on using an Interrail Global Pass in your Country of Residence. You may"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Interrail.com",
      "note": "官網依居住國顯示，台灣選 Outside Europe",
      "evidence": [
        {
          "sourceId": "ir_price",
          "quote": "以下逐字取自 interrail.com 官網各通票頁載入價格用的 JSON"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Interrail Pass prices (pass_innovator.settings JSON)",
    "source_url": "https://www.interrail.com/en-int/interrail-passes/one-country-pass",
    "fetched_at": "2026-12-16T15:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ir_price",
      "tier": "terms",
      "name": "Interrail Pass prices (pass_innovator.settings JSON)",
      "url": "https://www.interrail.com/en-int/interrail-passes/one-country-pass",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_fees",
      "tier": "terms",
      "name": "Domestic train reservation fees | Interrail.com",
      "url": "https://www.interrail.com/en-int/book-reservations/reservation-fees/domestic-train-reservation-fees",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_cond",
      "tier": "terms",
      "name": "Interrail Pass Conditions of Use v19",
      "url": "https://www.interrail.com/content/dam/_new-structure/doc/terms/v19_interrail_pass_conditions_of_use.pdf",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_gb",
      "tier": "terms",
      "name": "Trains in Great Britain | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-great-britain",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_it",
      "tier": "terms",
      "name": "Trains in Italy | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-italy",
      "fetched_at": "2026-12-16T15:30:00Z"
    },
    {
      "id": "ir_fr",
      "tier": "terms",
      "name": "Trains in France | Interrail.com",
      "url": "https://www.interrail.com/en-int/plan-your-trip/tips-and-tricks/trains-europe/trains-country/trains-france",
      "fetched_at": "2026-12-16T15:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Interrail Global Pass",
  "currency": "EUR",
  "applicableArea": {
    "cities": [
      "維也納",
      "阿姆斯特丹",
      "布拉格",
      "巴黎",
      "慕尼黑",
      "柏林",
      "布達佩斯",
      "羅馬",
      "巴塞隆納",
      "倫敦",
      "蘇黎世"
    ],
    "region": "歐洲 33 國"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。歐洲 33 國參與業者的火車（英國、瑞士也含）；高速、夜車另付訂位費。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:56:50.432Z",
    "method": "autocheck+session_read"
  }
});
