import { PassSchema, type Pass } from "../../types/schema";

/**
 * Barcelona Card 120 hours（含交通）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bcn_card_120h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bcn_card_120h-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 1 站（不完整）：Montjuïc funicular｜沒寫清楚：原
 *   - 效期：2026-12-10 Camilla 選甲：卡片用到當年年底，2027 年價格公布才更新；2027-01-01 官網已換新價，條款照舊寫「用到當年年底」
 *   - 售價與查詢日期：官網 2027-01-01 的原價（舊價 79），其他條款跟 2026-12-09 存的原文一樣
 */
export const BARCELONA_CARD_120H: Pass = PassSchema.parse({
  "id": "pass_ATT_BCN_BC120",
  "name": "120 小時（5 個日曆天）",
  "category": "attraction",
  "price": 81,
  "validity": {
    "type": "calendar_days",
    "days": 5,
    "lastDate": "2027-12-31"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "CaixaForum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "CaixaForum"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Castell de Montjuïc",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Castell de Montjuïc"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Centre de Cultura Contemporània de Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Centre de Cultura Contemporània de Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Centre Martorell d'Exposicions",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Centre Martorell d'Exposicions"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Disseny Hub Barcelona DHUB",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Disseny Hub Barcelona DHUB"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "El Born Museu d'Història de Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "El Born Museu d'Història de Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "El Call Museu d'Història de Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "El Call Museu d'Història de Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fundació Miró Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Fundació Miró Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fundació Tàpies",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Fundació Tàpies"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jardí Botànic de Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Jardí Botànic de Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MOCO Museum Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "MOCO Museum Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUHBA: El Call, Museu de la Història de Barcelona, Plaça del Rei, Via Sepulcral i Romana, Refugi 307",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "MUHBA: El Call, Museu de la Història de Barcelona, Plaça del Rei, Via Sepulcral i Romana, Refugi 307"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu Banksy Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Banksy Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu d'Art Contemporani de Barcelona (MACBA)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu d'Art Contemporani de Barcelona (MACBA)"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu de la Ciència CosmoCaixa",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu de la Ciència CosmoCaixa"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu de la Música",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu de la Música"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu de la Xocolata",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu de la Xocolata"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu de les Ciències Naturals de Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu de les Ciències Naturals de Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu Egipci de Barcelona",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Egipci de Barcelona"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu Etnològic i de Cultures del Món, Montcada i Parc de Montjuïc",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Etnològic i de Cultures del Món, Montcada i Parc de Montjuïc"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu Frederic Marès",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Frederic Marès"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu Olímpic i de l'Esport Joan Antoni Samaranch",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Olímpic i de l'Esport Joan Antoni Samaranch"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu Nacional d'Art de Catalunya",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Nacional d'Art de Catalunya"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu Picasso",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Picasso"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Reial Monestir de Santa Maria de Pedralbes",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Reial Monestir de Santa Maria de Pedralbes"
        },
        {
          "sourceId": "bc",
          "quote": "gives access to free establishments (one entry per person)"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Biblioteca Arús",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Biblioteca Arús -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Casa Amatller",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Casa Amatller -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 7
      },
      "nameInTerms": "Casa Batlló",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Casa Batlló -7 €"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Casa Rocamora",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Casa Rocamora -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Casa Vicens",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Casa Vicens -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Cripta Gaudí de la Colònia Güell",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Cripta Gaudí de la Colònia Güell -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Fundació Vila Casas: Museu Can Framis i Espais Volart",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Fundació Vila Casas: Museu Can Framis i Espais Volart -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Mirador de Colom",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Mirador de Colom -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Mirador Torre Glòries",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Mirador Torre Glòries -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Museu d'Arqueologia de Catalunya",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu d'Arqueologia de Catalunya -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Museu d'Història de Catalunya",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu d'Història de Catalunya -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Museu de la Cera de Barcelona",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu de la Cera de Barcelona -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Museu de l'Eròtica",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu de l'Eròtica -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Museu del Torró i la Xocolata de Barcelona",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu del Torró i la Xocolata de Barcelona -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Museu Europeu d'Art Modern (MEAM)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Europeu d'Art Modern (MEAM) -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Museu Marítim de Barcelona",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Museu Marítim de Barcelona -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Palau Baró Quadra",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Palau Baró Quadra -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Palau de la Música Catalana",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Palau de la Música Catalana -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Palau Güell",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Palau Güell -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Paradox Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Paradox Museum -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Pavelló Mies van der Rohe",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Pavelló Mies van der Rohe -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Poble Espanyol de Barcelona",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Poble Espanyol de Barcelona -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "Rock Museum Barcelona",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Rock Museum Barcelona -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Sant Pau Recinte Modernista",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Sant Pau Recinte Modernista -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "L'Aquàrium de Barcelona",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "L'Aquàrium de Barcelona -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Parc d'Atraccions del Tibidabo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Parc d'Atraccions del Tibidabo -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Zoo de Barcelona",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Zoo de Barcelona -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "House of Candy",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "House of Candy -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Classical concert in Basílica de la Mercè",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Classical concert in Basílica de la Mercè -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 10
      },
      "nameInTerms": "Tablao Flamenco Patio Andaluz",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Tablao Flamenco Patio Andaluz -10 €"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 2
      },
      "nameInTerms": "A-Bike Rental&Tours",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "A-Bike Rental&Tours -2 €"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Barcelona Bus Turístic",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Barcelona Bus Turístic -10%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Barcelona Walking Tours Gòtic",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Barcelona Walking Tours Gòtic -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Barcelona Walking Tours Modernisme",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Barcelona Walking Tours Modernisme -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Barcelona Walking Tours Picasso",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Barcelona Walking Tours Picasso -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 15
      },
      "nameInTerms": "Catalunya Bus Turístic",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Catalunya Bus Turístic -15%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 2
      },
      "nameInTerms": "Las Golondrinas Barcelona Port",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Las Golondrinas Barcelona Port -2 €"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 2
      },
      "nameInTerms": "Las Golondrinas Barcelona Port i Litoral",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Las Golondrinas Barcelona Port i Litoral -2 €"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Vineyard Tour & Tasting, sailing (car or ebike)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Vineyard Tour & Tasting, sailing (car or ebike) -20%"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Casa Milà - La Pedrera",
      "offer": {
        "kind": "amount",
        "value": 7
      },
      "note": "原文後綴：(La Pedrera Essencial adult) (Entry from 14h)",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Casa Milà - La Pedrera -7 € (La Pedrera Essencial adult) (Entry from 14h)"
        }
      ]
    },
    {
      "nameInTerms": "KBR Fundación MAPFRE Barcelona Photo Center",
      "offer": {
        "kind": "other",
        "text": "原價 5 歐 → 出示卡 3 歐"
      },
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "KBR Fundación MAPFRE Barcelona Photo Center 5 € 3 €"
        }
      ]
    },
    {
      "nameInTerms": "Gaudí Experiència",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "原文後綴：(only booking available)",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Gaudí Experiència -20% (only booking available)"
        }
      ]
    },
    {
      "nameInTerms": "Telefèric de Montjuïc",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "原文後綴：(retorn ticket)",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Telefèric de Montjuïc -15% (retorn ticket)"
        }
      ]
    },
    {
      "nameInTerms": "Icebarcelona",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "原文後綴：* (only online booking)",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Icebarcelona -20%* (only online booking)"
        }
      ]
    },
    {
      "nameInTerms": "White Rabbit Barcelona",
      "offer": {
        "kind": "percent",
        "value": 50
      },
      "note": "原文後綴：(only booking available)",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "White Rabbit Barcelona -50% (only booking available)"
        }
      ]
    },
    {
      "nameInTerms": "Casino de Barcelona",
      "offer": {
        "kind": "gift",
        "text": "免費入場加一杯迎賓飲料（Free Admission + Welcome Drink）"
      },
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Casino de Barcelona Free Admission + Welcome Drink"
        }
      ]
    },
    {
      "nameInTerms": "El Duende",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "原文後綴：Drink & Show (adult)",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "El Duende -10% Drink & Show (adult)"
        }
      ]
    },
    {
      "nameInTerms": "Tablao Flamenco Cordobes",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "原文後綴：Drink & Show / -8% Dinner & Show (adult)",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Tablao Flamenco Cordobes -20% Drink & Show / -8% Dinner & Show (adult)"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "TMB"
          }
        ],
        "modes": [
          "subway",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bc",
            "quote": "Metro (TMB), bus (TMB), tram (TRAM) and commuter trains (Renfe Rodalies, zone 1)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "TRAM"
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bc",
            "quote": "Metro (TMB), bus (TMB), tram (TRAM) and commuter trains (Renfe Rodalies, zone 1)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Renfe Rodalies"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "Rodalies 通勤火車的第 1 區；原文沒列車站"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bc",
            "quote": "Metro (TMB), bus (TMB), tram (TRAM) and commuter trains (Renfe Rodalies, zone 1)."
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
              "nameInTerms": "Montjuïc funicular"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫含 Montjuïc 纜索鐵路（funicular），沒寫業者與站名",
        "evidence": [
          {
            "sourceId": "bc",
            "quote": "Montjuïc funicular and direct transport to Barcelona Airport (underground and train)."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "night buses",
        "kind": "not_covered",
        "note": "夜間巴士（NitBus）不含",
        "evidence": [
          {
            "sourceId": "bc",
            "quote": "Does not include night buses!"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "refundable",
      "note": "取消要在預訂的參觀日 24 小時前",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Immediate savings and free cancellation up to 24 hours before your booking."
        }
      ]
    },
    "note": "價格是原價成人票（官網另有「網購 9 折」價，這裡不用，跟布達佩斯一致）。含 TMB 地鐵與公車、TRAM、Rodalies 第 1 區、Montjuïc 纜索鐵路與機場交通，不含夜間巴士。方案名稱寫 48／72／96／120 小時，但使用條款寫「2、3、4、5 天、連續日曆天、不是 24 小時制」，這裡照條款填日曆日。條款寫「卡片用到當年年底」，所以有效期限填 2026-12-31，2027 年價格與效期官網還沒公布。免費清單頁面標題是「Featured museums」（精選），官網寫免費館有 25 處以上，這裡只列了頁面上的 25 筆，清單可能不完整。每處限進一次（one entry per person）。兒童（4～12 歲）有優惠價、3 歲以下免費，沒讀。折扣要出示已啟用的卡、不能與其他優惠併用。存檔時另有第三方網站說 Tàpies 基金會 2026-10 起整修約三個月，官方商店頁沒寫。",
    "evidence": [
      {
        "sourceId": "bc",
        "quote": "Discounts are not valid in combination with other discounts and/or promotions."
      },
      {
        "sourceId": "bc",
        "quote": "Children aged 4 to 12 benefit from special discounted prices. Children under 3 years old have free access."
      },
      {
        "sourceId": "bc",
        "quote": "Featured museums inclueded"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "thisisbarcelona.com（Turisme de Barcelona 官方商店）",
      "url": "https://thisisbarcelona.com/tickets/barcelona-card",
      "note": "線上購買，要到旅遊資訊點領實體卡",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Buy your Barcelona Card online and collect it from any of the following Turisme de Barcelona tourist information points"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Turisme de Barcelona tourist information points",
      "obtain": "physical",
      "note": "機場 T1／T2、加泰隆尼亞廣場、西班牙廣場、聖家堂、哥倫布紀念碑",
      "evidence": [
        {
          "sourceId": "bc",
          "quote": "Barcelona Airport T1/T2, Plaça de Catalunya, Plaça Espanya, Sagrada Família tourist information point, Columbus Monument"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Barcelona Card（含 Essential）｜Turisme de Barcelona 官方商店",
    "source_url": "https://thisisbarcelona.com/tickets/barcelona-card",
    "fetched_at": "2027-01-01T09:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bc",
      "tier": "terms",
      "name": "Barcelona Card（含 Essential）｜Turisme de Barcelona 官方商店",
      "url": "https://thisisbarcelona.com/tickets/barcelona-card",
      "fetched_at": "2027-01-01T09:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Barcelona Card（含交通）",
  "applicableArea": {
    "cities": [
      "巴塞隆納"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。25 處博物館、景點各免費一次（聖家堂、奎爾公園不含），TMB 地鐵公車、電車不限次數，連續 5 個日曆天。要在 2027-12-31 前用完。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:34:07.000Z",
    "method": "autocheck+session_read"
  }
});
