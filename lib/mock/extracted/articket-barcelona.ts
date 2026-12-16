import { PassSchema, type Pass } from "../../types/schema";

/**
 * Articket Barcelona：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish bcn_articket 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-bcn_articket-2026-12-09T19-50-18；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 效期：條款寫「N 個月」，照讀條款規則取最短天數（1 個月＝28 天）
 */
export const ARTICKET_BARCELONA: Pass = PassSchema.parse({
  "id": "pass_ATT_BCN_ARTICKET",
  "name": "6 館",
  "category": "attraction",
  "price": 38,
  "validity": {
    "type": "consecutive_days",
    "days": 365
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Picasso Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "ar",
          "quote": "Picasso Museum; Joan Miró Foundation; Tàpies Museum; National Art Museum of Catalonia (MNAC); MACBA (Barcelona Museum of Contemporary Art); CCCB (Barcelona Centre for Contemporary Culture)."
        },
        {
          "sourceId": "ar",
          "quote": "Valid admission to visit: Picasso Museum, Joan Miró Foundation, MNAC, MACBA, CCCB and Tàpies Museum."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Joan Miró Foundation",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "ar",
          "quote": "Picasso Museum; Joan Miró Foundation; Tàpies Museum; National Art Museum of Catalonia (MNAC); MACBA (Barcelona Museum of Contemporary Art); CCCB (Barcelona Centre for Contemporary Culture)."
        },
        {
          "sourceId": "ar",
          "quote": "Valid admission to visit: Picasso Museum, Joan Miró Foundation, MNAC, MACBA, CCCB and Tàpies Museum."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tàpies Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "ar",
          "quote": "Picasso Museum; Joan Miró Foundation; Tàpies Museum; National Art Museum of Catalonia (MNAC); MACBA (Barcelona Museum of Contemporary Art); CCCB (Barcelona Centre for Contemporary Culture)."
        },
        {
          "sourceId": "ar",
          "quote": "Valid admission to visit: Picasso Museum, Joan Miró Foundation, MNAC, MACBA, CCCB and Tàpies Museum."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Art Museum of Catalonia (MNAC)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "不含 MNAC 的高第展（原文：except the Gaudí exhibition at the MNAC）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ar",
          "quote": "Picasso Museum; Joan Miró Foundation; Tàpies Museum; National Art Museum of Catalonia (MNAC); MACBA (Barcelona Museum of Contemporary Art); CCCB (Barcelona Centre for Contemporary Culture)."
        },
        {
          "sourceId": "ar",
          "quote": "Valid admission to visit: Picasso Museum, Joan Miró Foundation, MNAC, MACBA, CCCB and Tàpies Museum."
        },
        {
          "sourceId": "ar",
          "quote": "except the Gaudí exhibition at the MNAC"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MACBA (Barcelona Museum of Contemporary Art)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "ar",
          "quote": "Picasso Museum; Joan Miró Foundation; Tàpies Museum; National Art Museum of Catalonia (MNAC); MACBA (Barcelona Museum of Contemporary Art); CCCB (Barcelona Centre for Contemporary Culture)."
        },
        {
          "sourceId": "ar",
          "quote": "Valid admission to visit: Picasso Museum, Joan Miró Foundation, MNAC, MACBA, CCCB and Tàpies Museum."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CCCB (Barcelona Centre for Contemporary Culture)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "ar",
          "quote": "Picasso Museum; Joan Miró Foundation; Tàpies Museum; National Art Museum of Catalonia (MNAC); MACBA (Barcelona Museum of Contemporary Art); CCCB (Barcelona Centre for Contemporary Culture)."
        },
        {
          "sourceId": "ar",
          "quote": "Valid admission to visit: Picasso Museum, Joan Miró Foundation, MNAC, MACBA, CCCB and Tàpies Museum."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "價格是一般票（General €38）；16 歲以下兒童免費（Children €0.00）。一年效期是從「兌換憑證」那天算起，不是購買日；沒寫是第一次進館還是換票日，這裡填 first_use，起算方式沒猜。含常設展與特展（MNAC 高第展除外）。除 MACBA 週一開、週二休外，其他館週一休館。超過 10 人的團體要先向各館預約。存檔時另有第三方網站說 Tàpies 博物館 2026-10-13 起整修約三個月，官方商店頁沒寫（官方頁仍把它列在通票內）。",
    "evidence": [
      {
        "sourceId": "ar",
        "quote": "Free admission for children under 16."
      },
      {
        "sourceId": "ar",
        "quote": "closed on Mondays at all museums except MACBA (open on Mondays and closed on Tuesdays)."
      },
      {
        "sourceId": "ar",
        "quote": "For groups of more than 10 people, advance booking is required at each museum."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "thisisbarcelona.com（Turisme de Barcelona 官方商店）",
      "url": "https://thisisbarcelona.com/tickets/articket-barcelona",
      "evidence": [
        {
          "sourceId": "ar",
          "quote": "Articket Barcelona – Skip the line – €38.00"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Articket Barcelona｜Turisme de Barcelona 官方商店",
    "source_url": "https://thisisbarcelona.com/tickets/articket-barcelona",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ar",
      "tier": "terms",
      "name": "Articket Barcelona｜Turisme de Barcelona 官方商店",
      "url": "https://thisisbarcelona.com/tickets/articket-barcelona",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Articket Barcelona",
  "applicableArea": {
    "cities": [
      "巴塞隆納"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。畢卡索美術館、米羅基金會、MNAC 等 6 館各一次，一年內有效；不含交通。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:29.126Z",
    "method": "autocheck+session_read"
  }
});
