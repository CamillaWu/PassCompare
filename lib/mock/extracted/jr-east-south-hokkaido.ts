import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR East-South Hokkaido Rail Pass（成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish jr_east_south_hokkaido 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-jr_east_south_hokkaido-2026-11-26T12-53-11；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 修正：業者：JR EAST｜鐵路、巴士｜全線｜寫清楚 → {"modes":["rail"]}（AI 依回答（要補錢）：條款明確註明不適用一般 JR 巴士，僅包含 BRT，因此運具排除一般 bus 僅保留 rail）
 *   - 加車站：大沼公園（AI 依回答（不用補錢）：旅客確認函館至大沼公園無需補錢，將大沼公園站加入適用車站清單）
 */
export const JR_EAST_SOUTH_HOKKAIDO: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRE_SHKD",
  "name": "連續6日",
  "category": "transport",
  "price": 40000,
  "validity": {
    "type": "consecutive_days",
    "days": 6
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR EAST",
            "aliases": [
              "JR東日本",
              "東日本旅客鉄道"
            ]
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
            "sourceId": "jre_page",
            "quote": "JR EAST (including BRT*)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Hokkaido Lines",
            "aliases": [
              "Hokkaido Railway Company (JR Hokkaido)",
              "JR北海道",
              "北海道旅客鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Hakodate",
              "aliases": [
                "函館"
              ]
            },
            {
              "nameInTerms": "Sapporo",
              "aliases": [
                "札幌"
              ]
            },
            {
              "nameInTerms": "Otaru",
              "aliases": [
                "小樽"
              ]
            },
            {
              "nameInTerms": "大沼公園"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "條款僅載明「Hakodate, Sapporo, Otaru area」，未列出確切涵蓋區間與邊界車站",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "JR Hokkaido Lines (Hakodate, Sapporo, Otaru area)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Monorail",
            "aliases": [
              "東京モノレール"
            ]
          }
        ],
        "modes": [
          "monorail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Tokyo Monorail Line (Tokyo Panorama Line)"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "Tokyo Monorail Line (Tokyo Panorama Line)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Aoimori Railway",
            "aliases": [
              "青い森鉄道"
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
              "nameInTerms": "Aoimori Railway Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "Aoimori Railway Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Iwate Galaxy Railway (IGR)",
            "aliases": [
              "IGRいわて銀河鉄道"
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
              "nameInTerms": "Iwate Galaxy Railway (IGR) Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "Iwate Galaxy Railway (IGR) Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Sendai Airport Transit",
            "aliases": [
              "仙台空港鉄道"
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
              "nameInTerms": "Sendai Airport Transit Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "Sendai Airport Transit Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "TOBU RAILWAY",
            "aliases": [
              "Tobu Railway",
              "東武鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Kurihashi",
              "aliases": [
                "栗橋"
              ]
            },
            {
              "nameInTerms": "Shimo-imaichi",
              "aliases": [
                "下今市"
              ]
            },
            {
              "nameInTerms": "Tobu-nikko",
              "aliases": [
                "東武日光"
              ]
            },
            {
              "nameInTerms": "Kinugawa-onsen",
              "aliases": [
                "鬼怒川温泉"
              ]
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "You can also use regular trains (including rapid trains) from Shimo-imaichi to Tobu-nikko and Kinugawa-onsen on the Tobu Railway line. Between Kurihashi and Shimo-imaichi, you can only use limited express trains that run through to Tobu Railway."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Tokaido Shinkansen",
        "kind": "not_covered",
        "note": "Because the Tokaido Shinkansen is operated by a different company",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "You cannot use the JR East-South Hokkaido Rail Pass to travel on the Tokaido Shinkansen. (Because the Tokaido Shinkansen is operated by a different company)"
          }
        ]
      },
      {
        "nameInTerms": "South Hokkaido Railway Line",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "You cannot use the South Hokkaido Railway Line."
          }
        ]
      },
      {
        "nameInTerms": "JR buses",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "*The pass is not valid for the Tokaido Shinkansen or JR buses."
          }
        ]
      },
      {
        "nameInTerms": "Limited express trains that depart from or terminate at TOBU RAILWAY stations",
        "kind": "not_covered",
        "note": "Either the starting station or the ending station must be a JR station.",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "Limited express trains that depart from or terminate at TOBU RAILWAY stations cannot be used. (If you are using a limited express train at Tochigi Station, Shimo-imaichi Station, Shin-kanuma Station, Tōbu-nikkō Station, Tobu World Square Station, or Kinugawa-onsen Station, either the starting station or the ending station must be a JR station.)"
          }
        ]
      },
      {
        "nameInTerms": "Green Car or GranClass",
        "kind": "surcharge",
        "note": "A separate fee is applicable",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "A separate fee is applicable if you wish to use the Green Car or GranClass."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "note": "You can only use one JR East-South Hokkaido Rail Pass at a time while travelling in Japan. (You cannot purchase two of the same type of pass if their validity periods overlap); Youth fares (including student discount) are not offered for this pass.",
    "evidence": [
      {
        "sourceId": "jre_page",
        "quote": "The JR East-South Hokkaido Rail Pass (hereafter, \"the pass\") is valid only for visitors holding a non-Japanese passport."
      },
      {
        "sourceId": "jre_page",
        "quote": "You can only use one JR East-South Hokkaido Rail Pass at a time while travelling in Japan. (You cannot purchase two of the same type of pass if their validity periods overlap)"
      }
    ]
  },
  "provenance": {
    "source_name": "JR 東日本 通票介紹頁與旅客條款（文字）",
    "source_url": "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html",
    "fetched_at": "2026-11-26T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jre_page",
      "tier": "terms",
      "name": "JR 東日本 通票介紹頁與旅客條款（文字）",
      "url": "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html",
      "fetched_at": "2026-11-26T00:00:00Z",
      "source_updated_at": "2026-03-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "JR East-South Hokkaido Rail Pass",
  "applicableArea": {
    "cities": [
      "函館",
      "札幌"
    ],
    "region": "東日本＋南北海道"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。JR 東日本、北海道新幹線、JR 北海道函館札幌小樽一帶，連續 6 天。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-26T13:34:59.365Z",
    "method": "autocheck+ai_verify"
  }
});
