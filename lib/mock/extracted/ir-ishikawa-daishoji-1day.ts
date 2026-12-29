import { PassSchema, type Pass } from "../../types/schema";

/**
 * IRいしかわ鉄道 1日フリー 大聖寺～金沢：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_ir_daishoji 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_ir_daishoji-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const IR_ISHIKAWA_DAISHOJI_1DAY: Pass = PassSchema.parse({
  "id": "pass_RAIL_KNZ_IRDAI",
  "name": "大聖寺～金澤",
  "category": "transport",
  "price": 1000,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "usableOn": {
    "weekdays": [
      0,
      6
    ],
    "holidays": true,
    "extraDateRanges": [
      {
        "start": "04-27",
        "end": "05-01"
      },
      {
        "start": "07-27",
        "end": "08-31"
      },
      {
        "start": "12-21",
        "end": "12-31"
      }
    ]
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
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
              "nameInTerms": "大聖寺"
            },
            {
              "nameInTerms": "加賀温泉"
            },
            {
              "nameInTerms": "動橋"
            },
            {
              "nameInTerms": "粟津"
            },
            {
              "nameInTerms": "小松"
            },
            {
              "nameInTerms": "明峰"
            },
            {
              "nameInTerms": "能美根上"
            },
            {
              "nameInTerms": "小舞子"
            },
            {
              "nameInTerms": "美川"
            },
            {
              "nameInTerms": "加賀笠間"
            },
            {
              "nameInTerms": "西松任"
            },
            {
              "nameInTerms": "松任"
            },
            {
              "nameInTerms": "野々市"
            },
            {
              "nameInTerms": "西金沢"
            },
            {
              "nameInTerms": "金沢"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_irdai",
            "quote": "ＩＲいしかわ鉄道線：大聖寺～金沢間"
          },
          {
            "sourceId": "tw_irdai",
            "quote": "ＩＲいしかわ鉄道線 大聖寺～金沢間の普通列車が１日乗り降り自由なきっぷです。"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "tabiwa：僅限未使用，利用開始日當天以前可退款或變更。",
      "evidence": [
        {
          "sourceId": "tw_irdai",
          "quote": "・変更及び払戻は有効期間内で使用開始前（未使用）の場合のみ可能です（運行不能時を含みます）。"
        },
        {
          "sourceId": "tw_irdai",
          "quote": "利用開始日当日まで払い戻し可能です。"
        }
      ]
    },
    "note": "僅限週六、週日、國定假日與特定期間使用。tabiwa 條款的設定期間寫成「2026年4月4日～2026年3月28日」（結束日早於開始日，疑似 2027 年之誤；販售期間到 2027年3月28日），官網另寫販售全年。帶國中生以下兒童同行時另有「スマイルきっぷ」。",
    "evidence": [
      {
        "sourceId": "tw_irdai",
        "quote": "（平日利用不可　※下記特定期間を除く）"
      },
      {
        "sourceId": "irplan",
        "quote": "2024年3月16日（土）から通年で発売。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "note": "利用日 1 個月前 10:00 起販售到利用當天；只能用本人名義的信用卡（VISA、MasterCard、JCB、Diners）、簽帳卡、預付卡或 WESTER 點數付款。要走有站員的剪票口出示畫面，不能過自動閘門。",
      "evidence": [
        {
          "sourceId": "tw_irdai",
          "quote": "※利用日1か月前10:00から有効開始日当日まで発売"
        },
        {
          "sourceId": "tw_irdai",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "加賀温泉、小松、松任、金沢、津幡のIR各駅窓口",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "irplan",
          "quote": "・加賀温泉、小松、松任、金沢、津幡のIR各駅窓口"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "マルチコピー機設置のセブンーイレブン店舗",
      "note": "當天只賣到 12:00。",
      "evidence": [
        {
          "sourceId": "irplan",
          "quote": "マルチコピー機設置のセブンーイレブン店舗\n※当日12時まで発売"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "セブンチケットサイト",
      "evidence": [
        {
          "sourceId": "irplan",
          "quote": "セブンチケットサイト"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "ジョルダン「乗換案内」",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "irplan",
          "quote": "【デジタルきっぷを購入できるアプリ】\nジョルダン「乗換案内」\n、\ntabiwa by WESTER\n、\nmy route\n、\nRYDE"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "my route",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "irplan",
          "quote": "【デジタルきっぷを購入できるアプリ】\nジョルダン「乗換案内」\n、\ntabiwa by WESTER\n、\nmy route\n、\nRYDE"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "RYDE",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "irplan",
          "quote": "【デジタルきっぷを購入できるアプリ】\nジョルダン「乗換案内」\n、\ntabiwa by WESTER\n、\nmy route\n、\nRYDE"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "IR大聖寺金沢｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3000900",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_irdai",
      "tier": "terms",
      "name": "IR大聖寺金沢｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3000900",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "irplan",
      "tier": "official_other",
      "name": "企画きっぷ｜IRいしかわ鉄道",
      "url": "https://www.ishikawa-railway.jp/ticket/ticket_plan/",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "IR 石川鐵道 1 日券",
  "applicableArea": {
    "cities": [
      "金澤",
      "加賀"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。金澤到小松、加賀溫泉、大聖寺當天不限次數；只有週末、假日與指定期間能用。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:09.760Z",
    "method": "autocheck+session_read"
  }
});
