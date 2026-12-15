import { PassSchema, type Pass } from "../../types/schema";

/**
 * FUKUOKA TOURIST CITY PASS（福岡市＋太宰府）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_citypass_dazaifu 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_citypass_dazaifu-2026-12-10T10-34-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：（不限）｜巴士、鐵路、地鐵、渡輪｜車站清單 2 站（不完整）：Fukuoka City、Daz
 */
export const FUKUOKA_CITYPASS_DAZAIFU: Pass = PassSchema.parse({
  "id": "pass_TRN_FUK_CITYPASS_DZF",
  "name": "福岡市＋太宰府 1日",
  "category": "transport",
  "price": 2800,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "Fukuoka City Museum",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "常設展大人 ¥200 → ¥150",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka City Museum （Permanent Exhibition）Adults 200 yen → 150 yen"
        }
      ]
    },
    {
      "nameInTerms": "Fukuoka Tower",
      "offer": {
        "kind": "amount",
        "value": 80
      },
      "note": "入場大人 ¥800 → ¥720（頁面寫的價格）",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka Tower （Admission）Adults 800 yen → 720 yen"
        }
      ]
    },
    {
      "nameInTerms": "Fukuoka City Science Museum",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "基本展、Dome Theatre 一般節目，大人 ¥510 起 9 折",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Basic exhibition 10% off from￥510 (adult)"
        }
      ]
    },
    {
      "nameInTerms": "Yusentei Garden",
      "offer": {
        "kind": "amount",
        "value": 40
      },
      "note": "入場大人 ¥200 → ¥160",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Yusentei Garden （Admission）Adults 200 yen → 160 yen"
        }
      ]
    },
    {
      "nameInTerms": "Fukuoka Art Museum",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "常設展大人 ¥200 → ¥150",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka Art Museum （Permanent Exhibition）Adults 200 yen → 150 yen"
        }
      ]
    },
    {
      "nameInTerms": "Shofuen Garden",
      "offer": {
        "kind": "amount",
        "value": 20
      },
      "note": "入場大人 ¥100 → ¥80",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Shofuen Garden （Admission）Adults 100 yen → 80 yen"
        }
      ]
    },
    {
      "nameInTerms": "Fukuoka Asian Art Museum",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "常設展大人 ¥200 → ¥150",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka Asian Art Museum （Permanent Exhibition）Adults 200 yen → 150 yen"
        }
      ]
    },
    {
      "nameInTerms": "Rakusuien Garden",
      "offer": {
        "kind": "amount",
        "value": 20
      },
      "note": "入場大人 ¥100 → ¥80",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Rakusuien Garden （Admission）Adults 100 yen → 80 yen"
        }
      ]
    },
    {
      "nameInTerms": "Hakata Machiya Folk Museum",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "入場大人 ¥200 → ¥150",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Hakata Machiya Folk Museum （Admission）Adults 200 yen → 150 yen"
        }
      ]
    },
    {
      "nameInTerms": "Uminonakamichi Seaside Park",
      "offer": {
        "kind": "gift",
        "text": "贈送原創明信片（有數量限制）"
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Uminonakamichi Seaside Park Free offer of an original post card"
        }
      ]
    },
    {
      "nameInTerms": "Kanzeonji Temple Treasure House",
      "offer": {
        "kind": "other",
        "text": "入場適用團體票價"
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Kanzeonji Temple Treasure House （Admission）Applicable to group fare"
        }
      ]
    },
    {
      "nameInTerms": "Dazaifu Tenmangu Treasure Hall",
      "offer": {
        "kind": "other",
        "text": "入場適用團體票價"
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Dazaifu Tenmangu Treasure Hall （Admission）Applicable to group fares"
        }
      ]
    },
    {
      "nameInTerms": "Dazaifu Tenmangu Kanko History Museum",
      "offer": {
        "kind": "other",
        "text": "入場適用團體票價"
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Dazaifu Tenmangu Kanko History Museum （Admission）Applicable to group fares"
        }
      ]
    },
    {
      "nameInTerms": "Dazaifu Amusement Park",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "入場費折 ¥100",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Dazaifu Amusement Park 100 yen discount on the entrance fee"
        }
      ]
    },
    {
      "nameInTerms": "Zauo main store",
      "offer": {
        "kind": "gift",
        "text": "送一杯軟性飲料"
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Zauo main store One free soft drink"
        }
      ]
    },
    {
      "nameInTerms": "Umizuri Park",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "釣魚費用",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Umizuri Park 10％ discount on fishing fee"
        }
      ]
    },
    {
      "nameInTerms": "Imazu Sports Park",
      "offer": {
        "kind": "amount",
        "value": 30
      },
      "note": "冰淇淋折 ¥30；中華包子折 ¥20（10～3 月）",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Imazu Sports Park 30 yen discount on ice cream"
        }
      ]
    },
    {
      "nameInTerms": "JF FUKUOKA Gyoren",
      "offer": {
        "kind": "gift",
        "text": "買「夕焼けめんたい」優惠券，加送 2 份鰯明太子"
      },
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "JF FUKUOKA Gyoren Get 2 Iwashi Mentaiko (sardine with spicy cod roe) with a purchase of Yuyake Mentaiko Discount Tickets"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "modes": [
          "bus",
          "rail",
          "subway",
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Fukuoka City"
            },
            {
              "nameInTerms": "Dazaifu"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "頁面只寫「巴士、電車、地鐵、渡輪一日無限搭」與適用區域（福岡市與太宰府），沒列業者、路線或車站；涵蓋路線在導覽地圖 PDF（本批原文未存）。",
        "evidence": [
          {
            "sourceId": "citypass",
            "quote": "It offers one-day unlimited rides on buses, trains, subways and ferries."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Dazaifu Liner Bus \"Tabito\"",
        "kind": "not_covered",
        "note": "太宰府旅人巴士不能用",
        "evidence": [
          {
            "sourceId": "citypass",
            "quote": "*This pass is not available for Dazaifu Liner Bus \"Tabito.\""
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "只賣給以短期滯留簽證在日本的海外旅客，購買時要出示護照"
    },
    "note": "只能使用一天（紙本：刮開使用日期；數位：按「Start of use」）。上巴士要在下車時出示給司機，搭電車、地鐵要出示給站務人員。涵蓋的業者與路線在導覽地圖 PDF（GUIDE MAP，本批原文未存），頁面本身沒列。",
    "evidence": [
      {
        "sourceId": "citypass",
        "quote": "FUKUOKA TOURIST CITY PASS is only available to overseas tourists staying in Japan on a short-stay visa. Such tourists can purchase the pass by presenting his or her passport at the sales counter."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "Nishitetsu Tenjin Expressway Bus Terminal",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Nishitetsu Tenjin Expressway Bus Terminal"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Hakata Bus Terminal",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Hakata Bus Terminal"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Fukuoka Airport Bus Terminals (Domestic & Int'l)",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka Airport Bus Terminals (Domestic & Int'l)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Nishitetsu Fukuoka (Tenjin) Station",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Nishitetsu Fukuoka (Tenjin) Station"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Fukuoka City Subway Customer Service Center at Tenjin and Hakata Station",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka City Subway Customer Service Center at Tenjin and Hakata Station"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Hakata Station General Information Center（Kyushu Railway Company）",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Hakata Station General Information Center（Kyushu Railway Company）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Fukuoka City Tourist Information Center Tenjin",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka City Tourist Information Center Tenjin"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Showa Bus Co., Ltd.",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Showa Bus Co., Ltd."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Fukuoka Municipal Ferry",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka Municipal Ferry"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Fukuoka Airport International Terminal HIS Travel Service Center",
      "obtain": "physical",
      "note": "紙本版，出示護照購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Fukuoka Airport International Terminal HIS Travel Service Center"
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "smartphone app（數位版）",
      "obtain": "digital",
      "deviceRestriction": "App 只開放韓國、台灣、泰國的旅客下載",
      "note": "數位版用手機 App 購買",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "Due to privacy protection laws, this app is only available to visitors from South Korea, Taiwan and Thailand."
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "my route (online ticket)",
      "note": "原文只寫「線上售票」，沒說取得方式",
      "evidence": [
        {
          "sourceId": "citypass",
          "quote": "my route (online ticket)"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "FUKUOKA TOURIST CITY PASS（福岡市官方觀光網）",
    "source_url": "https://gofukuoka.jp/citypass.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "citypass",
      "tier": "terms",
      "name": "FUKUOKA TOURIST CITY PASS（福岡市官方觀光網）",
      "url": "https://gofukuoka.jp/citypass.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "FUKUOKA TOURIST CITY PASS",
  "applicableArea": {
    "cities": [
      "福岡",
      "太宰府"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。福岡市與太宰府的巴士、電車、地鐵、渡輪一日無限搭（頁面沒列業者與路線），不含太宰府旅人巴士；只賣給短期簽證的海外旅客。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:34:53.490Z",
    "method": "autocheck+session_read"
  }
});
