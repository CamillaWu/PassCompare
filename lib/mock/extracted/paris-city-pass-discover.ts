import { PassSchema, type Pass } from "../../types/schema";

/**
 * Paris City Pass officiel Discover：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish paris_city_discover 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-paris_city_discover-2026-12-11T13-12-34；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const PARIS_CITY_PASS_DISCOVER: Pass = PassSchema.parse({
  "id": "pass_ATT_PAR_PCPD",
  "name": "Discover",
  "category": "attraction",
  "price": 65,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Arc de Triomphe",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Arc de Triomphe"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Basilique cathédrale de Saint-Denis",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Basilique cathédrale de Saint-Denis"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Château de Rambouillet",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Château de Rambouillet"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Château de Vincennes",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Château de Vincennes"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Choco-Story Paris – Le musée du Chocolat",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Choco-Story Paris – Le musée du Chocolat"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Conciergerie",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Conciergerie"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Croisière-promenade avec les Bateaux-Mouches®",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Croisière-promenade avec les Bateaux-Mouches®"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Croisière-promenade avec les Bateaux Parisiens",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Croisière-promenade avec les Bateaux Parisiens"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Croisière-promenade avec les Vedettes de Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Croisière-promenade avec les Vedettes de Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Croisière-promenade option « pause gourmande » avec les Vedettes de Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Croisière-promenade option « pause gourmande » avec les Vedettes de Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Croisière-promenade option « champagne » avec les Vedettes de Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Croisière-promenade option « champagne » avec les Vedettes de Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Grande Galerie de l'Évolution – Muséum d'histoire naturelle",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Grande Galerie de l'Évolution – Muséum d'histoire naturelle"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Grévin Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Grévin Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "La Ménagerie, le zoo du Jardin des plantes",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "La Ménagerie, le zoo du Jardin des plantes"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Location de vélo de ville (demi-journée) avec Paris Bike Tour",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Location de vélo de ville (demi-journée) avec Paris Bike Tour"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Monnaie de Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Monnaie de Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Musée d'Orsay",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Musée d'Orsay"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Musée de l'Armée – Invalides",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Musée de l'Armée – Invalides"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Musée de l'Homme",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Musée de l'Homme"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Musée de l'Orangerie",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Musée de l'Orangerie"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Musée de Montmartre",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Musée de Montmartre"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Musée du quai Branly – Jacques Chirac",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Musée du quai Branly – Jacques Chirac"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Musée Rodin – Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Musée Rodin – Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Panthéon",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Panthéon"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Parc zoologique de Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Parc zoologique de Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Visite guidée des grands quartiers de Paris",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Visite guidée des grands quartiers de Paris"
        },
        {
          "sourceId": "pcp",
          "quote": "la liberté de sélectionner 3 activités parmi les 26 proposées"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "沒有優惠價。部分活動要事先預約（在 App 裡下載電子票或寫信、打電話給業者預約時段），有時段的活動不保證優先入場。效期不能超過購買時標示的日期。預訂費含 App 下載費 €0.2 與永續捐 €0.3。",
    "evidence": [
      {
        "sourceId": "pcp",
        "quote": "Il n'existe pas de tarif réduit."
      },
      {
        "sourceId": "pcp",
        "quote": "certaines activités nécessitent une réservation préalable"
      },
      {
        "sourceId": "pcp",
        "quote": "le pass ne vous garantit pas un accès prioritaire"
      },
      {
        "sourceId": "pcp",
        "quote": "dont 0,2€ de frais de téléchargement de l'application qui vous simplifiera votre séjour et 0,3€ pour contribuer à une démarche durable et responsable"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Paris je t'aime – Office de tourisme（官方售票頁）",
      "url": "https://ticket.parisjetaime.com/tours-en-bus-et-excursions-c10/paris-city-pass-officiel-273",
      "obtain": "digital",
      "note": "線上買，再下載 App 掃 QR 碼綁定，在 App 裡預約活動",
      "evidence": [
        {
          "sourceId": "pcp",
          "quote": "Après son achat en ligne, le Paris City Pass officiel - Discover est disponible sur une application à télécharger depuis un smartphone ou une tablette."
        },
        {
          "sourceId": "pcp",
          "quote": "Dès réception de votre Pass, téléchargez l'application, scannez votre QR code et réservez toutes vos activités !"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Paris City Pass officiel 售票頁與活動清單（Paris je t'aime 官方售票頁）",
    "source_url": "https://ticket.parisjetaime.com/tours-en-bus-et-excursions-c10/paris-city-pass-officiel-273",
    "fetched_at": "2026-12-09T17:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "pcp",
      "tier": "terms",
      "name": "Paris City Pass officiel 售票頁與活動清單（Paris je t'aime 官方售票頁）",
      "url": "https://ticket.parisjetaime.com/tours-en-bus-et-excursions-c10/paris-city-pass-officiel-273",
      "fetched_at": "2026-12-09T17:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Paris City Pass officiel",
  "applicableArea": {
    "cities": [
      "巴黎"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。26 項景點、遊船、導覽任選 3 項，第一個預約的活動起 3 天；多數要在 App 裡預約，不含交通。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:12:38.622Z",
    "method": "autocheck+session_read"
  }
});
