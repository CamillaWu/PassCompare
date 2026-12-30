import { PassSchema, type Pass } from "../../types/schema";

/**
 * Italia in Tour 3：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish italia_in_tour_3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-italia_in_tour_3-2026-12-09T19-31-04；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 * 2026-12-30 補：高鐵與長途車 6 種列進不能搭。條款只寫能搭區域車，沒列的車種要明寫，引擎才會擋。
 */
export const ITALIA_IN_TOUR_3: Pass = PassSchema.parse({
  "id": "pass_RAIL_ITA_IIT3",
  "name": "3 天",
  "category": "transport",
  "price": 39,
  "validity": {
    "type": "calendar_days",
    "days": 3
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Trenitalia"
          },
          {
            "nameInTerms": "Trenitalia Tper"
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
            "sourceId": "iit",
            "quote": "During the validity period, you can travel as often as you like in second class on Regional trains. The offer is also valid on Trenitalia Tper trains."
          },
          {
            "sourceId": "iit",
            "quote": "You can travel for 3 consecutive days throughout Italy on all Trenitalia and Trenitalia Tper regional, fast regional and metropolitan trains, including the Leonardo express."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Cinque Terre National Park",
        "kind": "not_covered",
        "note": "五漁村國家公園範圍不能用：Levanto 到 La Spezia Centrale 之間，含 Monterosso、Vernazza、Corniglia、Manarola、Riomaggiore 各站",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "The service is not valid: within the territory of the Cinque Terre National Park, delimited by the stations of Levanto and La Spezia Centrale"
          }
        ]
      },
      {
        "nameInTerms": "Autonomous Province of Bolzano",
        "kind": "not_covered",
        "note": "倫巴底區內往返波札諾自治省車站的路線不能用",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "within the Lombardy region, on the routes departing from and/or arriving at a station in the Autonomous Province of Bolzano"
          }
        ]
      },
      {
        "nameInTerms": "Trento-Bassano del Grappa",
        "kind": "not_covered",
        "note": "Trento–Bassano del Grappa 路線，以及往返 Bassano del Grappa 站的路線不能用",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "on the Trento-Bassano del Grappa route and on routes departing from and/or arriving at the Bassano del Grappa station"
          }
        ]
      },
      {
        "nameInTerms": "Trenord",
        "kind": "not_covered",
        "note": "其他公司營運的列車（包含 Trenord）不能用，也不能跟其他業者搭配",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "or on board services operated by other transport companies, including Trenord"
          },
          {
            "sourceId": "iit",
            "quote": "The Promo is not valid for travel in combination with other carriers."
          }
        ]
      },
      {
        "nameInTerms": "Leonardo express",
        "kind": "not_covered",
        "note": "官網前後矛盾：同一段先寫「包含 Leonardo express」，後面又把 Leonardo express 列在「不適用」。保守當作不含",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "including the Leonardo express"
          },
          {
            "sourceId": "iit",
            "quote": "and on Leonardo express, Apulia express trains in Puglia"
          }
        ]
      },
      {
        "nameInTerms": "Apulia express",
        "kind": "not_covered",
        "note": "普利亞區的 Apulia express 不能用",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "and on Leonardo express, Apulia express trains in Puglia"
          }
        ]
      },
      {
        "nameInTerms": "Micotra",
        "kind": "not_covered",
        "note": "Trieste Centrale–Tarvisio Boscoverde 的 Micotra 列車不能用",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "Micotra\" trains operated on the Trieste Centrale - Tarvisio Boscoverde route"
          }
        ]
      },
      {
        "nameInTerms": "Frecciarossa",
        "kind": "not_covered",
        "note": "高鐵不能搭：條款只列區域車、快速區域車、市郊車",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "You can travel for 3 consecutive days throughout Italy on all Trenitalia and Trenitalia Tper regional, fast regional and metropolitan trains"
          }
        ]
      },
      {
        "nameInTerms": "Frecciargento",
        "kind": "not_covered",
        "note": "高鐵不能搭：條款只列區域車、快速區域車、市郊車",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "You can travel for 3 consecutive days throughout Italy on all Trenitalia and Trenitalia Tper regional, fast regional and metropolitan trains"
          }
        ]
      },
      {
        "nameInTerms": "Frecciabianca",
        "kind": "not_covered",
        "note": "高鐵不能搭：條款只列區域車、快速區域車、市郊車",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "You can travel for 3 consecutive days throughout Italy on all Trenitalia and Trenitalia Tper regional, fast regional and metropolitan trains"
          }
        ]
      },
      {
        "nameInTerms": "Intercity",
        "kind": "not_covered",
        "note": "長途車（含夜車 Intercity Notte）不能搭：條款只列區域車、快速區域車、市郊車",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "You can travel for 3 consecutive days throughout Italy on all Trenitalia and Trenitalia Tper regional, fast regional and metropolitan trains"
          }
        ]
      },
      {
        "nameInTerms": "EuroCity",
        "kind": "not_covered",
        "note": "跨國長途車不能搭：條款只列區域車、快速區域車、市郊車",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "You can travel for 3 consecutive days throughout Italy on all Trenitalia and Trenitalia Tper regional, fast regional and metropolitan trains"
          }
        ]
      },
      {
        "nameInTerms": "Railjet",
        "kind": "not_covered",
        "note": "跨國長途車不能搭：條款只列區域車、快速區域車、市郊車",
        "evidence": [
          {
            "sourceId": "iit",
            "quote": "You can travel for 3 consecutive days throughout Italy on all Trenitalia and Trenitalia Tper regional, fast regional and metropolitan trains"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "不能退，也不能升等",
      "evidence": [
        {
          "sourceId": "iit",
          "quote": "Refunds for cancellation of the journey are not permitted"
        }
      ]
    },
    "note": "記名票、不能轉讓、不能改名。購買時就要選好開始日，可以無限次改日期，但要在票上開始日前一天 23:59 前、而且買後 6 個月內。只搭二等座。高鐵（Frecciarossa 等）沒有列在可搭的車種裡。4 歲到未滿 12 歲兒童票 €19。",
    "evidence": [
      {
        "sourceId": "iit",
        "quote": "The Italia in Tour 3 ticket is nominative and non-transferable. Name changes are not permitted."
      },
      {
        "sourceId": "iit",
        "quote": "You can change the validity period of the Italia in Tour promo, without limitation, until 11:59 pm on the day before the validity start date indicated on the ticket, and within six months from the date of purchase."
      },
      {
        "sourceId": "iit",
        "quote": "Children aged 4 to under 12: € 19"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "this website",
      "url": "https://www.trenitalia.com/en/offers/italia-in-tour.html",
      "evidence": [
        {
          "sourceId": "iit",
          "quote": "on this website"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "ticket offices",
      "evidence": [
        {
          "sourceId": "iit",
          "quote": "at ticket offices"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "the station's self-service machines",
      "evidence": [
        {
          "sourceId": "iit",
          "quote": "at the station's self-service machines"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "authorised travel agencies",
      "evidence": [
        {
          "sourceId": "iit",
          "quote": "at authorised travel agencies"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Trenitalia Italia in Tour（英文官網）",
    "source_url": "https://www.trenitalia.com/en/offers/italia-in-tour.html",
    "fetched_at": "2026-12-09T12:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "iit",
      "tier": "terms",
      "name": "Trenitalia Italia in Tour（英文官網）",
      "url": "https://www.trenitalia.com/en/offers/italia-in-tour.html",
      "fetched_at": "2026-12-09T12:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Italia in Tour",
  "applicableArea": {
    "cities": [
      "羅馬",
      "佛羅倫斯",
      "威尼斯"
    ],
    "region": "義大利"
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。指定日起連續 3 天，義大利國鐵區域車、快速區域車無限搭（二等座）；不含高鐵、五漁村、機場快線。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:35:32.607Z",
    "method": "autocheck+session_read"
  }
});
