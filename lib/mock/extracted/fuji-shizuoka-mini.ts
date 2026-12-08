import { PassSchema, type Pass } from "../../types/schema";

/**
 * Mt. Fuji-Shizuoka Area Tourist Pass Mini（成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fuji_shizuoka_mini 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fuji_shizuoka_mini-2026-12-08T19-44-28；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const FUJI_SHIZUOKA_MINI: Pass = PassSchema.parse({
  "id": "pass_RAIL_FUJI_SHIZUOKA",
  "name": "3日",
  "category": "transport",
  "price": 6500,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR Lines"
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
              "nameInTerms": "Atami station"
            },
            {
              "nameInTerms": "Toyohashi station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Tokaido Main Line: Atami station - Toyohashi station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Lines"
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
              "nameInTerms": "Numazu station"
            },
            {
              "nameInTerms": "Matsuda station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Gotemba Line: Numazu station - Matsuda station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR Lines"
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
              "nameInTerms": "Fuji station"
            },
            {
              "nameInTerms": "Shimobe-onsen station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Minobu Line: Fuji station - Shimobe-onsen station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Izuhakone Railway"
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
              "nameInTerms": "Mishima station"
            },
            {
              "nameInTerms": "Shuzenji station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Izuhakone Railway: Mishima station - Shuzenji station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyuko Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Gotemba station"
            },
            {
              "nameInTerms": "Gotemba Premium Outlets"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Fujikyuko Bus: Gotemba station - Gotemba Premium Outlets"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyuko Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Gotemba station"
            },
            {
              "nameInTerms": "Kawaguchiko station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Gotemba station - Kawaguchiko station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyuko Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Gotemba station"
            },
            {
              "nameInTerms": "GrinPa"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Gotemba station - GrinPa"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyuko Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shin-Fuji station"
            },
            {
              "nameInTerms": "Mt. Fuji station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Shin-Fuji station - Mt. Fuji station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Fujikyuko Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shin-Fuji station"
            },
            {
              "nameInTerms": "South Exit of Fuji station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Shin-Fuji station - South Exit of Fuji station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokai Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Mishima station"
            },
            {
              "nameInTerms": "Yamanaka Castle ruins"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Tokai Bus: Mishima station - Yamanaka Castle ruins"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokai Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Numazu Station"
            },
            {
              "nameInTerms": "Numazu Minato Shinsenkan"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Numazu Station - Numazu Minato Shinsenkan"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokai Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shuzenji station"
            },
            {
              "nameInTerms": "Shuzenji Onsen"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Shuzenji station - Shuzenji Onsen"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Tokai Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shuzenji station"
            },
            {
              "nameInTerms": "Toi Port"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Shuzenji station - Toi Port"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Izuhakone Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Numazu station"
            },
            {
              "nameInTerms": "Numazu Port"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Izuhakone Bus: Numazu station - Numazu Port"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Izuhakone Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Izunagaoka station"
            },
            {
              "nameInTerms": "IZU-MITO Sea Paradise"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Izunagaoka station - IZU-MITO Sea Paradise"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Shizutetsu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shimizu Ekimae"
            },
            {
              "nameInTerms": "Miho Marine Science Museum of TOKAI University"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Shizutetsu Bus: Shimizu Ekimae - Miho Marine Science Museum of TOKAI University"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Entetsu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Hamamatsu station"
            },
            {
              "nameInTerms": "Nakatajima Shako"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Entetsu Bus: Hamamatsu station - Nakatajima Shako"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Entetsu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Hamamatsu station"
            },
            {
              "nameInTerms": "Kanzanji Onsen (Hamanako Garden Park)"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Hamamatsu station - Kanzanji Onsen (Hamanako Garden Park)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Mt.Fuji Shimizu Port Cruise"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Hinode"
            },
            {
              "nameInTerms": "Hinode"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Mt.Fuji Shimizu Port Cruise: Hinode - Hinode（ Getting on and off the ship at Miho is not permissible.）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Suruga Bay Ferry"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Shimizu Port"
            },
            {
              "nameInTerms": "Toi Port"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "Suruga Bay Ferry: Shimizu Port - Toi Port"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Tokaido Shinkansen",
        "kind": "not_covered",
        "note": "不可搭乘東海道新幹線，若欲搭乘需另行支付額外車資或費用",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "This pass does not allow you to ride in Tokaido Shinkansen and Sleeper Trains. Please be aware that to ride in them, you will need to pay the required additional fares or fees separately."
          }
        ]
      },
      {
        "nameInTerms": "Sleeper Trains",
        "kind": "not_covered",
        "note": "不可搭乘臥鋪列車，若欲搭乘需另行支付額外車資或費用",
        "evidence": [
          {
            "sourceId": "fsm_page",
            "quote": "This pass does not allow you to ride in Tokaido Shinkansen and Sleeper Trains. Please be aware that to ride in them, you will need to pay the required additional fares or fees separately."
          }
        ]
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "note": "JR東海的觀光通票可透過JR西日本營運的線上預訂系統預約。乘車日前 1 個月起開放預訂（前 1 個月同日上午 10:00 JST 開始）",
      "evidence": [
        {
          "sourceId": "fsm_page",
          "quote": "JR-Central's Tourist Passes can be reserved via JR-WEST ONLINE TRAIN RESERVATION operated by JR-WEST. After clicking the \"Book Now\"button, you will be redirected to JR-WEST ONLINE TRAIN RESERVATION website."
        },
        {
          "sourceId": "fsm_page",
          "quote": "Reservations are accepted up to one month before boarding (starting at 10:00 am (JST) on same day of preceding month)."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "From a travel agent outside Japan",
      "evidence": [
        {
          "sourceId": "fsm_page",
          "quote": "From a travel agent outside Japan"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "At a station",
      "evidence": [
        {
          "sourceId": "fsm_page",
          "quote": "At a station"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "touristpass.jp Mt. Fuji-Shizuoka Area Tourist Pass Mini（官網文字）",
    "source_url": "https://touristpass.jp/en/fuji_shizuoka/",
    "fetched_at": "2026-12-08T19:40:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "fsm_page",
      "tier": "terms",
      "name": "touristpass.jp Mt. Fuji-Shizuoka Area Tourist Pass Mini（官網文字）",
      "url": "https://touristpass.jp/en/fuji_shizuoka/",
      "fetched_at": "2026-12-08T19:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Mt. Fuji-Shizuoka Area Tourist Pass Mini",
  "applicableArea": {
    "cities": [
      "靜岡",
      "濱松"
    ],
    "region": "靜岡"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。東海道本線熱海－豐橋等 JR 自由席、伊豆箱根鐵道、指定巴士與渡輪，連續 3 天（不含東海道新幹線）。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T20:01:37.581Z",
    "method": "autocheck+ai_verify"
  }
});
