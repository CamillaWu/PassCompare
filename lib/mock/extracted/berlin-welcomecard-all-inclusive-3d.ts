import { PassSchema, type Pass } from "../../types/schema";

/**
 * Berlin WelcomeCard all inclusive 72 hrs：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ber_wc_ai_3d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ber_wc_ai_3d-2026-12-11T13-19-37；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const BERLIN_WELCOMECARD_AI_3D: Pass = PassSchema.parse({
  "id": "pass_ATT_BER_WCAI3",
  "name": "72 小時",
  "category": "attraction",
  "price": 119,
  "validity": {
    "type": "continuous_hours",
    "hours": 72
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Deutschlandmuseum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Deutschlandmuseum"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Olympiastadion Berlin Visitor Center",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Olympiastadion Berlin Visitor Center"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Alte Nationalgalerie",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Alte Nationalgalerie"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "asisi Panorama THE WALL",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "asisi Panorama THE WALL"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Barberini Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Barberini Museum"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Berlin City Circle Sightseeing",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "含 1 日 Hop-on Hop-off 巴士（原文 Incl. 1 day Hop-on Hop-off bus tour）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Berlin City Circle Sightseeing"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        },
        {
          "sourceId": "ai",
          "quote": "Incl. 1 day Hop-on Hop-off bus tour"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Berlin Television Tower (Fernsehturm)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Berlin Television Tower (Fernsehturm)"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "C/O Berlin",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "C/O Berlin"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "City Sightseeing Potsdam",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "City Sightseeing Potsdam"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Computerspielemuseum (Computer Games Museum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Computerspielemuseum (Computer Games Museum)"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "DDR Museum (GDR Museum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "DDR Museum (GDR Museum)"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Deutsches Historisches Museum (German History Museum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Deutsches Historisches Museum (German History Museum)"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Gärten der Welt (Gardens of the World)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Gärten der Welt (Gardens of the World)"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Gemäldegalerie",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Gemäldegalerie"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "German Spy Museum (Deutsches Spionagemuseum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "German Spy Museum (Deutsches Spionagemuseum)"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hamburger Bahnhof",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Hamburger Bahnhof"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hitler - how could it happen",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Hitler - how could it happen"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum für Naturkunde Berlin (Museum of Natural History)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Museum für Naturkunde Berlin (Museum of Natural History)"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Photography",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Museum of Photography"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Neue Nationalgalerie",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Neue Nationalgalerie"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Neues Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Neues Museum"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nextbike bike sharing",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Nextbike bike sharing"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Original Berlin Walks",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Original Berlin Walks"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pergamonmuseum. Das Panorama",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Pergamonmuseum. Das Panorama"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stasimuseum Berlin",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Stasimuseum Berlin"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stern und Kreisschiffahrt",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "Stern und Kreisschiffahrt"
        },
        {
          "sourceId": "ai",
          "quote": "You can only visit each of the attractions once during the period your card is valid."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "BVG"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ai",
            "quote": "Bus, S-Bahn, U-Bahn, tram and the BVG ferries are all at your disposal"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Deutsche Bahn"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "FEX (Airport Express)"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ai",
            "quote": "You can use the FEX (Airport Express) train operated by Deutsche Bahn with the Berlin WelcomeCard all inclusive with public transport pass."
          }
        ]
      },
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
            },
            {
              "nameInTerms": "Ahrensdorf b. Ludwigsfelde"
            },
            {
              "nameInTerms": "Ahrensfelde"
            },
            {
              "nameInTerms": "Ahrensfelde Friedhof"
            },
            {
              "nameInTerms": "Ahrensfelde Nord"
            },
            {
              "nameInTerms": "Albertshof"
            },
            {
              "nameInTerms": "Altbuchhorst"
            },
            {
              "nameInTerms": "Altlandsberg"
            },
            {
              "nameInTerms": "Altlandsberg Nord"
            },
            {
              "nameInTerms": "Alt-Schulzendorf"
            },
            {
              "nameInTerms": "AIRPORT BER"
            },
            {
              "nameInTerms": "Babelsberg"
            },
            {
              "nameInTerms": "Babelsberg Nord"
            },
            {
              "nameInTerms": "Babelsberg Süd"
            },
            {
              "nameInTerms": "Bärenklau"
            },
            {
              "nameInTerms": "Basdorf"
            },
            {
              "nameInTerms": "BER Terminal 1-2"
            },
            {
              "nameInTerms": "Bergfelde (OHV)"
            },
            {
              "nameInTerms": "Bergfelde"
            },
            {
              "nameInTerms": "Bergheide"
            },
            {
              "nameInTerms": "Bergholz"
            },
            {
              "nameInTerms": "Bergholz-Rehbrücke*"
            },
            {
              "nameInTerms": "Berlin Schönefeld Flughafen"
            },
            {
              "nameInTerms": "Berlin Brandenburg Flughafen"
            },
            {
              "nameInTerms": "Berliner Vorstadt"
            },
            {
              "nameInTerms": "Bernau"
            },
            {
              "nameInTerms": "Bernau (b Berlin)"
            },
            {
              "nameInTerms": "Bernau-Friedenstal"
            },
            {
              "nameInTerms": "Bernöwe"
            },
            {
              "nameInTerms": "Birkengrund"
            },
            {
              "nameInTerms": "Birkenhain"
            },
            {
              "nameInTerms": "Birkenhöhe"
            },
            {
              "nameInTerms": "Birkenstein"
            },
            {
              "nameInTerms": "Birkenwerder (OHV)"
            },
            {
              "nameInTerms": "Birkenwerder (b Berlin)"
            },
            {
              "nameInTerms": "Birkholz"
            },
            {
              "nameInTerms": "Birkholzaue"
            },
            {
              "nameInTerms": "Blankenfelde"
            },
            {
              "nameInTerms": "Blankenfelde (Kr. Teltow-Fl.)"
            },
            {
              "nameInTerms": "Blumberg"
            },
            {
              "nameInTerms": "Blumberg-Rehhahn"
            },
            {
              "nameInTerms": "Blumberg (b. Berlin)"
            },
            {
              "nameInTerms": "Boddinsfelde"
            },
            {
              "nameInTerms": "Borgsdorf"
            },
            {
              "nameInTerms": "Börnicke"
            },
            {
              "nameInTerms": "Bornim"
            },
            {
              "nameInTerms": "Bornstedt"
            },
            {
              "nameInTerms": "Bötzow"
            },
            {
              "nameInTerms": "Brandenburger Vorstadt"
            },
            {
              "nameInTerms": "Bredow"
            },
            {
              "nameInTerms": "Bredow-Vorwerk"
            },
            {
              "nameInTerms": "Brieselang"
            },
            {
              "nameInTerms": "Bruchmühle"
            },
            {
              "nameInTerms": "Brusendorf"
            },
            {
              "nameInTerms": "Buchholz"
            },
            {
              "nameInTerms": "Buchhorst"
            },
            {
              "nameInTerms": "Buchow-Karpzow"
            },
            {
              "nameInTerms": "Burig"
            },
            {
              "nameInTerms": "Business Park"
            },
            {
              "nameInTerms": "Caputh"
            },
            {
              "nameInTerms": "Caputh Schwielowsee"
            },
            {
              "nameInTerms": "Caputh-Geltow"
            },
            {
              "nameInTerms": "Dahlewitz"
            },
            {
              "nameInTerms": "Dahlwitz-Hoppegarten"
            },
            {
              "nameInTerms": "Dallgow-Döberitz"
            },
            {
              "nameInTerms": "Dammsmühle"
            },
            {
              "nameInTerms": "Danewitz"
            },
            {
              "nameInTerms": "Deutsch Wusterhausen"
            },
            {
              "nameInTerms": "Diedersdorf"
            },
            {
              "nameInTerms": "Diepensee"
            },
            {
              "nameInTerms": "Dreilinden"
            },
            {
              "nameInTerms": "Dyrotz"
            },
            {
              "nameInTerms": "Dyrotz-Luch"
            },
            {
              "nameInTerms": "Eggersdorf"
            },
            {
              "nameInTerms": "Eiche"
            },
            {
              "nameInTerms": "Eichstädt"
            },
            {
              "nameInTerms": "Eichwalde"
            },
            {
              "nameInTerms": "Eichwerder"
            },
            {
              "nameInTerms": "Elisenau"
            },
            {
              "nameInTerms": "Elstal"
            },
            {
              "nameInTerms": "Erkner"
            },
            {
              "nameInTerms": "Fahlhorst"
            },
            {
              "nameInTerms": "Fahrland"
            },
            {
              "nameInTerms": "Falkenhagen"
            },
            {
              "nameInTerms": "Falkenrehde"
            },
            {
              "nameInTerms": "Falkensee"
            },
            {
              "nameInTerms": "Fangschleuse"
            },
            {
              "nameInTerms": "Feldheim"
            },
            {
              "nameInTerms": "Ferch"
            },
            {
              "nameInTerms": "Ferch-Lienewitz"
            },
            {
              "nameInTerms": "Finkenkrug"
            },
            {
              "nameInTerms": "Flottstelle Caputh"
            },
            {
              "nameInTerms": "Flughafen BER",
              "aliases": [
                "BER Airport",
                "Berlin Brandenburg Airport",
                "Flughafen Berlin Brandenburg"
              ]
            },
            {
              "nameInTerms": "Flughafen Berlin-Brandenburg"
            },
            {
              "nameInTerms": "Forst Potsdam Süd"
            },
            {
              "nameInTerms": "Fredersdorf (b Berlin)"
            },
            {
              "nameInTerms": "Fredersdorf-Nord"
            },
            {
              "nameInTerms": "Fredersdorf-Vogelsdorf"
            },
            {
              "nameInTerms": "Friedenstal"
            },
            {
              "nameInTerms": "Friedenthal"
            },
            {
              "nameInTerms": "Friederikenhof"
            },
            {
              "nameInTerms": "Gartenstadt"
            },
            {
              "nameInTerms": "Geltow"
            },
            {
              "nameInTerms": "Genshagen"
            },
            {
              "nameInTerms": "Germendorf"
            },
            {
              "nameInTerms": "Gielsdorf"
            },
            {
              "nameInTerms": "Glasow"
            },
            {
              "nameInTerms": "Glienick"
            },
            {
              "nameInTerms": "Glienicke / Nordbahn"
            },
            {
              "nameInTerms": "Golm"
            },
            {
              "nameInTerms": "Gorinsee"
            },
            {
              "nameInTerms": "Gosen"
            },
            {
              "nameInTerms": "Griebnitzsee"
            },
            {
              "nameInTerms": "Gröben"
            },
            {
              "nameInTerms": "Groß Glienicke"
            },
            {
              "nameInTerms": "Groß Kienitz"
            },
            {
              "nameInTerms": "Groß Machnow"
            },
            {
              "nameInTerms": "Groß Schulzendorf"
            },
            {
              "nameInTerms": "Großbeeren"
            },
            {
              "nameInTerms": "Großbeuthen"
            },
            {
              "nameInTerms": "Groß-Stückenfeld"
            },
            {
              "nameInTerms": "Großziethen"
            },
            {
              "nameInTerms": "Grube"
            },
            {
              "nameInTerms": "Grünefeld"
            },
            {
              "nameInTerms": "Grünheide (Mark)"
            },
            {
              "nameInTerms": "Güterfelde"
            },
            {
              "nameInTerms": "Hegermühle"
            },
            {
              "nameInTerms": "Heinersdorf"
            },
            {
              "nameInTerms": "Heinrich-Heine-Ring"
            },
            {
              "nameInTerms": "Hennickendorf"
            },
            {
              "nameInTerms": "Hennigsdorf"
            },
            {
              "nameInTerms": "Hennigsdorf (b Berlin)"
            },
            {
              "nameInTerms": "Herzfelde"
            },
            {
              "nameInTerms": "Hobrechtsfelde"
            },
            {
              "nameInTerms": "Hohen Neuendorf"
            },
            {
              "nameInTerms": "Hohen Neuendorf (b Berlin)"
            },
            {
              "nameInTerms": "Hohen Neuendorf West"
            },
            {
              "nameInTerms": "Hohenbinde"
            },
            {
              "nameInTerms": "Hönow"
            },
            {
              "nameInTerms": "Hoppegarten (Mark)"
            },
            {
              "nameInTerms": "Hoppenrade"
            },
            {
              "nameInTerms": "Industriegelände"
            },
            {
              "nameInTerms": "Jägervorstadt"
            },
            {
              "nameInTerms": "Jühnsdorf"
            },
            {
              "nameInTerms": "Jütchendorf"
            },
            {
              "nameInTerms": "Kablow"
            },
            {
              "nameInTerms": "Kablow-Ziegelei"
            },
            {
              "nameInTerms": "Karlshof"
            },
            {
              "nameInTerms": "Kartzow"
            },
            {
              "nameInTerms": "Karutzhöhe"
            },
            {
              "nameInTerms": "Kerzendorf"
            },
            {
              "nameInTerms": "Kiekebusch"
            },
            {
              "nameInTerms": "Kienwerder"
            },
            {
              "nameInTerms": "Kirchsteigfeld"
            },
            {
              "nameInTerms": "Klarahöh"
            },
            {
              "nameInTerms": "Klärwerk"
            },
            {
              "nameInTerms": "Klein Glienicke"
            },
            {
              "nameInTerms": "Klein Kienitz"
            },
            {
              "nameInTerms": "Kleinbeeren"
            },
            {
              "nameInTerms": "Kleinbeuthen"
            },
            {
              "nameInTerms": "Kleinmachnow"
            },
            {
              "nameInTerms": "Kleinziethen"
            },
            {
              "nameInTerms": "Kolonie Briese"
            },
            {
              "nameInTerms": "Königs Wusterhausen"
            },
            {
              "nameInTerms": "Körbiskrug"
            },
            {
              "nameInTerms": "Krampnitz"
            },
            {
              "nameInTerms": "Krummensee"
            },
            {
              "nameInTerms": "Kuhfort"
            },
            {
              "nameInTerms": "Ladeburg"
            },
            {
              "nameInTerms": "Langerwisch"
            },
            {
              "nameInTerms": "Leegebruch"
            },
            {
              "nameInTerms": "Leest"
            },
            {
              "nameInTerms": "Lehnitz"
            },
            {
              "nameInTerms": "Lindenberg"
            },
            {
              "nameInTerms": "Lindow"
            },
            {
              "nameInTerms": "Lobetal"
            },
            {
              "nameInTerms": "Löhme"
            },
            {
              "nameInTerms": "Löwenbruch"
            },
            {
              "nameInTerms": "Ludwigsfelde"
            },
            {
              "nameInTerms": "Ludwigsfelde-Struveshof"
            },
            {
              "nameInTerms": "Mahlow"
            },
            {
              "nameInTerms": "Marggraffshof"
            },
            {
              "nameInTerms": "Marquardt"
            },
            {
              "nameInTerms": "Marwitz"
            },
            {
              "nameInTerms": "Mehrow"
            },
            {
              "nameInTerms": "Michendorf"
            },
            {
              "nameInTerms": "Miersdorf"
            },
            {
              "nameInTerms": "Miersdorfer Werder"
            },
            {
              "nameInTerms": "Mietgendorf"
            },
            {
              "nameInTerms": "Mittenwalde"
            },
            {
              "nameInTerms": "Mönchmühle"
            },
            {
              "nameInTerms": "Mühlenbeck"
            },
            {
              "nameInTerms": "Mühlenbeck-Mönchmühle"
            },
            {
              "nameInTerms": "Münchehofe b. Bln-Hoppegarten"
            },
            {
              "nameInTerms": "Nauener Vorstadt"
            },
            {
              "nameInTerms": "Nedlitz"
            },
            {
              "nameInTerms": "Neu Fahrland"
            },
            {
              "nameInTerms": "Neu Falkenrehde"
            },
            {
              "nameInTerms": "Neu Töplitz"
            },
            {
              "nameInTerms": "Neu Zittau"
            },
            {
              "nameInTerms": "Neubeeren"
            },
            {
              "nameInTerms": "Neue Mühle"
            },
            {
              "nameInTerms": "Neuenhagen b. Berlin"
            },
            {
              "nameInTerms": "Neu-Lindenberg"
            },
            {
              "nameInTerms": "Neuseddin"
            },
            {
              "nameInTerms": "Neuseeland"
            },
            {
              "nameInTerms": "Neu-Vehlefanz"
            },
            {
              "nameInTerms": "Nieder Neuendorf"
            },
            {
              "nameInTerms": "Niederhof"
            },
            {
              "nameInTerms": "Niederlehme"
            },
            {
              "nameInTerms": "Nördliche Innenstadt"
            },
            {
              "nameInTerms": "Nudow"
            },
            {
              "nameInTerms": "Oranienburg"
            },
            {
              "nameInTerms": "Oranienburg-Neustadt"
            },
            {
              "nameInTerms": "Osdorf"
            },
            {
              "nameInTerms": "Paaren"
            },
            {
              "nameInTerms": "Paaren im Glien"
            },
            {
              "nameInTerms": "Papenberge"
            },
            {
              "nameInTerms": "Pausin"
            },
            {
              "nameInTerms": "Perwenitz"
            },
            {
              "nameInTerms": "Petermann"
            },
            {
              "nameInTerms": "Petershagen"
            },
            {
              "nameInTerms": "Petershagen Nord"
            },
            {
              "nameInTerms": "Petzow"
            },
            {
              "nameInTerms": "Philippsthal"
            },
            {
              "nameInTerms": "Pinnow"
            },
            {
              "nameInTerms": "Potsdam"
            },
            {
              "nameInTerms": "Potsdam Charlottenhof"
            },
            {
              "nameInTerms": "Potsdam Drewitz"
            },
            {
              "nameInTerms": "Potsdam Griebnitzsee"
            },
            {
              "nameInTerms": "Potsdam Eiche"
            },
            {
              "nameInTerms": "Potsdam Hbf",
              "aliases": [
                "Potsdam Hauptbahnhof"
              ]
            },
            {
              "nameInTerms": "Potsdam Medienst. Babelsberg"
            },
            {
              "nameInTerms": "Potsdam Park Sanssouci"
            },
            {
              "nameInTerms": "Potsdam Pirschheide"
            },
            {
              "nameInTerms": "Potsdam Rehbrücke"
            },
            {
              "nameInTerms": "Potsdam West"
            },
            {
              "nameInTerms": "Potsdam-Rehbrücke"
            },
            {
              "nameInTerms": "Priort"
            },
            {
              "nameInTerms": "Ragow"
            },
            {
              "nameInTerms": "Rangsdorf"
            },
            {
              "nameInTerms": "Röntgental"
            },
            {
              "nameInTerms": "Rotberg"
            },
            {
              "nameInTerms": "Rüdersdorf b. Berlin"
            },
            {
              "nameInTerms": "Rüdnitz"
            },
            {
              "nameInTerms": "Ruhlsdorf"
            },
            {
              "nameInTerms": "Saarmund"
            },
            {
              "nameInTerms": "Sachsenhausen"
            },
            {
              "nameInTerms": "Sachsenhausen (Nordb)"
            },
            {
              "nameInTerms": "Sacrow"
            },
            {
              "nameInTerms": "Satzkorn"
            },
            {
              "nameInTerms": "Schenkendorf"
            },
            {
              "nameInTerms": "Schenkendorf- Krummensee"
            },
            {
              "nameInTerms": "Schenkenhorst"
            },
            {
              "nameInTerms": "Schiaß"
            },
            {
              "nameInTerms": "Schildow"
            },
            {
              "nameInTerms": "Schlaatz"
            },
            {
              "nameInTerms": "Schloßparksiedlung"
            },
            {
              "nameInTerms": "Schmachtenhagen"
            },
            {
              "nameInTerms": "Schmachtenhagen-Ost"
            },
            {
              "nameInTerms": "Schmetzdorf"
            },
            {
              "nameInTerms": "Schönefeld"
            },
            {
              "nameInTerms": "Schönefeld (bei Berl)"
            },
            {
              "nameInTerms": "Schöneiche b. Berlin"
            },
            {
              "nameInTerms": "Schönerlinde"
            },
            {
              "nameInTerms": "Schönfließ"
            },
            {
              "nameInTerms": "Schönow"
            },
            {
              "nameInTerms": "Schönwalde"
            },
            {
              "nameInTerms": "Schönwalde (Barnim)"
            },
            {
              "nameInTerms": "Schönwalde-Siedlung"
            },
            {
              "nameInTerms": "Schulzendorf"
            },
            {
              "nameInTerms": "Schwanebeck b. Bernau"
            },
            {
              "nameInTerms": "Seddin, Bahnhof"
            },
            {
              "nameInTerms": "Seeberg"
            },
            {
              "nameInTerms": "Seeberg-Siedlung"
            },
            {
              "nameInTerms": "Seeburg"
            },
            {
              "nameInTerms": "Seefeld (Mark)"
            },
            {
              "nameInTerms": "Seefeld-Löhme"
            },
            {
              "nameInTerms": "Seegefeld"
            },
            {
              "nameInTerms": "Seehof"
            },
            {
              "nameInTerms": "Selchow"
            },
            {
              "nameInTerms": "Senzig"
            },
            {
              "nameInTerms": "Siedlung am Rahmer See"
            },
            {
              "nameInTerms": "Siedlung b. Rüdnitz"
            },
            {
              "nameInTerms": "Siedlung Hubertus"
            },
            {
              "nameInTerms": "Siedlung Lindenhof"
            },
            {
              "nameInTerms": "Siedlung Waldesruh"
            },
            {
              "nameInTerms": "Siethen"
            },
            {
              "nameInTerms": "Sputendorf"
            },
            {
              "nameInTerms": "Stahnsdorf"
            },
            {
              "nameInTerms": "Steinfurt"
            },
            {
              "nameInTerms": "Stern"
            },
            {
              "nameInTerms": "Stolpe"
            },
            {
              "nameInTerms": "Stolpe-Süd"
            },
            {
              "nameInTerms": "Stolzenhagen b. Wandlitz"
            },
            {
              "nameInTerms": "Strausberg"
            },
            {
              "nameInTerms": "Strausberg Nord"
            },
            {
              "nameInTerms": "Strausberg Stadt"
            },
            {
              "nameInTerms": "Struveshof"
            },
            {
              "nameInTerms": "Südliche Innenstadt"
            },
            {
              "nameInTerms": "Summt"
            },
            {
              "nameInTerms": "Teltow"
            },
            {
              "nameInTerms": "Teltow Stadt"
            },
            {
              "nameInTerms": "Teltower Vorstadt"
            },
            {
              "nameInTerms": "Telz"
            },
            {
              "nameInTerms": "Templiner Vorstadt"
            },
            {
              "nameInTerms": "Thaerfelde"
            },
            {
              "nameInTerms": "Thyrow"
            },
            {
              "nameInTerms": "Töplitz"
            },
            {
              "nameInTerms": "Torfhaus"
            },
            {
              "nameInTerms": "Trappenfelde"
            },
            {
              "nameInTerms": "Treuenhof u. Wilhelmshof"
            },
            {
              "nameInTerms": "Uetz"
            },
            {
              "nameInTerms": "Uetz-Paaren"
            },
            {
              "nameInTerms": "Umspannwerk"
            },
            {
              "nameInTerms": "Vehlefanz"
            },
            {
              "nameInTerms": "Velten"
            },
            {
              "nameInTerms": "Velten (Mark)"
            },
            {
              "nameInTerms": "Vogelsdorf"
            },
            {
              "nameInTerms": "Vorwerk"
            },
            {
              "nameInTerms": "Waldesruh"
            },
            {
              "nameInTerms": "Waldfrieden"
            },
            {
              "nameInTerms": "Waldheim"
            },
            {
              "nameInTerms": "Waldsiedlung"
            },
            {
              "nameInTerms": "Waldstadt I"
            },
            {
              "nameInTerms": "Waldstadt II"
            },
            {
              "nameInTerms": "Waltersdorf"
            },
            {
              "nameInTerms": "Waltersdorf b. Berlin"
            },
            {
              "nameInTerms": "Wandlitz"
            },
            {
              "nameInTerms": "Wandlitzsee"
            },
            {
              "nameInTerms": "Wansdorf"
            },
            {
              "nameInTerms": "Waßmannsdorf"
            },
            {
              "nameInTerms": "Weesow"
            },
            {
              "nameInTerms": "Wegendorf"
            },
            {
              "nameInTerms": "Wensickendorf"
            },
            {
              "nameInTerms": "Werben"
            },
            {
              "nameInTerms": "Werder (Havel)"
            },
            {
              "nameInTerms": "Werneuchen"
            },
            {
              "nameInTerms": "Wernitz"
            },
            {
              "nameInTerms": "Wernsdorf"
            },
            {
              "nameInTerms": "Wesendahl"
            },
            {
              "nameInTerms": "Wietstock"
            },
            {
              "nameInTerms": "Wildau"
            },
            {
              "nameInTerms": "Wildpark"
            },
            {
              "nameInTerms": "Wildpark-West"
            },
            {
              "nameInTerms": "Wilhelmshorst"
            },
            {
              "nameInTerms": "Wilkendorf"
            },
            {
              "nameInTerms": "Willmersdorf"
            },
            {
              "nameInTerms": "Wolfslake"
            },
            {
              "nameInTerms": "Woltersdorf"
            },
            {
              "nameInTerms": "Wustermark"
            },
            {
              "nameInTerms": "Zeesen"
            },
            {
              "nameInTerms": "Zeestow"
            },
            {
              "nameInTerms": "Zepernick"
            },
            {
              "nameInTerms": "Zepernick (b Berlin)"
            },
            {
              "nameInTerms": "Zernsdorf"
            },
            {
              "nameInTerms": "Zeuthen"
            },
            {
              "nameInTerms": "Ziegenhals"
            },
            {
              "nameInTerms": "Zühlsdorf"
            },
            {
              "nameInTerms": "Zühlslake"
            }
          ],
          "note": "ABC＝柏林 A、B 區加 C 區（周邊約 15 公里、含波茨坦與 BER 機場）。站清單取自 VBB 官方「Alle Zielorte」目錄裡票價區為 Berlin A／B／C 的車站與地名；這份目錄不是全部站牌，所以不在清單上的站判斷不了",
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
            "quote": "Flughafen BER;LDS;B-C;5957"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "票綁定姓名，只有登記的持有人能用，要帶有效證件；15 歲以上要買成人票，3～14 歲買兒童票"
    },
    "note": "價格是成人票、含 ABC 區交通；兒童票（3～14 歲）另有價格，沒讀。同一頁的比較表另有「不含交通」版（72 小時、6 天可選），沒讀。每個免費景點效期內限一次，重複入場不行。含 1 天 Hop-on Hop-off 巴士。到景點要出示卡掃描、才會拿到入場券，許多景點有優先入場。48／72 小時版購買時要選開始的日期與時間，4～6 天版從所選日期整個日曆日算。成人票最多可帶 3 位 14 歲以下兒童免費搭車。",
    "evidence": [
      {
        "sourceId": "ai",
        "quote": "The card is only valid for the named holder with valid ID."
      },
      {
        "sourceId": "ai",
        "quote": "You can only visit each of the attractions once during the period your card is valid."
      },
      {
        "sourceId": "ai",
        "quote": "Your card will be scanned on site, and if it is valid you will be given an entrance ticket."
      },
      {
        "sourceId": "ai",
        "quote": "Up to three children aged 14 and under can travel free of charge with a holder of an adult WelcomeCard all inclusive including transport."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Online Shop",
      "url": "https://www.berlin-welcomecard.de/en/berlin-welcomecard-all-inclusive",
      "obtain": "digital",
      "note": "網路票或自己印 A4（Print@Home），也可匯入 Berlin WelcomeCard App",
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "You can get the Berlin WelcomeCard all inclusive in the Online Shop as an online ticket or Print@Home ticket or in the Berlin Tourist Information."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Berlin Tourist Information",
      "evidence": [
        {
          "sourceId": "ai",
          "quote": "or in the Berlin Tourist Information."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Berlin WelcomeCard all inclusive｜visitBerlin",
    "source_url": "https://www.berlin-welcomecard.de/en/berlin-welcomecard-all-inclusive",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ai",
      "tier": "terms",
      "name": "Berlin WelcomeCard all inclusive｜visitBerlin",
      "url": "https://www.berlin-welcomecard.de/en/berlin-welcomecard-all-inclusive",
      "fetched_at": "2026-12-09T00:00:00Z"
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
  "groupName": "Berlin WelcomeCard all inclusive",
  "applicableArea": {
    "cities": [
      "柏林"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。柏林 26 個景點免費（電視塔、DDR 博物館、新博物館等），加 ABC 區交通（含 BER 機場、波茨坦）72 小時。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:19:42.240Z",
    "method": "autocheck+session_read"
  }
});
