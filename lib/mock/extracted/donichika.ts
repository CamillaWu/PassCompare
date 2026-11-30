import { PassSchema, type Pass } from "../../types/schema";

/**
 * ドニチカキップ（大人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish donichika 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-donichika-2026-11-30T10-24-37；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const DONICHIKA: Pass = PassSchema.parse({
  "id": "pass_TRN_SPK_DONICHIKA",
  "name": "ドニチカキップ",
  "category": "transport",
  "price": 520,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "usableOn": {
    "weekdays": [
      0,
      6
    ],
    "holidays": true,
    "extraDateRanges": [
      {
        "start": "12-29",
        "end": "01-03"
      }
    ]
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "札幌市交通局"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "spk_page",
            "quote": "～ドニチにチカテツ乗り放題のお得なキップ～"
          },
          {
            "sourceId": "spk_page",
            "quote": "地下鉄専用1日乗車券です。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "市電・バス",
        "kind": "not_covered",
        "note": "乗継割引は適用されません",
        "evidence": [
          {
            "sourceId": "spk_page",
            "quote": "市電・バスへの乗継割引は適用されません。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [
      "cash"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "払い戻しは未使用のものに限ります。他の乗車券とは交換できません。",
      "evidence": [
        {
          "sourceId": "spk_page",
          "quote": "払い戻しは未使用のものに限ります。"
        },
        {
          "sourceId": "spk_page",
          "quote": "他の乗車券とは交換できません。"
        }
      ]
    },
    "note": "SAPICAなどのICカードやクレジットカードでは購入できません。",
    "evidence": [
      {
        "sourceId": "spk_page",
        "quote": "お支払いは現金のみです。SAPICAなどのICカードやクレジットカードでは購入できません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "ticket_machine",
      "name": "地下鉄駅券売機",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "spk_page",
          "quote": "地下鉄駅券売機"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "各地下鉄駅事務室",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "spk_page",
          "quote": "各地下鉄駅事務室"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "各定期券発売所",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "spk_page",
          "quote": "各定期券発売所"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "札幌市交通局 ドニチカキップ",
    "source_url": "https://www.city.sapporo.jp/st/josyaken/doni-chika/donichika.html",
    "fetched_at": "2026-11-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "spk_page",
      "tier": "terms",
      "name": "札幌市交通局 ドニチカキップ",
      "url": "https://www.city.sapporo.jp/st/josyaken/doni-chika/donichika.html",
      "fetched_at": "2026-11-30T00:00:00Z",
      "source_updated_at": "2026-10-29T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "札幌市營地鐵",
  "applicableArea": {
    "cities": [
      "札幌"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。週六、週日、國定假日及 12/29～1/3 的任一天，札幌市營地鐵全線不限次數搭乘（不含市電、巴士）。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-30T10:32:40.495Z",
    "method": "autocheck+ai_verify"
  }
});
