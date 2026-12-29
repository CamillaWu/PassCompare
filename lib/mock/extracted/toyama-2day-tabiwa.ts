import { PassSchema, type Pass } from "../../types/schema";

/**
 * とやま周遊2dayパス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_toyama_2day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_toyama_2day-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR線｜鐵路｜車站清單 2 站（不完整）：富山、越中八尾｜寫清楚
 *   - 標不確定：業者：あいの風とやま鉄道｜鐵路｜車站清單 2 站（不完整）：高岡、富山｜寫清楚
 */
export const TOYAMA_2DAY_TABIWA: Pass = PassSchema.parse({
  "id": "pass_TRN_KNZ_TOYAMA2",
  "name": "2 日",
  "category": "transport",
  "price": 1550,
  "validity": {
    "type": "consecutive_days",
    "days": 2,
    "lastDate": "2027-04-01"
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR線",
            "aliases": [
              "JR西日本",
              "西日本旅客鉄道"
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
              "nameInTerms": "氷見線"
            },
            {
              "nameInTerms": "城端線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "氷見線：全線城端線：全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR線",
            "aliases": [
              "JR西日本",
              "西日本旅客鉄道"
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
              "nameInTerms": "富山"
            },
            {
              "nameInTerms": "越中八尾"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "高山本線：富山～越中八尾"
          }
        ]
      },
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
              "nameInTerms": "高岡"
            },
            {
              "nameInTerms": "富山"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "あいの風とやま鉄道線：高岡～富山"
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
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "万葉線：全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "富山地方鉄道"
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "富山港線"
            },
            {
              "nameInTerms": "市内軌道線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "富山地方鉄道（富山港線、市内軌道線）：全線"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "新幹線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "・新幹線はご利用いただけません"
          }
        ]
      },
      {
        "nameInTerms": "あいの風ライナー",
        "kind": "surcharge",
        "note": "要另買 Liner 券",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "・「あいの風ライナー」の乗車には別途ライナー券の購入が必要です。"
          }
        ]
      },
      {
        "nameInTerms": "ベル・モンターニュ・エ・メール",
        "kind": "surcharge",
        "note": "全車對號，要另買指定席券",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "・「ベル・モンターニュ・エ・メール（快速列車・全車指定席）」の乗車には別途指定席券の購入が必要です。"
          }
        ]
      },
      {
        "nameInTerms": "快速・普通列車普通車指定席",
        "kind": "surcharge",
        "note": "要另買指定席券",
        "evidence": [
          {
            "sourceId": "tw_toyama2",
            "quote": "・別途指定席券またはライナー券の購入で、快速・普通列車普通車指定席にご乗車いただけます。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "僅限未使用且有效期結束前，每人手續費 220円。",
      "evidence": [
        {
          "sourceId": "tw_toyama2",
          "quote": "未使用で、有効期間開始前または有効期間内に限り可能\n（払いもどしは1人あたり220円の手数料が必要）"
        }
      ]
    },
    "note": "發售期間 2026/3/1～2027/3/31，利用日 1 個月前 10:00 起到利用開始日當天。兒童 770円。万葉線的金曜シンデレラ便到終點中新湊站為止算週五當天有效。",
    "evidence": [
      {
        "sourceId": "tw_toyama2",
        "quote": "2026年3月1日～2027年3月31日"
      },
      {
        "sourceId": "tw_toyama2",
        "quote": "※金曜シンデレラ便は、終点の中新湊駅まで金曜日当日扱い（有効）"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "tw_toyama2",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "とやま周遊2day｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001600",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_toyama2",
      "tier": "terms",
      "name": "とやま周遊2day｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001600",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "富山周遊 2 日券",
  "applicableArea": {
    "cities": [
      "高岡",
      "富山"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。富山市電、萬葉線、JR 冰見線與城端線、富山～高岡普通車，連續 2 天不限次數。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:13.048Z",
    "method": "autocheck+session_read"
  }
});
