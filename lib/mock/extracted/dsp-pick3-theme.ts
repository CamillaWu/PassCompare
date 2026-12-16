import { PassSchema, type Pass } from "../../types/schema";

/**
 * Discover Seoul Pass Pick 3 Theme Park：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish dsp_pick3_theme 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-dsp_pick3_theme-2026-12-15T17-38-03；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。

 */
export const DSP_PICK3_THEME: Pass = PassSchema.parse({
  "id": "pass_ATT_SEL_DSPP3T",
  "name": "Pick 3 主題樂園",
  "category": "attraction",
  "price": 70000,
  "validity": {
    "type": "calendar_days",
    "days": 5
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "主題樂園",
      "nameInTerms": "Lotte World Adventure (Ticket Box: Wild Gate)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須出示護照才能入場；只能在 Wild Gate 於 10:00–18:00 兌換，最後入場 18:00。免費內容為 Adventure 與 Magic Island 入場、遊樂設施（不含 Fantasy Forest、遊戲設施、投幣設施等）及民俗博物館；不含 Magic Pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Lotte World Adventure (Ticket Box: Wild Gate)"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "NOT ALLOWED TO ENTER WITHOUT PASSPORT"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Magic Pass not included"
        },
        {
          "sourceId": "dsp_pick3",
          "quote": "Choose 1 theme park and any 2 additional participating attractions, excluding theme parks."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "主題樂園",
      "nameInTerms": "EVERLAND",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "依入園時間到指定櫃台換票：09:30–15:59 在正門外國遊客櫃台（Trip.com 營運），16:00 至閉園在綜合服務中心。12 月至 3 月冬季部分戶外設施可能因安全因素暫停。Pick 3 Theme Park 票可使用此項"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "EVERLAND"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "This benefit is available only to 72h Pass, 120h Pass, and Pick 3 Theme Park Pass holders."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "主題樂園",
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
        },
        {
          "sourceId": "dsp_pick3",
          "quote": "Choose one of the following theme parks: Lotte World, Everland, Seoul Land"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Changdeokgung Palace",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要到「兌換票亭」（exchange ticket office）換票，不是售票處；使用卡票時不要用 T-money 付款"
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
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Jongmyo Shrine",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "須跟導覽團參觀；英語導覽 10:00、12:00、14:00、16:00。週末、假日及每月最後一個週三可自由參觀"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Jongmyo Shrine"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "Visitors must join a guided tour."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Seoul Botanic Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要到溫室／主題花園（Greenhouse/Theme Garden）售票處換票"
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "N Seoul Tower",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含觀景台免費入場一次，不含纜車"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "N Seoul Tower"
        },
        {
          "sourceId": "dsp_spots",
          "quote": "The cable car ride is not included in the benefit."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Seoul Plaza Ice Skating Rink",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "目前暫停：2026 年 3 月起關閉，預定 2026-12-18（週五）重新開放；僅冬季營運，後續營運細節將另行公告"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Plaza Ice Skating Rink"
        },
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Plaza Ice Skating Rink (Free) - Closure period: From March 2026 (scheduled to reopen on Friday, December 18, 2026)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Seoul Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "無法預先預約或選位，須當天到現場確認座位／時段；旺季或繁忙日票若提早售完可能無法入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul Cruise"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For facilities with designated seats or time slots, such as cruises, you must check availability on-site on the day of your visit."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "E Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "無法預先預約或選位，須當天到現場確認座位／時段；旺季或繁忙日票若提早售完可能無法入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "E Cruise"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For facilities with designated seats or time slots, such as cruises, you must check availability on-site on the day of your visit."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Seoul E-Land FC",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "目前暫停：2026-11-22 起至 2027 年 3 月（暫定）停止服務，2026 球季已結束，預計 2027 球季開始後恢復，細節另行公告"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul E-Land FC"
        },
        {
          "sourceId": "dsp_free",
          "quote": "Seoul E-Land FC (Free) - Closure period: November 22, 2026 – March 2027 (tentative)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Some Sevit Tubester",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "other",
          "text": "目前暫停：2026-11-16（週一）起冬季休園至 2027 年 3 月，確切重開日期另行公告"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Some Sevit Tubester"
        },
        {
          "sourceId": "dsp_free",
          "quote": "Some Sevit Tubester (Free) - Closure period: November 16, 2026 (Mon) – March 2027 (exact reopening date to be announced)"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "AREX (Airport Railroad Express)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "依全包票規則為單程一次；領取 AREX 代碼即啟用票券，即使沒搭乘。須先在 App 選為三項之一"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "AREX (Airport Railroad Express)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For Airport Railroad (AREX), the pass is activated as soon as you receive a code, even if you do not board the train."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "K Limousine (Airport Bus)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "依全包票規則為 67XX 路線機場巴士單程一次；須先在 App 選為三項之一"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "K Limousine (Airport Bus)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "For the Pick 3 Pass, transportation benefits are available only if they are selected as one of your benefits."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Seoul City Tour Bus (Tiger Bus)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "一日路線券，只能選日間或夜間路線其中一種；須先在 App 選為三項之一"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Tiger Bus)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
      "nameInTerms": "Seoul City Tour Bus (Yellow Balloon)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "一日路線券，只能選日間或夜間路線其中一種；須先在 App 選為三項之一"
        }
      ],
      "evidence": [
        {
          "sourceId": "dsp_free",
          "quote": "Seoul City Tour Bus (Yellow Balloon)"
        },
        {
          "sourceId": "dsp_faq",
          "quote": "You may use each of the two tour buses once, selecting either the daytime or nighttime course offered by each."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
      "quota": 2,
      "quotaGroup": "其他",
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
        "text": "附 120+ 家合作店家／設施的專屬折扣券（購買頁顯示折扣 155 項），內容依各設施頁面而定"
      },
      "note": "折扣券另計，不佔三個免費名額；部分折扣券需另外預約，請看各設施頁面說明",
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
          "quote": "some coupon benefits may require a separate reservation, depending on the facility."
        }
      ]
    }
  ],
  "purchaseNotes": {
    "eligibility": {
      "other": "僅限外國觀光客與居住海外者；居住在韓國的韓國國民不能使用，只能買來送給外國朋友。持有他國永久居留或外國公民身分的海外韓僑可使用"
    },
    "paymentMethods": [
      "credit_card",
      "mobile_pay",
      "cash"
    ],
    "refund": {
      "kind": "refundable",
      "note": "購買後 30 天內、尚未使用任何設施或免費優惠才可全額退款。官網或 App 手機票在 App「More → My Order → Refund」申請，約 5–7 天處理；實體卡需持未使用的卡與購買憑證到明洞或首爾旅遊廣場遊客中心辦理。同一訂單買多張不能部分退款。一旦使用 eSIM，即使票券未啟用也不能退。第三方平台購買依該平台退款規定",
      "evidence": [
        {
          "sourceId": "dsp_home",
          "quote": "Unused passes are eligible for a full refund within 30 days from the date of purchase."
        },
        {
          "sourceId": "dsp_faq",
          "quote": "Once the eSIM benefit has been used, the Discover Seoul Pass cannot be refunded, even if the pass has not been activated."
        }
      ]
    },
    "note": "實體卡與手機票都須先在 Discover Seoul Pass App 註冊，並事先選好三個免費設施，才會產生各設施的 QR 碼；一旦在任何設施使用過，選擇就不能再更改。三項限選 1 個主題樂園（Lotte World、Everland、Seoul Land）加 2 個非主題樂園設施。票券另附 5 日 eSIM 與登山觀光中心裝備租借。信用卡：海外發行的卡選「Overseas Card」（Visa、Mastercard、JCB、Diners Club、AMEX），韓國發行的卡選「Korean Card」；官網與 App 另支援 WeChat Pay、Alipay、Alipay+",
    "evidence": [
      {
        "sourceId": "dsp_faq",
        "quote": "The Discover Seoul Pass is intended for foreign tourists and people residing overseas."
      },
      {
        "sourceId": "dsp_faq",
        "quote": "You can use various mobile payment methods, including WeChat Pay, Alipay, and Alipay+."
      },
      {
        "sourceId": "dsp_pick3",
        "quote": "Both mobile passes and physical card passes must be registered in the Discover Seoul Pass app."
      },
      {
        "sourceId": "dsp_pick3",
        "quote": "Please note: Once your pass has been used at any participating attraction, your attraction selections can no longer be changed."
      },
      {
        "sourceId": "dsp_pick3",
        "quote": "Included Benefits — No Changes: 5-Day eSIM; Free Equipment Rental at Hiking Tourism Centers"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Discover Seoul Pass 官網（discoverseoulpass.com）",
      "url": "https://www.discoverseoulpass.com/",
      "note": "線上只收信用卡與行動支付（不收現金）；實體卡線上購買後需取卡，手機票不需取票",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "Card payments are also the only option on the official Discover Seoul Pass website and app."
        },
        {
          "sourceId": "dsp_home",
          "quote": "Buy online for pickup or purchase directly at designated offline locations."
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "Discover Seoul Pass App",
      "note": "也可在 App 購買；手機票可在 App 查看 QR 碼，抵達後馬上使用",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "What payment methods can I use on the official website or app?"
        },
        {
          "sourceId": "dsp_home",
          "quote": "Use it as soon as you arrive—no pickup required."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Myeong-dong Tourist Information Center",
      "note": "可刷卡或付現金",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At the Myeong-dong Tourist Information Center, both card and cash payments are available."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2",
      "note": "只收現金",
      "evidence": [
        {
          "sourceId": "dsp_faq",
          "quote": "At bookstores and CU convenience stores in Incheon Airport Terminals 1 and 2, only cash payments are accepted."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "city tourist information centers",
      "note": "只收信用卡，不收現金",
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
  "rawTerms": "由 AI 讀官方條款產生（claude-sonnet-5-5），經程式檢查與 AI 核對，每條規則附原文。三個主題樂園選一個＋另外兩個合作設施，第一次使用起 5 天；限外國旅客。",
  "review": {
    "model": "claude-sonnet-5-5",
    "checkedAt": "2026-12-16T06:44:12.391Z",
    "method": "autocheck+ai_verify"
  }
});
