import { PassSchema, type Pass } from "../../types/schema";

/**
 * Visit Busan Pass BIG3：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish busan_big3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-busan_big3-2026-12-08T20-09-48；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const VISIT_BUSAN_PASS_BIG3: Pass = PassSchema.parse({
  "id": "pass_ATT_PUS_BIG3",
  "name": "BIG3",
  "category": "attraction",
  "price": 45000,
  "validity": {
    "type": "consecutive_days",
    "days": 180
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Running Man Busan",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Running Man Busan"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Busan City Tour",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Busan City Tour"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Daeyoung Taekwondo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Daeyoung Taekwondo"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "(Yacht) Busan Diamond Bay Yacht",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜(Yacht) Busan Diamond Bay Yacht"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Laser Arena Samjeong Tower",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Laser Arena Samjeong Tower"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "DIAegg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜DIAegg"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Hotel Aqua Palace Spa & Sauna",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Hotel Aqua Palace Spa & Sauna"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Haeundae Beach Train",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Haeundae Beach Train"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Spa Land Centum City",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Spa Land Centum City"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Skyline Luge Busan",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Skyline Luge Busan"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Busan X the Sky",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Busan X the Sky"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Lotte World Busan",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Lotte World Busan"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Busan Tower",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Busan Tower"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Songdo Marine Cable Car",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Songdo Marine Cable Car"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Arte Museum Busan",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Arte Museum Busan"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与兩個 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Club D Oasis Spa",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Club D Oasis Spa"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "(Hanbok Rental ) Haeon Hanbok",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental ) Haeon Hanbok"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Museum 1",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Museum 1"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Songdo Yonggung Suspension Bridge",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Songdo Yonggung Suspension Bridge"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "(Hanbok Rental) Ibgogage",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental) Ibgogage"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Busan Museum of Movies",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Busan Museum of Movies"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Hillspa",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Hillspa"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Brick Campus Busan",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Brick Campus Busan"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Busan National Science Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Busan National Science Museum"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Korea National Maritime Museum",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Korea National Maritime Museum"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "(Hanbok Rental) Gamcheon Romantic Hanbok",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental) Gamcheon Romantic Hanbok"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Laser Arena Songdo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Laser Arena Songdo"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Flipbook Studio",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Flipbook Studio"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Surf Holic Songjeong",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Surf Holic Songjeong"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "(Hanbok Rental) Chulsu and Younghee",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜(Hanbok Rental) Chulsu and Younghee"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "A",
      "nameInTerms": "Surf Holic Dadaepo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "PURPLE｜Surf Holic Dadaepo"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Ahopsan Forest",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Ahopsan Forest"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Taejongdae Danubi Train",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Taejongdae Danubi Train"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "B",
      "nameInTerms": "Nakdong River Ecological Exploration Cruise",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "vbp_free",
          "quote": "BLUE｜Nakdong River Ecological Exploration Cruise"
        },
        {
          "sourceId": "vbp_use",
          "quote": "BIG 3 可以选择一个 A 组景点与两个 B 组景点。"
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
      "note": "自付款日起 180 天內可以免費取消。但若有免費景點門票兌換紀錄或充值及使用交通卡，通票則視為被激活，恕不退款。在兌換實體通票之前可以透過購買方申請退款；若已於指定領取處兌換實體卡，請先將實體卡退還至原領取處再向購買方申請退款。實體卡若遺失，恕不補發及退款。",
      "evidence": [
        {
          "sourceId": "vbp_purchase",
          "quote": "自付款日起 180 天内可以免费取消。但，若有免费景点门票兑换纪录或充值及使用交通卡，通票则视为被激活，恕不退款。 在兑换实体通票之前可以透过购买方申请退款。 若已于指定领取处兑换实体卡，请先将实体卡退还至原领取处再向购买方申请退款。 若实体卡遗失，恕不补发及退款。"
        }
      ]
    },
    "note": "電子通票（手機通票）無法當作交通卡使用，且在非官網平台購買的電子通票無法在官網註冊。使用電子通票時，必須透過購買方手機軟體出示二維碼，不接受截圖、紙本列印及 PDF 檔。單憑實體通票兌換憑證無法使用相關入場優惠，請提前在指定領取處兌換實體卡。實體通票在自行充值後可作為交通卡搭乘地鐵及公車，且在通票啟用前後均可作為交通卡使用，不會影響開卡時間。",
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
        "quote": "注意！请透过购买方手机软件出示二维码 (不接受截图、纸本打印及 PDF 档 )。( 在非官网平台购买的电子通票无法注册 )"
      },
      {
        "sourceId": "vbp_use",
        "quote": "注意！单凭实体通票兑换凭证无法使用相关入场优惠，请提前在指定领取处兑换实体卡。"
      },
      {
        "sourceId": "vbp_use",
        "quote": "无关通票的有效期限及在实体卡没有损坏的情况下，该实体卡在通票启用前后均可作为交通卡使用且不会影响开卡时间。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "VISIT BUSAN PASS 官網",
      "obtain": "digital",
      "note": "線上購買可選擇實體或電子通票（購買電子通票者購買後可直接使用，不須兌換實體卡）。使用韓國境外發行的信用卡或金融卡結帳。",
      "evidence": [
        {
          "sourceId": "vbp_purchase",
          "quote": "前往 ‘ 购买通票 ‘ 后选择实体或电子通票 ( 购买电子通票者，购买后可直接使用，不须兑换实体卡 )。使用韩国境外发行的信用卡或借记卡结帐"
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "VISIT BUSAN PASS APP",
      "obtain": "digital",
      "note": "線上購買手機通票時，可直接透過官方 App 使用該通票。",
      "evidence": [
        {
          "sourceId": "vbp_purchase",
          "quote": "线上购买手机通票时,可直接通过VISIT BUSAN PASS APP使用该通票。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "線下指定領取處／購買處",
      "obtain": "physical",
      "note": "可在線下購買實體通票，或持實體通票兌換憑證於指定領取處兌換實體卡。",
      "evidence": [
        {
          "sourceId": "vbp_purchase",
          "quote": "VIST BUSAN PASS在线上及线下均可购买。"
        },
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
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。A 組任選 1 個＋B 組任選 2 個合作景點免費，180 天內用完；不含地鐵公車車資。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-08T20:11:46.068Z",
    "method": "autocheck+ai_verify"
  }
});
