import { PassSchema, type Pass } from "../../types/schema";

/**
 * Munich Card（Zone M）5 Days：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish muc_card_5 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-muc_card_5-2026-12-11T13-19-37；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const MUNICH_CARD_5: Pass = PassSchema.parse({
  "id": "pass_TRN_MUC_MC5",
  "name": "5 日（Zone M）",
  "category": "transport",
  "price": 40.9,
  "validity": {
    "type": "calendar_days",
    "days": 5
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "Residence Museum",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Residence Museum"
        }
      ]
    },
    {
      "nameInTerms": "Nymphenburg Palace",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Nymphenburg Palace"
        }
      ]
    },
    {
      "nameInTerms": "Hop-on hop-off city tour: choice of 2 tours",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – Hop-on hop-off city tour: choice of 2 tours"
        }
      ]
    },
    {
      "nameInTerms": "Deutsches Museum Munich",
      "offer": {
        "kind": "amount",
        "value": 2.5
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€2.50 discount – Deutsches Museum Munich"
        }
      ]
    },
    {
      "nameInTerms": "Munich Christmas Market Tour",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Munich Christmas Market Tour"
        }
      ]
    },
    {
      "nameInTerms": "SEA Life",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – SEA Life"
        }
      ]
    },
    {
      "nameInTerms": "Munich Cathedral (tower ascent)",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Munich Cathedral (tower ascent)"
        }
      ]
    },
    {
      "nameInTerms": "Observation deck - Rathausturm",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Observation deck - Rathausturm"
        }
      ]
    },
    {
      "nameInTerms": "Alpine Museum",
      "offer": {
        "kind": "percent",
        "value": 33
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "33% discount – Alpine Museum"
        }
      ]
    },
    {
      "nameInTerms": "Alte Pinakothek – art museum",
      "offer": {
        "kind": "amount",
        "value": 3
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€3 discount – Alte Pinakothek – art museum"
        }
      ]
    },
    {
      "nameInTerms": "Altes Schloss Schleißheim – Old Schleißheim Palace",
      "offer": {
        "kind": "percent",
        "value": 25
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "25% discount – Altes Schloss Schleißheim – Old Schleißheim Palace"
        }
      ]
    },
    {
      "nameInTerms": "Bavaria Film Studios Tour",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – Bavaria Film Studios Tour"
        }
      ]
    },
    {
      "nameInTerms": "Bavarian National Museum",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Bavarian National Museum"
        }
      ]
    },
    {
      "nameInTerms": "Bicycle rentals (Spurwechsel)",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – Bicycle rentals (Spurwechsel)"
        }
      ]
    },
    {
      "nameInTerms": "Bike tour of Munich with Radius Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Bike tour of Munich with Radius Tours"
        }
      ]
    },
    {
      "nameInTerms": "Botanical Garden Munich-Nymphenburg",
      "offer": {
        "kind": "percent",
        "value": 27
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "27% discount – Botanical Garden Munich-Nymphenburg"
        }
      ]
    },
    {
      "nameInTerms": "Brandhorst Museum – contemporary art",
      "offer": {
        "kind": "amount",
        "value": 2
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€2 discount – Brandhorst Museum – contemporary art"
        }
      ]
    },
    {
      "nameInTerms": "Collection Schack – German art of the 19th century",
      "offer": {
        "kind": "percent",
        "value": 25
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "25% discount – Collection Schack – German art of the 19th century"
        }
      ]
    },
    {
      "nameInTerms": "Cuvilliés Theatre – the theatre of the Munich Residence",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Cuvilliés Theatre – the theatre of the Munich Residence"
        }
      ]
    },
    {
      "nameInTerms": "Dachau Concentration Camp Memorial Tour with Radius Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Dachau Concentration Camp Memorial Tour with Radius Tours"
        }
      ]
    },
    {
      "nameInTerms": "Day trip to Salzburg (Austria) with Radius Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Day trip to Salzburg (Austria) with Radius Tours"
        }
      ]
    },
    {
      "nameInTerms": "Deutsches Jagd- und Fischereimuseum (Hunting and Fishing Museum)",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Deutsches Jagd- und Fischereimuseum (Hunting and Fishing Museum)"
        }
      ]
    },
    {
      "nameInTerms": "Deutsches Museum – Flight Hangar Schleißheim",
      "offer": {
        "kind": "amount",
        "value": 1.5
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1.50 discount – Deutsches Museum – Flight Hangar Schleißheim"
        }
      ]
    },
    {
      "nameInTerms": "Deutsches Museum Verkehrszentrum – Transport Museum",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Deutsches Museum Verkehrszentrum – Transport Museum"
        }
      ]
    },
    {
      "nameInTerms": "Escape Game Munich",
      "offer": {
        "kind": "other",
        "text": "3 for 2（原文）"
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "3 for 2 – Escape Game Munich"
        }
      ]
    },
    {
      "nameInTerms": "FC Bayern Museum",
      "offer": {
        "kind": "amount",
        "value": 2
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€2 discount – FC Bayern Museum"
        }
      ]
    },
    {
      "nameInTerms": "Glyptothek und Staatl. Antikensammlungen – Greek and Roman sculptures collection",
      "offer": {
        "kind": "percent",
        "value": 33
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "33% discount – Glyptothek und Staatl. Antikensammlungen – Greek and Roman sculptures collection"
        }
      ]
    },
    {
      "nameInTerms": "GOP Variety Theatre",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – GOP Variety Theatre"
        }
      ]
    },
    {
      "nameInTerms": "Grünwald Castle with tower ascent and castle museum",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Grünwald Castle with tower ascent and castle museum"
        }
      ]
    },
    {
      "nameInTerms": "Guided day trip to the legendary Herrenchiemsee Palace with Radius Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Guided day trip to the legendary Herrenchiemsee Palace with Radius Tours"
        }
      ]
    },
    {
      "nameInTerms": "Hall of Fame and Bavaria statue",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Hall of Fame and Bavaria statue"
        }
      ]
    },
    {
      "nameInTerms": "Jewish Museum Munich",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Jewish Museum Munich"
        }
      ]
    },
    {
      "nameInTerms": "Kunsthalle München (Art Gallery)",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Kunsthalle München (Art Gallery)"
        }
      ]
    },
    {
      "nameInTerms": "Lustheim Palace",
      "offer": {
        "kind": "percent",
        "value": 33
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "33% discount – Lustheim Palace"
        }
      ]
    },
    {
      "nameInTerms": "Magic Bavaria – 3D Experience Museum",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – Magic Bavaria – 3D Experience Museum"
        }
      ]
    },
    {
      "nameInTerms": "Marstall Museum in Nymphenburg Palace",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Marstall Museum in Nymphenburg Palace"
        }
      ]
    },
    {
      "nameInTerms": "Munich city tour with Radius Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Munich city tour with Radius Tours"
        }
      ]
    },
    {
      "nameInTerms": "Museum Five Continents – ethnological museum",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Museum Five Continents – ethnological museum"
        }
      ]
    },
    {
      "nameInTerms": "Museum of Man and Nature (Museum Mensch und Natur)",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Museum of Man and Nature (Museum Mensch und Natur)"
        }
      ]
    },
    {
      "nameInTerms": "Museum Villa Stuck",
      "offer": {
        "kind": "amount",
        "value": 5
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€5 discount – Museum Villa Stuck"
        }
      ]
    },
    {
      "nameInTerms": "New Schleißheim Palace",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – New Schleißheim Palace"
        }
      ]
    },
    {
      "nameInTerms": "New Town Hall Munich Guided Tour",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – New Town Hall Munich Guided Tour"
        }
      ]
    },
    {
      "nameInTerms": "Nuremberg day trip with Radius Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Nuremberg day trip with Radius Tours"
        }
      ]
    },
    {
      "nameInTerms": "Official guided Old Town Tour",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Official guided Old Town Tour"
        }
      ]
    },
    {
      "nameInTerms": "Old Town Tour with Munich Walk Tours",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Old Town Tour with Munich Walk Tours"
        }
      ]
    },
    {
      "nameInTerms": "Olympic Park – Park Railway",
      "offer": {
        "kind": "percent",
        "value": 7
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "7% discount – Olympic Park – Park Railway"
        }
      ]
    },
    {
      "nameInTerms": "Park castles in Nymphenburg Palace Park",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Park castles in Nymphenburg Palace Park"
        }
      ]
    },
    {
      "nameInTerms": "Pinakothek der Moderne – art museum",
      "offer": {
        "kind": "percent",
        "value": 30
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "30% discount – Pinakothek der Moderne – art museum"
        }
      ]
    },
    {
      "nameInTerms": "Public Observatory with planetarium",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – Public Observatory with planetarium"
        }
      ]
    },
    {
      "nameInTerms": "Städtische Galerie im Lenbachhaus – Art museum in the Lenbachpalais",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Städtische Galerie im Lenbachhaus – Art museum in the Lenbachpalais"
        }
      ]
    },
    {
      "nameInTerms": "State Coin Collection",
      "offer": {
        "kind": "percent",
        "value": 33
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "33% discount – State Coin Collection"
        }
      ]
    },
    {
      "nameInTerms": "State Museum of Egyptian Art",
      "offer": {
        "kind": "amount",
        "value": 2
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€2 discount – State Museum of Egyptian Art"
        }
      ]
    },
    {
      "nameInTerms": "Sudeten German Museum",
      "offer": {
        "kind": "percent",
        "value": 30
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "30% discount – Sudeten German Museum"
        }
      ]
    },
    {
      "nameInTerms": "Treasury at Residence Museum",
      "offer": {
        "kind": "amount",
        "value": 1
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "€1 discount – Treasury at Residence Museum"
        }
      ]
    },
    {
      "nameInTerms": "Umadum – the Munich Ferris wheel",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "20% discount – Umadum – the Munich Ferris wheel"
        }
      ]
    },
    {
      "nameInTerms": "WOW Museum Munich",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – WOW Museum Munich"
        }
      ]
    },
    {
      "nameInTerms": "EatWith Food Experiences",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – EatWith Food Experiences"
        }
      ]
    },
    {
      "nameInTerms": "Hard Rock Café Munich: free ice cream sundae",
      "offer": {
        "kind": "gift",
        "text": "送：ice cream"
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "Free ice cream – Hard Rock Café Munich: free ice cream sundae"
        }
      ]
    },
    {
      "nameInTerms": "Hard Rock Cafe Munich – Rock Shop",
      "offer": {
        "kind": "gift",
        "text": "送：gift"
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "Free gift – Hard Rock Cafe Munich – Rock Shop"
        }
      ]
    },
    {
      "nameInTerms": "Luggage Storage – Radical Storage",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – Luggage Storage – Radical Storage"
        }
      ]
    },
    {
      "nameInTerms": "Restaurant Deutsche Eiche",
      "offer": {
        "kind": "gift",
        "text": "送：dessert"
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "Free dessert – Restaurant Deutsche Eiche"
        }
      ]
    },
    {
      "nameInTerms": "Schuhbeck's tea shop and Schuhbeck's spices in Munich",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "10% discount – Schuhbeck's tea shop and Schuhbeck's spices in Munich"
        }
      ]
    },
    {
      "nameInTerms": "Souvenir shop of the Bavarian castles",
      "offer": {
        "kind": "percent",
        "value": 5
      },
      "evidence": [
        {
          "sourceId": "mc",
          "quote": "5% discount – Souvenir shop of the Bavarian castles"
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
              "nameInTerms": "Karlsplatz (Stachus)"
            },
            {
              "nameInTerms": "Marienplatz"
            },
            {
              "nameInTerms": "Isartor"
            },
            {
              "nameInTerms": "Rosenheimer Platz"
            },
            {
              "nameInTerms": "Ostbahnhof",
              "aliases": [
                "München Ost",
                "München Ostbahnhof"
              ]
            },
            {
              "nameInTerms": "Hauptbahnhof (S, U, Bus, Tram)",
              "aliases": [
                "Hauptbahnhof",
                "München Hauptbahnhof"
              ]
            },
            {
              "nameInTerms": "Hackerbrücke"
            },
            {
              "nameInTerms": "Donnersbergerbrücke"
            },
            {
              "nameInTerms": "Laim"
            },
            {
              "nameInTerms": "Leonrodplatz"
            },
            {
              "nameInTerms": "Hochschule München (Lothstr.)"
            },
            {
              "nameInTerms": "Sandstraße"
            },
            {
              "nameInTerms": "Karlstraße"
            },
            {
              "nameInTerms": "Lenbachplatz"
            },
            {
              "nameInTerms": "Nationaltheater"
            },
            {
              "nameInTerms": "Kammerspiele"
            },
            {
              "nameInTerms": "Maxmonument"
            },
            {
              "nameInTerms": "Marienplatz (Theatinerstraße)"
            },
            {
              "nameInTerms": "Maximilianeum"
            },
            {
              "nameInTerms": "Flurstraße"
            },
            {
              "nameInTerms": "Grillparzerstraße"
            },
            {
              "nameInTerms": "Alter Messeplatz"
            },
            {
              "nameInTerms": "Isartor/Zweibrückenstraße"
            },
            {
              "nameInTerms": "Ridlerstraße"
            },
            {
              "nameInTerms": "Landshuter Allee"
            },
            {
              "nameInTerms": "Poccistraße"
            },
            {
              "nameInTerms": "Hirschgarten"
            },
            {
              "nameInTerms": "Hochschule München"
            },
            {
              "nameInTerms": "Nordbad"
            },
            {
              "nameInTerms": "Görresstraße"
            },
            {
              "nameInTerms": "Georgenstraße"
            },
            {
              "nameInTerms": "Müllerstraße"
            },
            {
              "nameInTerms": "Goetheplatz"
            },
            {
              "nameInTerms": "Eduard-Schmid-Straße"
            },
            {
              "nameInTerms": "Mariahilfplatz"
            },
            {
              "nameInTerms": "Kurfürstenplatz"
            },
            {
              "nameInTerms": "Winzererstraße"
            },
            {
              "nameInTerms": "Infanteriestraße Süd"
            },
            {
              "nameInTerms": "Haidenauplatz"
            },
            {
              "nameInTerms": "Elisabethplatz"
            },
            {
              "nameInTerms": "Nordendstraße"
            },
            {
              "nameInTerms": "Schellingstraße"
            },
            {
              "nameInTerms": "Sendlinger Tor"
            },
            {
              "nameInTerms": "Pinakotheken"
            },
            {
              "nameInTerms": "Karolinenplatz"
            },
            {
              "nameInTerms": "Ottostraße"
            },
            {
              "nameInTerms": "Donnersbergerstraße"
            },
            {
              "nameInTerms": "Hermann-Lingg-Straße"
            },
            {
              "nameInTerms": "Georg-Hirth-Platz"
            },
            {
              "nameInTerms": "Beethovenplatz"
            },
            {
              "nameInTerms": "Kapuzinerplatz/ Arbeitsagentur"
            },
            {
              "nameInTerms": "Kapuzinerstraße"
            },
            {
              "nameInTerms": "Odeonsplatz"
            },
            {
              "nameInTerms": "Baldeplatz"
            },
            {
              "nameInTerms": "Claude-Lorrain-Straße"
            },
            {
              "nameInTerms": "Humboldtstraße"
            },
            {
              "nameInTerms": "Barthstraße"
            },
            {
              "nameInTerms": "Trappentreustraße"
            },
            {
              "nameInTerms": "Schrenkstraße"
            },
            {
              "nameInTerms": "Holzapfelstraße"
            },
            {
              "nameInTerms": "Reichenbachplatz"
            },
            {
              "nameInTerms": "Deutsches Museum"
            },
            {
              "nameInTerms": "Universität"
            },
            {
              "nameInTerms": "Am Gasteig"
            },
            {
              "nameInTerms": "Wiener Platz"
            },
            {
              "nameInTerms": "Friedensengel/Villa Stuck"
            },
            {
              "nameInTerms": "Holbeinstraße"
            },
            {
              "nameInTerms": "Sternwartstraße"
            },
            {
              "nameInTerms": "Herkomerplatz"
            },
            {
              "nameInTerms": "Mauerkircherstraße"
            },
            {
              "nameInTerms": "Tivolistraße"
            },
            {
              "nameInTerms": "Paradiesstraße"
            },
            {
              "nameInTerms": "Giselastraße"
            },
            {
              "nameInTerms": "Nationalmuseum/Haus der Kunst"
            },
            {
              "nameInTerms": "Astallerstraße"
            },
            {
              "nameInTerms": "Tumblingerstraße"
            },
            {
              "nameInTerms": "Mariannenplatz"
            },
            {
              "nameInTerms": "Kazmairstraße"
            },
            {
              "nameInTerms": "Maxvorstadt/Samml. Brandhorst"
            },
            {
              "nameInTerms": "Bergmannstraße"
            },
            {
              "nameInTerms": "Wörthstraße"
            },
            {
              "nameInTerms": "Orleansstraße"
            },
            {
              "nameInTerms": "Holzkirchner Bahnhof"
            },
            {
              "nameInTerms": "Bundesfinanzhof"
            },
            {
              "nameInTerms": "Kustermannpark"
            },
            {
              "nameInTerms": "Tal"
            },
            {
              "nameInTerms": "Technische Universität"
            },
            {
              "nameInTerms": "Klenzestraße"
            },
            {
              "nameInTerms": "Amalienstraße"
            },
            {
              "nameInTerms": "Seidlstraße"
            },
            {
              "nameInTerms": "München Hbf",
              "aliases": [
                "München Hauptbahnhof",
                "Munich Hbf",
                "Munich Central Station"
              ]
            },
            {
              "nameInTerms": "Hans-Fischer-Straße"
            },
            {
              "nameInTerms": "Gollierplatz"
            },
            {
              "nameInTerms": "Schlörstraße"
            },
            {
              "nameInTerms": "Albrechtstraße"
            },
            {
              "nameInTerms": "Fasaneriestraße"
            },
            {
              "nameInTerms": "Infanteriestraße"
            },
            {
              "nameInTerms": "Barbarastraße"
            },
            {
              "nameInTerms": "Hohenzollernstraße"
            },
            {
              "nameInTerms": "Friedrichstraße"
            },
            {
              "nameInTerms": "Königsplatz"
            },
            {
              "nameInTerms": "Regerplatz"
            },
            {
              "nameInTerms": "Viktualienmarkt"
            },
            {
              "nameInTerms": "Blumenstraße"
            },
            {
              "nameInTerms": "Gärtnerplatztheater"
            },
            {
              "nameInTerms": "Baaderstraße"
            },
            {
              "nameInTerms": "Schweigerstraße"
            },
            {
              "nameInTerms": "Taubenstraße"
            },
            {
              "nameInTerms": "Kirchenstraße"
            },
            {
              "nameInTerms": "Boschbrücke"
            },
            {
              "nameInTerms": "Theresienstraße"
            },
            {
              "nameInTerms": "Reitmorstraße/Sammlung Schack"
            },
            {
              "nameInTerms": "Ludwigsbrücke"
            },
            {
              "nameInTerms": "Königinstraße"
            },
            {
              "nameInTerms": "Von-der-Tann-Straße"
            },
            {
              "nameInTerms": "Türkenstraße"
            },
            {
              "nameInTerms": "Arcisstraße"
            },
            {
              "nameInTerms": "Luisenstraße"
            },
            {
              "nameInTerms": "Augustenstraße"
            },
            {
              "nameInTerms": "Roecklplatz"
            },
            {
              "nameInTerms": "Josephsplatz"
            },
            {
              "nameInTerms": "St.-Jakobs-Platz"
            },
            {
              "nameInTerms": "Hirschauer Straße"
            },
            {
              "nameInTerms": "Galileiplatz"
            },
            {
              "nameInTerms": "Wehrlestraße"
            },
            {
              "nameInTerms": "Chinesischer Turm"
            },
            {
              "nameInTerms": "Thiemestraße"
            },
            {
              "nameInTerms": "Am Tucherpark"
            },
            {
              "nameInTerms": "Schwester-Eubulina-Platz"
            },
            {
              "nameInTerms": "Auerfeldstraße"
            },
            {
              "nameInTerms": "Hohenzollernplatz"
            },
            {
              "nameInTerms": "Stephansplatz"
            },
            {
              "nameInTerms": "Maistraße"
            },
            {
              "nameInTerms": "Waltherstraße"
            },
            {
              "nameInTerms": "Zenettistraße"
            },
            {
              "nameInTerms": "München, ZOB"
            },
            {
              "nameInTerms": "Ehrengutstraße"
            },
            {
              "nameInTerms": "Carl-Amery-Platz"
            },
            {
              "nameInTerms": "Fraunhoferstraße"
            },
            {
              "nameInTerms": "Corneliusbrücke"
            },
            {
              "nameInTerms": "Aurbacherstraße"
            },
            {
              "nameInTerms": "Dom-Pedro-Straße"
            },
            {
              "nameInTerms": "Elisenstraße"
            },
            {
              "nameInTerms": "Nymphenburg Süd"
            },
            {
              "nameInTerms": "Hubertusbrunnen"
            },
            {
              "nameInTerms": "Kolumbusplatz (Nord)"
            },
            {
              "nameInTerms": "Kolumbusplatz"
            },
            {
              "nameInTerms": "St.-Cajetan-Straße"
            },
            {
              "nameInTerms": "Kolumbusplatz/Humboldtstraße"
            },
            {
              "nameInTerms": "Volkartstraße Ost"
            },
            {
              "nameInTerms": "Hanebergstraße"
            },
            {
              "nameInTerms": "Schrannenhalle"
            },
            {
              "nameInTerms": "Marienplatz (Rindermarkt)"
            },
            {
              "nameInTerms": "Stiglmaierplatz"
            },
            {
              "nameInTerms": "Wörthstraße Ost"
            },
            {
              "nameInTerms": "Hiendlmayrstraße"
            },
            {
              "nameInTerms": "Maillingerstraße"
            },
            {
              "nameInTerms": "Gaiglstraße"
            },
            {
              "nameInTerms": "Rotkreuzplatz"
            },
            {
              "nameInTerms": "Oskar-von-Miller-Ring"
            },
            {
              "nameInTerms": "Westfriedhof"
            },
            {
              "nameInTerms": "Neuhausen"
            },
            {
              "nameInTerms": "Volkartstraße"
            },
            {
              "nameInTerms": "Sadelerstraße"
            },
            {
              "nameInTerms": "Winthirplatz"
            },
            {
              "nameInTerms": "Dankwartstraße"
            },
            {
              "nameInTerms": "Amalienburgstraße"
            },
            {
              "nameInTerms": "Botanischer Garten"
            },
            {
              "nameInTerms": "Maria-Ward-Straße"
            },
            {
              "nameInTerms": "Dall'Armistraße"
            },
            {
              "nameInTerms": "Schloss Nymphenburg"
            },
            {
              "nameInTerms": "Romanplatz"
            },
            {
              "nameInTerms": "Steubenplatz"
            },
            {
              "nameInTerms": "Briefzentrum"
            },
            {
              "nameInTerms": "Burghausener Straße"
            },
            {
              "nameInTerms": "Kriemhildenstraße"
            },
            {
              "nameInTerms": "Renatastraße"
            },
            {
              "nameInTerms": "Hubertusstraße"
            },
            {
              "nameInTerms": "Marsstraße"
            },
            {
              "nameInTerms": "Deroystraße"
            },
            {
              "nameInTerms": "Mettenstraße"
            },
            {
              "nameInTerms": "Herthastraße"
            },
            {
              "nameInTerms": "Kemnatenstraße"
            },
            {
              "nameInTerms": "Hirschgartenallee"
            },
            {
              "nameInTerms": "Nederlinger Straße"
            },
            {
              "nameInTerms": "Netzerstraße"
            },
            {
              "nameInTerms": "Skagerrakstraße"
            },
            {
              "nameInTerms": "Baubergerstraße"
            },
            {
              "nameInTerms": "Hopfenstraße"
            },
            {
              "nameInTerms": "Amphionpark"
            },
            {
              "nameInTerms": "Schragenhofstraße"
            },
            {
              "nameInTerms": "In den Kirschen"
            },
            {
              "nameInTerms": "Winfriedstraße"
            },
            {
              "nameInTerms": "Nederlinger Straße (West)"
            },
            {
              "nameInTerms": "Theresienwiese"
            },
            {
              "nameInTerms": "Warschauer Straße"
            },
            {
              "nameInTerms": "Schwanthalerhöhe"
            },
            {
              "nameInTerms": "Theresienhöhe"
            },
            {
              "nameInTerms": "Westendstraße"
            },
            {
              "nameInTerms": "Friedenheimer Straße"
            },
            {
              "nameInTerms": "Laimer Platz"
            },
            {
              "nameInTerms": "Stadtwerke München"
            },
            {
              "nameInTerms": "Olympiasee"
            },
            {
              "nameInTerms": "Sapporobogen"
            },
            {
              "nameInTerms": "Angererstraße"
            },
            {
              "nameInTerms": "Georg-Birk-Straße"
            },
            {
              "nameInTerms": "Ackermannbogen"
            },
            {
              "nameInTerms": "Olympiapark Süd"
            },
            {
              "nameInTerms": "Deidesheimer Straße"
            },
            {
              "nameInTerms": "Hugo-Troendle-Straße"
            },
            {
              "nameInTerms": "Wintrichring"
            },
            {
              "nameInTerms": "Hanauer Straße"
            },
            {
              "nameInTerms": "Borstei"
            },
            {
              "nameInTerms": "Olympiapark West"
            },
            {
              "nameInTerms": "Heideckstraße"
            },
            {
              "nameInTerms": "Gartenstraße"
            },
            {
              "nameInTerms": "Ackermannstraße"
            },
            {
              "nameInTerms": "Herzogstraße"
            },
            {
              "nameInTerms": "Georg-Brauchle-Ring"
            },
            {
              "nameInTerms": "Ehrenbreitsteiner Straße"
            },
            {
              "nameInTerms": "Riesstraße"
            },
            {
              "nameInTerms": "Bingener Straße"
            },
            {
              "nameInTerms": "Olympia-Einkaufszentrum West"
            },
            {
              "nameInTerms": "Olympia-Einkaufszentrum Ost"
            },
            {
              "nameInTerms": "Olympia-Pressestadt"
            },
            {
              "nameInTerms": "Lassallestraße"
            },
            {
              "nameInTerms": "Olympiapark Nord"
            },
            {
              "nameInTerms": "Lerchenauer Straße"
            },
            {
              "nameInTerms": "Olympiapark Ost"
            },
            {
              "nameInTerms": "Curt-Mezger-Platz"
            },
            {
              "nameInTerms": "Andernacher Straße"
            },
            {
              "nameInTerms": "Anhalter Platz"
            },
            {
              "nameInTerms": "Gärtnerstraße"
            },
            {
              "nameInTerms": "Dessauerstraße"
            },
            {
              "nameInTerms": "Milbertshofener Platz"
            },
            {
              "nameInTerms": "Schopenhauerstraße"
            },
            {
              "nameInTerms": "Lüneburger Straße"
            },
            {
              "nameInTerms": "Petuelring"
            },
            {
              "nameInTerms": "Olympiazentrum"
            },
            {
              "nameInTerms": "Olympia-Einkaufszentrum"
            },
            {
              "nameInTerms": "Riesstraße Süd"
            },
            {
              "nameInTerms": "Moosacher St.-Martins-Platz"
            },
            {
              "nameInTerms": "ZHS Olympiazentrum"
            },
            {
              "nameInTerms": "Merseburger Straße"
            },
            {
              "nameInTerms": "Claudiusplatz"
            },
            {
              "nameInTerms": "Petuelring Nord"
            },
            {
              "nameInTerms": "Oberwiesenfeld"
            },
            {
              "nameInTerms": "Scheidplatz Süd"
            },
            {
              "nameInTerms": "Scheidplatz"
            },
            {
              "nameInTerms": "Abtstraße"
            },
            {
              "nameInTerms": "Bonner Platz"
            },
            {
              "nameInTerms": "Milbertshofener Straße"
            },
            {
              "nameInTerms": "Mildred-Scheel-Bogen"
            },
            {
              "nameInTerms": "Rümannstraße"
            },
            {
              "nameInTerms": "Karl-Theodor-Straße"
            },
            {
              "nameInTerms": "Clemensstraße"
            },
            {
              "nameInTerms": "Griegstraße"
            },
            {
              "nameInTerms": "Klopstockstraße"
            },
            {
              "nameInTerms": "Domagkstraße West"
            },
            {
              "nameInTerms": "Heckscherstraße"
            },
            {
              "nameInTerms": "Wilhelm-Hertz-Straße"
            },
            {
              "nameInTerms": "Parzivalplatz"
            },
            {
              "nameInTerms": "Potsdamer Straße"
            },
            {
              "nameInTerms": "Kölner Platz"
            },
            {
              "nameInTerms": "Gertrud-Grunow-Straße"
            },
            {
              "nameInTerms": "Pündterplatz"
            },
            {
              "nameInTerms": "Bismarckstraße"
            },
            {
              "nameInTerms": "Zaunweg"
            },
            {
              "nameInTerms": "Freiligrathstraße"
            },
            {
              "nameInTerms": "Schwabinger Tor"
            },
            {
              "nameInTerms": "Münchner Freiheit"
            },
            {
              "nameInTerms": "Am Münchner Tor"
            },
            {
              "nameInTerms": "Domagkstraße"
            },
            {
              "nameInTerms": "Dietlindenstraße"
            },
            {
              "nameInTerms": "Osterwaldstraße"
            },
            {
              "nameInTerms": "Herzogpark"
            },
            {
              "nameInTerms": "Barlachstraße"
            },
            {
              "nameInTerms": "Amsterdamer Straße"
            },
            {
              "nameInTerms": "Nordfriedhof"
            },
            {
              "nameInTerms": "Alte Heide"
            },
            {
              "nameInTerms": "Studentenstadt"
            },
            {
              "nameInTerms": "Kufsteiner Platz"
            },
            {
              "nameInTerms": "Redwitzstraße"
            },
            {
              "nameInTerms": "Gustav-Freytag-Straße"
            },
            {
              "nameInTerms": "Gellertstraße"
            },
            {
              "nameInTerms": "Rümelinstraße"
            },
            {
              "nameInTerms": "Poschingerstraße"
            },
            {
              "nameInTerms": "Regina-Ullmann-Straße"
            },
            {
              "nameInTerms": "Bichlhofweg"
            },
            {
              "nameInTerms": "Böhmerwaldplatz"
            },
            {
              "nameInTerms": "Prinzregentenplatz"
            },
            {
              "nameInTerms": "Max-Weber-Platz"
            },
            {
              "nameInTerms": "Max-Weber-Platz (Johannispl.)"
            },
            {
              "nameInTerms": "Lehel"
            },
            {
              "nameInTerms": "Grimmeisenstraße"
            },
            {
              "nameInTerms": "St. Emmeram"
            },
            {
              "nameInTerms": "Fritz-Meyer-Weg"
            },
            {
              "nameInTerms": "Johanneskirchner Straße"
            },
            {
              "nameInTerms": "Stegmühlstraße"
            },
            {
              "nameInTerms": "Freischützstraße"
            },
            {
              "nameInTerms": "Englschalkinger Straße"
            },
            {
              "nameInTerms": "Memeler Straße"
            },
            {
              "nameInTerms": "Zoppoter Straße"
            },
            {
              "nameInTerms": "Posener Platz"
            },
            {
              "nameInTerms": "Warthestraße"
            },
            {
              "nameInTerms": "Vollmannstraße"
            },
            {
              "nameInTerms": "Moselstraße"
            },
            {
              "nameInTerms": "Vogelweideplatz"
            },
            {
              "nameInTerms": "Schwarzwaldstraße"
            },
            {
              "nameInTerms": "Odinpark"
            },
            {
              "nameInTerms": "Daphnestraße"
            },
            {
              "nameInTerms": "Priel"
            },
            {
              "nameInTerms": "Effnerstraße"
            },
            {
              "nameInTerms": "Grüntal"
            },
            {
              "nameInTerms": "Isarring"
            },
            {
              "nameInTerms": "Mahirstraße"
            },
            {
              "nameInTerms": "Odinstraße"
            },
            {
              "nameInTerms": "Wahnfriedallee"
            },
            {
              "nameInTerms": "Lohengrinstraße"
            },
            {
              "nameInTerms": "Bürgerpark Oberföhring"
            },
            {
              "nameInTerms": "Oberföhring Post"
            },
            {
              "nameInTerms": "Bernheimerstraße"
            },
            {
              "nameInTerms": "Muspillistraße"
            },
            {
              "nameInTerms": "Prinz-Eugen-Park"
            },
            {
              "nameInTerms": "Schlösselgarten"
            },
            {
              "nameInTerms": "Wilhelm-Dieß-Weg"
            },
            {
              "nameInTerms": "Knappertsbuschstraße"
            },
            {
              "nameInTerms": "Bruno-Walter-Ring"
            },
            {
              "nameInTerms": "Taimerhofstraße"
            },
            {
              "nameInTerms": "Pühnstraße"
            },
            {
              "nameInTerms": "Zamdorfer Straße"
            },
            {
              "nameInTerms": "Friedrich-Eckart-Straße"
            },
            {
              "nameInTerms": "Zamdorf Siedlung"
            },
            {
              "nameInTerms": "Süskindstraße"
            },
            {
              "nameInTerms": "Kastenbauerstraße"
            },
            {
              "nameInTerms": "Riedenburger Straße"
            },
            {
              "nameInTerms": "Kronstadter Straße"
            },
            {
              "nameInTerms": "Zamilapark"
            },
            {
              "nameInTerms": "Effnerplatz"
            },
            {
              "nameInTerms": "Arabellastraße"
            },
            {
              "nameInTerms": "Elektrastraße"
            },
            {
              "nameInTerms": "Cosimabad"
            },
            {
              "nameInTerms": "Denninger Straße"
            },
            {
              "nameInTerms": "Arabellapark/Klinikum Bogenh."
            },
            {
              "nameInTerms": "Rappelhofstraße"
            },
            {
              "nameInTerms": "Ruth-Schaumann-Straße"
            },
            {
              "nameInTerms": "Einsteinstraße"
            },
            {
              "nameInTerms": "Zaubzerstraße"
            },
            {
              "nameInTerms": "Arabellapark"
            },
            {
              "nameInTerms": "Arabellapark Nord"
            },
            {
              "nameInTerms": "Richard-Strauss-Straße"
            },
            {
              "nameInTerms": "Nettelbeckstraße"
            },
            {
              "nameInTerms": "Hermann-Gmeiner-Weg"
            },
            {
              "nameInTerms": "Daglfing"
            },
            {
              "nameInTerms": "Marienburger Straße"
            },
            {
              "nameInTerms": "Schichtlstraße"
            },
            {
              "nameInTerms": "Trabrennbahn"
            },
            {
              "nameInTerms": "Daglfing Bahnhof Ost"
            },
            {
              "nameInTerms": "Daglfing Bahnhof West"
            },
            {
              "nameInTerms": "Englschalking"
            },
            {
              "nameInTerms": "Johanneskirchen"
            },
            {
              "nameInTerms": "Johanneskirchen Bf. West"
            },
            {
              "nameInTerms": "Kunihohstraße"
            },
            {
              "nameInTerms": "Westerlandanger"
            },
            {
              "nameInTerms": "Lübecker Straße"
            },
            {
              "nameInTerms": "Burgauerstraße"
            },
            {
              "nameInTerms": "Rennbahnstraße"
            },
            {
              "nameInTerms": "Milbertshofen"
            },
            {
              "nameInTerms": "Preußenstraße"
            },
            {
              "nameInTerms": "Helene-Mayer-Ring"
            },
            {
              "nameInTerms": "Heltauer Straße"
            },
            {
              "nameInTerms": "Tierheim"
            },
            {
              "nameInTerms": "Ostbahnhof, Standplatz GVG"
            },
            {
              "nameInTerms": "Riemer Straße"
            },
            {
              "nameInTerms": "August-Everding-Straße"
            },
            {
              "nameInTerms": "Ostbahnhof (Post)"
            },
            {
              "nameInTerms": "Ostbahnhof (Bildungszentrum)"
            },
            {
              "nameInTerms": "Baumkirchner Platz"
            },
            {
              "nameInTerms": "Altöttinger Straße"
            },
            {
              "nameInTerms": "Ostbahnhof Friedenstraße"
            },
            {
              "nameInTerms": "Grafinger Straße"
            },
            {
              "nameInTerms": "Neumarkter Straße"
            },
            {
              "nameInTerms": "Sankt Pius"
            },
            {
              "nameInTerms": "Berg am Laim Bf. (Süd)"
            },
            {
              "nameInTerms": "Leuchtenbergring"
            },
            {
              "nameInTerms": "Ampfingstraße"
            },
            {
              "nameInTerms": "Schlüsselbergstraße"
            },
            {
              "nameInTerms": "Baumkirchner Straße"
            },
            {
              "nameInTerms": "Mutschellestraße"
            },
            {
              "nameInTerms": "St.-Veit-Straße"
            },
            {
              "nameInTerms": "Sankt Michael"
            },
            {
              "nameInTerms": "Berg am Laim"
            },
            {
              "nameInTerms": "Halligenplatz"
            },
            {
              "nameInTerms": "St.-Augustinus-Straße"
            },
            {
              "nameInTerms": "Matterhornstraße"
            },
            {
              "nameInTerms": "Peschelanger"
            },
            {
              "nameInTerms": "Friedrich-Engels-Bogen"
            },
            {
              "nameInTerms": "Mühldorfstraße"
            },
            {
              "nameInTerms": "Truderinger Straße, Brücke"
            },
            {
              "nameInTerms": "Halfinger Straße"
            },
            {
              "nameInTerms": "Truderinger Straße"
            },
            {
              "nameInTerms": "Ursberger Straße"
            },
            {
              "nameInTerms": "Thomas-Hauser-Straße"
            },
            {
              "nameInTerms": "Rofanstraße"
            },
            {
              "nameInTerms": "Gnadenwaldplatz"
            },
            {
              "nameInTerms": "Mönchbergstraße"
            },
            {
              "nameInTerms": "Simplonstraße"
            },
            {
              "nameInTerms": "Kafkastraße"
            },
            {
              "nameInTerms": "Sudermannallee"
            },
            {
              "nameInTerms": "Schatzbogen"
            },
            {
              "nameInTerms": "Stahlgruberring"
            },
            {
              "nameInTerms": "Karl-Schmid-Straße"
            },
            {
              "nameInTerms": "Moosfeld Gewerbegebiet"
            },
            {
              "nameInTerms": "Putzbrunner Straße"
            },
            {
              "nameInTerms": "Görzer Straße Schule"
            },
            {
              "nameInTerms": "Zehntfeldstraße"
            },
            {
              "nameInTerms": "Wilhelm-Hale-Straße"
            },
            {
              "nameInTerms": "Hannes-Meyer-Straße"
            },
            {
              "nameInTerms": "Anni-Albers-Straße"
            },
            {
              "nameInTerms": "Bergerwaldstraße"
            },
            {
              "nameInTerms": "Gern"
            },
            {
              "nameInTerms": "Karpfenstraße"
            },
            {
              "nameInTerms": "Bad-Schachener-Straße"
            },
            {
              "nameInTerms": "Weidener Straße"
            },
            {
              "nameInTerms": "Bayerwaldstraße"
            },
            {
              "nameInTerms": "Perlach"
            },
            {
              "nameInTerms": "Anzinger Straße"
            },
            {
              "nameInTerms": "Nailastraße"
            },
            {
              "nameInTerms": "Ramersdorf"
            },
            {
              "nameInTerms": "Hechtseestraße"
            },
            {
              "nameInTerms": "Krumbadstraße"
            },
            {
              "nameInTerms": "Rudolf-Zorn-Straße"
            },
            {
              "nameInTerms": "Heinrich-Wieland-Straße"
            },
            {
              "nameInTerms": "Hermann-Pünder-Straße"
            },
            {
              "nameInTerms": "Corinthstraße"
            },
            {
              "nameInTerms": "Karl-Marx-Ring"
            },
            {
              "nameInTerms": "Ludwig-Linsert-Straße"
            },
            {
              "nameInTerms": "Ludwig-Erhard-Allee"
            },
            {
              "nameInTerms": "Wilhelm-Hoegner-Straße"
            },
            {
              "nameInTerms": "Thomas-Dehler-Straße"
            },
            {
              "nameInTerms": "Jakob-Kaiser-Straße"
            },
            {
              "nameInTerms": "Holzwiesenstraße"
            },
            {
              "nameInTerms": "Curd-Jürgens-Straße"
            },
            {
              "nameInTerms": "Pfanzeltplatz"
            },
            {
              "nameInTerms": "Therese-Giehse-Allee"
            },
            {
              "nameInTerms": "Neuer Südfriedhof"
            },
            {
              "nameInTerms": "Hochäckerstraße"
            },
            {
              "nameInTerms": "Ständlerstraße"
            },
            {
              "nameInTerms": "Anneliese-Fleyenschmidt-Straße"
            },
            {
              "nameInTerms": "St.-Martin-Straße Ost"
            },
            {
              "nameInTerms": "Thomasiusplatz"
            },
            {
              "nameInTerms": "Aschheimer Straße"
            },
            {
              "nameInTerms": "Ostpark Eislaufzentrum"
            },
            {
              "nameInTerms": "Wolframstraße"
            },
            {
              "nameInTerms": "Neuperlach Zentrum"
            },
            {
              "nameInTerms": "Diakon-Kerolt-Weg"
            },
            {
              "nameInTerms": "Woferlstraße"
            },
            {
              "nameInTerms": "Weddigenstraße"
            },
            {
              "nameInTerms": "Schumacherring"
            },
            {
              "nameInTerms": "Friedhof Perlach"
            },
            {
              "nameInTerms": "Berger-Kreuz-Straße"
            },
            {
              "nameInTerms": "Hofangerstraße"
            },
            {
              "nameInTerms": "Emdenstraße"
            },
            {
              "nameInTerms": "Georg-Brauchle-Haus"
            },
            {
              "nameInTerms": "Quiddestraße"
            },
            {
              "nameInTerms": "Nawiaskystraße"
            },
            {
              "nameInTerms": "Staudingerstraße"
            },
            {
              "nameInTerms": "Plettstraße"
            },
            {
              "nameInTerms": "Ungsteiner Straße"
            },
            {
              "nameInTerms": "Fockensteinstraße"
            },
            {
              "nameInTerms": "Valeppstraße"
            },
            {
              "nameInTerms": "Adilostraße"
            },
            {
              "nameInTerms": "Siegfried-Mollier-Straße"
            },
            {
              "nameInTerms": "Maximilian-Kolbe-Allee"
            },
            {
              "nameInTerms": "Michaelibad"
            },
            {
              "nameInTerms": "Fasangartenstraße"
            },
            {
              "nameInTerms": "Obernzeller Straße"
            },
            {
              "nameInTerms": "Plassenburgstraße"
            },
            {
              "nameInTerms": "Balanstraße"
            },
            {
              "nameInTerms": "Klagenfurter Straße"
            },
            {
              "nameInTerms": "Mitterweg"
            },
            {
              "nameInTerms": "Görzer Straße"
            },
            {
              "nameInTerms": "Innsbrucker Ring"
            },
            {
              "nameInTerms": "Landrichterstraße"
            },
            {
              "nameInTerms": "Cincinnatistraße"
            },
            {
              "nameInTerms": "Langbürgener Straße"
            },
            {
              "nameInTerms": "Karl-Preis-Platz"
            },
            {
              "nameInTerms": "St.-Martin-Straße"
            },
            {
              "nameInTerms": "Ganghoferbrücke"
            },
            {
              "nameInTerms": "Herzog-Ernst-Platz"
            },
            {
              "nameInTerms": "Sendlinger Kirche"
            },
            {
              "nameInTerms": "Margaretenplatz"
            },
            {
              "nameInTerms": "Ostfriedhof"
            },
            {
              "nameInTerms": "St.-Martins-Platz"
            },
            {
              "nameInTerms": "Werinherstraße"
            },
            {
              "nameInTerms": "Chiemgaustraße"
            },
            {
              "nameInTerms": "Schwanseestraße"
            },
            {
              "nameInTerms": "Giesing"
            },
            {
              "nameInTerms": "Traunsteiner Straße"
            },
            {
              "nameInTerms": "Pöllatstraße"
            },
            {
              "nameInTerms": "Tegernseer Landstraße"
            },
            {
              "nameInTerms": "Kurzstraße"
            },
            {
              "nameInTerms": "Südtiroler Straße"
            },
            {
              "nameInTerms": "Tiroler Platz"
            },
            {
              "nameInTerms": "Fasangarten"
            },
            {
              "nameInTerms": "Authariplatz"
            },
            {
              "nameInTerms": "Theodolindenplatz"
            },
            {
              "nameInTerms": "Klinikum Harlaching"
            },
            {
              "nameInTerms": "Menterschwaige"
            },
            {
              "nameInTerms": "Senserstraße"
            },
            {
              "nameInTerms": "Am Harras"
            },
            {
              "nameInTerms": "Harras"
            },
            {
              "nameInTerms": "Aberlestraße"
            },
            {
              "nameInTerms": "Lagerhausstraße"
            },
            {
              "nameInTerms": "Großmarkthalle"
            },
            {
              "nameInTerms": "Gotzinger Platz"
            },
            {
              "nameInTerms": "Parkhaus Blumengroßmarkt"
            },
            {
              "nameInTerms": "Parkplatz Großmarkt"
            },
            {
              "nameInTerms": "Maria-Einsiedel-Straße"
            },
            {
              "nameInTerms": "Implerstraße"
            },
            {
              "nameInTerms": "Zentralländstraße"
            },
            {
              "nameInTerms": "Bad Maria Einsiedel"
            },
            {
              "nameInTerms": "Floßlände"
            },
            {
              "nameInTerms": "Campingplatz Thalkirchen"
            },
            {
              "nameInTerms": "Hinterbrühl"
            },
            {
              "nameInTerms": "Spixstraße"
            },
            {
              "nameInTerms": "Schäftlarnstraße / Gasteig HP8"
            },
            {
              "nameInTerms": "Heckenstallerstraße"
            },
            {
              "nameInTerms": "Heimeranplatz"
            },
            {
              "nameInTerms": "Neuhofen"
            },
            {
              "nameInTerms": "Steinerstraße"
            },
            {
              "nameInTerms": "Rupert-Mayer-Straße"
            },
            {
              "nameInTerms": "Krankenhaus Martha Maria"
            },
            {
              "nameInTerms": "Flößergasse"
            },
            {
              "nameInTerms": "Tölzer Straße"
            },
            {
              "nameInTerms": "Heimeranplatz Süd"
            },
            {
              "nameInTerms": "Untersbergstraße"
            },
            {
              "nameInTerms": "Wolfratshauser Straße"
            },
            {
              "nameInTerms": "Neunkirchner Straße"
            },
            {
              "nameInTerms": "Jakob-Gelb-Platz"
            },
            {
              "nameInTerms": "Tierpark (Alemannenstr.)"
            },
            {
              "nameInTerms": "Wilhelm-Kuhnert-Straße"
            },
            {
              "nameInTerms": "Lebscheestraße"
            },
            {
              "nameInTerms": "Ludmillastraße"
            },
            {
              "nameInTerms": "Winterstraße"
            },
            {
              "nameInTerms": "Silberhornstraße"
            },
            {
              "nameInTerms": "Theodolindenstraße"
            },
            {
              "nameInTerms": "Autharistraße"
            },
            {
              "nameInTerms": "Griechenstraße"
            },
            {
              "nameInTerms": "Säbener Straße"
            },
            {
              "nameInTerms": "Stadelheimer Straße"
            },
            {
              "nameInTerms": "Frasdorfer Straße"
            },
            {
              "nameInTerms": "Kiefernstraße"
            },
            {
              "nameInTerms": "Candidplatz"
            },
            {
              "nameInTerms": "Minnewitstraße"
            },
            {
              "nameInTerms": "Lincolnstraße"
            },
            {
              "nameInTerms": "Stettnerstraße"
            },
            {
              "nameInTerms": "Soyerhofstraße"
            },
            {
              "nameInTerms": "Leifstraße"
            },
            {
              "nameInTerms": "Silberhorn-/Ichostraße"
            },
            {
              "nameInTerms": "Peter-Auzinger-Straße"
            },
            {
              "nameInTerms": "Wettersteinplatz"
            },
            {
              "nameInTerms": "Gerhardstraße"
            },
            {
              "nameInTerms": "Siegestor"
            },
            {
              "nameInTerms": "St.-Quirin-Platz"
            },
            {
              "nameInTerms": "Hauzenberger Straße"
            },
            {
              "nameInTerms": "Lautensackstraße"
            },
            {
              "nameInTerms": "Schäufeleinstraße"
            },
            {
              "nameInTerms": "Agnes-Bernauer-Straße"
            },
            {
              "nameInTerms": "Elsenheimerstraße"
            },
            {
              "nameInTerms": "Am Lokschuppen"
            },
            {
              "nameInTerms": "Fachnerstraße"
            },
            {
              "nameInTerms": "Mangfallplatz"
            },
            {
              "nameInTerms": "Mangfallplatz Süd"
            },
            {
              "nameInTerms": "Säulingstraße"
            },
            {
              "nameInTerms": "Stegener Weg"
            },
            {
              "nameInTerms": "Hans-Thonauer-Straße"
            },
            {
              "nameInTerms": "Veldener Straße"
            },
            {
              "nameInTerms": "Siglstraße"
            },
            {
              "nameInTerms": "Hansastraße"
            },
            {
              "nameInTerms": "Hansapark"
            },
            {
              "nameInTerms": "Josephsburg"
            },
            {
              "nameInTerms": "Garmischer Straße"
            },
            {
              "nameInTerms": "Siegenburger Straße"
            },
            {
              "nameInTerms": "Hinterbärenbadstraße"
            },
            {
              "nameInTerms": "Kreillerstraße"
            },
            {
              "nameInTerms": "Baumgartnerstraße"
            },
            {
              "nameInTerms": "Fuggerstraße"
            },
            {
              "nameInTerms": "Ortlerstraße"
            },
            {
              "nameInTerms": "Mittersendling"
            },
            {
              "nameInTerms": "Baierbrunner Straße"
            },
            {
              "nameInTerms": "Hofmannstraße"
            },
            {
              "nameInTerms": "Ratzingerplatz"
            },
            {
              "nameInTerms": "Drachenseestraße"
            },
            {
              "nameInTerms": "Fernpaßstraße"
            },
            {
              "nameInTerms": "Luise-Kiesselbach-Platz"
            },
            {
              "nameInTerms": "Ettalstraße"
            },
            {
              "nameInTerms": "Werdenfelsstraße"
            },
            {
              "nameInTerms": "Siemenswerke"
            },
            {
              "nameInTerms": "Waldfriedhof"
            },
            {
              "nameInTerms": "Waldfriedhof (Wendeschleife)"
            },
            {
              "nameInTerms": "Grünstraße"
            },
            {
              "nameInTerms": "Pilsenseestraße"
            },
            {
              "nameInTerms": "Höglwörther Straße"
            },
            {
              "nameInTerms": "Murnauer Straße"
            },
            {
              "nameInTerms": "Aichacher Straße"
            },
            {
              "nameInTerms": "Adunistraße"
            },
            {
              "nameInTerms": "Schneemannstraße"
            },
            {
              "nameInTerms": "Zielstattstraße"
            },
            {
              "nameInTerms": "Geisenhausenerstraße"
            },
            {
              "nameInTerms": "Gmunder Straße"
            },
            {
              "nameInTerms": "Partnachplatz"
            },
            {
              "nameInTerms": "Josephinenstraße"
            },
            {
              "nameInTerms": "Carola-Neher-Straße"
            },
            {
              "nameInTerms": "Fertigstraße"
            },
            {
              "nameInTerms": "Johann-Clanze-Straße"
            },
            {
              "nameInTerms": "Friedrich-Hebbel-Straße"
            },
            {
              "nameInTerms": "Kistlerhofstraße"
            },
            {
              "nameInTerms": "Leutstettener Straße"
            },
            {
              "nameInTerms": "Siemensallee"
            },
            {
              "nameInTerms": "Westpark"
            },
            {
              "nameInTerms": "Münsinger Straße"
            },
            {
              "nameInTerms": "Spindlerplatz"
            },
            {
              "nameInTerms": "Marienstern"
            },
            {
              "nameInTerms": "Geretsrieder Straße"
            },
            {
              "nameInTerms": "St. Achaz"
            },
            {
              "nameInTerms": "Hohenzollernplatz Süd"
            },
            {
              "nameInTerms": "Aurikelstraße"
            },
            {
              "nameInTerms": "Brudermühlstraße"
            },
            {
              "nameInTerms": "Sylvensteinstraße"
            },
            {
              "nameInTerms": "Thalkirchen (Tierpark)",
              "aliases": [
                "Tierpark Hellabrunn",
                "Hellabrunn"
              ]
            },
            {
              "nameInTerms": "Obersendling"
            },
            {
              "nameInTerms": "Aidenbachstraße"
            },
            {
              "nameInTerms": "Waldfriedhof Haupteingang"
            },
            {
              "nameInTerms": "Drygalski-Allee"
            },
            {
              "nameInTerms": "Südpark"
            },
            {
              "nameInTerms": "Machtlfinger Straße"
            },
            {
              "nameInTerms": "Senftenauerstraße Süd"
            },
            {
              "nameInTerms": "Kornwegerstraße"
            },
            {
              "nameInTerms": "Holzapfelkreuth"
            },
            {
              "nameInTerms": "Andreas-Vöst-Straße"
            },
            {
              "nameInTerms": "Ammerseestraße"
            },
            {
              "nameInTerms": "Aindorferstraße"
            },
            {
              "nameInTerms": "Haderner Stern"
            },
            {
              "nameInTerms": "Gräfelfinger Straße"
            },
            {
              "nameInTerms": "Kurparkstraße"
            },
            {
              "nameInTerms": "Stiftsbogen"
            },
            {
              "nameInTerms": "Wolkerweg"
            },
            {
              "nameInTerms": "Großhaderner Straße"
            },
            {
              "nameInTerms": "Senftenauerstraße"
            },
            {
              "nameInTerms": "Gondrellplatz"
            },
            {
              "nameInTerms": "Saalburgstraße"
            },
            {
              "nameInTerms": "Platanenstraße"
            },
            {
              "nameInTerms": "Fürstenrieder Straße"
            },
            {
              "nameInTerms": "Agnes-Bernauer-Platz"
            },
            {
              "nameInTerms": "Pörtschacher Straße"
            },
            {
              "nameInTerms": "Willibaldplatz"
            },
            {
              "nameInTerms": "Lohensteinstraße"
            },
            {
              "nameInTerms": "Westbad"
            },
            {
              "nameInTerms": "Am Knie Süd"
            },
            {
              "nameInTerms": "Am Knie"
            },
            {
              "nameInTerms": "Weinbergerstraße"
            },
            {
              "nameInTerms": "Willibaldstraße"
            },
            {
              "nameInTerms": "Fischer-v.-Erlach-Straße"
            },
            {
              "nameInTerms": "Mitterfeldstraße"
            },
            {
              "nameInTerms": "Stroblstraße"
            },
            {
              "nameInTerms": "Pronnerplatz"
            },
            {
              "nameInTerms": "Hönigschmidplatz"
            },
            {
              "nameInTerms": "Menaristraße"
            },
            {
              "nameInTerms": "Guido-Schneble-Straße"
            },
            {
              "nameInTerms": "Benedikterstraße"
            },
            {
              "nameInTerms": "Hauptbahnhof Süd"
            },
            {
              "nameInTerms": "Hauptbahnhof Nord"
            },
            {
              "nameInTerms": "Maximiliansplatz"
            },
            {
              "nameInTerms": "Pariser Straße"
            },
            {
              "nameInTerms": "MVG Museum"
            },
            {
              "nameInTerms": "Toni-Merkens-Weg"
            },
            {
              "nameInTerms": "Spiridon-Louis-Ring"
            },
            {
              "nameInTerms": "Olympiaberg"
            },
            {
              "nameInTerms": "Siglstraße Nord"
            },
            {
              "nameInTerms": "Pasing",
              "aliases": [
                "München-Pasing",
                "München Pasing"
              ]
            },
            {
              "nameInTerms": "Lustheimstraße"
            },
            {
              "nameInTerms": "Bunzlauer Platz"
            },
            {
              "nameInTerms": "Margarete-Steiff-Straße"
            },
            {
              "nameInTerms": "Moosach"
            },
            {
              "nameInTerms": "Pelkovenstraße"
            },
            {
              "nameInTerms": "Fasanerie"
            },
            {
              "nameInTerms": "Feldmoching"
            },
            {
              "nameInTerms": "Moosacher Straße"
            },
            {
              "nameInTerms": "Detmoldstraße"
            },
            {
              "nameInTerms": "Schittgablerstraße"
            },
            {
              "nameInTerms": "Himmelschlüsselstraße"
            },
            {
              "nameInTerms": "Lerchenauer See"
            },
            {
              "nameInTerms": "Max-Wönner-Straße"
            },
            {
              "nameInTerms": "Franz-Sperr-Weg"
            },
            {
              "nameInTerms": "Paidarstraße"
            },
            {
              "nameInTerms": "Stanigplatz"
            },
            {
              "nameInTerms": "Stösserstraße"
            },
            {
              "nameInTerms": "Irisstraße"
            },
            {
              "nameInTerms": "Robinienstraße"
            },
            {
              "nameInTerms": "Goldlackplatz"
            },
            {
              "nameInTerms": "Gundermannstraße"
            },
            {
              "nameInTerms": "Hasenbergl Süd"
            },
            {
              "nameInTerms": "Ittlingerstraße"
            },
            {
              "nameInTerms": "Hasenberglstraße"
            },
            {
              "nameInTerms": "Feldmochinger Anger"
            },
            {
              "nameInTerms": "Pulverturmstraße"
            },
            {
              "nameInTerms": "Gröbenzeller Straße"
            },
            {
              "nameInTerms": "Feldmoching Bf. Ost"
            },
            {
              "nameInTerms": "Ludwigsfeld (Campingplatz)"
            },
            {
              "nameInTerms": "Am Blütenanger"
            },
            {
              "nameInTerms": "Pappelallee"
            },
            {
              "nameInTerms": "Sonnentaustraße"
            },
            {
              "nameInTerms": "Kuckucksblumenstraße"
            },
            {
              "nameInTerms": "Frauenmantelanger"
            },
            {
              "nameInTerms": "Pulverturm"
            },
            {
              "nameInTerms": "Olschewskibogen"
            },
            {
              "nameInTerms": "Augustin-Rösch-Straße"
            },
            {
              "nameInTerms": "Röblingweg"
            },
            {
              "nameInTerms": "Trenkleweg"
            },
            {
              "nameInTerms": "Weitlstraße"
            },
            {
              "nameInTerms": "Dientzenhoferstraße"
            },
            {
              "nameInTerms": "Weyprechtstraße"
            },
            {
              "nameInTerms": "Rathenaustraße"
            },
            {
              "nameInTerms": "Siedlung am Hart"
            },
            {
              "nameInTerms": "Sudetendeutsche Straße"
            },
            {
              "nameInTerms": "Euro-Industriepark West"
            },
            {
              "nameInTerms": "Oberhofer Platz"
            },
            {
              "nameInTerms": "Freimann"
            },
            {
              "nameInTerms": "Ingolstädter Straße"
            },
            {
              "nameInTerms": "Max-Bill-Straße"
            },
            {
              "nameInTerms": "Lilienthalallee Süd"
            },
            {
              "nameInTerms": "Joseph-Dollinger-Bogen"
            },
            {
              "nameInTerms": "Kieferngarten"
            },
            {
              "nameInTerms": "Neuherbergstraße"
            },
            {
              "nameInTerms": "Anton-Will-Straße"
            },
            {
              "nameInTerms": "Heidemannstraße"
            },
            {
              "nameInTerms": "Gundelkoferstraße"
            },
            {
              "nameInTerms": "Werner-Egk-Bogen"
            },
            {
              "nameInTerms": "Paracelsusstraße"
            },
            {
              "nameInTerms": "Grusonstraße"
            },
            {
              "nameInTerms": "Euro-Industriepark Nord"
            },
            {
              "nameInTerms": "Paul-Hindemith-Allee"
            },
            {
              "nameInTerms": "Bernsteinweg"
            },
            {
              "nameInTerms": "Rockefellerstraße"
            },
            {
              "nameInTerms": "Rose-Pichler-Weg"
            },
            {
              "nameInTerms": "Untere Länge"
            },
            {
              "nameInTerms": "Kollwitzstraße"
            },
            {
              "nameInTerms": "Keilberthstraße"
            },
            {
              "nameInTerms": "Gustav-Mahler-Straße"
            },
            {
              "nameInTerms": "Neufreimann"
            },
            {
              "nameInTerms": "Alois-Wolfmüller-Straße"
            },
            {
              "nameInTerms": "Edmund-Rumpler-Straße"
            },
            {
              "nameInTerms": "Lindberghstraße"
            },
            {
              "nameInTerms": "Freimanner Hölzl"
            },
            {
              "nameInTerms": "Am Ausbesserungswerk"
            },
            {
              "nameInTerms": "Fröttmaning"
            },
            {
              "nameInTerms": "Schwabing Nord"
            },
            {
              "nameInTerms": "Situlistraße"
            },
            {
              "nameInTerms": "Floriansmühlstraße"
            },
            {
              "nameInTerms": "Emmerigweg"
            },
            {
              "nameInTerms": "Josef-Wirth-Weg"
            },
            {
              "nameInTerms": "Großlappen"
            },
            {
              "nameInTerms": "Wallnerstraße"
            },
            {
              "nameInTerms": "Fröttmaning Auensiedlung"
            },
            {
              "nameInTerms": "Bayerischer Rundfunk"
            },
            {
              "nameInTerms": "Lützelsteiner Straße"
            },
            {
              "nameInTerms": "Kulturheimstraße"
            },
            {
              "nameInTerms": "Klärwerk Gut Großlappen"
            },
            {
              "nameInTerms": "Sondermeierstraße"
            },
            {
              "nameInTerms": "Bremer Straße"
            },
            {
              "nameInTerms": "Frankfurter Ring"
            },
            {
              "nameInTerms": "Korbinianplatz"
            },
            {
              "nameInTerms": "Knorrstraße"
            },
            {
              "nameInTerms": "Max-Diamand-Straße"
            },
            {
              "nameInTerms": "BMW-FIZ"
            },
            {
              "nameInTerms": "Am Hart Süd"
            },
            {
              "nameInTerms": "Oberhofer Weg"
            },
            {
              "nameInTerms": "Anton-Ditt-Bogen"
            },
            {
              "nameInTerms": "Am Hart"
            },
            {
              "nameInTerms": "Hufelandstraße"
            },
            {
              "nameInTerms": "Lotte-Branz-Straße"
            },
            {
              "nameInTerms": "Margot-Kalinke-Straße"
            },
            {
              "nameInTerms": "Maria-Probst-Straße"
            },
            {
              "nameInTerms": "Harthof"
            },
            {
              "nameInTerms": "Helene-Wessel-Bogen"
            },
            {
              "nameInTerms": "Dülferstraße"
            },
            {
              "nameInTerms": "Aschenbrennerstraße"
            },
            {
              "nameInTerms": "Hasenbergl"
            },
            {
              "nameInTerms": "Caracciolastraße"
            },
            {
              "nameInTerms": "Riem (S) Dornach"
            },
            {
              "nameInTerms": "Riem"
            },
            {
              "nameInTerms": "Kirchtruderinger Straße"
            },
            {
              "nameInTerms": "Truchthari-Anger"
            },
            {
              "nameInTerms": "Friedhof Riem"
            },
            {
              "nameInTerms": "Schwankhardtweg"
            },
            {
              "nameInTerms": "Martin-Empl-Ring"
            },
            {
              "nameInTerms": "Umschlagbahnhof"
            },
            {
              "nameInTerms": "Hofbräuallee"
            },
            {
              "nameInTerms": "Graf-Lehndorff-Straße"
            },
            {
              "nameInTerms": "Am Messesee"
            },
            {
              "nameInTerms": "Paul-Henri-Spaak-Straße"
            },
            {
              "nameInTerms": "An der Point"
            },
            {
              "nameInTerms": "Lehrer-Wirth-Straße"
            },
            {
              "nameInTerms": "Helsinkistraße"
            },
            {
              "nameInTerms": "Mutter-Teresa-Straße"
            },
            {
              "nameInTerms": "Selma-Lagerlöf-Straße"
            },
            {
              "nameInTerms": "Paul-Wassermann-Straße"
            },
            {
              "nameInTerms": "Trudering Bf. Nord"
            },
            {
              "nameInTerms": "Kyivstraße"
            },
            {
              "nameInTerms": "Schmuckerweg"
            },
            {
              "nameInTerms": "Bajuwarenstraße"
            },
            {
              "nameInTerms": "Hugo-Lang-Bogen"
            },
            {
              "nameInTerms": "Oskar-Maria-Graf-Ring"
            },
            {
              "nameInTerms": "Trudering"
            },
            {
              "nameInTerms": "Nikolaus-Prugger-Weg"
            },
            {
              "nameInTerms": "Friedenspromenade"
            },
            {
              "nameInTerms": "Bahnstraße"
            },
            {
              "nameInTerms": "Phantasiestraße"
            },
            {
              "nameInTerms": "Von-Erckert-Straße"
            },
            {
              "nameInTerms": "Florastraße"
            },
            {
              "nameInTerms": "Edeltraudstraße"
            },
            {
              "nameInTerms": "Turnerstraße"
            },
            {
              "nameInTerms": "Birkhahnweg"
            },
            {
              "nameInTerms": "Togostraße"
            },
            {
              "nameInTerms": "Sperberstraße"
            },
            {
              "nameInTerms": "Drosselweg"
            },
            {
              "nameInTerms": "Iltisstraße"
            },
            {
              "nameInTerms": "Himalajastraße"
            },
            {
              "nameInTerms": "Batschkastraße"
            },
            {
              "nameInTerms": "Spertentalstraße"
            },
            {
              "nameInTerms": "Zauberwaldstraße"
            },
            {
              "nameInTerms": "Markgrafenstraße"
            },
            {
              "nameInTerms": "Vogesenstraße"
            },
            {
              "nameInTerms": "Feldbergstraße"
            },
            {
              "nameInTerms": "Am Hochacker"
            },
            {
              "nameInTerms": "Hippelstraße"
            },
            {
              "nameInTerms": "Lamprechtstraße"
            },
            {
              "nameInTerms": "Friesplatz"
            },
            {
              "nameInTerms": "Nauestraße"
            },
            {
              "nameInTerms": "Alois-Hahn-Weg"
            },
            {
              "nameInTerms": "Klinikum Neuperlach"
            },
            {
              "nameInTerms": "Tribulaunstraße"
            },
            {
              "nameInTerms": "Im Gefilde"
            },
            {
              "nameInTerms": "Eulenspiegelstraße"
            },
            {
              "nameInTerms": "Waldheimplatz"
            },
            {
              "nameInTerms": "Waldperlach"
            },
            {
              "nameInTerms": "Salzmannstraße"
            },
            {
              "nameInTerms": "Otto-Hahn-Ring"
            },
            {
              "nameInTerms": "Ottilienstraße"
            },
            {
              "nameInTerms": "Isengaustraße"
            },
            {
              "nameInTerms": "Klara-Ziegler-Bogen"
            },
            {
              "nameInTerms": "Sigmund-Riefler-Bogen"
            },
            {
              "nameInTerms": "Am Hain"
            },
            {
              "nameInTerms": "Waldperlach (Süd)"
            },
            {
              "nameInTerms": "Wasserburger Landstraße"
            },
            {
              "nameInTerms": "Kulturzentrum Trudering"
            },
            {
              "nameInTerms": "Jagdhornstraße"
            },
            {
              "nameInTerms": "Franz-Heubl-Straße"
            },
            {
              "nameInTerms": "Neuperlach Süd"
            },
            {
              "nameInTerms": "Großhesseloher Brücke"
            },
            {
              "nameInTerms": "Schilcherweg"
            },
            {
              "nameInTerms": "Moosfeld"
            },
            {
              "nameInTerms": "Messestadt West"
            },
            {
              "nameInTerms": "Messestadt Ost"
            },
            {
              "nameInTerms": "Impfzentrum (Messe Nord)"
            },
            {
              "nameInTerms": "Ringelnatzweg"
            },
            {
              "nameInTerms": "Diefenbachstraße"
            },
            {
              "nameInTerms": "Solln"
            },
            {
              "nameInTerms": "Sollner Straße"
            },
            {
              "nameInTerms": "Melchiorstraße"
            },
            {
              "nameInTerms": "Friedastraße"
            },
            {
              "nameInTerms": "Solln Bf. Wendeschleife"
            },
            {
              "nameInTerms": "Weltistraße"
            },
            {
              "nameInTerms": "Bastian-Schmid-Platz"
            },
            {
              "nameInTerms": "Hofbrunnstraße"
            },
            {
              "nameInTerms": "Glötzleweg"
            },
            {
              "nameInTerms": "Kandinskystraße"
            },
            {
              "nameInTerms": "Wilhelm-Busch-Straße"
            },
            {
              "nameInTerms": "Munckerstraße"
            },
            {
              "nameInTerms": "Gulbranssonstraße"
            },
            {
              "nameInTerms": "Parkstadt Solln"
            },
            {
              "nameInTerms": "Allescherstraße"
            },
            {
              "nameInTerms": "Stäblistraße"
            },
            {
              "nameInTerms": "Nesselwanger Straße"
            },
            {
              "nameInTerms": "Forstenried"
            },
            {
              "nameInTerms": "Eberlestraße"
            },
            {
              "nameInTerms": "Bleibtreustraße"
            },
            {
              "nameInTerms": "Stridbeckstraße"
            },
            {
              "nameInTerms": "Gilgstraße"
            },
            {
              "nameInTerms": "Waldfriedhof Solln"
            },
            {
              "nameInTerms": "Whistlerweg"
            },
            {
              "nameInTerms": "Solln Bf. (West)"
            },
            {
              "nameInTerms": "Plattlinger Straße"
            },
            {
              "nameInTerms": "Lorettoplatz"
            },
            {
              "nameInTerms": "Staffelseestraße"
            },
            {
              "nameInTerms": "Züricher Straße"
            },
            {
              "nameInTerms": "Limmatstraße"
            },
            {
              "nameInTerms": "Hatzelweg"
            },
            {
              "nameInTerms": "Kriegelsteinerstraße"
            },
            {
              "nameInTerms": "Bad Forstenried"
            },
            {
              "nameInTerms": "Neurieder Straße"
            },
            {
              "nameInTerms": "Forstenrieder Park"
            },
            {
              "nameInTerms": "Mindelheimer Straße"
            },
            {
              "nameInTerms": "Spielmannsauer Straße"
            },
            {
              "nameInTerms": "Marchioninistraße"
            },
            {
              "nameInTerms": "Max-Lebsche-Platz"
            },
            {
              "nameInTerms": "Zöllerstraße"
            },
            {
              "nameInTerms": "Ehrenmal"
            },
            {
              "nameInTerms": "Tischlerstraße"
            },
            {
              "nameInTerms": "Bellinzonastraße"
            },
            {
              "nameInTerms": "Forst-Kasten-Allee"
            },
            {
              "nameInTerms": "Maxhofstraße"
            },
            {
              "nameInTerms": "Gautinger Straße"
            },
            {
              "nameInTerms": "Vinzenz-Schüpfer-Straße"
            },
            {
              "nameInTerms": "Allgäuer Straße"
            },
            {
              "nameInTerms": "Kemptener Straße"
            },
            {
              "nameInTerms": "Tessiner Straße"
            },
            {
              "nameInTerms": "Appenzeller Straße"
            },
            {
              "nameInTerms": "Klinikum Großhadern Ost"
            },
            {
              "nameInTerms": "Klinikum Großhadern Nord"
            },
            {
              "nameInTerms": "Forstenrieder Allee"
            },
            {
              "nameInTerms": "Basler Straße"
            },
            {
              "nameInTerms": "Fürstenried West"
            },
            {
              "nameInTerms": "Großhadern"
            },
            {
              "nameInTerms": "Gelbhofstraße"
            },
            {
              "nameInTerms": "Am Ährenfeld"
            },
            {
              "nameInTerms": "Am Hedernfeld"
            },
            {
              "nameInTerms": "Haderunstraße"
            },
            {
              "nameInTerms": "Am Hedernfeld Nord"
            },
            {
              "nameInTerms": "Krokusstraße"
            },
            {
              "nameInTerms": "Klinikum Großhadern"
            },
            {
              "nameInTerms": "Hanna-Kirchner-Weg"
            },
            {
              "nameInTerms": "Terofalstraße"
            },
            {
              "nameInTerms": "Flemischweg"
            },
            {
              "nameInTerms": "Wastl-Witt-Straße"
            },
            {
              "nameInTerms": "Wildanger"
            },
            {
              "nameInTerms": "Drozzaweg"
            },
            {
              "nameInTerms": "Zinckgrafstraße"
            },
            {
              "nameInTerms": "Waldhüterstraße"
            },
            {
              "nameInTerms": "Offenbachstraße"
            },
            {
              "nameInTerms": "Pasinger Marienplatz"
            },
            {
              "nameInTerms": "Engelbertstraße"
            },
            {
              "nameInTerms": "Rathaus Pasing"
            },
            {
              "nameInTerms": "Planegger Straße"
            },
            {
              "nameInTerms": "Siegmannstraße"
            },
            {
              "nameInTerms": "Kraillinger Weg"
            },
            {
              "nameInTerms": "Siedlung am Haidelweg"
            },
            {
              "nameInTerms": "Seeholzenweg"
            },
            {
              "nameInTerms": "Perlschneiderstraße"
            },
            {
              "nameInTerms": "Blumenau"
            },
            {
              "nameInTerms": "Silberdistelstraße"
            },
            {
              "nameInTerms": "Scapinellistraße"
            },
            {
              "nameInTerms": "Krankenhaus Pasing"
            },
            {
              "nameInTerms": "Avenariusplatz"
            },
            {
              "nameInTerms": "Wehnerstraße"
            },
            {
              "nameInTerms": "Peslmüllerstraße"
            },
            {
              "nameInTerms": "Dachstraße"
            },
            {
              "nameInTerms": "Maria-Eich-Straße"
            },
            {
              "nameInTerms": "Heimburgstraße"
            },
            {
              "nameInTerms": "Varnhagenstraße"
            },
            {
              "nameInTerms": "Volmstraße"
            },
            {
              "nameInTerms": "Leienfelsstraße"
            },
            {
              "nameInTerms": "Betschartstraße"
            },
            {
              "nameInTerms": "Ravensburger Ring"
            },
            {
              "nameInTerms": "Mainaustraße"
            },
            {
              "nameInTerms": "Aubing-Ost-Straße"
            },
            {
              "nameInTerms": "Sipplinger Straße"
            },
            {
              "nameInTerms": "Wertheimer Straße"
            },
            {
              "nameInTerms": "Aubing"
            },
            {
              "nameInTerms": "Ubostraße"
            },
            {
              "nameInTerms": "Altenburgstraße"
            },
            {
              "nameInTerms": "Mariabrunner Straße"
            },
            {
              "nameInTerms": "Hohensteinstraße"
            },
            {
              "nameInTerms": "Kronwinkler Straße"
            },
            {
              "nameInTerms": "Veldensteinstraße"
            },
            {
              "nameInTerms": "Jaspersallee"
            },
            {
              "nameInTerms": "Wiesentfelser Straße"
            },
            {
              "nameInTerms": "Westkreuz"
            },
            {
              "nameInTerms": "Ellis-Kaut-Straße"
            },
            {
              "nameInTerms": "Riesenburgstraße"
            },
            {
              "nameInTerms": "Trimburgstraße"
            },
            {
              "nameInTerms": "Kunreuthstraße"
            },
            {
              "nameInTerms": "Neuaubing West"
            },
            {
              "nameInTerms": "Plankenfelser Straße"
            },
            {
              "nameInTerms": "Neuaubing"
            },
            {
              "nameInTerms": "Limesstraße"
            },
            {
              "nameInTerms": "Germeringer Weg"
            },
            {
              "nameInTerms": "Bergsonstraße"
            },
            {
              "nameInTerms": "Elisabeth-Jost-Straße"
            },
            {
              "nameInTerms": "Gilchinger Straße"
            },
            {
              "nameInTerms": "Überlinger Weg"
            },
            {
              "nameInTerms": "Allinger Straße"
            },
            {
              "nameInTerms": "Joseph-Suder-Bogen"
            },
            {
              "nameInTerms": "Freiham"
            },
            {
              "nameInTerms": "Ilse-Fehling-Straße"
            },
            {
              "nameInTerms": "Asmarstraße"
            },
            {
              "nameInTerms": "Staufener Straße"
            },
            {
              "nameInTerms": "Sumpfmeisenweg"
            },
            {
              "nameInTerms": "Englburgstraße"
            },
            {
              "nameInTerms": "Ziegeleistraße"
            },
            {
              "nameInTerms": "Hellensteinstraße"
            },
            {
              "nameInTerms": "Federseestraße"
            },
            {
              "nameInTerms": "Tettnanger Straße"
            },
            {
              "nameInTerms": "Erlbachstraße"
            },
            {
              "nameInTerms": "Hörweg"
            },
            {
              "nameInTerms": "Pirolstraße"
            },
            {
              "nameInTerms": "Otto-Meitinger-Straße"
            },
            {
              "nameInTerms": "Krähenweg"
            },
            {
              "nameInTerms": "Helmut-Schmidt-Allee"
            },
            {
              "nameInTerms": "Eichelhäherstraße"
            },
            {
              "nameInTerms": "Bildungscampus Freiham"
            },
            {
              "nameInTerms": "Clarita-Bernhard-Straße"
            },
            {
              "nameInTerms": "Ehrenbürgstraße"
            },
            {
              "nameInTerms": "Freiham Bf (Süd)"
            },
            {
              "nameInTerms": "Aubinger Allee"
            },
            {
              "nameInTerms": "Hans-Steinkohl-Straße"
            },
            {
              "nameInTerms": "Annemarie-Renger-Straße"
            },
            {
              "nameInTerms": "Freiham Süd"
            },
            {
              "nameInTerms": "Freiham, Möbel Höffner"
            },
            {
              "nameInTerms": "Karwinskistraße West"
            },
            {
              "nameInTerms": "Benderstraße"
            },
            {
              "nameInTerms": "Im Wismat"
            },
            {
              "nameInTerms": "Thuillestraße"
            },
            {
              "nameInTerms": "Bauseweinallee"
            },
            {
              "nameInTerms": "Stücklenstraße"
            },
            {
              "nameInTerms": "Heerstraße West"
            },
            {
              "nameInTerms": "Karwinskistraße Ost"
            },
            {
              "nameInTerms": "Korbmacherweg"
            },
            {
              "nameInTerms": "Kleiberweg"
            },
            {
              "nameInTerms": "Pasing Bf Nord"
            },
            {
              "nameInTerms": "Orthstraße"
            },
            {
              "nameInTerms": "Marsopstraße"
            },
            {
              "nameInTerms": "Menterstraße"
            },
            {
              "nameInTerms": "Langwied"
            },
            {
              "nameInTerms": "Marschnerstraße"
            },
            {
              "nameInTerms": "Rubensstraße"
            },
            {
              "nameInTerms": "Polkostraße"
            },
            {
              "nameInTerms": "Alte Allee"
            },
            {
              "nameInTerms": "Friedhof Obermenzing"
            },
            {
              "nameInTerms": "Bertha-von-Suttner-Weg"
            },
            {
              "nameInTerms": "Blutenburg"
            },
            {
              "nameInTerms": "Wöhlerstraße"
            },
            {
              "nameInTerms": "Dorfstraße"
            },
            {
              "nameInTerms": "Lochhausen"
            },
            {
              "nameInTerms": "Sarasatestraße"
            },
            {
              "nameInTerms": "Schloss Blutenburg"
            },
            {
              "nameInTerms": "Von-Kahr-Straße"
            },
            {
              "nameInTerms": "Campingplatz Obermenzing"
            },
            {
              "nameInTerms": "Lochhausener Straße"
            },
            {
              "nameInTerms": "Steirerstraße"
            },
            {
              "nameInTerms": "Friedhof Untermenzing"
            },
            {
              "nameInTerms": "Pfarrer-Grimm-Straße"
            },
            {
              "nameInTerms": "Willi-Wien-Straße"
            },
            {
              "nameInTerms": "Esmarchstraße"
            },
            {
              "nameInTerms": "Vesaliusstraße"
            },
            {
              "nameInTerms": "St.-Johann-Straße"
            },
            {
              "nameInTerms": "Höcherstraße"
            },
            {
              "nameInTerms": "Franz-Nißl-Straße"
            },
            {
              "nameInTerms": "Kleselstraße"
            },
            {
              "nameInTerms": "Otto-Warburg-Straße"
            },
            {
              "nameInTerms": "Servetstraße"
            },
            {
              "nameInTerms": "Gerlachweg"
            },
            {
              "nameInTerms": "Hauseggerstraße"
            },
            {
              "nameInTerms": "Riederstraße"
            },
            {
              "nameInTerms": "Pasinger Heuweg"
            },
            {
              "nameInTerms": "Augustenfelder Straße"
            },
            {
              "nameInTerms": "Karl-Hänel-Straße"
            },
            {
              "nameInTerms": "Pregerstraße"
            },
            {
              "nameInTerms": "Auenbruggerstraße"
            },
            {
              "nameInTerms": "Eversbuschstraße"
            },
            {
              "nameInTerms": "Georg-Reismüller-Straße"
            },
            {
              "nameInTerms": "Nusselstraße"
            },
            {
              "nameInTerms": "Schmaedelstraße"
            },
            {
              "nameInTerms": "Naßlstraße"
            },
            {
              "nameInTerms": "Peter-Anders-Straße"
            },
            {
              "nameInTerms": "Paul-Gerhardt-Allee"
            },
            {
              "nameInTerms": "Am Durchblick"
            },
            {
              "nameInTerms": "Josef-Lang-Straße"
            },
            {
              "nameInTerms": "Spiegelbergstraße"
            },
            {
              "nameInTerms": "Goteboldstraße"
            },
            {
              "nameInTerms": "Paulaner Brauerei"
            },
            {
              "nameInTerms": "Langwied Ortsmitte"
            },
            {
              "nameInTerms": "Osterangerstraße"
            },
            {
              "nameInTerms": "Eschenrieder Straße"
            },
            {
              "nameInTerms": "Krauss-Maffei-Straße Ost"
            },
            {
              "nameInTerms": "Krauss-Maffei-Straße"
            },
            {
              "nameInTerms": "Erna-Eckstein-Straße"
            },
            {
              "nameInTerms": "Berduxstraße"
            },
            {
              "nameInTerms": "Hohenadelweg"
            },
            {
              "nameInTerms": "St. Wolfgang"
            },
            {
              "nameInTerms": "Stieglstraße"
            },
            {
              "nameInTerms": "Am Münchfeld"
            },
            {
              "nameInTerms": "Obermenzing"
            },
            {
              "nameInTerms": "Frauendorferstraße"
            },
            {
              "nameInTerms": "Tannenweg"
            },
            {
              "nameInTerms": "Fasanenstraße"
            },
            {
              "nameInTerms": "Reginbaldstraße"
            },
            {
              "nameInTerms": "Heerstraße"
            },
            {
              "nameInTerms": "Allach"
            },
            {
              "nameInTerms": "Allach Bf. Ost"
            },
            {
              "nameInTerms": "Kunstmannstraße"
            },
            {
              "nameInTerms": "Finsterwalderstraße"
            },
            {
              "nameInTerms": "Karl-von-Roth-Straße"
            },
            {
              "nameInTerms": "Krautheimstraße"
            },
            {
              "nameInTerms": "Karlsfeld"
            },
            {
              "nameInTerms": "Von-Reuter-Straße"
            },
            {
              "nameInTerms": "Penzoltstraße"
            },
            {
              "nameInTerms": "Korbinian-Beer-Straße"
            },
            {
              "nameInTerms": "Gruithuisenstraße"
            },
            {
              "nameInTerms": "Manzostraße"
            },
            {
              "nameInTerms": "Untermenzing"
            },
            {
              "nameInTerms": "Zaunerstraße"
            },
            {
              "nameInTerms": "Waldhornstraße"
            },
            {
              "nameInTerms": "Untermenzinger Straße"
            },
            {
              "nameInTerms": "Lauinger Straße"
            },
            {
              "nameInTerms": "Dillinger Straße"
            },
            {
              "nameInTerms": "Ohlauer Straße"
            },
            {
              "nameInTerms": "Donauwörther Straße"
            },
            {
              "nameInTerms": "Hortigstraße"
            },
            {
              "nameInTerms": "Rueßstraße"
            },
            {
              "nameInTerms": "Angerlohstraße"
            },
            {
              "nameInTerms": "Tubeufstraße"
            },
            {
              "nameInTerms": "Vogelloh"
            },
            {
              "nameInTerms": "Allacher Forstweg"
            },
            {
              "nameInTerms": "Storchenweg"
            },
            {
              "nameInTerms": "Am Neubruch"
            },
            {
              "nameInTerms": "Eininger Straße"
            },
            {
              "nameInTerms": "Max-Born-Straße"
            },
            {
              "nameInTerms": "Ferchenbachstraße"
            },
            {
              "nameInTerms": "Rangierbahnhof"
            },
            {
              "nameInTerms": "Haylerstraße"
            },
            {
              "nameInTerms": "Kristallstraße"
            },
            {
              "nameInTerms": "Siedlung Ludwigsfeld"
            },
            {
              "nameInTerms": "Achatstraße"
            },
            {
              "nameInTerms": "Feldmochinger See"
            },
            {
              "nameInTerms": "Opalstraße"
            },
            {
              "nameInTerms": "MAN-Siedlung"
            },
            {
              "nameInTerms": "Karlsfelder Straße"
            },
            {
              "nameInTerms": "Kaiserhölzlstraße"
            },
            {
              "nameInTerms": "Schwarzhölzlstraße"
            },
            {
              "nameInTerms": "Grashofstraße"
            },
            {
              "nameInTerms": "Faganastraße"
            },
            {
              "nameInTerms": "Bergwachtstraße"
            },
            {
              "nameInTerms": "Josef-Frankl-Straße"
            },
            {
              "nameInTerms": "Lerchenstraße"
            },
            {
              "nameInTerms": "Georg-Zech-Allee"
            },
            {
              "nameInTerms": "Hochmuttinger Straße"
            },
            {
              "nameInTerms": "Ludwig-Beck-Straße"
            },
            {
              "nameInTerms": "Neuherberg, Helmholtz-Zentrum"
            },
            {
              "nameInTerms": "Unterföhring, Lohwiesenweg"
            },
            {
              "nameInTerms": "Taufkirchen, Lilienthalstraße Süd"
            },
            {
              "nameInTerms": "Oberhaching, Grünwalder Weg"
            },
            {
              "nameInTerms": "Unterföhring"
            },
            {
              "nameInTerms": "Aschheim, Gymnasium"
            },
            {
              "nameInTerms": "Unterföhring, Siedlerstraße"
            },
            {
              "nameInTerms": "Unterföhring, Föhringer Allee"
            },
            {
              "nameInTerms": "Unterföhring,Alte Münchner Str"
            },
            {
              "nameInTerms": "Unterföhring, Hofäckerallee"
            },
            {
              "nameInTerms": "Unterföhring, Bergstraße"
            },
            {
              "nameInTerms": "Unterföhring, Ahornstraße Ost"
            },
            {
              "nameInTerms": "Unterföhring, Ahornstraße"
            },
            {
              "nameInTerms": "Unterföhring, Fichtenstraße"
            },
            {
              "nameInTerms": "Unterföhring, Feringastr.Ost"
            },
            {
              "nameInTerms": "Unterföhring, Feringastraße"
            },
            {
              "nameInTerms": "Dornach, Einsteinring Nord"
            },
            {
              "nameInTerms": "Unterföhring, Kanal"
            },
            {
              "nameInTerms": "Aschheim, Gartenstraße"
            },
            {
              "nameInTerms": "Unterföhring, Gutenbergstraße"
            },
            {
              "nameInTerms": "Feldkirchen"
            },
            {
              "nameInTerms": "Aschheim, Saturnstraße"
            },
            {
              "nameInTerms": "Dornach, Erdinger Landstr."
            },
            {
              "nameInTerms": "Dornach, K.-Hammerschmidt-Str."
            },
            {
              "nameInTerms": "Dornach, Bürgerhaus"
            },
            {
              "nameInTerms": "Aschheim, Siedl.Tassilostraße"
            },
            {
              "nameInTerms": "Aschheim, Mitte"
            },
            {
              "nameInTerms": "Aschheim, Erdinger Straße"
            },
            {
              "nameInTerms": "Aschheim, Weidachstraße"
            },
            {
              "nameInTerms": "Aschheim, XXXLutz"
            },
            {
              "nameInTerms": "Gronsdorf"
            },
            {
              "nameInTerms": "Aschheim, Sportpark"
            },
            {
              "nameInTerms": "Haar"
            },
            {
              "nameInTerms": "Gronsdorf, Sofienstr."
            },
            {
              "nameInTerms": "Feldkirchen, Zeppelinstraße"
            },
            {
              "nameInTerms": "Gronsdorf, Kirche"
            },
            {
              "nameInTerms": "Feldkirchen, Jahnstraße"
            },
            {
              "nameInTerms": "Salmdorf, Kirche"
            },
            {
              "nameInTerms": "Ottendichl, A.-Stifter-Str."
            },
            {
              "nameInTerms": "Ottendichl, Kirche"
            },
            {
              "nameInTerms": "Haar, Klinikum"
            },
            {
              "nameInTerms": "Ottendichl, A.-Kasperbauer-Str"
            },
            {
              "nameInTerms": "Haar, Annelies-Kupper-Allee"
            },
            {
              "nameInTerms": "Haar, Sankt-Konrad-Straße"
            },
            {
              "nameInTerms": "Feldkirchen, Münchner Straße"
            },
            {
              "nameInTerms": "Feldkirchen, Kapellenstraße"
            },
            {
              "nameInTerms": "Feldkirchen, Hohenlindner Str."
            },
            {
              "nameInTerms": "Feldkirchen, Emeranstraße"
            },
            {
              "nameInTerms": "Feldkirchen, Fasanweg"
            },
            {
              "nameInTerms": "Dornach, Humboldtstraße"
            },
            {
              "nameInTerms": "Haar, Leibstraße"
            },
            {
              "nameInTerms": "Dornach, Ohmstraße"
            },
            {
              "nameInTerms": "Haar, Joh.-Seb.-Bach-Straße"
            },
            {
              "nameInTerms": "Haar, F.-Kobell-Str./Waldfr."
            },
            {
              "nameInTerms": "Haar, Freibadstraße"
            },
            {
              "nameInTerms": "Haar, Am See"
            },
            {
              "nameInTerms": "Haar, Wasserburger Straße"
            },
            {
              "nameInTerms": "Haar, Ludwig-Moser-Straße"
            },
            {
              "nameInTerms": "Haar, H.Stießb.-Str.(Schleife)"
            },
            {
              "nameInTerms": "Haar, Hans-Stießberger-Straße"
            },
            {
              "nameInTerms": "Keferloh"
            },
            {
              "nameInTerms": "Putzbrunn, M.-Haslbeck-Straße"
            },
            {
              "nameInTerms": "Feldkirchen, Dornacher Straße"
            },
            {
              "nameInTerms": "Putzbrunn, Wernh.-v.-Braun-Str"
            },
            {
              "nameInTerms": "Putzbrunn, Kirchenzentrum"
            },
            {
              "nameInTerms": "Dornach, Einsteinring West"
            },
            {
              "nameInTerms": "Putzbrunn, Eichenstraße"
            },
            {
              "nameInTerms": "Dornach, Einsteinring Süd"
            },
            {
              "nameInTerms": "Putzbrunn, Birkenweg"
            },
            {
              "nameInTerms": "Dornach, Bahnhofstr."
            },
            {
              "nameInTerms": "Ottobrunn, Waldstraße"
            },
            {
              "nameInTerms": "Dornach, Margaretha-Ley-Ring"
            },
            {
              "nameInTerms": "Ottobrunn, Lenbachallee"
            },
            {
              "nameInTerms": "Ottobrunn, Am Brunneck"
            },
            {
              "nameInTerms": "Ottobr.,A.Brunneck/Uhlands."
            },
            {
              "nameInTerms": "Ottobrunn, Karl-Stieler-Str."
            },
            {
              "nameInTerms": "Ottobrunn, Alte Landstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Hans-Kandler-Weg"
            },
            {
              "nameInTerms": "Feldkirchen, Mozartstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Ottostraße"
            },
            {
              "nameInTerms": "Feldkirchen, Gewerbegeb. Süd"
            },
            {
              "nameInTerms": "Haar, Wieselweg"
            },
            {
              "nameInTerms": "Feldkirchen, Olympiastraße"
            },
            {
              "nameInTerms": "Ottobrunn, Finkenstraße"
            },
            {
              "nameInTerms": "Dornach, Otto-Hahn-Str."
            },
            {
              "nameInTerms": "Ottobrunn, Elbeweg"
            },
            {
              "nameInTerms": "Feldkirchen, F.-Schüle-Str."
            },
            {
              "nameInTerms": "Neubiberg"
            },
            {
              "nameInTerms": "Ottobrunn, Phönix-Bad"
            },
            {
              "nameInTerms": "Ottobrunn, Isarweg"
            },
            {
              "nameInTerms": "Ottobrunn, Robert-Koch-Str."
            },
            {
              "nameInTerms": "Ottobrunn, Parkfriedhof"
            },
            {
              "nameInTerms": "Haar, Kirchenstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Siemensstraße"
            },
            {
              "nameInTerms": "Taufkirchen, Hugo-Junkers-Str."
            },
            {
              "nameInTerms": "Haar, Vockestraße"
            },
            {
              "nameInTerms": "Ottobrunn"
            },
            {
              "nameInTerms": "Haar, Waldstraße"
            },
            {
              "nameInTerms": "Salmdorf, Siedlung"
            },
            {
              "nameInTerms": "Haar, Max-Isserlin-Straße"
            },
            {
              "nameInTerms": "Haar, Rechnerstraße"
            },
            {
              "nameInTerms": "Haar, Gymnasium"
            },
            {
              "nameInTerms": "Ottobrunn, Jahnstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Bahnhofstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Ortsmitte"
            },
            {
              "nameInTerms": "Ottobrunn, Lindenstr."
            },
            {
              "nameInTerms": "Riemerling, Appeltwiese"
            },
            {
              "nameInTerms": "Ottobrunn, Hubertusstraße"
            },
            {
              "nameInTerms": "Riemerling, Otto-Hahn-Straße"
            },
            {
              "nameInTerms": "Riemerling, Rudolf-Diesel-Str."
            },
            {
              "nameInTerms": "Ottobrunn, Einsteinstraße"
            },
            {
              "nameInTerms": "Neubiberg, Kaiserstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Röntgenstraße"
            },
            {
              "nameInTerms": "Neubiberg, Schulzstraße"
            },
            {
              "nameInTerms": "Neubiberg, Hauptstraße"
            },
            {
              "nameInTerms": "Neubiberg, Anzengruberstr."
            },
            {
              "nameInTerms": "Neubiberg, Wotanstraße"
            },
            {
              "nameInTerms": "Neubiberg, Barbarossastraße"
            },
            {
              "nameInTerms": "Neubiberg, Lena-Christ-Straße"
            },
            {
              "nameInTerms": "Solalinden, Andr.-Wagner-Str."
            },
            {
              "nameInTerms": "Putzbrunn, Neubiberger Straße"
            },
            {
              "nameInTerms": "Solalinden, Am Hochstand"
            },
            {
              "nameInTerms": "Haar, Ahrntaler Platz"
            },
            {
              "nameInTerms": "Oedenstockach"
            },
            {
              "nameInTerms": "Haar, Lise-Meitner-Weg"
            },
            {
              "nameInTerms": "Unterhaching, Gewerbeg. West"
            },
            {
              "nameInTerms": "Putzbrunn,Seemannsiedl."
            },
            {
              "nameInTerms": "Putzbrunn, Solalindenstr."
            },
            {
              "nameInTerms": "Ottobrunn, Erlenstr."
            },
            {
              "nameInTerms": "Neubiberg, Walkürenstr."
            },
            {
              "nameInTerms": "Neubiberg, Am Hachinger Bach"
            },
            {
              "nameInTerms": "Neubiberg, Gymnasium"
            },
            {
              "nameInTerms": "Neubiberg, Realschule"
            },
            {
              "nameInTerms": "Ottobrunn, F.-Ebert-Platz"
            },
            {
              "nameInTerms": "Ottobrunn, Kleiststraße"
            },
            {
              "nameInTerms": "Ottobrunn, Marie-Curie-Str."
            },
            {
              "nameInTerms": "Ottobrunn, Tulpenweg"
            },
            {
              "nameInTerms": "Putzbrunn, Waldpark"
            },
            {
              "nameInTerms": "Riemerling, Th.-Heuss-Str."
            },
            {
              "nameInTerms": "Putzbrunn, Brennerei"
            },
            {
              "nameInTerms": "Putzbrunn, Waldkolonie"
            },
            {
              "nameInTerms": "Putzbrunn, Hohenbrunner Straße"
            },
            {
              "nameInTerms": "Neubiberg,Brunhildenstr."
            },
            {
              "nameInTerms": "Putzbrunn, Isarweg"
            },
            {
              "nameInTerms": "Neubiberg, Marktplatz"
            },
            {
              "nameInTerms": "Putzbrunn, Tannenstraße"
            },
            {
              "nameInTerms": "Neubiberg, Universitätsstraße"
            },
            {
              "nameInTerms": "Putzbrunn, Grasbrunner Str."
            },
            {
              "nameInTerms": "Neubiberg, Lilienthalstraße"
            },
            {
              "nameInTerms": "Neubiberg, Campeon West"
            },
            {
              "nameInTerms": "Neubiberg, Universität Bw-Ost"
            },
            {
              "nameInTerms": "Neubiberg, Campeon"
            },
            {
              "nameInTerms": "Fasanenpark"
            },
            {
              "nameInTerms": "Neubiberg, Rathaus"
            },
            {
              "nameInTerms": "Neubiberg, W.-Heisenberg-W."
            },
            {
              "nameInTerms": "Brunnthal, Abzw. Waldbrunn"
            },
            {
              "nameInTerms": "Gudrunsiedlung"
            },
            {
              "nameInTerms": "Brunnthal, Abzw.Gudrunsiedlg."
            },
            {
              "nameInTerms": "Unterhaching"
            },
            {
              "nameInTerms": "Brunnthal, Zusestraße"
            },
            {
              "nameInTerms": "Brunnthal, E.-Sänger-Ring"
            },
            {
              "nameInTerms": "Putzbrunn, Hermann-Oberth-Str."
            },
            {
              "nameInTerms": "Taufkirchen"
            },
            {
              "nameInTerms": "Potzham, Bergstraße"
            },
            {
              "nameInTerms": "Potzham, Wettersteinstraße"
            },
            {
              "nameInTerms": "Potzham, Wallbergstraße"
            },
            {
              "nameInTerms": "Furth"
            },
            {
              "nameInTerms": "Deisenhofen"
            },
            {
              "nameInTerms": "Taufkirchen, Eichenstraße"
            },
            {
              "nameInTerms": "Bergham, Im Mitterfeld"
            },
            {
              "nameInTerms": "Potzham, Hochstraße"
            },
            {
              "nameInTerms": "Taufkirchen, Friedhof"
            },
            {
              "nameInTerms": "Taufkirchen, Oberweg"
            },
            {
              "nameInTerms": "Taufkirchen, Kirschenstraße"
            },
            {
              "nameInTerms": "Solalinden, Am Buchenhain"
            },
            {
              "nameInTerms": "Unterhaching, Riemenschneiderstraße"
            },
            {
              "nameInTerms": "Unterhaching, Bussardstraße"
            },
            {
              "nameInTerms": "Unterhaching, C.-Duisberg-Str."
            },
            {
              "nameInTerms": "Haar, Jagdfeldzentrum"
            },
            {
              "nameInTerms": "Unterhaching, Sommerstraße"
            },
            {
              "nameInTerms": "Unterhaching, St.-Alto-Straße"
            },
            {
              "nameInTerms": "Oberhaching, Abt-Petto-Straße"
            },
            {
              "nameInTerms": "Unterhaching, Pittinger Platz"
            },
            {
              "nameInTerms": "Unterhaching, Kirchlandweg"
            },
            {
              "nameInTerms": "Unterhaching, Jahnstraße"
            },
            {
              "nameInTerms": "Grünwald, Schlossstraße"
            },
            {
              "nameInTerms": "Unterhaching, Ottobrunner Str."
            },
            {
              "nameInTerms": "Unterhaching, Finsinger Weg"
            },
            {
              "nameInTerms": "Unterhaching, Biberger Straße"
            },
            {
              "nameInTerms": "Unterhaching, Truderinger Str."
            },
            {
              "nameInTerms": "Unterhaching, Am Sportpark"
            },
            {
              "nameInTerms": "Unterhaching, Goerdelerstraße"
            },
            {
              "nameInTerms": "Unterhaching, Mühlweg"
            },
            {
              "nameInTerms": "Unterhaching, Freibad"
            },
            {
              "nameInTerms": "Unterhaching, Oberweg"
            },
            {
              "nameInTerms": "Unterhaching, Friedhof"
            },
            {
              "nameInTerms": "Ottobrunn, Daimlerstr."
            },
            {
              "nameInTerms": "Ottobrunn, Rathausstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Mozartstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Theodor-Körner-Str."
            },
            {
              "nameInTerms": "Bergham, Veilchenweg"
            },
            {
              "nameInTerms": "Riemerling, Altenheim"
            },
            {
              "nameInTerms": "Taufkirchen, Lilienthalstr."
            },
            {
              "nameInTerms": "Taufkirchen, Eschenstraße"
            },
            {
              "nameInTerms": "Bergham, Riegerweg"
            },
            {
              "nameInTerms": "Taufkirchen, Akazienstraße"
            },
            {
              "nameInTerms": "Taufkirchen, Lärchenweg/VHS"
            },
            {
              "nameInTerms": "Taufkirchen, Keltenring"
            },
            {
              "nameInTerms": "Taufkirchen, Realschule"
            },
            {
              "nameInTerms": "Winning, Hinterm Hofanger"
            },
            {
              "nameInTerms": "Taufkirchen, Rathaus"
            },
            {
              "nameInTerms": "Taufkirchen, Kriegerdenkmal"
            },
            {
              "nameInTerms": "Bergham, Edelweißstraße"
            },
            {
              "nameInTerms": "Bergham, Rosenstraße"
            },
            {
              "nameInTerms": "Winning, Zacherlweg"
            },
            {
              "nameInTerms": "Winning, Aurikelstraße"
            },
            {
              "nameInTerms": "Winning, Riegerweg/Altersheim"
            },
            {
              "nameInTerms": "Taufkirchen, Hainbuchenstraße"
            },
            {
              "nameInTerms": "Unterhaching, Schule am Sportpark"
            },
            {
              "nameInTerms": "Unterhaching, Postweg"
            },
            {
              "nameInTerms": "Taufk., W.-Messerschmitt-Str."
            },
            {
              "nameInTerms": "Taufkirchen, Bahnhofstraße"
            },
            {
              "nameInTerms": "Taufkirchen, Tegerns. Landstr."
            },
            {
              "nameInTerms": "Potzham, Tölzer Straße"
            },
            {
              "nameInTerms": "Potzham, Karwendelstraße"
            },
            {
              "nameInTerms": "Furth, Am Gries"
            },
            {
              "nameInTerms": "Oberhaching, Lanzenhaarer Str."
            },
            {
              "nameInTerms": "Oberhaching, Kybergstraße"
            },
            {
              "nameInTerms": "Taufkirchen, Ikea"
            },
            {
              "nameInTerms": "Oberhaching, Tisinstraße"
            },
            {
              "nameInTerms": "Taufkirchen, Platanenstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Hubertusplatz"
            },
            {
              "nameInTerms": "Oberhaching, St.-Rita-Weg"
            },
            {
              "nameInTerms": "Oberhaching, Kolpingring"
            },
            {
              "nameInTerms": "Grünwald, Josef-Sammer-Straße"
            },
            {
              "nameInTerms": "Grünwald, Gymnasium"
            },
            {
              "nameInTerms": "Grünwald, Rathaus"
            },
            {
              "nameInTerms": "Grünwald, Derbolfinger Pl."
            },
            {
              "nameInTerms": "Grünwald, Isarbrücke"
            },
            {
              "nameInTerms": "Grünwald, Bavariafilmplatz"
            },
            {
              "nameInTerms": "Grünwald, Forsthausstraße"
            },
            {
              "nameInTerms": "Grünwald, Robert-Koch-Straße"
            },
            {
              "nameInTerms": "Grünwald, Parkplatz"
            },
            {
              "nameInTerms": "Grünwald, Dr.-Hans-Staub-Str."
            },
            {
              "nameInTerms": "Grünwald, Ludwig-Thoma-Straße"
            },
            {
              "nameInTerms": "Grünwald, Wörnbrunner Straße"
            },
            {
              "nameInTerms": "Grünwald, Hirtenweg"
            },
            {
              "nameInTerms": "Grünwald, Friedhof"
            },
            {
              "nameInTerms": "Gräfelfing, Hügelstraße"
            },
            {
              "nameInTerms": "Unterföhring, Apianstraße"
            },
            {
              "nameInTerms": "Unterföhring, Mitterfeldallee"
            },
            {
              "nameInTerms": "Unterföhring, Tulpenstraße"
            },
            {
              "nameInTerms": "Unterföhring, Rivastraße"
            },
            {
              "nameInTerms": "Pullach, Saarlandstraße"
            },
            {
              "nameInTerms": "Unterföhring, Blumenstraße"
            },
            {
              "nameInTerms": "Unterföhring, Rathaus"
            },
            {
              "nameInTerms": "Unterföhring, Etzweg"
            },
            {
              "nameInTerms": "Unterföhring, Dieselstraße"
            },
            {
              "nameInTerms": "Unterföhring, Medienallee"
            },
            {
              "nameInTerms": "Unterföhring, ZDF-Straße"
            },
            {
              "nameInTerms": "Unterföhring, Sportzentrum"
            },
            {
              "nameInTerms": "Unterföhring, Feldstraße"
            },
            {
              "nameInTerms": "Unterföhring, Nelkenstraße"
            },
            {
              "nameInTerms": "Unterföhring, Beta-Straße"
            },
            {
              "nameInTerms": "Unterföhring, Straßäckerallee"
            },
            {
              "nameInTerms": "Großhesselohe, Isartalbahnhof"
            },
            {
              "nameInTerms": "Neuried, Fichtenstraße"
            },
            {
              "nameInTerms": "Neuried, Falkenweg"
            },
            {
              "nameInTerms": "Neuried, Hainbuchenring"
            },
            {
              "nameInTerms": "Neuried, Dr.-Rehm-Str."
            },
            {
              "nameInTerms": "Pullach, Jakobusplatz"
            },
            {
              "nameInTerms": "Gräfelfing, Spitzackerstraße"
            },
            {
              "nameInTerms": "Unterföhring, H.-Hildebrand-W."
            },
            {
              "nameInTerms": "Pullach, Gymnasium"
            },
            {
              "nameInTerms": "Großhesselohe, Wettersteinstr."
            },
            {
              "nameInTerms": "Großhesselohe, Georgenstraße"
            },
            {
              "nameInTerms": "Großhesselohe, Am Grundelberg"
            },
            {
              "nameInTerms": "Großhesselohe, Marienstraße"
            },
            {
              "nameInTerms": "Pullach, Hans-Keis-Straße"
            },
            {
              "nameInTerms": "Pullach, Freizeitbad"
            },
            {
              "nameInTerms": "Pullach, Metzstraße"
            },
            {
              "nameInTerms": "Pullach"
            },
            {
              "nameInTerms": "Pullach, Gartenstr./Rathaus"
            },
            {
              "nameInTerms": "Pullach, P.-Rupert-Mayer-Str."
            },
            {
              "nameInTerms": "Pullach, Franz-Höllriegel-Str."
            },
            {
              "nameInTerms": "Pullach (S) Bedarfshalt"
            },
            {
              "nameInTerms": "Pullach, Jaiserstraße"
            },
            {
              "nameInTerms": "Pullach, Römerstraße"
            },
            {
              "nameInTerms": "Pullach, Mozartstraße"
            },
            {
              "nameInTerms": "Pullach, Tannenstraße"
            },
            {
              "nameInTerms": "Neuried, Mangfallstraße"
            },
            {
              "nameInTerms": "Höllriegelskreuth"
            },
            {
              "nameInTerms": "Neuried, Fliederstraße"
            },
            {
              "nameInTerms": "Neuried, Ammerseestraße"
            },
            {
              "nameInTerms": "Neuried, Waldhauserstraße"
            },
            {
              "nameInTerms": "Neuried, Ortsmitte"
            },
            {
              "nameInTerms": "Neuried, Kraillinger Weg"
            },
            {
              "nameInTerms": "Neuried, Starnberger Weg"
            },
            {
              "nameInTerms": "Neuried, Neuer Friedhof"
            },
            {
              "nameInTerms": "Pullach, Wolfratshauser Straße"
            },
            {
              "nameInTerms": "Neuried, Am Haderner Winkel"
            },
            {
              "nameInTerms": "Martinsried, Am Klopferspitz"
            },
            {
              "nameInTerms": "Martinsried, Ortsmitte"
            },
            {
              "nameInTerms": "Martinsried, Fraunhoferstraße"
            },
            {
              "nameInTerms": "Martinsried, Keplerweg"
            },
            {
              "nameInTerms": "Martinsried, Kopernikusweg"
            },
            {
              "nameInTerms": "Planegg, Friedhof"
            },
            {
              "nameInTerms": "Neuried, Laubenweg"
            },
            {
              "nameInTerms": "Planegg, Behringstraße"
            },
            {
              "nameInTerms": "Planegg, Schulangerweg"
            },
            {
              "nameInTerms": "Planegg, Steinkirchen"
            },
            {
              "nameInTerms": "Planegg, Tandlerschlucht"
            },
            {
              "nameInTerms": "Martinsried, IZB"
            },
            {
              "nameInTerms": "Planegg, Bräuhausstraße"
            },
            {
              "nameInTerms": "Martinsried, LMU Martinsried"
            },
            {
              "nameInTerms": "Martinsried, Max-Planck-Inst."
            },
            {
              "nameInTerms": "Martinsried, Würmtalstraße"
            },
            {
              "nameInTerms": "Martinsried, Nord"
            },
            {
              "nameInTerms": "Gräfelfing, Neuer Friedhof"
            },
            {
              "nameInTerms": "Gräfelfing, Würmtalstraße"
            },
            {
              "nameInTerms": "Gräfelfing, Lohenstraße"
            },
            {
              "nameInTerms": "Gräfelfing, Am Haag"
            },
            {
              "nameInTerms": "Gräfelfing, Weinbuchweg"
            },
            {
              "nameInTerms": "Gräfelfing, Seeholzenstr."
            },
            {
              "nameInTerms": "Gräfelfing, A.-J.-Lippl-Str."
            },
            {
              "nameInTerms": "Gräfelfing, Pasinger Straße"
            },
            {
              "nameInTerms": "Gräfelfing, Jugendmusikschule"
            },
            {
              "nameInTerms": "Gräfelfing, Eichendorffplatz"
            },
            {
              "nameInTerms": "Gräfelfing, Sudetenstraße"
            },
            {
              "nameInTerms": "Gräfelfing, Rottenbucher Str."
            },
            {
              "nameInTerms": "Gräfelfing, Reichartstraße"
            },
            {
              "nameInTerms": "Planegg, Zweigstraße"
            },
            {
              "nameInTerms": "Planegg, Richard-Wagner-Str."
            },
            {
              "nameInTerms": "Lochham"
            },
            {
              "nameInTerms": "Planegg, Ruffiniallee"
            },
            {
              "nameInTerms": "Planegg, Hutfeldstraße"
            },
            {
              "nameInTerms": "Planegg, Thürheimstraße"
            },
            {
              "nameInTerms": "Planegg, Germeringer Straße"
            },
            {
              "nameInTerms": "Planegg, Bahnhofstr."
            },
            {
              "nameInTerms": "Planegg, Kettelerstraße"
            },
            {
              "nameInTerms": "Gräfelfing, Waldstr."
            },
            {
              "nameInTerms": "Planegg, Kard.-Faulhaber-Str."
            },
            {
              "nameInTerms": "Gräfelfing, Freihamer Str."
            },
            {
              "nameInTerms": "Gräfelfing"
            },
            {
              "nameInTerms": "Gräfelfing, Rudolfstraße"
            },
            {
              "nameInTerms": "Lochham, Im Birket"
            },
            {
              "nameInTerms": "Lochham, Jahnplatz"
            },
            {
              "nameInTerms": "Lochham, Eichenstraße"
            },
            {
              "nameInTerms": "Lochham, Heitmeiersiedlung"
            },
            {
              "nameInTerms": "Lochham, Radlbäckstraße"
            },
            {
              "nameInTerms": "Lochham, Adalbert-Stifter-Str."
            },
            {
              "nameInTerms": "Lochham, Würmstraße"
            },
            {
              "nameInTerms": "Lochham, Starnberger Str."
            },
            {
              "nameInTerms": "Planegg"
            },
            {
              "nameInTerms": "Planegg (S) West"
            },
            {
              "nameInTerms": "Lochham, Am Kirchenhölzl"
            },
            {
              "nameInTerms": "Gräfelfing, Finkenstraße"
            },
            {
              "nameInTerms": "Lochham, Waldheimstraße"
            },
            {
              "nameInTerms": "Lochham, Leiblstraße"
            },
            {
              "nameInTerms": "Aschheim, Uhlandstraße"
            },
            {
              "nameInTerms": "Aschheim, Realschule"
            },
            {
              "nameInTerms": "Haar, Jagdfeldbad"
            },
            {
              "nameInTerms": "Haar, Bürgerhaus"
            },
            {
              "nameInTerms": "Planegg, Mathildenstr."
            },
            {
              "nameInTerms": "Haar, Rudolf-Gütlein-Str."
            },
            {
              "nameInTerms": "Planegg, Otto-Pippel-Str."
            },
            {
              "nameInTerms": "Planegg, Rudolfstr."
            },
            {
              "nameInTerms": "Haar, Sportpark"
            },
            {
              "nameInTerms": "Gräfelfing, Rathaus"
            },
            {
              "nameInTerms": "Oberhaching, Schlagerberg"
            },
            {
              "nameInTerms": "Haar, Klinikum Mitte"
            },
            {
              "nameInTerms": "Grünwald, Dr.-Max-Straße"
            },
            {
              "nameInTerms": "Pullach, Birkenallee"
            },
            {
              "nameInTerms": "Planegg, R.-Strauss-Str."
            },
            {
              "nameInTerms": "Deisenhofen, Josefstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Jägerstraße"
            },
            {
              "nameInTerms": "Oberhaching, Kugler Alm"
            },
            {
              "nameInTerms": "Oberhaching, Am Sportplatz"
            },
            {
              "nameInTerms": "Neuried, Maxhofweg"
            },
            {
              "nameInTerms": "Neuried, Zugspitzstraße"
            },
            {
              "nameInTerms": "Unterhaching, Fasanenstraße"
            },
            {
              "nameInTerms": "Unterföhring, Betriebshst. LS"
            },
            {
              "nameInTerms": "Deisenhofen, Bergstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Tölzer Straße"
            },
            {
              "nameInTerms": "Unterhaching, Parkstraße"
            },
            {
              "nameInTerms": "Ottobrunn, Finsinger Feld Ost"
            },
            {
              "nameInTerms": "Potzham, Hagweg"
            },
            {
              "nameInTerms": "Unterhaching, Eulenweg"
            },
            {
              "nameInTerms": "Unterhaching, Winterstraße"
            },
            {
              "nameInTerms": "Unterhaching, Unterführung"
            },
            {
              "nameInTerms": "Unterhaching, Jägerstraße"
            },
            {
              "nameInTerms": "Unterhaching, Von-Vollmar-Straße"
            },
            {
              "nameInTerms": "Unterhaching, Forststraße"
            },
            {
              "nameInTerms": "Unterhaching, Lilienthalstraße"
            },
            {
              "nameInTerms": "Unterhaching, Isartalstraße"
            },
            {
              "nameInTerms": "Unterhaching, Schulstraße"
            },
            {
              "nameInTerms": "Unterhaching, Ludwig-Specht-Straße"
            },
            {
              "nameInTerms": "Unterhaching, Witneystraße"
            },
            {
              "nameInTerms": "Unterhaching, Malvenweg"
            },
            {
              "nameInTerms": "Unterhaching, An der Hachinger Haid"
            },
            {
              "nameInTerms": "Unterhaching, Hallstattweg"
            },
            {
              "nameInTerms": "Unterhaching, Leuschnerstraße"
            },
            {
              "nameInTerms": "Unterhaching, Eponaweg"
            },
            {
              "nameInTerms": "Unterhaching, Hans-Durach-Straße"
            },
            {
              "nameInTerms": "Unterhaching, Bürgermeister-Prenn-Straße"
            },
            {
              "nameInTerms": "Unterhaching, Grünwalder Weg"
            },
            {
              "nameInTerms": "Potzham, Kottmühle"
            },
            {
              "nameInTerms": "Bergham, Alte Gärtnerei"
            },
            {
              "nameInTerms": "Bergham, Dammerbauerweg"
            },
            {
              "nameInTerms": "Taufkirchen, Banater Straße"
            },
            {
              "nameInTerms": "Taufkirchen, Rotdornweg"
            },
            {
              "nameInTerms": "Taufkirchen, Forstweg"
            },
            {
              "nameInTerms": "Oberhaching, Taufkirchner Weg"
            },
            {
              "nameInTerms": "Oberhaching, Forstweg"
            },
            {
              "nameInTerms": "Oberhaching, Schäftlarner Weg"
            },
            {
              "nameInTerms": "Oberhaching, Thingstraße"
            },
            {
              "nameInTerms": "Oberhaching, Wendelsteinstraße"
            },
            {
              "nameInTerms": "Oberhaching, Wallbergstraße"
            },
            {
              "nameInTerms": "Oberhaching, Laufzorner Straße"
            },
            {
              "nameInTerms": "Oberhaching, Fritz-König-Weg"
            },
            {
              "nameInTerms": "Oberhaching, Keltenring"
            },
            {
              "nameInTerms": "Furth, Im Loh"
            },
            {
              "nameInTerms": "Furth, Kreuzenstraße"
            },
            {
              "nameInTerms": "Furth, Im Winkel"
            },
            {
              "nameInTerms": "Furth, Oberanger"
            },
            {
              "nameInTerms": "Oberhaching, Holzstraße"
            },
            {
              "nameInTerms": "Oberhaching, Talanger"
            },
            {
              "nameInTerms": "Oberhaching, Am Berg"
            },
            {
              "nameInTerms": "Oberhaching, Am Büchl"
            },
            {
              "nameInTerms": "Oberhaching, Kirchweg"
            },
            {
              "nameInTerms": "Oberhaching, Auf dem Kyberg"
            },
            {
              "nameInTerms": "Deisenhofen, Kastanienallee"
            },
            {
              "nameInTerms": "Deisenhofen, Bolzweg"
            },
            {
              "nameInTerms": "Deisenhofen, Gleißentalstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Sauerlacher Str"
            },
            {
              "nameInTerms": "Deisenhofen, Jagdweg"
            },
            {
              "nameInTerms": "Deisenhofen, Lärchenstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Am Steig"
            },
            {
              "nameInTerms": "Deisenhofen, Tannenstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Waldsiedlung"
            },
            {
              "nameInTerms": "Deisenhofen, An der Römerstr."
            },
            {
              "nameInTerms": "Gut Laufzorn"
            },
            {
              "nameInTerms": "Deisenhofen (S) West"
            },
            {
              "nameInTerms": "Deisenhofen (S) Ost"
            },
            {
              "nameInTerms": "Krailling, Krälerstraße"
            },
            {
              "nameInTerms": "Krailling, Sonnwendstraße"
            },
            {
              "nameInTerms": "Krailling, Ludwig-von-Nagel-Straße"
            },
            {
              "nameInTerms": "Krailling, Friedenstraße"
            },
            {
              "nameInTerms": "Stockdorf"
            },
            {
              "nameInTerms": "Krailling, Lohfeldstraße"
            },
            {
              "nameInTerms": "Krailling, Gut Hüll"
            },
            {
              "nameInTerms": "Krailling, Waldsanatorium"
            },
            {
              "nameInTerms": "Krailling, KIM Konrad-Zuse-B."
            },
            {
              "nameInTerms": "KIM, Robert-Stirling-Ring"
            },
            {
              "nameInTerms": "Krailling, KIM Pionierstraße"
            },
            {
              "nameInTerms": "Krailling, Muggenthalerstraße"
            },
            {
              "nameInTerms": "Krailling, Heimstraße"
            },
            {
              "nameInTerms": "Krailling, Pentenrieder Straße"
            },
            {
              "nameInTerms": "Krailling, Rathaus"
            },
            {
              "nameInTerms": "Krailling, Margaretenstraße"
            },
            {
              "nameInTerms": "Krailling, Sperberweg"
            },
            {
              "nameInTerms": "Krailling, Mitterweg"
            },
            {
              "nameInTerms": "Krailling, Erlenweg"
            },
            {
              "nameInTerms": "Planegg, Münchener Straße"
            },
            {
              "nameInTerms": "Krailling, Bibliothek"
            },
            {
              "nameInTerms": "Krailling, Altenh. Maria Eich"
            },
            {
              "nameInTerms": "Krailling, Forst-Kasten-Straße"
            },
            {
              "nameInTerms": "Stockdorf, Forst-Kasten-Str."
            },
            {
              "nameInTerms": "Stockdorf, Heimstraße"
            },
            {
              "nameInTerms": "Stockdorf, Ganghofer Str."
            },
            {
              "nameInTerms": "Stockdorf, Oskar-M.-Graf-Str."
            },
            {
              "nameInTerms": "Stockdorf, Gautinger Straße"
            },
            {
              "nameInTerms": "Stockdorf, Baierplatz"
            },
            {
              "nameInTerms": "Stockdorf, Harmsplatz"
            },
            {
              "nameInTerms": "Krailling, Germeringer Straße"
            },
            {
              "nameInTerms": "Neuried, Stadtgrenze 936"
            },
            {
              "nameInTerms": "Bus Company Franken"
            },
            {
              "nameInTerms": "Harthaus"
            },
            {
              "nameInTerms": "Harthaus (S) Nord"
            },
            {
              "nameInTerms": "Harthaus (S) Süd"
            },
            {
              "nameInTerms": "Karlsfeld, Krenmoosstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Wehrstaudenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Parkstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Hans-Kudlich-Straße"
            },
            {
              "nameInTerms": "Karlsfeld, Bajuwarenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Evangelische Kirche"
            },
            {
              "nameInTerms": "Karlsfeld, St.-Anna-Kirche"
            },
            {
              "nameInTerms": "Karlsfeld, Falkenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Schwarzgrabenweg"
            },
            {
              "nameInTerms": "Karlsfeld, Schule"
            },
            {
              "nameInTerms": "Karlsfeld, Dieselstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Akazienstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Wiesenweg"
            },
            {
              "nameInTerms": "Karlsfeld, Röntgenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Fasanenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Lindenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Kiem-Pauli-Weg"
            },
            {
              "nameInTerms": "Karlsfeld, Schwarzhölzlstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Gartenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Rosenstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Rathaus"
            },
            {
              "nameInTerms": "Karlsfeld, Ludw.-Ganghofer-Str"
            },
            {
              "nameInTerms": "Karlsfeld, Sportpark"
            },
            {
              "nameInTerms": "Karlsfeld, Ostenstraße"
            },
            {
              "nameInTerms": "Karlsfeld (S) West"
            },
            {
              "nameInTerms": "Karlsfeld, Bachweg"
            },
            {
              "nameInTerms": "Karlsfeld, Einsteinstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Jägerstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Leinorstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Münchner Straße"
            },
            {
              "nameInTerms": "Karlsfeld, Waldstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Auwaldstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Reschenbachstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Rathausstraße"
            },
            {
              "nameInTerms": "Karlsfeld, Münchn. Str./Würmk."
            },
            {
              "nameInTerms": "Karlsfeld, Einkaufsmärkte"
            },
            {
              "nameInTerms": "Karlsfeld, Gymnasium"
            },
            {
              "nameInTerms": "Karlsfeld, Einkaufsmärkte West"
            },
            {
              "nameInTerms": "Feldkirchen, Rathaus"
            },
            {
              "nameInTerms": "Neuherberg, FC Bayern Campus"
            },
            {
              "nameInTerms": "Martinsried, Lena-Christ-Str."
            },
            {
              "nameInTerms": "Martinsried"
            },
            {
              "nameInTerms": "Furth, Auf der Wies"
            },
            {
              "nameInTerms": "Oberhaching, Hahilingastraße"
            },
            {
              "nameInTerms": "Oberhaching, Vogelanger"
            },
            {
              "nameInTerms": "Oberhaching, Äußerer Stockweg"
            },
            {
              "nameInTerms": "Oberhaching, Linienstraße"
            },
            {
              "nameInTerms": "Oberhaching, Kirchplatz"
            },
            {
              "nameInTerms": "Oberhaching, Hohenwaldstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Hofmarkstraße"
            },
            {
              "nameInTerms": "Deisenhofen, Ludwig-Thoma-Str."
            },
            {
              "nameInTerms": "Oberhaching, Schmidweg"
            },
            {
              "nameInTerms": "München, IT-Zentrum"
            },
            {
              "nameInTerms": "München, BTZ Lemgostraße"
            },
            {
              "nameInTerms": "Gräfelfing, Wandlhamerstraße"
            },
            {
              "nameInTerms": "Gräfstraße"
            }
          ],
          "note": "Zone M＝慕尼黑市區與部分鄰近市鎮。站清單是 MVV 官方開放資料（2026-01-07 版）裡票價區為 M（680 站）與 M/1（1,005 站，在 M 區與 1 區交界，官網寫這種站兩區都算、可選較便宜的區）的全部站名；上下車站都要在清單上",
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "mp",
            "quote": "Depending on your choice, both the Munich Card and the Munich City Pass allow you to use the transport services of the Munich Transport and Tariff Association (MVV) free of charge."
          },
          {
            "sourceId": "mp",
            "quote": "Public transport fare zone M covers the entire Munich city area and some neighbouring municipalities."
          },
          {
            "sourceId": "mp",
            "quote": "explore the city by metro, tram, bus and suburban train"
          },
          {
            "sourceId": "mzp",
            "quote": "Zone M covers the entire city of Munich and parts of the surrounding areas."
          },
          {
            "sourceId": "mzp",
            "quote": "Many stops are situated in two zones, which means that – depending on the direction of travel – the cheaper zone can be chosen."
          },
          {
            "sourceId": "mz",
            "quote": "Name mit Ort;Ort;Gemeindegebiet;Tarifzone TSR"
          },
          {
            "sourceId": "mz",
            "quote": "Marienplatz;München;München;M"
          },
          {
            "sourceId": "mz",
            "quote": "Pasing;München;München;M/1"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Munich Airport",
        "kind": "not_covered",
        "note": "Zone M 版不含往返慕尼黑機場（機場在 5 區）；要機場得買 Zone M–6（overall area）版，價格另計、這張沒讀",
        "evidence": [
          {
            "sourceId": "mzp",
            "quote": "Munich Airport is located in Zone 5."
          },
          {
            "sourceId": "mp",
            "quote": "Zone M–6 extends the coverage to the Munich suburbs and also includes journeys to and from Munich Airport."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "refundable",
      "note": "效期開始前 24 小時以前可免費取消",
      "evidence": [
        {
          "sourceId": "mp",
          "quote": "Both guest passes can be cancelled free of charge up to 24 hours before the start of their validity period."
        }
      ]
    },
    "note": "價格是「Zone M」成人（15 歲以上）；同一頁另有不含交通（no MVV）、全區（overall area，含機場）、兒童、團體票（最多 5 人，只發一張交通票給其中一位）的價格，這張沒讀。這張卡票價只含交通，景點只有折扣（出示卡才打折，不算在票價內）。效期從所選第一天 0:00 到最後一天的隔天 6:00。在 MVG 售票機買的卡要在第一次使用前打卡驗證，網路或旅客服務中心買的不用（效期已印在卡上）。這張卡沒有長者、學生等特殊票價。",
    "evidence": [
      {
        "sourceId": "mp",
        "quote": "Only the München Card, which is purchased from MVG (Münchner Verkehrsgesellschaft) ticket machines, needs to be validated before first use."
      },
      {
        "sourceId": "mc",
        "quote": "Group Ticket – Valid for up to 5 people"
      },
      {
        "sourceId": "mp",
        "quote": "Neither of these cards offers any additional special fares for pensioners, students, school pupils or people with severe disabilities."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Online（munich.travel／Turbopass）",
      "url": "https://www.turbopass.com/en/munich/munich-card",
      "note": "Turbopass 是由誰經營，原文只寫「合作發行」，沒寫誰營運購買頁",
      "evidence": [
        {
          "sourceId": "mp",
          "quote": "can be purchased online or at the Tourist Information office on Marienplatz"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Tourist Information office on Marienplatz",
      "evidence": [
        {
          "sourceId": "mp",
          "quote": "can be purchased online or at the Tourist Information office on Marienplatz"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "MVG ticket machines",
      "note": "在售票機買的卡要在第一次使用前驗證",
      "evidence": [
        {
          "sourceId": "mp",
          "quote": "the Munich Card is also available from the ticket machines operated by the Munich Transport Authority (MVG)"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Munich Card & City Pass: Munich official guest cards（價格、效期、交通區、FAQ）｜München Tourismus",
    "source_url": "https://www.munich.travel/en/topics/guestcards/munich-card-city-pass",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "mp",
      "tier": "terms",
      "name": "Munich Card & City Pass: Munich official guest cards（價格、效期、交通區、FAQ）｜München Tourismus",
      "url": "https://www.munich.travel/en/topics/guestcards/munich-card-city-pass",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "mc",
      "tier": "terms",
      "name": "Munich Card（折扣清單）｜Turbopass",
      "url": "https://www.turbopass.com/en/munich/munich-card",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "mzp",
      "tier": "terms",
      "name": "Zones and fare calculation｜MVV",
      "url": "https://www.mvv-muenchen.de/en/tickets-subscriptions-prices/all-about-tickets/tariff-structure/zones-and-fare-calculation/",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "mz",
      "tier": "terms",
      "name": "Haltestellen mit Tarifzuordnung MVV（Zone M 與 M/1 摘錄）｜MVV 開放資料",
      "url": "https://www.mvv-muenchen.de/fileadmin/mediapool/developer/opendata/Haltestellen_Tarifzonen_s26.csv",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Munich Card",
  "dayBoundary": "06:00",
  "applicableArea": {
    "cities": [
      "慕尼黑"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。慕尼黑 Zone M 市區交通無限搭，所選日起 5 天、到期隔天 6:00；景點只有折扣（不含門票）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:19:40.480Z",
    "method": "autocheck+session_read"
  }
});
