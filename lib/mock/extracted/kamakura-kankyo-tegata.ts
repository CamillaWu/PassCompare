import { PassSchema, type Pass } from "../../types/schema";

/**
 * 鎌倉フリー環境手形：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish km_kankyo_tegata 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-km_kankyo_tegata-2026-12-30T05-00-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：江ノ島電鉄｜鐵路｜車站清單 2 站（不完整）：鎌倉駅、長谷駅｜寫清楚
 *   - 標不確定：業者：京浜急行バス、江ノ電バス｜巴士｜車站清單 2 站（不完整）：鎌倉駅東口、北鎌倉駅｜寫清楚
 *   - 標不確定：業者：京浜急行バス、江ノ電バス｜巴士｜車站清單 2 站（不完整）：鎌倉駅東口、浄明寺｜寫清楚
 *   - 標不確定：業者：京浜急行バス、江ノ電バス｜巴士｜車站清單 2 站（不完整）：鎌倉駅東口、大塔宮｜寫清楚
 *   - 標不確定：業者：京浜急行バス、江ノ電バス｜巴士｜車站清單 2 站（不完整）：鎌倉駅東口、大仏前｜寫清楚
 *   - 標不確定：業者：京浜急行バス、江ノ電バス｜巴士｜車站清單 2 站（不完整）：鎌倉駅東口、名越｜寫清楚
 */
export const KAMAKURA_KANKYO_TEGATA: Pass = PassSchema.parse({
  "id": "pass_TRN_KMK_TEGATA",
  "name": "1 日",
  "category": "transport",
  "price": 900,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "purchase",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "協賛寺社の拝観料割引や縁起物の進呈等",
      "offer": {
        "kind": "other",
        "text": "合作寺社的參拜費折扣、贈送開運小物等"
      },
      "note": "條款沒列出店名與折扣內容，詳見官方的特典利用手冊。",
      "evidence": [
        {
          "sourceId": "tegata",
          "quote": "協賛寺社の拝観料割引や縁起物の進呈等"
        }
      ]
    },
    {
      "nameInTerms": "協賛美術館等の入館料割引や粗品進呈",
      "offer": {
        "kind": "other",
        "text": "合作美術館等的入館費折扣、贈送小禮物"
      },
      "note": "條款沒列出店名與折扣內容，詳見官方的特典利用手冊。",
      "evidence": [
        {
          "sourceId": "tegata",
          "quote": "協賛美術館等の入館料割引や粗品進呈"
        }
      ]
    },
    {
      "nameInTerms": "協賛店の特別サービス",
      "offer": {
        "kind": "other",
        "text": "合作店家的特別優惠"
      },
      "note": "條款沒列出店名與折扣內容，詳見官方的特典利用手冊。",
      "evidence": [
        {
          "sourceId": "tegata",
          "quote": "協賛店の特別サービス"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "江ノ島電鉄"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "鎌倉駅"
            },
            {
              "nameInTerms": "長谷駅"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tegata",
            "quote": "江ノ島電鉄鎌倉駅から長谷駅"
          },
          {
            "sourceId": "tegata",
            "quote": "指定区間を運行する江ノ電が1日自由に乗り降りできる"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "京浜急行バス"
          },
          {
            "nameInTerms": "江ノ電バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "鎌倉駅東口"
            },
            {
              "nameInTerms": "北鎌倉駅"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tegata",
            "quote": "鎌倉駅東口（2番のりば）から北鎌倉駅"
          },
          {
            "sourceId": "tegata",
            "quote": "京浜急行バス、江ノ電バスのどちらのバスもご利用いただけます。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "京浜急行バス"
          },
          {
            "nameInTerms": "江ノ電バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "鎌倉駅東口"
            },
            {
              "nameInTerms": "浄明寺"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tegata",
            "quote": "鎌倉駅東口（4番のりば）から浄明寺"
          },
          {
            "sourceId": "tegata",
            "quote": "京浜急行バス、江ノ電バスのどちらのバスもご利用いただけます。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "京浜急行バス"
          },
          {
            "nameInTerms": "江ノ電バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "鎌倉駅東口"
            },
            {
              "nameInTerms": "大塔宮"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tegata",
            "quote": "鎌倉駅東口（5番のりば）から大塔宮"
          },
          {
            "sourceId": "tegata",
            "quote": "京浜急行バス、江ノ電バスのどちらのバスもご利用いただけます。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "京浜急行バス"
          },
          {
            "nameInTerms": "江ノ電バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "鎌倉駅東口"
            },
            {
              "nameInTerms": "大仏前"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tegata",
            "quote": "鎌倉駅東口（1番のりば、6番のりば）から大仏前"
          },
          {
            "sourceId": "tegata",
            "quote": "京浜急行バス、江ノ電バスのどちらのバスもご利用いただけます。"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "京浜急行バス"
          },
          {
            "nameInTerms": "江ノ電バス"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "鎌倉駅東口"
            },
            {
              "nameInTerms": "名越"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "程式檢查或 AI 核對沒通過：車站清單不完整（只知道部分車站）",
        "evidence": [
          {
            "sourceId": "tegata",
            "quote": "鎌倉駅東口（3番のりば）から名越"
          },
          {
            "sourceId": "tegata",
            "quote": "京浜急行バス、江ノ電バスのどちらのバスもご利用いただけます。"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "paymentMethods": [
      "cash"
    ],
    "refund": {
      "kind": "not_after_activation",
      "note": "購票後，即使交通停駛或設施臨時休園、休館，使用途中也不能退款。條款沒寫未使用時能否退。",
      "evidence": [
        {
          "sourceId": "faq",
          "quote": "チケット購入後は、交通機関の運休や施設の臨時休園・休館等であっても利用途中での払戻しの対応はできません。"
        }
      ]
    },
    "note": "只能在購買當天使用，不預售。1月1日不販售；販售地點的定休日也不販售。沒有團體折扣。",
    "evidence": [
      {
        "sourceId": "faq",
        "quote": "事前発売は行っておりません。"
      },
      {
        "sourceId": "tegata",
        "quote": "1月1日を除く通年"
      },
      {
        "sourceId": "tegata",
        "quote": "（注）販売場所の定休日等は販売していません。"
      },
      {
        "sourceId": "faq",
        "quote": "なお、団体割引はございませんので、予めご承知おきください。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "江ノ島電鉄鎌倉駅",
      "note": "營業時間 7時到17時；只收現金，定休日不販售。",
      "evidence": [
        {
          "sourceId": "tegata",
          "quote": "江ノ島電鉄鎌倉駅"
        },
        {
          "sourceId": "faq",
          "quote": "上記発売場所で現金でお求めください。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "江ノ島電鉄長谷駅",
      "note": "營業時間 7時到17時；只收現金，定休日不販售。",
      "evidence": [
        {
          "sourceId": "tegata",
          "quote": "江ノ島電鉄長谷駅"
        },
        {
          "sourceId": "faq",
          "quote": "上記発売場所で現金でお求めください。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "京浜急行バス 鎌倉営業所",
      "note": "營業時間 9時到17時；只收現金，定休日不販售。",
      "evidence": [
        {
          "sourceId": "tegata",
          "quote": "京浜急行バス"
        },
        {
          "sourceId": "tegata",
          "quote": "鎌倉営業所"
        },
        {
          "sourceId": "faq",
          "quote": "上記発売場所で現金でお求めください。"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "鎌倉駅前案内所",
      "note": "位於 JR 鎌倉駅東口公車總站 4 號乘車處後方。平日 10時到13時、14時到18時（13時到14時休息）；週末假日 9時到14時。只收現金。",
      "evidence": [
        {
          "sourceId": "tegata",
          "quote": "鎌倉駅前案内所"
        },
        {
          "sourceId": "tegata",
          "quote": "JR鎌倉駅東口バスターミナル4番のりば裏"
        },
        {
          "sourceId": "faq",
          "quote": "上記発売場所で現金でお求めください。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "鎌倉フリー環境手形｜鎌倉市",
    "source_url": "https://www.city.kamakura.kanagawa.jp/koutsu/kankyotegata1.html",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "tegata",
      "tier": "terms",
      "name": "鎌倉フリー環境手形｜鎌倉市",
      "url": "https://www.city.kamakura.kanagawa.jp/koutsu/kankyotegata1.html",
      "fetched_at": "2026-12-30T00:00:00Z",
      "source_updated_at": "2026-11-02T00:00:00.000Z"
    },
    {
      "id": "faq",
      "tier": "official_other",
      "name": "よくあるお問い合わせ：鎌倉フリー環境手形（2024 年 2 月版）｜鎌倉市",
      "url": "https://www.city.kamakura.kanagawa.jp/koutsu/documents/tegata_question_v2.pdf",
      "fetched_at": "2026-12-30T00:00:00Z",
      "source_updated_at": "2024-02-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "鎌倉環境手形（鎌倉フリー環境手形）",
  "applicableArea": {
    "cities": [
      "鎌倉"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.6），經程式檢查（尚無 AI 獨立核對），每條規則附原文。江之電鎌倉～長谷，加鎌倉站東口往北鎌倉、淨明寺、大塔宮、大佛前、名越 5 個方向的京急巴士與江之電巴士，購買當天無限搭；往江之島要另付。",
  "review": {
    "model": "claude-session/sonnet-5.6",
    "checkedAt": "2026-12-29T20:42:43.519Z",
    "method": "autocheck+session_read"
  }
});
