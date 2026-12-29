import { PassSchema, type Pass } from "../../types/schema";

/**
 * 富山市内電車・バス1日フリーきっぷ：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_toyama_tram_bus 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_toyama_tram_bus-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：富山地方鉄道｜鐵路｜車站清單 2 站（不完整）：電鉄富山駅、南富山駅｜寫清楚
 */
export const TOYAMA_TRAM_BUS_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_KNZ_TOYTB1",
  "name": "市電＋巴士",
  "category": "transport",
  "price": 750,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-03-31"
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "富山市ガラス美術館",
      "offer": {
        "kind": "other",
        "text": "可用團體票價入場"
      },
      "note": "在櫃台出示 tabiwa 電子票畫面；團體票價請查各設施官網。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "以下の７施設受付でフリーきっぷのチケットを画面をご提示いただくことで、団体料金で入場いただけます。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "・富山市ガラス美術館"
        }
      ]
    },
    {
      "nameInTerms": "富山市民俗民芸村",
      "offer": {
        "kind": "other",
        "text": "可用團體票價入場"
      },
      "note": "在櫃台出示 tabiwa 電子票畫面；團體票價請查各設施官網。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "以下の７施設受付でフリーきっぷのチケットを画面をご提示いただくことで、団体料金で入場いただけます。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "・富山市民俗民芸村"
        }
      ]
    },
    {
      "nameInTerms": "富山市郷土博物館",
      "offer": {
        "kind": "other",
        "text": "可用團體票價入場"
      },
      "note": "在櫃台出示 tabiwa 電子票畫面；團體票價請查各設施官網。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "以下の７施設受付でフリーきっぷのチケットを画面をご提示いただくことで、団体料金で入場いただけます。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "・富山市郷土博物館"
        }
      ]
    },
    {
      "nameInTerms": "佐藤記念美術館",
      "offer": {
        "kind": "other",
        "text": "可用團體票價入場"
      },
      "note": "在櫃台出示 tabiwa 電子票畫面；團體票價請查各設施官網。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "以下の７施設受付でフリーきっぷのチケットを画面をご提示いただくことで、団体料金で入場いただけます。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "・佐藤記念美術館"
        }
      ]
    },
    {
      "nameInTerms": "富山市科学博物館",
      "offer": {
        "kind": "other",
        "text": "可用團體票價入場"
      },
      "note": "在櫃台出示 tabiwa 電子票畫面；團體票價請查各設施官網。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "以下の７施設受付でフリーきっぷのチケットを画面をご提示いただくことで、団体料金で入場いただけます。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "・富山市科学博物館"
        }
      ]
    },
    {
      "nameInTerms": "北前船回船問屋「森家」",
      "offer": {
        "kind": "other",
        "text": "可用團體票價入場"
      },
      "note": "在櫃台出示 tabiwa 電子票畫面；團體票價請查各設施官網。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "以下の７施設受付でフリーきっぷのチケットを画面をご提示いただくことで、団体料金で入場いただけます。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "・北前船回船問屋「森家」"
        }
      ]
    },
    {
      "nameInTerms": "旧馬場家住宅",
      "offer": {
        "kind": "other",
        "text": "可用團體票價入場"
      },
      "note": "在櫃台出示 tabiwa 電子票畫面；團體票價請查各設施官網。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "以下の７施設受付でフリーきっぷのチケットを画面をご提示いただくことで、団体料金で入場いただけます。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "・旧馬場家住宅"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "富山地方鉄道"
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "市内電車"
            },
            {
              "nameInTerms": "富山港線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "tw_toyamabus",
            "quote": "〇地鉄市内電車・富山港線をご利用の際は、係員にtabiwaチケットご利用画面をご提示ください。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "富山地方鉄道"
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
              "nameInTerms": "電鉄富山駅"
            },
            {
              "nameInTerms": "南富山駅"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "chitetsu",
            "quote": "市内電車と鉄道線（電鉄富山駅から南富山駅までの区間）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "富山地方鉄道"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "從富山駅前起算票價 330 円以內的區間，限一般路線巴士。"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "chitetsu",
            "quote": "バス(富山駅前から330円区間)が1日乗り放題です。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "高速バス",
        "kind": "not_covered",
        "note": "高速巴士不能搭。",
        "evidence": [
          {
            "sourceId": "tw_toyamabus",
            "quote": "※バスは高速バス、季節運行バス、臨時バスなど特殊路線及びコミュニティバス（まいどはやバス等）を除く、一般路線に限ります。"
          }
        ]
      },
      {
        "nameInTerms": "季節運行バス",
        "kind": "not_covered",
        "note": "季節限定巴士不能搭。",
        "evidence": [
          {
            "sourceId": "tw_toyamabus",
            "quote": "※バスは高速バス、季節運行バス、臨時バスなど特殊路線及びコミュニティバス（まいどはやバス等）を除く、一般路線に限ります。"
          }
        ]
      },
      {
        "nameInTerms": "臨時バス",
        "kind": "not_covered",
        "note": "臨時巴士不能搭。",
        "evidence": [
          {
            "sourceId": "tw_toyamabus",
            "quote": "※バスは高速バス、季節運行バス、臨時バスなど特殊路線及びコミュニティバス（まいどはやバス等）を除く、一般路線に限ります。"
          }
        ]
      },
      {
        "nameInTerms": "コミュニティバス（まいどはやバス等）",
        "kind": "not_covered",
        "note": "社區巴士不能搭。",
        "evidence": [
          {
            "sourceId": "tw_toyamabus",
            "quote": "※バスは高速バス、季節運行バス、臨時バスなど特殊路線及びコミュニティバス（まいどはやバス等）を除く、一般路線に限ります。"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "not_after_activation",
      "note": "（tabiwa）限未使用，使用日當天以前可變更或退款；收 210 円取消手續費。",
      "evidence": [
        {
          "sourceId": "tw_toyamabus",
          "quote": "【変更・払いもどし】未使用に限り、利用日当日まで変更・払いもどしが可能です。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "※購入時から210円の取消手数料が発生します。"
        }
      ]
    },
    "note": "tabiwa 版每人每天最多買 4 張，販售期間 2026/9/1～2027/3/31，使用日 1 個月前 10:00 起到使用日當天 23:59 可買；沒有除外日。7 個設施的團體票價優惠只寫在 tabiwa 條款，富山地鐵的官方頁面沒有提到。",
    "evidence": [
      {
        "sourceId": "tw_toyamabus",
        "quote": "※おひとり様１日あたり４枚まで購入可能"
      },
      {
        "sourceId": "tw_toyamabus",
        "quote": "【発売期間】利用日の1ケ月前10:00からご利用日当日の23:59まで販売いたします"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "富山地鉄乗車券センター・富山地鉄西町乗車券センター",
      "evidence": [
        {
          "sourceId": "chitetsu",
          "quote": "富山地鉄乗車券センター・富山地鉄西町乗車券センター"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "電鉄富山駅・稲荷町駅・南富山駅",
      "evidence": [
        {
          "sourceId": "chitetsu",
          "quote": "電鉄富山駅・稲荷町駅・南富山駅"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "富山駅前地鉄バス案内所・富山自動車営業所",
      "evidence": [
        {
          "sourceId": "chitetsu",
          "quote": "富山駅前地鉄バス案内所・富山自動車営業所"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "市内電車内",
      "evidence": [
        {
          "sourceId": "chitetsu",
          "quote": "市内電車内でも販売いたしております。"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "my route",
      "obtain": "digital",
      "note": "電子票。",
      "evidence": [
        {
          "sourceId": "chitetsu",
          "quote": "「my route」"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "乗換案内",
      "obtain": "digital",
      "note": "電子票。",
      "evidence": [
        {
          "sourceId": "chitetsu",
          "quote": "「乗換案内」"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "tabiwa by WESTER",
      "obtain": "digital",
      "note": "電子票；付款限本人名義 VISA、MasterCard、JCB、Diners 信用卡、金融卡、預付卡（部分不能用）或 WESTER 點數。",
      "evidence": [
        {
          "sourceId": "chitetsu",
          "quote": "「tabiwa by WESTER」\nではデジタル乗車券として購入可能です。"
        },
        {
          "sourceId": "tw_toyamabus",
          "quote": "※ご利用可能なカードはご本人様名義のVISA、MasterCard、JCB、Dinersです。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "富山市内電車バス1日｜tabiwa by WESTER",
    "source_url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3007500",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tw_toyamabus",
      "tier": "terms",
      "name": "富山市内電車バス1日｜tabiwa by WESTER",
      "url": "https://app.tabi-wester.westjr.co.jp/eticketDetails?ticket_id=N3007500",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "chitetsu",
      "tier": "official_other",
      "name": "市内電車・バス１日フリーきっぷ｜富山地方鉄道",
      "url": "https://www.chitetsu.co.jp/?p=1002",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "富山市電 1 日券",
  "applicableArea": {
    "cities": [
      "富山"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。富山市電、富山港線、地鐵電鐵富山～南富山當天不限次數；路線巴士的範圍只有地圖（不算錢）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:13.308Z",
    "method": "autocheck+session_read"
  }
});
