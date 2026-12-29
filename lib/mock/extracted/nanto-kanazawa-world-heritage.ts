import { PassSchema, type Pass } from "../../types/schema";

/**
 * 南砺・金沢フリーきっぷ＋世界遺産バス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_nanto_sekaiisan 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_nanto_sekaiisan-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 修正：業者：世界遺産バス｜巴士｜全線｜寫清楚 → {"operators":[{"nameInTerms":"加越能バス"}],"scope":{"kind":"listed_stations","label":"section","stations":[{"nameInTerms":"高岡駅前"},{"nameInTerms":"新高岡駅"},{"nameInTerms":"相倉"},{"nameInTerms":"菅沼"},{"nameInTerms":"白川郷"}],"incomplete":true}}（同一條世界遺產巴士，範圍照五箇山・白川郷フリーきっぷ的購票頁（高岡駅前・新高岡駅⇔白川郷））
 */
export const NANTO_KANAZAWA_WORLD_HERITAGE: Pass = PassSchema.parse({
  "id": "pass_TRN_KNZ_NANTOWH",
  "name": "＋世界遺產巴士",
  "category": "transport",
  "price": 4300,
  "validity": {
    "type": "consecutive_days",
    "days": 3,
    "lastDate": "2027-03-31"
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "レンタサイクル",
      "offer": {
        "kind": "gift",
        "text": "自行車免費租借 1 次"
      },
      "note": "出示票券；詳情請看官方「関連サイト」。",
      "evidence": [
        {
          "sourceId": "tw_nansekai",
          "quote": "・チケットのご提示でレンタサイクル１回無料貸出＆ちょこっとお土産付。"
        }
      ]
    },
    {
      "nameInTerms": "ちょこっとお土産",
      "offer": {
        "kind": "gift",
        "text": "附小紀念品"
      },
      "note": "出示票券；詳情請看官方「関連サイト」。",
      "evidence": [
        {
          "sourceId": "tw_nansekai",
          "quote": "・チケットのご提示でレンタサイクル１回無料貸出＆ちょこっとお土産付。"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "南砺金沢線バス",
            "aliases": [
              "加越能バス"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "南砺金沢線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_nansekai",
            "quote": "・南砺金沢線バス及び世界遺産バスの全区間で利用可"
          },
          {
            "sourceId": "tw_nansekai",
            "quote": "金沢駅と井波・城端を結ぶ「南砺金沢線バス」"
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
              "nameInTerms": "高岡駅前"
            },
            {
              "nameInTerms": "新高岡駅"
            },
            {
              "nameInTerms": "相倉"
            },
            {
              "nameInTerms": "菅沼"
            },
            {
              "nameInTerms": "白川郷"
            }
          ],
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_nansekai",
            "quote": "・南砺金沢線バス及び世界遺産バスの全区間で利用可"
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
      "note": "限未使用且有效期間結束前，在 App 內辦理；每人收 210 円手續費。",
      "evidence": [
        {
          "sourceId": "tw_nansekai",
          "quote": "【変更・払いもどし】未使用かつ有効期間終了前に限り、下部のチケット管理メニューよりお取り扱いいたします。"
        },
        {
          "sourceId": "tw_nansekai",
          "quote": "払いもどしは1人あたり210円の取消手数料を申し受けます。"
        }
      ]
    },
    "note": "需用智慧型手機的 tabiwa by WESTER App 出示票券（手機遺失、故障不補發）；信用卡限本人名義 VISA、MasterCard、JCB、Diners。販售期間 2026/3/1～2027/3/29，可買到開始使用當天；有效期間內可變更。巴士運行時刻 6:00～23:00。",
    "evidence": [
      {
        "sourceId": "tw_nansekai",
        "quote": "【発売期間】利用開始日当日まで購入可能です。"
      },
      {
        "sourceId": "tw_nansekai",
        "quote": "2026年３月1日～2027年3月29日"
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
          "sourceId": "tw_nansekai",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        },
        {
          "sourceId": "tw_nansekai",
          "quote": "※ご利用可能なカードはご本人様名義のVISA、MasterCard、JCB、Dinersです。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "南砺金沢世界遺産バス｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3005100",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_nansekai",
      "tier": "terms",
      "name": "南砺金沢世界遺産バス｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3005100",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "南礪・金澤自由券",
  "applicableArea": {
    "cities": [
      "金澤",
      "高岡",
      "五箇山・白川鄉"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。南礪金澤線巴士（金澤～城端），加世界遺產巴士（高岡～五箇山～白川鄉），連續 3 天不限次數。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:12.184Z",
    "method": "autocheck+session_read"
  }
});
