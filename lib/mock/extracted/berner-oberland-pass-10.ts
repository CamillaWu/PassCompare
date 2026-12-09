import { PassSchema, type Pass } from "../../types/schema";

/**
 * Berner Oberland Pass 3 days：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bop_10 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bop_3-2026-12-09T11-30-24；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 2 站（完整）：Luzern、Interlaken｜寫清楚
 *   - 標不確定：業者：（不限）｜巴士｜車站清單 1 站（完整）：Bern｜寫清楚
 *   - 標不確定：業者：（不限）｜巴士｜車站清單 1 站（完整）：Lenk im Simmental｜寫清楚
 *   - 標不確定：業者：PostBus｜巴士｜只有這些路線：Pass trips Central Alps with 
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 2 站（完整）：Luzern、Engelberg｜寫清楚
 *   - 不加（只有第 2 次、沒確認）：業者：Luzern–Interlaken Express｜鐵路｜全線｜寫清楚
 *   - 不加（只有第 2 次、沒確認）：業者：Luzern–Engelberg Express｜鐵路｜全線｜寫清楚
 *   - 不加（只有第 2 次、沒確認）：業者：AirportBus Bern｜巴士｜全線｜寫清楚
 *   - 不加（只有第 2 次、沒確認）：業者：Autoverkehr Lenk im Simmental｜巴士｜全線｜寫清楚
 *   - 同系列「Berner Oberland Pass 3 days」的規則，價格 435、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const BERNER_OBERLAND_PASS_10: Pass = PassSchema.parse({
  "id": "pass_TRN_CHE_BOP10",
  "name": "10 天",
  "category": "transport",
  "price": 435,
  "validity": {
    "type": "consecutive_days",
    "days": 10
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Achseten - Elsigbach - Elsigenalp",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Achseten - Elsigbach - Elsigenalp — Free travel, Free service on site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Adelboden - Engstligenalp",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Adelboden - Engstligenalp — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Adelboden - Sillerenbühl",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Adelboden - Sillerenbühl — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Adelboden - Tschentenalp",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Adelboden - Tschentenalp — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bergbahnen Destination Gstaad",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Bergbahnen Destination Gstaad — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Bergbahnen Meiringen - Hasliberg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Bergbahnen Meiringen - Hasliberg — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Brienz Rothorn Bahn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Brienz Rothorn Bahn — Free travel"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Engelberg - Brunni",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Engelberg - Brunni — Half fare"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Engelberg - Titlis / Jochpass",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Engelberg - Titlis / Jochpass — Half fare"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Gemmi-Bahnen Leukerbad",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Gemmi-Bahnen Leukerbad — Half fare, Free service on site"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Grindelwald - Männlichen",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Grindelwald - Männlichen — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Grindelwald - Pfingstegg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Grindelwald - Pfingstegg — Free travel"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Grindelwald-First",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Grindelwald-First — Half fare"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Grütschalp - Winteregg - Mürren",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Grütschalp - Winteregg - Mürren — Free travel"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Heimwehfluh Interlaken",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Heimwehfluh Interlaken — Half fare"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Interlaken - Harder Kulm",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Interlaken - Harder Kulm — Half fare"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kandersteg - Allmenalp",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Kandersteg - Allmenalp — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kandersteg - Sunnbüel",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Kandersteg - Sunnbüel — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lenk - Betelberg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Lenk - Betelberg — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lenk Metsch Stand Xpress",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Lenk Metsch Stand Xpress — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lötschental - Lauchernalp",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Lötschental - Lauchernalp — Free travel"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Lungern - Turren - Bahn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Lungern - Turren - Bahn — Half fare"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Melchsee-Frutt",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Melchsee-Frutt — Half fare"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mürren - Allmendhubel",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Mürren - Allmendhubel — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mürren - Schilthorn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Mürren - Schilthorn — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Niederhornbahn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Niederhornbahn — Free travel, Reduced price"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Niesen - Swiss Pyramid",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Niesen - Swiss Pyramid — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Schynige Platte",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Schynige Platte — Free travel"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Sörenberg - Rossweid",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Sörenberg - Rossweid — Half fare"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sörenberg - Rothorn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Sörenberg - Rothorn — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sportbahnen Marbachegg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Sportbahnen Marbachegg — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Stockhorn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Stockhorn — Free travel"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Wengen - Männlichen",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Wengen - Männlichen — Free travel"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "around 40 bonus partners",
      "offer": {
        "kind": "other",
        "text": "免費入場與優惠折扣"
      },
      "note": "約 40 家合作夥伴提供免費入場或折扣",
      "evidence": [
        {
          "sourceId": "bop_price",
          "quote": "Free entry and discounts at around 40 bonus partners"
        }
      ]
    },
    {
      "nameInTerms": "Diemtigtal - Grimmialp",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Diemtigtal - Grimmialp — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Grindelwald Terminal - Eigergletscher (Eiger Express)",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Grindelwald Terminal - Eigergletscher (Eiger Express) — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Hospizbahn",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Hospizbahn — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Isenfluh - Sulwald",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Isenfluh - Sulwald — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Jungfraubahnen / Kleine Scheidegg - Jungfraujoch",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Jungfraubahnen / Kleine Scheidegg - Jungfraujoch — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Oberaarbahn",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Oberaarbahn — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Reichenbachfall-Bahn",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Reichenbachfall-Bahn — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Sidelhornbahn",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Sidelhornbahn — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Tällibahn",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Tällibahn — Special price"
        }
      ]
    },
    {
      "nameInTerms": "Wengernalpbahn - Kleine Scheidegg",
      "offer": {
        "kind": "other",
        "text": "特惠票價（Special price）"
      },
      "evidence": [
        {
          "sourceId": "bop_lines",
          "quote": "Wengernalpbahn - Kleine Scheidegg — Special price"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "SBB"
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
            "sourceId": "bop_lines",
            "quote": "SBB — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "BLS"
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
            "sourceId": "bop_lines",
            "quote": "BLS — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Berner Oberland Bahn"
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
            "sourceId": "bop_lines",
            "quote": "Berner Oberland Bahn — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "MOB - GoldenPass"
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
            "sourceId": "bop_lines",
            "quote": "MOB - GoldenPass — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Zentralbahn railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Meiringen–Innertkirchen line of the Zentralbahn railway"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "Meiringen–Innertkirchen line of the Zentralbahn railway — Free travel"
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
              "nameInTerms": "Luzern"
            },
            {
              "nameInTerms": "Interlaken"
            }
          ],
          "incomplete": false
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案 bop_lines 寫的是路線名稱 Luzern–Interlaken Express 為 Free travel，並非僅限特定兩個車站。",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "Luzern–Interlaken Express — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "BLS"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "BLS cruises on Lake Brienz"
            },
            {
              "nameInTerms": "BLS cruises on lake Thun"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "BLS cruises on Lake Brienz — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "BLS cruises on lake Thun — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "AFA Bus AG"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "AFA Bus AG — Free travel"
          }
        ]
      },
      {
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Bern"
            }
          ],
          "incomplete": false
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案 bop_lines 列的是路線或服務 AirportBus Bern，並非僅指 Bern 單一車站。",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "AirportBus Bern — Free travel"
          }
        ]
      },
      {
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Lenk im Simmental"
            }
          ],
          "incomplete": false
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案 bop_lines 列的是客運業者或路線 Autoverkehr Lenk im Simmental，並非僅指 Lenk im Simmental 單一車站。",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "Autoverkehr Lenk im Simmental — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "GrindelwaldBus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "GrindelwaldBus — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "STI Bus AG Thun"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "STI Bus AG Thun — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "PostBus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "PostAuto Marbach - Kemmeriboden Route"
            },
            {
              "nameInTerms": "PostBus Diemtigtal-Line"
            },
            {
              "nameInTerms": "PostBus Kiental - Griesalp"
            },
            {
              "nameInTerms": "PostBus Mittelberg route"
            },
            {
              "nameInTerms": "PostBus Region Brienz / Meiringen"
            },
            {
              "nameInTerms": "PostBus Region Gstaad"
            },
            {
              "nameInTerms": "PostBus Region Interlaken & Spiez"
            },
            {
              "nameInTerms": "PostBus Region Oberwallis"
            },
            {
              "nameInTerms": "PostBus Schallenberg route"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "PostAuto Marbach - Kemmeriboden Route — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Diemtigtal-Line — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Kiental - Griesalp — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Mittelberg route — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Region Brienz / Meiringen — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Region Gstaad — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Region Interlaken & Spiez — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Region Oberwallis — Free travel"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Schallenberg route — Free travel"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "PostBus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Pass trips Central Alps with PostBus"
            },
            {
              "nameInTerms": "PostBus Region Central"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "條款同時標示 Free travel 與 Half fare，未明確區分各區段適用規則",
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "Pass trips Central Alps with PostBus — Free travel, Half fare"
          },
          {
            "sourceId": "bop_lines",
            "quote": "PostBus Region Central — Free travel, Half fare"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Matterhorn Gotthard Bahn (MGB)"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "discount": {
          "kind": "percent",
          "value": 50
        },
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "Matterhorn Gotthard Bahn (MGB) — Half fare"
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
              "nameInTerms": "Luzern"
            },
            {
              "nameInTerms": "Engelberg"
            }
          ],
          "incomplete": false
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案 bop_lines 標示的是列車名稱 Luzern–Engelberg Express 為 Half fare，而非車站清單限定。",
        "discount": {
          "kind": "percent",
          "value": 50
        },
        "evidence": [
          {
            "sourceId": "bop_lines",
            "quote": "Luzern–Engelberg Express — Half fare"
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
      "kind": "refundable",
      "note": "建議建立使用者帳戶，以便隨時自行更改或申請退款",
      "evidence": [
        {
          "sourceId": "bop_price",
          "quote": "We recommend creating a user account so that you can make any changes or request refunds yourself at any time."
        }
      ]
    },
    "note": "票券可於火車站售票窗口無縫延長效期，每次延長 2 天（每張主票最多可延長 2 次共 4 天，無法於線上購買延長票）",
    "evidence": [
      {
        "sourceId": "bop_price",
        "quote": "Online tickets can be booked at the earliest six months before the first day of validity."
      },
      {
        "sourceId": "bop_price",
        "quote": "Your Berner Oberland Pass can be seamlessly extended by 2 additional days."
      },
      {
        "sourceId": "bop_price",
        "quote": "The extension is only available at the train ticket counter. Online purchase is not possible."
      },
      {
        "sourceId": "bop_price",
        "quote": "A maximum of two extensions (up to 4 additional days in total) can be purchased per main pass."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "BLS Webshop",
      "obtain": "digital",
      "note": "可使用 Print@Home 自行在家列印、下載至智慧型手機（目前僅支援 Apple Wallet）或以 PDF 形式出示。最早可於生效首日前 6 個月購買",
      "evidence": [
        {
          "sourceId": "bop_price",
          "quote": "The Berner Oberland Pass is available as an online ticket in the BLS Webshop. You can print out the Berner Oberland Pass, download it to your smartphone as a wallet (currently only Apple Wallet works) or present it as a PDF."
        },
        {
          "sourceId": "bop_price",
          "quote": "Online tickets can be booked at the earliest six months before the first day of validity."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "ticket offices in railway stations and in most tourist offices as well as at Zurich and Geneva airport stations",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "bop_price",
          "quote": "In addition to the digital options for obtaining the Berner Oberland Pass, you can also buy it at ticket offices in railway stations and in most tourist offices as well as at Zurich and Geneva airport stations."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Swiss Travel System sales points",
      "obtain": "physical",
      "note": "歐洲境內的多數 Swiss Travel System 銷售點皆有販售",
      "evidence": [
        {
          "sourceId": "bop_price",
          "quote": "In Europe, the Berner Oberland Pass is available at most Swiss Travel System sales points."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Berner Oberland Pass 價格（官網）",
    "source_url": "https://www.berneseoberlandpass.ch/prices-tickets",
    "fetched_at": "2026-12-09T11:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bop_price",
      "tier": "terms",
      "name": "Berner Oberland Pass 價格（官網）",
      "url": "https://www.berneseoberlandpass.ch/prices-tickets",
      "fetched_at": "2026-12-09T11:30:00Z"
    },
    {
      "id": "bop_lines",
      "tier": "terms",
      "name": "Berner Oberland Pass 各路線免費或折扣（官網）",
      "url": "https://www.berneseoberlandpass.ch/public-transport",
      "fetched_at": "2026-12-09T11:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Berner Oberland Pass",
  "applicableArea": {
    "cities": [
      "因特拉肯",
      "琉森"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。伯恩高地火車、公車、湖船與 25 處以上登山鐵道連續 10 天任搭；First、Harder Kulm 半價，少女峰鐵道只有特價（沒寫折多少，不算）。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T12:25:55.042Z",
    "method": "autocheck+ai_verify"
  }
});
