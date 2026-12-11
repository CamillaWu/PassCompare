import { PassSchema, type Pass } from "../../types/schema";

/**
 * JR KYUSHU MOBILE PASS FUKUOKA WIDE 2 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_jr_mobile_wide 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_jr_mobile_wide-2026-12-10T11-01-45；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：JR Kyushu｜鐵路｜依範圍判斷（福岡近郊（含門司港）的 JR 九州普通／快速列車與特急自
 */
export const FUKUOKA_JR_MOBILE_WIDE: Pass = PassSchema.parse({
  "id": "pass_RAIL_JRKYUSHU_MOBILE_FUKUOKA2",
  "name": "2日",
  "category": "transport",
  "price": 3500,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "startTrigger": "first_use",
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
          "note": "福岡近郊（含門司港）的 JR 九州普通／快速列車與特急自由席（SONIC 博多～小倉～行橋；Relay KAMOME、MIDORI、HUIS TEN BOSCH、KASASAGI 博多～鳥栖；YUFU 博多～久留米）"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「福岡近郊、含門司港」與列車種類，沒列路線或車站；特急只列各列車的可搭區間。",
        "evidence": [
          {
            "sourceId": "jrmobile",
            "quote": "Trains stated below within the area including Mojiko.\nLocal trains\nLimited Express trains(Non-reserved seat only)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Sanyo Shinkansen (Hakata-Kokura)",
        "kind": "not_covered",
        "note": "博多～小倉的山陽新幹線不能搭",
        "evidence": [
          {
            "sourceId": "jrmobile",
            "quote": "The pass cannot be used for the Sanyo Shinkansen (between Hakata and Kokura) and the Kyushu Shinkansen(Hakata and Kurume)."
          }
        ]
      },
      {
        "nameInTerms": "Kyushu Shinkansen (Hakata-Kurume)",
        "kind": "not_covered",
        "note": "博多～久留米的九州新幹線不能搭",
        "evidence": [
          {
            "sourceId": "jrmobile",
            "quote": "The pass cannot be used for the Sanyo Shinkansen (between Hakata and Kokura) and the Kyushu Shinkansen(Hakata and Kurume)."
          }
        ]
      },
      {
        "nameInTerms": "subways, buses or railways owned by other companies or organizations",
        "kind": "not_covered",
        "note": "地下鐵、巴士、其他公司或機構的鐵道不能搭",
        "evidence": [
          {
            "sourceId": "jrmobile",
            "quote": "*Kyushu Shinkansen(Hakata-Kurume), Sanyo-Shinkansen(between Kokura-Hakata), subways, buses or railways owned by other companies or organizations are not applicable."
          }
        ]
      },
      {
        "nameInTerms": "JR Kyushu buses",
        "kind": "not_covered",
        "note": "JR 九州巴士、B&S 宮崎巴士、Seven Stars in Kyushu、ARU RESSHA 不能用",
        "evidence": [
          {
            "sourceId": "jrmobile",
            "quote": "The pass cannot be used for JR Kyushu buses,B&S Miyazaki buses,the Cruise Train Seven Stars in Kyushu and the ARU RESSHA(Sweet Train)."
          }
        ]
      },
      {
        "nameInTerms": "Green Cars",
        "kind": "not_covered",
        "note": "綠色車廂不能搭（Rail Pass 是要補費，這張是完全不能）",
        "evidence": [
          {
            "sourceId": "jrmobile",
            "quote": "The Mobile Pass cannot be used for any Green Cars, DX Green or Green Compartments(Private Rooms)."
          }
        ]
      },
      {
        "nameInTerms": "reserved seat of an ordinary car",
        "kind": "surcharge",
        "note": "要坐普通車指定席要另付特急券（指定票價）",
        "evidence": [
          {
            "sourceId": "jrmobile",
            "quote": "If you wish to sit in the reserved seat of an ordinary car, a separate express ticket fee (with the specified fare) must be paid."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "限持日本以外國家護照、居住在日本境外、以短期滯在（觀光）簽證入境的外國旅客；搭車時要出示護照"
    },
    "note": "只有購買人本人能用。手機電子票，要在有人的剪票口出示畫面，不能過自動剪票口；不能用截圖。一支手機最多買 4 人份，兒童票不能單獨買。啟用前可退款（每張手續費 ¥440），按「Activate」後不能退。兒童（6～11 歲）¥1,750。",
    "evidence": [
      {
        "sourceId": "jrmobile",
        "quote": "Refunds are accepted only before you start using the ticket (before pressing the \"Activate\" button). However, a fee of 440 yen (the same amount for adults and children) will be charged per ticket."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "LINKTIVITY（JR 九州官網列的專用銷售網站）",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "jrmobile",
          "quote": "It is sold by overseas travel agencies and the following dedicated sales websites. For availability, please contact your travel agency, travel agent, or LINKTIVITY."
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "my route（Toyota Group MaaS 手機 App）",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "jrmobile",
          "quote": "It can be purchased directly through the \"my route\" MaaS application operated by the Toyota Group."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "JR KYUSHU MOBILE PASS｜JR 九州",
    "source_url": "https://www.jrkyushu.co.jp/english/railpass/mobilepass.html",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrmobile",
      "tier": "terms",
      "name": "JR KYUSHU MOBILE PASS｜JR 九州",
      "url": "https://www.jrkyushu.co.jp/english/railpass/mobilepass.html",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 九州 Mobile Pass FUKUOKA WIDE",
  "applicableArea": {
    "cities": [
      "福岡",
      "太宰府",
      "北九州"
    ],
    "region": "北部九州"
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。福岡近郊（含門司港）的 JR 九州普通、快速列車與特急自由席，連續 2 天；手機電子票，限外國短期旅客。不含九州新幹線博多～久留米、山陽新幹線、綠色車廂、地下鐵與巴士。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T11:01:58.361Z",
    "method": "autocheck+session_read"
  }
});
