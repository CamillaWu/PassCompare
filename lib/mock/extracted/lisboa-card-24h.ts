import { PassSchema, type Pass } from "../../types/schema";

/**
 * Lisboa Card 24 小時：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_card_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_card_24h-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const LISBOA_CARD_24H: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_LC24",
  "name": "24 小時",
  "category": "attraction",
  "price": 31,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Interpretive Center of the History of Codfish",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Centro de Interpretación de la Historia del Bacalao\nInterpretive Center of the History of Codfish Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CIRES – Roaz Interpretive Center of the Sado Estuary",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "CIRES - Centro Interpretativo del Roaz del Estuario del Sado\nCIRES – Roaz Interpretive Center of the Sado Estuary Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Santa Justa Elevator",
      "conditions": [
        {
          "kind": "other",
          "text": "暫停開放（整修），原文沒寫哪天重開"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Santa Justa Elevator / Ascensor de Santa Justa Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "Sta Justa lift"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Discoveries Monument",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Discoveries Monument\nMonumento a los Descubrimientos * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Saint George Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "到售票口排「Lisboa Card/Residents」那一排領票"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Saint George Castle /Castillo de San Jorge * Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "To visit the Castelo de São Jorge, please go to the ticket office via the \"Lisboa Card/Residents\" queue."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Royal Treasury Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Royal Treasury Museum / Museo del Tesoro Real Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jerónimos Monastery",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先預約日期時段：先把兌換券換成實體卡，再用卡號到 mmp.bymeoblueticket.pt 訂；不能提前訂，每天給持卡人的名額有限。復活節週日也休館。"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "01-01",
              "end": "01-01"
            },
            {
              "start": "05-01",
              "end": "05-01"
            },
            {
              "start": "06-13",
              "end": "06-13"
            },
            {
              "start": "12-25",
              "end": "12-25"
            }
          ],
          "text": "1/1、5/1、6/13、12/25 休館（復活節週日也休，原文沒寫日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Jerónimos Monastery / Monasterio de los Jerónimos * * Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "Mosteiro dos Jerónimos - Required to Book Date and Time!"
        },
        {
          "sourceId": "lcg",
          "quote": "Closed/Cierra: Monday, 1/01, Easter Sunday,"
        },
        {
          "sourceId": "lcg",
          "quote": "1/05, 13/06 and 25/12 / Lunes, 1/01, Domingo de Pascua,"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Coach Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Coach Museum /Museo Nacional de Carruajes Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Convent of Jesus - Setúbal Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Convent of Jesus - Setúbal Museum\nConvento de Jesus - Museo de Setúbal Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Pantheon",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Pantheon / Panteón Nacional Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lisboa Story Centre",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisboa Story Centre Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CIAN – Murais Almada Gares Marítimas Centro Interpretativo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "CIAN – Murais Almada Gares Marítimas\nCentro Interpretativo Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sintra Mitos e Lendas",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Sintra Mitos e Lendas Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mafra National Palace",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Mafra National Palace / Palacio Nacional de Mafra Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Belém Tower",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先預約日期時段：先把兌換券換成實體卡，再用卡號到 mmp.bymeoblueticket.pt 訂；不能提前訂，每天給持卡人的名額有限。復活節週日也休館。"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "01-01",
              "end": "01-01"
            },
            {
              "start": "05-01",
              "end": "05-01"
            },
            {
              "start": "06-13",
              "end": "06-13"
            },
            {
              "start": "12-25",
              "end": "12-25"
            }
          ],
          "text": "1/1、5/1、6/13、12/25 休館（復活節週日也休，原文沒寫日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Belém Tower / Torre de Belém * * Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "Belém Tower - Required to Book Date and Time!"
        },
        {
          "sourceId": "lcg",
          "quote": "Closed/Cierra: Monday, 1/01, Easter Sunday,"
        },
        {
          "sourceId": "lcg",
          "quote": "1/05, 13/06 and 25/12 / Lunes, 1/01, Domingo de Pascua,"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ajuda National Palace",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Ajuda National Palace / Palacio Nacional de Ajuda Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Tile Museum",
      "conditions": [
        {
          "kind": "other",
          "text": "暫停開放（整修），原文沒寫哪天重開"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Tile Museum / Museo Nacional del Azulejo Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "National Tile Museum;"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Ancient Art Museum",
      "conditions": [
        {
          "kind": "other",
          "text": "暫停開放（整修），原文沒寫哪天重開"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Ancient Art Museum / Museo Nacional de Arte Antigua Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "National Museum of Ancient Art;"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pilar7 Bridge Experience",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Pilar7 Bridge Experience / Experiencia Pilar 7 Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chiado Museum - National Museum of Contemporary Art",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Chiado Museum - National Museum of Contemporary Art\nMuseo del Chiado - Museo Nacional de Arte Contemporânea Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Ethnology Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Ethnology Museum\nMuseo Nacional de Etnología Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Costume Museum",
      "conditions": [
        {
          "kind": "other",
          "text": "暫停開放（整修），原文沒寫哪天重開"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Costume Museum / Museo Nacional del Traje Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "National Costume Museum;"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Museum of Theatre and Dance",
      "conditions": [
        {
          "kind": "other",
          "text": "暫停開放（整修），原文沒寫哪天重開"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Museum of Theatre and Dance\nMuseo Nacional del Teatro y de Danza Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "National Theatre and Dance Museum;"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Archaeology Museum",
      "conditions": [
        {
          "kind": "other",
          "text": "暫停開放（整修），原文沒寫哪天重開"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Archaeology Museum\nMuseo Nacional de Arqueología Free/Gratis"
        },
        {
          "sourceId": "lc",
          "quote": "National Archaeology Museum;"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Music Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "National Music Museum\nMuseo Nacional de la Música Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Dr. Anastácio Gonçalves Museum-Residence",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Dr. Anastácio Gonçalves Museum-Residence\nCasa-Museo Dr. Anastácio Gonçalves Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Republican National Guard Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Republican National Guard Museum\nMuseo de la Guardia Nacional Republicana Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ceramics Museum - Sacavém",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Ceramics Museum - Sacavém\nMuseo de la Cerámica - Sacavém Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Air Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Air Museum / Museo del Aire Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Batalha Monastery",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Batalha Monastery / Monasterio de Batalha Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Alcobaça Monastery",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Alcobaça Monastery / Monasterio de Alcobaça Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tomar Convent of Christ",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Tomar Convent of Christ / Convento de Cristo - Tomar Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Neo Realism - Vila Franca de Xira",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum of Neo Realism - Vila Franca de Xira\nMuseo del Neo Realismo - Vila Franca de Xira Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of the work Michel Giacometti",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum of the work Michel Giacometti\nMuseo del Trabajo Michel Giacometti Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Casa da Cerca - Museum of Contemporary Art - Almada",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Casa da Cerca - Museum of Contemporary Art - Almada\nCasa da Cerca - Museu de Arte Contemporanea - Almada Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chapel of the Holy Spirit of the Mareantes - Sesimbra",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Chapel of the Holy Spirit of the Mareantes - Sesimbra\nCapilla del Espíritu Santo de los Mareantes - Sesimbra Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Setúbal Municipal Gallery",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Setúbal Municipal Gallery\nGalería Municipal de Setúbal Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Maritime Museum - Sesimbra",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Maritime Museum - Sesimbra\nMuseo Marítimo - Sesimbra Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mourisca Tide Mill – Herdade da Mourisca",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Mourisca Tide Mill – Herdade da Mourisca\nMolino de Marea de Mourisca – Herdade da Mourisca Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fado Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Fado Museum / Museo del Fado * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Studio-museum Júlio Pomar",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Estudio-museo / Studio-museum Júlio Pomar * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Aljube",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum of Aljube / Museo del Aljube * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fernando Pessoa's house",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Fernando Pessoa's house / Casa Fernando Pessoa * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Bordalo Pinheiro",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum Bordalo Pinheiro\nMuseo Bordalo Pinheiro * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Puppet Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Puppet Museum / Museo de la Marioneta * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lisbon Museum - Casa dos Bicos",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisbon Museum - Casa dos Bicos\nMuseo de Lisboa - Casa dos Bicos * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lisbon Museum - Palácio Pimenta",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisbon Museum - Palácio Pimenta\nMuseo de Lisboa - Palácio Pimenta * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lisbon Museum - Saint Anthony",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisbon Museum - Saint Anthony\nMuseo de Lisboa - San Antonio * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lisbon Museum - Roman Theater",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisbon Museum - Roman Theater\nMuseo de Lisboa - Teatro Romano * Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rua Augusta Arch",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Rua Augusta Arch / Arco da Rua Augusta Free/Gratis"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cold Greenhouse",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Cold Greenhouse / Invernadero Frío Free/Gratis"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Navy planetarium",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Navy planetarium / Planetario de la Marina -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Belém Cultural Centre",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Belém Cultural Centre / Centro Cultural de Belém -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Vasco da Gama Aquarium",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Vasco da Gama Aquarium / Acuário Vasco da Gama -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 1
      },
      "nameInTerms": "José Saramago Foundation",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "José Saramago Foundation / Fundación José Saramago -1€"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 15
      },
      "nameInTerms": "OCUBO - Immersivus Gallery Lisboa",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "OCUBO - Immersivus Gallery Lisboa -15%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 15
      },
      "nameInTerms": "Oceanário de Lisboa",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Oceanário de Lisboa | Lisbon Aquarium -15%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 15
      },
      "nameInTerms": "Lisboa Zoo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisboa Zoo / Zoo de Lisboa -15%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 15
      },
      "nameInTerms": "Knowledge Pavilion - Science Centre Ciência Viva - Science Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Knowledge Pavilion - Science Centre Ciência Viva - Science\nMuseum / Pabellón del Conocimiento - Centro Ciência Viva\n- Museo de Ciencia -15%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Capuchos Convent",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "折扣要在售票口出示卡片、付差額；用 Lisboa Card 不能在網路上訂票或買票"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Parques de Sintra - Capuchos Convent / Monserrate Park /\nMoorish Castle / Parques de Sintra - Convento de\nlos Capuchos / Parque de Monserrate / Castillo de los Moros -10%"
        },
        {
          "sourceId": "lc",
          "quote": "For discounted attractions, such as the Palaces in Sintra you must present the card directly at the ticket office and pay the difference."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Monserrate Park",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "折扣要在售票口出示卡片、付差額；用 Lisboa Card 不能在網路上訂票或買票"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Parques de Sintra - Capuchos Convent / Monserrate Park /\nMoorish Castle / Parques de Sintra - Convento de\nlos Capuchos / Parque de Monserrate / Castillo de los Moros -10%"
        },
        {
          "sourceId": "lc",
          "quote": "For discounted attractions, such as the Palaces in Sintra you must present the card directly at the ticket office and pay the difference."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Moorish Castle",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "折扣要在售票口出示卡片、付差額；用 Lisboa Card 不能在網路上訂票或買票"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Parques de Sintra - Capuchos Convent / Monserrate Park /\nMoorish Castle / Parques de Sintra - Convento de\nlos Capuchos / Parque de Monserrate / Castillo de los Moros -10%"
        },
        {
          "sourceId": "lc",
          "quote": "For discounted attractions, such as the Palaces in Sintra you must present the card directly at the ticket office and pay the difference."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Culturgest - Exhibitions",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Culturgest - Exhibitions / Culturgest - Exposiciones -10%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Cable Car Parque das Nações",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Cable Car Parque das Nações / Teleférico Parque das Nações-10%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 1
      },
      "nameInTerms": "Amoreiras Shopping Center Miradouro",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Amoreiras Shopping Center Miradouro / Belvédère -1€"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Vasco da Gama Tower Belvedere",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Vasco da Gama Tower Belvedere / Mirador -10%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Arpad Szenes - Vieira da Silva Foundation",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Arpad Szenes - Vieira da Silva Foundation\nFundación Arpad Szenes - Vieira da Silva -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Water Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Water Museum / Museo del Agua -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Museum of Macau Cultural and Scientific Centre",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum of Macau Cultural and Scientific Centre\nMuseo del Centro Científico y Cultural de Macao -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Portuguese Communications Foundation",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Portuguese Communications Foundation\nFundación Portuguesa de las Comunicaciones -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "São Roque Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "São Roque Museum / Museo San Roque -50%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 40
      },
      "nameInTerms": "Medeiros e Almeida Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Medeiros e Almeida Museum\nMuseo Medeiros e Almeida -40%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 30
      },
      "nameInTerms": "Carris Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Carris Museum / Museo de la Carris -30%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 25
      },
      "nameInTerms": "São Vicente Monastery",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "São Vicente Monastery / Monasterio de São Vicente -25%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "MAC/CCB Museum of Contemporary Art",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "MAC/CCB Museum of Contemporary Art\nMAC/CCB Museo de Arte Contemporáneo -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Fragata D. Fernando II e Glória",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Fragata D. Fernando II e Glória -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Museum/Museo Calouste Gulbenkian",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum/Museo Calouste Gulbenkian -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Calouste Gulbenkian Museum - Modern Collection",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Calouste Gulbenkian Museum - Modern Collection\nMuseo Calouste Gulbenkian - Colección Moderna -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Ruins of Igreja do Carmo – Archaeological Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Ruins of Igreja do Carmo – Archaeological Museum\nRuinas de la Iglesia del Carmo – Museo Arqueológico -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Amália Rodrigues Museum - Residence",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Amália Rodrigues Museum - Residence\nCasa - Museo Amália Rodrigues -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Museum of Mechanical Music - Palmela",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum of Mechanical Music - Palmela\nMuseo Nacional de la Música Mecánica - Palmela -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "The Orient Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "The Orient Museum / Museo del Oriente -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Pharmacy Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Pharmacy Museum / Museo de la Farmacia -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Lisbon Cathedral",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisbon Cathedral / Catedral de Lisboa -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Church Tower in St. Jorge’s Castle",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Church Tower in St. Jorge’s Castle\nTorre de la Iglesia del Castillo de S. Jorge -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Navy Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Navy Museum / Museo de la Marina -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Church of Graça",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Church of Graça/ Iglesia de Graça -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Convento dos Cardaes",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Convento dos Cardaes -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Museum of Illusions",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum of Illusions -20%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 15
      },
      "nameInTerms": "Benfica Museum / Cosme Damião",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Benfica Museum / Cosme Damião\nMuseo Benfica / Cosme Damião -15%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 15
      },
      "nameInTerms": "MAAT - Museum of Art, Architecture and Technology",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "MAAT - Museum of Art, Architecture and Technology\nMAAT - Museo de Arte, Arquitectura y Tecnología -15%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Queluz National Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "折扣要在售票口出示卡片、付差額；用 Lisboa Card 不能在網路上訂票或買票"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Queluz National Palace / Palacio Nacional de Queluz -10%"
        },
        {
          "sourceId": "lc",
          "quote": "For discounted attractions, such as the Palaces in Sintra you must present the card directly at the ticket office and pay the difference."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Museum Sporting",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Museum Sporting / Museo Sporting -10%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Pena National Palace and Park",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "折扣要在售票口出示卡片、付差額；用 Lisboa Card 不能在網路上訂票或買票"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Pena National Palace and Park\nPalacio Nacional y Parque de la Pena -10%"
        },
        {
          "sourceId": "lc",
          "quote": "For discounted attractions, such as the Palaces in Sintra you must present the card directly at the ticket office and pay the difference."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Sintra National Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "折扣要在售票口出示卡片、付差額；用 Lisboa Card 不能在網路上訂票或買票"
        }
      ],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Sintra National Palace / Palacio Nacional de Sintra -10%"
        },
        {
          "sourceId": "lc",
          "quote": "For discounted attractions, such as the Palaces in Sintra you must present the card directly at the ticket office and pay the difference."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Natural History Science Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Natural History Science Museum\nMuseo de Historia Natural y Ciencia -10%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "Palácio Biester (Sintra)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Palácio Biester (Sintra) -10%"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 10
      },
      "nameInTerms": "MACAM - Armando Martins Museum of Contemporary Art",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "MACAM - Armando Martins Museum of Contemporary Art/\nMACAM - Museo de Arte Contemporáneo Armando Martins -10%"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Tuk Guide Portugal",
      "offer": {
        "kind": "percent",
        "value": 25
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Tuk Guide Portugal -25%"
        }
      ]
    },
    {
      "nameInTerms": "Barco Varino da Liberdade - Vila Franca de Xira",
      "offer": {
        "kind": "percent",
        "value": 25
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Barco Varino da Liberdade - Vila Franca de Xira -25%"
        }
      ]
    },
    {
      "nameInTerms": "CitySightseeing",
      "offer": {
        "kind": "percent",
        "value": 25
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "CitySightseeing -25%"
        }
      ]
    },
    {
      "nameInTerms": "Inside Lisbon",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Inside Lisbon -20%"
        }
      ]
    },
    {
      "nameInTerms": "Lisboa Autêntica",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisboa Autêntica -20%"
        }
      ]
    },
    {
      "nameInTerms": "Naturway",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Naturway -20%"
        }
      ]
    },
    {
      "nameInTerms": "Sado Arrábida",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Sado Arrábida -20%"
        }
      ]
    },
    {
      "nameInTerms": "Selection Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Selection Tours -20%"
        }
      ]
    },
    {
      "nameInTerms": "BOOST Portugal",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "BOOST Portugal -20%"
        }
      ]
    },
    {
      "nameInTerms": "SeaEO Tours",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "SeaEO Tours -15%"
        }
      ]
    },
    {
      "nameInTerms": "Hippotrip",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Hippotrip -15%"
        }
      ]
    },
    {
      "nameInTerms": "Cityrama",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Cityrama -15%"
        }
      ]
    },
    {
      "nameInTerms": "PalmaYachts",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "PalmaYachts -15%"
        }
      ]
    },
    {
      "nameInTerms": "Lisbon Destination Tours",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisbon Destination Tours -15%"
        }
      ]
    },
    {
      "nameInTerms": "Lisbon by Boat",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisbon by Boat -15%"
        }
      ]
    },
    {
      "nameInTerms": "Cooltour Lisbon",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Cooltour Lisbon -15%"
        }
      ]
    },
    {
      "nameInTerms": "Tugatrips",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Tugatrips -15%"
        }
      ]
    },
    {
      "nameInTerms": "Yellow Bus",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Yellow Bus -10%"
        }
      ]
    },
    {
      "nameInTerms": "Lisboat",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisboat -10%"
        }
      ]
    },
    {
      "nameInTerms": "FRS Portugal",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "FRS Portugal -10%"
        }
      ]
    },
    {
      "nameInTerms": "Vertente Natural",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Vertente Natural -10%"
        }
      ]
    },
    {
      "nameInTerms": "Blue Cruises",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Blue Cruises -10%"
        }
      ]
    },
    {
      "nameInTerms": "Setúbal Alive",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "清單只寫業者名稱，沒寫哪些行程適用",
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Setúbal Alive -10%"
        }
      ]
    },
    {
      "nameInTerms": "Viniportugal",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Viniportugal -20%"
        }
      ]
    },
    {
      "nameInTerms": "Amoreiras Shopping Center",
      "offer": {
        "kind": "amount",
        "value": 5
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Amoreiras Shopping Center -5€"
        }
      ]
    },
    {
      "nameInTerms": "Casa da Baía - Setúbal",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Casa da Baía - Setúbal -15%"
        }
      ]
    },
    {
      "nameInTerms": "Mercearia Confiança - Setúbal",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Mercearia Confiança - Setúbal -15%"
        }
      ]
    },
    {
      "nameInTerms": "Casa do Turismo",
      "offer": {
        "kind": "percent",
        "value": 15
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Casa do Turismo -15%"
        }
      ]
    },
    {
      "nameInTerms": "El Corte Ingles",
      "offer": {
        "kind": "other",
        "text": "迎賓禮包＋10% 折扣"
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "El Corte Ingles Welcome PACK + 10%"
        }
      ]
    },
    {
      "nameInTerms": "Lisboa Shop - Terreiro do Paço",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Lisboa Shop - Terreiro do Paço -10%"
        }
      ]
    },
    {
      "nameInTerms": "Freeport Fashion Outlet",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Freeport Fashion Outlet -10%"
        }
      ]
    },
    {
      "nameInTerms": "Fado in Chiado",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Fado in Chiado -10%"
        }
      ]
    },
    {
      "nameInTerms": "Sant’Anna Faience and Tile Factory",
      "offer": {
        "kind": "percent",
        "value": 5
      },
      "evidence": [
        {
          "sourceId": "lcl",
          "quote": "Sant’Anna Faience and Tile Factory\nFábrica de Faianzas y Azulejos Sant’Anna -5%"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "METRO",
            "aliases": [
              "Metropolitano de Lisboa"
            ]
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "lcl",
            "quote": "METRO Free/Gratis"
          },
          {
            "sourceId": "lc",
            "quote": "Enjoy free city-wide public transport by metro, train, tram and bus."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "CARRIS"
          }
        ],
        "modes": [
          "bus",
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "lcl",
            "quote": "CARRIS (Buses and Trams in Lisbon)"
          },
          {
            "sourceId": "lc",
            "quote": "Take a ride on Lisbon’s famous trams, such as Tram 12, 28 or 15, to get to Belém."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "CP",
            "aliases": [
              "CP-Comboios de Portugal"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Cascais"
            },
            {
              "nameInTerms": "Sintra"
            },
            {
              "nameInTerms": "Azambuja"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "lcl",
            "quote": "CP (Trains to Cascais, Sintra and Azambuja)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "FERTAGUS"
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
            "sourceId": "lcl",
            "quote": "FERTAGUS (Trains to Setúbal through 25 Abril bridge)"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 6
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "各頁說法不同：商店條款寫兌換券還沒兌換、還在效期內可以取消並全額退；手冊寫 Lisboa Card 不能退、不能取消。兌換成實體卡、用過或過期後都不能退。",
      "evidence": [
        {
          "sourceId": "vlt",
          "quote": "The customer may cancel their order at any time prior to the Voucher redeem or delivery thereof, with the right to a refund of all amounts paid as long as the voucher is still valid and has not been exchanged."
        },
        {
          "sourceId": "lc",
          "quote": "Lismarketing can&#x27;t accept cancellations or refund after the Voucher redeemed"
        },
        {
          "sourceId": "lcg",
          "quote": "The Lisboa Card is non-refun-"
        }
      ]
    },
    "note": "價格是成人（15 歲以上），用到 2027-03-31；4 月起的價格原文還沒寫。兌換期限各頁不同：產品頁寫兌換券／訂單 6 個月內有效，手冊寫卡片自購買日起一年內要啟用；這裡填比較短的 6 個月。線上買要到 Askme Lisboa 櫃台換實體卡，關門前至少 30 分鐘到。第一次用之前要在卡上寫開始日期時間並簽名。每個景點能不能重複進入，原文沒寫。多數主要古蹟與博物館週一休；國立的館國定假日、12/25、1/1 休（沒列是哪幾館）。纜索鐵路在清單裡沒寫。",
    "evidence": [
      {
        "sourceId": "lc",
        "quote": "VAT included. Prices valid until 31 March 2027."
      },
      {
        "sourceId": "lcl",
        "quote": "Prices valid from april 1st 2026 until march 31st 2027"
      },
      {
        "sourceId": "lc",
        "quote": "Voucher/#Order Validation: 6 months."
      },
      {
        "sourceId": "lcg",
        "quote": "The Lisboa Card is valid for one"
      },
      {
        "sourceId": "lc",
        "quote": "Collect your physical card at least 30 minutes before the desk closes."
      },
      {
        "sourceId": "lcg",
        "quote": "once you have filled in the date"
      },
      {
        "sourceId": "lc",
        "quote": "Please be aware that the main Monuments and Museums close on Mondays!"
      },
      {
        "sourceId": "lc",
        "quote": "National Museums and Monuments close on National Holidays, Christmas Day, December 25th, and January 1st!"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "www.visitlisboa.com",
      "obtain": "exchange_required",
      "note": "收到確認信後，到 Askme Lisboa 櫃台換實體卡",
      "evidence": [
        {
          "sourceId": "lc",
          "quote": "Receive your order confirmation by email and present it at an Askme Lisboa desk to collect your physical Lisboa Card."
        },
        {
          "sourceId": "lcg",
          "quote": "www.visitlisboa.com;"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Ask Me Tourist Offices",
      "obtain": "physical",
      "note": "12/25 休",
      "evidence": [
        {
          "sourceId": "lcg",
          "quote": "• Ask Me Tourist Offices,"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Turismo de Lisboa facilities and shops: Pilar 7-Bridge Experience, Lisboa Story Centre, Arco da Rua Augusta, Lisboa Shop, Mitos e Lendas de Sintra",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "lcg",
          "quote": "• Turismo de Lisboa fa-"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Lisboa Card 產品頁｜Turismo de Lisboa",
    "source_url": "https://shop.visitlisboa.com/products/lisboa-card",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "lc",
      "tier": "terms",
      "name": "Lisboa Card 產品頁｜Turismo de Lisboa",
      "url": "https://shop.visitlisboa.com/products/lisboa-card",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "lcl",
      "tier": "terms",
      "name": "Lisboa Card Services List（2026-12 版）｜Turismo de Lisboa",
      "url": "https://drive.google.com/file/d/1EQ_a1a_hyIuBoW2l_ZaOBlFQ6FXNh5R8/view",
      "fetched_at": "2026-12-29T19:30:00Z",
      "source_updated_at": "2026-12-01T00:00:00.000Z"
    },
    {
      "id": "lcg",
      "tier": "terms",
      "name": "Lisboa Card Guide（第 2～4、11、29 頁）｜Turismo de Lisboa",
      "url": "https://drive.google.com/file/d/1tVnk8u0tN68_agKLV1XV3FH4PtIBRphQ/view",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "vlt",
      "tier": "terms",
      "name": "Terms of service（銷售條款）｜Visit Lisboa Shop",
      "url": "https://shop.visitlisboa.com/policies/terms-of-service",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Lisboa Card（含交通）",
  "applicableArea": {
    "cities": [
      "里斯本",
      "辛特拉",
      "卡斯卡伊斯"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。熱羅尼莫斯修道院、貝倫塔、聖若熱城堡等約 50 處免費，辛特拉宮殿等打折；地鐵、Carris、CP 到辛特拉與卡斯卡伊斯不限次數。啟用起 24 小時。現價賣到 2027-03-31。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:55.842Z",
    "method": "autocheck+session_read"
  }
});
