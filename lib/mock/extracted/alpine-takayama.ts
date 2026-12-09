import { PassSchema, type Pass } from "../../types/schema";

/**
 * Alpine-Takayama-Matsumoto Area Tourist Pass（成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish alpine_takayama 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-alpine_takayama-2026-12-08T19-42-54；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const ALPINE_TAKAYAMA: Pass = PassSchema.parse({
  "id": "pass_RAIL_ALPINE_TAKAYAMA",
  "name": "5日",
  "category": "transport",
  "price": 24500,
  "validity": {
    "type": "consecutive_days",
    "days": 5,
    "lastDate": "2026-11-10"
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
              "nameInTerms": "Nagoya station"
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
            "sourceId": "atm_page",
            "quote": "Non-reserved seating on JR limited express, express, rapid, and local trains between Nagoya station – Toyama station (via Tokaido/Takayama lines)"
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
              "nameInTerms": "Shinano-Omachi station"
            },
            {
              "nameInTerms": "Nagoya station"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "atm_page",
            "quote": "between Shinano-Omachi station ー Nagoya station (via Oito/Shinonoi/Chuo Main lines)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Toyama Chiho Railway"
          },
          {
            "nameInTerms": "Alpine Route"
          }
        ],
        "modes": [
          "rail",
          "bus",
          "ropeway"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Dentetsu-Toyama"
            },
            {
              "nameInTerms": "Shinano-Omachi"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "atm_page",
            "quote": "Between Dentetsu-Toyama and Shinano-Omachi within Alpine Route. Non-reserved seating on Toyama Chiho Railway limited express trains between Dentetsu-Toyama station ー Tateyama station included."
          },
          {
            "sourceId": "atm_page",
            "quote": "all transportations of the Alpine Route!"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "sightseeing spot or facility that are not on the map line",
        "kind": "surcharge",
        "note": "造訪路線圖以外的觀光景點或設施時，可能需要額外付費。",
        "evidence": [
          {
            "sourceId": "atm_page",
            "quote": "If you are visiting a sightseeing spot or facility that are not on the map line , an additional fee may apply. Please review the access instructions carefully."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "海外販售期間為 2026年2月1日至2026年11月6日；網路與日本國內販售期間為 2026年3月15日至2026年11月6日；兌換期間為 2026年3月15日至2026年11月6日；使用期間為 2026年4月15日至2026年11月10日。",
    "evidence": [
      {
        "sourceId": "atm_page",
        "quote": "Sales Period (overseas)： from February 1st, 2026 to November 6th, 2026\nSales Period (web & domestic)：from March 15th, 2026 to November 6th, 2026\nExchange Period：from March 15th, 2026 to November 6th, 2026\nUsage Period：from April 15th, 2026 to November 10th, 2026"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Online",
      "obtain": "exchange_required",
      "note": "透過由 JR-WEST 營運的 JR-WEST ONLINE TRAIN RESERVATION 預約。乘車前一個月（前一個月同日 10:00 JST）開放預約。",
      "evidence": [
        {
          "sourceId": "atm_page",
          "quote": "JR-Central's Tourist Passes can be reserved via JR-WEST ONLINE TRAIN RESERVATION operated by JR-WEST. After clicking the \"Book Now\"button, you will be redirected to JR-WEST ONLINE TRAIN RESERVATION website.\nReservations are accepted up to one month before boarding (starting at 10:00 am (JST) on same day of preceding month)."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "From a travel agent outside Japan",
      "note": "日本境外旅行社販售期間為 2026年2月1日至2026年11月6日。",
      "evidence": [
        {
          "sourceId": "atm_page",
          "quote": "From a travel agent outside Japan"
        },
        {
          "sourceId": "atm_page",
          "quote": "Sales Period (overseas)： from February 1st, 2026 to November 6th, 2026"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "At a station",
      "note": "國內車站販售期間為 2026年3月15日至2026年11月6日。",
      "evidence": [
        {
          "sourceId": "atm_page",
          "quote": "At a station"
        },
        {
          "sourceId": "atm_page",
          "quote": "Sales Period (web & domestic)：from March 15th, 2026 to November 6th, 2026"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "touristpass.jp Alpine-Takayama-Matsumoto Area Tourist Pass（官網文字）",
    "source_url": "https://touristpass.jp/en/alpine/",
    "fetched_at": "2026-12-08T19:40:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "atm_page",
      "tier": "terms",
      "name": "touristpass.jp Alpine-Takayama-Matsumoto Area Tourist Pass（官網文字）",
      "url": "https://touristpass.jp/en/alpine/",
      "fetched_at": "2026-12-08T19:40:00Z"
    }
  ],
  "flags": [],
  "groupName": "Alpine-Takayama-Matsumoto Area Tourist Pass",
  "applicableArea": {
    "cities": [
      "名古屋",
      "高山",
      "富山",
      "松本"
    ],
    "region": "中部＋立山黑部"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。名古屋、富山、信濃大町之間的 JR，加上立山黑部阿爾卑斯路線，連續 5 天（只在春到秋能用）。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T20:01:37.581Z",
    "method": "autocheck+ai_verify"
  }
});
