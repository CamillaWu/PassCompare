import { PassSchema, type Pass } from "../../types/schema";

/**
 * JTB とくとく5パス ジャングリア沖縄：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish oki_jtb_junglia5 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-oki_jtb_junglia5-2026-12-09T19-19-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const JTB_JUNGLIA_TOKUTOKU5: Pass = PassSchema.parse({
  "id": "pass_ATT_OKA_JTBJG5",
  "name": "とくとく5パス ジャングリア沖縄",
  "category": "attraction",
  "price": 13000,
  "validity": {
    "type": "consecutive_days",
    "days": 5,
    "lastDate": "2027-04-04"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "ジャングリア沖縄",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "申込者中有非日本國內居住者時，入園時可能要補「非居住者向け」票價與本票的差額（台灣旅客適用）；原文寫在整張票的注意事項、沒說只限哪個設施，這裡保守地套在 JUNGLIA 這個大金額項目上"
        },
        {
          "kind": "reservation_required",
          "note": "只含入場券，不含スパチケット、プレミアムパス"
        }
      ],
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        },
        {
          "sourceId": "jg5",
          "quote": "JUNGLIA　大人(12歳以上) 6,930円"
        },
        {
          "sourceId": "jg5",
          "quote": "※お申込者の中に非日本国内在住の方がいる場合、入園時に非居住者向けチケット代との差額のお支払いが必要になる場合があります。"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄の入場チケットはスパチケット、プレミアムパスは含まれておりません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "沖縄美ら海水族館",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        },
        {
          "sourceId": "jg5",
          "quote": "沖縄美ら海水族館　大人（18歳以上） 2,180円"
        }
      ]
    },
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
          "sourceId": "jg5",
          "quote": "ヤンバルクイナ生態展示学習施設 クイナの森　大人(高校生以上) 700円　小人(小・中学生) 300円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "古宇利オーシャンタワー　16歳以上 1,000円　6～15歳 500円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "DINO恐竜PARKやんばる亜熱帯の森　大人(16歳以上) 1,000円　子供(4歳～15歳) 600円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "OKINAWAフルーツらんど　大人(高校生以上) 1,200円　子供(4歳以上) 600円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "ネオパークオキナワ　大人(中学生以上) 1,600円　子供(4歳～小学生) 1,000円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "琉球村　大人(16歳以上) 2,000円　高校生 1,500円　子供(6歳～15歳） 800円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "体験王国むら咲むら　大人(大学生以上) 1,000円　中高生 500円　小学生 400円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "美らヤシパークオキナワ・東南植物楽園　大人(15歳以上) 2,000円　小人(4歳～14歳） 800円　3歳以下 無料"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "沖縄こどもの国　大人(16歳以上) 1,000円　子供(15歳以下) 無料"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "世界遺産 玉陵　大人 300円　小人(中学生以下) 150円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "世界遺産 識名園　大人 400円　小人(中学生以下) 200円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "Little Universe OKINAWA　大人（18歳以上） 2,800円　中人（12～17歳） 2,100円　小人（4歳～11歳） 1,600円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "旧海軍司令部壕　大人(高校生以上) 600円　小人(小・中学生) 300円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "おきなわワールド・文化王国玉泉洞　大人 2,000円　小人（4歳～14歳） 1,000円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "沖縄平和祈念堂　大人(大学生以上) 450円　中・高校生 350円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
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
          "sourceId": "jg5",
          "quote": "ひめゆり平和記念資料館　大人 450円　高校生 250円　小・中学生 150円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "ナゴパイナップルパーク",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "ナゴパイナップルパーク　大人(16歳以上) 1,500円　小人（4歳～15歳） 800円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "CAVE OKINAWA",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "CAVE OKINAWA　大人(高校生以上) 1,200円　高校生 1,500円　小人(3歳以上) 600円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "ビオスの丘",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "ビオスの丘　大人(中学生以上) 2,200円　小人(4歳～小学生) 1,100円"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "なごアグリパーク",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "兌換的是琉球バナナケイク 1 個＋指定軟性飲料一份（約 800 日圓），入場免費；不是入場券"
        }
      ],
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "なごアグリパーク　琉球バナナケイク1つ+指定から選べるソフトドリンクセット 800円相当"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "アスムイハイクス",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "アスムイハイクス　大人(15歳以上) 2,500円相当　小人(6～14歳) 1,000円相当"
        },
        {
          "sourceId": "jg5",
          "quote": "※ジャングリア沖縄、沖縄美ら海水族館に加え、観光入場21施設からお好きな3施設を選び、各施設に1回ご入場いただけます。"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "eligibility": {
      "other": "申込者中有非日本國內居住者時，入園時可能要補「非居住者向け」票價差額（台灣旅客適用）"
    },
    "refund": {
      "kind": "non_refundable",
      "note": "前売り票，購買後不能取消或退款、遺失不補發；因天候不良或設施方休業等 JTB 認定的不得已理由時，可能退款",
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "取消について ※前売りチケットのため購入後の取消、払戻しはできません。"
        },
        {
          "sourceId": "jg5",
          "quote": "ただし、天候不良や施設側の都合による休業など、当社がやむを得ないと認める事由がある場合には、払い戻しの対応をさせていただく場合がございます。"
        }
      ]
    },
    "note": "價格是「下期」票價（2026-10-01～2027-04-04 使用）；官網寫「時期によって価格が変動することもあります」。販售 2026-09-01～2027-03-31，購買日當天起可用，到購買日起 216 日後為止（且只能用在可使用期間內）。入場後第 1 處起連續 5 天有效、最後使用日 2027-04-04。官網寫「一部施設では利用できない期間があります」但沒列哪些設施、哪段期間。每處不可重入場、各施設的營業日與時間要自己查。 各設施的入場料金是 2026 年 9 月的含稅價。不含設施內的收費活動、收費遊樂設施與餐飲。對象年齡：大人、高校生、中学生、小人（4 歳以上～小学生），4 歲以下若設施要收費要現場付。",
    "evidence": [
      {
        "sourceId": "jg5",
        "quote": "※各施設の入場料金は、2026年9月現在の税込価格です。"
      },
      {
        "sourceId": "jg5",
        "quote": "※各施設の有料イベント、有料の乗り物および飲食代は含まれておりません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "JTB 電子チケット（スマートフォン専用）",
      "url": "https://www.jtb.co.jp/leisure/m/pE1031711/",
      "obtain": "digital",
      "note": "票是 JTB 自己企劃、販售的電子票；入場時出示 QR 碼",
      "evidence": [
        {
          "sourceId": "jg5",
          "quote": "https://www.jtb.co.jp/leisure/m/pE1031711/（JTB 電子チケット販售頁）"
        },
        {
          "sourceId": "jg5",
          "quote": "入場する施設窓口で「QRコード付きチケット」をご提示ください。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "とくとく5パス ジャングリア沖縄（対象施設・電子チケット）｜JTB",
    "source_url": "https://www.jtb.co.jp/cvstkt/tokutokuticket/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jg5",
      "tier": "terms",
      "name": "とくとく5パス ジャングリア沖縄（対象施設・電子チケット）｜JTB",
      "url": "https://www.jtb.co.jp/cvstkt/tokutokuticket/",
      "fetched_at": "2026-12-10T00:00:00Z",
      "source_updated_at": "2026-09-01T00:00:00.000Z"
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
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。JUNGLIA＋美麗海水族館＋21 處任選 3 處各一次；非日本居民進 JUNGLIA 可能要補差額，所以 JUNGLIA 不算進省下的錢。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:32.905Z",
    "method": "autocheck+session_read"
  }
});
