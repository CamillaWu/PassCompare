import { PassSchema, type Pass } from "../../types/schema";

/**
 * Sintra 宮＋Sintra 自然史博物館聯票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_sintra_natural_history 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_sintra_natural_history-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const SINTRA_PALACE_NATURAL_HISTORY: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_SNH",
  "name": "聯票",
  "category": "attraction",
  "price": 20,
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
          "sourceId": "p1234",
          "quote": "Entrance to the National Palace of Sintra"
        },
        {
          "sourceId": "p1234",
          "quote": "Palace gardens"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sintra Natural History Museum",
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
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "05-01",
              "end": "05-01"
            }
          ],
          "text": "自然史博物館另外 5/1 休館（還有每週一、復活節週日，沒放進日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "p1234",
          "quote": "Entrance to the Sintra Natural History Museum"
        },
        {
          "sourceId": "p1234",
          "quote": "The Natural History Museum is also closed on Mondays, Easter Sunday, and 1 May"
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
    "note": "2026-12-30 的價錢是 €13。購票頁欄位寫 Adult（成人票）。購票頁選日期買，同一張票一個地點只能進一次（FAQ：only one entry is valid per ticket）；網路買的票可在前一天下午 6 點前改日期，2026 年底前買的票只能改到 2027-03-31 以前（FAQ）。自然史博物館每週一休館、週六日 12:00 才開（營業資訊，沒放進條件）。",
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
    "source_name": "National Palace of Sintra + Sintra Natural History Museum｜Parques de Sintra",
    "source_url": "https://bilheteira.parquesdesintra.pt/info/palacio-nacional-de-sintra-museu-de-historia-natural-de-sintra/1234/en",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "p1234",
      "tier": "terms",
      "name": "National Palace of Sintra + Sintra Natural History Museum｜Parques de Sintra",
      "url": "https://bilheteira.parquesdesintra.pt/info/palacio-nacional-de-sintra-museu-de-historia-natural-de-sintra/1234/en",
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
  "groupName": "辛特拉宮＋自然史博物館",
  "applicableArea": {
    "cities": [
      "辛特拉"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。辛特拉宮、辛特拉自然史博物館各一次，不含交通。2027 年價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:44.702Z",
    "method": "autocheck+session_read"
  }
});
