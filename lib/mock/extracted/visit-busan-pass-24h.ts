import { PassSchema, type Pass } from "../../types/schema";

/**
 * Visit Busan Pass 24H：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish busan_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-busan_24h-2026-12-08T20-05-23；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const VISIT_BUSAN_PASS_24H: Pass = PassSchema.parse({
  "id": "pass_ATT_PUS_VBP24",
  "name": "24H",
  "category": "attraction",
  "price": 55000,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Running Man Busan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Running Man Busan"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Busan City Tour",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Busan City Tour"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Daeyoung Taekwondo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Daeyoung Taekwondo"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "(Yacht) Busan Diamond Bay Yacht",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜(Yacht) Busan Diamond Bay Yacht"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Laser Arena Samjeong Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Laser Arena Samjeong Tower"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "DIAegg",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜DIAegg"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hotel Aqua Palace Spa & Sauna",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Hotel Aqua Palace Spa & Sauna"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Haeundae Beach Train",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Haeundae Beach Train"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Spa Land Centum City",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Spa Land Centum City"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Skyline Luge Busan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Skyline Luge Busan"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Busan X the Sky",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Busan X the Sky"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Lotte World Busan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Lotte World Busan"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Busan Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Busan Tower"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Songdo Marine Cable Car",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Songdo Marine Cable Car"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Arte Museum Busan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Arte Museum Busan"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Club D Oasis Spa",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Club D Oasis Spa"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "(Hanbok Rental ) Haeon Hanbok",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental ) Haeon Hanbok"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum 1",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Museum 1"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Songdo Yonggung Suspension Bridge",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Songdo Yonggung Suspension Bridge"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "(Hanbok Rental) Ibgogage",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental) Ibgogage"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Busan Museum of Movies",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Busan Museum of Movies"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hillspa",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Hillspa"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Brick Campus Busan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Brick Campus Busan"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Busan National Science Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Busan National Science Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Korea National Maritime Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Korea National Maritime Museum"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "(Hanbok Rental) Gamcheon Romantic Hanbok",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental) Gamcheon Romantic Hanbok"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Laser Arena Songdo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Laser Arena Songdo"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Flipbook Studio",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Flipbook Studio"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Surf Holic Songjeong",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Surf Holic Songjeong"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "(Hanbok Rental) Chulsu and Younghee",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental) Chulsu and Younghee"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Surf Holic Dadaepo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Surf Holic Dadaepo"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ahopsan Forest",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Ahopsan Forest"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Taejongdae Danubi Train",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Taejongdae Danubi Train"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nakdong River Ecological Exploration Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Nakdong River Ecological Exploration Cruise"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "eligibility": "anyone",
    "paymentMethods": [
      "credit_card"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "自付款日起 180 天內可免費取消。若有免費景點門票兌換紀錄或充值及使用交通卡，通票則視為被激活，恕不退款。在兌換實體通票之前可透過購買方申請退款；若已於指定領取處兌換實體卡，請先將實體卡退還至原領取處再向購買方申請退款。實體卡遺失恕不補發及退款。",
      "evidence": [
        {
          "sourceId": "vbp_purchase",
          "quote": "自付款日起 180 天内可以免费取消。但，若有免费景点门票兑换纪录或充值及使用交通卡，通票则视为被激活，恕不退款。 在兑换实体通票之前可以透过购买方申请退款。 若已于指定领取处兑换实体卡，请先将实体卡退还至原领取处再向购买方申请退款。 若实体卡遗失，恕不补发及退款。"
        }
      ]
    },
    "note": "電子通票（手機通票）無法作為交通卡使用。在非官網平台購買的電子通票無法在官網註冊。出示電子通票時請透過購買方手機軟體出示二維碼，不接受截圖、紙本列印及 PDF 檔。單憑實體通票兌換憑證無法使用相關入場優惠，請提前在指定領取處兌換實體卡。實體通票需自行充值後方可作為交通卡搭乘地鐵及公車，通票票價不含交通車資。",
    "evidence": [
      {
        "sourceId": "vbp_purchase",
        "quote": "只要一张通行证,任何人都可以自由使用釜山地区34多个收费旅游设施"
      },
      {
        "sourceId": "vbp_purchase",
        "quote": "使用韩国境外发行的信用卡或借记卡结帐"
      },
      {
        "sourceId": "vbp_use",
        "quote": "仅限实体通票在充值后有交通卡功能，电子通票则无法当作交通卡使用。"
      },
      {
        "sourceId": "vbp_use",
        "quote": "在非官网平台购买的电子通票无法注册"
      },
      {
        "sourceId": "vbp_use",
        "quote": "请透过购买方手机软件出示二维码 (不接受截图、纸本打印及 PDF 档 )。"
      },
      {
        "sourceId": "vbp_use",
        "quote": "注意！单凭实体通票兑换凭证无法使用相关入场优惠，请提前在指定领取处兑换实体卡。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "VISIT BUSAN PASS 官網",
      "obtain": "digital",
      "note": "前往「購買通票」後選擇實體或電子通票。購買電子通票者，購買後可直接使用，不須兌換實體卡。須使用韓國境外發行的信用卡或借記卡結帳。",
      "evidence": [
        {
          "sourceId": "vbp_purchase",
          "quote": "VIST BUSAN PASS在线上及线下均可购买。"
        },
        {
          "sourceId": "vbp_purchase",
          "quote": "前往 ‘ 购买通票 ‘ 后选择实体或电子通票 ( 购买电子通票者，购买后可直接使用，不须兑换实体卡 )。"
        },
        {
          "sourceId": "vbp_purchase",
          "quote": "使用韩国境外发行的信用卡或借记卡结帐"
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "VISIT BUSAN PASS APP",
      "obtain": "digital",
      "note": "線上購買手機通票時，可直接通過 VISIT BUSAN PASS APP 使用該通票。",
      "evidence": [
        {
          "sourceId": "vbp_purchase",
          "quote": "线上购买手机通票时,可直接通过VISIT BUSAN PASS APP使用该通票。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "指定領取處",
      "obtain": "exchange_required",
      "note": "購買實體通票憑證後，需提前在指定領取處兌換實體卡。",
      "evidence": [
        {
          "sourceId": "vbp_use",
          "quote": "请提前在指定领取处兑换实体卡。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Visit Busan Pass 免費景點清單（官網）",
    "source_url": "https://www.visitbusanpass.com/attractions",
    "fetched_at": "2026-12-08T20:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "vbp_free",
      "tier": "terms",
      "name": "Visit Busan Pass 免費景點清單（官網）",
      "url": "https://www.visitbusanpass.com/attractions",
      "fetched_at": "2026-12-08T20:00:00Z"
    },
    {
      "id": "vbp_use",
      "tier": "terms",
      "name": "Visit Busan Pass 如何使用（官網簡中）",
      "url": "https://www.visitbusanpass.com/visitBusanPass/use",
      "fetched_at": "2026-12-08T20:00:00Z"
    },
    {
      "id": "vbp_purchase",
      "tier": "terms",
      "name": "Visit Busan Pass 購買與退款（官網簡中）",
      "url": "https://www.visitbusanpass.com/visitBusanPass/purchase",
      "fetched_at": "2026-12-08T20:00:00Z"
    },
    {
      "id": "vbp_price",
      "tier": "official_other",
      "name": "釜山市 Visit Busan Pass 新聞（價格）",
      "url": "https://www.busan.go.kr/eng/bsnews01/1610727",
      "fetched_at": "2026-12-08T20:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Visit Busan Pass",
  "applicableArea": {
    "cities": [
      "釜山"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。釜山 34 個合作景點各免費一次，從兌換第一個景點門票起 24 小時；不含地鐵公車車資。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T20:07:30.891Z",
    "method": "autocheck+ai_verify"
  }
});
