import { PassSchema, type Pass } from "../../types/schema";

/**
 * Tokyo Museum Grutto Pass 2026：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_grutto 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_grutto-2026-12-09T19-26-48；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const TOKYO_GRUTTO: Pass = PassSchema.parse({
  "id": "pass_ATT_TYO_GRUTTO",
  "name": "2 個月",
  "category": "attraction",
  "price": 2500,
  "validity": {
    "type": "consecutive_days",
    "days": 59,
    "lastDate": "2027-03-31"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "SHITAMACHI MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "SHITAMACHI MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sogakudo of the Former Tokyo Music School",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Sogakudo of the Former Tokyo Music School"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "TOKYO METROPOLITAN ART MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場，但可用的展覽依展覽而定，要先看設施官網；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "TOKYO METROPOLITAN"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ueno Zoological Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Ueno Zoological Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kyu-Iwasaki-tei Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：開放時間內入園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kyu-Iwasaki-tei Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "ASAKURA Museum of Sculpture, Taito",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "ASAKURA Museum of"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "CALLIGRAPHY MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "CALLIGRAPHY MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ichiyo Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Ichiyo Memorial Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sekido Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Sekido Museum of Art"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mori Ogai Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽（常設展 ¥300，特展依展覽而定）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mori Ogai Memorial Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mukojima-Hyakkaen Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mukojima-Hyakkaen Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Musée Hamaguchi Yozo: Yamasa Collection",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Musée Hamaguchi Yozo: Yamasa Collection"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "National Film Archive of Japan",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展（不含電影放映）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "National Film Archive of"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Koishikawa Korakuen Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：開放時間內入園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Koishikawa Korakuen"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Baseball Hall of Fame and Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The Baseball Hall of Fame and"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Printing Museum, Tokyo",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Printing Museum, Tokyo"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "JCII Camera Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "JCII Camera Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Showa-kan/ National Showa Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Showa-kan/ National Showa"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SCIENCE MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "SCIENCE MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Panasonic Shiodome Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展與 Rouault Gallery，票價依展覽而定；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Panasonic Shiodome Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "OCHA CULTURE CREATION MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "CREATION MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hama-rikyu Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：開放時間內入園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Hama-rikyu Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kyu-Shiba-rikyu Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：開放時間內入園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kyu-Shiba-rikyu Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "WHAT MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展，票價依展覽而定；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "WHAT MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Okura Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Okura Museum of Art"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kikuchi Kanjitsu Memorial Tomo Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kikuchi Kanjitsu Memorial Tomo Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SEN-OKU HAKUKOKAN MUSEUM TOKYO",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "SEN-OKU HAKUKOKAN"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Shoto Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：特展，票價依展覽而定；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The Shoto Museum of Art"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tokyo Photographic Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：部分展覽，要先看官網哪些展覽可用；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tokyo Photographic Art Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MINATO CITY LOCAL HISTORY MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設、專題與特展（常設展 ¥300，其他依展覽）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "MINATO CITY LOCAL HISTORY MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "TOKYO METROPOLITAN TEIEN ART MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：本館展覽與庭園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "TOKYO METROPOLITAN TEIEN ART MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Meguro Museum of Art, Tokyo",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Meguro Museum of Art, Tokyo"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sato Sakura Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Sato Sakura Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Accessory Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Accessory Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Gotoh Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The Gotoh Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Hasegawa Machiko Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場（也可進長谷川町子紀念館）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The Hasegawa Machiko Art Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Setagaya Literary Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Setagaya Literary Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Setagaya Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Setagaya Art Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Natsume Soseki Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Natsume Soseki Memorial Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Shinjuku Historical Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Shinjuku Historical Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "BUNKA GAKUEN COSTUME MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "BUNKA GAKUEN COSTUME MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "JAPAN OLYMPIC MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "JAPAN OLYMPIC MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Koga Masao Museum of Music",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Koga Masao Museum of Music"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tokyo Opera City Art Gallery",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tokyo Opera City Art Gallery"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "NTT InterCommunication Center [ICC]",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "NTT InterCommunication"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Hayashi Fumiko Memorial Hall",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Hayashi Fumiko Memorial Hall"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chihiro Art Museum Tokyo",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Chihiro Art Museum Tokyo"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kumagai Morikazu Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kumagai Morikazu Museum of Art"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Eisei Bunko Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Eisei Bunko Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Ancient Orient Museum, Tokyo",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The Ancient Orient Museum, Tokyo"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "PAPER MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "PAPER MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Shibusawa Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Shibusawa Memorial Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kyu-Furukawa Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：開放時間內入園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kyu-Furukawa Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Rikugien Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：開放時間內入園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Rikugien Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "TOYO BUNKO MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "TOYO BUNKO MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "TABACCO & SALT MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "TABACCO & SALT MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "THE SUMIDA HOKUSAI MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：只有「Education Room –Discover Hokusai–」；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "THE SUMIDA HOKUSAI MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "EDO-TOKYO MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展（細節看官網）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "EDO-TOKYO MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Basho Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Basho Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kiyosumi Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kiyosumi Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Contemporary Art Tokyo",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：MOT Collection；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Museum of Contemporary Art Tokyo"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fukagawa Edo Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Fukagawa Edo Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nakagawa Funabansho Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設、專題與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Nakagawa Funabansho Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "METRO MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "METRO MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tokyo Sea Life Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tokyo Sea Life Park"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Yumenoshima Tropical Greenhouse Dome",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Yumenoshima Tropical Greenhouse Dome"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Miraikan – The National Museum of Emerging Science and Innovation",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Museum of Emerging Science and Innovation"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kichijoji Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kichijoji Art Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Inokashira Park Zoo",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Inokashira Park Zoo"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mitaka City Gallery of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mitaka City Gallery of Art"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mitaka City Yuzo Yamamoto Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mitaka City Yuzo Yamamoto Memorial Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mitaka City Yoshimura Akira Writing Room",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mitaka City Yoshimura Akira Writing Room"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mushakoji Saneatsu Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mushakoji Saneatsu Memorial Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Jindai Botanical Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Jindai Botanical Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Fuchu Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：收藏展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Fuchu Art Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "FUCHU MUNICIPAL MUSEUM KYODONOMORI",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設、專題與特展，以及天象館（特別投影節目除外）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "FUCHU MUNICIPAL MUSEUM KYODONOMORI"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tamarokuto Science Center",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展，加天象館或球幕劇場擇一（一次）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tamarokuto Science Center"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Edo-Tokyo Open Air Architectural Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Edo-Tokyo Open Air Architectural Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "KODAIRA HIRAKUSHI DENCHU ART MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：全部展覽；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "KODAIRA HIRAKUSHI"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tonogayato Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：開放時間內入園；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tonogayato Gardens"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tamashin Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場，票價依展覽可能不同；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tamashin Art Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tama Zoological Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tama Zoological Park"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "HACHIOJI YUME ART MUSEUM",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "HACHIOJI YUME ART MUSEUM"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tokyo Fuji Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tokyo Fuji Art Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Yoshikawa Eiji Memorial Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Yoshikawa Eiji Memorial Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Machida City Museum of Graphic Arts",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Machida City Museum of Graphic Arts"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SOGO MUSEUM OF ART",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "SOGO MUSEUM OF ART"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Sail Training Ship NIPPON MARU / Yokohama Port Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：帆船日本丸、博物館與常設、專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Sail Training Ship NIPPON MARU / Yokohama Port Museum"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kanagawa Prefectural Museum of Cultural History",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kanagawa Prefectural Museum of Cultural History"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museum of Yokohama Urban History / Yokohama Museum of EurAsian Cultures",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與專題展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "History / Yokohama Museum of EurAsian Cultures"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Yokohama Archives of History",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Yokohama Archives of"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chiba City Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Chiba City Museum of Art"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "The Museum of Modern Art, Saitama",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：專題展，票價依展覽而定（MOMAS Collection 要另付費）；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The Museum of Modern Art, Saitama"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Saitama Prefectural Museum of History and Folklore",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "免費入場：常設、專題與特展；官網提醒也有不在票券範圍內的展覽，去之前要看設施官網"
        }
      ],
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Saitama Prefectural Museum of History and Folklore"
        },
        {
          "sourceId": "grutto",
          "quote": "Remember that the pass can be used once per designated facility."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "The Ueno Royal Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "只有折扣，要補差額；專題展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The Ueno Royal Museum"
        }
      ]
    },
    {
      "nameInTerms": "The National Museum of Western Art",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "只有折扣，要補差額；常設展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The National Museum of"
        }
      ]
    },
    {
      "nameInTerms": "National Museum of Nature and Science",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "只有折扣，要補差額；常設展與專題展折扣（大人或大學生價折 ¥100）",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "National Museum of Nature and Science"
        }
      ]
    },
    {
      "nameInTerms": "Tokyo National Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "只有折扣，要補差額；東博常設展（TNM Collection）折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tokyo National Museum"
        }
      ]
    },
    {
      "nameInTerms": "The University Art Museum, Tokyo University of the Arts",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "只有折扣，要補差額；專題展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The University Art Museum, Tokyo University of the Arts"
        }
      ]
    },
    {
      "nameInTerms": "Mitsui Memorial Museum",
      "offer": {
        "kind": "amount",
        "value": 300
      },
      "note": "只有折扣，要補差額；專題展與特展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mitsui Memorial Museum"
        }
      ]
    },
    {
      "nameInTerms": "SEIKADO BUNKO ART MUSEUM",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "只有折扣，要補差額；專題展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "SEIKADO BUNKO ART"
        }
      ]
    },
    {
      "nameInTerms": "The National Museum of Modern Art, Tokyo",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "只有折扣，要補差額；常設展（不含主題展）折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "The National Museum of"
        }
      ]
    },
    {
      "nameInTerms": "Mori Art Museum",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "只有折扣，要補差額；專題展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Mori Art Museum"
        }
      ]
    },
    {
      "nameInTerms": "Tokyo City View",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "只有折扣，要補差額；入場折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tokyo City View"
        }
      ]
    },
    {
      "nameInTerms": "TOGURI MUSEUM OF ART",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "只有折扣，要補差額；專題展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "TOGURI MUSEUM OF ART"
        }
      ]
    },
    {
      "nameInTerms": "Yamatane Museum of Art",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "只有折扣，要補差額；專題展與特展折扣（現場折 ¥200）",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Yamatane Museum of Art"
        }
      ]
    },
    {
      "nameInTerms": "Tokyo Photographic Art Museum",
      "offer": {
        "kind": "other",
        "text": "專題展折扣，金額同團體折扣"
      },
      "note": "專題展／特展出示票券折扣：免費入場：部分展覽，要先看官網哪些展覽可用",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Tokyo Photographic Art Museum"
        }
      ]
    },
    {
      "nameInTerms": "Matsuoka Museum of Art",
      "offer": {
        "kind": "percent",
        "value": 50
      },
      "note": "只有折扣，要補差額；常設展與專題展折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Matsuoka Museum of Art"
        }
      ]
    },
    {
      "nameInTerms": "Institute for Nature Study National Museum of Nature and Science",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "只有折扣，要補差額；入場折扣",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Institute for Nature Study National Museum of Nature and Science"
        }
      ]
    },
    {
      "nameInTerms": "TOKYO METROPOLITAN TEIEN ART MUSEUM",
      "offer": {
        "kind": "other",
        "text": "專題展折扣，金額同團體折扣"
      },
      "note": "專題展／特展出示票券折扣：免費入場：本館展覽與庭園",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "TOKYO METROPOLITAN TEIEN ART MUSEUM"
        }
      ]
    },
    {
      "nameInTerms": "Setagaya Literary Museum",
      "offer": {
        "kind": "other",
        "text": "專題展折扣，金額同團體折扣"
      },
      "note": "專題展／特展出示票券折扣：免費入場：常設展",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Setagaya Literary Museum"
        }
      ]
    },
    {
      "nameInTerms": "Setagaya Art Museum",
      "offer": {
        "kind": "other",
        "text": "專題展折扣，金額同團體折扣"
      },
      "note": "專題展／特展出示票券折扣：免費入場：常設展",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Setagaya Art Museum"
        }
      ]
    },
    {
      "nameInTerms": "THE SUMIDA HOKUSAI MUSEUM",
      "offer": {
        "kind": "other",
        "text": "專題展 8 折"
      },
      "note": "專題展／特展出示票券折扣：免費入場：只有「Education Room –Discover Hokusai–」",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "THE SUMIDA HOKUSAI MUSEUM"
        }
      ]
    },
    {
      "nameInTerms": "EDO-TOKYO MUSEUM",
      "offer": {
        "kind": "other",
        "text": "特展 8 折"
      },
      "note": "專題展／特展出示票券折扣：免費入場：常設展（細節看官網）",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "EDO-TOKYO MUSEUM"
        }
      ]
    },
    {
      "nameInTerms": "Museum of Contemporary Art Tokyo",
      "offer": {
        "kind": "other",
        "text": "專題展折扣，金額同團體折扣"
      },
      "note": "專題展／特展出示票券折扣：免費入場：MOT Collection",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Museum of Contemporary Art Tokyo"
        }
      ]
    },
    {
      "nameInTerms": "Kanagawa Prefectural Museum of Cultural History",
      "offer": {
        "kind": "other",
        "text": "特展折扣，金額同團體折扣"
      },
      "note": "專題展／特展出示票券折扣：免費入場：常設展",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Kanagawa Prefectural Museum of Cultural History"
        }
      ]
    },
    {
      "nameInTerms": "Chiba City Museum of Art",
      "offer": {
        "kind": "percent",
        "value": 50
      },
      "note": "專題展／特展出示票券折扣：免費入場：常設展",
      "evidence": [
        {
          "sourceId": "gruttofree",
          "quote": "Chiba City Museum of Art"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "107 處設施（清單來自官網 PDF「Participating Facilities & Fees」）裡 94 處有免費入場（含 9 處同時有專題展折扣），14 處只有折扣；每處限用一次。免費的只限表上寫的那部分展覽，官網提醒也有不在票券範圍的展覽。有些設施「票價依展覽而定」，免費額度不一定等於 PDF 上的金額。販售期間 2026-04-01～2027-01-31，線上購買到 2027-03-31；效期是第一次使用起 2 個月，最晚 2027-03-31。可買電子票（QR 碼）或實體卡。",
    "evidence": [
      {
        "sourceId": "grutto",
        "quote": "Remember that the pass can be used once per designated facility."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Grutto Pass 2026 online purchase",
      "obtain": "digital",
      "note": "電子票（建議智慧型手機使用者）或 Grutto Pass Card",
      "evidence": [
        {
          "sourceId": "grutto",
          "quote": "Grutto Pass 2026 can be purchased online at any time in addition to facility sales counters."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "facility sales counters",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "grutto",
          "quote": "Grutto Pass 2026 can be purchased online at any time in addition to facility sales counters."
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "KKDAY JAPAN Inc.",
      "note": "原文只提到有人透過 KKday 網站買，客服聯絡方式；沒寫價格或取票方式",
      "evidence": [
        {
          "sourceId": "grutto",
          "quote": "Contact information for customers who purchased the “Grutto Pass” through KKDay website."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tokyo Museum Grutto Pass 2026",
    "source_url": "https://www.rekibun.or.jp/en/grutto/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "grutto",
      "tier": "terms",
      "name": "Tokyo Museum Grutto Pass 2026",
      "url": "https://www.rekibun.or.jp/en/grutto/",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "gruttofree",
      "tier": "terms",
      "name": "Grutto Pass 2026 Participating Facilities & Fees（免費與折扣設施清單）",
      "url": "https://www.rekibun.or.jp/pdf/grutto/free-discounted_%20Admission_2026_en.pdf",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Tokyo Museum Grutto Pass 2026",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。東京都內外 94 處博物館、美術館、動物園、庭園各免費一次，另 14 處打折；第一次使用起 2 個月，最晚 2027-03-31。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:15.750Z",
    "method": "autocheck+session_read"
  }
});
