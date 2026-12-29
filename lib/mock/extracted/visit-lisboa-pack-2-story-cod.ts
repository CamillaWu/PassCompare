import { PassSchema, type Pass } from "../../types/schema";

/**
 * 觀光局 2 館組合：Story Centre＋鱈魚館：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_pack2_story_cod 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_pack2_story_cod-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const VISIT_LISBOA_PACK_2_STORY_COD: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_PACK2A",
  "name": "故事館＋鱈魚館",
  "category": "attraction",
  "price": 10,
  "validity": {
    "type": "calendar_days",
    "days": 181
  },
  "startTrigger": "purchase",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Lisboa Story Centre",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "k2s",
          "quote": "Visit the Lisbon Story Centre and the Interpretative Centre of History of Cod"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Interpretative Centre of the History of Cod",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "k2s",
          "quote": "Visit the Lisbon Story Centre and the Interpretative Centre of History of Cod"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "兌換券還沒兌換、還在效期內，可隨時取消全額退款；過期、已兌換或已使用就不收取消與退款（商店條款）",
      "evidence": [
        {
          "sourceId": "vlt",
          "quote": "The customer may cancel their order at any time prior to the Voucher redeem or delivery thereof, with the right to a refund of all amounts paid as long as the voucher is still valid and has not been exchanged."
        },
        {
          "sourceId": "vlt",
          "quote": "- Equipments tickets, Lisboa card (tourist pass), pre-paid taxi services and tourist circuits - are not accepted after expiry date, voucher redeemed or after they have been used;"
        }
      ]
    },
    "note": "成人（Adult，16 歲以上）€10.00；兒童（6～15）€5、學生 €7.50、65 歲以上 €7.50 沒讀。券「6 個月內有效」，原文沒寫從哪天起算，這裡用購買日起 6 個月（181 天）。5 歲以下兒童免費。兩處每天 10:00～19:00 營業（最後入場提早 1 小時）。畫面抄錄不是整頁存檔。",
    "evidence": [
      {
        "sourceId": "k2s",
        "quote": "VOUCHER VALID FOR 6 MONTHS!"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Visit Lisboa Shop（shop.visitlisboa.com）",
      "note": "線上買兌換券（voucher）",
      "evidence": [
        {
          "sourceId": "k2s",
          "quote": "VOUCHER VALID FOR 6 MONTHS!"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Pack 2 experiences: Lisbon Story + History of Cod Fish｜Turismo de Lisboa",
    "source_url": "https://shop.visitlisboa.com/products/pack-2-experiences-lisbon-story-history-of-cod-fish",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "k2s",
      "tier": "terms",
      "name": "Pack 2 experiences: Lisbon Story + History of Cod Fish｜Turismo de Lisboa",
      "url": "https://shop.visitlisboa.com/products/pack-2-experiences-lisbon-story-history-of-cod-fish",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "vlt",
      "tier": "terms",
      "name": "Terms of service（銷售條款）｜Visit Lisboa Shop",
      "url": "https://shop.visitlisboa.com/policies/terms-of-service",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "里斯本觀光局組合票",
  "applicableArea": {
    "cities": [
      "里斯本"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。里斯本故事館、鱈魚歷史館。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:44.078Z",
    "method": "autocheck+session_read"
  }
});
