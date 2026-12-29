import { PassSchema, type Pass } from "../../types/schema";

/**
 * 金沢tabiwaパス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_tabiwa_kanazawa 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_tabiwa_kanazawa-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KANAZAWA_TABIWA: Pass = PassSchema.parse({
  "id": "pass_ATT_KNZ_TABIWA",
  "name": "2 日",
  "category": "attraction",
  "price": 1500,
  "validity": {
    "type": "consecutive_days",
    "days": 2,
    "lastDate": "2027-04-01"
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "兼六園",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_kanazawa",
          "quote": "１）兼六園"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "成巽閣",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_kanazawa",
          "quote": "２）成巽閣（兼六園内）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢城公園（菱櫓・五十間長屋・橋付門続櫓・橋爪門）",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "包含的是菱櫓・五十間長屋・橋爪門續櫓・橋爪門這組建築。"
        }
      ],
      "evidence": [
        {
          "sourceId": "tw_kanazawa",
          "quote": "３）金沢城公園（菱櫓・五十間長屋・橋付門続櫓・橋爪門）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "懐華樓（ひがし茶屋街）",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_kanazawa",
          "quote": "４）懐華樓（ひがし茶屋街）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "武家屋敷跡　野村家",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_kanazawa",
          "quote": "５）武家屋敷跡　野村家"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "北陸鉄道"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "城下まち金沢周遊バス"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_kanazawa",
            "quote": "・北陸鉄道：「城下まち金沢周遊バス」"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "西日本ジェイアールバス"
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
              "nameInTerms": "金沢駅兼六園口（東口）"
            },
            {
              "nameInTerms": "山の上"
            }
          ],
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_kanazawa",
            "quote": "・西日本ジェイアールバス：金沢駅兼六園口（東口）～山の上間"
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
      "note": "限未使用，且在有效期間開始前或有效期間內；每人收 220 円手續費。",
      "evidence": [
        {
          "sourceId": "tw_kanazawa",
          "quote": "未使用で、有効期間開始前または有効期間内に限り可能"
        },
        {
          "sourceId": "tw_kanazawa",
          "quote": "払いもどしには１人あたり220円の手数料が必要です。"
        }
      ]
    },
    "note": "需用智慧型手機的 tabiwa by WESTER App 出示票券（手機遺失、故障不補發）；信用卡限本人名義 VISA、MasterCard、JCB、Diners。販售期間 2026/3/1～2027/3/31，使用日 1 個月前 10:00 起可買到開始使用當天。成巽閣週三（遇假日改隔天）、懐華樓週三公休。",
    "evidence": [
      {
        "sourceId": "tw_kanazawa",
        "quote": "利用開始日当日まで購入可能です。\n2026年3月1日～2027年3月31日"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_app",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "note": "在智慧型手機 App 出示電子票；付款可用本人名義的 VISA、MasterCard、JCB、Diners 信用卡（一次付清）、金融卡、預付卡（部分卡不能用）或 WESTER 點數。",
      "evidence": [
        {
          "sourceId": "tw_kanazawa",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        },
        {
          "sourceId": "tw_kanazawa",
          "quote": "※ご利用可能なカードはご本人様名義のVISA、MasterCard、JCB、Dinersです。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "金沢tabiwaパス｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001400",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_kanazawa",
      "tier": "terms",
      "name": "金沢tabiwaパス｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001400",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "金澤 tabiwa 通票",
  "applicableArea": {
    "cities": [
      "金澤"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。兼六園、成巽閣、金澤城菱櫓、懷華樓、野村家免費，加城下町金澤周遊巴士，連續 2 天。只能用手機 App 買。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:12.484Z",
    "method": "autocheck+session_read"
  }
});
