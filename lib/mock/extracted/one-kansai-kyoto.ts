import { PassSchema, type Pass } from "../../types/schema";

/**
 * ONE KANSAI 京都満喫3wayパス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish one_kansai_kyoto 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-one_kansai_kyoto-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：阪急京都線｜鐵路｜車站清單 6 站（不完整）：大阪梅田、京都河原町、桂、嵐山、天神橋筋六丁目、
 *   - 標不確定：業者：京阪｜鐵路｜車站清單 4 站（不完整）：淀屋橋、出町柳、中書島、宇治｜寫清楚：原文只列各區間的
 *   - 標不確定：業者：ＪＲ西日本｜鐵路｜車站清單 7 站（不完整）：大阪、京都、宇治、嵯峨嵐山、京橋、新大阪、JR野
 */
export const ONE_KANSAI_KYOTO: Pass = PassSchema.parse({
  "id": "pass_TRN_KSI_ONEKYOTO",
  "name": "1 日",
  "category": "transport",
  "price": 1800,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-03-31"
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "阪急京都線"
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
              "nameInTerms": "大阪梅田"
            },
            {
              "nameInTerms": "京都河原町"
            },
            {
              "nameInTerms": "桂"
            },
            {
              "nameInTerms": "嵐山"
            },
            {
              "nameInTerms": "天神橋筋六丁目"
            },
            {
              "nameInTerms": "北千里"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只列各區間的兩端站（大阪梅田～京都河原町、桂～嵐山、天神橋筋六丁目～北千里），區間內的站沒逐一列出。",
        "evidence": [
          {
            "sourceId": "onekansai",
            "quote": "阪急京都線（大阪梅田～京都河原町、桂～嵐山、天神橋筋六丁目～北千里）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "京阪"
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
              "nameInTerms": "淀屋橋"
            },
            {
              "nameInTerms": "出町柳"
            },
            {
              "nameInTerms": "中書島"
            },
            {
              "nameInTerms": "宇治"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只列各區間的兩端站（淀屋橋～出町柳、中書島～宇治）。",
        "evidence": [
          {
            "sourceId": "onekansai",
            "quote": "京阪（淀屋橋～出町柳、中書島～宇治）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "ＪＲ西日本"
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
              "nameInTerms": "大阪"
            },
            {
              "nameInTerms": "京都"
            },
            {
              "nameInTerms": "宇治"
            },
            {
              "nameInTerms": "嵯峨嵐山"
            },
            {
              "nameInTerms": "京橋"
            },
            {
              "nameInTerms": "新大阪"
            },
            {
              "nameInTerms": "JR野江"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只列各區間的兩端站（大阪～京都、京都～宇治、京都～嵯峨嵐山、大阪～京橋、新大阪～JR野江）。",
        "evidence": [
          {
            "sourceId": "onekansai",
            "quote": "ＪＲ西日本（大阪～京都、京都～宇治、京都～嵯峨嵐山、大阪～京橋、新大阪～JR野江）"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "ほかの乗車券・ＩＣカード乗車券",
        "kind": "not_covered",
        "note": "不能和其他車票、IC 卡併用，也不能用精算機",
        "evidence": [
          {
            "sourceId": "onekansai",
            "quote": "デジタル企画券はほかの乗車券・ＩＣカード乗車券との併用はできません。精算機もご利用になれません。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "refund": {
      "kind": "refundable",
      "note": "未使用（還沒按「使用票券」）且在效期開始前或效期內，可在 KANSAI MaaS 自己操作免手續費退款；購買時指定的使用日過了、票過期就不能退",
      "evidence": [
        {
          "sourceId": "onekansai",
          "quote": "未使用（\"チケットを使う\"ボタンを押下する前）で有効期間の開始日前または有効期間内に限り、「KANSAI MaaS」で無手数料にて払いもどします（お客様ご自身の操作で行っていただきます）。"
        }
      ]
    },
    "note": "要先註冊 KANSAI MaaS 會員並用信用卡付款；一次最多買 4 張，買完可以把票轉給別人；只能用有 QR 碼的剪票口；使用日前一個月起到當天才開賣；車站窗口、阪急旅遊中心、京都觀光案內所都不賣。",
    "evidence": [
      {
        "sourceId": "onekansai",
        "quote": "・ご購入には「KANSAI MaaS」の会員登録、クレジットカードでのお支払いが必要です。"
      },
      {
        "sourceId": "onekansai",
        "quote": "・複数枚同時購入後にチケットを第三者に分配することで、購入者以外の方が利用することができます。一度に４枚まで同時購入できます。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_app",
      "name": "KANSAI MaaS アプリ",
      "obtain": "digital",
      "note": "要先下載 App，用 QR 碼過有 QR 的剪票口",
      "evidence": [
        {
          "sourceId": "onekansai",
          "quote": "KANSAI MaaS アプリまたはWEBサイトよりご購入ください。※KANSAI MaaS アプリはダウンロードが必要となります。"
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "KANSAI MaaS WEBサイト",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "onekansai",
          "quote": "KANSAI MaaS アプリまたはWEBサイトよりご購入ください。※KANSAI MaaS アプリはダウンロードが必要となります。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "〈デジタル企画券〉ONE KANSAI 京都満喫3wayパス｜阪急電鉄",
    "source_url": "https://www.hankyu.co.jp/ticket/otoku/013943.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "onekansai",
      "tier": "terms",
      "name": "〈デジタル企画券〉ONE KANSAI 京都満喫3wayパス｜阪急電鉄",
      "url": "https://www.hankyu.co.jp/ticket/otoku/013943.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "ONE KANSAI 京都満喫3wayパス",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。阪急京都線、京阪、JR 的大阪－京都、宇治、嵐山指定區間一天無限搭；KANSAI MaaS 數位票。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:26.669Z",
    "method": "autocheck+session_read"
  }
});
