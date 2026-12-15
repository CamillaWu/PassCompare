import { PassSchema, type Pass } from "../../types/schema";

/**
 * I amsterdam City Card Explorer 7 activities：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ams_ia_explorer_7 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ams_ia_explorer_7-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const IAMSTERDAM_EXPLORER_7: Pass = PassSchema.parse({
  "id": "pass_ATT_AMS_IAE7",
  "name": "任選 7 項",
  "category": "attraction",
  "price": 95,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "A-Bike Rental Central Station",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Central Station"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "LOVERS Canal Cruises - Amsterdam Canal Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "LOVERS Canal Cruises - Amsterdam Canal Cruise"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Smidtje Canal Cruises Amsterdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Smidtje Canal Cruises Amsterdam"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Smidtje Canal Cruises - Haarlem",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Smidtje Canal Cruises - Haarlem"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "A-Bike Rental Kerkstraat",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Kerkstraat"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Discount Bike Rental",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Discount Bike Rental"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Canal Cruise Amsterdam - Highlights",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Canal Cruise Amsterdam - Highlights"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "A-Bike Rental Vondelpark",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Vondelpark"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Yellow Bike Tours & Rental",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Yellow Bike Tours & Rental"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Amsterbike Bike Rental & Delivery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterbike Bike Rental & Delivery"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "City Canal Cruise Blue Boat Company",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "City Canal Cruise Blue Boat Company"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Amsterdam Boat Cruises – Boat trip through the Amsterdam canals",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Amsterdam Boat Cruises – Boat trip through the Amsterdam canals"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "Yellow Bike Amsterdam Central Station bike rental",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "Yellow Bike Amsterdam Central Station bike rental"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
      "nameInTerms": "A-Bike Rental Amstel",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ifree",
          "quote": "A-Bike Rental Amstel"
        },
        {
          "sourceId": "if",
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 7,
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
          "quote": "You can pick any of the locations & attractions from the city card selection."
        },
        {
          "sourceId": "if",
          "quote": "All included locations offer one-time admission with the City Card."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "價格是成人票（兒童 4～17 歲 €29，要跟成人票一起買，沒讀）。不含交通。7 個額度從同一份 87 筆清單任選（運河遊船、腳踏車租借也佔一個額度）；額度用完卡就失效，不一定撐滿 5 天。只有電子票、沒有實體卡。每個景點只能進一次。免費清單是官網活動行事曆篩選「Free with City Card」的 87 筆（含租腳踏車、運河遊船、徒步與美食導覽等活動，不只博物館），官網寫「70 多處」。梵谷美術館與安妮之家不含（FAQ 明寫）。少數景點要先訂時段（FAQ：Most City Card locations don't require a timeslot reservation，但有些要；Heineken Experience 要用卡號訂時段），訂時段不等於啟用卡片。",
    "evidence": [
      {
        "sourceId": "ip",
        "quote": "Kids (4-17) €29 per card"
      },
      {
        "sourceId": "if",
        "quote": "The card will also expire when the number of activities previously purchased has been reached."
      },
      {
        "sourceId": "if",
        "quote": "Is there a physical Explorer Card available? No, our Explorer Card is only available as a digital product."
      },
      {
        "sourceId": "if",
        "quote": "NB: the Explorer card does not offer access to public transport from GVB"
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
  "groupName": "I amsterdam City Card Explorer",
  "applicableArea": {
    "cities": [
      "阿姆斯特丹"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。87 處博物館、景點、遊船任選 7 處，啟用起連續 5 天；不含交通。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T18:59:35.354Z",
    "method": "autocheck+session_read"
  }
});
