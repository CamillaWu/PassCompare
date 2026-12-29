import { PassSchema, type Pass } from "../../types/schema";

/**
 * あいの風・IR 1日フリーきっぷ：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_ainokaze_ir_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_ainokaze_ir_1day-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：あいの風とやま鉄道、IRいしかわ鉄道｜鐵路｜車站清單 6 站（不完整）：金沢、東金沢、森本、津
 */
export const AINOKAZE_IR_1DAY: Pass = PassSchema.parse({
  "id": "pass_RAIL_KNZ_AIIR1",
  "name": "1 日",
  "category": "transport",
  "price": 2000,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-03-28"
  },
  "usableOn": {
    "weekdays": [
      0,
      6
    ],
    "holidays": true,
    "extraDateRanges": [
      {
        "start": "04-30",
        "end": "05-01"
      },
      {
        "start": "08-03",
        "end": "08-14"
      },
      {
        "start": "12-21",
        "end": "12-31"
      }
    ]
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "カターレ富山",
      "offer": {
        "kind": "other",
        "text": "比賽當日券優惠價，每場前 50 名另送資料夾"
      },
      "note": "在球場售票處出示車票；頁面列出的是指定場次（例：10/11、10/17、10/25）。",
      "evidence": [
        {
          "sourceId": "aino",
          "quote": "特典対象試合のスタジアム「チケットブース」にて、あいの風とやま鉄道の対象きっぷをご提示いただくと、観戦チケット（当日券）を優待価格でご購入いただけます！\nさらに、各試合先着５０名に「とやま絵巻クリアファイル」プレゼント！"
        }
      ]
    },
    {
      "nameInTerms": "アランマーレ富山",
      "offer": {
        "kind": "amount",
        "value": 1000
      },
      "note": "指定比賽自由席：一般 1,500円（原價 2,500円），高中生以下 500円；在比賽售票處出示車票。",
      "evidence": [
        {
          "sourceId": "aino",
          "quote": "特典対象試合のチケット売場であいの風とやま鉄道の対象きっぷまたは、ファンクラブ会員証をご提示いただくと、観戦チケット(自由席)を優待価格でご購入いただけます。"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "あいの風とやま鉄道"
          },
          {
            "nameInTerms": "IRいしかわ鉄道"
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
              "nameInTerms": "金沢"
            },
            {
              "nameInTerms": "東金沢"
            },
            {
              "nameInTerms": "森本"
            },
            {
              "nameInTerms": "津幡"
            },
            {
              "nameInTerms": "倶利伽羅"
            },
            {
              "nameInTerms": "越中宮崎"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "金沢駅～越中宮崎駅間の普通列車に１日乗り降りできます。"
          },
          {
            "sourceId": "irterms",
            "quote": "・金沢駅～越中宮崎駅間の普通列車が1日乗り降り自由の切符です。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "一万三千尺物語",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "あいの風サイクルトレイン",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "北陸新幹線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "JR城端線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "氷見線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "高山本線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "IRいしかわ鉄道線 金沢駅～大聖寺駅間",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "えちごトキめき鉄道線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "（観光列車「一万三千尺物語」、あいの風サイクルトレイン、北陸新幹線、ＪＲ城端線・氷見線・高山本線\n、\nIRいしかわ鉄道線 金沢駅～大聖寺駅間\n、えちごトキめき鉄道線ではご利用できません。乗り越した場合は別途運賃が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "あいの風ライナー",
        "kind": "surcharge",
        "note": "另購ライナー券 300円。",
        "fee": 300,
        "evidence": [
          {
            "sourceId": "aino",
            "quote": "あいの風ライナーをご利用の際は「ライナー券」300円が別途必要です。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "窗口購買：有效期內未使用可在購買處退款，手續費 220円；停駛造成者免手續費。my route 購買者除停駛且未使用外不能退款。",
      "evidence": [
        {
          "sourceId": "aino",
          "quote": "払戻しは、有効期間内で未使用の場合に限り発売箇所で行います。（手数料220円）"
        },
        {
          "sourceId": "aino",
          "quote": "ご利用日当日のみ購入可能です。払戻し及び乗車日の変更はできませんので、ご了承うえお買い求めください。"
        }
      ]
    },
    "note": "只能在週六、週日、國定假日與特定期間使用（GW 4/30～5/1、盂蘭盆 8/3～8/14、年末年始 12/21～12/31）。利用期間 2026/4/4～2027/3/28（IR 官網寫全年販售及利用）。IR 鐵道以「ＩＲ・あいの風１日フリーきっぷ」名稱販售。發售期間 2026/3/4～2027/3/28，乘車日 1 個月前起賣。富山 GRN サンダーバーズ 2026 球季優惠已結束。",
    "evidence": [
      {
        "sourceId": "aino",
        "quote": "ＩＲいしかわ鉄道では、名称を「ＩＲ・あいの風１日フリーきっぷ」として発売します。"
      },
      {
        "sourceId": "aino",
        "quote": "発売期間\n2026年3月4日（水）～2027年3月28日（日）\n※乗車日の１ヵ月前から当日まで発売"
      },
      {
        "sourceId": "irterms",
        "quote": "通年で発売。土曜、日曜、祝日と特定期間のみ利用可能"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "あいの風とやま鉄道 有人駅窓口",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "aino",
          "quote": "＜あいの風とやま鉄道＞\n有人駅窓口"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "津幡・金沢・松任・小松・加賀温泉の各駅窓口",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "aino",
          "quote": "津幡・金沢・松任・小松・加賀温泉の各駅窓口"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "my route（マイルート）",
      "obtain": "digital",
      "note": "只能利用當天購買，不能退款或改日期；一支手機最多大人 4 名、兒童 4 名，需一起乘車。",
      "evidence": [
        {
          "sourceId": "aino",
          "quote": "・スマートフォンで「my route（マイルート）」をダウンロードし、決済情報等をご登録後、購入可能です。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "企画きっぷ｜あいの風とやま鉄道",
    "source_url": "https://ainokaze.co.jp/ticket/plan",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "aino",
      "tier": "terms",
      "name": "企画きっぷ｜あいの風とやま鉄道",
      "url": "https://ainokaze.co.jp/ticket/plan",
      "fetched_at": "2026-12-30T00:00:00Z",
      "source_updated_at": "2026-08-28T00:00:00.000Z"
    },
    {
      "id": "irterms",
      "tier": "terms",
      "name": "企画きっぷ｜IRいしかわ鉄道",
      "url": "https://www.ishikawa-railway.jp/ticket/ticket_plan/",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "愛之風・IR 1 日券",
  "applicableArea": {
    "cities": [
      "金澤",
      "高岡",
      "富山"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。金澤～高岡～富山～越中宮崎的普通車當天不限次數；只有週末、假日與指定期間能用，不含新幹線。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:06.752Z",
    "method": "autocheck+session_read"
  }
});
