import { PassSchema, type Pass } from "../../types/schema";

/**
 * SUNQ PASS 北部九州 2 日（電子票）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_sunq_north_2 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_sunq_north_2-2026-12-10T10-58-47；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：（不限）｜巴士｜車站清單 7 站（不完整）：福岡、佐賀、長崎、大分、熊本、下關、長門｜沒寫清楚
 *   - 標不確定：業者：（不限）｜渡輪｜車站清單 7 站（不完整）：福岡、佐賀、長崎、大分、熊本、下關、長門｜沒寫清楚
 */
export const FUKUOKA_SUNQ_NORTH_2: Pass = PassSchema.parse({
  "id": "pass_TRN_FUK_SUNQN2",
  "name": "2日（電子票）",
  "category": "transport",
  "price": 8000,
  "validity": {
    "type": "flexible_days",
    "days": 2,
    "withinDays": 3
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
              "nameInTerms": "福岡"
            },
            {
              "nameInTerms": "佐賀"
            },
            {
              "nameInTerms": "長崎"
            },
            {
              "nameInTerms": "大分"
            },
            {
              "nameInTerms": "熊本"
            },
            {
              "nameInTerms": "下關"
            },
            {
              "nameInTerms": "長門"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫縣市範圍（福岡、佐賀、長崎、大分、熊本＋下關、長門）與「高速巴士、市內路線巴士」，沒列業者與路線；部分高速巴士要預約座位。",
        "evidence": [
          {
            "sourceId": "sunq2",
            "quote": "福岡、佐賀、長崎、大分、熊本5縣+下關、長門的高速巴士、市內路線巴士、輪船（5航線）的超值通票！"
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
              "nameInTerms": "福岡"
            },
            {
              "nameInTerms": "佐賀"
            },
            {
              "nameInTerms": "長崎"
            },
            {
              "nameInTerms": "大分"
            },
            {
              "nameInTerms": "熊本"
            },
            {
              "nameInTerms": "下關"
            },
            {
              "nameInTerms": "長門"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文寫輪船 5 航線可搭，沒列是哪幾條。",
        "evidence": [
          {
            "sourceId": "sunq2",
            "quote": "福岡、佐賀、長崎、大分、熊本5縣+下關、長門的高速巴士、市內路線巴士、輪船（5航線）的超值通票！"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "福岡～長門湯本溫泉線",
        "kind": "not_covered",
        "note": "福岡～長門湯本溫泉的高速巴士不能用（2025-07-01 起）",
        "evidence": [
          {
            "sourceId": "sunq2",
            "quote": "※福岡～長門湯本溫泉線及福岡～鹿兒島線（夜行巴士）不適用於本票券。"
          }
        ]
      },
      {
        "nameInTerms": "福岡～鹿兒島線（夜行巴士）",
        "kind": "not_covered",
        "note": "福岡～鹿兒島夜行巴士不能用",
        "evidence": [
          {
            "sourceId": "sunq2",
            "quote": "※福岡～長門湯本溫泉線及福岡～鹿兒島線（夜行巴士）不適用於本票券。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "2 日票是「連續 3 日內任選 2 日」，從第一次按「使用開始」鈕起算；憑證自購買日起 3 個月內要開始用。一天算到隔日凌晨 2:59（0:00～2:59 按使用算前一天）。一次買 2 人份以上只發一份電子票、要一起行動。電子票一經使用即不能退款；未使用且在 3 個月內可取消，每張手續費 ¥110。部分高速巴士要預約座位。成人兒童同價（JPY 8,000）。",
    "evidence": [
      {
        "sourceId": "sunq2",
        "quote": "電子車票一經使用，即使仍有剩餘天數的車票尚未使用，所有車票皆無法退款，敬請注意。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "西鐵官網 SUNQ PASS 電子票（LINKTIVITY）",
      "obtain": "digital",
      "note": "手機電子票，購買後 3 個月內使用",
      "evidence": [
        {
          "sourceId": "sunq2",
          "quote": "SUNQ PASS 九州北部+下關、長門2日票"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "SUNQ PASS 北部2日｜西鐵 LINKTIVITY 電子票頁",
    "source_url": "https://ars-nishitetsu.linktivity.jp/activity/zt/LINKTIVITY-0CYYT/?affiliateId=web-official-tc",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "sunq2",
      "tier": "terms",
      "name": "SUNQ PASS 北部2日｜西鐵 LINKTIVITY 電子票頁",
      "url": "https://ars-nishitetsu.linktivity.jp/activity/zt/LINKTIVITY-0CYYT/?affiliateId=web-official-tc",
      "fetched_at": "2026-12-10T00:00:00Z"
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
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。北部九州（福岡、佐賀、長崎、大分、熊本＋下關、長門）的高速巴士、市內路線巴士與部分輪船，連續 3 日內任選 2 日；電子票，成人兒童同價。不含福岡～長門湯本溫泉、福岡～鹿兒島夜行巴士。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:58:55.192Z",
    "method": "autocheck+session_read"
  }
});
