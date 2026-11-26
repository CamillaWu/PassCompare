import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR Tohoku-South Hokkaido Rail Pass（成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish jr_tohoku_south_hokkaido 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-jr_tohoku_south_hokkaido-2026-11-26T12-55-56；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：JR Hokkaido｜鐵路｜車站清單 3 站（不完整）：Hakodate、Sapporo、O
 */
export const JR_TOHOKU_SOUTH_HOKKAIDO: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRT_SHKD",
  "name": "連續6日",
  "category": "transport",
  "price": 32000,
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
          "rail",
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "within the area indicated on the map"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "JR EAST (including BRT*)"
          },
          {
            "sourceId": "jre_page",
            "quote": "The pass is valid for reserved and non-reserved seats on ordinary cars of local and express trains, as well as limited express trains of Shinkansen and conventional lines of the Hokkaido Railway Company (JR Hokkaido) and East Japan Railway Company (JR EAST) (including BRT*), as well as all Aoimori Railway, Iwate Galaxy Railway (IGR) and Sendai Airport Transit lines within the area indicated on the map."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Hokkaido",
            "aliases": [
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
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "條款文字僅載明「Hakodate, Sapporo, Otaru area」，未列出明確適用路線或邊界車站",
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
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "South Hokkaido Railway Line",
        "kind": "not_covered",
        "note": "不可搭乘道南 ISARIBI 鐵道線",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "You cannot use the South Hokkaido Railway Line."
          }
        ]
      },
      {
        "nameInTerms": "Green Car",
        "kind": "surcharge",
        "note": "搭乘新幹線及在來線特急或急行之 Green Car 需另付費用",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "A separate fee is applicable if you wish to use the Green Car or GranClass."
          },
          {
            "sourceId": "jre_page",
            "quote": "Green Car, GranClass or sleeper car fees are required in addition to limited express or regular express fees for use of Green Cars of limited express and regular express trains on the Shinkansen and conventional lines, GranClass or sleeper cars."
          }
        ]
      },
      {
        "nameInTerms": "GranClass",
        "kind": "surcharge",
        "note": "搭乘 GranClass 需另付費用",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "A separate fee is applicable if you wish to use the Green Car or GranClass."
          },
          {
            "sourceId": "jre_page",
            "quote": "Green Car, GranClass or sleeper car fees are required in addition to limited express or regular express fees for use of Green Cars of limited express and regular express trains on the Shinkansen and conventional lines, GranClass or sleeper cars."
          }
        ]
      },
      {
        "nameInTerms": "sleeper cars",
        "kind": "surcharge",
        "note": "搭乘臥鋪車廂需另付費用",
        "evidence": [
          {
            "sourceId": "jre_page",
            "quote": "Green Car, GranClass or sleeper car fees are required in addition to limited express or regular express fees for use of Green Cars of limited express and regular express trains on the Shinkansen and conventional lines, GranClass or sleeper cars."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "note": "僅限持非日本護照旅客購買與使用；同一期間每人限持有一張通票（有效期間不可重疊）。",
    "evidence": [
      {
        "sourceId": "jre_page",
        "quote": "The JR Tohoku-South Hokkaido Rail Pass (hereafter, \"the pass\") is valid only for visitors holding a non-Japanese passport."
      },
      {
        "sourceId": "jre_page",
        "quote": "You can only use one JR Tohoku-South Hokkaido Rail Pass at a time while travelling in Japan. (You cannot purchase two of the same type of pass if their validity periods overlap)"
      }
    ]
  },
  "provenance": {
    "source_name": "JR 東日本 通票介紹頁與旅客條款（文字）",
    "source_url": "https://www.jreast.co.jp/en/multi/pass/tohokuhokkaido.html",
    "fetched_at": "2026-11-26T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jre_page",
      "tier": "terms",
      "name": "JR 東日本 通票介紹頁與旅客條款（文字）",
      "url": "https://www.jreast.co.jp/en/multi/pass/tohokuhokkaido.html",
      "fetched_at": "2026-11-26T00:00:00Z",
      "source_updated_at": "2025-04-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "JR Tohoku-South Hokkaido Rail Pass",
  "applicableArea": {
    "cities": [
      "函館",
      "札幌"
    ],
    "region": "東北＋南北海道"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。JR 東日本（東北）、北海道新幹線、JR 北海道函館札幌小樽一帶，連續 6 天。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.jreast.co.jp/en/multi/pass/tohokuhokkaido.html"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-26T13:35:13.346Z",
    "method": "autocheck+ai_verify"
  }
});
