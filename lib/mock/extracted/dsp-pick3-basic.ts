import { PassSchema, type Pass } from "../../types/schema";

/**
 * Discover Seoul Pass Pick 3 Basic：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish dsp_pick3_basic 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-dsp_pick3_basic-2026-12-08T20-23-31；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 拿掉：Seoul Hiking Tourism Center (Bugaksan)｜任選 3
 *   - 拿掉：Seoul Hiking Tourism Center (Gwanaksan)｜任選 3
 *   - 拿掉：Seoul Hiking Tourism Center (Bukhansan)｜任選 3
 *   - 拿掉：SKTelecom eSIM｜任選 3｜提供5日（120小時）無限數據流量 eSIM；下載或使用 e
 *   - 8 條營業資訊（公休、換票處等）改成提醒（pipeline 設定，原文一字不差才換）
 *   - 71 個設施補上每處限一次（官網：One admission per attraction）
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
          "kind": "reservation_required",
          "note": "最後入場時間為閉館前1小時；每週二公休"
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
          "quote": "Please Note: Last admission 1 hour before closing (Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction.)\nClosed: Every Tuesday"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Changdeokgung Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "須於換票處（exchange ticket office）兌換門票，非一般售票處；使用實體卡時注意勿以 T-money 感應扣款；每週一公休"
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
          "quote": "Please Note: Present your Discover Seoul Pass at the ticket booth and receive an admission ticket to visit the attraction.(Make sure not to pay with T-money when using your Card Pass.) You can claim the ticket with a DSP at the exchaneg ticket office, not at the ticket sales office.\nClosed: Every Monday"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Deoksugung Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每週一公休"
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
          "quote": "[view/2] Deoksugung Palace — Free / History\nDSP BENEFITS: Free admission\nClosed: Every Monday"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Changgyeonggung Palace",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每週一公休"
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
          "quote": "[view/3] Changgyeonggung Palace — Free / History\nDSP BENEFITS: Free admission\nClosed: Every Monday"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Jongmyo Shrine",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "最後入場時間為閉館前1小時；訪客必須參加導覽（英文導覽時間：10:00、12:00、14:00、16:00），僅週末、公休日及每月最後一個週三開放自由參觀；每週二公休"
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
          "quote": "Please Note: - Last admission 1 hour before closing.(Present your Discover Seoul Pass at the ticket booth and receive an admission pass to visit the attraction.)- Visitors must join a guided tour.- English tours: 10:00, 12:00, 14:00, 16:00 - Self-guided visits available on Weekend, Holidays and the last Wednesday of the month.\nClosed: Every Tuesday"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seodaemun Prison History Hall",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "每週一公休"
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
          "quote": "[view/14] Seodaemun Prison History Hall — Free / History\nDSP BENEFITS: Free\nClosed: Every Monday"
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
          "kind": "reservation_required",
          "note": "請至溫室／主題花園售票處兌換門票；每週一公休"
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
          "quote": "DSP BENEFITS: Free admission\nPlease Note: Exchange tickets at the ticket box of Greenhouse/Theme Garden\nClosed: Every Monday"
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
          "kind": "reservation_required",
          "note": "僅限觀景台免費入場一次，不包含纜車搭乘"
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
        },
        {
          "sourceId": "dsp_spots",
          "quote": "[view/37] Sea Life Coex, Seoul Aquarium — Free / Entertainment\nDSP BENEFITS: 1. Free facility: SEA LIFE COEX, Seoul Aquarium 2. Benefits: 10% discount on Gift shop for Discover Seoul Pass holders"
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
          "kind": "other",
          "text": "暫停開放期間：2026年3月起（預計於2026年12月18日重新開放；僅於冬季開放營運）"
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
          "quote": "● Seoul Plaza Ice Skating Rink (Free) - Closure period: From March 2026 (scheduled to reopen on Friday, December 18, 2026) - Reason: Open only during the winter season; further operating details will be announced later"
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
      "mode": "quota",
      "quota": 3,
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
          "kind": "other",
          "text": "暫停開放期間：2026年11月22日至2027年3月（暫定，2026賽季已結束，預計於2027賽季開始時恢復服務）"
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
          "quote": "● Seoul E-Land FC (Free) - Closure period: November 22, 2026 – March 2027 (tentative) - Reason: The 2026 season has ended. The service is expected to resume when the 2027 season begins. Further details will be announced later."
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
          "kind": "other",
          "text": "暫停開放期間：2026年11月16日至2027年3月（冬季暫停營運，確切重新開放日期待公布）"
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
          "quote": "● Some Sevit Tubester (Free) - Closure period: November 16, 2026 (Mon) – March 2027 (exact reopening date to be announced) - Reason: Winter closure"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "AREX (Airport Railroad Express)",
      "conditions": [
        {
          "kind": "other",
          "text": "限單程使用1次；若選擇此項目，在 App 取得兌換代碼當下即會開通票券"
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
          "quote": "For the Pick 3 Pass, transportation benefits are available only if they are selected as one of your benefits. Please select your desired transportation benefit on the Discover Seoul Pass app and follow the instructions provided."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For Airport Railroad (AREX), the pass is activated as soon as you receive a code, even if you do not board the train."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "K Limousine (Airport Bus)",
      "conditions": [
        {
          "kind": "other",
          "text": "限單程使用1次（67XX 路線）；使用時即會開通票券"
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
          "quote": "For the Pick 3 Pass, transportation benefits are available only if they are selected as one of your benefits. Please select your desired transportation benefit on the Discover Seoul Pass app and follow the instructions provided."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "#When the pass is activated: 1. Using the QR code for entry at an attraction 2. Receiving an AREX code 3. Using the Airport Bus (K-Limousine)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul City Tour Bus (Tiger Bus)",
      "conditions": [
        {
          "kind": "other",
          "text": "限一日路線票1張，日間或夜間路線僅能擇一搭乘"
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
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each.\n* Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 3,
      "nameInTerms": "Seoul City Tour Bus (Yellow Balloon)",
      "conditions": [
        {
          "kind": "other",
          "text": "限一日路線票1張，日間或夜間路線僅能擇一搭乘"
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
          "quote": "The city tour buses available with the Discover Seoul Pass are the Tiger Bus and the Yellow Balloon City Bus. You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each.\n* Please note that you cannot use both the daytime and nighttime courses of the same city tour bus, so be sure to choose only one course."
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
          "kind": "other",
          "text": "暫停開放期間：2026年9月1日起至另行通知（因博物館內部因素暫停使用 DSP）"
        },
        {
          "kind": "once_per_pass"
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
        "text": "提供 120+ 至 155 處合作設施與商店之專屬折扣優惠券"
      },
      "note": "部分優惠券可能依設施規定須事先預約",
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
      "other": "僅限外國籍觀光客及居住於海外人士（持有外國永久居留權或外國國籍之韓僑）使用；居住於韓國境內的韓國籍人士不得使用，即使有外國人陪同亦會被拒絕入場"
    },
    "paymentMethods": [
      "cash",
      "credit_card",
      "mobile_pay"
    ],
    "refund": {
      "kind": "refundable",
      "note": "購買日起30天內且完全未使用任何設施與免費福利方可申請全額退款。一旦使用任何設施、免費福利或 eSIM，即無法退款。單筆訂單購買多張票券無法部分退款，須全部未使用才能辦理。於第三方平台購買者依該平台規定辦理。",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Unused passes are eligible for a full refund within 30 days from the date of purchase.\nRefunds for purchases made via third-party vendors are subject to the seller's own refund policy."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Refunds can be requested within 30 days of purchase through “More → My Order → Refund” in the app, provided that no attractions or free benefits have been used."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "※ “Unused” means that no attractions or free benefits have been used.\n※ If multiple passes were purchased in a single order or payment through an official sales channel, partial refunds are not available. A full refund is only possible if all passes and free benefits remain unused.\n※ Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
        }
      ]
    },
    "note": "Pick 3 Basic 票券（包含手機版與實體卡）必須在 Discover Seoul Pass App 內完成註冊，並事先於 App 中選取欲前往的3個設施以產生專屬入場 QR Code，無法直接以實體卡進入。一經於任何設施入場或兌換使用後，即無法再變更已選取的設施。免費設施不提供事先預約或劃位服務，郵輪等有場次或席次限制之設施需於當天現場確認。",
    "evidence": [
      {
        "sourceId": "dsp_faq",
        "quote": "Korean nationals can purchase the Discover Seoul Pass only as a gift for a foreign friend.\nThe Discover Seoul Pass is intended for foreign tourists and people residing overseas.\nKorean nationals residing in Korea are not eligible to use the pass.\nIf a Korean national residing in Korea uses the pass to visit attractions, admission will be denied regardless of whether they are accompanied by a foreign national.\n※ Koreans residing overseas who hold permanent resident status in another country or foreign citizenship are eligible to use the pass."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "As of September 14, 2026, the range of payment options available on the official Discover Seoul Pass website and app has expanded.\nYou can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+.\nWhen paying by credit card, please select a payment method based on the country where your card was issued.\n• Cards issued outside Korea: Select “Overseas Card”\n※ Accepted card brands under “Overseas Card”: Visa, Mastercard, JCB, Diners Club, and American Express (AMEX)\n• Cards issued in Korea: Select “Korean Card”"
      },
      {
        "sourceId": "dsp_faq",
        "quote": "At bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2, only cash payments are accepted.\nAt the Myeong-dong Tourist Information Center, both card and cash payments are available.\nOnly card payments are accepted at other offline sales points such as city tourist information centers. Card payments are also the only option on the official Discover Seoul Pass website and app."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "Advance reservations and advance seat or time-slot selections are not available for free partner attractions.\nFor facilities with designated seats or time slots, such as cruises, you must check availability on-site on the day of your visit."
      },
      {
        "sourceId": "dsp_pick3",
        "quote": "Both mobile passes and physical card passes must be registered in the Discover Seoul Pass app.\nAfter registering your pass, select the attractions you wish to visit in advance. A QR code will then be generated in the app and can be used for admission at participating attractions."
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
      "note": "僅接受信用卡與行動支付（WeChat Pay、Alipay、Alipay+）。實體卡可線上購買後至指定線下地點取卡；手機版無須取卡即可使用。",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Card Pass: Doubles as a transit & prepaid card. Use on subways and city buses after topping up. Ideal for travelers who prefer a physical card. Buy online for pickup or purchase directly at designated offline locations.\nMobile Pass: Free 5-day unlimited-data eSIM. Track coupons and remaining pass time in the app. Use it as soon as you arrive—no pickup required."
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
      "note": "僅接受信用卡與行動支付（WeChat Pay、Alipay、Alipay+）。",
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
      "name": "bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2",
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
      "note": "接受信用卡與現金支付；亦可辦理官網購買之未使用實體卡退款",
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
      "name": "city tourist information centers",
      "obtain": "physical",
      "note": "僅收信用卡",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Only card payments are accepted at other offline sales points such as city tourist information centers."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Seoul Tourism Plaza Tourist Information Center",
      "note": "可辦理官網購買之未使用實體卡退款",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Within 30 days of purchase, please bring your unused Card Pass and purchase voucher to the Myeongdong Tourist Information Center or Seoul Tourism Plaza Tourist Information Center to request a refund."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "third-party vendors",
      "note": "退款須遵守該販售平台之退款政策",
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
    },
    {
      "id": "dsp_pick3",
      "tier": "terms",
      "name": "Pick 3 Pass Update 公告（官網，2026-09-14）",
      "url": "https://www.discoverseoulpass.com/app/cs/index/notice/view/194",
      "fetched_at": "2026-12-08T20:00:00Z",
      "source_updated_at": "2026-09-14T00:00:00.000Z"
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
    "checkedAt": "2026-12-09T06:18:14.303Z",
    "method": "autocheck+ai_verify"
  }
});
