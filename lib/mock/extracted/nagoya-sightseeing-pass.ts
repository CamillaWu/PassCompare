import { PassSchema, type Pass } from "../../types/schema";

/**
 * NAGOYA Sightseeing Pass 2 日：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nk_nagoya_sightseeing 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nk_nagoya_sightseeing-2026-12-11T13-20-17；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const NAGOYA_SIGHTSEEING_PASS: Pass = PassSchema.parse({
  "id": "pass_ATT_NGO_NSS2",
  "name": "2 日",
  "category": "attraction",
  "price": 4500,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Nagoya Castle",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[1] Nagoya Castle"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Chubu Electric Power MIRAI TOWER",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含日間的一般展望台入場"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[2] Chubu Electric Power MIRAI TOWER"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        },
        {
          "sourceId": "nss",
          "quote": "*This pass may only be used for regular daytime observation deck admission.*"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Aichi Prefectural Museum of Art",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含常設（收藏）展，特展不含"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[3] Aichi Prefectural Museum of Art"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        },
        {
          "sourceId": "nss",
          "quote": "*This pass is valid for the collection exhibitions only.*"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "FUJI Nagoya Science Museum (Exhibition Rooms Only)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含展示室（館名括號寫 Exhibition Rooms Only），不含天象儀等"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[4] FUJI Nagoya Science Museum (Exhibition Rooms Only)"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nagoya Sword Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[5] Nagoya Sword Museum"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Ōsu Engeijō",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "只含例行的落語（寄席）公演"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[6] Ōsu Engeijō"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        },
        {
          "sourceId": "nss",
          "quote": "*This pass is valid only for regular yose performances.*"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Tokugawa Art Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[7] Tokugawa Art Museum"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Higashiyama Zoo and Botanical Gardens",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[8] Higashiyama Zoo and Botanical Gardens"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Arimatsu-Narumi Shibori Hall",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[9] Arimatsu-Narumi Shibori Hall"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Nagoya Port Aquarium",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[10] Nagoya Port Aquarium"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "SCMAGLEV and Railway Park",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[11] SCMAGLEV and Railway Park"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Noritake Garden (Craft Center / Noritake Museum)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[12] Noritake Garden (Craft Center / Noritake Museum)"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Toyotomi Brothers! Nagoya Nakamura Taiga Drama Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[13] Toyotomi Brothers! Nagoya Nakamura Taiga Drama Museum"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Toyota Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[14] Toyota Museum"
        },
        {
          "sourceId": "nss",
          "quote": "You can enter each of 14 facilities once, including Nagoya Castle, Chubu Electric Power MIRAI TOWER, Nagoya Port Aquarium, Higashiyama Zoo and Botanical Gardens, and the SCMAGLEV and Railway Park"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Nagoya Cochin Ramen Sakae Branch",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Nagoya Cochin Chicken Soba, Soy Sauce, Special Toppings；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[1] Nagoya Cochin Ramen Sakae Branch"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Item] Nagoya Cochin Chicken Soba, Soy Sauce, Special Toppings"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Nagoya Cochin Teppan Sakaba Torishige Chunichi Building Branch",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Chicken Brillant Fillet Cutlet Set with Tender Breast Meat；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[2] Nagoya Cochin Teppan Sakaba Torishige Chunichi Building Branch"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Item] Chicken Brillant Fillet Cutlet Set with Tender Breast Meat"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "SAHARA Indian Restaurant Nagoya Fushimi (Branch No. 2)",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Authentic Biryani Set；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[3] SAHARA Indian Restaurant Nagoya Fushimi (Branch No. 2)"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Offered] Authentic Biryani Set"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Hakoya Sakae Fushimi Branch",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Senbero Set（自選飲料加三道菜）；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[4] Hakoya Sakae Fushimi Branch"
        },
        {
          "sourceId": "nss",
          "quote": "[Available Menu] Senbero Set"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Tenroin Bookstore “Nagoya Tenroin”",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Over-the-Top Tonjiru & Onigiri Set（含飲料）；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[5] Tenroin Bookstore “Nagoya Tenroin”"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Offered] Over-the-Top Tonjiru & Onigiri Set (includes a drink)"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Premium Matsusaka Beef: The Cattle-Driving Journey",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Assorted platter of 3 cuts of Matsusaka beef；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[6] Premium Matsusaka Beef: The Cattle-Driving Journey"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Offered] Assorted platter of 3 cuts of Matsusaka beef"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Yamamotoya Okute Branch",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Miso Nikomi Udon；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[7] Yamamotoya Okute Branch"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Item] Miso Nikomi Udon"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Makotoya Tempaku",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Miso Nikomi Udon with Shrimp and Egg；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[8] Makotoya Tempaku"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Item] Miso Nikomi Udon with Shrimp and Egg"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Meat Mabushi Specialty Shop GONTA",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Seared Right Before Your Eyes! 4-Piece Set of Carefully Selected Lean Wagyu Seared Sushi；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[9] Meat Mabushi Specialty Shop GONTA"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Item] Seared Right Before Your Eyes! 4-Piece Set of Carefully Selected Lean Wagyu Seared Sushi"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Kushikatsu Place Mikushi",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Miso Pork Fillet Cutlet Set Meal 或 10-Piece Kushikatsu Set Meal（二選一，附馬鈴薯沙拉）；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[10] Kushikatsu Place Mikushi"
        },
        {
          "sourceId": "nss",
          "quote": "1. Miso Pork Fillet Cutlet Set Meal (with potato salad)"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Gentle Sweets TOCOTOCO",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Takeout Menu: Tokotoko Plant-Based Set（外帶）；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[11] Gentle Sweets TOCOTOCO"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Offered] Takeout Menu: Tokotoko Plant-Based Set"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "gourmet",
      "nameInTerms": "Miya Kishimen, Jingu Branch",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "指定菜單：Miya Kishimen + Hida Beef Croquette Set；12 家餐廳只能選 1 家用 1 次"
        }
      ],
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "[12] Miya Kishimen, Jingu Branch"
        },
        {
          "sourceId": "nss",
          "quote": "[Menu Offered] Miya Kishimen + Hida Beef Croquette Set"
        },
        {
          "sourceId": "nss",
          "quote": "For dining facilities, the pass may be used only once at one participating restaurant for the designated menu."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Sugi Pharmacy",
      "offer": {
        "kind": "other",
        "text": "免稅購物金額 4%／6%／8% 折扣，或一件高價商品 15% 折扣"
      },
      "note": "指定分店（名古屋市內 16 間）",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "4%, 6%, or 8% discount depending on the tax-free purchase amount, or 15% off one item (applicable to one high-priced item)"
        }
      ]
    },
    {
      "nameInTerms": "Nagoya Sakae Mitsukoshi",
      "offer": {
        "kind": "amount",
        "value": 500
      },
      "note": "結帳總額折 ¥500，限含稅 ¥5,000 以上",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "500 yen off your total bill (valid only on purchases of 5,000 yen or more, tax included)"
        }
      ]
    },
    {
      "nameInTerms": "AEON Mall Nagoya Noritake Garden",
      "offer": {
        "kind": "percent",
        "value": 5
      },
      "note": "整張帳單 5% 折扣",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "5% off the total bill"
        }
      ]
    },
    {
      "nameInTerms": "KOMEHYO",
      "offer": {
        "kind": "amount",
        "value": 3000
      },
      "note": "結帳總額折 ¥3,000，限含稅 ¥100,000 以上",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "¥3,000 off your total purchase amount (limited to purchases of ¥100,000 or more, tax included)"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "電子票（手機 QR 碼）一人一個 QR 碼，免換票；各設施的受理窗口與入場方式不同，使用前要看各設施官網的營業時間、公休日與「對本票不適用的日期」。名古屋市 2026-09 改版（新聞稿）：加了餐飲特惠、設施增到 14 處；Trip.com、KKday 的內容是「依序改成改版後的內容」，購買時要確認。觀光專頁沒寫價格，價格只在市府新聞稿。",
    "evidence": [
      {
        "sourceId": "nss",
        "quote": "※Reception locations and admission procedures vary by facility. Before use, please check each facility’s official website for business hours, closing days, pass blackout dates, and other details."
      },
      {
        "sourceId": "nssprice",
        "quote": "（注）順次リニューアル後の内容に変更となります。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Webket",
      "obtain": "digital",
      "note": "電子票，付款後以 Email 寄 QR 碼；新聞稿寫 2026-09-01 起販售。官網沒寫經營公司",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "⇒Webket"
        },
        {
          "sourceId": "nssprice",
          "quote": "販売サイト（Webket）"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "Trip.com",
      "obtain": "digital",
      "note": "電子票（QR 碼 Email 寄送）",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "⇒Trip.com"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "KKday",
      "obtain": "digital",
      "note": "電子票（QR 碼 Email 寄送）",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "⇒KKday"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Centrair: Central Japan Travel Center",
      "obtain": "physical",
      "note": "紙本票（附 QR 碼）；新聞稿寫紙本票 2026-09-07 起販售",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "⇒ Centrair: Central Japan Travel Center"
        },
        {
          "sourceId": "nssprice",
          "quote": "（注1）紙チケットは令和8年9月7日（月曜日）より販売開始予定です。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Sakae: Oasis 21 i Center",
      "obtain": "physical",
      "note": "紙本票",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "⇒Sakae: Oasis 21 i Center"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Kanayama: Nagoya City Kanayama Tourist Information Center",
      "obtain": "physical",
      "note": "紙本票",
      "evidence": [
        {
          "sourceId": "nss",
          "quote": "⇒Kanayama: Nagoya City Kanayama Tourist Information Center"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "NAGOYA Sightseeing Pass｜Visit Nagoya（機器翻譯的英文頁）",
    "source_url": "https://www.nagoya-info.jp/en/feature/detail/177/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "nss",
      "tier": "terms",
      "name": "NAGOYA Sightseeing Pass｜Visit Nagoya（機器翻譯的英文頁）",
      "url": "https://www.nagoya-info.jp/en/feature/detail/177/",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "nssprice",
      "tier": "official_other",
      "name": "なごやめし付き観光周遊パスを9月1日より販売開始します（新聞稿，價格只寫在這裡）｜名古屋市公式ウェブサイト",
      "url": "https://www.city.nagoya.jp/houdou/3003942/3003947/3005516.html",
      "fetched_at": "2026-12-10T00:00:00Z",
      "source_updated_at": "2026-08-31T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "NAGOYA Sightseeing Pass",
  "applicableArea": {
    "cities": [
      "名古屋"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。名古屋城、MIRAI TOWER、名古屋港水族館、磁浮鐵道館等 14 處各入場一次，12 家餐廳任選 1 家，連續 2 天；不含交通。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:20:20.978Z",
    "method": "autocheck+session_read"
  }
});
