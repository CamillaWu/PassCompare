import { PassSchema, type Pass } from "../../types/schema";

/**
 * SUNQ PASS 南部九州 3 日（數位券）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nk_sunq_south_3 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nk_sunq_south_3-2026-12-11T13-20-17；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：（不限）｜巴士｜車站清單 3 站（不完整）：熊本、宮崎、鹿兒島｜沒寫清楚：原文只寫「熊本、宮崎
 *   - 標不確定：業者：（不限）｜渡輪｜車站清單 3 站（不完整）：熊本、宮崎、鹿兒島｜沒寫清楚：只寫「輪船（1航線）
 */
export const SUNQ_SOUTH_3: Pass = PassSchema.parse({
  "id": "pass_TRN_KYU_SUNQS3",
  "name": "南部九州 3 日（數位）",
  "category": "transport",
  "price": 8500,
  "validity": {
    "type": "flexible_days",
    "days": 3,
    "withinDays": 5
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "熊本"
            },
            {
              "nameInTerms": "宮崎"
            },
            {
              "nameInTerms": "鹿兒島"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「熊本、宮崎、鹿兒島3縣的高速巴士、市內路線巴士」，沒列業者與路線（SUNQ 約 46 家業者）；可用區域頁與票種地圖是圖片，沒存。",
        "evidence": [
          {
            "sourceId": "lt",
            "quote": "熊本、宮崎、鹿兒島3縣的高速巴士、市內路線巴士、輪船（1航線）的超值通票！"
          }
        ]
      },
      {
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "熊本"
            },
            {
              "nameInTerms": "宮崎"
            },
            {
              "nameInTerms": "鹿兒島"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "只寫「輪船（1航線）」，沒寫是哪一條；SUNQ 英文頁提到的是合作業者的部分渡輪（例如到櫻島的船）。",
        "evidence": [
          {
            "sourceId": "lt",
            "quote": "熊本、宮崎、鹿兒島3縣的高速巴士、市內路線巴士、輪船（1航線）的超值通票！"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "福岡～鹿兒島線（夜行巴士）",
        "kind": "not_covered",
        "note": "福岡～鹿兒島的夜行高速巴士不能用",
        "evidence": [
          {
            "sourceId": "lt",
            "quote": "※福岡～長門湯本溫泉線及福岡～鹿兒島線（夜行巴士）不適用於本票券。"
          }
        ]
      },
      {
        "nameInTerms": "Kumamoto - Oita Route and Kyushu Odan Buses",
        "kind": "not_covered",
        "note": "經過阿蘇站前、黑川溫泉的熊本～大分線與九州橫斷巴士，即使只搭熊本縣內那一段也不能用南部九州票",
        "evidence": [
          {
            "sourceId": "sunq",
            "quote": "*Kumamoto - Oita Route and Kyushu Odan Buses that pass through \"Aso Ekimae (Kumamoto)\" and \"Kurokawa Onsen (Kumamoto)\" cannot be used with the Southern Kyushu Pass, even if they are used on the Kumamoto Prefecture section."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 3
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "未使用、購買後 3 個月內可取消，每張手續費 ¥110；電子票一經使用，剩餘天數也不能退款；運行中斷、誤點不退款也不延長效期",
      "evidence": [
        {
          "sourceId": "lt",
          "quote": "未使用且處於自購買日起3個月內的票券可取消。"
        },
        {
          "sourceId": "lt",
          "quote": "電子車票一經使用，即使仍有剩餘天數的車票尚未使用，所有車票皆無法退款，敬請注意。"
        }
      ]
    },
    "note": "讀的是數位券（手機電子票）；成人、兒童同價 ¥8,500（頁面價格欄寫「成人/兒童」）。數位券是第一次按「使用」起 5 天內任選 3 天；官網說紙本票是連續 3 天（價格沒在這頁）。一天的算法是凌晨 3:00 到隔天 2:59。一次買 2 人份以上只發一份電子票，全員要一起行動；開始使用與出示車票畫面都要連網；部分高速巴士要先預約座位，上車前 30 分鐘到窗口。購買頁價格在選方案後才顯示。",
    "evidence": [
      {
        "sourceId": "lt",
        "quote": "一次購買2人份以上車票時，亦僅會發行一份電子票，代表者點擊「使用」鈕後即一次啟用所有人數份的車票，恕不可分配使用。"
      },
      {
        "sourceId": "sunq",
        "quote": "(2) Regarding SUNQ Pass, one day is counted from 3 am to 2:59 am the next day."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "LINKTIVITY 線上訂購（SUNQ PASS 行動電子票）",
      "obtain": "digital",
      "note": "SUNQ 官網『如何購買』連到的訂購網站，是西鐵經營的訂購系統；訂購後 Email 寄電子票",
      "evidence": [
        {
          "sourceId": "lt",
          "quote": "【行動電子票】SUNQ PASS 九州+下關巴士周遊券（可搭乘部分遊船）"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "designated travel agencies or at bus operator offices in Kyushu's seven prefectures and Shimonoseki",
      "obtain": "physical",
      "note": "紙本票的購買處（這張讀的是數位券）",
      "evidence": [
        {
          "sourceId": "sunq",
          "quote": "Paper tickets can be purchased at designated travel agencies or at bus operator offices in Kyushu’s seven prefectures and Shimonoseki, Japan."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "About SUNQ PASS｜SUNQ PASS Official(EN)",
    "source_url": "https://www.sunqpass.jp/en/about/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "sunq",
      "tier": "terms",
      "name": "About SUNQ PASS｜SUNQ PASS Official(EN)",
      "url": "https://www.sunqpass.jp/en/about/",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "lt",
      "tier": "official_other",
      "name": "【行動電子票】SUNQ PASS 九州+下關巴士周遊券（LINKTIVITY 購買頁）",
      "url": "https://ars-nishitetsu.linktivity.jp/activity/zt/LINKTIVITY-0CYYT/?affiliateId=web-official-tc",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "SUNQ PASS",
  "applicableArea": {
    "cities": [
      "熊本",
      "阿蘇"
    ],
    "region": "南九州"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。南九州高速巴士與路線巴士連續 3 天無限搭（數位券）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:20:22.470Z",
    "method": "autocheck+session_read"
  }
});
