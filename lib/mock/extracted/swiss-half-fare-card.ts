import { PassSchema, type Pass } from "../../types/schema";

/**
 * Swiss Half Fare Card：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish swiss_half_fare 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-swiss_half_fare-2026-12-15T17-56-49；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：Swiss Travel System｜路面電車、地鐵｜全線｜沒寫清楚：原文只說「最高 5 折
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 *   - 效期：條款寫「N 個月」，照讀條款規則取最短天數（1 個月＝28 天）
 */
export const SWISS_HALF_FARE_CARD: Pass = PassSchema.parse({
  "id": "pass_TRN_CHE_HFC",
  "name": "1 個月",
  "category": "transport",
  "price": 150,
  "validity": {
    "type": "consecutive_days",
    "days": 28
  },
  "coverage": [
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Jungfraujoch",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每年 5 月至 10 月必須預約座位，全年也強烈建議預約"
        }
      ],
      "evidence": [
        {
          "sourceId": "sts_mtn",
          "quote": "50% discount with the Swiss Half Fare Card"
        },
        {
          "sourceId": "sts_mtn",
          "quote": "Seat reservation mandatory from May to October"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Gornergrat",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sts_mtn",
          "quote": "50% discount with the Swiss Half Fare Card"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 50
      },
      "nameInTerms": "Rigi",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "sts_mtn",
          "quote": "50% discount with the Swiss Half Fare Card"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "SBB RailAway offers",
      "offer": {
        "kind": "other",
        "text": "SBB RailAway 優惠最高 5 折"
      },
      "note": "原文為「最高 5 折」，實際折扣依各項優惠而定。",
      "evidence": [
        {
          "sourceId": "sts_hfc",
          "quote": "Up to 50% discount on SBB RailAway offers"
        }
      ]
    },
    {
      "nameInTerms": "Swiss Family Card",
      "offer": {
        "kind": "gift",
        "text": "6～15 歲兒童隨至少一位持半價卡的家長同行，可免費搭乘瑞士各地大眾運輸；6 歲以下兒童免費"
      },
      "note": "需搭配 Swiss Family Card，且至少一位家長持有 Swiss Half Fare Card。",
      "evidence": [
        {
          "sourceId": "sts_hfc",
          "quote": "With the Swiss Family Card, children aged 6 to 15 travel free of charge when accompanied by at least one parent holding a Swiss Half Fare Card"
        },
        {
          "sourceId": "sts_hfc",
          "quote": "Children under 6 years of age travel free of charge"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Swiss Travel System",
            "aliases": [
              "SBB",
              "SBB CFF FFS",
              "Schweizerische Bundesbahnen",
              "BLS",
              "BLS AG",
              "Zentralbahn",
              "PostAuto",
              "PostBus",
              "Matterhorn Gotthard Bahn",
              "Berner Oberland-Bahn",
              "Verkehrsbetriebe Zürich",
              "VBZ",
              "Verkehrsbetriebe Luzern",
              "SGV",
              "Schifffahrtsgesellschaft des Vierwaldstättersees",
              "Südostbahn",
              "Rhätische Bahn",
              "Montreux Oberland Bernois"
            ]
          }
        ],
        "modes": [
          "rail",
          "bus",
          "ferry"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "discount": {
          "kind": "percent",
          "value": 50
        },
        "evidence": [
          {
            "sourceId": "sts_hfc",
            "quote": "50% discount on train, bus and boat tickets"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Swiss Travel System",
            "aliases": [
              "SBB",
              "SBB CFF FFS",
              "Schweizerische Bundesbahnen",
              "BLS",
              "BLS AG",
              "Zentralbahn",
              "PostAuto",
              "PostBus",
              "Matterhorn Gotthard Bahn",
              "Berner Oberland-Bahn",
              "Verkehrsbetriebe Zürich",
              "VBZ",
              "Verkehrsbetriebe Luzern",
              "SGV",
              "Schifffahrtsgesellschaft des Vierwaldstättersees",
              "Südostbahn",
              "Rhätische Bahn",
              "Montreux Oberland Bernois"
            ]
          }
        ],
        "modes": [
          "tram",
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只說「最高 5 折」（Up to 50%），沒有寫明各城市實際折扣與適用業者。",
        "discount": {
          "kind": "percent",
          "value": 50
        },
        "evidence": [
          {
            "sourceId": "sts_hfc",
            "quote": "Up to 50% discount on public transport in 90+ cities"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "限永久居住地在瑞士與列支敦斯登以外的旅客使用"
    },
    "note": "此卡為電子票，可在效期首日前最多 11 個月購買。此票本身不包含任何交通或設施，只提供折扣。",
    "evidence": [
      {
        "sourceId": "sts_hfc",
        "quote": "The use of a Swiss Half Fare Card requires permanent residence outside of Switzerland or the Principality of Liechtenstein"
      },
      {
        "sourceId": "sts_hfc",
        "quote": "The Swiss Half Fare Card is available as an electronic ticket"
      },
      {
        "sourceId": "sts_hfc",
        "quote": "The Swiss Half Fare Card can be purchased up to 11 months before the first day of validity."
      }
    ]
  },
  "provenance": {
    "source_name": "Swiss Half Fare Card（Swiss Travel System 官方 Travel Trade）",
    "source_url": "https://www.travelswitzerland.com/all-in-one-travel-services-tickets-and-passes/swiss-half-fare-card/",
    "fetched_at": "2026-12-09T11:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "sts_hfc",
      "tier": "terms",
      "name": "Swiss Half Fare Card（Swiss Travel System 官方 Travel Trade）",
      "url": "https://www.travelswitzerland.com/all-in-one-travel-services-tickets-and-passes/swiss-half-fare-card/",
      "fetched_at": "2026-12-09T11:30:00Z"
    },
    {
      "id": "sts_mtn",
      "tier": "official_other",
      "name": "登山鐵道對 Swiss Travel Pass 與半價卡的折扣（Swiss Travel System 官方）",
      "url": "https://www.travelswitzerland.com/experiences/jungfraujoch/",
      "fetched_at": "2026-12-09T11:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Swiss Half Fare Card",
  "applicableArea": {
    "cities": [
      "蘇黎世",
      "琉森",
      "因特拉肯",
      "策馬特"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-sonnet-5-5），經程式檢查與 AI 核對，每條規則附原文。本身不包任何東西：1 個月內火車、公車、船與多數登山鐵道半價。限瑞士以外的居民。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.travelswitzerland.com/all-in-one-travel-services-tickets-and-passes/swiss-half-fare-card/"
    }
  ],
  "review": {
    "model": "claude-sonnet-5-5",
    "checkedAt": "2026-12-15T17:57:51.086Z",
    "method": "autocheck+ai_verify"
  }
});
