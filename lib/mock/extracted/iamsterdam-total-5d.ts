import { PassSchema, type Pass } from "../../types/schema";

/**
 * I amsterdam City Card Total Experience 5 days（120 hours）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ams_ia_total_5d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ams_ia_total_5d-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const IAMSTERDAM_TOTAL_5D: Pass = PassSchema.parse({
  "id": "pass_ATT_AMS_IAT5",
  "name": "5 日（120 小時）",
  "category": "attraction",
  "price": 140,
  "validity": {
    "type": "continuous_hours",
    "hours": 120
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Walking Tour - You're perfect introduction to the city",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Walking Tour - You're perfect introduction to the city"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Teylers Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Teylers Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Museum: Het verhaal van Amsterdam in beweging",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Museum: Het verhaal van Amsterdam in beweging"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "A-Bike Rental Central Station",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Central Station"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Suriname Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Suriname Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Verwey Museum Haarlem",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Verwey Museum Haarlem"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Self-Guided Food Tour: De Jordaan District",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Self-Guided Food Tour: De Jordaan District"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Zaans Museum and Verkade Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Zaans Museum and Verkade Experience"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Czar Peter House",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Czar Peter House"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fort Pampus",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Fort Pampus"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Zuiderzee Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Zuiderzee Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Volendams Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Volendams Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wevershuis",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Wevershuis"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "運河遊船",
      "nameInTerms": "LOVERS Canal Cruises - Amsterdam Canal Cruise",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次運河遊船，任一家合作業者都行；每天 10:00～18:00 可直接上船、不用預約（FAQ）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "LOVERS Canal Cruises - Amsterdam Canal Cruise"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "Your City Card includes one canal cruise with any participating operator."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "H'ART Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "H'ART Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Frans Hals Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Frans Hals Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Molen van Sloten-Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Molen van Sloten-Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Het Schip",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Museum Het Schip"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Geelvinck Pianola Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Geelvinck Pianola Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of the Canals",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Museum of the Canals"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Arcam, the architectural centre of Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Arcam, the architectural centre of Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Volendam-Marken Express",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Volendam-Marken Express"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Famous Boom Chicago Comedy Show",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "The Famous Boom Chicago Comedy Show"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "ARTIS-Micropia",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "ARTIS-Micropia"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "NEMO Science Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "NEMO Science Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "運河遊船",
      "nameInTerms": "Smidtje Canal Cruises Amsterdam",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次運河遊船，任一家合作業者都行；每天 10:00～18:00 可直接上船、不用預約（FAQ）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Smidtje Canal Cruises Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "Your City Card includes one canal cruise with any participating operator."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Moco Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Moco Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Luther Museum Amsterdam: Ontdek de Geschiedenis",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Luther Museum Amsterdam: Ontdek de Geschiedenis"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "ARTIS-Groote Museum, hét interactieve natuurmuseum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "ARTIS-Groote Museum, hét interactieve natuurmuseum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "De Hortus: Historic Green Escape in Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "De Hortus: Historic Green Escape in Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Het Woonbootmuseum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Het Woonbootmuseum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "ARTIS-Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "ARTIS-Park"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam City Archives",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam City Archives"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Foam Photography Museum Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Foam Photography Museum Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The National Maritime Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "The National Maritime Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "De Nieuwe Kerk Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "De Nieuwe Kerk Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Cobra",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Museum Cobra"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Dutch Fortress Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "The Dutch Fortress Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "運河遊船",
      "nameInTerms": "Smidtje Canal Cruises - Haarlem",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次運河遊船，任一家合作業者都行；每天 10:00～18:00 可直接上船、不用預約（FAQ）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Smidtje Canal Cruises - Haarlem"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "Your City Card includes one canal cruise with any participating operator."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Tot Zover",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Museum Tot Zover"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Zaanse Tijd (Zaan Time Museum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Museum Zaanse Tijd (Zaan Time Museum)"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Singer Laren",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Singer Laren"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "A-Bike Rental Kerkstraat",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Kerkstraat"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rembrandt House Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Rembrandt House Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Castle Muiderslot",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Castle Muiderslot"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Resistance Museum Junior",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "The Resistance Museum Junior"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Embassy of the Free Mind",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Embassy of the Free Mind"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Self-Guided Food Tour: De Pijp Neigbourhood",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Self-Guided Food Tour: De Pijp Neigbourhood"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "A'dam Lookout",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A'dam Lookout"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Eye Filmmuseum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Eye Filmmuseum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "Discount Bike Rental",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Discount Bike Rental"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rijksmuseum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Rijksmuseum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Ons' Lieve Heer op Solder",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Museum Ons' Lieve Heer op Solder"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Huis Marseille, Museum for Photography",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Huis Marseille, Museum for Photography"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Holocaust Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "National Holocaust Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Resistance Museum (Verzetsmuseum Amsterdam)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Resistance Museum (Verzetsmuseum Amsterdam)"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Portuguese Synagogue",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Portuguese Synagogue"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "HOUSE of GASSAN",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "HOUSE of GASSAN"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "運河遊船",
      "nameInTerms": "Canal Cruise Amsterdam - Highlights",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次運河遊船，任一家合作業者都行；每天 10:00～18:00 可直接上船、不用預約（FAQ）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Canal Cruise Amsterdam - Highlights"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "Your City Card includes one canal cruise with any participating operator."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Klimbos Fun Forest",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Klimbos Fun Forest"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wereldmuseum Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Wereldmuseum Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "THIS IS HOLLAND - The Ultimate 5D Flight Experience",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "THIS IS HOLLAND - The Ultimate 5D Flight Experience"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Allard Pierson",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Allard Pierson"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Holland Casino Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Holland Casino Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fabrique des Lumières",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Fabrique des Lumières"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stedelijk Museum - Modern and Contemporary Art and Design",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Stedelijk Museum - Modern and Contemporary Art and Design"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Huis Willet-Holthuysen",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Huis Willet-Holthuysen"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Pipe Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Pipe Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Tulip Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Tulip Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Volendam Rent & Event",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Volendam Rent & Event"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jewish Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Jewish Museum"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Oude Kerk (Old Church)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Oude Kerk (Old Church)"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "STRAAT Museum – Street art en graffiti in Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "STRAAT Museum – Street art en graffiti in Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "A-Bike Rental Vondelpark",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Vondelpark"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "Yellow Bike Tours & Rental",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Yellow Bike Tours & Rental"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "Amsterbike Bike Rental & Delivery",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterbike Bike Rental & Delivery"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "運河遊船",
      "nameInTerms": "City Canal Cruise Blue Boat Company",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次運河遊船，任一家合作業者都行；每天 10:00～18:00 可直接上船、不用預約（FAQ）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "City Canal Cruise Blue Boat Company"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "Your City Card includes one canal cruise with any participating operator."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Amsterdam Self Guided Tour (walk, bike & sailing)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Self Guided Tour (walk, bike & sailing)"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "運河遊船",
      "nameInTerms": "Amsterdam Boat Cruises – Boat trip through the Amsterdam canals",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次運河遊船，任一家合作業者都行；每天 10:00～18:00 可直接上船、不用預約（FAQ）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Boat Cruises – Boat trip through the Amsterdam canals"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "Your City Card includes one canal cruise with any participating operator."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "Yellow Bike Amsterdam Central Station bike rental",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Yellow Bike Amsterdam Central Station bike rental"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "腳踏車租借",
      "nameInTerms": "A-Bike Rental Amstel",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "Total Experience 只含一次 24 小時腳踏車租借，任一家租車店都行"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Amstel"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        },
        {
          "sourceId": "if",
          "quote": "One 24-hour bike rental to explore the city like the locals"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Anne Frank Walk",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Anne Frank Walk"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pop-up locatie Museum van de Geest",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Pop-up locatie Museum van de Geest"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "My Treats",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "My Treats"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Volendam Half-Day Tour from Amsterdam — Cheese, Clogs & Authentic Village Life",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Volendam Half-Day Tour from Amsterdam — Cheese, Clogs & Authentic Village Life"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Zaanse Schans Windmills",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Zaanse Schans Windmills"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Van Loon - Historisch huis in Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Museum Van Loon - Historisch huis in Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "GVB"
          }
        ],
        "modes": [
          "tram",
          "subway",
          "bus",
          "ferry"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "if",
            "quote": "The Total Experience Card includes unlimited access to public transport within Amsterdam, provided by GVB. This covers trams, metros, buses, and ferries (the white and blue vehicles). Night buses are also included"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "NS trains and other transport outside GVB (e.g. Connexxion)",
        "kind": "not_covered",
        "note": "往返 Schiphol、Zaandam 要另外買 Amsterdam Region Travel Ticket 或火車票",
        "evidence": [
          {
            "sourceId": "if",
            "quote": "Unfortunately, trains (NS) and other transport services outside of GVB, such as Connexxion, are not included with the Total Experience Card."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 12
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "只有尚未啟用的卡能取消退款",
      "evidence": [
        {
          "sourceId": "if",
          "quote": "Refunds are only possible if the card has not been activated. Once the card is activated, cancellation is no longer possible."
        }
      ]
    },
    "note": "價格是成人票（兒童 4～17 歲 €40，要跟成人票一起買，沒讀）。含一次運河遊船、一次 24 小時腳踏車租借（各算一個額度）、GVB 市內交通（含渡輪與夜間巴士；電車與地鐵 00:30 後停駛）。每個景點只能進一次。效期是連續小時、不是日曆日；沒啟用的卡自購買日起一年內有效。免費清單是官網活動行事曆篩選「Free with City Card」的 87 筆（含租腳踏車、運河遊船、徒步與美食導覽等活動，不只博物館），官網寫「70 多處」。梵谷美術館與安妮之家不含（FAQ 明寫）。少數景點要先訂時段（FAQ：Most City Card locations don't require a timeslot reservation，但有些要；Heineken Experience 要用卡號訂時段），訂時段不等於啟用卡片。",
    "evidence": [
      {
        "sourceId": "ip",
        "quote": "Kids (4-17) €40 per card"
      },
      {
        "sourceId": "if",
        "quote": "If your Total Experience Card has not yet been activated, it remains valid for one year from the date of purchase."
      },
      {
        "sourceId": "if",
        "quote": "The Van Gogh Museum and the Anne Frank House are not included in the Explorer or the Total Experience Card."
      },
      {
        "sourceId": "if",
        "quote": "Important: booking a timeslot does NOT activate your City Card."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "iamsterdam.com",
      "url": "https://www.iamsterdam.com/en/tickets/i-amsterdam-city-card",
      "note": "線上訂購；啟用時間由你決定（第一次使用才開始算）",
      "evidence": [
        {
          "sourceId": "ip",
          "quote": "Order your City Card easily online."
        },
        {
          "sourceId": "ip",
          "quote": "You decide when your City Card starts."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "I amsterdam Store at Amsterdam Central Station",
      "obtain": "physical",
      "note": "Total Experience 有實體卡，只在這間店領",
      "evidence": [
        {
          "sourceId": "ip",
          "quote": "Yes! The Total Experience Card is available as a physical card for both adults and children at the I amsterdam Store at Amsterdam Central Station."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "I amsterdam City Card（票種與價格）｜Amsterdam & Partners",
    "source_url": "https://www.iamsterdam.com/en/tickets/i-amsterdam-city-card",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ip",
      "tier": "terms",
      "name": "I amsterdam City Card（票種與價格）｜Amsterdam & Partners",
      "url": "https://www.iamsterdam.com/en/tickets/i-amsterdam-city-card",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "if",
      "tier": "terms",
      "name": "I amsterdam City Card FAQ｜Amsterdam & Partners",
      "url": "https://www.iamsterdam.com/en/tickets/i-amsterdam-city-card/i-amsterdam-city-card-faq",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "ifree",
      "tier": "terms",
      "name": "Free with the I amsterdam City Card（免費入場清單）｜Amsterdam & Partners",
      "url": "https://www.iamsterdam.com/en/whats-on/calendar?city-card-benefits=freecard",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "I amsterdam City Card Total Experience",
  "applicableArea": {
    "cities": [
      "阿姆斯特丹"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。87 處博物館、景點各免費一次（國家博物館、市立博物館等；梵谷美術館、安妮之家不含），運河遊船與腳踏車租借各一次，GVB 電車公車地鐵；啟用起連續 120 小時。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T18:59:27.634Z",
    "method": "autocheck+session_read"
  }
});
