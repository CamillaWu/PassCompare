import { PassSchema, type Pass } from "../../types/schema";

/**
 * 加賀周遊バス キャン・バス 1日券：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_canbus_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_canbus_1day-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KAGA_CANBUS_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_KNZ_CANBUS1",
  "name": "1 日",
  "category": "transport",
  "price": 1300,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-03-31"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 100
      },
      "nameInTerms": "魯山人寓居跡いろは草庵",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・魯山人寓居跡いろは草庵「入館料一般100円割引」"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 100
      },
      "nameInTerms": "全昌寺",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・全昌寺「拝観料金大人100円割引」"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "amount",
        "value": 100
      },
      "nameInTerms": "中谷宇吉郎雪の科学館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "キャン・バス官網同一頁說法不一：公告寫休館到 2026/4/3，設施清單仍標「休館中」，設施說明寫到 2026/3/31；去之前先確認"
        }
      ],
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・中谷宇吉郎雪の科学館「入館料割引一般100円割引」"
        },
        {
          "sourceId": "canbus",
          "quote": "中谷宇吉郎雪の科学館と冬の華2025年4/1～2026年4/3休館【1.28修正】"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "魯山人寓居跡いろは草庵",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・魯山人寓居跡いろは草庵「入館料一般100円割引」"
        }
      ]
    },
    {
      "nameInTerms": "山中座",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "限週六日及假日的定期公演。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・山中座「定期上演鑑賞料（土日祝）一般100円割引」"
        }
      ]
    },
    {
      "nameInTerms": "九谷焼窯跡展示館",
      "offer": {
        "kind": "percent",
        "value": 5
      },
      "note": "體驗費。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・九谷焼窯跡展示館「体験料5％引き」"
        }
      ]
    },
    {
      "nameInTerms": "ゆのくにの森",
      "offer": {
        "kind": "gift",
        "text": "吸油面紙"
      },
      "note": "限入村者，在金箔の館領取；要按該設施專屬的「チケットを使う」按鈕出示。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・ゆのくにの森「入村のお客様に限り金箔の館にて【あぶらとり紙】プレゼント」"
        }
      ]
    },
    {
      "nameInTerms": "日本自動車博物館",
      "offer": {
        "kind": "gift",
        "text": "小毛巾"
      },
      "note": "要按專屬的「チケットを使う」按鈕出示。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・日本自動車博物館「ハンドタオルプレゼント」"
        }
      ]
    },
    {
      "nameInTerms": "九谷満月",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "館內消費滿 1,000円。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・九谷満月「館内利用1000円以上で100円割引」"
        }
      ]
    },
    {
      "nameInTerms": "茶房　古九谷",
      "offer": {
        "kind": "gift",
        "text": "季節上生菓子"
      },
      "note": "條款寫消費滿 11,000円（疑似誤植，請向店家確認）。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・茶房　古九谷「11,000円以上ご利用の方に【季節の上生菓子】サービス」"
        }
      ]
    },
    {
      "nameInTerms": "全昌寺",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・全昌寺「拝観料金大人100円割引」"
        }
      ]
    },
    {
      "nameInTerms": "月うさぎの里",
      "offer": {
        "kind": "gift",
        "text": "原創餅乾 1 片"
      },
      "note": "要按專屬的「チケットを使う」按鈕出示。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・月うさぎの里「オリジナルクッキー1枚プレゼント」"
        }
      ]
    },
    {
      "nameInTerms": "加賀フルーツランド",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "百匯聖代折 100円。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・加賀フルーツランド「お好きなパフェ100円引き」"
        }
      ]
    },
    {
      "nameInTerms": "北前船主屋敷蔵六園",
      "offer": {
        "kind": "gift",
        "text": "抹茶招待"
      },
      "note": "消費滿 5,000円。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・北前船主屋敷蔵六園「5,000円以上ご利用の方にお抹茶サービス」"
        }
      ]
    },
    {
      "nameInTerms": "ヴァン・ベール美岬",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "新鮮香草茶。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・ヴァン・ベール美岬「フレッシュハーブティ100円割引」"
        }
      ]
    },
    {
      "nameInTerms": "中谷宇吉郎雪の科学館",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "官網另有 2025/4/1 起的休館公告（迄日 2026/3/31 或 4/3），且仍標「休館中」，前往前請確認。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・中谷宇吉郎雪の科学館「入館料割引一般100円割引」"
        }
      ]
    },
    {
      "nameInTerms": "橋本酒造（大日盛資料館）",
      "offer": {
        "kind": "gift",
        "text": "小酒杯"
      },
      "note": "需購買日本酒 1 瓶以上。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・橋本酒造（大日盛資料館）「日本酒1本以上お買い上げでお猪口プレゼント」"
        }
      ]
    },
    {
      "nameInTerms": "シュガーグライダーロケット",
      "offer": {
        "kind": "percent",
        "value": 5
      },
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "・シュガーグライダーロケット「お支払い金額5％引き」"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "加賀周遊バス　キャン・バス",
            "aliases": [
              "加賀周遊バス",
              "キャン・バス",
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
              "nameInTerms": "海まわり線"
            },
            {
              "nameInTerms": "山まわり線"
            },
            {
              "nameInTerms": "小松空港線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_canbus",
            "quote": "■利用可能路線\n加賀周遊バス　キャン・バス\n海まわり線\n②山まわり線\n③小松空港線"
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
    "refund": {
      "kind": "not_after_activation",
      "note": "僅限未使用，利用日當天以前可變更或退款。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "【変更・払いもどし】未使用に限り利用日当日まで変更・払い戻しが可能です。"
        }
      ]
    },
    "note": "販售及使用期間 2026/8/1～2027/3/31，無除外日。兒童（小學生）650円；每位大人可免費帶 1 名幼兒。車票不含各設施入場費。車上不販售 1 日數位票。",
    "evidence": [
      {
        "sourceId": "tw_canbus",
        "quote": "■チケット販売期間\n2026年8月1日～2027年3月31日"
      },
      {
        "sourceId": "tw_canbus",
        "quote": "※幼児は、大人1人につき1名まで無料となります。"
      },
      {
        "sourceId": "canbus",
        "quote": "※キャンバス車内では1日デジタルチケットは販売いたしておりません。"
      },
      {
        "sourceId": "canbus",
        "quote": "キャンバス乗車券には、施設の入場料は含まれておりません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "note": "信用卡（本人名義 VISA、MasterCard、JCB、Diners）、簽帳卡、預付卡、WESTER 點數。",
      "evidence": [
        {
          "sourceId": "tw_canbus",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "キャンバス1日｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3006000",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_canbus",
      "tier": "terms",
      "name": "キャンバス1日｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3006000",
      "fetched_at": "2026-12-30T00:00:00Z"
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
  "groupName": "加賀周遊巴士 CAN BUS",
  "applicableArea": {
    "cities": [
      "加賀"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。山線、海線、小松機場線當天不限次數，加賀溫泉站出發。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:07.412Z",
    "method": "autocheck+session_read"
  }
});
