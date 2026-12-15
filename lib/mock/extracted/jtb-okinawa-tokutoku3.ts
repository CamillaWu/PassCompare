import { PassSchema, type Pass } from "../../types/schema";

/**
 * JTB 沖縄とくとく3パス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish oki_jtb_tokutoku3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-oki_jtb_tokutoku3-2026-12-09T19-19-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const JTB_OKINAWA_TOKUTOKU3: Pass = PassSchema.parse({
  "id": "pass_ATT_OKA_JTB3",
  "name": "沖縄とくとく3パス",
  "category": "attraction",
  "price": 3800,
  "validity": {
    "type": "consecutive_days",
    "days": 5,
    "lastDate": "2027-04-04"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "ヤンバルクイナ生態展示学習施設 クイナの森",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "ヤンバルクイナ生態展示学習施設 クイナの森　大人(高校生以上) 700円　小人(小・中学生) 300円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "古宇利オーシャンタワー",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "古宇利オーシャンタワー　16歳以上 1,000円　6～15歳 500円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "DINO恐竜PARKやんばる亜熱帯の森",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "DINO恐竜PARKやんばる亜熱帯の森　大人(16歳以上) 1,000円　子供(4歳～15歳) 600円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "OKINAWAフルーツらんど",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "OKINAWAフルーツらんど　大人(高校生以上) 1,200円　子供(4歳以上) 600円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "ネオパークオキナワ",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "ネオパークオキナワ　大人(中学生以上) 1,600円　子供(4歳～小学生) 1,000円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "琉球村",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "琉球村　大人(16歳以上) 2,000円　高校生 1,500円　子供(6歳～15歳） 800円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "体験王国むら咲むら",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "体験王国むら咲むら　大人(大学生以上) 1,000円　中高生 500円　小学生 400円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "美らヤシパークオキナワ・東南植物楽園",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "美らヤシパークオキナワ・東南植物楽園 1,650円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "沖縄こどもの国",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "沖縄こどもの国　大人(16歳以上) 1,000円　子供(15歳以下) 無料"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "世界遺産 玉陵",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "世界遺産 玉陵　大人 300円　小人(中学生以下) 150円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "世界遺産 識名園",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "世界遺産 識名園　大人 400円　小人(中学生以下) 200円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Little Universe OKINAWA",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "Little Universe OKINAWA 2,800円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "旧海軍司令部壕",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "旧海軍司令部壕　大人(高校生以上) 600円　小人(小・中学生) 300円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "おきなわワールド・文化王国玉泉洞",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "おきなわワールド・文化王国玉泉洞 2,000円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "沖縄平和祈念堂",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "沖縄平和祈念堂　大人(大学生以上) 450円　中・高校生 350円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "ひめゆり平和記念資料館",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "ひめゆり平和記念資料館　大人 450円　高校生 250円　小・中学生 150円"
        },
        {
          "sourceId": "tk3",
          "quote": "観光入場16施設の中からお好きな3施設に各1回ご入場いただけます。"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "前売り票，購買後不能取消或退款；遺失不補發",
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "取消について ※前売りチケットのため購入後の取消、払戻しはできません。"
        },
        {
          "sourceId": "tk3",
          "quote": "チケットご購入後の払戻しや紛失された場合の再発行はできません。"
        }
      ]
    },
    "note": "價格是「下期」票價（2026-10-01～2027-04-04 使用）；官網寫「時期によって価格が変動することもあります」。販售 2026-09-01～2027-03-31，購買日當天起可用，到購買日起 216 日後為止（且只能用在可使用期間內）。入場後第 1 處起連續 5 天有效、最後使用日 2027-04-04。官網寫「一部施設では利用できない期間があります」但沒列哪些設施、哪段期間。每處不可重入場、各施設的營業日與時間要自己查。 官網兩處寫法不一致：「組み合わせ例」寫美らヤシパーク 1,650 円，設施清單寫 2,000 円；這裡不用這個數字。不含各設施內的收費設施、收費遊樂設施與餐飲。對象年齡：大人、高校生、小人（6 歳以上～中学生）。",
    "evidence": [
      {
        "sourceId": "tk3",
        "quote": "利用可能期間 2026年10月1日から2027年4月4日まで"
      },
      {
        "sourceId": "tk3",
        "quote": "各施設内の有料入場施設、有料の乗り物及び飲食代は含まれておりません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "JTB 電子チケット（スマートフォン専用）",
      "url": "https://www.jtb.co.jp/leisure/m/pE1031708/",
      "obtain": "digital",
      "note": "票是 JTB 自己企劃、販售的電子票；入場時出示 QR 碼",
      "evidence": [
        {
          "sourceId": "tk3",
          "quote": "https://www.jtb.co.jp/leisure/m/pE1031708/（JTB 電子チケット販售頁，使用條件）"
        },
        {
          "sourceId": "tk3",
          "quote": "入場する施設窓口で「QRコード付きチケット」をご提示ください。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "沖縄とくとく3パス（対象施設・電子チケット）｜JTB",
    "source_url": "https://www.jtb.co.jp/cvstkt/tokutokuticket/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tk3",
      "tier": "terms",
      "name": "沖縄とくとく3パス（対象施設・電子チケット）｜JTB",
      "url": "https://www.jtb.co.jp/cvstkt/tokutokuticket/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JTB とくとくパス",
  "applicableArea": {
    "cities": [
      "那霸",
      "中部",
      "北部"
    ],
    "region": "沖繩"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。16 處設施任選 3 處各一次（不含美麗海水族館），第一次入場起連續 5 天，最晚 2027-04-04。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:33.229Z",
    "method": "autocheck+session_read"
  }
});
