import { PassSchema, type Pass } from "../../types/schema";

/**
 * 函館「市電・函館バス 1日乗車券」：AI 讀官方條款產生的合約資料（第一張）
 *
 * 來源：npm run extract（scripts/extract/run.mjs），批次 2026-11-24T16-28-43（UTC），第 1 次輸出，gemini-3.8-flash。
 * 批改 16/17（vault：【評測】比價王：讀條款成合約（函館））。唯一錯的欄位：函館美術館的優惠填成「其他」，
 * 標準合約是「折抵 100 円」；折扣與優惠不算錢，不影響比價。
 *
 * 除了下面幾個由程式補的欄位，內容是 AI 原樣輸出，沒有人工修改：
 *   id、category、applicableArea、rawTerms、buyUrl、provenance、sources 的網址與抓取時間、flags
 * 要更新就重跑 extract，不要手改這個檔案。
 *
 * 用 PassSchema.parse 載入：AI 省略的欄位（例如沒有排除時的 exclusions）由合約補預設值，格式不對會直接報錯。
 */
export const HAKODATE_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_HKD_1DAY",
  "name": "市電・函館バス １日乗車券",
  "price": 1600,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "函館市電"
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
            "sourceId": "page_full",
            "quote": "函館市電全線と函館バス指定区間（函館バスHP）が乗り放題の乗車券です。"
          },
          {
            "sourceId": "page_full",
            "quote": "市電全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "函館バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "函館バス指定区間（詳細範圍依函館バスHP為準）"
        },
        "certainty": "unclear",
        "certaintyNote": "條款僅載明函館バス指定区間，未在文中列出具體涵蓋路線或車站，需另參見函館バスHP",
        "evidence": [
          {
            "sourceId": "page_full",
            "quote": "函館バス指定区間\n※ 函館バスのご利用範囲はこちらをご確認下さい（函館バスＨＰ）"
          }
        ]
      }
    ]
  },
  "perks": [
    {
      "nameInTerms": "レストラン ヨシヤ",
      "offer": {
        "kind": "gift",
        "text": "食事の際コーヒーまたはソフトクリームのサービス"
      },
      "note": "お支払いの前に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "レストラン ヨシヤ\t22-1365\t食事の際コーヒーまたはソフトクリームのサービス"
        }
      ]
    },
    {
      "nameInTerms": "中華飯店 西園",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "セットメニューを除く。お支払いの前に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "中華飯店 西園\t27-1943\t飲食類の10%割引：セットメニューを除く"
        }
      ]
    },
    {
      "nameInTerms": "函館山ロープウェイ",
      "offer": {
        "kind": "gift",
        "text": "オリジナルポストカードプレゼント"
      },
      "note": "ロープウェイ普通運賃乗車券購入時に提示。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "函館山ロープウェイ\t23-6288\tロープウェイ普通運賃乗車券購入時に、1日・2日乗車券提示でオリジナルポストカードプレゼント"
        }
      ]
    },
    {
      "nameInTerms": "五島軒 レストラン雪河亭",
      "offer": {
        "kind": "gift",
        "text": "食事の際ソフトドリンクのサービス"
      },
      "note": "注文の際に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "五島軒\nレストラン雪河亭\t23-1106\t食事の際ソフトドリンクのサービス"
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
      "note": "セットメニューを除く。お支払いの前に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "土蔵茶房 ひし伊\t27-3300\t飲食料10%割引：セットメニューを除く"
        }
      ]
    },
    {
      "nameInTerms": "印度カレー 小いけ本店",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "アルコール類を除く。お支払いの前に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "印度カレー 小いけ本店\t22-5100\t飲食料10%割引：アルコール類を除く"
        }
      ]
    },
    {
      "nameInTerms": "函館市青函連絡船記念館 摩周丸",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "入場料金の50円引き。お支払いの前に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "函館市青函連絡船記念館\n摩周丸\t27-2500\t入場料金の50円引き"
        }
      ]
    },
    {
      "nameInTerms": "五稜郭タワー",
      "offer": {
        "kind": "gift",
        "text": "オリジナルポストカードプレゼント"
      },
      "note": "展望チケット購入時に提示。他の優待，割引等の併用は不可。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "五稜郭タワー\t51-4785\t展望チケット購入時に乗車券提示でオリジナルポストカードプレゼント。※他の優待，割引等の併用は不可。"
        }
      ]
    },
    {
      "nameInTerms": "五島軒 函館カレー EXPRESS 五稜郭タワー店",
      "offer": {
        "kind": "gift",
        "text": "食事の際ドリンクバーのサービス"
      },
      "note": "注文の際に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "五島軒 函館カレー EXPRESS\n五稜郭タワー店\t52-5811\t食事の際ドリンクバーのサービス"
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
      "note": "お支払いの前に提示してください。乗車券の利用日のみ有効。",
      "evidence": [
        {
          "sourceId": "shop_list",
          "quote": "北海道立函館美術館\t56-6311\t特別展観覧料一般100円引き\n小・中・高・大学生50円引き"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "note": "スマートフォン利用・クレジット決済でのみ購入可能（「ぐるっと北海道」やWebアプリ「DohNa!!」から購入）。障害者割引なし。1つの端末で最大8名分のご利用が可能（乗車券の分配は不可）。スクリーンショットでの利用不可。",
    "evidence": [
      {
        "sourceId": "page_full",
        "quote": "市電・函館バス１日乗車券はスマートフォン利用・クレジット決済でのみご購入いただけます。\n「ぐるっと北海道」やWebアプリ「DohNa!!」からお買い求めください。"
      },
      {
        "sourceId": "page_full",
        "quote": "※障害者割引はございません"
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
  "category": "transport",
  "applicableArea": {
    "cities": [
      "函館"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash，2026-11-25），內容未經人工修改。市電全線＋函館巴士指定區間，當天到末班車。",
  "buyUrl": "https://www.city.hakodate.hokkaido.jp/tram/value-ticket/",
  "provenance": {
    "source_name": "函館市企業局 官方",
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
  "flags": []
});
