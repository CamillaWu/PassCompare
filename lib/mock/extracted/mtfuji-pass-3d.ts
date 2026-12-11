import { PassSchema, type Pass } from "../../types/schema";

/**
 * Mt.Fuji Pass 3 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kg_mtfuji_3d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kg_mtfuji_3d-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Buses and Trains around Mt. Fuji area｜巴士、鐵路｜依範圍
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const MTFUJI_PASS_3D: Pass = PassSchema.parse({
  "id": "pass_TRN_KGC_MTFUJI3",
  "name": "3 日",
  "category": "transport",
  "price": 12400,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Buses and Trains around Mt. Fuji area"
          }
        ],
        "modes": [
          "bus",
          "rail"
        ],
        "scope": {
          "kind": "map_area",
          "note": "富士山周邊的巴士與電車；原文沒列出業者、路線或車站"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「Buses and Trains around Mt. Fuji area」",
        "evidence": [
          {
            "sourceId": "mtfuji",
            "quote": "Unlimited rides on the Buses and Trains around Mt. Fuji area."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "refund": {
      "kind": "non_refundable",
      "note": "任何理由（設施休息、巴士電車遲到）都不退款、不延長效期；遺失不補發，禁止轉售",
      "evidence": [
        {
          "sourceId": "mtfuji",
          "quote": "We do not provide Refunds or Extend the ticket's validity period for any reasons (such as closed amusement facilities or bus/train/plane delay)."
        }
      ]
    },
    "note": "原文寫「含熱門遊樂設施的入場券與優惠」，但沒列出設施名單，所以沒寫成涵蓋、也沒寫成折扣。這個頁面的資料標明是 2024 年 11 月的內容，價格可能已改。買或取票時要出示護照。",
    "evidence": [
      {
        "sourceId": "mtfuji",
        "quote": "Please show your passport at the ticket counter while buying or picking up the Pass."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "ticket counter (Mt. Fuji Station, Kawaguchiko Station, Gotemba Station, Yamanakako Asahigaoka Bus Terminal, Mishima Station, Shin-Fuji Station, Fujinomiya Station)",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "mtfuji",
          "quote": "You may also purchase at the counters listed below."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Mt.Fuji Pass｜富士急バス",
    "source_url": "https://bus.fujikyu.co.jp/otoku/mtpass/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "mtfuji",
      "tier": "terms",
      "name": "Mt.Fuji Pass｜富士急バス",
      "url": "https://bus.fujikyu.co.jp/otoku/mtpass/",
      "fetched_at": "2026-12-10T00:00:00Z",
      "source_updated_at": "2024-11-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "Mt.Fuji Pass",
  "applicableArea": {
    "cities": [
      "河口湖"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。富士山周邊巴士與電車 3 天，含熱門遊樂設施入場；原文沒列業者與路線，交通標不確定。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:38.000Z",
    "method": "autocheck+session_read"
  }
});
