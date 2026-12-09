import { PassSchema, type Pass } from "../../types/schema";

/**
 * Discover Seoul Pass 72-Hour Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish dsp_72h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-dsp_72h-2026-12-08T20-16-03；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 77 個設施補上每處限一次（官網：One admission per attraction）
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
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Changdeokgung Palace"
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
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Jongmyo Shrine"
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
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Botanic Park"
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
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Lotte World Adventure (Ticket Box: Wild Gate)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "EVERLAND",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "EVERLAND"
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
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "N Seoul Tower"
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
          "kind": "other",
          "text": "自2026年3月起暫停營運，預計於2026年12月18日重新開放"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Plaza Ice Skating Rink"
        },
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Plaza Ice Skating Rink (Free) - Closure period: From March 2026 (scheduled to reopen on Friday, December 18, 2026) - Reason: Open only during the winter season; further operating details will be announced later"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Daejon O-World",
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
          "kind": "other",
          "text": "2026年賽季已結束，2026年11月22日至2027年3月（暫定）暫停提供服務"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul E-Land FC"
        },
        {
          "sourceId": "dsp_free",
          "quote": "Seoul E-Land FC (Free) - Closure period: November 22, 2026 – March 2027 (tentative) - Reason: The 2026 season has ended. The service is expected to resume when the 2027 season begins. Further details will be announced later."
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
          "kind": "other",
          "text": "冬季暫停營運：2026年11月16日至2027年3月"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Some Sevit Tubester"
        },
        {
          "sourceId": "dsp_free",
          "quote": "Some Sevit Tubester (Free) - Closure period: November 16, 2026 (Mon) – March 2027 (exact reopening date to be announced) - Reason: Winter closure"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "AREX (Airport Railroad Express)",
      "conditions": [
        {
          "kind": "other",
          "text": "單程搭乘 1 次；在 App 取得兌換碼即算啟用票券"
        },
        {
          "kind": "once_per_pass"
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
          "kind": "other",
          "text": "單程搭乘 1 次（67XX 路線）"
        },
        {
          "kind": "once_per_pass"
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
          "kind": "other",
          "text": "一日路線票券 1 次（日間或夜間路線二選一）"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Tiger Bus)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Seoul City Tour Bus (Yellow Balloon)",
      "conditions": [
        {
          "kind": "other",
          "text": "一日路線票券 1 次（日間或夜間路線二選一）"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Yellow Balloon)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each."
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
          "kind": "other",
          "text": "免費提供 5 天（120 小時）無限數據流量 eSIM；下載或使用 eSIM 不會啟用 Discover Seoul Pass"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "SKTelecom eSIM"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Beginning July 1, 2026, all customers who purchase a Discover Seoul Pass will receive a free 5-day (120-hour) eSIM."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Downloading or using the eSIM does not activate the Discover Seoul Pass."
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
        "text": "提供 120 項以上（官網購買頁顯示 155 項）合作設施專屬折扣優惠券"
      },
      "note": "部分優惠券福利可能需要依各設施規定另行預約",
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
      "other": "僅供外國旅客及居住於海外人士使用。居住於韓國境內的韓國籍人士無法使用（即使與外國人同行亦會被拒絕入場）；持有外國永久居留權或外國籍之海外韓僑可以使用"
    },
    "paymentMethods": [
      "credit_card",
      "mobile_pay",
      "cash"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "未使用的通行證可在購買之日起 30 天內申請全額退款。官網或 App 購買之 Mobile Pass 可於 App 內申請退款（約需 5-7 個工作天）；Card Pass 需攜帶未使用的實體卡及憑證至明洞觀光情報中心或首爾觀光廣場觀光情報中心辦理。若同一筆訂單購買多張通行證，必須全部通行證皆未使用才可全額退款，不提供部分退款。一旦使用過 eSIM 福利，即使通行證尚未啟用亦無法退款。透過第三方平台購買者需依該平台之退款規定辦理。",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Unused passes are eligible for a full refund within 30 days from the date of purchase. Refunds for purchases made via third-party vendors are subject to the seller's own refund policy."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "■ Mobile Pass 1. Purchased from the official website or app: Refunds can be requested within 30 days of purchase through “More → My Order → Refund” in the app, provided that no attractions or free benefits have been used. Refund processing takes approximately 5–7 days. Processing times may vary depending on the card issuer."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "■ Card Pass 1. Purchased from the official website: Within 30 days of purchase, please bring your unused Card Pass and purchase voucher to the Myeongdong Tourist Information Center or Seoul Tourism Plaza Tourist Information Center to request a refund."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "※ “Unused” means that no attractions or free benefits have been used. ※ If multiple passes were purchased in a single order or payment through an official sales channel, partial refunds are not available. A full refund is only possible if all passes and free benefits remain unused. ※ Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
        }
      ]
    },
    "note": "持實體 Card Pass 時，必須攜帶實體卡片並出示卡片背面的 QR code 才能享有免費福利，出示手機登記畫面或卡片照片均不予受理。所有免費設施皆不可事前預約時段或劃位，需當天現場排隊或確認入場情況。使用實體卡進出景點時請注意不要誤刷 T-money。",
    "evidence": [
      {
        "sourceId": "dsp_faq",
        "quote": "Korean nationals can purchase the Discover Seoul Pass only as a gift for a foreign friend. The Discover Seoul Pass is intended for foreign tourists and people residing overseas. Korean nationals residing in Korea are not eligible to use the pass. If a Korean national residing in Korea uses the pass to visit attractions, admission will be denied regardless of whether they are accompanied by a foreign national. ※ Koreans residing overseas who hold permanent resident status in another country or foreign citizenship are eligible to use the pass."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "You can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+. When paying by credit card, please select a payment method based on the country where your card was issued. • Cards issued outside Korea: Select “Overseas Card” ※ Accepted card brands under “Overseas Card”: Visa, Mastercard, JCB, Diners Club, and American Express (AMEX) • Cards issued in Korea: Select “Korean Card”"
      },
      {
        "sourceId": "dsp_faq",
        "quote": "At bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2, only cash payments are accepted. At the Myeong-dong Tourist Information Center, both card and cash payments are available. Only card payments are accepted at other offline sales points such as city tourist information centers. Card payments are also the only option on the official Discover Seoul Pass website and app."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "With a physical Discover Seoul Pass (Card Pass), registration in the app does not provide QR code access to free benefits. Showing a photo of the QR code from the Card Pass at a partner attraction is also not accepted. Card Pass holders must carry the actual pass to use free benefits."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "The Discover Seoul Pass allows you to visit partner attractions freely while the pass is valid by presenting your pass or QR code on-site. Therefore, advance reservations and advance seat or time-slot selections are not available for free partner attractions."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Discover Seoul Pass 官方網站",
      "url": "https://www.discoverseoulpass.com/app/pass?product=72h",
      "obtain": "digital",
      "note": "僅接受信用卡及行動支付（WeChat Pay、Alipay、Alipay+ 等），不收現金。購買實體卡需線上購買後於指定地點領取，購買 Mobile Pass 則可直接於 App 內使用",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "BUY PASS 頁（https://www.discoverseoulpass.com/app/pass?product=72h）同時顯示："
        },
        {
          "sourceId": "dsp_faq",
          "quote": "You can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Card payments are also the only option on the official Discover Seoul Pass website and app."
        },
        {
          "sourceId": "dsp_home",
          "quote": "Card Pass: Doubles as a transit & prepaid card. Use on subways and city buses after topping up. Ideal for travelers who prefer a physical card. Buy online for pickup or purchase directly at designated offline locations."
        },
        {
          "sourceId": "dsp_home",
          "quote": "Mobile Pass: Free 5-day unlimited-data eSIM. Track coupons and remaining pass time in the app. Use it as soon as you arrive—no pickup required."
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "Discover Seoul Pass App",
      "obtain": "digital",
      "note": "僅接受信用卡及行動支付，不收現金",
      "evidence": [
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
      "kind": "counter",
      "name": "Myeong-dong Tourist Information Center",
      "obtain": "physical",
      "note": "提供實體卡購買，可使用信用卡及現金付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At the Myeong-dong Tourist Information Center, both card and cash payments are available."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Incheon Airport Terminals 1 and 2 bookstores and CU convenience stores",
      "obtain": "physical",
      "note": "僅接受現金付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2, only cash payments are accepted."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "City tourist information centers",
      "obtain": "physical",
      "note": "仁川機場書店與超商、明洞以外之市區觀光情報中心等實體銷售點，僅接受信用卡付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Only card payments are accepted at other offline sales points such as city tourist information centers."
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
      "source_updated_at": "2026-12-03T00:00:00.000Z"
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
    "checkedAt": "2026-12-09T06:18:14.302Z",
    "method": "autocheck+ai_verify"
  }
});
