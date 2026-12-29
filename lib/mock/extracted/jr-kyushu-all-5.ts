import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR KYUSHU RAIL PASS 全九州 3 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_jr_kyushu_all_5 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_jr_kyushu_all_3-2026-12-29T18-23-54；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 同系列「JR KYUSHU RAIL PASS 全九州 3 日」的規則，價格 24000、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const JR_KYUSHU_ALL_5: Pass = PassSchema.parse({
  "id": "pass_RAIL_KYU_ALL5",
  "name": "全九州 5 日",
  "category": "transport",
  "price": 24000,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR Kyushu",
            "aliases": [
              "JR九州",
              "九州旅客鉄道"
            ]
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
            "sourceId": "jrk",
            "quote": "All Kyushu\nCan be used throughout Kyushu."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Shinkansen(between Kokura and Hakata)",
        "kind": "not_covered",
        "note": "博多～小倉的新幹線是 JR 西日本的山陽新幹線，不能搭",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "*JR Kyushu Rail Passes do not apply to Shinkansen (bullet train) rides between Hakata and Kokura since this portion is a part of the Sanyo Shinkansen operated by JR-WEST."
          }
        ]
      },
      {
        "nameInTerms": "subways, buses or railways owned by other companies or organizations",
        "kind": "not_covered",
        "note": "地下鐵、巴士、其他公司的鐵道不能搭",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "*Shinkansen(between Kokura and Hakata), subways, buses or railways owned by other companies or organizations are not applicable."
          }
        ]
      },
      {
        "nameInTerms": "Green Car (first-class car)",
        "kind": "surcharge",
        "note": "綠色車廂要補差額；36+3 全車都是綠色車廂，可用票但要補費",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "*Passengers are able to upgrade to Green Car (first-class car)tickets but will be subject to additional charges."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "搭車時要出示護照，證明是國外旅客；護照要有短期滯在的簽證章（這頁只寫這個，沒列詳細資格）"
    },
    "refund": {
      "kind": "refundable",
      "note": "有期限，扣售價 10% 手續費。官網線上買的：使用第一天 23:00 前，由原購買人在同一個網站申請。已在 JR 九州窗口領到票的：有效期間第一天的前一天以前，到發票的窗口辦。海外旅行社買的兌換券：問原旅行社",
      "evidence": [
        {
          "sourceId": "jrk_refund",
          "quote": "Please request your refund at “JR KYUSHU RAIL PASS Online Booking” by 23:00 on the first day using the pass. Make sure the person requesting the refund is the person who made the original purchase. 10% of the sale price (Japanese yen) will be charged as a handling charge, and the remaining amount will be refunded."
        },
        {
          "sourceId": "jrk_refund",
          "quote": "Please offer refunding at the issue JR Kyushu ticketing office by one day before the starting of valid date of the pass. 10% of sale price (Japanese yen) will be charged as a handling charge, and the remaining amount will be refunded."
        },
        {
          "sourceId": "jrk_refund",
          "quote": "Please direct inquiries concerning refunds to the agency where you made your purchase. JR Kyushu will not carry out these refunds."
        }
      ]
    },
    "note": "兒童（6～11 歲）半價。官網線上訂購另有不同價格。可以過自動剪票口（已劃位的指定席券不能過）。同頁還有北部九州、南九州（已另外讀過）。",
    "evidence": [
      {
        "sourceId": "jrk",
        "quote": "When you get on the train, be sure to show your passport to prove that you are an international visitor. The passport must have visa stamp or seal for a temporary visitor."
      },
      {
        "sourceId": "jrk",
        "quote": "Pass price for children (age between 6 and 11) is half of the adult price."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "JR KYUSHU RAIL PASS Online Booking",
      "note": "線上訂購的價格與頁面價不同",
      "evidence": [
        {
          "sourceId": "jrk",
          "quote": "There are different prices available in the JR KYUSHU RAIL PASS Online Booking."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "All Kyushu / Northern Kyushu / Southern Kyushu｜JR KYUSHU RAILWAY COMPANY",
    "source_url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrk",
      "tier": "terms",
      "name": "All Kyushu / Northern Kyushu / Southern Kyushu｜JR KYUSHU RAILWAY COMPANY",
      "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "jrk_refund",
      "tier": "terms",
      "name": "JR KYUSHU RAIL PASS 退票說明",
      "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
      "fetched_at": "2026-12-29T18:23:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 九州鐵路周遊券",
  "applicableArea": {
    "cities": [
      "福岡",
      "北九州",
      "由布院",
      "別府",
      "熊本",
      "阿蘇"
    ],
    "region": "九州"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。九州全區 JR 九州（含九州新幹線博多～鹿兒島中央、西九州新幹線）連續 5 天；不含博多～小倉的山陽新幹線。限外國旅客。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-29T18:24:18.878Z",
    "method": "autocheck+session_read"
  }
});
