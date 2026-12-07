import { PassSchema, type Pass } from "../../types/schema";

/**
 * はこだて旅するパスポート（成人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish hakodate_passport 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-hakodate_passport-2026-11-26T13-04-49；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：JR北海道｜鐵路｜車站清單 2 站（不完整）：函館、森｜寫清楚
 */
export const HAKODATE_TABI_PASSPORT: Pass = PassSchema.parse({
  "id": "pass_TRN_HKD_PASSPORT1",
  "name": "1日間",
  "category": "transport",
  "price": 3000,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "津軽海峡フェリー",
      "offer": {
        "kind": "percent",
        "value": 20
      },
      "note": "出示可享車資 8 折",
      "evidence": [
        {
          "sourceId": "hakobus_page",
          "quote": "「はこだて旅する パスポート&フリーパス」 呈示で津軽海峡フェリーの運賃・料金が2割引！"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR北海道"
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
              "nameInTerms": "函館"
            },
            {
              "nameInTerms": "森"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：檔案註明包含「函館〜森(渡島砂原経由も含む)間」全區間普通列車，並非僅有函館與森這2站。",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "JR北海道\n函館本線函館〜森(渡島砂原経由も含む)間の普通列車(快速含む)普通車自由席"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "道南いさりび鉄道",
            "aliases": [
              "道南いさりび鉄道株式会社"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "道南いさりび鉄道\n全線(五稜郭〜木古内)"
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
          "note": "函館市、北斗市、七飯町、鹿部町、森町、木古內町的全部路線"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "函館バス\n函館市・北斗市・七飯町・鹿部町・森町・木古内町の全線"
          }
        ]
      },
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
            "sourceId": "jr_passport",
            "quote": "函館市電\n全線"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "北海道新幹線",
        "kind": "not_covered",
        "note": "不能搭北海道新幹線。",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "※北海道新幹線は利用できません。"
          }
        ]
      },
      {
        "nameInTerms": "特急列車",
        "kind": "surcharge",
        "note": "搭特急列車要另買特急券。",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "※「はこだて旅するパスポート」ご利用で、特急列車をご利用の場合は、別途特急券が必要です。"
          }
        ]
      },
      {
        "nameInTerms": "フリーエリア外",
        "kind": "surcharge",
        "note": "搭到自由區以外時，要另付從自由區最外側車站起算的車資。",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "※フリーエリア外にまたがって利用する場合は、フリーエリア最外方の駅からの運賃が別途必要です。"
          }
        ]
      },
      {
        "nameInTerms": "26系統サイクリングバス",
        "kind": "surcharge",
        "note": "只包含車資。",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "※26系統サイクリングバスは乗車運賃のみ適用。"
          }
        ]
      },
      {
        "nameInTerms": "定期観光バス",
        "kind": "not_covered",
        "note": "不能搭定期觀光巴士。",
        "evidence": [
          {
            "sourceId": "jr_passport",
            "quote": "定期観光バスはご利用できません。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "activationDeadline": {
      "monthsAfterPurchase": 1,
      "latestStartDate": "2027-03-31"
    },
    "note": "【紙本票】只在 JR 北海道指定車站販售（函館、五稜郭、七飯、大沼公園、森、八雲、長萬部、新函館北斗、木古內、奧津輕今別），車上和抵達站買不到。開始使用日期在開始前可以改一次。退票限開始日前，或有效期間內還沒用過（手續費 220 日圓）。\n【手機版（電子票）】只在網站「DohNa!」販售，只能刷信用卡。買了 1 個月內要按「開始使用」，按了就不能改。退票在網站上自己辦（免手續費）。一支手機最多 8 人用。使用時要出示網頁畫面，不能用截圖或圖片。",
    "evidence": [
      {
        "sourceId": "jr_passport",
        "quote": "【きっぷ版】\nＪＲ北海道の下記の駅\n発売箇所限定\n函館・五稜郭・七飯・大沼公園・森・八雲・長万部・新函館北斗・木古内・奥津軽いまべつ\n【スマホ版（電子チケット）】\n・専用ウェブサイト「\nDohNa!!（※）\n」でのみ発売"
      },
      {
        "sourceId": "jr_passport",
        "quote": "＜変更について＞\n【きっぷ版】\n有効期間開始日の変更は、使用開始前1回に限りお取扱いします。\n【スマホ版】\nお客さま自身の操作で利用開始となるため、変更のお取扱いはしません。\n※購入後１ヶ月以内に「利用開始」の操作を行う必要があります\n＜払いもどしについて＞\n【きっぷ版】\n有効期間開始日前または有効期間内で未使用の場合に限りお取扱いします\n（払戻手数料220円をお支払いいただきます）。\n【スマホ版】\n専用ウェブサイト「\nDohNa!!\n」でお客さま自身で払いもどしを行います（無手数料）。\n＜その他＞\n「はこだて旅するパスポート（きっぷ版）」は車内及び到着駅ではお買い求めいただけません。"
      },
      {
        "sourceId": "hakobus_page",
        "quote": "※\n１つの端末から最大8名分の乗車券のご利用が可能です\n※\nお支払いはクレジットカード（VISA・Master・JCB・American Express・Diners Club）決済のみとなっております。"
      }
    ]
  },
  "provenance": {
    "source_name": "JR 北海道 はこだて旅するパスポート",
    "source_url": "https://www.jrhokkaido.co.jp/travel/hakodate-passport/",
    "fetched_at": "2026-11-26T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jr_passport",
      "tier": "terms",
      "name": "JR 北海道 はこだて旅するパスポート",
      "url": "https://www.jrhokkaido.co.jp/travel/hakodate-passport/",
      "fetched_at": "2026-11-26T00:00:00Z",
      "source_updated_at": "2026-03-01T00:00:00.000Z"
    },
    {
      "id": "hakobus_page",
      "tier": "official_other",
      "name": "函館バス 観光乗車券ページ",
      "url": "https://hakobus.co.jp/visitors/tourist-passes/",
      "fetched_at": "2026-11-26T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "はこだて旅するパスポート",
  "applicableArea": {
    "cities": [
      "函館"
    ],
    "region": "函館周邊"
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。市電全線、函館巴士指定區域、道南漁火鐵道全線、JR 函館本線函館〜森，當天有效。",
  "purchaseChannels": [
    {
      "kind": "official_info",
      "name": "官方頁面",
      "url": "https://www.jrhokkaido.co.jp/travel/hakodate-passport/"
    }
  ],
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-11-26T13:36:15.682Z",
    "method": "autocheck+ai_verify"
  }
});
