import { PassSchema, type Pass } from "../../types/schema";

/**
 * Tokyo City Pass（1 日基本版）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_city_pass 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_city_pass-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const TOKYO_CITY_PASS: Pass = PassSchema.parse({
  "id": "pass_TRN_TYO_CITYPASS1D",
  "name": "1 日基本版",
  "category": "transport",
  "price": 2400,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Tokyo Dome City Attractions",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文只寫「Tokyo Dome City Attractions」¥1,000 的體驗，沒寫是哪些遊樂設施"
        }
      ],
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Tokyo Dome City Attractions Included ¥1,000"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ocha Culture Creation Museum",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "免費的是入場券（Admission Ticket）"
        }
      ],
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Ocha Culture Creation Museum  Admission Ticket"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Japan Sake and Shochu Information Center",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "免費的是三種酒的試飲組（Sake Tasting Set of Three），不是入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Japan Sake and Shochu Information Center  Sake Tasting Set of Three"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kotobukiyu Ueno",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "免費的是澡堂＋桑拿＋毛巾組（Bath + Sauna + Towel Set）"
        }
      ],
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Kotobukiyu Ueno  Bath + Sauna + Towel Set"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Marutake (Tsukiji)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "免費的是玉子燒（Tamagoyaki），不是入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Marutake (Tsukiji)  Tamagoyaki (Japanese Omelet)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sensoji Temple",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "免費的是焚香體驗（Incense Experience）；淺草寺本身本來就免費參拜"
        }
      ],
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Sensoji Temple  Incense Experience"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Sushizanmai",
      "offer": {
        "kind": "amount",
        "value": 1000
      },
      "note": "All stores in Tokyo；整張票只有 1 張餐飲券（×1）",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Sushizanmai   All stores in Tokyo  ¥1,000 OFF"
        }
      ]
    },
    {
      "nameInTerms": "Isomaru Suisan",
      "offer": {
        "kind": "amount",
        "value": 1000
      },
      "note": "上野、秋葉原、新宿、淺草、澀谷的店",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Isomaru Suisan   Ueno, Akihabara, Shinjuku, Asakusa, Shibuya  ¥1,000 OFF"
        }
      ]
    },
    {
      "nameInTerms": "Momo Paradise",
      "offer": {
        "kind": "amount",
        "value": 1000
      },
      "note": "All stores in Tokyo",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Momo Paradise   All stores in Tokyo  ¥1,000 OFF"
        }
      ]
    },
    {
      "nameInTerms": "Tenku Lounge TOP of TREE",
      "offer": {
        "kind": "amount",
        "value": 1000
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Tenku Lounge TOP of TREE"
        }
      ]
    },
    {
      "nameInTerms": "José Luis SHIBUYA",
      "offer": {
        "kind": "amount",
        "value": 1000
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "José Luis SHIBUYA"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Metro"
          },
          {
            "nameInTerms": "Toei Subway"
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
            "sourceId": "citypass",
            "quote": "Unlimited subway rides All 13 Tokyo Metro and Toei Subway lines"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "note": "售價用平常價 ¥2,400；官網現在是限時價 ¥1,900（原文沒寫限時到哪天），買之前看官網（2026-12-11 Camilla 選甲：促銷價一律用原價）；頁首另有「1day 3,650yen」，對照「¥5,550 對 ¥1,900」推測是省下的金額，不是售價。可選 1～3 天；另外可加購景點（Warner Bros 東京製片廠 +¥6,600 起、teamLab Planets +¥3,600 起、Skyliner 單程 +¥2,310 起等），加購費另算，沒讀。部分景點（Skytree、teamLab 等）要事先預約日期時段。有效天數的常見問題在折疊區，原文沒展開。",
    "evidence": [
      {
        "sourceId": "citypass",
        "quote": "Limited-time price (tax included). Optional spot fees are separate."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Tokyo City Pass 官網",
      "obtain": "exchange_required",
      "note": "網路購買後收到 QR 碼 email，到任一東京 Metro／都營地下鐵站的觀光票券機掃描，換發地鐵票；景點出示手機 QR 碼",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Scan the QR code at a tourist ticket machine in any Tokyo Metro or Toei Subway station to have your ticket issued."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tokyo City Pass｜Official Site",
    "source_url": "https://tokyocitypass.com/en/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "citypass",
      "tier": "terms",
      "name": "Tokyo City Pass｜Official Site",
      "url": "https://tokyocitypass.com/en/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Tokyo City Pass",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。東京 Metro 與都營地下鐵 24 小時，加 6 項體驗（淺草寺、築地玉子燒等，多為體驗不是入場）；比價用平常價 ¥2,400，官網常有限時價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:26:00.634Z",
    "method": "autocheck+session_read"
  }
});
