import { PassSchema, type Pass } from "../../types/schema";

/**
 * 市電・函館バス 1日乗車券：AI 讀官方條款產生、經人工確認的合約資料
 *
 * 由 npm run extract:pipeline 產生，不要手改：要更新就重跑 read、勾確認清單、再 approve。
 * 批次 .extract-runs/pipeline-hakodate-2026-11-24T17-17-49；確認清單在 vault 的 03 驗證/確認清單/。
 * 影響金額的欄位已確認；只顯示的欄位也已確認。
 */
export const HAKODATE_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_HKD_1DAY",
  "name": "市電・函館バス １日乗車券",
  "category": "transport",
  "price": 1600,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "レストラン ヨシヤ",
      "offer": {
        "kind": "gift",
        "text": "コーヒーまたはソフトクリームのサービス"
      },
      "note": "食事の際、お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "食事の際コーヒーまたはソフトクリームのサービス"
        }
      ]
    },
    {
      "nameInTerms": "中華飯店 西園",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "セットメニューを除く、お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "飲食類の10%割引：セットメニューを除く"
        }
      ]
    },
    {
      "nameInTerms": "函館山ロープウェイ",
      "offer": {
        "kind": "gift",
        "text": "オリジナルポストカードプレゼント"
      },
      "note": "ロープウェイ普通運賃乗車券購入時に提示、お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "ロープウェイ普通運賃乗車券購入時に、1日・2日乗車券提示でオリジナルポストカードプレゼント"
        }
      ]
    },
    {
      "nameInTerms": "五島軒 レストラン雪河亭",
      "offer": {
        "kind": "gift",
        "text": "ソフトドリンクのサービス"
      },
      "note": "食事の際、注文の際に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "食事の際ソフトドリンクのサービス"
        },
        {
          "sourceId": "shop_list",
          "quote": "※五島軒本店 レストラン雪河亭、五島軒函館カレー EXPRESS 五稜郭タワー店では注文の際に提示してください。"
        }
      ]
    },
    {
      "nameInTerms": "土蔵茶房 ひし伊",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "セットメニューを除く、お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "飲料料10%割引：セットメニューを除く"
        }
      ]
    },
    {
      "nameInTerms": "印度カレー 小いけ本店",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "アルコール類を除く、お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "飲食料10%割引：アルコール類を除く"
        }
      ]
    },
    {
      "nameInTerms": "函館市青函連絡船記念館 摩周丸",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "入場料金の50円引き"
        }
      ]
    },
    {
      "nameInTerms": "五稜郭タワー",
      "offer": {
        "kind": "gift",
        "text": "オリジナルポストカードプレゼント"
      },
      "note": "展望チケット購入時に提示。他の優待、割引等の併用は不可。お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "展望チケット購入時に乗車券提示でオリジナルポストカードプレゼント。※他の優待，割引等の併用は不可。"
        }
      ]
    },
    {
      "nameInTerms": "五島軒 函館カレー EXPRESS 五稜郭タワー店",
      "offer": {
        "kind": "gift",
        "text": "ドリンクバーのサービス"
      },
      "note": "食事の際、注文の際に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "食事の際ドリンクバーのサービス"
        },
        {
          "sourceId": "shop_list",
          "quote": "※五島軒本店 レストラン雪河亭、五島軒函館カレー EXPRESS 五稜郭タワー店では注文の際に提示してください。"
        }
      ]
    },
    {
      "nameInTerms": "北海道立函館美術館",
      "offer": {
        "kind": "other",
        "text": "特別展観覧料一般100円引き、小・中・高・大学生50円引き"
      },
      "note": "お支払いの前に提示。乗車券の利用日のみ有効",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "特別展観覧料一般100円引き　小・中・高・大学生50円引き"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "函館市電",
            "aliases": [
              "函館市企業局交通部",
              "函館市企業局"
            ]
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "page_4_6",
            "quote": "市電全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "函館バス",
            "aliases": [
              "函館バス株式会社"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "函館バス指定区間（函館バスHP）"
        },
        "certainty": "unclear",
        "certaintyNote": "條款僅載明「函館バス指定区間」，未具體列出適用的路線或站點清單，須至函館バス官方網站查詢。",
        "evidence": [
          {
            "sourceId": "page_4_6",
            "quote": "函館バス指定区間"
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
    "note": "スマートフォン利用・クレジット決済でのみ購入可能（「ぐるっと北海道」やWebアプリ「DohNa!!」から購入）。1つの端末で最大8名分のご利用が可能（乗車券の分配は不可）。スクリーンショットでの利用不可。",
    "evidence": [
      {
        "sourceId": "page_4_6",
        "quote": "市電・函館バス１日乗車券はスマートフォン利用・クレジット決済でのみご購入いただけます。"
      },
      {
        "sourceId": "page_full",
        "quote": "クレジットカード決済のみです。（VISA、Master、JCB、American Express、Diners Club）"
      },
      {
        "sourceId": "page_full",
        "quote": "１つの端末で最大８名分のご利用が可能です。乗車券の分配はできません。"
      },
      {
        "sourceId": "page_full",
        "quote": "スクリーンショットでのご利用はできません。必ずアプリからチケットを表示させてください。"
      }
    ]
  },
  "provenance": {
    "source_name": "函館市企業局 お得な乗車券について（原頁 4–6）",
    "source_url": "https://www.city.hakodate.hokkaido.jp/tram/value-ticket/",
    "fetched_at": "2026-11-23T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "page_4_6",
      "tier": "terms",
      "name": "函館市企業局 お得な乗車券について（原頁 4–6）",
      "url": "https://www.city.hakodate.hokkaido.jp/tram/value-ticket/",
      "fetched_at": "2026-11-23T00:00:00Z"
    },
    {
      "id": "page_full",
      "tier": "terms",
      "name": "函館市企業局 お得な乗車券について（完整頁 1–7）",
      "url": "https://www.city.hakodate.hokkaido.jp/tram/value-ticket/",
      "fetched_at": "2026-11-23T00:00:00Z"
    },
    {
      "id": "shop_list",
      "tier": "terms",
      "name": "乗車券提示サービス店リスト",
      "url": "https://www.city.hakodate.hokkaido.jp/tram/value-ticket/",
      "fetched_at": "2026-11-23T00:00:00Z",
      "source_updated_at": "2024-11-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "applicableArea": {
    "cities": [
      "函館"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），影響金額的欄位已人工確認。市電全線＋函館巴士指定區間，當天到末班車。",
  "purchaseChannels": [{ "kind": "official_info", "name": "官方頁面", "url": "https://www.city.hakodate.hokkaido.jp/tram/value-ticket/" }],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-24T17:40:55.421Z",
    "method": "manual"
  }
});
