import { PassSchema, type Pass } from "../../types/schema";

/**
 * 江ノ電１日乗車券「のりおりくん」：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish km_noriorikun 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-km_noriorikun-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const ENODEN_NORIORIKUN: Pass = PassSchema.parse({
  "id": "pass_TRN_KMK_NORIORI",
  "name": "1 日",
  "category": "transport",
  "price": 800,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "江ノ電沿線の施設",
      "offer": {
        "kind": "other",
        "text": "江之電沿線設施出示票券有特典"
      },
      "note": "原文沒列出店家",
      "evidence": [
        {
          "sourceId": "noriori",
          "quote": "江ノ電沿線の施設にて素敵な特典が受けられます"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "江ノ電"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "noriori",
            "quote": "江ノ電の電車全線で、1日何度でも、どの駅でも「のりおり」ができる乗車券です。"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "旅行開始後不退款",
      "evidence": [
        {
          "sourceId": "noriori",
          "quote": "旅行開始後の払い戻しはいたしません。"
        }
      ]
    },
    "note": "不能與團體折扣、身障者折扣併用。江之電全線（藤澤～鎌倉）不限次數上下車。",
    "evidence": [
      {
        "sourceId": "noriori",
        "quote": "団体割引・障がい者割引等の併用はできません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "オンラインで購入（EMotデジタルチケット）",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "noriori",
          "quote": "オンラインで購入（EMotデジタルチケット）"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "江ノ電全駅券売機",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "noriori",
          "quote": "江ノ電全駅券売機"
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "総合交通アプリ「Pass Case」",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "noriori",
          "quote": "総合交通アプリ「Pass Case」でも購入いただけます。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "江ノ電１日乗車券のりおりくん｜江の島・鎌倉ナビ",
    "source_url": "https://enokama.jp/tickets/noriorikun/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "noriori",
      "tier": "terms",
      "name": "江ノ電１日乗車券のりおりくん｜江の島・鎌倉ナビ",
      "url": "https://enokama.jp/tickets/noriorikun/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "江之電一日券（のりおりくん）",
  "applicableArea": {
    "cities": [
      "鎌倉"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。江之電全線當天無限搭，沿線設施有優惠。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:38.000Z",
    "method": "autocheck+session_read"
  }
});
