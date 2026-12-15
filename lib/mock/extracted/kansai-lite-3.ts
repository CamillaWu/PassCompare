import { PassSchema, type Pass } from "../../types/schema";

/**
 * KANSAI RAILWAY PASS LITE 3 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kansai_lite_3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kansai_lite_3-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KANSAI_LITE_3: Pass = PassSchema.parse({
  "id": "pass_TRN_KSI_LITE3",
  "name": "3 日",
  "category": "transport",
  "price": 6500,
  "validity": {
    "type": "consecutive_days",
    "days": 3,
    "lastDate": "2027-04-02"
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "special offers at major facilities",
      "offer": {
        "kind": "other",
        "text": "在部分設施出示票券有優惠；一張票只限一人使用，只限使用票券當天"
      },
      "note": "官網沒列設施與優惠內容",
      "evidence": [
        {
          "sourceId": "lite",
          "quote": "At select facilities, you can enjoy special offers by presenting the pass."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "OSAKA METRO"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（Osaka Metro）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "OSAKA METRO Osaka Metro"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "HANKYU RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（阪急）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "HANKYU RAILWAY 阪急電鉄"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "HANSHIN ELECTRIC RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（阪神）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "HANSHIN ELECTRIC RAILWAY 阪神電車"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "NANKAI ELECTRIC RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（南海）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "NANKAI ELECTRIC RAILWAY 南海電鉄"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "KINTETSU RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出近鐵，但部分區間不能用（吉野線壺阪山以南、道明寺線、田原本線、大阪線青山町以東、西信貴纜車），見排除。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "KINTETSU RAILWAY 近畿日本鉄道"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Keihan Railway"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出京阪，但京津線與石山坂本線（大津線）不能用，見排除。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "Keihan Railway 京阪電車"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "KITA-OSAKA KYUKO RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（北大阪急行）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "KITA-OSAKA KYUKO RAILWAY 北大阪急行電鉄"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "OSAKA MONORAIL"
          }
        ],
        "modes": [
          "monorail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（大阪單軌電車）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "OSAKA MONORAIL 大阪モノレール"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "KOBE CITY SUBWAY"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（神戶市營地下鐵）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "KOBE CITY SUBWAY 神戸市営地下鉄"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "KOBE KOSOKU LINE"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（神戶高速線）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "KOBE KOSOKU LINE 神戸高速線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "KOBE ELECTRIC RAILWAY (SHINTETSU)"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（神戶電鐵）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "KOBE ELECTRIC RAILWAY (SHINTETSU) 神戸電鉄"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "SANYO ELECTRIC RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（山陽電鐵）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "SANYO ELECTRIC RAILWAY 山陽電車"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "NOSE ELECTRIC RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（能勢電鐵）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "NOSE ELECTRIC RAILWAY 能勢電鉄"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "HANKAI TRAMWAY"
          }
        ],
        "modes": [
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（阪堺電車）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "HANKAI TRAMWAY 阪堺電車"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "MIZUMA RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（水間鐵道）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "MIZUMA RAILWAY 水間鉄道"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "EIZAN RAILWAY"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（叡山電車）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "EIZAN RAILWAY 叡山電車"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "PORT LINER / ROKKO LINER"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "範圍圖圖例有列出（港灣線／六甲線）。",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "PORT LINER / ROKKO LINER ポートライナー・六甲ライナー"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "JR",
        "kind": "not_covered",
        "note": "JR 全部不能搭",
        "evidence": [
          {
            "sourceId": "lite",
            "quote": "(The pass does not cover JR,KYOTO CITY SUBWAY,KEIHAN ELECTRIC RAILWAY（Keishin Line and Ishiyama-sakamoto Line）,RANDEN （KEIFUKU RAILROAD）and buses.)"
          }
        ]
      },
      {
        "nameInTerms": "KYOTO CITY SUBWAY",
        "kind": "not_covered",
        "note": "京都市營地下鐵不能搭",
        "evidence": [
          {
            "sourceId": "lite",
            "quote": "(The pass does not cover JR,KYOTO CITY SUBWAY,KEIHAN ELECTRIC RAILWAY（Keishin Line and Ishiyama-sakamoto Line）,RANDEN （KEIFUKU RAILROAD）and buses.)"
          }
        ]
      },
      {
        "nameInTerms": "Keishin Line and Ishiyama-sakamoto Line",
        "kind": "not_covered",
        "note": "京阪京津線與石山坂本線（大津線）不能搭",
        "evidence": [
          {
            "sourceId": "lite",
            "quote": "(The pass does not cover JR,KYOTO CITY SUBWAY,KEIHAN ELECTRIC RAILWAY（Keishin Line and Ishiyama-sakamoto Line）,RANDEN （KEIFUKU RAILROAD）and buses.)"
          }
        ]
      },
      {
        "nameInTerms": "RANDEN",
        "kind": "not_covered",
        "note": "嵐電（京福電鐵）不能搭",
        "evidence": [
          {
            "sourceId": "lite",
            "quote": "(The pass does not cover JR,KYOTO CITY SUBWAY,KEIHAN ELECTRIC RAILWAY（Keishin Line and Ishiyama-sakamoto Line）,RANDEN （KEIFUKU RAILROAD）and buses.)"
          }
        ]
      },
      {
        "nameInTerms": "buses",
        "kind": "not_covered",
        "note": "巴士不能搭（阪堺電車、水間鐵道等軌道電車除外）",
        "evidence": [
          {
            "sourceId": "lite",
            "quote": "Buses cannot be used."
          },
          {
            "sourceId": "litemap",
            "quote": "Buses cannot be used."
          }
        ]
      },
      {
        "nameInTerms": "Yoshino Line south of Tsubosakayama, Domyoji Line, Tawaramoto Line, Osaka Line east of Aoyamacho, and the Nishi-Shigi Cable Line",
        "kind": "not_covered",
        "note": "近鐵吉野線壺阪山以南、道明寺線、田原本線、大阪線青山町以東與西信貴纜車不能用",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "* Service is also not available on Kintetsu Railway (Yoshino Line south of Tsubosakayama, Domyoji Line, Tawaramoto Line, Osaka Line east of Aoyamacho, and the Nishi-Shigi Cable Line)"
          }
        ]
      },
      {
        "nameInTerms": "Sumaura Ropeway",
        "kind": "not_covered",
        "note": "山陽電鐵的須磨浦纜車與山頂設施不能用",
        "evidence": [
          {
            "sourceId": "litemap",
            "quote": "or on the Sanyo Electric Railway (the Sumaura Ropeway and related summit facilities)."
          }
        ]
      },
      {
        "nameInTerms": "express reserved-seat trains",
        "kind": "surcharge",
        "note": "近鐵、南海、京阪、阪急的特急對號座列車要另付費",
        "evidence": [
          {
            "sourceId": "lite",
            "quote": "If you use Kintetsu Railway's, Nankai Electric Railway's, Keihan Electric Railway's, and Hankyu Electric Railway's express reserved-seat trains, you will need to pay additional fees."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [],
    "activationDeadline": {
      "monthsAfterPurchase": 3,
      "latestStartDate": "2027-03-31"
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "使用交通或設施後不能退；開始使用後不能退，即使交通停駛或設施臨時休館",
      "evidence": [
        {
          "sourceId": "lite",
          "quote": "Tickets used for transportation or attractions are non-refundable."
        },
        {
          "sourceId": "lite",
          "quote": "There will be no refund for the KANSAI RAILWAY PASS LITE after you start using it, even if some public transport becomes unavailable for operational reasons or facilities are temporarily closed."
        }
      ]
    },
    "note": "只在線上販售的電子票（手機 QR 碼），不發實體票；販售期間 2026-10-01 至 2027-03-31，從購買日起 3 個月內、且最晚 2027-03-31 前要開始使用。數位票的「一天」是凌晨 3:00 到隔天 2:59，要在 3:00 以後按「開始使用」；沒有 QR 剪票口的車站要給站務員目視，沒人時對著攝影機出示 QR 碼；不能用螢幕截圖或列印出示；通常不能與其他優惠併用。",
    "evidence": [
      {
        "sourceId": "lite",
        "quote": "Sales period\nOctober 1, 2026 to March 31, 2027 (both)"
      },
      {
        "sourceId": "lite",
        "quote": "Must be activated by March 31, 2027"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "SURUTTO KANSAI 官網（只在線上販售）",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "lite",
          "quote": "Purchasing online"
        },
        {
          "sourceId": "lite",
          "quote": "Online sales only."
        },
        {
          "sourceId": "lite",
          "quote": "The tickets issued through this service are e-tickets and will not be available in physical form."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "KANSAI RAILWAY PASS LITE (English)｜SURUTTO KANSAI",
    "source_url": "https://www.surutto.com/kansai_rwpl/en/krp.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "lite",
      "tier": "terms",
      "name": "KANSAI RAILWAY PASS LITE (English)｜SURUTTO KANSAI",
      "url": "https://www.surutto.com/kansai_rwpl/en/krp.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    },
    {
      "id": "litemap",
      "tier": "official_other",
      "name": "KANSAI RAILWAY PASS LITE Available Area MAP（2026-04）",
      "url": "https://www.surutto.com/kansai_rwpl/en/krp.html",
      "fetched_at": "2026-12-09T00:00:00Z",
      "source_updated_at": "2026-04-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "KANSAI RAILWAY PASS LITE",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "奈良",
      "神戶"
    ],
    "region": "關西"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。關西地鐵與私鐵連續 3 天（不含 JR、京都市營地鐵、嵐電、巴士）；早上 3 點換日。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:24:53.586Z",
    "method": "autocheck+session_read"
  }
});
