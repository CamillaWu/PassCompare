import { PassSchema, type Pass } from "../../types/schema";

/**
 * Ise-Kumano-Wakayama Area Tourist Pass（成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish ise_kumano 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-ise_kumano-2026-12-08T19-40-28；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：JR、Ise Tetsudo｜鐵路｜只有這些路線：Kansai line、Kisei line
 *   - 不加（只有第 2 次、沒確認）：業者：JR、Ise Tetsudo｜鐵路｜車站清單 15 站（完整）：Nagoya station、
 *   - 不加（只有第 2 次、沒確認）：業者：Mie Kotsu Buses｜巴士｜車站清單 5 站（完整）：Owase station、W
 *   - 不加（只有第 2 次、沒確認）：業者：Kumano Gobo Nankai Bus｜巴士｜車站清單 6 站（完整）：Kii Kats
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const ISE_KUMANO: Pass = PassSchema.parse({
  "id": "pass_RAIL_ISE_KUMANO",
  "name": "5日",
  "category": "transport",
  "price": 16500,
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
          },
          {
            "nameInTerms": "Ise Tetsudo"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Kansai line"
            },
            {
              "nameInTerms": "Kisei line"
            },
            {
              "nameInTerms": "Hanwa line"
            },
            {
              "nameInTerms": "Kansai Airport line"
            },
            {
              "nameInTerms": "Sangu line"
            },
            {
              "nameInTerms": "Katamachi line"
            },
            {
              "nameInTerms": "Osaka Higashi line"
            },
            {
              "nameInTerms": "Ise Railway"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案明確列出涵蓋 Kansai line、Kisei line、Hanwa line、Kansai Airport line、Sangu line、Katamachi line、Osaka Higashi line 與 Ise Railway 等路線。",
        "evidence": [
          {
            "sourceId": "ikw_page",
            "quote": "Non-reserved seating on JR, Ise Tetsudo limited express, express, rapid, and local trains between Nagoya station – within Osaka City (Kansai line: Kisei line: Hanwa line), Hineno station – Kansai-airport station (Kansai Airport line), Taki station - Toba station (Sangu line), Kameyama station - within Osaka City (Kansai line), Kizu station - within Osaka City (Katamachi line), Kyuhoji station - within Osaka City (Osaka Higashi line), Otori station - Higashi-Hagoromo station (Hanwa line), Wakayama station - Wakayamashi station (Kisei line), Kawarada station - Tsu station (Ise Railway)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Wakayama Electric Railway"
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
              "nameInTerms": "Wakayama station"
            },
            {
              "nameInTerms": "Kishi station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ikw_page",
            "quote": "Wakayama Electric Railway: Wakayama station - Kishi station"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Mie Kotsu Buses"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Geku-Naiku line"
            },
            {
              "nameInTerms": "Ise/Futami/Toba Excursion Bus \"CAN Bus\""
            },
            {
              "nameInTerms": "Owase station – Washige"
            },
            {
              "nameInTerms": "Owase station – Segiyama"
            },
            {
              "nameInTerms": "Kumanoshi station – Senmaida and Tori-toge pass entrance"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ikw_page",
            "quote": "Mie Kotsu Buses: Geku-Naiku line, Ise/Futami/Toba Excursion Bus \"CAN Bus\", Owase station – Washige, Owase station – Segiyama, Kumanoshi station – Senmaida and Tori-toge pass entrance"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Kumano Gobo Nankai Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Kii Katsuura – Nachisan"
            },
            {
              "nameInTerms": "Shingu station – Kii Katsuura"
            },
            {
              "nameInTerms": "Shingu station – Hongu Taisha front"
            },
            {
              "nameInTerms": "Shiko/Kanmaru – Koguchi"
            },
            {
              "nameInTerms": "Aisuji Line"
            },
            {
              "nameInTerms": "Hirotsuno Jyutaku Line"
            },
            {
              "nameInTerms": "Matsuyama Takata Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "ikw_page",
            "quote": "Kumano Gobo Nankai Bus: Kii Katsuura – Nachisan, Shingu station – Kii Katsuura, Shingu station – Hongu Taisha front, Shiko/Kanmaru – Koguchi, Aisuji Line, Hirotsuno Jyutaku Line, Matsuyama Takata Line"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "JR-WEST ONLINE TRAIN RESERVATION",
      "note": "於乘車日前一個月（前月同日 10:00 JST）開放預訂",
      "evidence": [
        {
          "sourceId": "ikw_page",
          "quote": "JR-Central's Tourist Passes can be reserved via JR-WEST ONLINE TRAIN RESERVATION operated by JR-WEST. After clicking the \"Book Now\"button, you will be redirected to JR-WEST ONLINE TRAIN RESERVATION website.\nReservations are accepted up to one month before boarding (starting at 10:00 am (JST) on same day of preceding month)."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "From a travel agent outside Japan",
      "evidence": [
        {
          "sourceId": "ikw_page",
          "quote": "From a travel agent outside Japan"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "At a station",
      "evidence": [
        {
          "sourceId": "ikw_page",
          "quote": "At a station"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "touristpass.jp Ise-Kumano-Wakayama Area Tourist Pass（官網文字）",
    "source_url": "https://touristpass.jp/en/ise_kumano/",
    "fetched_at": "2026-12-08T19:40:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ikw_page",
      "tier": "terms",
      "name": "touristpass.jp Ise-Kumano-Wakayama Area Tourist Pass（官網文字）",
      "url": "https://touristpass.jp/en/ise_kumano/",
      "fetched_at": "2026-12-08T19:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Ise-Kumano-Wakayama Area Tourist Pass",
  "applicableArea": {
    "cities": [
      "大阪",
      "名古屋",
      "伊勢",
      "和歌山"
    ],
    "region": "關西＋三重＋和歌山"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。名古屋、大阪到伊勢、熊野、和歌山的 JR 與伊勢鐵道，加上指定巴士，連續 5 天。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T20:01:37.581Z",
    "method": "autocheck+ai_verify"
  }
});
