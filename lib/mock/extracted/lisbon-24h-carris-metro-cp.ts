import { PassSchema, type Pass } from "../../types/schema";

/**
 * Lisboa 24h Carris／Metro／CP 票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_24h_cmcp 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_24h_cmcp-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：CARRIS｜纜車｜只有這些路線：Funiculars、Sta. Justa Lift｜沒寫清
 */
export const LISBON_24H_CARRIS_METRO_CP: Pass = PassSchema.parse({
  "id": "pass_TRN_LIS_24CMCP",
  "name": "Carris／Metro／CP 近郊火車",
  "category": "transport",
  "price": 11.85,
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
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and CP (Lisbon urban rail service which includes the Sintra, Azambuja, Cascais and Sado lines) network for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "met",
            "quote": "Valid for unlimited journeys on Carris, Metro and CP (Sintra, Cascais, Azambuja and Sado lines), during 24 hours following the first validation."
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
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and CP (Lisbon urban rail service which includes the Sintra, Azambuja, Cascais and Sado lines) network for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "met",
            "quote": "Valid for unlimited journeys on Carris, Metro and CP (Sintra, Cascais, Azambuja and Sado lines), during 24 hours following the first validation."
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
        "certaintyNote": "條款只寫「CARRIS 全路網」不限次數，沒明說含不含纜索鐵路與聖胡斯塔電梯；這兩種在車上買票的價目表是另外列價。國鐵的頁面寫的是「Carris buses and trams」。",
        "evidence": [
          {
            "sourceId": "car",
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and CP (Lisbon urban rail service which includes the Sintra, Azambuja, Cascais and Sado lines) network for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "car",
            "quote": "Funiculars (until 2 trips)"
          },
          {
            "sourceId": "car",
            "quote": "Sta. Justa Lift (until 2 trips)"
          },
          {
            "sourceId": "cp",
            "quote": "Carris buses and trams"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "CP",
            "aliases": [
              "CP - Comboios de Portugal"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Sintra"
            },
            {
              "nameInTerms": "Azambuja"
            },
            {
              "nameInTerms": "Cascais"
            },
            {
              "nameInTerms": "Sado"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "car",
            "quote": "Valid for an unlimited number of journeys on the entire CARRIS network, on the Metro and CP (Lisbon urban rail service which includes the Sintra, Azambuja, Cascais and Sado lines) network for 24 hours (counting from the first validation)."
          },
          {
            "sourceId": "met",
            "quote": "Valid for unlimited journeys on Carris, Metro and CP (Sintra, Cascais, Azambuja and Sado lines), during 24 hours following the first validation."
          },
          {
            "sourceId": "cp",
            "quote": "Lisbon urban trains (Sintra/Azambuja, Cascais and Sado lines)"
          },
          {
            "sourceId": "cp",
            "quote": "In the last 30 minutes of the validity period, only exits from stations are permitted at CP stations;"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "CP 頁：整張票（含裡面的每一趟）不能換、不能退",
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "The Carris/Metro/CP 24h pass cannot be exchanged or refunded, including the individual journeys it offers."
        }
      ]
    },
    "note": "價格用 2027 年（2027-01-01 起）€11.85；2026 年是 €11.40。注意：CP 官網這頁（無日期）還寫 €11.40，Carris／Metro 公告才是 2027 新價，兩邊沒對上。CP 站最後 30 分鐘只能出站、不能進站；每趟搭 CP、Carris、Metro 都要刷卡。票要先加值到 Navegante occasional 卡才能用，卡片另收 €0.50、效期 1 年（CP 頁、Carris 頁都寫）。CP 頁另提供線上買「兌換券（voucher）」，要到市區火車站售票窗口換成票（兌換券不含卡片）。原文只寫「整個 CARRIS 網路」，纜索鐵道（Glória、Bica、Lavra、Graça）與 Santa Justa 電梯在 Carris 票價頁是另外標價的票（Funiculars 一趟 €4.30，2027 年 €4.40），沒寫 24 小時票包不包含，沒算。",
    "evidence": [
      {
        "sourceId": "cp",
        "quote": "In the last 30 minutes of the validity period, only exits from stations are permitted at CP stations;"
      },
      {
        "sourceId": "cp",
        "quote": "24-hour ticket: €11.40"
      },
      {
        "sourceId": "cp",
        "quote": "The voucher must be exchanged exclusively at a ticket office in the"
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
    },
    {
      "kind": "counter",
      "name": "CP ticket office",
      "obtain": "exchange_required",
      "note": "CP 頁：窗口或市區線售票機買；也可線上買兌換券再到窗口換",
      "evidence": [
        {
          "sourceId": "cp",
          "quote": "It can be purchased at any\nticket office\nor from\nticket vending machines\non Lisbon's urban services, on the Sintra Line;"
        },
        {
          "sourceId": "cp",
          "quote": "You can buy your ticket online by purchasing a voucher."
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
    },
    {
      "id": "cp",
      "tier": "terms",
      "name": "24h Carris/Metro/CP pass｜CP",
      "url": "https://www.cp.pt/info/en/w/24-hours-ticket",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "里斯本 24 小時交通票",
  "applicableArea": {
    "cities": [
      "里斯本",
      "辛特拉",
      "卡斯卡伊斯"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。地鐵、Carris 公車與電車，加 CP 近郊火車（到辛特拉、卡斯卡伊斯等 4 條線），首刷起 24 小時；纜索鐵路與聖胡斯塔電梯條款沒寫清楚（不算錢）。2027 年價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:41.002Z",
    "method": "autocheck+session_read"
  }
});
