import { PassSchema, type Pass } from "../../types/schema";

/**
 * MTR Tourist Day Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish mtr_tourist_day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-mtr_tourist_day-2026-12-09T08-02-39；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const MTR_TOURIST_DAY_PASS: Pass = PassSchema.parse({
  "id": "pass_TRN_HKG_MTRDAY",
  "name": "遊客一日通",
  "category": "transport",
  "price": 75,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "MTR"
          }
        ],
        "modes": [
          "rail",
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "mtr_tdp",
            "quote": "Any one day* of unlimited travel on the MTR, Light Rail and MTR Bus (except Airport Express, East Rail Line First Class and travel to/from Lo Wu or Lok Ma Chau Station)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "MTR"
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
            "sourceId": "mtr_tdp",
            "quote": "Any one day* of unlimited travel on the MTR, Light Rail and MTR Bus (except Airport Express, East Rail Line First Class and travel to/from Lo Wu or Lok Ma Chau Station)"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "MTR"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "mtr_tdp",
            "quote": "Any one day* of unlimited travel on the MTR, Light Rail and MTR Bus (except Airport Express, East Rail Line First Class and travel to/from Lo Wu or Lok Ma Chau Station)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Airport Express",
        "kind": "not_covered",
        "note": "不包含機場快綫",
        "evidence": [
          {
            "sourceId": "mtr_tdp",
            "quote": "except Airport Express, East Rail Line First Class and travel to/from Lo Wu or Lok Ma Chau Station"
          }
        ]
      },
      {
        "nameInTerms": "East Rail Line First Class",
        "kind": "not_covered",
        "note": "不包含東鐵綫頭等車廂；若違規乘搭視同未繳車費，須繳交附加費 1,000 港幣並交還車票",
        "evidence": [
          {
            "sourceId": "mtr_tdp",
            "quote": "If the Tourist Day Pass is used for travel on East Rail Line First Class, the holder is in breach of the Conditions of Issue of Tickets and is regarded as not having paid the fare and is liable to pay a surcharge of $1,000. The holder is also required to deliver up that Tourist Day Pass to an official of the Corporation."
          }
        ]
      },
      {
        "nameInTerms": "travel to/from Lo Wu or Lok Ma Chau Station",
        "kind": "not_covered",
        "note": "不包含往返羅湖站或落馬洲站的車程；若違規搭乘須補繳起點站至羅湖或落馬洲站的全額單程車費",
        "evidence": [
          {
            "sourceId": "mtr_tdp",
            "quote": "If the Tourist Day Pass is used to travel to either Lo Wu or Lok Ma Chau Station, the holder is in breach of the Terms and Conditions and is liable to pay the full single journey fare between the entry station and Lo Wu or Lok Ma Chau Station."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "僅限抵港未滿 14 天的非香港居民（訪港旅客）"
    },
    "activationDeadline": {
      "monthsAfterPurchase": 1
    },
    "refund": {
      "kind": "non_refundable",
      "note": "不可退款且無法兌換現金",
      "evidence": [
        {
          "sourceId": "mtr_tdp",
          "quote": "The Tourist Day Pass is non-refundable and cannot be exchanged for cash."
        }
      ]
    },
    "note": "購買或取票時須出示有效護照或類似的有效訪港旅客身分證明文件；使用期間港鐵職員查票時亦須隨時出示車票與身分證明文件",
    "evidence": [
      {
        "sourceId": "mtr_tdp",
        "quote": "Use of the Ticket is restricted to tourists (non-residents in Hong Kong) who have been in Hong Kong for less than 14 days at the time of purchase"
      },
      {
        "sourceId": "mtr_tdp",
        "quote": "Valid for 1 month from the date of issue:"
      },
      {
        "sourceId": "mtr_tdp",
        "quote": "A valid passport or similar valid proof of tourist status must be shown at the time of purchase/collection."
      },
      {
        "sourceId": "mtr_tdp",
        "quote": "The Tourist Day Pass user is required to show the Tourist Day Pass with valid proof of tourist status for inspection by MTR staff at any time upon request."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "All Customer Service Centres of MTR stations (except Lo Wu, Lok Ma Chau, Racecourse, Wong Chuk Hang, Lei Tung, South Horizons, Hin Keng, Kai Tak, Sung Wong Toi and To Kwa Wan stations and Light Rail Customer Service Centres)",
      "note": "港鐵各站客務中心（羅湖、落馬洲、馬場、黃竹坑、利東、海怡半島、顯徑、啟德、宋皇臺、土瓜灣站及輕鐵客務中心除外）",
      "evidence": [
        {
          "sourceId": "mtr_tdp",
          "quote": "All Customer Service Centres of MTR stations (except Lo Wu, Lok Ma Chau, Racecourse, Wong Chuk Hang, Lei Tung, South Horizons, Hin Keng, Kai Tak, Sung Wong Toi and To Kwa Wan stations and Light Rail Customer Service Centres)"
        }
      ]
    },
    {
      "kind": "official_site",
      "name": "Online Purchase",
      "evidence": [
        {
          "sourceId": "mtr_tdp",
          "quote": "Online Purchase"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "MTR Tourist Day Pass（港鐵官網）",
    "source_url": "https://www.mtr.com.hk/en/customer/tickets/day_pass_tourist.html",
    "fetched_at": "2026-12-09T07:10:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "mtr_tdp",
      "tier": "terms",
      "name": "MTR Tourist Day Pass（港鐵官網）",
      "url": "https://www.mtr.com.hk/en/customer/tickets/day_pass_tourist.html",
      "fetched_at": "2026-12-09T07:10:00Z"
    }
  ],
  "flags": [],
  "groupName": "港鐵",
  "applicableArea": {
    "cities": [
      "香港"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。港鐵、輕鐵、港鐵巴士第一次進站起 24 小時任搭；不含機場快線、東鐵綫頭等、羅湖／落馬洲。限來港 14 天內旅客。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T10:08:54.929Z",
    "method": "autocheck+ai_verify"
  }
});
