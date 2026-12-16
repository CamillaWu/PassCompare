import { PassSchema, type Pass } from "../../types/schema";

/**
 * Prague Visitor Pass 120 小時：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish pvp_120h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-pvp_120h-2026-12-09T19-39-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const PRAGUE_VISITOR_PASS_120H: Pass = PassSchema.parse({
  "id": "pass_ATT_PRG_PVP120",
  "name": "120 小時",
  "category": "attraction",
  "price": 3900,
  "validity": {
    "type": "continuous_hours",
    "hours": 120
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Wenceslas Square ice rink",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "原文只有清單標籤「Free」，沒寫是不是只有冬季開放、能滑多久"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tWenceslas-Square-ice-rink\thttps://www.praguevisitorpass.eu/Experiences/Wenceslas-Square-ice-rink"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Vintage Tram",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tVintage-Tram\thttps://www.praguevisitorpass.eu/Experiences/Vintage-Tram"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prague Castle",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "清單另外單列了城堡內的大教堂、舊皇宮、聖喬治教堂、黃金巷等，原文沒寫是否與「Prague Castle」重複計算"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrague-Castle\thttps://www.praguevisitorpass.eu/Experiences/Prague-Castle"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cathedral of St Vitus",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tCathedral-of-St-Vitus\thttps://www.praguevisitorpass.eu/Experiences/Cathedral-of-St-Vitus"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Old Royal Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tOld-Royal-Palace\thttps://www.praguevisitorpass.eu/Experiences/Old-Royal-Palace"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St George's Basilica",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tSt-George-s-Basilica\thttps://www.praguevisitorpass.eu/Experiences/St-George-s-Basilica"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Golden lane",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tGolden-lane\thttps://www.praguevisitorpass.eu/Experiences/Golden-lane"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lobkowicz Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tLobkowicz-Palace\thttps://www.praguevisitorpass.eu/Experiences/Lobkowicz-Palace"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Old Town Hall with Astronomical Clock",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tOld-Town-Hall-with-Astronomical-Clock\thttps://www.praguevisitorpass.eu/Experiences/Old-Town-Hall-with-Astronomical-Clock"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Clementinum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tThe-Clementinum\thttps://www.praguevisitorpass.eu/Experiences/The-Clementinum"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nova radnice – paternoster tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tNova-radnice-–-paternoster-tour\thttps://www.praguevisitorpass.eu/Experiences/Nova-radnice-–-paternoster-tour"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Medieval Underground",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMedieval-Underground\thttps://www.praguevisitorpass.eu/Experiences/Medieval-Underground"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Old Town and Jewish Quarter",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tOld-Town-and-Jewish-Quarter\thttps://www.praguevisitorpass.eu/Experiences/Old-Town-and-Jewish-Quarter"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prague Castle District",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrague-Castle-District\thttps://www.praguevisitorpass.eu/Experiences/Prague-Castle-District"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Inside Jewish Prague A Journey Through Time",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tInside-Jewish-Prague-A-Journey-Through-Time\thttps://www.praguevisitorpass.eu/Experiences/Inside-Jewish-Prague-A-Journey-Through-Time"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Guides Tours – The secret of secrets tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tGuides-Tours-–-The-secret-of-secrets-tour\thttps://www.praguevisitorpass.eu/Experiences/Guides-Tours-–-The-secret-of-secrets-tour"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prague Venice river cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "好幾家船公司的遊船都標 Free，原文沒寫是不是只能選一個"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrague-Venice-river-cruise\thttps://www.praguevisitorpass.eu/Experiences/Prague-Venice-river-cruise"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Charles Bridge Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tCharles-Bridge-Museum\thttps://www.praguevisitorpass.eu/Experiences/Charles-Bridge-Museum"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prageu Boats Sightseeing cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "好幾家船公司的遊船都標 Free，原文沒寫是不是只能選一個"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrageu-Boats-Sightseeing-cruise\thttps://www.praguevisitorpass.eu/Experiences/Prageu-Boats-Sightseeing-cruise"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prageu Boats Evening Sightseeing Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "好幾家船公司的遊船都標 Free，原文沒寫是不是只能選一個"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrageu-Boats-Evening-Sightseeing-Cruise\thttps://www.praguevisitorpass.eu/Experiences/Prageu-Boats-Evening-Sightseeing-Cruise"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prageu Boats Prague Grand Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "好幾家船公司的遊船都標 Free，原文沒寫是不是只能選一個"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrageu-Boats-Prague-Grand-Cruise\thttps://www.praguevisitorpass.eu/Experiences/Prageu-Boats-Prague-Grand-Cruise"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "River Boats Prague",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "好幾家船公司的遊船都標 Free，原文沒寫是不是只能選一個"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tRiver-Boats-Prague\thttps://www.praguevisitorpass.eu/Experiences/River-Boats-Prague"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prague Jewish Town Route",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "這是猶太區路線聯票；清單另外單列了各猶太會堂與墓園，原文沒寫兩者是否重複計算"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrague-Jewish-Town-Route\thttps://www.praguevisitorpass.eu/Experiences/Prague-Jewish-Town-Route"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Old New Synagogue",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tOld-New-Synagogue\thttps://www.praguevisitorpass.eu/Experiences/Old-New-Synagogue"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Spanish Synagogue",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tSpanish-Synagogue\thttps://www.praguevisitorpass.eu/Experiences/Spanish-Synagogue"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Old Jewish Cemetery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tOld-Jewish-Cemetery\thttps://www.praguevisitorpass.eu/Experiences/Old-Jewish-Cemetery"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pinkas synagogue",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPinkas-synagogue\thttps://www.praguevisitorpass.eu/Experiences/Pinkas-synagogue"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Maisel synagogue",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMaisel-synagogue\thttps://www.praguevisitorpass.eu/Experiences/Maisel-synagogue"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jeruzalem Synagogue",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tJeruzalem-Synagogue\thttps://www.praguevisitorpass.eu/Experiences/Jeruzalem-Synagogue"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Petrin Lookout Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPetrin-Lookout-Tower\thttps://www.praguevisitorpass.eu/Experiences/Petrin-Lookout-Tower"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mirror Maze",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMirror-Maze\thttps://www.praguevisitorpass.eu/Experiences/Mirror-Maze"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Petrin Funicular",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPetrin-Funicular\thttps://www.praguevisitorpass.eu/Experiences/Petrin-Funicular"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Old Town Bridge Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tOld-Town-Bridge-Tower\thttps://www.praguevisitorpass.eu/Experiences/Old-Town-Bridge-Tower"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Powder Gate",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPowder-Gate\thttps://www.praguevisitorpass.eu/Experiences/Powder-Gate"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lesser Town Bridge Towers",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tLesser-Town-Bridge-Towers\thttps://www.praguevisitorpass.eu/Experiences/Lesser-Town-Bridge-Towers"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St Nicholas Bell Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tSt-Nicholas-Bell-Tower\thttps://www.praguevisitorpass.eu/Experiences/St-Nicholas-Bell-Tower"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The New Mill Water Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tThe-New-Mill-Water-Tower\thttps://www.praguevisitorpass.eu/Experiences/The-New-Mill-Water-Tower"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Trade Fair Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tTrade-Fair-Palace\thttps://www.praguevisitorpass.eu/Experiences/Trade-Fair-Palace"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Convent of St Agnes of Bohemia",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tConvent-of-St-Agnes-of-Bohemia\thttps://www.praguevisitorpass.eu/Experiences/Convent-of-St-Agnes-of-Bohemia"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Schwarzenberg Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tSchwarzenberg-Palace\thttps://www.praguevisitorpass.eu/Experiences/Schwarzenberg-Palace"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Salm Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tSalm-Palace\thttps://www.praguevisitorpass.eu/Experiences/Salm-Palace"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sternberg Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tSternberg-Palace\thttps://www.praguevisitorpass.eu/Experiences/Sternberg-Palace"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Galerie Rudolfinum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tGalerie-Rudolfinum\thttps://www.praguevisitorpass.eu/Experiences/Galerie-Rudolfinum"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rise loutek – Pribeh orloje",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tRise-loutek-–-Pribeh-orloje\thttps://www.praguevisitorpass.eu/Experiences/Rise-loutek-–-Pribeh-orloje"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mozart Interactive Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMozart-Interactive-Museum\thttps://www.praguevisitorpass.eu/Experiences/Mozart-Interactive-Museum"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "DOX",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tDOX\thttps://www.praguevisitorpass.eu/Experiences/DOX"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prague Zoo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrague-Zoo\thttps://www.praguevisitorpass.eu/Experiences/Prague-Zoo"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prague Botanical Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrague-Botanical-Garden\thttps://www.praguevisitorpass.eu/Experiences/Prague-Botanical-Garden"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Basilica of Sts Peter and Paul at Vysehrad",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tBasilica-of-Sts-Peter-and-Paul-at-Vysehrad\thttps://www.praguevisitorpass.eu/Experiences/Basilica-of-Sts-Peter-and-Paul-at-Vysehrad"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pracharna",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPracharna\thttps://www.praguevisitorpass.eu/Experiences/Pracharna"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Casemates and the Gorlice Hall",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tThe-Casemates-and-the-Gorlice-Hall\thttps://www.praguevisitorpass.eu/Experiences/The-Casemates-and-the-Gorlice-Hall"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Prague TV tower Zizkov Television Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPrague-TV-tower-Zizkov-Television-Tower\thttps://www.praguevisitorpass.eu/Experiences/Prague-TV-tower-Zizkov-Television-Tower"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Loreta",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tLoreta\thttps://www.praguevisitorpass.eu/Experiences/Loreta"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stefanik Observatory",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tStefanik-Observatory\thttps://www.praguevisitorpass.eu/Experiences/Stefanik-Observatory"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Municipal House",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMunicipal-House\thttps://www.praguevisitorpass.eu/Experiences/Municipal-House"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SIGNAL SPACE – Digital Art Gallery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tSIGNAL-SPACE-–-Digital-Art-Gallery\thttps://www.praguevisitorpass.eu/Experiences/SIGNAL-SPACE-–-Digital-Art-Gallery"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kampa Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tKampa-Museum\thttps://www.praguevisitorpass.eu/Experiences/Kampa-Museum"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Werich vila",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tWerich-vila\thttps://www.praguevisitorpass.eu/Experiences/Werich-vila"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kunsthalle",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tKunsthalle\thttps://www.praguevisitorpass.eu/Experiences/Kunsthalle"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Minorite Monastery of St James",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMinorite-Monastery-of-St-James\thttps://www.praguevisitorpass.eu/Experiences/Minorite-Monastery-of-St-James"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Karel Zeman Muzeum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tKarel-Zeman-Muzeum\thttps://www.praguevisitorpass.eu/Experiences/Karel-Zeman-Muzeum"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Museum of Agriculture",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tNational-Museum-of-Agriculture\thttps://www.praguevisitorpass.eu/Experiences/National-Museum-of-Agriculture"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "House at the Black Madonna",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tHouse-at-the-Black-Madonna\thttps://www.praguevisitorpass.eu/Experiences/House-at-the-Black-Madonna"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Decorative Arts",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMuseum-of-Decorative-Arts\thttps://www.praguevisitorpass.eu/Experiences/Museum-of-Decorative-Arts"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Galerie Villa Pelle",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tGalerie-Villa-Pelle\thttps://www.praguevisitorpass.eu/Experiences/Galerie-Villa-Pelle"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "House at the Golden Ring",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tHouse-at-the-Golden-Ring\thttps://www.praguevisitorpass.eu/Experiences/House-at-the-Golden-Ring"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Railway Kingdom",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tRailway-Kingdom\thttps://www.praguevisitorpass.eu/Experiences/Railway-Kingdom"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "House at the Stone Bell",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tHouse-at-the-Stone-Bell\thttps://www.praguevisitorpass.eu/Experiences/House-at-the-Stone-Bell"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Dancing House Gallery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tDancing-House-Gallery\thttps://www.praguevisitorpass.eu/Experiences/Dancing-House-Gallery"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Villa Winternitz",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tVilla-Winternitz\thttps://www.praguevisitorpass.eu/Experiences/Villa-Winternitz"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Villa Rothmayer",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tVilla-Rothmayer\thttps://www.praguevisitorpass.eu/Experiences/Villa-Rothmayer"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "New Town Hall Observation tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tNew-Town-Hall-Observation-tower\thttps://www.praguevisitorpass.eu/Experiences/New-Town-Hall-Observation-tower"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Public Transport Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPublic-Transport-Museum\thttps://www.praguevisitorpass.eu/Experiences/Public-Transport-Museum"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bilek Villa",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tBilek-Villa\thttps://www.praguevisitorpass.eu/Experiences/Bilek-Villa"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Municipal Library Gallery",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tMunicipal-Library-Gallery\thttps://www.praguevisitorpass.eu/Experiences/Municipal-Library-Gallery"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "House of Photography",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tHouse-of-Photography\thttps://www.praguevisitorpass.eu/Experiences/House-of-Photography"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "HC Sparta Praha",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "原文只有清單標籤「Free」，沒寫是什麼（看名稱是冰球隊）、有沒有場次限制"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tHC-Sparta-Praha\thttps://www.praguevisitorpass.eu/Experiences/HC-Sparta-Praha"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Podskalska Customs Office at Vyton",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tThe-Podskalska-Customs-Office-at-Vyton\thttps://www.praguevisitorpass.eu/Experiences/The-Podskalska-Customs-Office-at-Vyton"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pilsner Urquell – The Original Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "原文沒寫地點；官網其他資料顯示酒廠在布拉格市外（皮爾森），要另外搭車"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tPilsner-Urquell-–-The-Original-Tour\thttps://www.praguevisitorpass.eu/Experiences/Pilsner-Urquell-–-The-Original-Tour"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ctenice Chateau Complex",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "城堡在布拉格市外（Ctěnice），原文清單沒寫交通"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tCtenice-Chateau-Complex\thttps://www.praguevisitorpass.eu/Experiences/Ctenice-Chateau-Complex"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fashion Arena Prague Outlet",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "原文只有清單標籤「Free」，沒寫內容"
        }
      ],
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tFashion-Arena-Prague-Outlet\thttps://www.praguevisitorpass.eu/Experiences/Fashion-Arena-Prague-Outlet"
        },
        {
          "sourceId": "pvpfaq",
          "quote": "Each site can only be visited once."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Great South Tower of the Cathedral of St Vitus",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tGreat-South-Tower-of-the-Cathedral-of-St-Vitus\thttps://www.praguevisitorpass.eu/Experiences/Great-South-Tower-of-the-Cathedral-of-St-Vitus"
        }
      ]
    },
    {
      "nameInTerms": "Gift shop",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tGift-shop\thttps://www.praguevisitorpass.eu/Experiences/Gift-shop"
        }
      ]
    },
    {
      "nameInTerms": "Rekola Bikesharing",
      "offer": {
        "kind": "other",
        "text": "共享單車，清單標「Free」，原文沒寫內容與次數"
      },
      "note": "清單只有標籤，沒有細項說明",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tRekola-Bikesharing\thttps://www.praguevisitorpass.eu/Experiences/Rekola-Bikesharing"
        }
      ]
    },
    {
      "nameInTerms": "Guides Tours – Prague Food Tour",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tGuides-Tours-–-Prague-Food-Tour\thttps://www.praguevisitorpass.eu/Experiences/Guides-Tours-–-Prague-Food-Tour"
        }
      ]
    },
    {
      "nameInTerms": "Prague Boats Cruises with Discount",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tPrague-Boats-Cruises-with-Discount\thttps://www.praguevisitorpass.eu/Experiences/Prague-Boats-Cruises-with-Discount"
        }
      ]
    },
    {
      "nameInTerms": "River Boats Prague 2 hour cruise",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tRiver-Boats-Prague-2-hour-cruise\thttps://www.praguevisitorpass.eu/Experiences/River-Boats-Prague-2-hour-cruise"
        }
      ]
    },
    {
      "nameInTerms": "Guides Tours private tour",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tGuides-Tours-private-tour\thttps://www.praguevisitorpass.eu/Experiences/Guides-Tours-private-tour"
        }
      ]
    },
    {
      "nameInTerms": "Kavarna Anezka",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tKavarna-Anezka\thttps://www.praguevisitorpass.eu/Experiences/Kavarna-Anezka"
        }
      ]
    },
    {
      "nameInTerms": "Cafe Municipal House",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tCafe-Municipal-House\thttps://www.praguevisitorpass.eu/Experiences/Cafe-Municipal-House"
        }
      ]
    },
    {
      "nameInTerms": "Collegium 1704",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tCollegium-1704\thttps://www.praguevisitorpass.eu/Experiences/Collegium-1704"
        }
      ]
    },
    {
      "nameInTerms": "Jatka78",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tJatka78\thttps://www.praguevisitorpass.eu/Experiences/Jatka78"
        }
      ]
    },
    {
      "nameInTerms": "Unikatni sleva na SIM kartu Vodafone One",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tUnikatni-sleva-na-SIM-kartu-Vodafone-One\thttps://www.praguevisitorpass.eu/Experiences/Unikatni-sleva-na-SIM-kartu-Vodafone-One"
        }
      ]
    },
    {
      "nameInTerms": "Exkluzivni sleva na digitalni tarif Vodafone One",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tExkluzivni-sleva-na-digitalni-tarif-Vodafone-One\thttps://www.praguevisitorpass.eu/Experiences/Exkluzivni-sleva-na-digitalni-tarif-Vodafone-One"
        }
      ]
    },
    {
      "nameInTerms": "Museum of Bricks",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tMuseum-of-Bricks\thttps://www.praguevisitorpass.eu/Experiences/Museum-of-Bricks"
        }
      ]
    },
    {
      "nameInTerms": "Story of Prague – Museum",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tStory-of-Prague-–-Museum\thttps://www.praguevisitorpass.eu/Experiences/Story-of-Prague-–-Museum"
        }
      ]
    },
    {
      "nameInTerms": "Illusion Art Museum Prague",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tIllusion-Art-Museum-Prague\thttps://www.praguevisitorpass.eu/Experiences/Illusion-Art-Museum-Prague"
        }
      ]
    },
    {
      "nameInTerms": "Art Shop House at the Black Madonna",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tArt-Shop-House-at-the-Black-Madonna\thttps://www.praguevisitorpass.eu/Experiences/Art-Shop-House-at-the-Black-Madonna"
        }
      ]
    },
    {
      "nameInTerms": "Design Shop Museum of Decorative Arts",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tDesign-Shop-Museum-of-Decorative-Arts\thttps://www.praguevisitorpass.eu/Experiences/Design-Shop-Museum-of-Decorative-Arts"
        }
      ]
    },
    {
      "nameInTerms": "Manifesto Market Andel – welcome drink",
      "offer": {
        "kind": "gift",
        "text": "歡迎飲料一杯（原文只有清單標籤）"
      },
      "note": "清單只有標籤，沒有細項說明",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Free\tManifesto-Market-Andel-–-welcome-drink\thttps://www.praguevisitorpass.eu/Experiences/Manifesto-Market-Andel-–-welcome-drink"
        }
      ]
    },
    {
      "nameInTerms": "Clam Gallas Bistro Cafe",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tClam-Gallas-Bistro-Cafe\thttps://www.praguevisitorpass.eu/Experiences/Clam-Gallas-Bistro-Cafe"
        }
      ]
    },
    {
      "nameInTerms": "FOK Prague Symphony Orchestra",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tFOK-Prague-Symphony-Orchestra\thttps://www.praguevisitorpass.eu/Experiences/FOK-Prague-Symphony-Orchestra"
        }
      ]
    },
    {
      "nameInTerms": "Pilsner Urquell Experience – Tapster Academy",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tPilsner-Urquell-Experience-–-Tapster-Academy\thttps://www.praguevisitorpass.eu/Experiences/Pilsner-Urquell-Experience-–-Tapster-Academy"
        }
      ]
    },
    {
      "nameInTerms": "R JELINEK Slivovitz Museum",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tR-JELINEK-Slivovitz-Museum\thttps://www.praguevisitorpass.eu/Experiences/R-JELINEK-Slivovitz-Museum"
        }
      ]
    },
    {
      "nameInTerms": "Czech National Symphony Orchestra",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tCzech-National-Symphony-Orchestra\thttps://www.praguevisitorpass.eu/Experiences/Czech-National-Symphony-Orchestra"
        }
      ]
    },
    {
      "nameInTerms": "The Loop Jazz Club",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tThe-Loop-Jazz-Club\thttps://www.praguevisitorpass.eu/Experiences/The-Loop-Jazz-Club"
        }
      ]
    },
    {
      "nameInTerms": "Jazz Dock",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tJazz-Dock\thttps://www.praguevisitorpass.eu/Experiences/Jazz-Dock"
        }
      ]
    },
    {
      "nameInTerms": "REDUTA JAZZ CLUB",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tREDUTA-JAZZ-CLUB\thttps://www.praguevisitorpass.eu/Experiences/REDUTA-JAZZ-CLUB"
        }
      ]
    },
    {
      "nameInTerms": "Majaland Praha",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tMajaland-Praha\thttps://www.praguevisitorpass.eu/Experiences/Majaland-Praha"
        }
      ]
    },
    {
      "nameInTerms": "DINOSAURIA MUSEUM PRAGUE",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tDINOSAURIA-MUSEUM-PRAGUE\thttps://www.praguevisitorpass.eu/Experiences/DINOSAURIA-MUSEUM-PRAGUE"
        }
      ]
    },
    {
      "nameInTerms": "POP AIRPORT",
      "offer": {
        "kind": "other",
        "text": "有折扣（原文只寫 Discount，沒寫折數）"
      },
      "note": "出示通票打折，另外付錢",
      "evidence": [
        {
          "sourceId": "pvplist",
          "quote": "Discount\tPOP-AIRPORT\thttps://www.praguevisitorpass.eu/Experiences/POP-AIRPORT"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Prague public transport",
            "aliases": [
              "PID",
              "Pražská integrovaná doprava",
              "DPP",
              "Dopravní podnik hl. m. Prahy",
              "Dopravní podnik hlavního města Prahy",
              "Prague Integrated Transport",
              "Prague Public Transport Company"
            ]
          }
        ],
        "modes": [
          "subway",
          "tram",
          "bus",
          "ferry",
          "ropeway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "pvpfaq",
            "quote": "it serves as your ticket on the metro, trams, the Petřín Funicular, city buses, trolleybuses and ferries."
          },
          {
            "sourceId": "pvplist",
            "quote": "Free\tUnlimited-public-transport\thttps://www.praguevisitorpass.eu/Experiences/Unlimited-public-transport"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Prague public transport",
            "aliases": [
              "PID",
              "Pražská integrovaná doprava",
              "DPP",
              "Dopravní podnik hl. m. Prahy",
              "Dopravní podnik hlavního města Prahy",
              "Prague Integrated Transport",
              "Prague Public Transport Company"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Airport Express"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "pvpfaq",
            "quote": "The active Prague Visitor Pass can be used on public transport or Airport Express buses."
          },
          {
            "sourceId": "pvplist",
            "quote": "Free\tAirport-Express\thttps://www.praguevisitorpass.eu/Experiences/Airport-Express"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "suburban buses and trains",
        "kind": "not_covered",
        "note": "郊區巴士與火車不能用",
        "evidence": [
          {
            "sourceId": "pvpfaq",
            "quote": "It is not valid on suburban buses and trains."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 12
    },
    "note": "不可轉讓；效期不能縮短，要延長只能再買一張；實體卡要到服務點請店員設定啟用時間，電子票（e-Pass）可在 App 內自己啟用；每個景點只能進一次",
    "evidence": [
      {
        "sourceId": "pvpfaq",
        "quote": "An inactive Prague Visitor Pass is valid for up to 1 year after purchase."
      },
      {
        "sourceId": "pvpfaq",
        "quote": "It is not transferable."
      },
      {
        "sourceId": "pvpfaq",
        "quote": "The Prague Visitor Pass can be extended by purchasing another pass. Its validity cannot be shortened."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "points of sale",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "pvpintro",
          "quote": "The Pass is available at all points of sale, on the web or in the app."
        },
        {
          "sourceId": "pvpfaq",
          "quote": "If you have opted for a Pass (physical card), please visit one of the outlets."
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "web",
      "evidence": [
        {
          "sourceId": "pvpintro",
          "quote": "The Pass is available at all points of sale, on the web or in the app."
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "app",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "pvpintro",
          "quote": "The Pass is available at all points of sale, on the web or in the app."
        },
        {
          "sourceId": "pvpfaq",
          "quote": "If you have chosen the e-Pass (electronic version), you can activate it directly in the mobile app."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Prague Visitor Pass – Home｜Prague City Tourism",
    "source_url": "https://www.praguevisitorpass.eu/?lang=en-gb",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "pvpintro",
      "tier": "terms",
      "name": "Prague Visitor Pass – Home｜Prague City Tourism",
      "url": "https://www.praguevisitorpass.eu/?lang=en-gb",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "pvpfaq",
      "tier": "terms",
      "name": "Prague Visitor Pass – FAQ／Public transport",
      "url": "https://www.praguevisitorpass.eu/FAQ",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "pvplist",
      "tier": "terms",
      "name": "Prague Visitor Pass – Experiences（113 項）",
      "url": "https://www.praguevisitorpass.eu/Experiences",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Prague Visitor Pass",
  "applicableArea": {
    "cities": [
      "布拉格"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。布拉格市內大眾運輸（含 AE 機場快線，不含郊區巴士、火車）無限搭，加布拉格城堡、天文鐘塔、猶太區等 80 多處景點各免費一次，啟用起 120 小時。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T18:59:29.988Z",
    "method": "autocheck+session_read"
  }
});
