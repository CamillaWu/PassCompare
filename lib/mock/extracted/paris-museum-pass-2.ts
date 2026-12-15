import { PassSchema, type Pass } from "../../types/schema";

/**
 * Paris Museum Pass 2 days：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish paris_museum_2 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-paris_museum_2-2026-12-11T13-12-34；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const PARIS_MUSEUM_PASS_2: Pass = PassSchema.parse({
  "id": "pass_ATT_PAR_PMP2",
  "name": "2 日",
  "category": "attraction",
  "price": 85,
  "validity": {
    "type": "continuous_hours",
    "hours": 48
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "ARC DE TRIOMPHE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "ARC DE TRIOMPHE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CENTRE POMPIDOU • MUSÉE NATIONAL D'ART MODERNE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CENTRE POMPIDOU • MUSÉE NATIONAL D'ART MODERNE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHAPELLE EXPIATOIRE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHAPELLE EXPIATOIRE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CITÉ DE L'ARCHITECTURE ET DU PATRIMOINE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CITÉ DE L'ARCHITECTURE ET DU PATRIMOINE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CITÉ DES SCIENCES ET DE L'INDUSTRIE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CITÉ DES SCIENCES ET DE L'INDUSTRIE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CONCIERGERIE",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到官網免費預約時段（選「I already have a ticket」）"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CONCIERGERIE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "CONCIERGERIE • SAINTE-CHAPELLE — Access the booking page using the link below / Choose the Conciergerie or Sainte-Chapelle monument"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CRYPTE ARCHÉOLOGIQUE DE L'ILE DE LA CITÉ",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CRYPTE ARCHÉOLOGIQUE DE L'ILE DE LA CITÉ"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "HÔTEL DE LA MARINE",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到官網免費預約時段；免費的是 The intendant's apartments（總管公寓）參觀"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "HÔTEL DE LA MARINE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "HÔTEL DE LA MARINE — Access the booking page using the link below / Choose Hotel de la Marine Ticket / Choose The intendant's apartments"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "LA CINÉMATHÈQUE FRANÇAISE • MUSÉE MÉLIÈS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "LA CINÉMATHÈQUE FRANÇAISE • MUSÉE MÉLIÈS"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE D'ART ET D'HISTOIRE DU JUDAÏSME",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE D'ART ET D'HISTOIRE DU JUDAÏSME"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE D'ORSAY",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到奧賽美術館官網免費預約時段"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE D'ORSAY"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "MUSÉE D'ORSAY — Access the booking page using the link below. / Choose the date and time"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE CLUNY • MUSÉE DU MOYEN ÂGE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE CLUNY • MUSÉE DU MOYEN ÂGE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE L'ARMÉE • TOMBEAU DE NAPOLÉON",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE L'ARMÉE • TOMBEAU DE NAPOLÉON"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE L'HISTOIRE DE L'IMMIGRATION",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE L'HISTOIRE DE L'IMMIGRATION"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE L'INSTITUT DU MONDE ARABE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE L'INSTITUT DU MONDE ARABE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE L'ORANGERIE",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到官網免費預約時段（選 Countermark Paris Museum Pass）"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE L'ORANGERIE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "Select the number of seats in the line Countermark Paris Museum Pass"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE L'ORDRE DE LA LIBÉRATION",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE L'ORDRE DE LA LIBÉRATION"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DES ARTS ASIATIQUES • GUIMET",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DES ARTS ASIATIQUES • GUIMET"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DES ARTS DÉCORATIFS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DES ARTS DÉCORATIFS"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DES ARTS ET MÉTIERS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DES ARTS ET MÉTIERS"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DES PLANS-RELIEFS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DES PLANS-RELIEFS"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DU LOUVRE",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到羅浮宮官網免費預約時段；沒預約只能現場排隊，旺季可能進不去"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DU LOUVRE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "MUSÉE DU LOUVRE — Access the booking page using the link below / Choose the date, time and let yourself be guided to finalize your reservation"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DU QUAI BRANLY",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DU QUAI BRANLY"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE GUSTAVE MOREAU",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE GUSTAVE MOREAU"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE JEAN-JACQUES HENNER",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE JEAN-JACQUES HENNER"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE NATIONAL DE LA MARINE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE NATIONAL DE LA MARINE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE NATIONAL EUGÈNE-DELACROIX",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE NATIONAL EUGÈNE-DELACROIX"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE NISSIM DE CAMONDO",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE NISSIM DE CAMONDO"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE PICASSO • PARIS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE PICASSO • PARIS"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE RODIN • PARIS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE RODIN • PARIS"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "PANTHÉON",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "PANTHÉON"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "PHILHARMONIE DE PARIS • MUSÉE DE LA MUSIQUE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "PHILHARMONIE DE PARIS • MUSÉE DE LA MUSIQUE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SAINTE-CHAPELLE",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到官網免費預約時段（選「I already have a ticket」）"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "SAINTE-CHAPELLE"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "CONCIERGERIE • SAINTE-CHAPELLE — Access the booking page using the link below / Choose the Conciergerie or Sainte-Chapelle monument"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "TOURS DE NOTRE-DAME DE PARIS",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先到官網免費預約時段（選 Paris Museum Pass 那一列）"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "TOURS DE NOTRE-DAME DE PARIS"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "TOURS DE NOTRE-DAME DE PARIS — Access the booking page using the link below Choose the Notre-Dame Towers monument"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "BASILIQUE CATHÉDRALE SAINT-DENIS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "BASILIQUE CATHÉDRALE SAINT-DENIS (Saint-Denis)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE CHAMPS-SUR-MARNE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE CHAMPS-SUR-MARNE (Champs-sur-Marne)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE CHANTILLY",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE CHANTILLY (Chantilly)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE COMPIÈGNE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE COMPIÈGNE (Compiègne)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE FONTAINEBLEAU",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE FONTAINEBLEAU (Fontainebleau)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE MAISONS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE MAISONS (Maisons-Laffitte)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE PIERREFONDS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE PIERREFONDS (Pierrefonds)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE RAMBOUILLET",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE RAMBOUILLET (Rambouillet)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE VERSAILLES ET DE TRIANON",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "凡爾賽城堡要先到官網免費預約時段（選 PASSPORT）；Trianon 不用預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE VERSAILLES ET DE TRIANON (Versailles)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        },
        {
          "sourceId": "pmp_resa",
          "quote": "RESERVATION REQUIRED ONLY FOR CASTLE VISITS / NO RESERVATION IS NECESSARY TO VISIT THE TRIANON"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CHÂTEAU DE VINCENNES",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CHÂTEAU DE VINCENNES (Vincennes)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CITÉ INTERNATIONALE DE LA LANGUE FRANÇAISE | CHÂTEAU DE VILLERS-COTTERÊTS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "CITÉ INTERNATIONALE DE LA LANGUE FRANÇAISE | CHÂTEAU DE VILLERS-COTTERÊTS (Villers-Cotterêts)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "DOMAINE DE CHAALIS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "DOMAINE DE CHAALIS (Fontaine-Chaalis)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE D'ARCHÉOLOGIE NATIONALE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE D'ARCHÉOLOGIE NATIONALE (Saint-Germain-en-Laye)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE L'AIR ET DE L'ESPACE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE L'AIR ET DE L'ESPACE (Le Bourget)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE LA RENAISSANCE • CHÂTEAU D'ÉCOUEN",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE LA RENAISSANCE • CHÂTEAU D'ÉCOUEN (Ecouen)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DE PORT-ROYAL DES CHAMPS",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DE PORT-ROYAL DES CHAMPS (Magny-Les-Hameaux)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE DU CHÂTEAU DE MALMAISON",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE DU CHÂTEAU DE MALMAISON (Rueil Malmaison)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE FRANCO-AMÉRICAIN DU CHÂTEAU DE BLÉRANCOURT",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE FRANCO-AMÉRICAIN DU CHÂTEAU DE BLÉRANCOURT (Blérancourt)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSÉE RODIN • MEUDON",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "MUSÉE RODIN • MEUDON (Meudon)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SÈVRES • MANUFACTURE ET MUSÉE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "SÈVRES • MANUFACTURE ET MUSÉE (Sèvres)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "VILLA SAVOYE",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "pmp_sites",
          "quote": "VILLA SAVOYE (Poissy)"
        },
        {
          "sourceId": "pmp_pass",
          "quote": "Allows 1 entry to each site"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "不能退也不能換",
      "evidence": [
        {
          "sourceId": "pmp_pass",
          "quote": "The pass is neither refunded nor exchanged"
        }
      ]
    },
    "note": "不含特展，只含常設展與古蹟。遇到要預約、安檢或人數管制時不保證能免費進場。部分銷售通路另收手續費。價格不分年齡身分；未滿 18 歲、住在歐盟未滿 26 歲多數景點本來就免費，但要預約的景點仍要替他們免費預約。可以提早幾個月買，第一次參觀才開始算，購買日不影響效期。",
    "evidence": [
      {
        "sourceId": "pmp_pass",
        "quote": "does not include access to temporary exhibitions"
      },
      {
        "sourceId": "pmp_pass",
        "quote": "Free entry is not guaranteed when there are special access conditions"
      },
      {
        "sourceId": "pmp_pass",
        "quote": "Service fees are applied in certain sales networks."
      },
      {
        "sourceId": "pmp_resa",
        "quote": "Activation is automatic from the first visit. The date of purchase has no impact on validity."
      }
    ]
  },
  "provenance": {
    "source_name": "Paris Museum Pass 介紹與價格（英文官網）",
    "source_url": "https://www.parismuseumpass.fr/en/pass",
    "fetched_at": "2026-12-09T17:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "pmp_pass",
      "tier": "terms",
      "name": "Paris Museum Pass 介紹與價格（英文官網）",
      "url": "https://www.parismuseumpass.fr/en/pass",
      "fetched_at": "2026-12-09T17:30:00Z"
    },
    {
      "id": "pmp_sites",
      "tier": "terms",
      "name": "Paris Museum Pass 景點清單（英文官網）",
      "url": "https://www.parismuseumpass.fr/en/liste-sites",
      "fetched_at": "2026-12-09T17:30:00Z"
    },
    {
      "id": "pmp_resa",
      "tier": "official_other",
      "name": "Paris Museum Pass 預約規定與 FAQ（英文官網）",
      "url": "https://www.parismuseumpass.fr/en/reservation",
      "fetched_at": "2026-12-09T17:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Paris Museum Pass",
  "applicableArea": {
    "cities": [
      "巴黎"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。巴黎與近郊 55 處博物館、古蹟各免費一次（羅浮宮、奧賽、凡爾賽宮、凱旋門），第一次入館起 48 小時；8 處要先免費預約時段，不含交通。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.parismuseumpass.fr/en/pass"
    }
  ],
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:12:37.970Z",
    "method": "autocheck+session_read"
  }
});
