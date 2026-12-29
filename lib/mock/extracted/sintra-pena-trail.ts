import { PassSchema, type Pass } from "../../types/schema";

/**
 * The Pena Trail（從鎮上走到山丘）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_pena_trail 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_pena_trail-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const SINTRA_PENA_TRAIL: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_PTRAIL",
  "name": "3 處",
  "category": "attraction",
  "price": 45,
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
          "sourceId": "p1432",
          "quote": "Admission to the\nNational Palace of Sintra"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Moorish Castle",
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
          "sourceId": "p1432",
          "quote": "Admission to the\nMoorish Castle"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Pena Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含 Pena 公園（從 Lakes Entrance 進），不含 Pena 宮內部"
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
          "sourceId": "p1432",
          "quote": "Admission to\nPena Park\n, via the\nLakes Entrance"
        },
        {
          "sourceId": "p1432",
          "quote": "The ticket includes admission to\nPena Park\n, but\ndoes not include admission to the interior of the National Palace of Pena\n."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "一般銷售條款：不退票；只有活動取消或園區特殊關閉才能申請退款",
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
    "note": "2026-12-30 的價錢是 €35。成人票。這是步行路線票（約 3 小時、有上坡）：從 Sintra 國家宮出發，經 Sassetti 別墅、摩爾人城堡，由 Lakes Entrance 進 Pena 公園，含一個 Sintra Magic 水壺，要先到 Sintra 宮售票處領取。不含 Pena 宮內部、不含交通。購票頁選日期買，同一張票一個地點只能進一次（FAQ：only one entry is valid per ticket）；網路買的票可在前一天下午 6 點前改日期，2026 年底前買的票只能改到 2027-03-31 以前（FAQ）。",
    "evidence": [
      {
        "sourceId": "p1432",
        "quote": "Walking route lasting approximately\n3 hours"
      },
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
    "source_name": "From the Town to the Hills: The Pena Trail｜Parques de Sintra",
    "source_url": "https://bilheteira.parquesdesintra.pt/info/da-vila-a-serra-caminho-da-pena/1432/en",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "p1432",
      "tier": "terms",
      "name": "From the Town to the Hills: The Pena Trail｜Parques de Sintra",
      "url": "https://bilheteira.parquesdesintra.pt/info/da-vila-a-serra-caminho-da-pena/1432/en",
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
    }
  ],
  "flags": [],
  "groupName": "The Pena Trail（辛特拉步道聯票）",
  "applicableArea": {
    "cities": [
      "辛特拉"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。辛特拉宮、摩爾人城堡、佩納公園各一次；只含公園，不含佩納宮內部，也不含交通。2027 年價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:44.510Z",
    "method": "autocheck+session_read"
  }
});
