import { PassSchema, type Pass } from "../../types/schema";

/**
 * Bavarian Palace Administration 14-day ticket（巴伐利亞城堡管理局 14 日票）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish muc_schloss_14d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-muc_schloss_14d-2026-12-11T13-19-37；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const BAVARIAN_PALACES_14D: Pass = PassSchema.parse({
  "id": "pass_ATT_BAV_SB14",
  "name": "14 日票",
  "category": "attraction",
  "price": 40,
  "validity": {
    "type": "consecutive_days",
    "days": 14
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Ansbach: Residence",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Ansbach: Residence"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Johannisburg Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Aschaffenburg: Johannisburg Palace; Pompeiianum; Schönbusch Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pompeiianum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Aschaffenburg: Johannisburg Palace; Pompeiianum; Schönbusch Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Schönbusch Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Aschaffenburg: Johannisburg Palace; Pompeiianum; Schönbusch Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "New Residence in Bamberg",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bamberg: New Residence in Bamberg"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Seehof Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bamberg/Memmelsdorf: Seehof Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "New Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bayreuth: New Palace; Margravial Opera House; Hermitage Old Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Margravial Opera House",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bayreuth: New Palace; Margravial Opera House; Hermitage Old Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hermitage Old Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bayreuth: New Palace; Margravial Opera House; Hermitage Old Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Garden Museum Fantaisie Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bayreuth/Donndorf: Garden Museum Fantaisie Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Oriental Building",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bayreuth/Wonsees-Sanspareil: Oriental Building; Zwernitz Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Zwernitz Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Bayreuth/Wonsees-Sanspareil: Oriental Building; Zwernitz Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Burghausen: Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Burghausen: Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cadolzburg: Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Cadolzburg: Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ehrenburg Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Coburg: Ehrenburg Palace; Coburg Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Coburg Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Coburg: Ehrenburg Palace; Coburg Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rosenau Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Coburg/Rödental: Rosenau Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Dachau: Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券，名額有限；這處自己不賣 14 日票（要先在別處買好）"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Dachau: Palace (no sale of annual tickets and 14-day tickets!)"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Walhalla",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Donaustauf: Walhalla"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Willibaldsburg Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Eichstätt: Willibaldsburg Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ellingen: Residence",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Ellingen: Residence"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Casino / Island villa",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Feldafing am Starnberger See: Casino / Island villa"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "New Palace and King Ludwig II Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Herrenchiemsee: New Palace and King Ludwig II Museum; Museum in Augustinian Monastery (Old Palace)"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum in Augustinian Monastery (Old Palace)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Herrenchiemsee: New Palace and King Ludwig II Museum; Museum in Augustinian Monastery (Old Palace)"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Höchstädt: Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Höchstädt: Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mathias and Anna Gasteiger's House",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Holzhausen am Ammersee: Mathias and Anna Gasteiger's House"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hall of Liberation",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Kelheim: Hall of Liberation"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kempten: Residence",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Kempten: Residence"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St. Bartholomew's Church",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Königssee: St. Bartholomew's Church"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Plassenburg Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Kulmbach: Plassenburg Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Trausnitz Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Landshut: Trausnitz Castle; Town Residence"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Town Residence",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Landshut: Trausnitz Castle; Town Residence"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lauenstein Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Ludwigsstadt: Lauenstein Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Linderhof Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Linderhof/Ettal: Linderhof Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Munich Residence",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich: Munich Residence, Treasury, Cuvilliés Theatre; Hall of Fame and Statue of Bavaria; Nymphenburg Palace; Marstallmuseum / Museum of Nymphenburg Porcelain"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Munich: Treasury",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich: Munich Residence, Treasury, Cuvilliés Theatre; Hall of Fame and Statue of Bavaria; Nymphenburg Palace; Marstallmuseum / Museum of Nymphenburg Porcelain"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cuvilliés Theatre",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich: Munich Residence, Treasury, Cuvilliés Theatre; Hall of Fame and Statue of Bavaria; Nymphenburg Palace; Marstallmuseum / Museum of Nymphenburg Porcelain"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hall of Fame and Statue of Bavaria",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich: Munich Residence, Treasury, Cuvilliés Theatre; Hall of Fame and Statue of Bavaria; Nymphenburg Palace; Marstallmuseum / Museum of Nymphenburg Porcelain"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nymphenburg Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich: Munich Residence, Treasury, Cuvilliés Theatre; Hall of Fame and Statue of Bavaria; Nymphenburg Palace; Marstallmuseum / Museum of Nymphenburg Porcelain"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Marstallmuseum / Museum of Nymphenburg Porcelain",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich: Munich Residence, Treasury, Cuvilliés Theatre; Hall of Fame and Statue of Bavaria; Nymphenburg Palace; Marstallmuseum / Museum of Nymphenburg Porcelain"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Schleißheim Old Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich/Oberschleißheim: Schleißheim Old Palace; Schleißheim New Palace; Lustheim Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Schleißheim New Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich/Oberschleißheim: Schleißheim Old Palace; Schleißheim New Palace; Lustheim Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lustheim Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Munich/Oberschleißheim: Schleißheim Old Palace; Schleißheim New Palace; Lustheim Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Neuburg an der Donau: Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Neuburg an der Donau: Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Neuschwanstein Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先領免費入場券：新天鵝堡只能在 Hohenschwangau 售票中心當天現場領，或官方線上票務商店訂；常很早售完（先到先得），原文寫一般不能預約，也沒寫 14 日票能不能線上訂免費票"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Neuschwanstein/Schwangau: Neuschwanstein Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Imperial Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Nuremberg: Imperial Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prunn Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Riedenburg (Altmühltal): Prunn Castle"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kings's House",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券，名額有限；這處自己不賣 14 日票（要先在別處買好）"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Schachen: Kings's House (no sale of annual tickets and 14-day tickets!)"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Julius Exter's House",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Übersee/Feldwies: Julius Exter's House"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Veitshöchheim: Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Veitshöchheim: Palace"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Würzburg Residence",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Würzburg: Würzburg Residence; Marienberg Fortress and Prince's Building"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Marienberg Fortress and Prince's Building",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先在售票處領免費入場券（多數景點有入場系統或導覽時段），名額有限、不保證有位；必須的導覽團已含在內"
        }
      ],
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Würzburg: Würzburg Residence; Marienberg Fortress and Prince's Building"
        },
        {
          "sourceId": "sb",
          "quote": "Visits without a free ticket, i.e. only on presentation of an annual season ticket or a 14-day ticket, are not possible."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "eligibility": {
      "other": "票不能轉讓，只有票上登記的使用者能用，櫃檯可能要看附照片的證件；這張是單人票（家庭或兩位伴侶票另計）"
    },
    "note": "Hohenschwangau（天鵝堡，在新天鵝堡旁邊）不能用，因為不是巴伐利亞城堡管理局管的。特展與另外收費的主題導覽不含，必要的導覽團含在內（2026-12-04 WebFetch 摘要記載）。每個景點入場前都要到售票處（少數可線上）領一張免費票，不能只憑卡直接進；沒有保留名額給持卡人，票發完就沒了。18 歲以下本來免費，但同樣要領免費票。線上訂購是郵寄空白票（不能自己列印），海外寄送可能要好幾週，實際上要在第一個景點的售票窗口買。",
    "evidence": [
      {
        "sourceId": "sb",
        "quote": "Please note that Hohenschwangau Castle CANNOT BE VISITED with the 14-day ticket or annual season ticket"
      },
      {
        "sourceId": "sb",
        "quote": "Guided tours required for entry are included. Special or themed tours that carry a charge cost extra."
      },
      {
        "sourceId": "sb",
        "quote": "Please note that no separate contingents are held for holders of an annual season ticket or a 14-day ticket and that free tickets can only be issued as long as tickets are available."
      },
      {
        "sourceId": "sb",
        "quote": "The tickets are not transferrable and are only valid for the user(s) entered on them."
      },
      {
        "sourceId": "sb",
        "quote": "Unfortunately the tickets are not available as \"Print at home\" tickets."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "ticket offices in all our palaces, castles and other sights",
      "note": "King's House on Schachen 與 Dachau 城堡不賣",
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "ticket offices in all our palaces, castles and other sights (excluding the King's House on Schachen and Dachau Palace)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Infopoint Museen & Schlösser in Bayern",
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "at the Infopoint Museen & Schlösser in Bayern"
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "online bookshop",
      "obtain": "physical",
      "note": "郵寄空白票、不能自己列印，海外寄送可能要幾週",
      "evidence": [
        {
          "sourceId": "sb",
          "quote": "Tickets ordered online are sent by post and are always sent blank"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Annual season tickets and 14-day tickets｜Bavarian Palace Administration",
    "source_url": "https://www.schloesser.bayern.de/englisch/palace/objects/jahresk.htm",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "sb",
      "tier": "terms",
      "name": "Annual season tickets and 14-day tickets｜Bavarian Palace Administration",
      "url": "https://www.schloesser.bayern.de/englisch/palace/objects/jahresk.htm",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "巴伐利亞城堡管理局",
  "applicableArea": {
    "cities": [
      "慕尼黑",
      "福森"
    ],
    "region": "巴伐利亞"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。新天鵝堡、林德霍夫、慕尼黑王宮、寧芬堡等 40 多處城堡各一次，第一次參觀起 14 天；不含高天鵝堡，新天鵝堡網購場次另付預約費。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:19:40.784Z",
    "method": "autocheck+session_read"
  }
});
