import { PassSchema, type Pass } from "../../types/schema";

/**
 * Takayama-Hokuriku Area Tourist Pass（成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish takayama_hokuriku 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-takayama_hokuriku-2026-12-08T19-38-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：Nohi Bus、Toyama Chitetsu Bus、Hokutetsu Bus、Meit
 *   - 標不確定：業者：Nohi Bus、Kaetsuno Bus、Dolphin Traffic｜巴士｜只有這些路線
 *   - 標不確定：業者：Kaetsuno Bus｜巴士｜只有這些路線：World Heritage Bus｜寫清楚
 *   - 不加（只有第 2 次、沒確認）：業者：Nohi Bus、Toyama Chitetsu Bus、Hokutetsu Bus、Meit
 *   - 不加（只有第 2 次、沒確認）：業者：Nohi Bus、Kaetsuno Bus、Dolphin Traffic｜巴士｜車站清單 3
 *   - 不加（只有第 2 次、沒確認）：業者：Kaetsuno Bus｜巴士｜車站清單 2 站（完整）：Shirakawa-go、Shin-
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const TAKAYAMA_HOKURIKU: Pass = PassSchema.parse({
  "id": "pass_RAIL_TAKAYAMA_HOKURIKU",
  "name": "5日",
  "category": "transport",
  "price": 19800,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR"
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
              "nameInTerms": "Nagoya"
            },
            {
              "nameInTerms": "Toyama station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "Non-reserved seats of ordinary cars of JR limited express, express, rapid, and ordinary trains between Nagoya － Toyama station (via Tokaido/Takayama lines)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR"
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
              "nameInTerms": "Tsuruga"
            },
            {
              "nameInTerms": "Kyoto station"
            },
            {
              "nameInTerms": "stations within Osaka City area"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "between Tsuruga － Kyoto station － stations within Osaka City area (via Hokuriku/Kosei/Tokaido lines)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR"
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
              "nameInTerms": "stations within Osaka City area"
            },
            {
              "nameInTerms": "Kansai-airport station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "between stations within Osaka City area － Kansai-airport station (via Hanwa/Kansai-airport lines)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR"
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
              "nameInTerms": "Toyama",
              "aliases": [
                "富山"
              ]
            },
            {
              "nameInTerms": "Tsuruga station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "Shinkansen\nNon-reserved seats of ordinary cars of the Hokuriku Shinkansen between Toyama － Tsuruga station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Nohi Bus"
          },
          {
            "nameInTerms": "Toyama Chitetsu Bus"
          },
          {
            "nameInTerms": "Hokutetsu Bus"
          },
          {
            "nameInTerms": "Meitetsu Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Shirakawa-go/Kanazawa line"
            },
            {
              "nameInTerms": "Takayama/Toyama line"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "條款註明有部分例外班次不適用，且搭乘需要預約。",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "Nohi Bus/Toyama Chitetsu Bus/Hokutetsu Bus/Meitetsu Bus:\nShirakawa-go/Kanazawa line and Takayama/Toyama line between Takayama Nohi Bus Center – Shirakawa-go – Kanazawa/Toyama\n*with some exceptions; reservations required."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Nohi Bus"
          },
          {
            "nameInTerms": "Kaetsuno Bus"
          },
          {
            "nameInTerms": "Dolphin Traffic"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Takayama - Shirakawago/Takaoka Line"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "條款註明有部分例外班次不適用，且搭乘需要預約。",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "Nohi Bus/Kaetsuno Bus/Dolphin Traffic:\nTakayama - Shirakawago/Takaoka Line between Takayama Nohi Bus Center - Shirakawa-go - Shin-Takaoka\n*with some exceptions; reservations required."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Kaetsuno Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "World Heritage Bus"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案明確記載包含「Kaetsuno Bus: World Heritage Bus between Shirakawa-go － Shin-Takaoka station」。",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "Kaetsuno Bus: World Heritage Bus between Shirakawa-go － Shin-Takaoka station"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "The Tokaido Shinkansen between Kyoto – Shin-Osaka station",
        "kind": "not_covered",
        "note": "不可搭乘京都至新大阪之間的東海道新幹線，若搭乘需另外支付基本車資與額外費用。",
        "evidence": [
          {
            "sourceId": "thp_page",
            "quote": "Notes; The Tokaido Shinkansen between Kyoto – Shin-Osaka station is not available route of this pass. If you travel on Tokaido Shinkansen, basic fare and additional fee will be required."
          }
        ]
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "note": "JR東海發行的周遊券可透過JR西日本營運的 JR-WEST ONLINE TRAIN RESERVATION 預訂。預約自乘車日 1 個月前（前 1 個月同日上午 10:00 JST）起開放受理。",
      "evidence": [
        {
          "sourceId": "thp_page",
          "quote": "Online\nCaution:\nJR-Central's Tourist Passes can be reserved via JR-WEST ONLINE TRAIN RESERVATION operated by JR-WEST. After clicking the \"Book Now\"button, you will be redirected to JR-WEST ONLINE TRAIN RESERVATION website.\nReservations are accepted up to one month before boarding (starting at 10:00 am (JST) on same day of preceding month)."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "From a travel agent outside Japan",
      "evidence": [
        {
          "sourceId": "thp_page",
          "quote": "From a travel agent outside Japan"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "At a station",
      "evidence": [
        {
          "sourceId": "thp_page",
          "quote": "At a station"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "touristpass.jp Takayama-Hokuriku Area Tourist Pass（官網文字）",
    "source_url": "https://touristpass.jp/en/takayama_hokuriku/",
    "fetched_at": "2026-12-08T19:40:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "thp_page",
      "tier": "terms",
      "name": "touristpass.jp Takayama-Hokuriku Area Tourist Pass（官網文字）",
      "url": "https://touristpass.jp/en/takayama_hokuriku/",
      "fetched_at": "2026-12-08T19:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Takayama-Hokuriku Area Tourist Pass",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "名古屋",
      "高山",
      "金澤",
      "富山"
    ],
    "region": "中部＋北陸＋關西"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。名古屋－高山－富山、敦賀－京都－大阪的 JR，北陸新幹線富山－敦賀自由席，白川鄉一帶巴士，連續 5 天。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T20:01:37.581Z",
    "method": "autocheck+ai_verify"
  }
});
