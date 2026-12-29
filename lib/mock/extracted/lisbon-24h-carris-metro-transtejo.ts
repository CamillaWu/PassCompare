import { PassSchema, type Pass } from "../../types/schema";

/**
 * Lisboa 24h Carris／Metro／Transtejo 票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_24h_cmt 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_24h_cmt-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：CARRIS｜纜車｜只有這些路線：Funiculars、Sta. Justa Lift｜沒寫清
 */
export const LISBON_24H_CARRIS_METRO_TRANSTEJO: Pass = PassSchema.parse({
  "id": "pass_TRN_LIS_24CMT",
  "name": "Carris／Metro／渡輪（Cacilhas）",
  "category": "transport",
  "price": 10.8,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "CARRIS"
          }
        ],
        "modes": [
          "bus",
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "car",
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and on Transtejo (between Cacilhas and Cais do Sodré) for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "met",
            "quote": "Valid for unlimited journeys on Carris, Metro and Transtejo (Cacilhas river connection), during 24 hours following the first validation."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Metro",
            "aliases": [
              "Metropolitano de Lisboa"
            ]
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "car",
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and on Transtejo (between Cacilhas and Cais do Sodré) for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "met",
            "quote": "Valid for unlimited journeys on Carris, Metro and Transtejo (Cacilhas river connection), during 24 hours following the first validation."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "CARRIS"
          }
        ],
        "modes": [
          "ropeway"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Funiculars"
            },
            {
              "nameInTerms": "Sta. Justa Lift"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "條款只寫「CARRIS 全路網」不限次數，沒明說含不含纜索鐵路與聖胡斯塔電梯；這兩種在車上買票的價目表是另外列價。",
        "evidence": [
          {
            "sourceId": "car",
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and on Transtejo (between Cacilhas and Cais do Sodré) for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "car",
            "quote": "Funiculars (until 2 trips)"
          },
          {
            "sourceId": "car",
            "quote": "Sta. Justa Lift (until 2 trips)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Transtejo"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Cacilhas"
            },
            {
              "nameInTerms": "Cais do Sodré"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "car",
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and on Transtejo (between Cacilhas and Cais do Sodré) for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "met",
            "quote": "Valid for unlimited journeys on Carris, Metro and Transtejo (Cacilhas river connection), during 24 hours following the first validation."
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "價格用 2027 年（2027-01-01 起）€10.80；2026 年是 €10.35。渡輪只含 Cacilhas～Cais do Sodré 這一段。票要先加值到 Navegante occasional 卡才能用，卡片另收 €0.50、效期 1 年（CP 頁、Carris 頁都寫）。原文只寫「整個 CARRIS 網路」，纜索鐵道（Glória、Bica、Lavra、Graça）與 Santa Justa 電梯在 Carris 票價頁是另外標價的票（Funiculars 一趟 €4.30，2027 年 €4.40），沒寫 24 小時票包不包含，沒算。",
    "evidence": [
      {
        "sourceId": "car",
        "quote": "Price: €0.50\nValidity: 1 year"
      },
      {
        "sourceId": "car",
        "quote": "24h CARRIS/METRO/TRANSTEJO ticket"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "CARRIS network sales point",
      "note": "Carris 頁：到任何 CARRIS 售票點買卡、加值",
      "evidence": [
        {
          "sourceId": "car",
          "quote": "To get your card and load prepaid tickets onto it, go to any CARRIS network"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "Ticket Vending machines (TVM)",
      "note": "Metro 頁列的購買管道之一",
      "evidence": [
        {
          "sourceId": "met",
          "quote": "Ticket Vending machines (TVM)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Ticket offices",
      "note": "Metro 頁列的購買管道之一",
      "evidence": [
        {
          "sourceId": "met",
          "quote": "Ticket offices"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "New Rates for 2027｜CARRIS",
    "source_url": "https://www.carris.pt/en/discover/new-rates-for-2027/",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "car27",
      "tier": "terms",
      "name": "New Rates for 2027｜CARRIS",
      "url": "https://www.carris.pt/en/discover/new-rates-for-2027/",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "met27",
      "tier": "terms",
      "name": "New fares 2027｜Metropolitano de Lisboa",
      "url": "https://www.metrolisboa.pt/en/2026/12/18/new-fares-2027/",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "car",
      "tier": "terms",
      "name": "Occasional journeys（票價與使用規則）｜CARRIS",
      "url": "https://www.carris.pt/en/buy/occasional-journeys-2/",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "met",
      "tier": "terms",
      "name": "Buy（購票與使用說明）｜Metropolitano de Lisboa",
      "url": "https://www.metrolisboa.pt/en/buy/",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "里斯本 24 小時交通票",
  "applicableArea": {
    "cities": [
      "里斯本"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。地鐵、Carris 公車與電車，加 Cais do Sodré 到 Cacilhas 的渡輪，首刷起 24 小時；纜索鐵路與聖胡斯塔電梯條款沒寫清楚（不算錢）。2027 年價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:41.202Z",
    "method": "autocheck+session_read"
  }
});
