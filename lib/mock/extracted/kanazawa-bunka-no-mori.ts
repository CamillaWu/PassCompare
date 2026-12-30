import { PassSchema, type Pass } from "../../types/schema";

/**
 * 文化の森おでかけパス（Kanazawa Cultural Zone Pass）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_bunka_no_mori 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_bunka_no_mori-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KANAZAWA_BUNKA_NO_MORI: Pass = PassSchema.parse({
  "id": "pass_ATT_KNZ_BUNKA",
  "name": "2 日",
  "category": "attraction",
  "price": 1000,
  "validity": {
    "type": "consecutive_days",
    "days": 2,
    "lastDate": "2027-04-30"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "兼六園",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "兼六園\n320円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢城公園（菱櫓・五十間長屋・橋爪門続櫓・橋爪門）",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "金沢城公園（菱櫓・五十間長屋・橋爪門続櫓・橋爪門）\n320円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢21世紀美術館",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "2026-12-30",
              "end": "2027-05-05"
            },
            {
              "start": "2027-05-06",
              "end": "2028-03-31"
            }
          ],
          "text": "2027/5/5 以前沒有適用的館藏展（原文沒寫起始日），2027/5/6～2028/3 預定休館"
        },
        {
          "kind": "reservation_required",
          "note": "只含館藏展，特展不含；看「游泳池」地下部限館藏展期間，且要另外預約當天入場時段。"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "2027年5月5日まで対象となるコレクション展の開催なし\n※2027年5月6日～2028年3月休館（予定）\nコレクション展\n450円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "石川県立美術館",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費的是常設展；企劃展・特展只有優待價。"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "県立美術館\n常設展\n370円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "石川県立歴史博物館",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費的是常設展；企劃展・特展只有優待價。"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "県立歴史博物館\n常設展\n300円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "石川四高記念文化交流館",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "目前暫時休館中，沒寫何時重開。"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "石川四高記念文化交流館\n※当面の間休館\n常設展・特別展\n370円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "いしかわ生活工芸ミュージアム",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含常設展"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "いしかわ生活工芸ミュージアム\n常設展\n260円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢市立中村記念美術館",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "金沢市立中村記念美術館\n企画展・特別展\n310円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢能楽美術館",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "金沢能楽美術館\n企画展・特別展\n310円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "鈴木大拙館",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "鈴木大拙館\n企画展\n310円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "前田土佐守家資料館",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "2026-12-21",
              "end": "2027-04-30"
            }
          ],
          "text": "館內整修休館，預計到 2027 年 4 月底"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "前田土佐守家資料館\n常設展・特別展\n310円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        },
        {
          "sourceId": "mus",
          "quote": "※前田土佐守家資料館は館内リニューアル工事のため令和8年12月21日～令和9年4月末（予定）まで休館しています。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢市老舗記念館",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "金沢市老舗記念館\n常設展・企画展\n100円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "金沢くらしの博物館",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "金沢くらしの博物館\n企画展\n310円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "国立工芸館",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "2026-04-01",
              "end": "2027-03-31"
            }
          ],
          "text": "2026 年度沒有館藏作品展"
        },
        {
          "kind": "reservation_required",
          "note": "免費的只有館藏作品展；企劃展只有優待價。"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "所蔵作品展\n※2026年度の開催予定なし\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "武家屋敷跡 野村家",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "武家屋敷跡 野村家\n常設展\n550円\n入場フリー"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 100
      },
      "nameInTerms": "成巽閣",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "企劃展 700 円→600 円；特展 1,000 円→800 円（這裡記較小的折抵額）。"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "成巽閣\n企画展\n700円\n600円（優待）\n特別展\n1,000円\n800円（優待）"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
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
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "加賀本多博物館\n常設展・特別展\n400円\n350円（優待）"
        },
        {
          "sourceId": "odk",
          "quote": "1施設1回限り有効です。同一施設への再入場はできません。"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "石川県立美術館",
      "offer": {
        "kind": "other",
        "text": "企劃展・特展優待價"
      },
      "note": "折扣金額依展覽而不同。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "県立美術館\n常設展\n370円\n入場フリー\n企画展・特別展\n展覧会により異なる\n優待"
        }
      ]
    },
    {
      "nameInTerms": "石川県立歴史博物館",
      "offer": {
        "kind": "other",
        "text": "企劃展・特展優待價"
      },
      "note": "折扣金額依展覽而不同。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "県立歴史博物館\n常設展\n300円\n入場フリー\n企画展・特別展\n展覧会により異なる\n優待"
        }
      ]
    },
    {
      "nameInTerms": "国立工芸館",
      "offer": {
        "kind": "other",
        "text": "企劃展優待價"
      },
      "note": "折扣金額依展覽而不同。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "企画展\n展覧会により異なる\n優待"
        }
      ]
    },
    {
      "nameInTerms": "特典提供店",
      "offer": {
        "kind": "other",
        "text": "餐飲、體驗、購物的折扣或服務"
      },
      "note": "各店內容不同，每店限用 1 次，請查官網特典店清單。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "飲食・体験等の割引やサービス特典については、特典提供店舗１軒につき１回利用できます。"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "activationDeadline": {
      "latestStartDate": "2027-04-30"
    },
    "refund": {
      "kind": "non_refundable",
      "note": "任何情況（含災害）都不能取消、變更、補發或退款。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "災害時を含むいかなる状況においても、購入後の取消変更・再発行・払戻はできません。"
        }
      ]
    },
    "note": "限 1 人使用，沒有兒童票價，不能與其他折扣併用。最晚使用日是購買日所屬年度的隔年度 4/30（2027/3/31 以前買的為 2027/4/30，原文舉例）。曾有 2023/7/25～7/31 先行販售價 800 円，已過期。官網部分寫 15 個設施，另有頁面列出 17 件（含 2 個只有優待的設施）。",
    "evidence": [
      {
        "sourceId": "odk",
        "quote": "パスポートの共有、複製、転売は禁止しています。"
      },
      {
        "sourceId": "odk",
        "quote": "子ども料金の設定はありません。"
      },
      {
        "sourceId": "odk",
        "quote": "他の割引との併用はできません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "Webket",
      "obtain": "digital",
      "note": "可用多國語言購買。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "多言語表示での購入をご希望の場合は、\nWebket"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "Trip.com",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "Trip.com"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "JTB HP",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "JTB HP"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "ジョルダン",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "ジョルダン"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "Rakuten チケット",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "Rakuten チケット"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "セブンイレブン・ファミリーマート・ローソン・ミニストップ",
      "obtain": "physical",
      "note": "在超商機台輸入商品番號 0262985 或 0262986；拿到印有 QR 碼的紙票。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "以下のコンビニ端末の画面に従って、商品番号「\n0262985\n0262986\n」を入力し、パス購入できます。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "金沢駅観光案内所・金沢中央観光案内所",
      "obtain": "physical",
      "note": "拿到印有 QR 碼的紙票。對象設施現場不販售。",
      "evidence": [
        {
          "sourceId": "odk",
          "quote": "以下の2か所で購入できます。\n金沢駅観光案内所\n金沢中央観光案内所"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "文化の森おでかけパス",
    "source_url": "https://odekakepass.hot-ishikawa.jp/index.html",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "odk",
      "tier": "terms",
      "name": "文化の森おでかけパス",
      "url": "https://odekakepass.hot-ishikawa.jp/index.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "odkfac",
      "tier": "official_other",
      "name": "「文化の森おでかけパス」対象施設",
      "url": "https://odekakepass.hot-ishikawa.jp/facility/index.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "mus",
      "tier": "terms",
      "name": "共通観覧券｜金沢文化振興財団",
      "url": "https://www.kanazawa-museum.jp/passport/index.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "文化之森通票",
  "applicableArea": {
    "cities": [
      "金澤"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。兼六園、金澤城菱櫓、縣立美術館、鈴木大拙館、野村家等 15 處免費，成巽閣、加賀本多博物館有折扣，連續 2 天，不含交通。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:07.032Z",
    "method": "autocheck+session_read"
  }
});
