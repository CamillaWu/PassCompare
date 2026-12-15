import { PassSchema, type Pass } from "../../types/schema";

/**
 * 往復 飛騨エリアフリーきっぷ バスコース 名古屋市內發：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nk_hida_area_free_bus 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nk_hida_area_free_bus-2026-12-11T13-20-17；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 3 站（不完整）：名古屋市内、飛騨金山、飛騨古川｜寫清楚：名古屋市内
 *   - 標不確定：業者：（不限）｜鐵路｜車站清單 2 站（不完整）：飛騨金山、飛騨古川｜寫清楚：「フリー區間」飛騨金山
 *   - 標不確定：業者：濃飛乗合自動車｜巴士｜只有這些路線：白川郷線、平湯・新穂高線｜沒寫清楚：バスコース附的濃飛巴士
 */
export const HIDA_AREA_FREE_BUS: Pass = PassSchema.parse({
  "id": "pass_RAIL_NGO_HIDA3",
  "name": "巴士路線（名古屋市內發）",
  "category": "transport",
  "price": 12370,
  "validity": {
    "type": "consecutive_days",
    "days": 3
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "名古屋市内"
            },
            {
              "nameInTerms": "飛騨金山"
            },
            {
              "nameInTerms": "飛騨古川"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "名古屋市内（名古屋發）～飛騨金山～飛騨古川的 JR：去程與回程各一趟特急「ひだ」普通車指定席（指定席找不到位時可坐自由席）。路線只寫起訖站與區間，沒逐站列出。岐阜發、大垣發另有票價，不在這張。",
        "maxRides": 2,
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "発駅から飛騨地区との往復に特急「ひだ」号の普通車指定席が利用でき、ＪＲ線フリー区間内（飛騨金山～飛騨古川間）は特急列車および快速・普通列車の普通車自由席が乗り降り自由なきっぷです。"
          },
          {
            "sourceId": "jrc",
            "quote": "特急列車の普通車指定席は片道あたり１列車に限り利用可能です。"
          }
        ]
      },
      {
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "飛騨金山"
            },
            {
              "nameInTerms": "飛騨古川"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "「フリー區間」飛騨金山～飛騨古川：有效期間內，出示回程券片，特急、快速、普通列車的普通車自由席可以任意上下車（途中下車也限這段）。有些特急「ひだ」高山～飛騨古川間不開，班次有限。",
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "ＪＲ線フリー区間内は、有効期間内に限り、「かえり」券の提示で特急列車または快速・普通列車の普通車自由席が乗り降り自由です。"
          },
          {
            "sourceId": "jrc",
            "quote": "(2)途中下車\nフリー区間（飛騨金山～飛騨古川）に限り取り扱います。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "濃飛乗合自動車",
            "aliases": [
              "濃飛バス"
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
              "nameInTerms": "白川郷線"
            },
            {
              "nameInTerms": "平湯・新穂高線"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "バスコース附的濃飛巴士引換券「二選一」：白川郷線巴士來回票（預約制巴士除外），或「高山＆新穂高自由乘車券」（平湯・新穂高線可自由上下車）。只能選其中一種，不是兩個都能用；買了之後怎麼選、引換地點原文只寫「詳しくはこちら」。",
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "濃飛乗合自動車（濃飛バス）の白川郷線バス往復乗車券（予約制バスを除く）または高山＆新穂高フリー乗車券（平湯・新穂高線が乗降自由）のどちらか１つと引き換えられる濃飛バス引換券がセット。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "ご利用いただけない期間",
        "kind": "not_covered",
        "note": "不能使用的期間：4/27～5/6、8/10～8/19、12/28～隔年 1/6；有效期間跨到這些日子也不延長",
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "通年 ただし、4月27日～5月6日、8月10日～8月19日、12月28日～翌年1月6日の各期間（以下「ご利用いただけない期間」という。）を除きます。"
          }
        ]
      },
      {
        "nameInTerms": "以下に記載されていない列車・座席",
        "kind": "not_covered",
        "note": "表上沒列的列車、座席不能用（要另付運賃・料金）；綠色車廂（G）的料金不含，只有運賃部分有效",
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "以下に記載されていない列車・座席はご利用いただけません。（乗車する際は別途運賃・料金が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "グリーン車",
        "kind": "surcharge",
        "note": "指定列車上車後想坐綠色車廂，車內有空位時可補綠色車廂料金變更",
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "所定のグリーン料金をお支払いいただき、グリーン車への変更の取扱いをすることができます。"
          }
        ]
      },
      {
        "nameInTerms": "乗り越し",
        "kind": "surcharge",
        "note": "搭過範圍（去程超過飛騨古川、特急超過フリー區間最遠停靠站、回程超出）要另付乘車區間的運賃・料金",
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "乗り越した場合は、別途、乗車区間に必要な運賃・料金をいただきます。"
          }
        ]
      },
      {
        "nameInTerms": "逆方向の利用、異なる経路の利用",
        "kind": "not_covered",
        "note": "フリー區間以外，只能照票上寫的方向與路線搭，不能反方向、不能走別條路",
        "evidence": [
          {
            "sourceId": "jrc",
            "quote": "ＪＲ線フリー区間以外では、きっぷに表示された方向・経路にしたがって利用する場合に限り有効です。（逆方向の利用、異なる経路の利用はできません）"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "出發前、整張都沒用的話可退：售價扣 220 圓（運賃手續費）再扣指定席券手續費（每片 340 圓起，依發車前後天數變動）；旅行開始後不能退；「濃飛バス引換券」或「お食事引換券」單獨不退",
      "evidence": [
        {
          "sourceId": "jrc",
          "quote": "旅行中止による払戻しはいたしません。"
        }
      ]
    },
    "note": "只讀バスコース、名古屋市內發這一張：飛騨金山～飛騨古川為自由區間；岐阜發同價 12,370 円、大垣發 12,780 円；お食事コース（高山・飛騨古川用、下呂用）價格相同、引換券不同，買了不能改。沒有兒童票。發售條件：去程特急「ひだ」普通車指定席有位子才能賣（客滿可改坐自由席）。不能與其他折扣併用。有效期間 3 天。",
    "evidence": [
      {
        "sourceId": "jrc",
        "quote": "こども用の設定はございません。"
      },
      {
        "sourceId": "jrc",
        "quote": "往路の特急「ひだ」号の普通車指定席が予約可能な場合に限ります。"
      },
      {
        "sourceId": "jrc",
        "quote": "イ　本きっぷに対して、他の割引との併用はできません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "「きっぷうりば」がある駅及び、サポートつき指定席券売機設置駅",
      "obtain": "physical",
      "note": "東海道本線（二川～近江長岡）、高山本線（長森～飛騨古川）、中央本線（金山～木曽福島）等的 JR 東海車站",
      "evidence": [
        {
          "sourceId": "jrc",
          "quote": "＜「きっぷうりば」がある駅及び、サポートつき指定席券売機設置駅＞"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "ＪＲ西日本インターネット予約サービス（「e5489」）",
      "obtain": "exchange_required",
      "note": "JR 西日本營運的線上預約；買後要到 JR 東海有人窗口或「5489サービス」券賣機領票，領票期限到有效期間結束日",
      "evidence": [
        {
          "sourceId": "jrc",
          "quote": "イ　ＪＲ西日本インターネット予約サービス（「e5489」）"
        },
        {
          "sourceId": "jrc",
          "quote": "「e5489」で予約されたきっぷのお受け取りは、東海道新幹線、東海道本線（二川～近江長岡間）"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "旅行会社",
      "obtain": "physical",
      "note": "上述各車站周邊的主要旅行社分店、營業所",
      "evidence": [
        {
          "sourceId": "jrc",
          "quote": "上記の各駅周辺の主な旅行会社の支店・営業所"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "飛騨エリアフリーきっぷ｜お得なきっぷ詳細情報｜ＪＲ東海",
    "source_url": "https://railway.jr-central.co.jp/tickets/hida-area/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jrc",
      "tier": "terms",
      "name": "飛騨エリアフリーきっぷ｜お得なきっぷ詳細情報｜ＪＲ東海",
      "url": "https://railway.jr-central.co.jp/tickets/hida-area/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "JR 東海 飛驒區域自由券",
  "applicableArea": {
    "cities": [
      "名古屋",
      "高山"
    ],
    "region": "名古屋＋飛驒"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。名古屋來回特急「ひだ」指定席各一趟，飛驒金山～飛驒古川 3 天自由上下車，加濃飛巴士白川鄉來回或高山＆新穗高 2 日券二選一；黃金週、盂蘭盆、年末年初不能用。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:20:21.194Z",
    "method": "autocheck+session_read"
  }
});
