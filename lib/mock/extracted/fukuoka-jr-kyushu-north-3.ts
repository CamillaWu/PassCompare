import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR KYUSHU RAIL PASS 北九州 3 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_jr_kyushu_north_3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_jr_kyushu_north_3-2026-12-10T10-34-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：JR Kyushu｜鐵路｜依範圍判斷（北九州區域：熊本・三角以北、大分以北的 JR 九州（含福
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const FUKUOKA_JR_KYUSHU_NORTH_3: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRKYUSHU_NORTH3",
  "name": "3日",
  "category": "transport",
  "price": 15000,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "coverage": [],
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
          "note": "北九州區域：熊本・三角以北、大分以北的 JR 九州（含福岡、大分、熊本、長崎、佐賀）。普通列車、特急、九州新幹線（博多～熊本）、西九州新幹線（武雄溫泉～長崎）。"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫區域與列車種類，沒列路線或車站；九州新幹線只能搭博多～熊本段。",
        "evidence": [
          {
            "sourceId": "jrnorth",
            "quote": "Trains stated below covering Kumamoto/Misumi and the area north of Oita\nLocal trains\nLimited Express trains\nKyushu Shinkansen（Hakata - Kumamoto）\nNishi Kyushu Shinkansen (Takeo-onsen - Nagasaki)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Sanyo Shinkansen (between Hakata and Kokura)",
        "kind": "not_covered",
        "note": "博多～小倉的新幹線是 JR 西日本營運，不能搭",
        "evidence": [
          {
            "sourceId": "jrnorth",
            "quote": "The pass cannot be used for the Sanyo Shinkansen (between Hakata and Kokura)."
          }
        ]
      },
      {
        "nameInTerms": "subways, buses or railways owned by other companies or organizations",
        "kind": "not_covered",
        "note": "地下鐵、巴士、其他公司的鐵道不能搭",
        "evidence": [
          {
            "sourceId": "jrnorth",
            "quote": "*Shinkansen(between Kokura and Hakata), subways, buses or railways owned by other companies or organizations are not applicable."
          }
        ]
      },
      {
        "nameInTerms": "JR Kyushu buses",
        "kind": "not_covered",
        "note": "JR 九州巴士、B&S 宮崎巴士、郵輪列車 Seven Stars in Kyushu、ARU RESSHA（甜點列車）、KANPACHI／ICHIROKU 都不能用",
        "evidence": [
          {
            "sourceId": "jrnorth",
            "quote": "The pass cannot be used for JR Kyushu buses,B&S Miyazaki buses,the Cruise Train Seven Stars in Kyushu, the ARU RESSHA(Sweet Train) and KANPACHI/ICHIROKU."
          }
        ]
      },
      {
        "nameInTerms": "NICHIRIN",
        "kind": "not_covered",
        "note": "北九州票不能搭的列車（其餘還有 IBUSUKI NO TAMATEBAKO、UMISACHI YAMASACHI、KIRISHIMA）",
        "evidence": [
          {
            "sourceId": "jrnorth",
            "quote": "NICHIRIN ✕"
          }
        ]
      },
      {
        "nameInTerms": "Green Car (first-class car)",
        "kind": "surcharge",
        "note": "綠色車廂要補差額；36+3 全車都是綠色車廂，可用票但要補費",
        "evidence": [
          {
            "sourceId": "jrnorth",
            "quote": "*Passengers are able to upgrade to Green Car (first-class car)tickets but will be subject to additional charges."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "限持日本以外國家護照、居住在日本境外、以短期滯在（觀光）簽證入境的外國旅客；搭車時要出示護照"
    },
    "note": "只有購買人本人能用。可以過自動剪票口（已劃位的指定席券不能過自動剪票口）。官網線上訂購另有不同價格。",
    "evidence": [
      {
        "sourceId": "jrnorth",
        "quote": "Non-Japanese citizens who are visiting Japan for the purpose of sightseeing and traveling on a temporary visitor visa.\nYou must hold a passport issued by a country other than Japan.\nYou must reside outside Japan and are visiting Japan on a temporary visitor visa(*)."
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
          "sourceId": "jrnorth",
          "quote": "There are different prices available in the JR KYUSHU RAIL PASS Online Booking."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "JR KYUSHU RAIL PASS（Northern Kyushu）",
    "source_url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrnorth",
      "tier": "terms",
      "name": "JR KYUSHU RAIL PASS（Northern Kyushu）",
      "url": "https://www.jrkyushu.co.jp/english/railpass/railpass.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR KYUSHU RAIL PASS 北九州",
  "applicableArea": {
    "cities": [
      "福岡",
      "北九州",
      "由布院",
      "別府"
    ],
    "region": "北部九州"
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。熊本・三角以北、大分以北的 JR 九州普通列車與特急、九州新幹線博多－熊本，連續 3 天；不含博多－小倉的山陽新幹線。限外國短期旅客。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:34:53.494Z",
    "method": "autocheck+session_read"
  }
});
