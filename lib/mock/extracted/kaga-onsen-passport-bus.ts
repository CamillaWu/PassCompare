import { PassSchema, type Pass } from "../../types/schema";

/**
 * 加賀温泉郷パスポート キャンバス乗車券セット：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_kaga_passport_bus 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_kaga_passport_bus-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KAGA_ONSEN_PASSPORT_BUS: Pass = PassSchema.parse({
  "id": "pass_ATT_KNZ_KAGABUS",
  "name": "含 CAN BUS",
  "category": "attraction",
  "price": 1800,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "加賀市美術館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "1.加賀市美術館"
        },
        {
          "sourceId": "canbus",
          "quote": "※展示替えによる臨時休館日あり、 12月30日～1月1日は休館"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "別所温泉",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "2.別所温泉"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "山中温泉 菊の湯",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "3.山中温泉菊の湯"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "芭蕉の館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "4.芭蕉の館"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "片岡鶴太郎工藝館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "5.片岡鶴太郎工藝館"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "無限庵",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "6.無限庵"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "加賀依緑園",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "7.加賀依緑園"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "魯山人寓居跡いろは草庵",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "8.魯山人寓居跡いろは草"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "山代温泉 総湯",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "9.山代温泉 総湯"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "古総湯",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "10.古総湯"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "九谷焼窯跡展示館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "11.九谷焼窯跡展示館"
        },
        {
          "sourceId": "canbus",
          "quote": "火曜日・12/31・1/1（火曜日が祝日は開館）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "加賀 伝統工芸村 ゆのくにの森",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "12.加賀 伝統工芸村 ゆのくにの森"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "日本自動車博物館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "13.日本自動車博物館"
        },
        {
          "sourceId": "canbus",
          "quote": "休館日：水曜日（祝日の場合は開館）・8月無休・12/26～12/31"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "加賀ゆめのゆ",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "14.加賀ゆめのゆ"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "月うさぎの里",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "15.月うさぎの里"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "実性院",
      "conditions": [
        {
          "kind": "other",
          "text": "因地震影響暫停參拜（未寫恢復日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "16.実性院\n拝観休止中"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "石川県九谷焼美術館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "不含特別展。"
        }
      ],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "17.石川県九谷焼美術館\n※特別展はご利用できません"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "深田久弥山の文化館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "18.深田久弥山の文化館"
        },
        {
          "sourceId": "canbus",
          "quote": "休館日：火曜日（祝日除く）、12/30～1/1"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "加賀市鴨池観察館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "19.加賀市鴨池観察館"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "蔵六園",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "網頁清單列為可用，但 2025 年 4 月版利用指南寫不能使用；以網頁為準，前往前請確認。"
        }
      ],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "20.蔵六園"
        },
        {
          "sourceId": "kagaguide",
          "quote": "※那谷寺・全昌寺・蔵六園はご利用になれません。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "北前船の里資料館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "21.北前船の里資料館"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "中谷宇吉郎雪の科学館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "22.中谷宇吉郎雪の科学館"
        },
        {
          "sourceId": "kagaguide",
          "quote": "22 中谷宇吉郎雪の科学館 ※令和7年4月1日～令和8年3月31日 災害復旧工事のため休館します。"
        },
        {
          "sourceId": "canbus",
          "quote": "2025年4/1～2026年4/3休館"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "片山津温泉総湯",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "23.片山津温泉総湯"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "九谷美陶園",
      "offer": {
        "kind": "gift",
        "text": "酒杯 1 個"
      },
      "note": "消費滿 5,000円（未稅），出示通票；限利用日當天。",
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "九谷美陶園\n5,000円（税別）以上お買い上げの方\n盃（1,500円）１個プレゼント"
        }
      ]
    },
    {
      "nameInTerms": "山中塗うるし座",
      "offer": {
        "kind": "gift",
        "text": "漆筷"
      },
      "note": "消費滿 1,000円，出示通票；限利用日當天。",
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "山中塗うるし座\n1,000円以上お買い上げの方\n塗箸プレゼント"
        }
      ]
    },
    {
      "nameInTerms": "加賀フルーツランド",
      "offer": {
        "kind": "gift",
        "text": "香草茶包"
      },
      "note": "消費滿 1,000円，出示通票；限利用日當天。",
      "evidence": [
        {
          "sourceId": "kaga",
          "quote": "加賀フルーツランド\n1,000円以上お買い上げの方\nハーブティーバッグプレゼント"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "キャン・バス",
            "aliases": [
              "加賀周遊バス",
              "キャンバス"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "山まわり線"
            },
            {
              "nameInTerms": "海まわり線"
            },
            {
              "nameInTerms": "小松空港線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "kaga",
            "quote": "「山まわり線」「海まわり線」「小松空港線」\nの3ルートあります！"
          },
          {
            "sourceId": "kaga",
            "quote": "「加賀温泉郷パスポートキャンバス乗車券セット」はキャンバスが1日乗り放題になる券と施設入場券3枚がセット。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "片山津・橋立循環線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "kaga",
            "quote": "※キャンバス「片山津・橋立循環線」および、「橋立・動橋線」はご利用いただけません。"
          }
        ]
      },
      {
        "nameInTerms": "橋立・動橋線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "kaga",
            "quote": "※キャンバス「片山津・橋立循環線」および、「橋立・動橋線」はご利用いただけません。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "從清單中任選 3 處設施。網頁寫 22 處（清單編號到 23，其中実性院暫停參拜）；2025 年 4 月版指南也寫 22 處，但沒有蔵六園並註明不可用。有效期限為票上利用日印的當天，可事先購買。通票不能多人分用，各設施要整張出示、不可自行撕下。部分設施不能與其他優惠併用。キャンバス車上與事務所不販售。另有不含巴士的版本 1,000円。年末年始營業狀況可能變動。",
    "evidence": [
      {
        "sourceId": "kaga",
        "quote": "・1パスポートを複数名での分け合いはできません。"
      },
      {
        "sourceId": "kaga",
        "quote": "※キャンバス車内、キャンバス事務所では販売していません。"
      },
      {
        "sourceId": "kaga",
        "quote": "※年末年始は施設・店舗とも営業状況が変更になっている場合があります。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "KAGA旅・まちネット",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kagaguide",
          "quote": "加賀温泉郷パスポート販売所 KAGA旅・まちネット／片山津温泉 総湯／山代温泉 総湯売店／山中座／石川県九谷焼美術館／北前船の里資料館／加賀市内の旅館（一部を除く）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "片山津温泉 総湯",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kagaguide",
          "quote": "加賀温泉郷パスポート販売所 KAGA旅・まちネット／片山津温泉 総湯／山代温泉 総湯売店／山中座／石川県九谷焼美術館／北前船の里資料館／加賀市内の旅館（一部を除く）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "山代温泉 総湯売店",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kagaguide",
          "quote": "加賀温泉郷パスポート販売所 KAGA旅・まちネット／片山津温泉 総湯／山代温泉 総湯売店／山中座／石川県九谷焼美術館／北前船の里資料館／加賀市内の旅館（一部を除く）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "山中座",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kagaguide",
          "quote": "加賀温泉郷パスポート販売所 KAGA旅・まちネット／片山津温泉 総湯／山代温泉 総湯売店／山中座／石川県九谷焼美術館／北前船の里資料館／加賀市内の旅館（一部を除く）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "石川県九谷焼美術館",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kagaguide",
          "quote": "加賀温泉郷パスポート販売所 KAGA旅・まちネット／片山津温泉 総湯／山代温泉 総湯売店／山中座／石川県九谷焼美術館／北前船の里資料館／加賀市内の旅館（一部を除く）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "北前船の里資料館",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kagaguide",
          "quote": "加賀温泉郷パスポート販売所 KAGA旅・まちネット／片山津温泉 総湯／山代温泉 総湯売店／山中座／石川県九谷焼美術館／北前船の里資料館／加賀市内の旅館（一部を除く）"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "加賀市内の旅館（一部を除く）",
      "obtain": "physical",
      "note": "住宿旅館請直接洽詢。",
      "evidence": [
        {
          "sourceId": "kagaguide",
          "quote": "加賀温泉郷パスポート販売所 KAGA旅・まちネット／片山津温泉 総湯／山代温泉 総湯売店／山中座／石川県九谷焼美術館／北前船の里資料館／加賀市内の旅館（一部を除く）"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "加賀温泉郷パスポート｜加賀市観光交流機構",
    "source_url": "https://kaga-kikou.jp/850-2/",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "kaga",
      "tier": "terms",
      "name": "加賀温泉郷パスポート｜加賀市観光交流機構",
      "url": "https://kaga-kikou.jp/850-2/",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "kagaguide",
      "tier": "official_other",
      "name": "加賀温泉郷パスポート ご利用ガイド（2025 年 4 月版）",
      "url": "https://kaga-kikou.jp/wp-content/uploads/2026/04/kaga_pass_riyou.pdf",
      "fetched_at": "2026-12-30T00:00:00Z",
      "source_updated_at": "2025-03-01T00:00:00.000Z"
    },
    {
      "id": "canbus",
      "tier": "official_other",
      "name": "加賀周遊バス キャン・バス",
      "url": "https://www.kaga-canbus.jp/index.php",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "加賀溫泉鄉護照",
  "applicableArea": {
    "cities": [
      "加賀"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。山代、山中、片山津等地 22 處任選 3 處，加 CAN BUS 1 日券。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:10.372Z",
    "method": "autocheck+session_read"
  }
});
