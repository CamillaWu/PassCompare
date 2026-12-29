import { PassSchema, type Pass } from "../../types/schema";

/**
 * Gulbenkian All Inclusive：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_gulbenkian_all 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_gulbenkian_all-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const GULBENKIAN_ALL_INCLUSIVE: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_GULB",
  "name": "選定日期",
  "category": "attraction",
  "price": 18,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Calouste Gulbenkian Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "gul",
          "quote": "All Inclusive – 18,00 €\nMuseum, CAM and Temporary Exhibitions"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Centro de Arte Moderna",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "gul",
          "quote": "All Inclusive – 18,00 €\nMuseum, CAM and Temporary Exhibitions"
        },
        {
          "sourceId": "gul",
          "quote": "Museum – 16,00 €\nIncludes admission to the CAM Collection"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Temporary Exhibitions",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "gul",
          "quote": "All Inclusive – 18,00 €\nMuseum, CAM and Temporary Exhibitions"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "購票頁要先選參觀日期，所以當作選定日期當天有效；能不能分天進場沒寫。All Inclusive 含 Museum、CAM（現代藝術中心）與臨時展覽（CAM Temporary Exhibitions，另標價 €8）。Museum 單買 €16、CAM 單買 €12。有 Lisbon Card 折 20%（票價頁寫的折扣，不重複放）。票價頁沒寫休館日。",
    "evidence": [
      {
        "sourceId": "gul",
        "quote": "Museum – 16,00 €\nIncludes admission to the CAM Collection"
      },
      {
        "sourceId": "gul",
        "quote": "20&#37; – Lisbon Card, Ciência Viva Card"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Gulbenkian 線上購票（gulbenkian.pt）",
      "note": "可線上或到票務窗口買",
      "evidence": [
        {
          "sourceId": "gul",
          "quote": "You can purchase your tickets online or at one of our ticket offices. Check the available ticket options and choose the one that suits you best."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tickets｜Fundação Calouste Gulbenkian",
    "source_url": "https://gulbenkian.pt/en/useful-information/tickets/",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "gul",
      "tier": "terms",
      "name": "Tickets｜Fundação Calouste Gulbenkian",
      "url": "https://gulbenkian.pt/en/useful-information/tickets/",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "gulb",
      "tier": "terms",
      "name": "Exhibitions 購票頁｜Fundação Calouste Gulbenkian",
      "url": "https://gulbenkian.pt/en/bilheteira/colecoes-exposicoes/",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "古爾本基安 All-inclusive",
  "applicableArea": {
    "cities": [
      "里斯本"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。古爾本基安美術館、現代藝術中心（CAM）與特展。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:43.054Z",
    "method": "autocheck+session_read"
  }
});
