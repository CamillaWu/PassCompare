import { PassSchema, type Pass } from "../../types/schema";

/**
 * 定山渓温泉 日帰りパック（線上版）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish jozankei 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-jozankei-2026-11-30T10-32-59；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 拿掉：業者：じょうてつバス｜巴士｜只有這些路線：かっぱライナー号｜寫清楚
 */
export const JOZANKEI_ONSEN_PACK: Pass = PassSchema.parse({
  "id": "pass_ATT_JOZANKEI",
  "name": "溫泉套票（線上版）",
  "category": "attraction",
  "price": 3500,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "ぬくもりの 宿ふる川",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "ぬくもりの 宿ふる川\n停留所［定山渓湯の町］"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "定山渓万世閣ホテルミリオーネ",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "定山渓万世閣ホテルミリオーネ\n停留所［定山渓］"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "湯の花定山渓殿",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "湯の花定山渓殿\n停留所［定山渓車庫前］"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "やわらぎの里 豊平峡温泉",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "やわらぎの里 豊平峡温泉\n停留所［豊平峡温泉］"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "定山渓ビューホテル",
      "conditions": [
        {
          "kind": "other",
          "text": "土日祝・夏休み、冬休等の特定日はご利用できません。"
        }
      ],
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "定山渓ビューホテル\n土日祝・夏休み、冬休等の特定日はご利用できません。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "旅籠屋 定山渓商店",
      "conditions": [
        {
          "kind": "other",
          "text": "12歳以下のお子様は施設のご利用はできません。"
        }
      ],
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "旅籠屋 定山渓商店\n12歳以下のお子様は施設のご利用はできません。"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "じょうてつバス",
            "aliases": [
              "定鉄バス",
              "定鐵巴士"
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
            "sourceId": "plan_detail",
            "quote": "定山渓・豊平峡の利用可能施設から1ヵ所選べる「温泉入浴券」と、「じょうてつバス1日乗車券」がセットになったお得なパック券です。"
          },
          {
            "sourceId": "buy_page",
            "quote": "6. 当券はじょうてつバスのみ利用できます。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "途中下車",
        "kind": "not_covered",
        "note": "途中下車前途無効",
        "evidence": [
          {
            "sourceId": "buy_page",
            "quote": "2. 途中下車前途無効です。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card",
      "mobile_pay"
    ],
    "refund": {
      "kind": "non_refundable",
      "note": "指定便発便後の変更及び払戻は不可。遅延による払戻も不可。決済料金の変わらない予約の変更は1回のみ可能。",
      "evidence": [
        {
          "sourceId": "buy_page",
          "quote": "3. 遅延しても払戻はいたしません。"
        },
        {
          "sourceId": "buy_page",
          "quote": "4. 指定便発便後の変更及び払戻はいたしません。"
        },
        {
          "sourceId": "buy_page",
          "quote": "5. 決済料金の変わらない予約の変更は1回のみ可能です。"
        }
      ]
    },
    "note": "窓口購入時の料金は大人 3,700円／小人 1,900円（予約サイトより購入は大人 3,500円／小人 1,800円）。予約受付は利用日の1ヶ月前から前日の17:00まで。PC等で購入した場合はバス利用時にスマートフォン・タブレット等の通信機器を持参し、購入時と同アカウントでログインしたチケット画面の提示が必要（画面提示がない場合は充電不足含め利用不可）。バスタオル等は別途料金が発生。0～5歳の未就学児で座席を設ける場合は小人料金と同額が必要、座席を設けない場合は入力不要。",
    "evidence": [
      {
        "sourceId": "plan_detail",
        "quote": "●窓口購入\n大人 3,700円／小人 1,900円\n●予約サイトより購入\n大人 3,500円／小人 1,800円"
      },
      {
        "sourceId": "plan_detail",
        "quote": "ご予約の受付はご利用日の1ヶ月前から前日の17:00までとなります。"
      },
      {
        "sourceId": "buy_page",
        "quote": "PC等でご予約・ご購入されたお客様は、バス利用時に必ずスマートフォン・タブレット等の通信機器をご持参のうえ購入時と同アカウントでログインしチケット画面を乗務員または施設係員へご提示ください。画面提示がない場合（充電不足含む）はご利用できませんのでご注意ください。"
      },
      {
        "sourceId": "buy_page",
        "quote": "※バスタオル等は別途料金が発生します"
      },
      {
        "sourceId": "buy_page",
        "quote": "※0～5歳の（未就学）で座席を設ける場合は子供の人数に含みます。（小人料金と同額）座席を設けない場合は入力不要です。"
      },
      {
        "sourceId": "kappa",
        "quote": "オンライン決済はクレジットカードだけでなくGoogle payやApple pay、PayPayなど利用できます。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "予約サイト",
      "url": "https://jotetsu.quicktrip.jp/buy",
      "obtain": "digital",
      "note": "利用日の1ヶ月前から前日17:00まで予約・購入可能。",
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "●予約サイトより購入"
        },
        {
          "sourceId": "kappa",
          "quote": "予約フォームはこちら（新規ウィンドウで開きます）\n(https://jotetsu.quicktrip.jp/buy)"
        },
        {
          "sourceId": "plan_detail",
          "quote": "ご予約の受付はご利用日の1ヶ月前から前日の17:00までとなります。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "川沿サービスセンター",
      "obtain": "physical",
      "note": "窓口購入価格（大人 3,700円／小人 1,900円）が適用されます。",
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "川沿サービスセンター、藻岩営業所"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "藻岩営業所",
      "obtain": "physical",
      "note": "窓口購入価格（大人 3,700円／小人 1,900円）が適用されます。",
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "川沿サービスセンター、藻岩営業所"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "札幌駅乗車券発売窓口(札幌駅南口タクシー乗り場横)",
      "obtain": "physical",
      "note": "窓口購入価格（大人 3,700円／小人 1,900円）が適用されます。",
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "札幌駅乗車券発売窓口(札幌駅南口タクシー乗り場横)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "北海道さっぽろ観光案内所",
      "obtain": "physical",
      "note": "販売時間/8:30～19:45。窓口購入価格（大人 3,700円／小人 1,900円）が適用されます。",
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "北海道さっぽろ観光案内所\n札幌市北区北6条西4丁目 JR札幌駅 西コンコース北口\n営業時間/年中無休：8:30～20:00 販売時間/8:30～19:45"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "札幌ツーリストインフォメーションセンター",
      "obtain": "physical",
      "note": "販売時間/9:30～18:30。窓口購入価格（大人 3,700円／小人 1,900円）が適用されます。",
      "evidence": [
        {
          "sourceId": "plan_detail",
          "quote": "札幌ツーリストインフォメーションセンター\n札幌市中央区大通西1丁目 さっぽろテレビ塔 1階\n営業時間/年中無休：9:30～18:30 販売時間/9:30～18:30"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "JYOTETSU TRAVEL 温泉日帰りパック 購票頁",
    "source_url": "https://jotetsu.quicktrip.jp/buy",
    "fetched_at": "2026-11-23T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "buy_page",
      "tier": "terms",
      "name": "JYOTETSU TRAVEL 温泉日帰りパック 購票頁",
      "url": "https://jotetsu.quicktrip.jp/buy",
      "fetched_at": "2026-11-23T00:00:00Z"
    },
    {
      "id": "plan_detail",
      "tier": "terms",
      "name": "じょうてつバス 温泉日帰りパック券(定山渓プラン) 方案詳細",
      "url": "https://www.jotetsu.co.jp/bus/busplan/",
      "fetched_at": "2026-11-23T00:00:00Z"
    },
    {
      "id": "kappa",
      "tier": "official_other",
      "name": "定山渓温泉かっぱライナー号",
      "url": "https://www.jotetsu.co.jp/",
      "fetched_at": "2026-11-23T00:00:00Z"
    },
    {
      "id": "route_map",
      "tier": "official_other",
      "name": "じょうてつバス 路線図（2026-03-19 版）",
      "url": "https://www.jotetsu.co.jp/bus/global/qlqoi200000002wi-att/qlqoi20000000bd2.pdf",
      "fetched_at": "2026-11-23T00:00:00Z",
      "source_updated_at": "2026-03-19T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "定鐵巴士 定山溪",
  "applicableArea": {
    "cities": [
      "札幌"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。指定使用日當天：河童號札幌⇄定山溪來回各一班（要預約）、じょうてつバス全線、溫泉日歸入浴 6 家選 1 家。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-30T10:41:16.373Z",
    "method": "autocheck+ai_verify"
  }
});
