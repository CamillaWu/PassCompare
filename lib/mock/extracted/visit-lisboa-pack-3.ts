import { PassSchema, type Pass } from "../../types/schema";

/**
 * 觀光局 3 館組合：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_pack3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_pack3-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const VISIT_LISBOA_PACK_3: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_PACK3",
  "name": "3 館",
  "category": "attraction",
  "price": 14.5,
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
          "sourceId": "k3",
          "quote": "Visit the Lisbon Story Centre, the History of Cod Fish Visitor Centre and the Arch in Rua Augusta"
        },
        {
          "sourceId": "k3",
          "quote": "1) Lisboa Story Centre"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Interpretative Centre of the History of Cod",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "k3",
          "quote": "Visit the Lisbon Story Centre, the History of Cod Fish Visitor Centre and the Arch in Rua Augusta"
        },
        {
          "sourceId": "k3",
          "quote": "2) Interpretative Centre of the History of Cod"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Arco Rua Augusta",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "k3",
          "quote": "Visit the Lisbon Story Centre, the History of Cod Fish Visitor Centre and the Arch in Rua Augusta"
        },
        {
          "sourceId": "k3",
          "quote": "3) Arco Rua Augusta:"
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
    "note": "成人（Adult，16 歲以上）€14.50；兒童（6～15）€10、學生 €12.50、65 歲以上 €12.50 沒讀。券「6 個月內有效」，原文沒寫從哪天起算，這裡用購買日起 6 個月（181 天）。5 歲以下兒童免費。頁面另有一個「€29,99」商品標題價，跟成人票價對不上，不是票價，沒用。三個設施每天 10:00～19:00 營業（最後入場提早 30～60 分鐘）。持 Lisboa Card 這三處免費（Lisboa Card 服務清單）。",
    "evidence": [
      {
        "sourceId": "k3",
        "quote": "VOUCHER VALID FOR 6 MONTHS"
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
          "sourceId": "k3",
          "quote": "Voucher and prices valid for 6 Months!"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Pack 3 experiences 產品頁｜Turismo de Lisboa",
    "source_url": "https://shop.visitlisboa.com/products/pack-3-experiences-lisbon-story-history-of-cod-fish-arch-rua-augusta",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "k3",
      "tier": "terms",
      "name": "Pack 3 experiences 產品頁｜Turismo de Lisboa",
      "url": "https://shop.visitlisboa.com/products/pack-3-experiences-lisbon-story-history-of-cod-fish-arch-rua-augusta",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "k3p",
      "tier": "terms",
      "name": "Pack 3 experiences 票種價格｜Turismo de Lisboa",
      "url": "https://shop.visitlisboa.com/products/pack-3-experiences-lisbon-story-history-of-cod-fish-arch-rua-augusta",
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
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。里斯本故事館、鱈魚歷史館、奧古斯塔拱門。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:44.294Z",
    "method": "autocheck+session_read"
  }
});
