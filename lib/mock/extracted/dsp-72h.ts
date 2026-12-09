import { PassSchema, type Pass } from "../../types/schema";

/**
 * Discover Seoul Pass 72-Hour Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish dsp_72h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-dsp_72h-2026-12-09T10-07-02；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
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
          "quote": "DSP BENEFITS: Free admission\nPlease Note: Last admission 1 hour before closing (Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction.)"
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
          "note": "須於換票處（exchange ticket office，非一般售票處）出示 Discover Seoul Pass 換取入場券；使用實體卡時請勿感應 T-money 付款"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Changdeokgung Palace"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free admission\nPlease Note: Present your Discover Seoul Pass at the ticket booth and receive an admission ticket to visit the attraction.(Make sure not to pay with T-money when using your Card Pass.) You can claim the ticket with a DSP at the exchaneg ticket office, not at the ticket sales office."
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
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free admission"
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
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free admission"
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
          "kind": "reservation_required",
          "note": "須於售票處出示 Discover Seoul Pass 換取入場券；訪客須跟隨導覽團參觀（週末、國定假日及每月最後一個週三開放自由參觀）"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Jongmyo Shrine"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free\nPlease Note: - Last admission 1 hour before closing.(Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction.)- Visitors must join a guided tour."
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
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free"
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
          "note": "須在溫室／主題花園售票處兌換門票"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Botanic Park"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free admission\nPlease Note: Exchange tickets at the ticket box of Greenhouse/Theme Garden"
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
          "note": "入場必須出示護照；限於 Wild Gate 售票處（10:00-18:00）兌換通用通票（Universal Pass）；包含探險世界與魔幻島入場及遊樂設施、民俗博物館入場，但不包含快速通關（Magic Pass）、Fantasy Forest、遊戲設施與投幣設施"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Lotte World Adventure (Ticket Box: Wild Gate)"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "* NOT ALLOWED TO ENTER WITHOUT PASSPORT\nDSP BENEFITS: Free Universal Pass - Valid for admission to Adventure and Magic Island - Free use of rides (excluding Fantasy Forest, game facilities, coin facilities, etc.) - Free Folk museum entrance (Last admission time: 18:30 on weekdays / 19:00 on weekends and public holidays.) https://adventure.lotteworld.com/museum/main/index.do - Magic Pass not included\nPlease Note: Last admission 18:00. It is only redeemable at Wild Gate from 10:00-18:00."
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
          "note": "換票地點依時間而定：09:30–15:59 請至正門外國遊客售票處（Trip.com 營運），16:00 至閉園請至綜合諮詢處換票"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "EVERLAND"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: One Free Everland Admission Ticket (Only for DSP 72/120-hour pass & Pick 3 Theme Park Pass holders)"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "※ Please exchange your ticket at the booth below based on your visit time. | - 09:30–15:59: at the Main Gate Foreign Tourist Booth (operated by Trip.com) | - 16:00 to closing: General Information Center"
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
          "kind": "reservation_required",
          "note": "僅限免費參觀觀景台一次，不包含搭乘纜車"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "N Seoul Tower"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free(Observatory) ※ Discover Seoul Pass users can visit the Observatory Tower for free ONLY ONCE. The cable car ride is not included in the benefit."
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
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: 1. Free facility: SEA LIFE COEX, Seoul Aquarium"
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
          "text": "僅於冬季營運，自2026年3月起暫停開放（預計於2026年12月18日重新開放）"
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
        },
        {
          "kind": "other",
          "text": "有指定座位或梯次的設施須於參觀當天現場確認名額，旺季或人潮眾多時若門票售罄可能無法入場"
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
      "mode": "full",
      "nameInTerms": "E Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "有指定座位或梯次的設施須於參觀當天現場確認名額，旺季或人潮眾多時若門票售罄可能無法入場"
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
          "text": "因2026年賽季結束暫停服務，暫停期間為2026年11月22日至2027年3月（暫定，預計2027年賽季開始時恢復）"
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
          "text": "冬季暫停開放期間：2026年11月16日至2027年3月"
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
          "kind": "reservation_required",
          "note": "可免費搭乘直達列車（AREX）單程一次；取得乘車代碼時通行證即會被開通激活"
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
          "kind": "reservation_required",
          "note": "可免費搭乘機場巴士（K Limousine: 67XX 公車）單程一次"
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
          "kind": "reservation_required",
          "note": "可兌換一日路線乘車券一次，日間路線或夜間路線只能擇一搭乘，不可兩者皆選"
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
          "kind": "reservation_required",
          "note": "可兌換一日路線乘車券一次，日間路線或夜間路線只能擇一搭乘，不可兩者皆選"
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
          "kind": "reservation_required",
          "note": "提供免費 5 天（120 小時）無限數據 eSIM；下載或使用 eSIM 不會開通激活通行證，但一旦使用 eSIM 福利則通行證無法退款"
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
          "quote": "※ Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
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
    },
    {
      "mode": "full",
      "nameInTerms": "Gahoe Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "因博物館內部因素，自2026年9月1日起暫停使用 Discover Seoul Pass，直至另行通知為止"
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
        "text": "提供 120+ 至 155 個景點、購物或體驗專屬折扣優惠券"
      },
      "note": "部分優惠券優惠內容可能依各設施規定需要提前預約",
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
      "other": "僅限外國籍觀光客及居住於海外的旅客使用。居住於韓國境內的韓國籍人士無法使用（即使有外國人同行亦無法入場）。持有外國永久居留權或外國國籍的海外韓僑則符合使用資格。"
    },
    "paymentMethods": [
      "cash",
      "credit_card",
      "mobile_pay"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "購買日起 30 天內且完全未使用的通行證可申請全額退款（「未使用」指未曾使用任何景點或免費福利）。若於官方網站或 App 購買 Mobile Pass，可於 App 內申請退款（約需 5-7 個工作天處理）。若於官方網站購買 Card Pass，須於 30 天內攜帶未使用實體卡與購買憑證至明洞旅遊諮詢中心或首爾觀光廣場旅遊諮詢中心辦理；若於線下銷售點購買，須攜帶實體卡與收據至原購票地點退款。單筆訂單購買多張通行證時不提供部分退款，須全數未使用方可退款。注意：一旦使用過 eSIM 福利，即使通行證尚未開通亦無法退款。透過第三方平台購票者，退款依該平台規定辦理。",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Unused passes are eligible for a full refund within 30 days from the date of purchase.\nRefunds for purchases made via third-party vendors are subject to the seller's own refund policy."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "■ Mobile Pass\n1. Purchased from the official website or app: Refunds can be requested within 30 days of purchase through “More → My Order → Refund” in the app, provided that no attractions or free benefits have been used. Refund processing takes approximately 5–7 days. Processing times may vary depending on the card issuer.\n2. Purchased from another sales platform: Please check the refund policy and procedure of the platform where the pass was purchased.\n■ Card Pass\n1. Purchased from the official website: Within 30 days of purchase, please bring your unused Card Pass and purchase voucher to the Myeongdong Tourist Information Center or Seoul Tourism Plaza Tourist Information Center to request a refund.\n2. Purchased from an offline sales location: Please bring your unused Card Pass and purchase receipt to the sales location where you purchased the pass to request a refund.\n3. Purchased from another sales platform: Please request a refund through the platform where the pass was purchased and return the Card Pass.\n⚠ Important Notes\n※ “Unused” means that no attractions or free benefits have been used.\n※ If multiple passes were purchased in a single order or payment through an official sales channel, partial refunds are not available. A full refund is only possible if all passes and free benefits remain unused.\n※ Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
        }
      ]
    },
    "note": "韓籍人士僅能以贈送外國友人的名義購買。實體卡持有人必須攜帶實體卡入場，不接受以手機翻拍卡片背面 QR 碼入場。線上付款依發卡國家區分海外卡（接受 Visa、Mastercard、JCB、Diners Club、AMEX）與韓國卡。",
    "evidence": [
      {
        "sourceId": "dsp_faq",
        "quote": "Korean nationals can purchase the Discover Seoul Pass only as a gift for a foreign friend.\nThe Discover Seoul Pass is intended for foreign tourists and people residing overseas.\nKorean nationals residing in Korea are not eligible to use the pass.\nIf a Korean national residing in Korea uses the pass to visit attractions, admission will be denied regardless of whether they are accompanied by a foreign national.\n※ Koreans residing overseas who hold permanent resident status in another country or foreign citizenship are eligible to use the pass."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "Card Pass holders must carry the actual pass to use free benefits."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "You can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+.\nWhen paying by credit card, please select a payment method based on the country where your card was issued.\n• Cards issued outside Korea: Select “Overseas Card”\n※ Accepted card brands under “Overseas Card”: Visa, Mastercard, JCB, Diners Club, and American Express (AMEX)\n• Cards issued in Korea: Select “Korean Card”"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Discover Seoul Pass official website",
      "url": "https://www.discoverseoulpass.com/app/pass?product=72h",
      "obtain": "digital",
      "note": "僅支援信用卡及行動支付（WeChat Pay、Alipay、Alipay+）。實體卡可線上購買後自取，手機版 Mobile Pass 購買後可立即於 App 內使用",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "BUY PASS 頁（https://www.discoverseoulpass.com/app/pass?product=72h）"
        },
        {
          "sourceId": "dsp_home",
          "quote": "Card Pass: ... Buy online for pickup or purchase directly at designated offline locations.\nMobile Pass: ... Use it as soon as you arrive—no pickup required."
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
      "note": "僅支援信用卡及行動支付（WeChat Pay、Alipay、Alipay+）",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Track coupons and remaining pass time in the app."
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
      "kind": "counter",
      "name": "bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2",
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
      "name": "Myeong-dong Tourist Information Center",
      "obtain": "physical",
      "note": "接受信用卡及現金付款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At the Myeong-dong Tourist Information Center, both card and cash payments are available."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "city tourist information centers",
      "obtain": "physical",
      "note": "僅接受信用卡付款",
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
    "checkedAt": "2026-12-09T11:03:48.215Z",
    "method": "autocheck+ai_verify"
  }
});
