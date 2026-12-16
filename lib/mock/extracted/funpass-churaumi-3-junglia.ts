import { PassSchema, type Pass } from "../../types/schema";

/**
 * Okinawa FunPASS 美麗海3合1（Junglia版）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish oki_funpass_chura3_junglia 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-oki_funpass_chura3_junglia-2026-12-09T19-19-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const FUNPASS_CHURAUMI_3_JUNGLIA: Pass = PassSchema.parse({
  "id": "pass_ATT_OKA_FUNC3JG",
  "name": "美麗海 3合1 Junglia 版",
  "category": "attraction",
  "price": 2590,
  "currency": "TWD",
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "美麗海水族館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "美麗海水族館      有包含                           有包含       有包含"
        },
        {
          "sourceId": "fun",
          "quote": "美麗海水族館門票(超值系列不包含) 定價 NT$441"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Junglia Okinawa 一日門票(叢林亞樂園)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "只有「美麗海 3 合 1 Junglia 版」能選；原文沒寫選了 Junglia 之後還能再選幾個、是不是一定要選 Junglia"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "Junglia Okinawa 一日門票(叢林亞樂園) 定價 NT$1760"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Little Universe OKINAWA 微型主題樂園門票 (贈館內冰淇淋一杯)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "Little Universe OKINAWA 微型主題樂園門票 (贈館內冰淇淋一杯) 定價 NT$588"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "沖繩世界門票(玉泉洞)※新增語音導覽服務",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "沖繩世界門票(玉泉洞)※新增語音導覽服務 定價 NT$405"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "東南植物樂園門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "東南植物樂園門票 定價 NT$400"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "東南植物樂園體驗館入場券2張(昆蟲展+Animaru動物接觸體驗區)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "東南植物樂園體驗館入場券2張(昆蟲展+Animaru動物接觸體驗區) 定價 NT$264"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "★期間限定★ 東南植物樂園夜間燈光秀門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        },
        {
          "kind": "other",
          "text": "「期間限定」，原文沒寫是哪段期間；在期間外不能用，這裡保守當不涵蓋"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "★期間限定★ 東南植物樂園夜間燈光秀門票 定價 NT$525"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "名護動植物園入園門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "名護動植物園入園門票 定價 NT$263"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "神話聖地ASMUI健行入場券",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "神話聖地ASMUI健行入場券 定價 NT$490"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "古宇利海洋塔門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "古宇利海洋塔門票 定價 NT$202"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "琉球村門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "琉球村門票 定價 NT$303"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "名護鳳梨園門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "名護鳳梨園門票 定價 NT$243"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "DINO恐龍園亞熱帶森林門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "DINO恐龍園亞熱帶森林門票 定價 NT$202"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "沖繩水果樂園門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "沖繩水果樂園門票 定價 NT$243"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "沖繩兒童王國門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "沖繩兒童王國門票 定價 NT$220"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "萬座毛入場券+任選飲品一杯(松ノ下)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "萬座毛入場券+任選飲品一杯(松ノ下) 定價 NT$91"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "勝連城跡 (宇流麻市)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "勝連城跡 (宇流麻市) 定價 NT$121"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "CAVE OKINAWA鐘乳洞門票",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "CAVE OKINAWA鐘乳洞門票 定價 NT$246"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "新原觀光_沖繩海鹽製作體驗",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "新原觀光_沖繩海鹽製作體驗 定價 NT$410"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "新原觀光_沖繩海底玻璃船遊覽",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "原文要旅客「依購買的 FunPASS 種類選對應的景點」，但沒列出哪種票能選哪些；這裡照共用的景點清單全列（只照原文明寫的三點排除：超值版不含美麗海水族館、Junglia 只有 Junglia 版能選、DMM 水族館寫在超值版）"
        }
      ],
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "新原觀光_沖繩海底玻璃船遊覽 定價 NT$410"
        },
        {
          "sourceId": "fun",
          "quote": "景點和餐飲        任選2個(Junglia版可選Junglia)    任選3個      任選4個"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "購物優惠",
      "offer": {
        "kind": "other",
        "text": "兌換購物優惠券（內容這次原文沒存）"
      },
      "note": "方案表寫「購物優惠 有包含」；使用租車及購物優惠券不算套票使用起算日",
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "購物優惠          有包含                           有包含       有包含"
        },
        {
          "sourceId": "fun",
          "quote": "使用租車及購物優惠券不算在套票使用起算日。"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "票價是台幣（成人）。有效期限 28 天，第 1 個項目使用後 5 天內要用完（官網舉例：購買日起 28 天內最後一項要用完，所以第 1 項最晚約購買後第 24 天）。 景點、餐飲、體驗每兌換 1 項都扣 1 個額度（FAQ Q11）；餐飲清單 22 項這次沒存、也沒放進涵蓋。以下兌換項目不是入場、沒放進涵蓋：IP 小禮品、聯名徽章、首里達磨寺御守、南城飯店 1,000 日圓抵用券、Triple Marine 1,000 日圓抵用券、名護動植物園輕軌小火車乘車券（不含門票）。方案表的兒童票價另計。退款依購買平台規定（FAQ Q5）。",
    "evidence": [
      {
        "sourceId": "fun",
        "quote": "只要是「多合 1」方案中的選項，不論是景點、餐飲或體驗，每兌換 1 個項目 都會扣 1 個使用額度。"
      },
      {
        "sourceId": "fun",
        "quote": "請依照購買平台上的退款條件及政策為主。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "合作通路",
      "obtain": "digital",
      "note": "官網寫「到合作通路購買，取得 PASS 兌換序號」；頁首說明台灣公司 FONTRIP TECHNOLOGY 營運、在 Klook、KKday 等通路販售。美麗海版直接出示通路的 QR 碼兌換",
      "evidence": [
        {
          "sourceId": "fun",
          "quote": "STEP1 到合作通路購買，取得PASS兌換序號。"
        },
        {
          "sourceId": "fun",
          "quote": "FONTRIP TECHNOLOGY CO., LTD.，台灣公司，在 Klook、KKday 等通路販售"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Okinawa FunPASS 好好玩沖繩護照",
    "source_url": "https://okinawa.funpass.app/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "fun",
      "tier": "terms",
      "name": "Okinawa FunPASS 好好玩沖繩護照",
      "url": "https://okinawa.funpass.app/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Okinawa FunPASS",
  "applicableArea": {
    "cities": [
      "那霸",
      "中部",
      "北部"
    ],
    "region": "沖繩"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。美麗海水族館＋任選 2 個（可選 JUNGLIA），第 1 項用後 5 天內用完；台幣標價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:30.937Z",
    "method": "autocheck+session_read"
  }
});
