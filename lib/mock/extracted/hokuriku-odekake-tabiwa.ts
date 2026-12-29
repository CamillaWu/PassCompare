import { PassSchema, type Pass } from "../../types/schema";

/**
 * 北陸おでかけtabiwaパス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_hokuriku_odekake 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_hokuriku_odekake-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR線｜鐵路｜車站清單 2 站（不完整）：敦賀、青郷｜寫清楚
 *   - 標不確定：業者：JR線｜鐵路｜車站清單 2 站（不完整）：富山、猪谷｜寫清楚
 *   - 標不確定：業者：JR線｜鐵路｜車站清單 2 站（不完整）：糸魚川、中土｜寫清楚
 *   - 標不確定：業者：のと鉄道｜鐵路｜車站清單 2 站（不完整）：七尾、和倉温泉｜寫清楚
 *   - 標不確定：業者：えちごトキめき鉄道｜鐵路｜車站清單 2 站（不完整）：市振、直江津｜寫清楚
 *   - 標不確定：業者：えちごトキめき鉄道｜鐵路｜車站清單 2 站（不完整）：直江津、上越妙高｜寫清楚
 */
export const HOKURIKU_ODEKAKE_TABIWA: Pass = PassSchema.parse({
  "id": "pass_RAIL_KNZ_ODEKAKE",
  "name": "1 日",
  "category": "transport",
  "price": 2950,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-03-31"
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "おみやげ処芦原",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "含稅消費滿 2,000円折 200円，結帳時出示 tabiwa 優惠券畫面；部分商品除外；同一手機買多人份只算 1 人份。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "税込2,000円以上のお買上げで200円の割引クーポンです。\n・店舗紹介：JR芦原温泉駅"
        }
      ]
    },
    {
      "nameInTerms": "おみやげ処金沢",
      "offer": {
        "kind": "amount",
        "value": 300
      },
      "note": "含稅消費滿 3,000円折 300円，結帳時出示 tabiwa 優惠券畫面；部分商品除外；同一手機買多人份只算 1 人份。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "税込3,000円以上のお買上げで300円の割引クーポンです。"
        }
      ]
    },
    {
      "nameInTerms": "おみやげ処高岡",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "含稅消費滿 2,000円折 200円，結帳時出示 tabiwa 優惠券畫面；部分商品除外；同一手機買多人份只算 1 人份。曾於 2026/8/19～10/27 整修休業。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "内容：JR新高岡駅構内のおみやげ処高岡でご利用頂ける、税込2,000円以上のお買上げで200円の割引クーポンです。"
        }
      ]
    },
    {
      "nameInTerms": "おみやげ処富山",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "含稅消費滿 2,000円折 200円，結帳時出示 tabiwa 優惠券畫面；部分商品除外；同一手機買多人份只算 1 人份。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "内容：JR富山駅構内のおみやげ処富山でご利用頂ける、税込2,000円以上のお買上げで200円の割引クーポンです。"
        }
      ]
    },
    {
      "nameInTerms": "おみやげ処黒部",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "含稅消費滿 2,000円折 200円，結帳時出示 tabiwa 優惠券畫面；部分商品除外；同一手機買多人份只算 1 人份。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "内容：JR黒部宇奈月温泉駅構内のおみやげ処黒部でご利用頂ける、税込2,000円以上のお買上げで200円の割引クーポンです。"
        }
      ]
    },
    {
      "nameInTerms": "ヴィアイン金沢",
      "offer": {
        "kind": "other",
        "text": "延後退房到 11:00 免費（原 10:00）"
      },
      "note": "限住宿客，辦理入住時出示。條款寫入住時間超過 2026/3/31 23:59 不能用（早於本票利用期間，可能是年份誤植，請向飯店確認）。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "ご宿泊でのご利用の際、10:00チェックアウトのところ11:00に無料で延長させていただきます。"
        },
        {
          "sourceId": "tw_hokuriku",
          "quote": "チェックイン時刻が2026年3月31日23:59を過ぎた場合は利用できません。"
        }
      ]
    },
    {
      "nameInTerms": "ホテルヴィスキオ富山",
      "offer": {
        "kind": "other",
        "text": "延後退房 1 小時免費（到 12:00）"
      },
      "note": "限住宿客，辦理入住時出示；2027/3/31 後入住不能用。條款列的除外日是 2025 年的日期。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "ホテルヴィスキオ富山でご利用いただけるレイトチェックアウト1時間無料クーポンです。12時までのレイトチェックアウトを承ります。"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "JR線",
            "aliases": [
              "JR西日本",
              "西日本旅客鉄道"
            ]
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
              "nameInTerms": "敦賀"
            },
            {
              "nameInTerms": "青郷"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "小浜線：敦賀～青郷"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR線",
            "aliases": [
              "JR西日本",
              "西日本旅客鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "越美北線"
            },
            {
              "nameInTerms": "七尾線"
            },
            {
              "nameInTerms": "氷見線"
            },
            {
              "nameInTerms": "城端線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "越美北線：全線七尾線：全線氷見線：全線城端線：全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR線",
            "aliases": [
              "JR西日本",
              "西日本旅客鉄道"
            ]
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
              "nameInTerms": "富山"
            },
            {
              "nameInTerms": "猪谷"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "高山本線：富山～猪谷"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "JR線",
            "aliases": [
              "JR西日本",
              "西日本旅客鉄道"
            ]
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
              "nameInTerms": "糸魚川"
            },
            {
              "nameInTerms": "中土"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "大糸線：糸魚川～中土"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "ハピラインふくい"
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
            "sourceId": "tw_hokuriku",
            "quote": "ハピラインふくい鉄道線：全線"
          }
        ]
      },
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
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "IRいしかわ鉄道線：全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "あいの風とやま鉄道"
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
            "sourceId": "tw_hokuriku",
            "quote": "あいの風とやま鉄道線：全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "のと鉄道"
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
              "nameInTerms": "七尾"
            },
            {
              "nameInTerms": "和倉温泉"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "のと鉄道七尾線：七尾～和倉温泉"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "えちごトキめき鉄道"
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
              "nameInTerms": "市振"
            },
            {
              "nameInTerms": "直江津"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "日本海ひすいライン（市振～直江津）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "えちごトキめき鉄道"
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
              "nameInTerms": "直江津"
            },
            {
              "nameInTerms": "上越妙高"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "妙高はねうまライン（ 直江津～上越妙高）"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "新幹線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "・新幹線はご利用いただけません"
          }
        ]
      },
      {
        "nameInTerms": "特急しらゆき",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "（但しJR東日本の特急しらゆきの乗車はできません。別途乗車券・特急券が必要です。）"
          }
        ]
      },
      {
        "nameInTerms": "特急列車",
        "kind": "surcharge",
        "note": "要另買特急券",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "別途特急券の購入で一部を除く特急列車にもご乗車いただけます。"
          }
        ]
      },
      {
        "nameInTerms": "あいの風ライナー",
        "kind": "surcharge",
        "note": "要另買 Liner 券",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "・「あいの風ライナー」の乗車には別途ライナー券の購入が必要です。"
          }
        ]
      },
      {
        "nameInTerms": "ベル・モンターニュ・エ・メール",
        "kind": "surcharge",
        "note": "全車對號，要另買指定席券",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "・「ベル・モンターニュ・エ・メール（快速列車・全車指定席）」の乗車には別途指定席券の購入が必要です。"
          }
        ]
      },
      {
        "nameInTerms": "快速・普通列車普通車指定席",
        "kind": "surcharge",
        "note": "要另買指定席券",
        "evidence": [
          {
            "sourceId": "tw_hokuriku",
            "quote": "・別途指定席券またはライナー券の購入で、快速・普通列車普通車指定席にご乗車いただけます。"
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
      "kind": "not_after_activation",
      "note": "僅限未使用且有效期結束前，每人手續費 220円。利用開始日 3 天前以內可變更。",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "払いもどし：未使用かつ有効期間開始前または有効期間内に限り払いもどし可能\n（払いもどしは1人あたり220円の手数料が必要）"
        }
      ]
    },
    "note": "必須在利用開始日 3 天前以前購買。發售期間 2026/3/1～2027/3/28，利用期間 2026/4/1～2027/3/31。兒童 1,180円。小浜線因保線工程白天部分時段停駛（未寫日期），不因此退款。信用卡（VISA、MasterCard、JCB、Diners 本人名義）、簽帳卡、預付卡或 WESTER 點數付款。",
    "evidence": [
      {
        "sourceId": "tw_hokuriku",
        "quote": "利用開始日３日前まで購入可能です。\n2026年3月1日～2027年3月28日"
      },
      {
        "sourceId": "tw_hokuriku",
        "quote": "小浜線線では、保守工事のため、昼間の一部時間帯で列車の運休が発生いたします。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "authorized_agent",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "tw_hokuriku",
          "quote": "事前に必ずスマートフォンへtabiwaアプリをダウンロードをいただきますようお願いいたします。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "北陸おでかけtabiwa｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001100",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_hokuriku",
      "tier": "terms",
      "name": "北陸おでかけtabiwa｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001100",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "北陸 tabiwa 通票",
  "applicableArea": {
    "cities": [
      "金澤",
      "加賀",
      "能登",
      "高岡",
      "富山"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。北陸三縣的 JR 在來線、IR 石川、愛之風富山、福井 Hapi-Line 普通車當天不限次數，不含新幹線。要提前買。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:09.216Z",
    "method": "autocheck+session_read"
  }
});
