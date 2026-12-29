import { PassSchema, type Pass } from "../../types/schema";

/**
 * あいの風・IR・ハピライン連携北陸３県２Dayパス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_hokuriku_3ken_2day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_hokuriku_3ken_2day-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：あいの風とやま鉄道｜鐵路｜車站清單 2 站（不完整）：越中宮崎、倶利伽羅｜寫清楚
 *   - 標不確定：業者：IRいしかわ鉄道｜鐵路｜車站清單 2 站（不完整）：倶利伽羅、大聖寺｜寫清楚
 *   - 標不確定：業者：ハピラインふくい｜鐵路｜車站清單 2 站（不完整）：大聖寺、敦賀｜寫清楚
 */
export const HOKURIKU_3KEN_2DAY: Pass = PassSchema.parse({
  "id": "pass_RAIL_KNZ_3KEN2",
  "name": "2 日",
  "category": "transport",
  "price": 2800,
  "validity": {
    "type": "consecutive_days",
    "days": 2,
    "lastDate": "2027-03-31"
  },
  "usableOn": {
    "weekdays": [
      5,
      6,
      0,
      1
    ],
    "holidays": true,
    "extraDateRanges": [
      {
        "start": "04-01",
        "end": "04-09"
      },
      {
        "start": "04-27",
        "end": "05-07"
      },
      {
        "start": "07-21",
        "end": "08-31"
      },
      {
        "start": "12-21",
        "end": "01-07"
      },
      {
        "start": "03-22",
        "end": "03-31"
      }
    ]
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "あいの風とやま鉄道"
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
              "nameInTerms": "越中宮崎"
            },
            {
              "nameInTerms": "倶利伽羅"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_3ken",
            "quote": "１）あいの風とやま鉄道線：越中宮崎～倶利伽羅"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "IRいしかわ鉄道"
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
              "nameInTerms": "倶利伽羅"
            },
            {
              "nameInTerms": "大聖寺"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_3ken",
            "quote": "２）IRいしかわ鉄道線：倶利伽羅～大聖寺"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "ハピラインふくい"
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
              "nameInTerms": "大聖寺"
            },
            {
              "nameInTerms": "敦賀"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_3ken",
            "quote": "３）ハピラインふくい：大聖寺～敦賀"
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
      "note": "僅限未使用且有效期結束前，每人手續費 220円。開始使用後不能變更或退款。",
      "evidence": [
        {
          "sourceId": "tw_3ken",
          "quote": "【変更・払いもどし】未使用かつ有効期間終了前に限り、下部のチケット管理メニューよりお取り扱いいたします。\n取りけしには1人あたり220円の手数料が必要です。"
        }
      ]
    },
    "note": "可開始使用的日子：週五、六、日、國定假日及其隔天，以及特定期間（4/1～4/9、4/27～5/7、7/21～8/31、12/21～1/7、3/22～3/31）；「假日的隔天」無法完整表示於星期欄位。發售期間 2026/3/1～2027/3/30，利用日 1 個月前 10:00 起。兒童 1,400円。信用卡（VISA、MasterCard、JCB、Diners 本人名義）、簽帳卡、預付卡或 WESTER 點數付款。",
    "evidence": [
      {
        "sourceId": "tw_3ken",
        "quote": "2026年3月1日～2027年3月30日\n※利用日1か月前10:00から利用開始日当日まで発売"
      },
      {
        "sourceId": "tw_3ken",
        "quote": "こども：1,400円（税込み）"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "note": "上下車時在有人站剪票口出示畫面，不能過自動閘門。",
      "evidence": [
        {
          "sourceId": "tw_3ken",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "北陸3県2Day｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3002300",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_3ken",
      "tier": "terms",
      "name": "北陸3県2Day｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3002300",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "北陸三縣 2 日券",
  "applicableArea": {
    "cities": [
      "金澤",
      "加賀",
      "高岡",
      "富山"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。敦賀～福井～金澤～富山～越中宮崎的普通車，連續 2 天不限次數；只有指定日期能用，不含新幹線。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:08.640Z",
    "method": "autocheck+session_read"
  }
});
