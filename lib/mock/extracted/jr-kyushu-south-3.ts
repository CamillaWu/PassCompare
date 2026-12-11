import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR 九州 RAIL PASS 南九州 3 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nk_jr_kyushu_south_3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nk_jr_kyushu_south_3-2026-12-11T13-20-17；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR Kyushu｜鐵路｜依範圍判斷（南九州區域：熊本以南、大分以南的 JR 九州（含大分、熊
 */
export const JR_KYUSHU_SOUTH_3: Pass = PassSchema.parse({
  "id": "pass_RAIL_KYU_S3",
  "name": "南九州 3 日",
  "category": "transport",
  "price": 12000,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "startTrigger": "first_use",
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
          "kind": "map_area",
          "note": "南九州區域：熊本以南、大分以南的 JR 九州（含大分、熊本、宮崎、鹿兒島）。普通列車、特急、九州新幹線（熊本～鹿兒島中央）。"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫區域與列車種類，沒列路線或車站；九州新幹線只能搭熊本～鹿兒島中央段（博多～熊本段不含）。",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "Trains stated below covering Kumamoto and the area south of Oita\nLocal trains\nLimited Express trains\nKyushu Shinkansen（Kumamoto - Kagoshima-chuo）"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Railways owned by other companies or organizations and buses",
        "kind": "not_covered",
        "note": "其他公司的鐵道與巴士不能搭",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "*Railways owned by other companies or organizations and buses are not applicable."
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
      },
      {
        "nameInTerms": "Nishi Kyushu Shinkansen \"KAMOME\"",
        "kind": "not_covered",
        "note": "南九州票不能搭：西九州新幹線「かもめ」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "Nishi Kyushu Shinkansen \"KAMOME\"  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "SONIC",
        "kind": "not_covered",
        "note": "南九州票不能搭：特急「ソニック」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "SONIC  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "Relay KAMOME",
        "kind": "not_covered",
        "note": "南九州票不能搭：特急「リレーかもめ」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "Relay KAMOME  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "MIDORI",
        "kind": "not_covered",
        "note": "南九州票不能搭：特急「みどり」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "MIDORI  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "HUIS TEN BOSCH",
        "kind": "not_covered",
        "note": "南九州票不能搭：特急「ハウステンボス」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "HUIS TEN BOSCH  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "KASASAGI",
        "kind": "not_covered",
        "note": "南九州票不能搭：特急「かささぎ」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "KASASAGI  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "TWO STARS 4047",
        "kind": "not_covered",
        "note": "南九州票不能搭：「ふたつ星 4047」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "TWO STARS 4047  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "YUFUIN NO MORI",
        "kind": "not_covered",
        "note": "南九州票不能搭：特急「ゆふいんの森」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "YUFUIN NO MORI  ✓ / ✓ / ✕"
          }
        ]
      },
      {
        "nameInTerms": "YUFU",
        "kind": "not_covered",
        "note": "南九州票不能搭：特急「ゆふ」（列車對照表中南九州欄為 ✕）",
        "evidence": [
          {
            "sourceId": "jrk",
            "quote": "YUFU  ✓ / ✓ / ✕"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "搭車時要出示護照，證明是國外旅客；護照要有短期滯在的簽證章（原文只寫這個，沒列詳細資格）"
    },
    "note": "兒童（6～11 歲）¥6,000（大人的一半）。官網線上訂購另有不同價格。可以過自動剪票口（已劃位的指定席券不能過）。這頁還有全九州、北部九州的票價，不屬於這一張；北部九州、全九州已在福岡那批讀過。",
    "evidence": [
      {
        "sourceId": "jrk",
        "quote": "Notice\nWhen you get on the train, be sure to show your passport to prove that you are an international visitor. The passport must have visa stamp or seal for a temporary visitor."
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
    }
  ],
  "flags": [],
  "groupName": "JR 九州鐵路周遊券",
  "applicableArea": {
    "cities": [
      "熊本",
      "阿蘇"
    ],
    "region": "南九州"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。熊本、大分、宮崎、鹿兒島的 JR 九州（含九州新幹線熊本～鹿兒島中央）連續 3 天；限外國旅客。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:20:21.842Z",
    "method": "autocheck+session_read"
  }
});
