import { PassSchema, type Pass } from "../../types/schema";

/**
 * 金沢市内1日フリー乗車券：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_city_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_city_1day-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：北陸鉄道、西日本JRバス｜巴士｜依範圍判斷（限市中心「指定區域」（路線圖紅框）內的一般路線巴士
 */
export const KANAZAWA_CITY_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_KNZ_CITY1",
  "name": "1 日",
  "category": "transport",
  "price": 800,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "金沢21世紀美術館",
      "offer": {
        "kind": "other",
        "text": "入場費折扣"
      },
      "note": "折扣金額原文沒寫；限使用當天。",
      "evidence": [
        {
          "sourceId": "kabus",
          "quote": "さらに金沢21世紀美術館など27の観光施設の入場料が割引に！"
        }
      ]
    },
    {
      "nameInTerms": "割引対象施設（裏面地図の◆印）",
      "offer": {
        "kind": "other",
        "text": "約 27 個觀光設施入場費折扣"
      },
      "note": "出示 1 日券，限使用當天；設施看路線圖上的◆記號或有貼紙的設施。",
      "evidence": [
        {
          "sourceId": "route",
          "quote": "●１日フリー乗車券を提示していただくと、対象施設"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "北陸鉄道"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "城下まち金沢周遊バス"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "kabus",
            "quote": "・城下まち金沢周遊バス"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "金沢ふらっとバス",
            "aliases": [
              "ふらっとバス"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "kabus",
            "quote": "・金沢ふらっとバス"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "金沢ショッピングバス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "kabus",
            "quote": "・金沢ショッピングバス"
          },
          {
            "sourceId": "kabus",
            "quote": "金沢ショッピングバスは、土・日・祝日や年末年始など、金沢駅と金沢市内中心部を結ぶショッピングバスです。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "北陸鉄道"
          },
          {
            "nameInTerms": "西日本JRバス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "限市中心「指定區域」（路線圖紅框）內的一般路線巴士；跨區搭乘要從區域邊界站起另付起跳票價。"
        },
        "certainty": "unclear",
        "certaintyNote": "範圍是路線圖上的紅框，文字層讀不出框內有哪些站牌。",
        "evidence": [
          {
            "sourceId": "kabus",
            "quote": "・金沢市内中心部指定エリア内の路線バス（北陸鉄道グループおよび西日本JRバス）"
          },
          {
            "sourceId": "route",
            "quote": "・指定エリア（マップ赤枠内）をまたいで乗降する場合の運賃は、指定エリア内運賃との差額ではございません。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "北陸鉄道"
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
              "nameInTerms": "北鉄金沢駅"
            },
            {
              "nameInTerms": "七ツ屋駅"
            },
            {
              "nameInTerms": "上諸江駅"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "route",
            "quote": "北陸鉄道浅野川線\n・北鉄金沢駅・七ツ屋駅・上諸江駅"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "北陸鉄道"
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
              "nameInTerms": "野町駅"
            },
            {
              "nameInTerms": "西泉駅"
            },
            {
              "nameInTerms": "新西金沢駅"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "route",
            "quote": "北陸鉄道石川線\n・野町駅・西泉駅・新西金沢駅"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "金沢ライトアップバス",
        "kind": "not_covered",
        "note": "夜間點燈巴士不能用這張券。",
        "evidence": [
          {
            "sourceId": "kabus",
            "quote": "「金沢市内1日フリー乗車券」は使用できません"
          }
        ]
      },
      {
        "nameInTerms": "IRいしかわ鉄道",
        "kind": "not_covered",
        "note": "不能搭。",
        "evidence": [
          {
            "sourceId": "route",
            "quote": "※IRいしかわ鉄道はご利用いただけません。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "巴士車上和電車內不販售，請先買好。購物巴士只在週六、週日、假日及年末年始等日子行駛。搭一般路線巴士要抽整理券，下車時出示日期面。",
    "evidence": [
      {
        "sourceId": "kabus",
        "quote": "★注意　バスの中では販売していないので乗車前に購入しましょう。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "のりまっし金沢",
      "obtain": "digital",
      "note": "要先登錄居住地、年齡等資料，用信用卡付款，下車時出示手機畫面。",
      "evidence": [
        {
          "sourceId": "kabus",
          "quote": "公式サイト「のりまっし金沢」"
        },
        {
          "sourceId": "kabus",
          "quote": "②クレジットカード決済で購入"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "北鉄駅前センター（金沢駅西口バスターミナル）",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kabus",
          "quote": "北鉄駅前センター（金沢駅西口バスターミナル）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "金沢駅観光案内所",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kabus",
          "quote": "金沢駅観光案内所"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "北鉄グループ案内所及びサービスセンター",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "kabus",
          "quote": "北鉄グループ案内所及びサービスセンター"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "北陸鉄道チケットセンター",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "route",
          "quote": "北陸鉄道チケットセンター（金沢駅西口バスターミナル4番のりば近く）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "北鉄グループ東口案内所",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "route",
          "quote": "北鉄グループ東口案内所（金沢駅東口バスターミナル7番のりば近く）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "北鉄バスサービスセンター武蔵エムザ店",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "route",
          "quote": "北鉄バスサービスセンター武蔵エムザ店（黒門小路内）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "市内主要ホテル等",
      "obtain": "physical",
      "note": "部分飯店，看貼紙。",
      "evidence": [
        {
          "sourceId": "kabus",
          "quote": "市内主要ホテル等"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "金沢観光におすすめのバス｜金沢市観光協会",
    "source_url": "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_187.html",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "kabus",
      "tier": "terms",
      "name": "金沢観光におすすめのバス｜金沢市観光協会",
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_187.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "route",
      "tier": "official_other",
      "name": "金沢市内ルートマップ（バス１日乗車券，2025-04 版）｜金沢市観光協会",
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/lsc/upfile/articleDetail/0000/0760/760_1_file.pdf",
      "fetched_at": "2026-12-30T00:00:00Z",
      "source_updated_at": "2025-04-05T00:00:00.000Z"
    },
    {
      "id": "vk",
      "tier": "official_other",
      "name": "Getting around Kanazawa｜VISIT KANAZAWA",
      "url": "https://visitkanazawa.jp/en/getting-around-kanazawa",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "金澤市內 1 日券",
  "applicableArea": {
    "cities": [
      "金澤"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。北鐵的城下町金澤周遊巴士、ふらっとバス、購物巴士當天不限次數，加北鐵電車金澤～上諸江、野町～新西金澤。均一區間內的其他路線巴士範圍只有地圖（不算錢）。不含燈光巴士與 IR 石川鐵道。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:07.748Z",
    "method": "autocheck+session_read"
  }
});
