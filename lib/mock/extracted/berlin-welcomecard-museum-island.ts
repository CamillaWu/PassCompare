import { PassSchema, type Pass } from "../../types/schema";

/**
 * Berlin WelcomeCard Museum Island 72 hrs（Tariff area AB）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ber_wc_museum_island_72h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ber_wc_museum_island_72h-2027-01-01T09-08-13；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 售價與查詢日期：官網 2027-01-01 的原價（舊價 62），其他條款跟 2026-12-09 存的原文一樣
 */
export const BERLIN_WELCOMECARD_MUSEUM_ISLAND: Pass = PassSchema.parse({
  "id": "pass_ATT_BER_WCMI",
  "name": "博物館島 72 小時（AB 區）",
  "category": "attraction",
  "price": 67.6,
  "validity": {
    "type": "continuous_hours",
    "hours": 72
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Alte Nationalgalerie",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "效期內每天可免費參觀一次（官網原文 One free visit per day）；特展不含"
        }
      ],
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Free admission to the Alte Nationalgalerie, Altes Museum, Bode-Museum, Neues Museum, PETRI Berlin and \"Pergamonmuseum - Das Panorama\"."
        },
        {
          "sourceId": "wc",
          "quote": "One free visit per day to the Museum Island museums during validity."
        },
        {
          "sourceId": "wc",
          "quote": "(special exhibitions are excluded)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Altes Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "效期內每天可免費參觀一次（官網原文 One free visit per day）；特展不含"
        }
      ],
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Free admission to the Alte Nationalgalerie, Altes Museum, Bode-Museum, Neues Museum, PETRI Berlin and \"Pergamonmuseum - Das Panorama\"."
        },
        {
          "sourceId": "wc",
          "quote": "One free visit per day to the Museum Island museums during validity."
        },
        {
          "sourceId": "wc",
          "quote": "(special exhibitions are excluded)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bode-Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "效期內每天可免費參觀一次（官網原文 One free visit per day）；特展不含"
        }
      ],
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Free admission to the Alte Nationalgalerie, Altes Museum, Bode-Museum, Neues Museum, PETRI Berlin and \"Pergamonmuseum - Das Panorama\"."
        },
        {
          "sourceId": "wc",
          "quote": "One free visit per day to the Museum Island museums during validity."
        },
        {
          "sourceId": "wc",
          "quote": "(special exhibitions are excluded)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Neues Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "效期內每天可免費參觀一次（官網原文 One free visit per day）；特展不含"
        }
      ],
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Free admission to the Alte Nationalgalerie, Altes Museum, Bode-Museum, Neues Museum, PETRI Berlin and \"Pergamonmuseum - Das Panorama\"."
        },
        {
          "sourceId": "wc",
          "quote": "One free visit per day to the Museum Island museums during validity."
        },
        {
          "sourceId": "wc",
          "quote": "(special exhibitions are excluded)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "PETRI Berlin",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "效期內每天可免費參觀一次（官網原文 One free visit per day）；特展不含"
        }
      ],
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Free admission to the Alte Nationalgalerie, Altes Museum, Bode-Museum, Neues Museum, PETRI Berlin and \"Pergamonmuseum - Das Panorama\"."
        },
        {
          "sourceId": "wc",
          "quote": "One free visit per day to the Museum Island museums during validity."
        },
        {
          "sourceId": "wc",
          "quote": "(special exhibitions are excluded)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pergamonmuseum - Das Panorama",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "效期內每天可免費參觀一次（官網原文 One free visit per day）；特展不含"
        }
      ],
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Free admission to the Alte Nationalgalerie, Altes Museum, Bode-Museum, Neues Museum, PETRI Berlin and \"Pergamonmuseum - Das Panorama\"."
        },
        {
          "sourceId": "wc",
          "quote": "One free visit per day to the Museum Island museums during validity."
        },
        {
          "sourceId": "wc",
          "quote": "(special exhibitions are excluded)"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Berlin Television Tower (Fernsehturm)",
      "offer": {
        "kind": "other",
        "text": "單買 €28.50 → 出示卡 €21.38（官網範例）"
      },
      "note": "官網只舉 2 個例子；經典版折扣夥伴 170 家以上，清單在分頁、沒存",
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Berlin Television Tower (Fernsehturm) 28,50 € → 21,38 €"
        }
      ]
    },
    {
      "nameInTerms": "Berlin City Circle Sightseeing",
      "offer": {
        "kind": "other",
        "text": "單買 €37.00 → 出示卡 €27.75（官網範例）"
      },
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Berlin City Circle Sightseeing 37,00 € → 27,75 €"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "modes": [
          "subway",
          "rail",
          "tram",
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Ahrensfelde, Bahnhof"
            },
            {
              "nameInTerms": "Ahrensfelde, S-Bahnhof"
            },
            {
              "nameInTerms": "Albrechtshof"
            },
            {
              "nameInTerms": "Alexanderplatz"
            },
            {
              "nameInTerms": "Altglienicke"
            },
            {
              "nameInTerms": "Alt-Reinickendorf"
            },
            {
              "nameInTerms": "Attilastraße"
            },
            {
              "nameInTerms": "Baumschulenweg"
            },
            {
              "nameInTerms": "Bellevue"
            },
            {
              "nameInTerms": "Berlin Alexanderplatz",
              "aliases": [
                "Alexanderplatz"
              ]
            },
            {
              "nameInTerms": "Berlin Anhalter Bahnhof"
            },
            {
              "nameInTerms": "Berlin Frankfurter Allee"
            },
            {
              "nameInTerms": "Berlin Friedrichstraße"
            },
            {
              "nameInTerms": "Berlin Gesundbrunnen"
            },
            {
              "nameInTerms": "Berlin Greifswalder Straße"
            },
            {
              "nameInTerms": "Berlin Hauptbahnhof",
              "aliases": [
                "Berlin Hbf",
                "Hauptbahnhof"
              ]
            },
            {
              "nameInTerms": "Berlin Jungfernheide"
            },
            {
              "nameInTerms": "Berlin Nordbahnhof"
            },
            {
              "nameInTerms": "Berlin Ostbahnhof",
              "aliases": [
                "Ostbahnhof"
              ]
            },
            {
              "nameInTerms": "Berlin Potsdamer Platz"
            },
            {
              "nameInTerms": "Berlin Südkreuz"
            },
            {
              "nameInTerms": "Berlin Wannsee"
            },
            {
              "nameInTerms": "Berlin Zoologischer Garten",
              "aliases": [
                "Zoologischer Garten",
                "Berlin Zoo"
              ]
            },
            {
              "nameInTerms": "Berlin-Adlershof"
            },
            {
              "nameInTerms": "Berlin-Blankenburg"
            },
            {
              "nameInTerms": "Berlin-Buch"
            },
            {
              "nameInTerms": "Berlin-Charlottenburg"
            },
            {
              "nameInTerms": "Berlin-Friedrichshagen"
            },
            {
              "nameInTerms": "Berlin-Frohnau"
            },
            {
              "nameInTerms": "Berlin-Grünau"
            },
            {
              "nameInTerms": "Berlin-Grunewald"
            },
            {
              "nameInTerms": "Berlin-Halensee"
            },
            {
              "nameInTerms": "Berlin-Heiligensee"
            },
            {
              "nameInTerms": "Berlin-Hermsdorf"
            },
            {
              "nameInTerms": "Berlin-Hohenschönhausen"
            },
            {
              "nameInTerms": "Berlin-Jungfernheide"
            },
            {
              "nameInTerms": "Berlin-Karlshorst"
            },
            {
              "nameInTerms": "Berlin-Karow"
            },
            {
              "nameInTerms": "Berlin-Kaulsdorf"
            },
            {
              "nameInTerms": "Berlin-Köpenick"
            },
            {
              "nameInTerms": "Berlin-Lichtenberg"
            },
            {
              "nameInTerms": "Berlin-Lichterfelde Ost"
            },
            {
              "nameInTerms": "Berlin-Lichterfelde West"
            },
            {
              "nameInTerms": "Berlin-Mahlsdorf"
            },
            {
              "nameInTerms": "Berlin-Marienfelde"
            },
            {
              "nameInTerms": "Berlin-Marzahn"
            },
            {
              "nameInTerms": "Berlin-Neukölln"
            },
            {
              "nameInTerms": "Berlin-Pankow"
            },
            {
              "nameInTerms": "Berlin-Rummelsburg"
            },
            {
              "nameInTerms": "Berlin-Schlachtensee"
            },
            {
              "nameInTerms": "Berlin-Schöneweide"
            },
            {
              "nameInTerms": "Berlin-Schönholz"
            },
            {
              "nameInTerms": "Berlin-Spandau"
            },
            {
              "nameInTerms": "Berlin-Spindlersfeld"
            },
            {
              "nameInTerms": "Berlin-Staaken"
            },
            {
              "nameInTerms": "Berlin-Tegel"
            },
            {
              "nameInTerms": "Berlin-Tempelhof"
            },
            {
              "nameInTerms": "Berlin-Wedding"
            },
            {
              "nameInTerms": "Berlin-Wilhelmsruh"
            },
            {
              "nameInTerms": "Berlin-Zehlendorf"
            },
            {
              "nameInTerms": "Betr.bhf. Berlin-Rummelsburg"
            },
            {
              "nameInTerms": "Beusselstraße"
            },
            {
              "nameInTerms": "Biesdorf"
            },
            {
              "nameInTerms": "Bornholmer Straße"
            },
            {
              "nameInTerms": "Botanischer Garten"
            },
            {
              "nameInTerms": "Brandenburger Tor"
            },
            {
              "nameInTerms": "Buckower Chaussee"
            },
            {
              "nameInTerms": "Bundesplatz"
            },
            {
              "nameInTerms": "Eichborndamm"
            },
            {
              "nameInTerms": "Feuerbachstraße"
            },
            {
              "nameInTerms": "Friedenau"
            },
            {
              "nameInTerms": "Friedrichsfelde Ost"
            },
            {
              "nameInTerms": "Gehrenseestraße"
            },
            {
              "nameInTerms": "Grünbergallee"
            },
            {
              "nameInTerms": "Hackescher Markt"
            },
            {
              "nameInTerms": "Heerstraße"
            },
            {
              "nameInTerms": "Heidelberger Platz"
            },
            {
              "nameInTerms": "Hermannstraße"
            },
            {
              "nameInTerms": "Hirschgarten"
            },
            {
              "nameInTerms": "Hohenschönhausen"
            },
            {
              "nameInTerms": "Hohenzollerndamm"
            },
            {
              "nameInTerms": "Humboldthain"
            },
            {
              "nameInTerms": "Innsbrucker Platz"
            },
            {
              "nameInTerms": "Jannowitzbrücke"
            },
            {
              "nameInTerms": "(Kolonnenstraße)"
            },
            {
              "nameInTerms": "Jungfernheide"
            },
            {
              "nameInTerms": "Karl-Bonhoeffer-Nervenklinik"
            },
            {
              "nameInTerms": "Köllnische Heide"
            },
            {
              "nameInTerms": "Landsberger Allee"
            },
            {
              "nameInTerms": "Lankwitz"
            },
            {
              "nameInTerms": "Lichtenrade"
            },
            {
              "nameInTerms": "Lichterfelde Süd"
            },
            {
              "nameInTerms": "Mehrower Allee"
            },
            {
              "nameInTerms": "Messe Nord/ICC (Witzleben)"
            },
            {
              "nameInTerms": "Messe Süd (Eichkamp)"
            },
            {
              "nameInTerms": "Mexikoplatz"
            },
            {
              "nameInTerms": "Nikolassee"
            },
            {
              "nameInTerms": "Nöldnerplatz"
            },
            {
              "nameInTerms": "Oberspree"
            },
            {
              "nameInTerms": "Olympiastadion"
            },
            {
              "nameInTerms": "Oranienburger Straße"
            },
            {
              "nameInTerms": "Osdorfer Straße"
            },
            {
              "nameInTerms": "Ostkreuz"
            },
            {
              "nameInTerms": "Pankow-Heinersdorf"
            },
            {
              "nameInTerms": "Pichelsberg"
            },
            {
              "nameInTerms": "Plänterwald"
            },
            {
              "nameInTerms": "Poelchaustraße"
            },
            {
              "nameInTerms": "Potsdamer Platz"
            },
            {
              "nameInTerms": "Prenzlauer Allee"
            },
            {
              "nameInTerms": "Priesterweg"
            },
            {
              "nameInTerms": "Rahnsdorf"
            },
            {
              "nameInTerms": "Raoul-Wallenberg-Straße"
            },
            {
              "nameInTerms": "Rathaus Steglitz"
            },
            {
              "nameInTerms": "Savignyplatz"
            },
            {
              "nameInTerms": "Schichauweg"
            },
            {
              "nameInTerms": "Schöneberg"
            },
            {
              "nameInTerms": "Schönhauser Allee"
            },
            {
              "nameInTerms": "Schulzendorf (b. Tegel)"
            },
            {
              "nameInTerms": "Sonnenallee"
            },
            {
              "nameInTerms": "Springpfuhl"
            },
            {
              "nameInTerms": "Storkower Straße"
            },
            {
              "nameInTerms": "Stresow"
            },
            {
              "nameInTerms": "Südende"
            },
            {
              "nameInTerms": "Sundgauer Straße"
            },
            {
              "nameInTerms": "Tiergarten"
            },
            {
              "nameInTerms": "Treptower Park"
            },
            {
              "nameInTerms": "Waidmannslust"
            },
            {
              "nameInTerms": "Warschauer Straße"
            },
            {
              "nameInTerms": "Wartenberg"
            },
            {
              "nameInTerms": "Wedding"
            },
            {
              "nameInTerms": "Westend"
            },
            {
              "nameInTerms": "Westhafen"
            },
            {
              "nameInTerms": "Westkreuz"
            },
            {
              "nameInTerms": "Wilhelmshagen"
            },
            {
              "nameInTerms": "Wittenau (Wilhelmsr. Damm)"
            },
            {
              "nameInTerms": "Wollankstraße"
            },
            {
              "nameInTerms": "Wuhletal"
            },
            {
              "nameInTerms": "Wuhlheide"
            },
            {
              "nameInTerms": "Yorckstraße"
            },
            {
              "nameInTerms": "Yorckstraße (Großg.straße)"
            }
          ],
          "note": "AB＝柏林市區（A 區是市中心含 S-Bahn 環線、B 區從環線外到市界）。站清單取自 VBB 官方「Alle Zielorte」目錄裡票價區為 Berlin A／B 的車站與地名；這份目錄不是全部站牌，所以不在清單上的站判斷不了",
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bz",
            "quote": "Fare zone Berlin A includes the city center of Berlin, including the S-Bahn-Ring."
          },
          {
            "sourceId": "bz",
            "quote": "Fare zone Berlin B begins outside the S-Bahn ring and reaches to the city limits."
          },
          {
            "sourceId": "bz",
            "quote": "Tariff zone C: Berlin surroundings (approx. 15 km around the state of Berlin) including the city of Potsdam and BER airport"
          },
          {
            "sourceId": "bz",
            "quote": "Basically, you can use all BVG transportation and the S-Bahn with your ticket."
          },
          {
            "sourceId": "bv",
            "quote": "Name;Landkreis;Stadt-Tarifbereich;Wabennummer"
          },
          {
            "sourceId": "bv",
            "quote": "Berlin Hauptbahnhof;B;B-A;5555"
          },
          {
            "sourceId": "bv",
            "quote": "Berlin-Spandau;B;B-B;5656"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Potsdam",
        "kind": "not_covered",
        "note": "AB 版不含 C 區（波茨坦、BER 機場）；官網寫 AB 票不能另外加買 C 區連結票",
        "evidence": [
          {
            "sourceId": "wc",
            "quote": "The ABC fare zone covers not only the city of Berlin but also Potsdam and Airport Berlin Brandenburg (BER)."
          },
          {
            "sourceId": "wc",
            "quote": "Can I buy a connecting ticket for fare zone C in addition to my Berlin WelcomeCard AB? Unfortunately not."
          }
        ]
      },
      {
        "nameInTerms": "Airport Berlin Brandenburg (BER)",
        "kind": "not_covered",
        "note": "機場在 C 區，AB 版不含",
        "evidence": [
          {
            "sourceId": "wc",
            "quote": "The Airport is in fare zone C"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "不能取消、不能退款",
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "The tickets can neither be cancelled or refunded."
        }
      ]
    },
    "note": "「72 hrs」與「valid for three consecutive days」兩種說法並存，這裡填 72 小時（跟經典版 72 小時同一組）；網路票從所選日期與時間開始算。價格是 Tariff area AB（柏林市區）。同一頁另有 ABC 區（含波茨坦與 BER 機場）以及 72 小時、6 天的「不含交通」版，這張沒讀。經典版只有折扣（官網寫 25%～50%，170 家以上），沒有免費入場；折扣夥伴要每次先出示卡。一位成人票可帶不限人數 6 歲以下兒童、最多 3 位 6～14 歲兒童免費搭車，15 歲起要自己買票。沒有團體票、沒有身分折扣。另有 BASIC 版（已有交通票的人用，只含折扣）沒讀。博物館島版 = 經典版 72 小時加博物館島 6 處免費入場（Alte Nationalgalerie、Altes Museum、Bode-Museum、Neues Museum、PETRI Berlin、Pergamonmuseum 的 Das Panorama）；Pergamonmuseum 本館不在這份清單裡。",
    "evidence": [
      {
        "sourceId": "wc",
        "quote": "Discounts from 25% up to 50% at more than 170 attractions."
      },
      {
        "sourceId": "wc",
        "quote": "Is there a group ticket? No, the Berlin WelcomeCard is valid for one adult."
      },
      {
        "sourceId": "wc",
        "quote": "Do you offer discounts for some users? Unfortunately not."
      },
      {
        "sourceId": "wc",
        "quote": "up to 3 children from age 6 up to and including 14 years old"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "berlin-welcomecard.de",
      "url": "https://www.berlin-welcomecard.de/en/berlin-welcomecard-visitberlin",
      "note": "線上票或自己印的票（print@home），不用另外驗證",
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Online: berlin-welcomecard.de"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Berlin Tourist Info Centres",
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "Berlin Tourist Info Centres"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "public transport ticket machines (BVG and S-Bahn Berlin)",
      "note": "實體票第一次搭車前要在驗票機打票（只打一次）",
      "evidence": [
        {
          "sourceId": "wc",
          "quote": "public transport ticket machines (BVG and S-Bahn Berlin)"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Berlin WelcomeCard（Classic、Museum Island）｜visitBerlin",
    "source_url": "https://www.berlin-welcomecard.de/en/berlin-welcomecard-visitberlin",
    "fetched_at": "2027-01-01T09:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "wc",
      "tier": "terms",
      "name": "Berlin WelcomeCard（Classic、Museum Island）｜visitBerlin",
      "url": "https://www.berlin-welcomecard.de/en/berlin-welcomecard-visitberlin",
      "fetched_at": "2027-01-01T09:00:00Z"
    },
    {
      "id": "bz",
      "tier": "terms",
      "name": "Fare Zones｜S-Bahn Berlin；Transportation & tariff zones｜BVG",
      "url": "https://www.bvg.de/en/tourists/transportation-tariff-zones",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "bv",
      "tier": "terms",
      "name": "Alle Zielorte（Gemeinde- und Bahnhofsverzeichnis 與票價區，柏林與 C 區摘錄）｜VBB",
      "url": "https://www.vbb.de/fileadmin/user_upload/VBB/Dokumente/Tickets-Abonnements/vbb-tarif-alle-zielorte.pdf",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Berlin WelcomeCard",
  "applicableArea": {
    "cities": [
      "柏林"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。博物館島 6 館免費，加柏林 AB 區交通 72 小時。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2027-01-01T09:08:20.992Z",
    "method": "autocheck+session_read"
  }
});
