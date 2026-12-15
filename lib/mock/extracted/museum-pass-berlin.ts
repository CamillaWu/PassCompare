import { PassSchema, type Pass } from "../../types/schema";

/**
 * Museum Pass Berlin（3-day ticket）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ber_museum_pass 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ber_museum_pass-2026-12-11T13-19-37；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const MUSEUM_PASS_BERLIN: Pass = PassSchema.parse({
  "id": "pass_ATT_BER_MP3",
  "name": "3 天",
  "category": "attraction",
  "price": 32,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Alte Nationalgalerie (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Alte Nationalgalerie (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Altes Museum (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Altes Museum (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Anne Frank Centre",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Anne Frank Centre"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bauhaus-Archiv – TheTemporary",
      "conditions": [
        {
          "kind": "other",
          "text": "官網摘要（2026-12-08）記載目前關閉（Pergamonmuseum 預計關到 2027）；關閉期間不能用"
        }
      ],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Bauhaus-Archiv – TheTemporary"
        },
        {
          "sourceId": "smb",
          "quote": "Bauhaus-Archiv、Märkisches Museum、Museum Berggruen 目前關閉；Pergamonmuseum 預計關到 2027。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Berlin Ausstellung im Humboldt Forum (Berlin Museum)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Berlin Ausstellung im Humboldt Forum (Berlin Museum)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Berlinische Galerie Museum of Modern Art",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Berlinische Galerie Museum of Modern Art"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bode-Museum (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Bode-Museum (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bröhan Museum. Jugendstil Kunst Design",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Bröhan Museum. Jugendstil Kunst Design"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Brücke-Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Brücke-Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Deutsches Historisches Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Deutsches Historisches Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Deutsche Kinemathek ‒ Museum für Film und Fernsehen",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Deutsche Kinemathek ‒ Museum für Film und Fernsehen"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Deutsches Technikmuseum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Deutsches Technikmuseum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ephraim-Palais (Berlin Museum)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Ephraim-Palais (Berlin Museum)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Friedrichswerdersche Kirche (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Friedrichswerdersche Kirche (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Gemäldegalerie (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Gemäldegalerie (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Georg Kolbe Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Georg Kolbe Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hamburger Bahnhof – Nationalgalerie der Gegenwart (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Hamburger Bahnhof – Nationalgalerie der Gegenwart (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jüdisches Museum Berlin",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Jüdisches Museum Berlin"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Knoblauchhaus (Berlin Museum)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Knoblauchhaus (Berlin Museum)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kunstbibliothek (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Kunstbibliothek (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kunstgewerbemuseum (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Kunstgewerbemuseum (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kupferstichkabinett (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Kupferstichkabinett (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Märkisches Museum (Berlin Museum)",
      "conditions": [
        {
          "kind": "other",
          "text": "官網摘要（2026-12-08）記載目前關閉（Pergamonmuseum 預計關到 2027）；關閉期間不能用"
        }
      ],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Märkisches Museum (Berlin Museum)"
        },
        {
          "sourceId": "smb",
          "quote": "Bauhaus-Archiv、Märkisches Museum、Museum Berggruen 目前關閉；Pergamonmuseum 預計關到 2027。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Medizinhistorisches Museum der Charité",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Medizinhistorisches Museum der Charité"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Berggruen (Staatliche Museen zu Berlin)",
      "conditions": [
        {
          "kind": "other",
          "text": "官網摘要（2026-12-08）記載目前關閉（Pergamonmuseum 預計關到 2027）；關閉期間不能用"
        }
      ],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Museum Berggruen (Staatliche Museen zu Berlin)"
        },
        {
          "sourceId": "smb",
          "quote": "Bauhaus-Archiv、Märkisches Museum、Museum Berggruen 目前關閉；Pergamonmuseum 預計關到 2027。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum Europäischer Kulturen (MEK – Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Museum Europäischer Kulturen (MEK – Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum für Asiatische Kunst und Ethnologisches Museum (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Museum für Asiatische Kunst und Ethnologisches Museum (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum für Fotografie (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Museum für Fotografie (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum für Kommunikation Berlin",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Museum für Kommunikation Berlin"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Musikinstrumenten-Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Musikinstrumenten-Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum für Naturkunde Berlin",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Museum für Naturkunde Berlin"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Neue Nationalgalerie (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Neue Nationalgalerie (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Neues Museum (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Neues Museum (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nikolaikirche (Berlin Museum)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Nikolaikirche (Berlin Museum)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pergamonmuseum (Staatliche Museen zu Berlin)",
      "conditions": [
        {
          "kind": "other",
          "text": "官網摘要（2026-12-08）記載目前關閉（Pergamonmuseum 預計關到 2027）；關閉期間不能用"
        }
      ],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Pergamonmuseum (Staatliche Museen zu Berlin)"
        },
        {
          "sourceId": "smb",
          "quote": "Bauhaus-Archiv、Märkisches Museum、Museum Berggruen 目前關閉；Pergamonmuseum 預計關到 2027。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pergamonmuseum. Das Panorama (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Pergamonmuseum. Das Panorama (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "PETRI Berlin",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "PETRI Berlin"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sammlung Scharf-Gerstenberg (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Sammlung Scharf-Gerstenberg (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Schloss Köpenick (Staatliche Museen zu Berlin)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Schloss Köpenick (Staatliche Museen zu Berlin)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Science Center Spectrum (Deutsches Technikmuseum)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "Science Center Spectrum (Deutsches Technikmuseum)"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "價格是全票 32 歐（優惠票 16 歐，原文沒說誰有資格，沒讀）。只含常設展；特展不含，有的館特展另收費、可能要訂時段。免訂時段、可直接去入口。許多柏林博物館週一或週二休館，各館開放時間不同。有些館對持這張票有不同規定（特別是特展）。Kunsthaus Dahlem 已退出。柏林國家博物館的使用條款與館別清單另有 PDF，這裡沒存。",
    "evidence": [
      {
        "sourceId": "smb",
        "quote": "The Museum Pass is valid for the museum's permanent exhibition."
      },
      {
        "sourceId": "smb",
        "quote": "Some museums continue to have different regulations for visits with the Museum Pass, especially in connection with special exhibitions."
      },
      {
        "sourceId": "smb",
        "quote": "The participating museums have different opening hours. Many Berlin museums are closed on Monday and/or Tuesday."
      },
      {
        "sourceId": "smb",
        "quote": "Kunsthaus Dahlem ist no longer part of Museumspass cooperation."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "online ticket",
      "obtain": "digital",
      "note": "也有紙本（analogue）票，自己在票上寫第一天",
      "evidence": [
        {
          "sourceId": "smb",
          "quote": "also available as an online ticket"
        },
        {
          "sourceId": "smb",
          "quote": "When purchasing the analogue ticket, you note the first day of validity on the ticket."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Museum Pass Berlin｜Staatliche Museen zu Berlin",
    "source_url": "https://www.smb.museum/en/plan-your-visit/museum-pass/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "smb",
      "tier": "terms",
      "name": "Museum Pass Berlin｜Staatliche Museen zu Berlin",
      "url": "https://www.smb.museum/en/plan-your-visit/museum-pass/",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Museum Pass Berlin",
  "applicableArea": {
    "cities": [
      "柏林"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。柏林 30 多個博物館（博物館島、文化廣場等）連續 3 天免費；不含交通，部分館要先訂時段。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:19:44.592Z",
    "method": "autocheck+session_read"
  }
});
