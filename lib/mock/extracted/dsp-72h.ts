import { PassSchema, type Pass } from "../../types/schema";

/**
 * Discover Seoul Pass 72-Hour Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish dsp_72h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-dsp_72h-2026-12-09T06-51-43；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const DSP_72H: Pass = PassSchema.parse({
  "id": "pass_ATT_SEL_DSP72",
  "name": "72 小時",
  "category": "attraction",
  "price": 90000,
  "validity": {
    "type": "continuous_hours",
    "hours": 72
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Gyeongbokgung Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Gyeongbokgung Palace"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Changdeokgung Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須至換票處出示通行證換取入場券，切勿使用實體交通卡功能扣款付款"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Changdeokgung Palace"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "You can claim the ticket with a DSP at the exchaneg ticket office, not at the ticket sales office."
        }
      ]
    },
    {
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "Jongmyo Shrine",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "須參加導覽團參觀（週末、國定假日及每月最後一個週三開放自由參觀）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Jongmyo Shrine"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Visitors must join a guided tour.- English tours: 10:00, 12:00, 14:00, 16:00 - Self-guided visits available on Weekend, Holidays and the last Wednesday of the month."
        }
      ]
    },
    {
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "Seoul Botanic Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須至溫室／主題花園售票處換票"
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "Lotte World Adventure (Ticket Box: Wild Gate)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須出示護照入場，且須於 10:00-18:00 至 Wild Gate 換票"
        },
        {
          "kind": "other",
          "text": "不包含 Magic Pass；不含 Fantasy Forest、遊戲設施、投幣設施等"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Lotte World Adventure (Ticket Box: Wild Gate)"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "* NOT ALLOWED TO ENTER WITHOUT PASSPORT"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Free Universal Pass - Valid for admission to Adventure and Magic Island - Free use of rides (excluding Fantasy Forest, game facilities, coin facilities, etc.) - Free Folk museum entrance (Last admission time: 18:30 on weekdays / 19:00 on weekends and public holidays.) https://adventure.lotteworld.com/museum/main/index.do - Magic Pass not included"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "It is only redeemable at Wild Gate from 10:00-18:00."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "EVERLAND",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須依入場時間至指定售票處換票（09:30–15:59 在 Main Gate Foreign Tourist Booth，16:00 至閉園在 General Information Center）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "EVERLAND"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "- 09:30–15:59: at the Main Gate Foreign Tourist Booth (operated by Trip.com) | - 16:00 to closing: General Information Center"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SeoulLand",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "SeoulLand"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "N Seoul Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "僅限觀景台免費入場，不包含搭乘纜車"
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "Seoul Plaza Ice Skating Rink",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "暫停營運：自2026年3月起暫停營運，預計於2026年12月18日重新開放"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Plaza Ice Skating Rink"
        },
        {
          "sourceId": "dsp_free",
          "quote": "● Seoul Plaza Ice Skating Rink (Free) - Closure period: From March 2026 (scheduled to reopen on Friday, December 18, 2026) - Reason: Open only during the winter season; further operating details will be announced later"
        }
      ]
    },
    {
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "Seoul Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Cruise"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "E Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "E Cruise"
        }
      ]
    },
    {
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "Seoul E-Land FC",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "賽季結束暫停營運：2026年11月22日至2027年3月（暫定）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul E-Land FC"
        },
        {
          "sourceId": "dsp_free",
          "quote": "● Seoul E-Land FC (Free) - Closure period: November 22, 2026 – March 2027 (tentative) - Reason: The 2026 season has ended. The service is expected to resume when the 2027 season begins. Further details will be announced later."
        }
      ]
    },
    {
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "Some Sevit Tubester",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "冬季暫停營運：2026年11月16日至2027年3月"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Some Sevit Tubester"
        },
        {
          "sourceId": "dsp_free",
          "quote": "● Some Sevit Tubester (Free) - Closure period: November 16, 2026 (Mon) – March 2027 (exact reopening date to be announced) - Reason: Winter closure"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "AREX (Airport Railroad Express)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "直通列車單程票一次。取得 AREX 代碼即會啟動通行證效期，若尚未準備好啟用請勿發行代碼"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "AREX (Airport Railroad Express)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "With the All-Inclusive Pass, you can use the Airport Railroad Express (AREX) and the Airport Bus (K Limousine: 67XX buses) once each for a one-way trip"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For Airport Railroad (AREX), the pass is activated as soon as you receive a code, even if you do not board the train."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "K Limousine (Airport Bus)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "機場巴士（67XX 路線）單程票一次"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "K Limousine (Airport Bus)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "With the All-Inclusive Pass, you can use the Airport Railroad Express (AREX) and the Airport Bus (K Limousine: 67XX buses) once each for a one-way trip"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Seoul City Tour Bus (Tiger Bus)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "一日路線票一次。日間路線與夜間路線僅能擇一搭乘，不可兼搭"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Tiger Bus)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each.\n* Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Seoul City Tour Bus (Yellow Balloon)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "一日路線票一次。日間路線與夜間路線僅能擇一搭乘，不可兼搭"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Yellow Balloon)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each.\n* Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
        }
      ]
    },
    {
      "mode": "full",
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
      "mode": "full",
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
      "mode": "full",
      "nameInTerms": "SKTelecom eSIM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "提供 5 天（120 小時）無限流量上網數據。下載或使用 eSIM 不會啟動通行證效期，但一旦使用該優惠則通行證不可退款"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "SKTelecom eSIM"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Beginning July 1, 2026, all customers who purchase a Discover Seoul Pass will receive a free 5-day (120-hour) eSIM.\n※ Downloading or using the eSIM does not activate the Discover Seoul Pass."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
        }
      ]
    },
    {
      "mode": "full",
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
    }
  ],
  "perks": [
    {
      "nameInTerms": "Discount Coupons",
      "offer": {
        "kind": "other",
        "text": "提供超過 120 處（或 155 處）專屬合作設施之折扣優惠"
      },
      "note": "部分優惠券可能須依各設施要求個別預約，詳情請確認各合作景點頁面",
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
          "quote": "However, some coupon benefits may require a separate reservation, depending on the facility. Please check the information provided on each partner attraction’s detail page."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "eligibility": {
      "other": "僅限外國遊客及旅居海外人士（具外國永久居留權或外國國籍者）。居住在韓國境內的韓國籍人士不得使用（即使有外國人陪同亦會被拒絕入場），僅能作為禮物購買贈送給外國友人。"
    },
    "paymentMethods": [
      "cash",
      "credit_card",
      "mobile_pay"
    ],
    "refund": {
      "kind": "refundable",
      "note": "未使用的通行證可在購買日起 30 天內申請全額退款。若已使用任何免費設施或優惠，或已使用 eSIM，則無法退款。官方通路單筆購買多張票券無法部分退款，須全數未使用方可退款。透過第三方平台購買者依該平台退款政策辦理。",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Unused passes are eligible for a full refund within 30 days from the date of purchase.\nRefunds for purchases made via third-party vendors are subject to the seller's own refund policy."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Purchased from the official website or app: Refunds can be requested within 30 days of purchase through “More → My Order → Refund” in the app, provided that no attractions or free benefits have been used."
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
    "note": "實體卡（Card Pass）兼具大眾運輸卡與預付卡功能，儲值後可搭乘地鐵及市區公車；持實體卡者必須攜帶實體卡現場出示，不得僅出示手機照片。官網與 App 僅接受信用卡或指定行動支付結帳。",
    "evidence": [
      {
        "sourceId": "dsp_faq",
        "quote": "Korean nationals can purchase the Discover Seoul Pass only as a gift for a foreign friend.\nThe Discover Seoul Pass is intended for foreign tourists and people residing overseas.\nKorean nationals residing in Korea are not eligible to use the pass.\nIf a Korean national residing in Korea uses the pass to visit attractions, admission will be denied regardless of whether they are accompanied by a foreign national.\n※ Koreans residing overseas who hold permanent resident status in another country or foreign citizenship are eligible to use the pass."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "You can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "At bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2, only cash payments are accepted.\nAt the Myeong-dong Tourist Information Center, both card and cash payments are available.\nOnly card payments are accepted at other offline sales points such as city tourist information centers. Card payments are also the only option on the official Discover Seoul Pass website and app."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "Card Pass holders must carry the actual pass to use free benefits."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Discover Seoul Pass 官方網站",
      "url": "https://www.discoverseoulpass.com/app/pass?product=72h",
      "obtain": "digital",
      "note": "線上購買 Mobile Pass 可立即於 App 使用，或購買實體 Card Pass 後至指定地點領取；線上僅支援信用卡或指定行動支付（微信支付、支付寶、Alipay+）",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Buy online for pickup or purchase directly at designated offline locations."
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
      "note": "線上購買 Mobile Pass 可直接使用 QR code；僅支援信用卡或指定行動支付",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Card payments are also the only option on the official Discover Seoul Pass website and app."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Myeong-dong Tourist Information Center",
      "obtain": "physical",
      "note": "提供實體卡販售及退款處理；支援現金與信用卡付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At the Myeong-dong Tourist Information Center, both card and cash payments are available."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Within 30 days of purchase, please bring your unused Card Pass and purchase voucher to the Myeongdong Tourist Information Center or Seoul Tourism Plaza Tourist Information Center to request a refund."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Seoul Tourism Plaza Tourist Information Center",
      "obtain": "physical",
      "note": "可辦理官網購買之實體卡退款；現場僅接受信用卡付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Within 30 days of purchase, please bring your unused Card Pass and purchase voucher to the Myeongdong Tourist Information Center or Seoul Tourism Plaza Tourist Information Center to request a refund."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Only card payments are accepted at other offline sales points such as city tourist information centers."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Incheon Airport Terminals 1 and 2 bookstores and CU convenience stores",
      "obtain": "physical",
      "note": "仁川國際機場第一及第二航廈的書店與 CU 便利商店僅接受現金付款購買",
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
    }
  ],
  "flags": [],
  "groupName": "Discover Seoul Pass",
  "applicableArea": {
    "cities": [
      "首爾"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。70 多個合作設施各免費一次（含樂天世界、N首爾塔、四大宮），第一次使用起 72 小時；限外國旅客。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T07:25:20.058Z",
    "method": "autocheck+ai_verify"
  }
});
