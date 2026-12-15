import { PassSchema, type Pass } from "../../types/schema";

/**
 * Swiss Half Fare Card：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish swiss_half_fare 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-swiss_half_fare-2026-12-09T11-26-41；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：Swiss Travel System｜鐵路、巴士、渡輪、路面電車、地鐵｜全線｜寫清楚｜不是免
 *   - 起算方式：讀到的值沒通過檢查，留空（不影響金額）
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
      "nameInTerms": "SBB RailAway",
      "offer": {
        "kind": "percent",
        "value": 50
      },
      "note": "享有最高 50% 折扣",
      "evidence": [
        {
          "sourceId": "sts_hfc",
          "quote": "Up to 50% discount on SBB RailAway offers"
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
          "ferry",
          "tram",
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案確認火車、巴士、船「50% discount」，但山岳鐵路只寫「most mountain railways」（大部分），90 多個城市的市區交通寫「Up to 50%」（最高 5 折）。路面電車與地鐵沒有明確寫出，也不是全線 50%。",
        "discount": {
          "kind": "percent",
          "value": 50
        },
        "evidence": [
          {
            "sourceId": "sts_hfc",
            "quote": "With the Swiss Half Fare Card, international guests travel by train, bus and boat and on most mountain railways at half price."
          },
          {
            "sourceId": "sts_hfc",
            "quote": "50% discount on train, bus and boat tickets"
          },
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
      "other": "限居住在瑞士與列支敦斯登公國境外的永久居民購買與使用"
    },
    "note": "提供電子票形式。可在首個有效日前最多 11 個月內購買。持卡父母同行時，6 至 15 歲兒童可憑 Swiss Family Card 免費搭乘大眾運輸；未滿 6 歲兒童免費。",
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
      },
      {
        "sourceId": "sts_hfc",
        "quote": "With the Swiss Family Card, children aged 6 to 15 travel free of charge when accompanied by at least one parent holding a Swiss Half Fare Card"
      },
      {
        "sourceId": "sts_hfc",
        "quote": "Children under 6 years of age travel free of charge"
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
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。本身不包任何東西：1 個月內火車、公車、船與多數登山鐵道半價。限瑞士以外的居民。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.travelswitzerland.com/all-in-one-travel-services-tickets-and-passes/swiss-half-fare-card/"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-15T17:42:11.191Z",
    "method": "autocheck+ai_verify"
  }
});
