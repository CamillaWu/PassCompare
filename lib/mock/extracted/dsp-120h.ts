import { PassSchema, type Pass } from "../../types/schema";

/**
 * Discover Seoul Pass 120-Hour Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish dsp_120h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-dsp_120h-2026-12-08T20-19-36；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 67 條營業資訊（公休、換票處等）改成提醒（pipeline 設定，原文一字不差才換）
 *   - 77 個設施補上每處限一次（官網：One admission per attraction）
 */
export const DSP_120H: Pass = PassSchema.parse({
  "id": "pass_ATT_SEL_DSP120",
  "name": "120 小時",
  "category": "attraction",
  "price": 130000,
  "validity": {
    "type": "continuous_hours",
    "hours": 120
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Gyeongbokgung Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。週二公休，最後入場時間為閉館前 1 小時"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Gyeongbokgung Palace"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free admission | Please Note: Last admission 1 hour before closing (Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction.) | Closed: Every Tuesday"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Changdeokgung Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。週一公休，需至兌換票券處換票，勿以交通卡扣款"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Changdeokgung Palace"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free admission | Please Note: Present your Discover Seoul Pass at the ticket booth and receive an admission ticket to visit the attraction.(Make sure not to pay with T-money when using your Card Pass.) You can claim the ticket with a DSP at the exchaneg ticket office, not at the ticket sales office. | Closed: Every Monday"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Deoksugung Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。週一公休"
        },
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
          "quote": "DSP BENEFITS: Free admission | Closed: Every Monday"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Changgyeonggung Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。週一公休"
        },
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
          "quote": "DSP BENEFITS: Free admission | Closed: Every Monday"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jongmyo Shrine",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。週二公休，需配合導覽參觀（週末、國定假日及每月最後一個週三可自由參觀），最後入場為閉館前 1 小時"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Jongmyo Shrine"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free | Please Note: - Last admission 1 hour before closing.(Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction.)- Visitors must join a guided tour.- English tours: 10:00, 12:00, 14:00, 16:00 - Self-guided visits available on Weekend, Holidays and the last Wednesday of the month. | Closed: Every Tuesday"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Seodaemun Prison History Hall",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。週一公休"
        },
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
          "quote": "DSP BENEFITS: Free | Closed: Every Monday"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Korean Folk Village",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。週一公休，需至溫室／主題庭園售票處兌換入場券"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Botanic Park"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free admission | Please Note: Exchange tickets at the ticket box of Greenhouse/Theme Garden | Closed: Every Monday"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ilmin Museum of Art",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。必須出示護照，限於 Wild Gate 票亭換票（10:00-18:00，最後入場 18:00）。包含探險世界與魔幻島入場及遊樂設施，不含 Magic Pass 及投幣設施"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Lotte World Adventure (Ticket Box: Wild Gate)"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "* NOT ALLOWED TO ENTER WITHOUT PASSPORT | DSP BENEFITS: Free Universal Pass - Valid for admission to Adventure and Magic Island - Free use of rides (excluding Fantasy Forest, game facilities, coin facilities, etc.) - Free Folk museum entrance (Last admission time: 18:30 on weekdays / 19:00 on weekends and public holidays.) https://adventure.lotteworld.com/museum/main/index.do - Magic Pass not included | Please Note: Last admission 18:00. It is only redeemable at Wild Gate from 10:00-18:00."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "EVERLAND",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。09:30-15:59 於正門外國旅客售票處換票，16:00 至閉園於綜合諮詢處換票；冬季部分戶外設施可能關閉"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "EVERLAND"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "※ Please exchange your ticket at the booth below based on your visit time. | - 09:30–15:59: at the Main Gate Foreign Tourist Booth (operated by Trip.com) | - 16:00 to closing: General Information Center | Some outdoor attractions and other facilities may be temporarily closed during the winter season (December to March) for safety reasons. | This benefit is available only to 72h Pass, 120h Pass, and Pick 3 Theme Park Pass holders."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SeoulLand",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次。僅包含展望台門票，不含纜車"
        },
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "N Seoul Tower"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "DSP BENEFITS: Free(Observatory) ※ Discover Seoul Pass users can visit the Observatory Tower for free ONLY ONCE. The cable car ride is not included in the benefit. Thank you for your understanding."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sea Life Coex, Seoul Aquarium",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "quote": "DSP BENEFITS: 1. Free facility: SEA LIFE COEX, Seoul Aquarium 2. Benefits: 10% discount on Gift shop for Discover Seoul Pass holders"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Aquaplanet Ilsan",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "text": "每項設施限免費入場一次。該設施僅於冬季營運，2026年3月起暫停開放，預計於2026年12月18日重新開放"
        },
        {
          "kind": "once_per_pass"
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
      "mode": "full",
      "nameInTerms": "Daejeon O-World",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "other",
          "text": "每項設施限免費入場一次。遊船等劃位設施無法提前預約，需當日於現場確認座位狀況，客滿時可能無法搭乘"
        },
        {
          "kind": "once_per_pass"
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
          "kind": "other",
          "text": "每項設施限免費入場一次。遊船等劃位設施無法提前預約，需當日於現場確認座位狀況，客滿時可能無法搭乘"
        },
        {
          "kind": "once_per_pass"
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費使用一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費使用一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費使用一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "text": "每項設施限免費入場一次。因2026年賽季結束，自2026年11月22日至2027年3月（暫定）暫停服務"
        },
        {
          "kind": "once_per_pass"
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
      "mode": "full",
      "nameInTerms": "Mokdong Icerink",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
          "text": "每項設施限免費搭乘一次。因冬季關閉，自2026年11月16日至2027年3月暫停開放"
        },
        {
          "kind": "once_per_pass"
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
      "mode": "full",
      "nameInTerms": "AREX (Airport Railroad Express)",
      "conditions": [
        {
          "kind": "other",
          "text": "限單程搭乘 1 次。領取 AREX 代碼即會立即啟動通票效期"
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
          "quote": "With the All-Inclusive Pass, you can use the Airport Railroad Express (AREX) and the Airport Bus (K Limousine: 67XX buses) once each for a one-way trip, and the City Tour Bus for a one-day course ticket."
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
          "text": "限單程搭乘 1 次（67XX 路線）"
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
          "quote": "With the All-Inclusive Pass, you can use the Airport Railroad Express (AREX) and the Airport Bus (K Limousine: 67XX buses) once each for a one-way trip, and the City Tour Bus for a one-day course ticket."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Seoul City Tour Bus (Tiger Bus)",
      "conditions": [
        {
          "kind": "other",
          "text": "限使用一日券 1 次，白天與夜間路線僅能二選一"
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
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each. * Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Seoul City Tour Bus (Yellow Balloon)",
      "conditions": [
        {
          "kind": "other",
          "text": "限使用一日券 1 次，白天與夜間路線僅能二選一"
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
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each. * Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ttareungi (Seoul Bike)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每項設施限免費使用一次"
        },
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
          "kind": "reservation_required",
          "note": "每項設施限免費搭乘一次"
        },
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
          "text": "免費贈送 5 日（120小時）無限流量 eSIM。下載或使用 eSIM 不會啟動通票效期，但一旦使用 eSIM 則全票不可退款"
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
          "quote": "Beginning July 1, 2026, all customers who purchase a Discover Seoul Pass will receive a free 5-day (120-hour) eSIM. ※ Downloading or using the eSIM does not activate the Discover Seoul Pass."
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
          "kind": "reservation_required",
          "note": "每項設施限免費入場一次"
        },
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
        "text": "提供 120+ 至 155 項專屬設施與體驗折扣優惠券"
      },
      "note": "部分優惠券可能需依各設施規定另行預約",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Discount Coupons — 120+ Exclusive Discounts"
        },
        {
          "sourceId": "dsp_home",
          "quote": "Discount 155"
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
      "other": "僅限外國籍觀光客及居住海外之人士（持有外國永久居留權或外國籍的海外韓僑）使用；居住在韓國的韓國籍人士不得使用，即使由外籍人士陪同亦會被拒絕入場。"
    },
    "paymentMethods": [
      "cash",
      "credit_card",
      "mobile_pay"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "完全未使用之通票可於購買日起 30 天內申請全額退款。若單筆訂單購買多張通票，無法辦理部分退款，必須全數未使用才能全額退款。若已使用 eSIM 福利，即使通票尚未啟用亦無法退款。透過第三方平台購買者依該平台退款規定辦理。",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Refund policy | Unused passes are eligible for a full refund within 30 days from the date of purchase. | Refunds for purchases made via third-party vendors are subject to the seller's own refund policy."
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
    "note": "實體卡通票（Card Pass）可充當交通卡與預付卡，需自行儲值後搭乘地鐵與市區公車；儲值或使用交通卡／預付卡功能不會啟動通票效期。持實體卡者必須攜帶實體卡現場感應，不可僅出示手機 App 或照片。",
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
        "quote": "Card Pass holders must carry the actual pass to use free benefits."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Discover Seoul Pass official website",
      "url": "https://www.discoverseoulpass.com/app/pass?product=72h",
      "obtain": "digital",
      "note": "僅接受信用卡及行動支付（微信支付、支付寶、Alipay+ 等）。可購買手機版（Mobile Pass）或線上購買實體卡（Card Pass）後至指定線下地點取卡",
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
      "note": "僅接受信用卡及行動支付",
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
      "name": "Incheon Airport Terminals 1 and 2 (bookstores and CU convenience stores)",
      "obtain": "physical",
      "note": "僅收現金",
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
      "note": "接受信用卡與現金付款",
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
    },
    {
      "kind": "authorized_agent",
      "name": "third-party vendors",
      "note": "退款與使用規定需遵循各平台規範",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Refunds for purchases made via third-party vendors are subject to the seller's own refund policy."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Purchased from another sales platform: Please check the refund policy and procedure of the platform where the pass was purchased."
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
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。70 多個合作設施各免費一次，第一次使用起 120 小時；限外國旅客。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T06:18:14.302Z",
    "method": "autocheck+ai_verify"
  }
});
