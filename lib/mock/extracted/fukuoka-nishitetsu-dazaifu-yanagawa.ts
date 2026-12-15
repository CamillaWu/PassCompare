import { PassSchema, type Pass } from "../../types/schema";

/**
 * 太宰府・柳川観光きっぷ（數位券）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_nishitetsu_dazaifu_yanagawa 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_nishitetsu_dazaifu_yanagawa-2026-12-10T10-34-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const FUKUOKA_NISHITETSU_DAZAIFU_YANAGAWA: Pass = PassSchema.parse({
  "id": "pass_TRN_FUK_NT_DZY",
  "name": "數位券",
  "category": "transport",
  "price": 3620,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "川下り乗船券",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "只限柳川観光開発（株）的「松月乗船場」登船，到西鐵柳川站的川下り案內所報到；受理到 15:00 截止；通常是單程航線，坐完回西鐵柳川站要另外搭計程車、路線巴士（另付費）或免費接駁巴士。12 月～2 月多為暖桌船。"
        }
      ],
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "川下り乗船券"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "宝物殿(太宰府天満宮)",
      "offer": {
        "kind": "other",
        "text": "入館適用團體票價"
      },
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･宝物殿(太宰府天満宮)　団体料金でご利用頂けます"
        }
      ]
    },
    {
      "nameInTerms": "菅公歴史館(太宰府天満宮)",
      "offer": {
        "kind": "other",
        "text": "入館適用團體票價"
      },
      "note": "只有紙本乘車券適用",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･菅公歴史館(太宰府天満宮) 団体料金でご利用頂けます ※紙乗車券のみ"
        }
      ]
    },
    {
      "nameInTerms": "観世音寺／宝蔵(収蔵庫)",
      "offer": {
        "kind": "other",
        "text": "入館適用團體票價"
      },
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･観世音寺／宝蔵(収蔵庫)　団体料金でご利用頂けます"
        }
      ]
    },
    {
      "nameInTerms": "だざいふ遊園地",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "入園費折 ¥100",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･だざいふ遊園地入園料　100円割引き"
        }
      ]
    },
    {
      "nameInTerms": "古賀新きもの館（太宰府店）",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "一日和服租借折 ¥100",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･古賀新きもの館（太宰府店）1日きものレンタル100円割引き"
        }
      ]
    },
    {
      "nameInTerms": "YUZU PREMIUM JAPAN太宰府店",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "購物 9 折，或兌換贈品",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･YUZU PREMIUM JAPAN太宰府店（太宰府駅構内）お買物10％OFF or 特典引換"
        }
      ]
    },
    {
      "nameInTerms": "亀の井ホテル 柳川",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "入浴費折 ¥100",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･亀の井ホテル 柳川入浴料　100円割引き"
        }
      ]
    },
    {
      "nameInTerms": "北原白秋生家",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "入館費折 ¥50",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･北原白秋生家入館料　50円割引き"
        }
      ]
    },
    {
      "nameInTerms": "うなぎのせいろ蒸し 六騎",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "折 ¥100",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･うなぎのせいろ蒸し 六騎　100円割引き"
        }
      ]
    },
    {
      "nameInTerms": "久留米西鉄タクシー",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "折 ¥50",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･久留米西鉄タクシー　50円割引き"
        }
      ]
    },
    {
      "nameInTerms": "有明漬本舗",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "購物 9 折，或兌換贈品",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･有明漬本舗 お買物10％OFF or 特典引換"
        }
      ]
    },
    {
      "nameInTerms": "古賀新きもの館",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "柳川的一日和服租借折 ¥100",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "･古賀新きもの館 1日きものレンタル　100円割引き"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "西鉄",
            "aliases": [
              "西日本鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "福岡（天神）駅"
            },
            {
              "nameInTerms": "薬院駅"
            },
            {
              "nameInTerms": "太宰府駅"
            },
            {
              "nameInTerms": "柳川駅"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "maxRides": 3,
        "evidence": [
          {
            "sourceId": "dazaifu",
            "quote": "西鉄電車往復乗車券\n・福岡（天神）駅または薬院駅→太宰府駅（柳川駅）\n・太宰府駅（柳川駅）→柳川駅（太宰府駅）\n・柳川駅（太宰府駅）→福岡（天神）駅または薬院駅"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "太宰府駅・西鉄柳川駅以外の駅での途中下車（改札を出ること）",
        "kind": "not_covered",
        "note": "出了其他車站的剪票口，或回到購買車站，票就失效",
        "evidence": [
          {
            "sourceId": "dazaifu",
            "quote": "■有効期限は使用開始日を含めて２日間ですが､乗車券をご購入頂いた駅に一旦戻る､又は太宰府駅・柳川駅以外の駅で改札を出られますと無効となりますので､ご注意ください｡"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "這裡讀的是「デジタル券」（大人 ¥3,620）。紙本乘車券大人 ¥3,730，在福岡（天神）站、薬院站購買，紙本自購買日起 1 個月內有效。數位券自購買日起 30 天內有效，使用開始日起 2 日內通用。乘車券不能過自動剪票口（要走有人剪票口）；去程、回程順序可以是福岡→太宰府→柳川→福岡，或福岡→柳川→太宰府→福岡；不能第 1 天去柳川回福岡、第 2 天另外去太宰府回福岡。",
    "evidence": [
      {
        "sourceId": "dazaifu",
        "quote": "■有効期間：\n紙乗車券：ご購入日を含め1カ月間\nデジタル券：ご購入日を含め30日間"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "福岡（天神）駅・薬院駅",
      "obtain": "physical",
      "note": "原文只寫紙乘車券在這兩站購買；數位券的購買方式這份原文沒寫（App 說明被省略）",
      "evidence": [
        {
          "sourceId": "dazaifu",
          "quote": "■紙乗車券：福岡（天神）駅・薬院駅"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "太宰府・柳川観光きっぷ｜西鉄",
    "source_url": "https://www.ensen24.jp/kippu/1",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "dazaifu",
      "tier": "terms",
      "name": "太宰府・柳川観光きっぷ｜西鉄",
      "url": "https://www.ensen24.jp/kippu/1",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "西鐵 太宰府・柳川観光きっぷ",
  "applicableArea": {
    "cities": [
      "福岡",
      "太宰府",
      "柳川"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。天神（或薬院）⇔太宰府⇔柳川的西鐵電車來回，加柳川遊船（只限松月乗船場、15:00 前受理），使用開始日起 2 日內；數位券。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:34:53.493Z",
    "method": "autocheck+session_read"
  }
});
