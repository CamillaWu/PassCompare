import { PassSchema, type Pass } from "../../types/schema";

/**
 * 金沢市文化施設共通観覧券 3日間パスポート：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_museum_3day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_museum_3day-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KANAZAWA_MUSEUM_3DAY: Pass = PassSchema.parse({
  "id": "pass_ATT_KNZ_MUS3",
  "name": "3 日",
  "category": "attraction",
  "price": 830,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "金沢蓄音器館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢蓄音器館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／29（火）～1／3（日）、1／19（火）～21（木）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "泉鏡花記念館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "泉鏡花記念館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／29（火）～1／3（日）、2／22（月）～3／2（火）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "寺島蔵人邸",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "寺島蔵人邸"
        },
        {
          "sourceId": "musguide",
          "quote": "〒920-0912　金沢市大手町10-3　TEL（076）224-2789"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／29（火）～1／3（日）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "徳田秋聲記念館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "徳田秋聲記念館"
        },
        {
          "sourceId": "musguide",
          "quote": "〒920-0831　金沢市東山1-19-1　TEL（076）251-4300"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／29（火）～1／3（日）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "安江金箔工芸館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "安江金箔工芸館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／7（月）～11（金）、12／29（火）～1／5（火）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢文芸館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢文芸館"
        },
        {
          "sourceId": "musguide",
          "quote": "〒920-0902　金沢市尾張町1-7-10　TEL（076）263-2444"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／29（火）～1／3（日）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "前田土佐守家資料館",
      "conditions": [
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "2026-12-21",
              "end": "2027-04-30"
            }
          ],
          "text": "館內整修休館（預定到 2027 年 4 月底）"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "前田土佐守家資料館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 月曜日（休日の場合はその直後の平日）、12／21（月）～4月末リニューアル工事"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢市老舗記念館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢市老舗記念館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 月曜日（休日の場合はその直後の平日）、12／28（月）～1／4（月）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "室生犀星記念館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "室生犀星記念館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／29（火）～1／3（日）、2／22（月）～26（金）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "中村記念美術館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "中村記念美術館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 月曜日（休日の場合はその直後の平日）、12／7(月)～14(月)､ 12／28（月）～1／4（月）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "鈴木大拙館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "鈴木大拙館"
        },
        {
          "sourceId": "musguide",
          "quote": "〒920-0964　金沢市本多町3-4-20　TEL（076）221-8011"
        },
        {
          "sourceId": "musguide",
          "quote": "休 月曜日（休日の場合はその直後の平日）、12／28（月）～1／4（月）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢ふるさと偉人館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "這館本來就免費入場。"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢ふるさと偉人館"
        },
        {
          "sourceId": "musguide",
          "quote": "〒920-0993　金沢市下本多町6-18-4　TEL（076）220-2474"
        },
        {
          "sourceId": "musguide",
          "quote": "休 月曜日（休日の場合はその直後の平日）、12／28（月）～1／4（月）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢くらしの博物館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢くらしの博物館"
        },
        {
          "sourceId": "musguide",
          "quote": "休 月曜日（休日の場合はその直後の平日）、12／28（月）～1／4（月）、2／8（月）～12（金）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢能楽美術館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢能楽美術館"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢湯涌夢二館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢湯涌夢二館"
        },
        {
          "sourceId": "musguide",
          "quote": "12／14（月）～22（火）、12／29（火）～1／3（日）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢湯涌江戸村",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢湯涌江戸村"
        },
        {
          "sourceId": "musguide",
          "quote": "休 火曜日（休日の場合はその直後の平日）、12／29（火）～1／3（日）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "谷口吉郎・吉生記念 金沢建築館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "企劃展需另外付費。"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "金沢建築館"
        },
        {
          "sourceId": "musguide",
          "quote": "〒921-8033　金沢市寺町5-1-18　TEL（076）247-3031"
        },
        {
          "sourceId": "musguide",
          "quote": "休 月曜日（休日の場合はその直後の平日）、12／28（月）～1／4（月）"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 80
      },
      "nameInTerms": "石川県立美術館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "限館藏展，370 円→290 円。"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "石川県立美術館（コレクション展に限る）　　３７０円（一般）　２９０円（団体）"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 50
      },
      "nameInTerms": "加賀本多博物館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "400 円→350 円。"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "加賀本多博物館　　　　　　　　　　　　　　４００円（一般）　３５０円（団体）"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 80
      },
      "nameInTerms": "石川四高記念文化交流館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "370 円→290 円。"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "石川四高記念文化交流館　　　　　　　　　　３７０円（一般）　２９０円（団体）"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 60
      },
      "nameInTerms": "石川県立歴史博物館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "限常設展，300 円→240 円。"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "石川県立歴史博物館（常設展に限る）　　　　３００円（一般）　２４０円（団体）"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 50
      },
      "nameInTerms": "いしかわ生活工芸ミュージアム",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "260 円→210 円。"
        }
      ],
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "いしかわ生活工芸ミュージアム　　　　　　　２６０円（一般）　２１０円（団体）"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "不退款、不補發。",
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "※料金の払い戻し、再発行はいたしません。"
        }
      ]
    },
    "note": "每張限 1 人使用。各館另有週一或週二定休（遇假日順延到下一個平日），換展時也可能臨時休館。",
    "evidence": [
      {
        "sourceId": "mus",
        "quote": "※ご利用は1枚に付き1名様となっております。"
      },
      {
        "sourceId": "mus",
        "quote": "※展示替等のために臨時休館する場合があります。事前にご確認ください。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "上記施設の受付窓口",
      "obtain": "physical",
      "note": "在可使用的各文化設施櫃台購買。",
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "上記施設の受付窓口にてお買い求めください。"
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "Webチケット",
      "obtain": "digital",
      "note": "網路電子票；檔案沒寫網址。",
      "evidence": [
        {
          "sourceId": "mus",
          "quote": "1DAYパスポートと3日間パスポートはWebチケットもあります。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "共通観覧券｜金沢文化振興財団",
    "source_url": "https://www.kanazawa-museum.jp/passport/index.html",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "mus",
      "tier": "terms",
      "name": "共通観覧券｜金沢文化振興財団",
      "url": "https://www.kanazawa-museum.jp/passport/index.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "musguide",
      "tier": "official_other",
      "name": "金沢文化振興財団 ミュージアムガイド（令和8～9年 冬，12～2月）",
      "url": "https://www.kanazawa-museum.jp/",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "kadisc",
      "tier": "terms",
      "name": "割引券・共通券｜金沢市観光協会",
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "金澤市文化設施共通券",
  "applicableArea": {
    "cities": [
      "金澤"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。泉鏡花記念館、金箔工藝館、鈴木大拙館等 17 間市立館免費，縣立美術館等另 5 處有折扣，連續 3 天，不含交通。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:11.624Z",
    "method": "autocheck+session_read"
  }
});
