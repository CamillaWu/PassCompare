import { PassSchema, type Pass } from "../../types/schema";

/**
 * 高岡ワイドフリーきっぷ：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_takaoka_wide 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_takaoka_wide-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：万葉線｜路面電車｜車站清單 2 站（不完整）：高岡駅、吉久｜寫清楚
 */
export const TAKAOKA_WIDE: Pass = PassSchema.parse({
  "id": "pass_TRN_KNZ_TAKAOKA",
  "name": "1 日",
  "category": "transport",
  "price": 1000,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-02-28"
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "加越能バス"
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
              "nameInTerms": "新高岡駅"
            },
            {
              "nameInTerms": "高岡駅"
            }
          ],
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_takaoka",
            "quote": "加越能バス　「新高岡駅～高岡駅」「高岡駅～金屋」「高岡駅～伏木駅前～雨晴海岸」"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "加越能バス"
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
              "nameInTerms": "高岡駅"
            },
            {
              "nameInTerms": "金屋"
            }
          ],
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_takaoka",
            "quote": "加越能バス　「新高岡駅～高岡駅」「高岡駅～金屋」「高岡駅～伏木駅前～雨晴海岸」"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "加越能バス"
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
              "nameInTerms": "高岡駅"
            },
            {
              "nameInTerms": "伏木駅前"
            },
            {
              "nameInTerms": "雨晴海岸"
            }
          ],
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_takaoka",
            "quote": "加越能バス　「新高岡駅～高岡駅」「高岡駅～金屋」「高岡駅～伏木駅前～雨晴海岸」"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "万葉線"
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "高岡駅"
            },
            {
              "nameInTerms": "吉久"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_takaoka",
            "quote": "万葉線　　　「高岡駅～吉久」"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "限未使用且有效期間結束前；使用日當天以前退款免手續費。條款另寫「使用日當天 20:00 以後不能變更」。",
      "evidence": [
        {
          "sourceId": "tw_takaoka",
          "quote": "利用日当日まで無手数料で払い戻し可能です。"
        },
        {
          "sourceId": "tw_takaoka",
          "quote": "利用日当日20:00以降の変更可能はできません。"
        }
      ]
    },
    "note": "需用智慧型手機的 tabiwa by WESTER App 出示票券（手機遺失、故障不補發）；信用卡限本人名義 VISA、MasterCard、JCB、Diners。條款一處寫「只在購買當天或隔天其中 1 天有效」，另一處寫「使用日 1 個月前 10:00 起到使用日當天 20:00 販售」，兩者說法不一致，購買前請確認。沒有除外日。",
    "evidence": [
      {
        "sourceId": "tw_takaoka",
        "quote": "・購入日または翌日のいずれか１日のみ有効です。"
      },
      {
        "sourceId": "tw_takaoka",
        "quote": "【発売期間】利用日の1ケ月前10:00から利用日当日の20:00まで販売いたします"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "note": "在智慧型手機 App 出示電子票；付款可用本人名義的 VISA、MasterCard、JCB、Diners 信用卡（一次付清）、金融卡、預付卡（部分卡不能用）或 WESTER 點數。",
      "evidence": [
        {
          "sourceId": "tw_takaoka",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        },
        {
          "sourceId": "tw_takaoka",
          "quote": "※ご利用可能なカードはご本人様名義のVISA、MasterCard、JCB、Dinersです。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "高岡ワイド｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3005300",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_takaoka",
      "tier": "terms",
      "name": "高岡ワイド｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3005300",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "高岡 Wide 自由券",
  "applicableArea": {
    "cities": [
      "高岡"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。加越能巴士新高岡站～高岡站～金屋、雨晴海岸，加萬葉線高岡站～吉久，當天不限次數。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:12.768Z",
    "method": "autocheck+session_read"
  }
});
