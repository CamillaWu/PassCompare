import { PassSchema, type Pass } from "../../types/schema";

/**
 * Discover Seoul Pass Pick 3 Basic：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish dsp_pick3_basic 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-dsp_pick3_basic-2026-12-09T10-29-43；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const DSP_PICK3_BASIC: Pass = PassSchema.parse({
  "id": "pass_ATT_SEL_DSPP3",
  "name": "Pick 3 Basic",
  "category": "attraction",
  "price": 49000,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Gyeongbokgung Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須於售票處出示 Discover Seoul Pass 換取入場券"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Gyeongbokgung Palace"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Changdeokgung Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須於換票處（exchange ticket office）出示 Discover Seoul Pass 兌換入場券，不可於一般售票處兌換；使用實體卡時請注意勿感應 T-money 付款"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Changdeokgung Palace"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Present your Discover Seoul Pass at the ticket booth and receive an admission ticket to visit the attraction.(Make sure not to pay with T-money when using your Card Pass.) You can claim the ticket with a DSP at the exchaneg ticket office, not at the ticket sales office."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Deoksugung Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Deoksugung Palace"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Changgyeonggung Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Changgyeonggung Palace"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Jongmyo Shrine",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須於售票處出示 Discover Seoul Pass 換取入場券；平時參觀必須參加導覽團（英語導覽：10:00、12:00、14:00、16:00），週末、國定假日及每月最後一個週三始開放自由參觀"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Jongmyo Shrine"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction.- Visitors must join a guided tour.- English tours: 10:00, 12:00, 14:00, 16:00 - Self-guided visits available on Weekend, Holidays and the last Wednesday of the month."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seodaemun Prison History Hall",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seodaemun Prison History Hall"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Korean Folk Village",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Korean Folk Village"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Uireung Royal Tomb",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Uireung Royal Tomb"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Heolleung and Illeung Royal Tombs",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Heolleung and Illeung Royal Tombs"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seolleung and Jeongneung Royal Tombs",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seolleung and Jeongneung Royal Tombs"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Jeongneung Royal Tomb",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Jeongneung Royal Tomb"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Yeonghwiwon Royal Tomb",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Yeonghwiwon Royal Tomb"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Taereung Royal Tombs",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Taereung Royal Tombs"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Gangneung Royal Tombs",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Gangneung Royal Tombs"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul K-Medi Center",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul K-Medi Center"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Théâtre des Lumières",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Théâtre des Lumières"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Museum Kimchikan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Museum Kimchikan"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "National Museum of Modern and Contemporary Art, Seoul",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "National Museum of Modern and Contemporary Art, Seoul"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Eunpyeong History & Hanok Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Eunpyeong History & Hanok Museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Leeum Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Leeum Museum of Art"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Presseum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Presseum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Space K",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Space K"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Figure Museum W",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Figure Museum W"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Korean Museum of Straw and Life",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Korean Museum of Straw and Life"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Botanic Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須於溫室／主題庭園售票處兌換門票"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Botanic Park"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Exchange tickets at the ticket box of Greenhouse/Theme Garden"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Ilmin Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Ilmin Museum of Art"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Gyeomjae Jeongseon Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Gyeomjae Jeongseon Art Museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Trickeye museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Trickeye museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Children’s Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Children’s Museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "LOTTE Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "LOTTE Museum of Art"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Suwon Ipark Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Suwon Ipark Museum of Art"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Bukchon Traditional Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Bukchon Traditional Museum"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "N Seoul Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "僅限免費參觀觀景台一次，不包含纜車搭乘"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "N Seoul Tower"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Free(Observatory) ※ Discover Seoul Pass users can visit the Observatory Tower for free ONLY ONCE. The cable car ride is not included in the benefit."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Sea Life Coex, Seoul Aquarium",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Sea Life Coex, Seoul Aquarium"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Aquaplanet Ilsan",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Aquaplanet Ilsan"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Zoo & Sky Lift",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Zoo & Sky Lift"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Plaza Ice Skating Rink",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "冬季限定營運設施，2026年3月起暫停開放（預定2026年12月18日重新開放）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Plaza Ice Skating Rink (Free) - Closure period: From March 2026 (scheduled to reopen on Friday, December 18, 2026) - Reason: Open only during the winter season; further operating details will be announced later"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Daejeon O-World",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Daejeon O-World"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "現場劃位設施，須於當日至現場確認是否有席位；旺季或人潮眾多時若席次售罄可能無法入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Cruise"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For facilities with designated seats or time slots, such as cruises, you must check availability on-site on the day of your visit. During peak seasons or on busy days, admission may be limited if tickets sell out early."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "E Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "現場劃位設施，須於當日至現場確認是否有席位；旺季或人潮眾多時若席次售罄可能無法入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "E Cruise"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For facilities with designated seats or time slots, such as cruises, you must check availability on-site on the day of your visit. During peak seasons or on busy days, admission may be limited if tickets sell out early."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Golden Blue Marina (Yacht Tour Experience)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Golden Blue Marina (Yacht Tour Experience)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "NAMI ISLAND",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "NAMI ISLAND"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Gwangmyeong Cave",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Gwangmyeong Cave"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Battleship Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Battleship Park"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "OPCI",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "OPCI"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Zoolung Zoolung—Times Square Branch",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Zoolung Zoolung—Times Square Branch"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Daehan Hanbok",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Daehan Hanbok"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Hanboknam (Gyeongbokgung)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Hanboknam (Gyeongbokgung)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Hanboknam (Changdeokgung)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Hanboknam (Changdeokgung)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Hanboknam (Bukchon Hanok Village)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Hanboknam (Bukchon Hanok Village)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Hanboktown",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Hanboktown"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Hiking Tourism Center (Bugaksan)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Hiking Tourism Center (Bugaksan)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Hiking Tourism Center (Gwanaksan)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Hiking Tourism Center (Gwanaksan)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul Hiking Tourism Center (Bukhansan)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Hiking Tourism Center (Bukhansan)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "AQUAFIELD HANAM (Jjimjil Spa)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "AQUAFIELD HANAM (Jjimjil Spa)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "AQUAFIELD GOYANG (Jjimjil Spa)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "AQUAFIELD GOYANG (Jjimjil Spa)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "AQUAFIELD ANSEONG (Jjimjil Spa)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "AQUAFIELD ANSEONG (Jjimjil Spa)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "SPAREX Sauna Good Morning City",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "SPAREX Sauna Good Morning City"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "SPAREX Mega Square Dongmyo",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "SPAREX Mega Square Dongmyo"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Sealala Sauna",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Sealala Sauna"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Running Man Experience Center Insadong Branch",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Running Man Experience Center Insadong Branch"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul E-Land FC",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "2026賽季已結束，暫停營運至2027賽季開始（暫定2026年11月22日至2027年3月）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul E-Land FC (Free) - Closure period: November 22, 2026 – March 2027 (tentative) - Reason: The 2026 season has ended. The service is expected to resume when the 2027 season begins. Further details will be announced later."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Mokdong Icerink",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Mokdong Icerink"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Realworld Seongsu",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Realworld Seongsu"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Football Fǽntasium",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Football Fǽntasium"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Some Sevit Tubester",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "冬季暫停營運（2026年11月16日至2027年3月，確切重新開放日期另行公告）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Some Sevit Tubester (Free) - Closure period: November 16, 2026 (Mon) – March 2027 (exact reopening date to be announced) - Reason: Winter closure"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "AREX (Airport Railroad Express)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "限搭乘直達列車單程一次；在 App 內領取代碼即會立即啟用票券效期，即使尚未搭車亦同"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "AREX (Airport Railroad Express)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For Airport Railroad (AREX), the pass is activated as soon as you receive a code, even if you do not board the train. If you do not plan to use AREX, please make sure not to issue the code until you are ready to activate the pass."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "you can use the Airport Railroad Express (AREX) and the Airport Bus (K Limousine: 67XX buses) once each for a one-way trip"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "K Limousine (Airport Bus)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "限搭乘 67XX 路線機場巴士單程一次"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "K Limousine (Airport Bus)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "you can use the Airport Railroad Express (AREX) and the Airport Bus (K Limousine: 67XX buses) once each for a one-way trip"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul City Tour Bus (Tiger Bus)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "提供一日路線乘車券，日間路線與夜間路線僅能擇一搭乘，不可兩者皆搭"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Tiger Bus)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each. * Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul City Tour Bus (Yellow Balloon)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "提供一日路線乘車券，日間路線與夜間路線僅能擇一搭乘，不可兩者皆搭"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Yellow Balloon)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each. * Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Ttareungi (Seoul Bike)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Ttareungi (Seoul Bike)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Hangang Bus",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Hangang Bus"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "SKTelecom eSIM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "提供 5 天（120 小時）無限數據 eSIM；下載或使用 eSIM 不會啟用 Discover Seoul Pass 效期，但使用後票券無法申請退款"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "SKTelecom eSIM"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Beginning July 1, 2026, all customers who purchase a Discover Seoul Pass will receive a free 5-day (120-hour) eSIM. ※ Downloading or using the eSIM does not activate the Discover Seoul Pass."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Solhyangjae Culture House",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Solhyangjae Culture House"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Gahoe Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "因博物館內部因素暫停開放使用（2026年9月1日起至另行通知）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "● Gahoe Museum (Free) - Closure period: 1 September 2026 ~ Until further notice - Reason: The Discover Seoul Pass cannot be used due to internal circumstances at the museum."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Discount Coupons",
      "offer": {
        "kind": "other",
        "text": "包含 120 種以上專屬折扣優惠券（購買頁標註為 155 種折扣）"
      },
      "note": "部分設施的優惠券優惠可能需要另行預約",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Discount Coupons — 120+ Exclusive Discounts"
        },
        {
          "sourceId": "dsp_home",
          "quote": "72h Pass (Card) — Free 73 / Discount 155 — KRW 90,000"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "However, some coupon benefits may require a separate reservation, depending on the facility."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "eligibility": {
      "other": "僅限外國籍旅客及旅居海外之韓僑（具外國永久居留權或外籍身分者）使用，居住於韓國境內之韓國籍人士不得使用（韓國人僅能代購贈送外國友人，若持票進入景點會被拒絕入場）"
    },
    "paymentMethods": [
      "cash",
      "credit_card",
      "mobile_pay"
    ],
    "refund": {
      "kind": "refundable",
      "note": "購買後 30 天內且未使用的票券可申請全額退款。未使用係指未曾使用任何景點或免費福利；一旦使用過 eSIM 福利，即使票券尚未啟用亦不得退款。同筆訂單購買多張票券無法辦理部分退款，須全數未使用方可退款。經由第三方平台購票者，依該平台之退款規定辦理",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Unused passes are eligible for a full refund within 30 days from the date of purchase."
        },
        {
          "sourceId": "dsp_home",
          "quote": "Refunds for purchases made via third-party vendors are subject to the seller's own refund policy."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "If multiple passes were purchased in a single order or payment through an official sales channel, partial refunds are not available. A full refund is only possible if all passes and free benefits remain unused."
        }
      ]
    },
    "note": "Pick 3 票券（無論手機版或實體卡版）均必須於 Discover Seoul Pass App 註冊並預先選定設施以產生 QR code 才能入場使用；一旦在任一設施使用後即無法變更選定的設施。官網及 App 支援微信支付、支付寶、Alipay+ 及信用卡付款；韓國以外發行之信用卡請選「Overseas Card」（接受 Visa、Mastercard、JCB、Diners Club、AMEX），韓國境內發行之信用卡選「Korean Card」",
    "evidence": [
      {
        "sourceId": "dsp_faq",
        "quote": "Korean nationals can purchase the Discover Seoul Pass only as a gift for a foreign friend. The Discover Seoul Pass is intended for foreign tourists and people residing overseas. Korean nationals residing in Korea are not eligible to use the pass."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "※ Koreans residing overseas who hold permanent resident status in another country or foreign citizenship are eligible to use the pass."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "You can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "• Cards issued outside Korea: Select “Overseas Card” ※ Accepted card brands under “Overseas Card”: Visa, Mastercard, JCB, Diners Club, and American Express (AMEX)"
      },
      {
        "sourceId": "dsp_pick3",
        "quote": "Both mobile passes and physical card passes must be registered in the Discover Seoul Pass app. After registering your pass, select the attractions you wish to visit in advance. A QR code will then be generated in the app and can be used for admission at participating attractions."
      },
      {
        "sourceId": "dsp_pick3",
        "quote": "Please note: Once your pass has been used at any participating attraction, your attraction selections can no longer be changed."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Discover Seoul Pass official website",
      "url": "https://www.discoverseoulpass.com/",
      "obtain": "digital",
      "note": "僅接受信用卡及行動支付（微信支付、支付寶、Alipay+），不收現金",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Card Pass: Doubles as a transit & prepaid card. ... Buy online for pickup or purchase directly at designated offline locations."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Card payments are also the only option on the official Discover Seoul Pass website and app."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "You can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+."
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "Discover Seoul Pass app",
      "obtain": "digital",
      "note": "僅接受信用卡及行動支付；購買後可直接於 App 內選取景點並產生 QR code 入場",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Card payments are also the only option on the official Discover Seoul Pass website and app."
        },
        {
          "sourceId": "dsp_pick3",
          "quote": "Both mobile passes and physical card passes must be registered in the Discover Seoul Pass app. After registering your pass, select the attractions you wish to visit in advance. A QR code will then be generated in the app and can be used for admission at participating attractions."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Myeong-dong Tourist Information Center",
      "obtain": "physical",
      "note": "提供現金及信用卡付款販售實體卡",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At the Myeong-dong Tourist Information Center, both card and cash payments are available."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Seoul Tourism Plaza Tourist Information Center",
      "obtain": "physical",
      "note": "市區觀光案內所僅接受信用卡付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Only card payments are accepted at other offline sales points such as city tourist information centers."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Seoul Tourism Plaza Tourist Information Center to request a refund."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2",
      "obtain": "physical",
      "note": "仁川國際機場第一及第二航廈內的書店與 CU 便利商店僅接受現金付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2, only cash payments are accepted."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Discover Seoul Pass 首頁（票種與價格，官網）",
    "source_url": "https://www.discoverseoulpass.com/",
    "fetched_at": "2026-12-08T20:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "dsp_home",
      "tier": "terms",
      "name": "Discover Seoul Pass 首頁（票種與價格，官網）",
      "url": "https://www.discoverseoulpass.com/",
      "fetched_at": "2026-12-08T20:00:00Z"
    },
    {
      "id": "dsp_free",
      "tier": "terms",
      "name": "Discover Seoul Pass 免費設施清單（官網）",
      "url": "https://www.discoverseoulpass.com/app/spot/index/list?subFilter=free",
      "fetched_at": "2026-12-08T20:00:00Z",
      "source_updated_at": "2026-12-04T00:00:00.000Z"
    },
    {
      "id": "dsp_faq",
      "tier": "terms",
      "name": "Discover Seoul Pass How to Use／FAQ（官網）",
      "url": "https://www.discoverseoulpass.com/app/cs/index/faq",
      "fetched_at": "2026-12-08T20:00:00Z"
    },
    {
      "id": "dsp_spots",
      "tier": "terms",
      "name": "Discover Seoul Pass 設施說明頁（官網）",
      "url": "https://www.discoverseoulpass.com/app/spot/index/view/1",
      "fetched_at": "2026-12-08T20:00:00Z"
    },
    {
      "id": "dsp_pick3",
      "tier": "terms",
      "name": "Pick 3 Pass Update 公告（官網，2026-09-14）",
      "url": "https://www.discoverseoulpass.com/app/cs/index/notice/view/194",
      "fetched_at": "2026-12-08T20:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Discover Seoul Pass",
  "applicableArea": {
    "cities": [
      "首爾"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。任選 3 個合作設施（不含主題樂園），第一次使用起 5 天；限外國旅客。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T11:03:48.215Z",
    "method": "autocheck+ai_verify"
  }
});
