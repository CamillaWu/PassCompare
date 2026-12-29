import { PassSchema, type Pass } from "../../types/schema";

/**
 * 五箇山・白川郷フリーきっぷ：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_gokayama_shirakawago 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_gokayama_shirakawago-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const GOKAYAMA_SHIRAKAWAGO: Pass = PassSchema.parse({
  "id": "pass_TRN_KNZ_GOKASHIRA",
  "name": "五箇山・白川鄉",
  "category": "transport",
  "price": 4000,
  "validity": {
    "type": "consecutive_days",
    "days": 2,
    "lastDate": "2027-03-30"
  },
  "startTrigger": "first_use",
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
            "sourceId": "tw_gokashira",
            "quote": "利用可能区間：高岡駅前・新高岡駅 ⇔ 白川郷"
          },
          {
            "sourceId": "tw_gokashira",
            "quote": "高岡から世界遺産五箇山（相倉・菅沼）・白川郷までを結ぶ「世界遺産バス」。"
          },
          {
            "sourceId": "tw_gokashira",
            "quote": "最新の時刻は加越能バスホームページをご確認ください。"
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
          "sourceId": "tw_gokashira",
          "quote": "【変更・払いもどし】未使用かつ有効期間終了前に限り、下部のチケット管理メニューよりお取り扱いいたします。"
        },
        {
          "sourceId": "tw_gokashira",
          "quote": "払いもどしの際は、210円の取消手数料を申し受けます。"
        }
      ]
    },
    "note": "需用智慧型手機的 tabiwa by WESTER App 出示票券（手機遺失、故障不補發）；信用卡限本人名義 VISA、MasterCard、JCB、Diners。販售期間 2026/3/1～2027/3/30，可買到使用當天；有效期間內可變更。班次時刻可能變動，請查加越能バス官網。",
    "evidence": [
      {
        "sourceId": "tw_gokashira",
        "quote": "【発売期間】利用日当日まで購入可能です。"
      },
      {
        "sourceId": "tw_gokashira",
        "quote": "■チケット販売期間"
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
          "sourceId": "tw_gokashira",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        },
        {
          "sourceId": "tw_gokashira",
          "quote": "※ご利用可能なカードはご本人様名義のVISA、MasterCard、JCB、Dinersです。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "五箇山白川郷｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3003900",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_gokashira",
      "tier": "terms",
      "name": "五箇山白川郷｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3003900",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "世界遺產巴士自由券",
  "applicableArea": {
    "cities": [
      "高岡",
      "五箇山・白川鄉"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。加越能巴士高岡～五箇山～白川鄉，連續 2 天不限次數。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:08.356Z",
    "method": "autocheck+session_read"
  }
});
