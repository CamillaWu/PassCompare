import { PassSchema, type Pass } from "../../types/schema";

/**
 * SUNQ PASS 北部九州 3 日（數位券）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_sunq_north_3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_sunq_north_3-2026-12-10T10-34-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：（不限）｜巴士｜車站清單 6 站（不完整）：Shimonoseki、Fukuoka、Saga、
 *   - 標不確定：業者：（不限）｜渡輪｜車站清單 6 站（不完整）：Shimonoseki、Fukuoka、Saga、
 */
export const FUKUOKA_SUNQ_NORTH_3: Pass = PassSchema.parse({
  "id": "pass_TRN_FUK_SUNQN3",
  "name": "3日（數位）",
  "category": "transport",
  "price": 10000,
  "validity": {
    "type": "flexible_days",
    "days": 3,
    "withinDays": 5
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Shimonoseki"
            },
            {
              "nameInTerms": "Fukuoka"
            },
            {
              "nameInTerms": "Saga"
            },
            {
              "nameInTerms": "Nagasaki"
            },
            {
              "nameInTerms": "Oita"
            },
            {
              "nameInTerms": "Kumamoto"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫票種適用的縣市（下關、福岡、佐賀、長崎、大分、熊本）與「高速巴士、市區巴士無限搭」，沒列業者與路線（約 46 家業者）；官網的「Available Areas」頁與票種圖片本批原文沒存。熊本縣內的人吉、八代、大和町等站不在北部九州票範圍。",
        "evidence": [
          {
            "sourceId": "sunq",
            "quote": "Unlimited rides on Expressway Bus, local buses, and some ferries in Kyushu!"
          }
        ]
      },
      {
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Shimonoseki"
            },
            {
              "nameInTerms": "Fukuoka"
            },
            {
              "nameInTerms": "Saga"
            },
            {
              "nameInTerms": "Nagasaki"
            },
            {
              "nameInTerms": "Oita"
            },
            {
              "nameInTerms": "Kumamoto"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "只有合作業者的「部分」渡輪航線能用，原文沒列是哪幾條。",
        "evidence": [
          {
            "sourceId": "sunq",
            "quote": "Several ferry routes operated by partner companies are available now."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Overnight expressway bus service between Fukuoka and Kagoshima",
        "kind": "not_covered",
        "note": "福岡～鹿兒島的夜行高速巴士不能用",
        "evidence": [
          {
            "sourceId": "sunq",
            "quote": "*Not valid on an Overnight expressway bus service between Fukuoka and Kagoshima."
          }
        ]
      },
      {
        "nameInTerms": "expressway bus service between Fukuoka and Nagato/Hagi",
        "kind": "not_covered",
        "note": "福岡～長門、萩的高速巴士不能用；去長門要從下關搭 Sanden 交通的市區巴士",
        "evidence": [
          {
            "sourceId": "sunq",
            "quote": "*Please note that the SUNQ pass cannot be used for travel on expressway bus service between Fukuoka and Nagato/Hagi."
          }
        ]
      },
      {
        "nameInTerms": "Hitoyoshi (Kumamoto), Yatsushiro (Kumamoto), Yamato-cho (Kumamoto)",
        "kind": "not_covered",
        "note": "這幾站在熊本縣內，但在北部九州票範圍外（福岡～宮崎、熊本～鹿兒島、熊本～宮崎、福岡～延岡的高速巴士）",
        "evidence": [
          {
            "sourceId": "sunq",
            "quote": "\"Hitoyoshi (Kumamoto)\" and \"Yatsushiro (Kumamoto)\" stations on expressway bus routes Fukuoka - Miyazaki and Kumamoto – Kagoshima, \"Hitoyoshi (Kumamoto)\" station on route Kumamoto - Miyazaki, and \"Yamato-cho (Kumamoto)\" station on route Fukuoka - Nobeoka, they are located in Kumamoto Prefecture but are outside the scope of the Northern Kyushu Pass."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "這裡讀的是北部九州 3 日「數位券」（大人 ¥10,000）；同一頁價目：紙本 3 日 ¥12,000。數位券是從第一次按「使用」起 5 天內任選 3 天；紙本是連續 3 天。一天的算法是凌晨 3:00 到隔天 2:59（半夜 0～2:59 搭的算前一天）。以上車（船）時間為準。部分高速巴士要先預約座位。",
    "evidence": [
      {
        "sourceId": "sunq",
        "quote": "(2) Regarding SUNQ Pass, one day is counted from 3 am to 2:59 am the next day. If you use the service between midnight and 2:59 am,\nit will be considered as used on the previous calendar day."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "SUNQ PASS 數位票（手機購買）",
      "obtain": "digital",
      "note": "原文只寫「數位票可以用手機購買」，購買頁（How to Buy）沒存",
      "evidence": [
        {
          "sourceId": "sunq",
          "quote": "Digital tickets can be purchased from your smartphone."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "designated travel agencies or at bus operator offices in Kyushu's seven prefectures and Shimonoseki",
      "obtain": "physical",
      "note": "紙本票的購買處",
      "evidence": [
        {
          "sourceId": "sunq",
          "quote": "Paper tickets can be purchased at designated travel agencies or at bus operator offices in Kyushu's seven prefectures and Shimonoseki, Japan."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Nishitetsu Tenjin Bus Expressway Terminal",
      "note": "福岡市官方觀光網列的購買處（還有 Hakata Bus Terminal、天神與博多站的觀光案內所）",
      "evidence": [
        {
          "sourceId": "disc",
          "quote": "Where to Buy\nNishitetsu Tenjin Bus Expressway Terminal\nHakata Bus Terminal\nTourist information center (Tenjin, Hakata station) and etc."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "About SUNQ PASS｜SUNQ PASS Official",
    "source_url": "https://www.sunqpass.jp/en/about/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "sunq",
      "tier": "terms",
      "name": "About SUNQ PASS｜SUNQ PASS Official",
      "url": "https://www.sunqpass.jp/en/about/",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "disc",
      "tier": "official_other",
      "name": "Discount Tickets｜FUKUOKA CITY Official Tourist Guide",
      "url": "https://gofukuoka.jp/discounttickets.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "SUNQ PASS 北部九州",
  "applicableArea": {
    "cities": [
      "福岡",
      "太宰府",
      "柳川",
      "北九州",
      "由布院",
      "別府"
    ],
    "region": "北部九州"
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。北部九州（下關、福岡、佐賀、長崎、大分、熊本）的高速巴士、市區巴士與部分渡輪，第一次使用起 5 天內任選 3 天；數位券。不含夜行巴士。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:34:53.496Z",
    "method": "autocheck+session_read"
  }
});
