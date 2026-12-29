import { PassSchema, type Pass } from "../../types/schema";

/**
 * Feel Sintra：Sintra 宮＋Biester 宮：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_feel_sintra_biester 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_feel_sintra_biester-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const FEEL_SINTRA_PALACE_BIESTER: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_FSSB",
  "name": "辛特拉宮＋Biester 宮",
  "category": "attraction",
  "price": 46.96,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "National Palace of Sintra",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "12-24",
              "end": "12-25"
            },
            {
              "start": "12-31",
              "end": "01-01"
            }
          ],
          "text": "Parques de Sintra 管理的園區與宮殿 12/24、12/25、12/31、1/1 休園（FAQ）"
        }
      ],
      "evidence": [
        {
          "sourceId": "p1259",
          "quote": "Self-guided visit to the National Palace of Sintra and gardens."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Biester Palace and Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "p1259",
          "quote": "Self-guided visit to Biester Palace and Park."
        },
        {
          "sourceId": "p1259",
          "quote": "Biester Palace and Park are privately owned and independently managed, and are not included among the parks and monuments under the management of Parques de Sintra."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Scotturb"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "434"
            },
            {
              "nameInTerms": "435"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "plist",
            "quote": "24-hour transport: Scotturb buses 434 and 435"
          },
          {
            "sourceId": "p1259",
            "quote": "Transport provided by Scotturb – routes 434 and 435 for 24 hours."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "一般銷售條款：不退票；只有活動取消或園區特殊關閉才能申請退款。遲到不能進、不退費",
      "evidence": [
        {
          "sourceId": "pterm",
          "quote": "Tickets are non-refundable, except in the event of a date or cancellation."
        },
        {
          "sourceId": "pfaq",
          "quote": "In the event of cancellation of events or extraordinary closure of monuments, you can request a refund of your ticket."
        }
      ]
    },
    "note": "2026-12-30 的價錢是 €39.96。購票頁只有「Individual」個人票價，家庭票（Bilhete Família）沒讀。購票頁選日期買，同一張票一個地點只能進一次（FAQ：only one entry is valid per ticket）；網路買的票可在前一天下午 6 點前改日期，2026 年底前買的票只能改到 2027-03-31 以前（FAQ）。Biester 宮是私人經營、不在 Parques de Sintra 管理範圍，休園日沒寫。",
    "evidence": [
      {
        "sourceId": "pfaq",
        "quote": "Your ticket must be used on the date and at the time (where applicable) for which it is purchased and only one entry is valid per ticket."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Parques de Sintra 官方購票（bilheteira.parquesdesintra.pt）",
      "obtain": "digital",
      "note": "選日期購買，票當場發出（電子票）",
      "evidence": [
        {
          "sourceId": "pfaq",
          "quote": "When purchasing your ticket, you must choose a specific date for your visit."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "physical ticket offices（現場售票處）",
      "obtain": "physical",
      "note": "現場買的是紙本票，不能改日期時段",
      "evidence": [
        {
          "sourceId": "pfaq",
          "quote": "At physical ticket offices (with in-person services and / or automatic ticket vending machines), the ticket is issued on paper."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Biester Palace and Park + National Palace of Sintra｜Parques de Sintra",
    "source_url": "https://bilheteira.parquesdesintra.pt/info/palacio-nacional-de-sintra-palacio-e-parque-biester/1259/en",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "p1259",
      "tier": "terms",
      "name": "Biester Palace and Park + National Palace of Sintra｜Parques de Sintra",
      "url": "https://bilheteira.parquesdesintra.pt/info/palacio-nacional-de-sintra-palacio-e-parque-biester/1259/en",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "pdate",
      "tier": "terms",
      "name": "購票頁各日期票價｜Parques de Sintra",
      "url": "https://bilheteira.parquesdesintra.pt/local/viver-sintra/1369/en",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "plist",
      "tier": "terms",
      "name": "Feel Sintra 列表頁｜Parques de Sintra",
      "url": "https://bilheteira.parquesdesintra.pt/local/viver-sintra/1369/en",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "pfaq",
      "tier": "terms",
      "name": "FAQs｜Parques de Sintra",
      "url": "https://www.parquesdesintra.pt/en/plan-your-visit/faqs/",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "pterm",
      "tier": "terms",
      "name": "General Conditions of Sale｜Parques de Sintra",
      "url": "https://www.parquesdesintra.pt/en/general-conditions-of-sale/",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "pmob",
      "tier": "terms",
      "name": "Mobility in Sintra｜Parques de Sintra",
      "url": "https://bilheteira.parquesdesintra.pt/info/mobilidade-em-sintra/1243/en",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Feel Sintra 兩宮＋公車",
  "applicableArea": {
    "cities": [
      "辛特拉"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。辛特拉宮、Biester 宮各一次，24 小時 434、435 路公車。2027 年價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:42.874Z",
    "method": "autocheck+session_read"
  }
});
