import { PassSchema, type Pass } from "../../types/schema";

/**
 * Sapporo-Furano Area Pass（成人，事先購買）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_sapporo_furano 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_sapporo_furano-2026-12-29T18-23-54；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR Hokkaido｜鐵路｜車站清單 8 站（不完整）：Otaru、Sapporo、Biba
 */
export const SAPPORO_FURANO_AREA: Pass = PassSchema.parse({
  "id": "pass_RAIL_HKD_FURA4",
  "name": "札幌富良野 4 日",
  "category": "transport",
  "price": 11000,
  "validity": {
    "type": "consecutive_days",
    "days": 4
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR Hokkaido",
            "aliases": [
              "JR北海道",
              "北海道旅客鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Otaru",
              "aliases": [
                "小樽"
              ]
            },
            {
              "nameInTerms": "Sapporo",
              "aliases": [
                "札幌"
              ]
            },
            {
              "nameInTerms": "Bibai"
            },
            {
              "nameInTerms": "Takikawa"
            },
            {
              "nameInTerms": "Asahikawa"
            },
            {
              "nameInTerms": "Biei"
            },
            {
              "nameInTerms": "Furano"
            },
            {
              "nameInTerms": "New Chitose Airport"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "站名照手冊「Valid area」路線圖抄（圖片，只畫主要站）：Otaru、Sapporo、Bibai、Takikawa、Asahikawa、Biei、Furano、New Chitose Airport。文字頁只寫主要城市",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "Allows the unlimited rides in the designated area and convenient for travel between New Chitose Airport, Sapporo, Otaru, Furano, Biei and Asahikawa!"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "JR Hokkaido Bus, the streetcar and the subway in Sapporo",
        "kind": "not_covered",
        "note": "JR 北海道巴士、札幌市電、札幌地下鐵不能搭",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "・The rail pass cannot be used for JR Hokkaido Bus, the streetcar and the subway in Sapporo."
          }
        ]
      },
      {
        "nameInTerms": "outside of the valid area",
        "kind": "not_covered",
        "note": "在範圍外下車要補範圍外那段的車資",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "・If you get off outside of the valid area, you must pay the normal basic fare and charge for the additional section."
          }
        ]
      },
      {
        "nameInTerms": "Green car",
        "kind": "surcharge",
        "note": "綠色車廂要另付特急費與綠色車廂費",
        "evidence": [
          {
            "sourceId": "hrp_page",
            "quote": "・If you wish to use a first-class car (Green car) on the limited express train, please pay the limited express charge in addition to Green car charge."
          }
        ]
      },
      {
        "nameInTerms": "Tomamu",
        "kind": "not_covered",
        "note": "TOMAMU 不在範圍內",
        "evidence": [
          {
            "sourceId": "hrp_furano_1230",
            "quote": "・Tomamu and ROYCE’Town are not included."
          }
        ]
      },
      {
        "nameInTerms": "ROYCE’Town",
        "kind": "not_covered",
        "note": "ROYCE’Town 站（ロイズタウン）不在範圍內",
        "evidence": [
          {
            "sourceId": "hrp_furano_1230",
            "quote": "・Tomamu and ROYCE’Town are not included."
          }
        ]
      },
      {
        "nameInTerms": "AOIHOSHI series",
        "kind": "surcharge",
        "note": "搭 AOIHOSHI（青い星）列車要另買綠色車廂券",
        "evidence": [
          {
            "sourceId": "hrp_furano_1230",
            "quote": "When you take the AOIHOSHI series, you need to purchase a first-class (green) car ticket separately."
          }
        ]
      },
      {
        "nameInTerms": "AKAIHOSHI series",
        "kind": "surcharge",
        "note": "搭 AKAIHOSHI（赤い星）列車要另買特急券與綠色車廂指定席券",
        "evidence": [
          {
            "sourceId": "hrp_furano_1230",
            "quote": "When you take the AKAIHOSHI series, you need to purchase a limited express ticket & reserved seat first-class (green) car ticket separately."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "所有非日本護照持有人都能用；兌換、購買時要出示護照正本（在留卡、護照影本不行）"
    },
    "note": "售價是事先購買價（海外旅行社兌換券或 JR-EAST Train Reservation），在北海道車站買是 ¥12,000。兒童（6～11 歲）半價。JR 北海道特急全車指定席，搭特急前要先劃位（劃位免費）；客滿時部分特急可以站著搭。效期 4 天從自選的開始日起連續計算。開始日前或沒用過才能退，扣售價 10% 手續費。同一種票效期不能重疊。只在新千歲機場、札幌、旭川站兌換與購買。ROYCE’Town 站不在範圍內。搭 AOIHOSHI 列車要另買綠色車廂券；搭 AKAIHOSHI 列車要另買特急券與綠色車廂指定席券。",
    "evidence": [
      {
        "sourceId": "hrp_page",
        "quote": "All non-Japanese passport holders can use the rail passes. At the time of exchange and purchase, you will be asked to present your valid passport. (Residence card and a copy of passport etc. not acceptable)"
      },
      {
        "sourceId": "hrp_page",
        "quote": "・Refunds for the rail pass after exchange or purchase can be made only before the starting date of the validity period or if unused within the validity period at the designated purchase/exchange counters for the rail pass. In this case, 10% of the sales price (Japanese yen) will be charged as the handling fee"
      },
      {
        "sourceId": "hrp_furano_1230",
        "quote": "・Tomamu and ROYCE’Town are not included."
      },
      {
        "sourceId": "hrp_furano_1230",
        "quote": "When you take the AOIHOSHI series, you need to purchase a first-class (green) car ticket separately."
      },
      {
        "sourceId": "hrp_furano_1230",
        "quote": "When you take the AKAIHOSHI series, you need to purchase a limited express ticket & reserved seat first-class (green) car ticket separately."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "JR-EAST Train Reservation",
      "note": "線上買，到指定窗口或札幌、新千歲機場站的護照讀取售票機領票",
      "evidence": [
        {
          "sourceId": "hrp_page",
          "quote": "Sapporo-Noboribetsu Area Pass, Sapporo-Furano Area Pass and Hokkaido Rail Pass can be purchased by \nJR-EAST Train Reservation."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "Travel agents outside Japan",
      "note": "買兌換券，到北海道指定窗口換票；兌換券自開立日起 3 個月內有效",
      "evidence": [
        {
          "sourceId": "hrp_page",
          "quote": "Please purchase an e-ticket Exchange Order or a paper Exchange Order from a travel agency (website or store) before coming to Japan."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "New Chitose Airport, Sapporo and Asahikawa Stations",
      "note": "車站價 ¥12,000",
      "evidence": [
        {
          "sourceId": "hrp_page",
          "quote": "Sapporo-Furano Area Pass: Available for purchase only at New Chitose Airport, Sapporo and Asahikawa Stations"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "JR 北海道 Rail Pass 官方頁",
    "source_url": "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html",
    "fetched_at": "2026-11-26T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "hrp_page",
      "tier": "terms",
      "name": "JR 北海道 Rail Pass 官方頁",
      "url": "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html",
      "fetched_at": "2026-11-26T00:00:00Z"
    },
    {
      "id": "hrp_pamphlet",
      "tier": "terms",
      "name": "JR 北海道 Rail Pass 手冊",
      "url": "https://www.jrhokkaido.co.jp/global/pdf/e-railpass_pamphlet.pdf",
      "fetched_at": "2026-11-26T00:00:00Z"
    },
    {
      "id": "hrp_furano_1230",
      "tier": "terms",
      "name": "JR 北海道 Sapporo-Furano Area Pass 官方頁（2026-12-30 改版後）",
      "url": "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/index.html",
      "fetched_at": "2026-12-29T18:23:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 北海道 Area Pass",
  "applicableArea": {
    "cities": [
      "札幌",
      "小樽",
      "富良野",
      "美瑛",
      "旭川"
    ],
    "region": "北海道"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。新千歲機場、札幌、小樽、旭川、美瑛、富良野一帶 JR 北海道連續 4 天（不含 TOMAMU、ROYCE’Town）；不含 JR 北海道巴士、札幌市電與地下鐵。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-29T18:24:35.046Z",
    "method": "autocheck+session_read"
  }
});
