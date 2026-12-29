import { PassSchema, type Pass } from "../../types/schema";

/**
 * Oceanário＋Telecabine 纜車聯票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_oceanario_telecabine 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_oceanario_telecabine-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const OCEANARIO_TELECABINE: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_OCTEL",
  "name": "聯票",
  "category": "attraction",
  "price": 34.9,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Oceanário de Lisboa",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "買票時就要選日期與入場時間；時間是進場時間，不限參觀長度"
        }
      ],
      "evidence": [
        {
          "sourceId": "oc",
          "quote": "Entrance ticket to the Oceanário de Lisboa, with access to all the exhibitions on display:"
        },
        {
          "sourceId": "oc",
          "quote": "Oceanário de Lisboa tickets are valid for a single entry on the date/time chosen at the time of purchase and indicated on the ticket. The time chosen refers to the time of entry to the facilities and is not limited to the time spent in the exhibitions."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Telecabine Lisboa",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "來回票一趟；可在選定的 Oceanário 日期後 30 天內使用，要看天氣"
        }
      ],
      "evidence": [
        {
          "sourceId": "oc",
          "quote": "Round trip ticket on the Lisbon Telecabine (Cable Car)"
        },
        {
          "sourceId": "oc",
          "quote": "In the case of the Telecabine trip, tickets can be used up to 30 days after the date selected for the visit to the Oceanário. The trip is subject to weather conditions."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "不能退、不能換、不能延長效期；Telecabine 頁也寫不能退",
      "evidence": [
        {
          "sourceId": "oc",
          "quote": "No refunds, exchanges, or extensions of the validity of tickets and/or promotions."
        },
        {
          "sourceId": "tel",
          "quote": "Is not possible to ask for ticket refund."
        }
      ]
    },
    "note": "成人聯票。兩個設施的效期不同：Oceanário 只能在買票時選的日期進場（單次），Telecabine 來回票可在那個日期後 30 天內用。Telecabine 單買來回成人 €9.50（只列頁面價，沒用）。Telecabine 票價頁另寫 2026-11-16～27 維修休運（已過）。畫面抄錄不是整頁存檔。",
    "evidence": [
      {
        "sourceId": "oc",
        "quote": "In the case of the Telecabine trip, tickets can be used up to 30 days after the date selected for the visit to the Oceanário. The trip is subject to weather conditions."
      },
      {
        "sourceId": "tel",
        "quote": "Tickets must be purchased prior to the trip on the cable car and are valid for 30 days."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Oceanário de Lisboa 線上售票（tickets.oceanario.pt）",
      "obtain": "digital",
      "note": "買票時選日期與時間",
      "evidence": [
        {
          "sourceId": "oc",
          "quote": "Oceanário de Lisboa tickets are valid for a single entry on the date/time chosen at the time of purchase and indicated on the ticket."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Oceanário de Lisboa + Cable Car｜Oceanário de Lisboa",
    "source_url": "https://tickets.oceanario.pt/en/1548-online/9640-oceanario-de-lisboa-telecabine/info",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "oc",
      "tier": "terms",
      "name": "Oceanário de Lisboa + Cable Car｜Oceanário de Lisboa",
      "url": "https://tickets.oceanario.pt/en/1548-online/9640-oceanario-de-lisboa-telecabine/info",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "tel",
      "tier": "terms",
      "name": "Prices & Schedules｜Telecabine Lisboa",
      "url": "https://www.telecabinelisboa.pt/Prices-Schedules",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "里斯本海洋館＋纜車",
  "applicableArea": {
    "cities": [
      "里斯本"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。海洋館一次、萬國公園纜車來回一次。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:43.662Z",
    "method": "autocheck+session_read"
  }
});
