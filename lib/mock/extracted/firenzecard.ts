import { PassSchema, type Pass } from "../../types/schema";

/**
 * Firenzecard：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish firenzecard 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-firenzecard-2026-12-09T19-31-04；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const FIRENZECARD: Pass = PassSchema.parse({
  "id": "pass_ATT_FLR_FC72",
  "name": "72 小時",
  "category": "attraction",
  "price": 85,
  "validity": {
    "type": "continuous_hours",
    "hours": 72
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Palazzo Vecchio Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（免費，持卡人與同行未成年家人都要各自預約）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Vecchio Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Reservations are mandatory for: Uffizi Galleries Vasari Corridor Accademia Gallery in Florence Palazzo Vecchio Museum Brancacci Chapel Palazzo Vecchio Tower (Arnolfo Tower) Palazzo Medici Riccardi Casa Martelli"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stefano Bardini Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Stefano Bardini Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palazzo Medici Riccardi",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（免費，持卡人與同行未成年家人都要各自預約）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Medici Riccardi"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Reservations are mandatory for: Uffizi Galleries Vasari Corridor Accademia Gallery in Florence Palazzo Vecchio Museum Brancacci Chapel Palazzo Vecchio Tower (Arnolfo Tower) Palazzo Medici Riccardi Casa Martelli"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palazzo Strozzi Foundation",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Strozzi Foundation"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Marino Marini Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Marino Marini Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stibbert Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Stibbert Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Santa Maria Novella",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Santa Maria Novella"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Brancacci Chapel",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（免費，持卡人與同行未成年家人都要各自預約）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Brancacci Chapel"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Reservations are mandatory for: Uffizi Galleries Vasari Corridor Accademia Gallery in Florence Palazzo Vecchio Museum Brancacci Chapel Palazzo Vecchio Tower (Arnolfo Tower) Palazzo Medici Riccardi Casa Martelli"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo del Figurino Storico",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo del Figurino Storico"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fondazione Salvatore Romano",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Fondazione Salvatore Romano"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Medici Chapels",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Medici Chapels"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Gallerie degli Uffizi",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（免費，持卡人與同行未成年家人都要各自預約）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Gallerie degli Uffizi"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Reservations are mandatory for: Uffizi Galleries Vasari Corridor Accademia Gallery in Florence Palazzo Vecchio Museum Brancacci Chapel Palazzo Vecchio Tower (Arnolfo Tower) Palazzo Medici Riccardi Casa Martelli"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Gallery of the Academy",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（免費，持卡人與同行未成年家人都要各自預約）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Gallery of the Academy"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Reservations are mandatory for: Uffizi Galleries Vasari Corridor Accademia Gallery in Florence Palazzo Vecchio Museum Brancacci Chapel Palazzo Vecchio Tower (Arnolfo Tower) Palazzo Medici Riccardi Casa Martelli"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palazzo Pitti-Palatine Gallery and Monumental apartments",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到碧提宮內的 Cortile degli Ammannati 領一張整個碧提宮各館通用的票，並保管到卡到期"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Pitti-Palatine Gallery and Monumental apartments"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Firenzecard holders must first go to the Cortile degli Ammannati inside Palazzo Pitti and collect a ticket valid for entry to all the museums in the Pitti Circuit"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palazzo Pitti-Gallery of modern art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到碧提宮內的 Cortile degli Ammannati 領一張整個碧提宮各館通用的票，並保管到卡到期"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Pitti-Gallery of modern art"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Firenzecard holders must first go to the Cortile degli Ammannati inside Palazzo Pitti and collect a ticket valid for entry to all the museums in the Pitti Circuit"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palazzo Pitti-Museum of Boboli Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到碧提宮內的 Cortile degli Ammannati 領一張整個碧提宮各館通用的票，並保管到卡到期"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Pitti-Museum of Boboli Garden"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Firenzecard holders must first go to the Cortile degli Ammannati inside Palazzo Pitti and collect a ticket valid for entry to all the museums in the Pitti Circuit"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palazzo Pitti-Tesoro dei Granduchi",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到碧提宮內的 Cortile degli Ammannati 領一張整個碧提宮各館通用的票，並保管到卡到期"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Pitti-Tesoro dei Granduchi"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Firenzecard holders must first go to the Cortile degli Ammannati inside Palazzo Pitti and collect a ticket valid for entry to all the museums in the Pitti Circuit"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palazzo Pitti-Museum of Fashion and Costumes",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到碧提宮內的 Cortile degli Ammannati 領一張整個碧提宮各館通用的票，並保管到卡到期"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Palazzo Pitti-Museum of Fashion and Costumes"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Firenzecard holders must first go to the Cortile degli Ammannati inside Palazzo Pitti and collect a ticket valid for entry to all the museums in the Pitti Circuit"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Archaeological Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "National Archaeological Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo dell'Opificio delle Pietre Dure",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo dell'Opificio delle Pietre Dure"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo di Palazzo Davanzati",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo di Palazzo Davanzati"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo di San Marco",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo di San Marco"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo Nazionale del Bargello",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo Nazionale del Bargello"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Centro per l’Arte Contemporanea Luigi Pecci",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Centro per l’Arte Contemporanea Luigi Pecci"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Florence Synagogue and Jewish Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Florence Synagogue and Jewish Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo Galileo (Galileo science museum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo Galileo (Galileo science museum)"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo Bandini di Fiesole",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo Bandini di Fiesole"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fiesole Roman Theatre and Archaeological Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Fiesole Roman Theatre and Archaeological Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Natural History, Anthropology and Ethnology section",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museum of Natural History, Anthropology and Ethnology section"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Natural History, Geology and Paleontology Section",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museum of Natural History, Geology and Paleontology Section"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Natural History, Botanical Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museum of Natural History, Botanical Garden"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Santa Croce church and monumental complex",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Santa Croce church and monumental complex"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Casa Buonarroti",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Casa Buonarroti"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Dante’s House Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Dante’s House Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Franco Zeffirelli museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Franco Zeffirelli museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo degli Innocenti",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo degli Innocenti"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo Novecento",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo Novecento"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "St. Lawrence Basilica",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "St. Lawrence Basilica"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ferragamo Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Ferragamo Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Parco Mediceo di Pratolino (Villa Demidoff)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Parco Mediceo di Pratolino (Villa Demidoff)"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo della Misericordia di Firenze",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo della Misericordia di Firenze"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Casamonti Collection",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Casamonti Collection"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo di Storia Naturale, Sezione di Zoologia La Specola",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo di Storia Naturale, Sezione di Zoologia La Specola"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tower of Palazzo Vecchio",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（免費，持卡人與同行未成年家人都要各自預約）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Tower of Palazzo Vecchio"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Reservations are mandatory for: Uffizi Galleries Vasari Corridor Accademia Gallery in Florence Palazzo Vecchio Museum Brancacci Chapel Palazzo Vecchio Tower (Arnolfo Tower) Palazzo Medici Riccardi Casa Martelli"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bardini Villa and Garden",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Bardini Villa and Garden"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "G. Bartali Cycling Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "G. Bartali Cycling Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Florentine Museum and Institute of Prehistory \"Paolo Graziosi\"",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "The Florentine Museum and Institute of Prehistory \"Paolo Graziosi\""
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Science and Technology Foundation",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "The Science and Technology Foundation"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Museum of Primo Conti Foundation",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "The Museum of Primo Conti Foundation"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Enrico Caruso Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "The Enrico Caruso Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Horne Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Horne Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Football or Soccer Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Football or Soccer Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo di Casa Martelli",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（免費，持卡人與同行未成年家人都要各自預約）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo di Casa Martelli"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        },
        {
          "sourceId": "fc_faq",
          "quote": "Reservations are mandatory for: Uffizi Galleries Vasari Corridor Accademia Gallery in Florence Palazzo Vecchio Museum Brancacci Chapel Palazzo Vecchio Tower (Arnolfo Tower) Palazzo Medici Riccardi Casa Martelli"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Church and Museum of Orsanmichele",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Church and Museum of Orsanmichele"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Forte Belvedere",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Forte Belvedere"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MAD - MURATE ART DISTRICT",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "MAD - MURATE ART DISTRICT"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo di Palazzo Pretorio",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo di Palazzo Pretorio"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Textile Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Textile Museum"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museo dell’Opera del Duomo di Prato",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Museo dell’Opera del Duomo di Prato"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tomba Etrusca La Montagnola",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "fc_museums",
          "quote": "Tomba Etrusca La Montagnola"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard allows one admission only to each museum, monument, or cultural site included in the Firenzecard network."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "買後 14 天內、而且還沒啟用或使用才能退；實體個人化卡片不能退",
      "evidence": [
        {
          "sourceId": "fc_faq",
          "quote": "You can request a refund for your Firenzecard within 14 days of the purchase date"
        },
        {
          "sourceId": "fc_faq",
          "quote": "The right of withdrawal may only be exercised if the card has not been activated or used"
        }
      ]
    },
    "note": "不含大眾運輸，也不含往返機場交通。不含 Vasari 走廊，持卡人買補充票 €20（一定要預約，入場時間要比烏菲茲晚 45 分鐘以上）。主教座堂（Duomo）不在清單裡。同行的未滿 18 歲家人免費入場。每處只能進一次。",
    "evidence": [
      {
        "sourceId": "fc_faq",
        "quote": "Firenzecard does not currently include public transportation in Florence, nor to or from Florence airport."
      },
      {
        "sourceId": "fc_faq",
        "quote": "Firenzecard holders can visit the Vasari Corridor by purchasing the \"Vasari Corridor Supplement\" at the reduced price of €20,00."
      },
      {
        "sourceId": "fc_faq",
        "quote": "allows free entry for those under 18 who are part of the cardholder's family"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_app",
      "name": "official app",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "fc_faq",
          "quote": "The Firenzecard is available in digital format via the official app or can be purchased at sales points around the city."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "sales points around the city",
      "evidence": [
        {
          "sourceId": "fc_faq",
          "quote": "can be purchased at sales points around the city"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Firenzecard FAQ（英文官網）",
    "source_url": "https://firenzecard.it/en/faqs",
    "fetched_at": "2026-12-09T11:40:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "fc_faq",
      "tier": "terms",
      "name": "Firenzecard FAQ（英文官網）",
      "url": "https://firenzecard.it/en/faqs",
      "fetched_at": "2026-12-09T11:40:00Z"
    },
    {
      "id": "fc_museums",
      "tier": "terms",
      "name": "Firenzecard 博物館清單（英文官網）",
      "url": "https://firenzecard.it/en/museums",
      "fetched_at": "2026-12-09T11:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Firenzecard",
  "applicableArea": {
    "cities": [
      "佛羅倫斯"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。佛羅倫斯 60 個博物館各免費一次，從進第一館起 72 小時；烏菲茲、學院美術館要預約（免費）；不含交通、不含主教座堂。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:35:30.071Z",
    "method": "autocheck+session_read"
  }
});
