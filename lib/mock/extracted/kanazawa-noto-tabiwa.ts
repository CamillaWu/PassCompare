import { PassSchema, type Pass } from "../../types/schema";

/**
 * 金沢能登tabiwaパス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_kanazawa_noto 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_kanazawa_noto-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：JR線｜鐵路｜車站清單 2 站（不完整）：津幡、七尾｜寫清楚
 *   - 標不確定：業者：IRいしかわ鉄道｜鐵路｜車站清單 2 站（不完整）：金沢、津幡｜寫清楚
 */
export const KANAZAWA_NOTO_TABIWA: Pass = PassSchema.parse({
  "id": "pass_RAIL_KNZ_NOTO",
  "name": "2 日",
  "category": "transport",
  "price": 3250,
  "validity": {
    "type": "consecutive_days",
    "days": 2,
    "lastDate": "2027-04-01"
  },
  "startTrigger": "specified_date",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "花嫁のれん館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_noto",
          "quote": "「花嫁のれん館」「和倉温泉お祭り会館」の入館券付き。"
        },
        {
          "sourceId": "tw_noto",
          "quote": "年末年始（12月29日～1月3日）"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "和倉温泉お祭り会館",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "tw_noto",
          "quote": "４）入場可能施設\n・花嫁のれん館\n・和倉温泉お祭り会館"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "おみやげ処金沢",
      "offer": {
        "kind": "amount",
        "value": 300
      },
      "note": "含稅消費滿 3,000円折 300円，結帳時出示優惠券畫面；部分商品除外。",
      "evidence": [
        {
          "sourceId": "tw_noto",
          "quote": "税込3,000円以上のお買上げで300円の割引クーポンです。"
        }
      ]
    },
    {
      "nameInTerms": "ヴィアイン金沢",
      "offer": {
        "kind": "other",
        "text": "延後退房到 11:00 免費（原 10:00）"
      },
      "note": "限住宿客，辦理入住時出示；2027/3/31 後入住不能用。",
      "evidence": [
        {
          "sourceId": "tw_noto",
          "quote": "ご宿泊でのご利用の際、10:00チェックアウトのところ11:00に無料で延長させていただきます。"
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
              "nameInTerms": "津幡"
            },
            {
              "nameInTerms": "七尾"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "七尾線：津幡～七尾"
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
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "金沢"
            },
            {
              "nameInTerms": "津幡"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "IRいしかわ鉄道線：金沢～津幡"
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
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "のと鉄道七尾線：全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "北鉄能登バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "穴水珠洲"
            },
            {
              "nameInTerms": "穴水宇出津"
            },
            {
              "nameInTerms": "宇出津珠洲"
            },
            {
              "nameInTerms": "穴水東部"
            },
            {
              "nameInTerms": "輪島"
            },
            {
              "nameInTerms": "穴水"
            },
            {
              "nameInTerms": "鹿島"
            },
            {
              "nameInTerms": "穴水輪島"
            },
            {
              "nameInTerms": "町野"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "（穴水珠洲、穴水宇出津、宇出津珠洲、穴水東部、輪島、穴水、鹿島、穴水輪島、町野の各線）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "北鉄能登バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "穴水駅前"
            },
            {
              "nameInTerms": "輪島駅前"
            }
          ],
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "・輪島特急線の穴水駅前～輪島駅前間"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "北鉄能登バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "のと里山空港"
            },
            {
              "nameInTerms": "珠洲（すずなり館前）"
            },
            {
              "nameInTerms": "宇出津（内浦総合支所前）"
            }
          ],
          "incomplete": true
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "・のと里山空港から珠洲（すずなり館前）・宇出津（内浦総合支所前）方面へ運行の特急バス乗り継ぎ便"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "輪島特急線【金沢駅西口～穴水駅前】",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "※輪島特急線【金沢駅西口～穴水駅前（北鉄金沢バス運行分も含む）】"
          }
        ]
      },
      {
        "nameInTerms": "新幹線",
        "kind": "not_covered",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "※新幹線は利用不可"
          }
        ]
      },
      {
        "nameInTerms": "能登かがり火",
        "kind": "surcharge",
        "note": "要另買特急券",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "・特急「能登かがり火」号及び「花嫁のれん」をご利用の場合は、別途料金券が必要です"
          }
        ]
      },
      {
        "nameInTerms": "花嫁のれん",
        "kind": "surcharge",
        "note": "要另買特急券",
        "evidence": [
          {
            "sourceId": "tw_noto",
            "quote": "・特急「能登かがり火」号及び「花嫁のれん」をご利用の場合は、別途料金券が必要です"
          }
        ]
      },
      {
        "nameInTerms": "快速・普通列車普通車指定席",
        "kind": "surcharge",
        "note": "要另買指定席券",
        "evidence": [
          {
            "sourceId": "tw_noto",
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
      "note": "僅限未使用且有效期結束前，每人手續費 220円。",
      "evidence": [
        {
          "sourceId": "tw_noto",
          "quote": "未使用で、有効期間開始前または有効期間内に限り可能\n（払いもどしは1人あたり220円の手数料が必要）"
        }
      ]
    },
    "note": "發售期間 2026/3/1～2027/3/31，利用日 1 個月前 10:00 起到利用開始日當天。兒童 1,620円。信用卡（VISA、MasterCard、JCB、Diners 本人名義）、簽帳卡、預付卡或 WESTER 點數付款。",
    "evidence": [
      {
        "sourceId": "tw_noto",
        "quote": "※ご利用は2026年4月１日～2027年4月１日まで、利用日1か月前10時から有効開始日当日まで発売"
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
          "sourceId": "noto",
          "quote": "■ご購入方法：「tabiwa by WESTER」のアプリ、または公式WEBサイトより"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "金沢能登おでかけパス｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001500",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_noto",
      "tier": "terms",
      "name": "金沢能登おでかけパス｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=J0001500",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "noto",
      "tier": "official_other",
      "name": "運賃表｜のと鉄道",
      "url": "https://nototetsu.jp/fare/",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "金澤能登 tabiwa 通票",
  "applicableArea": {
    "cities": [
      "金澤",
      "能登"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。金澤～七尾～和倉溫泉～穴水的普通車，加奧能登的北鐵能登巴士，連續 2 天不限次數；特急要另付特急券。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:10.724Z",
    "method": "autocheck+session_read"
  }
});
