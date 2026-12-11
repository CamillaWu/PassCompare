import { PassSchema, type Pass } from "../../types/schema";

/**
 * Greater Tokyo Pass：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_greater_tokyo 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_greater_tokyo-2026-12-09T19-29-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：京王電鐵株式會社、京成電鐵株式會社、京濱急行電鐵株式會社、相模鐵道株式會社、西武鐵路股份公司、
 */
export const TOKYO_GREATER_TOKYO: Pass = PassSchema.parse({
  "id": "pass_TRN_TYO_GREATER5D",
  "name": "5 日",
  "category": "transport",
  "price": 6500,
  "validity": {
    "type": "consecutive_days",
    "days": 5
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Odakyu"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Odakyu Odawara Line"
            },
            {
              "nameInTerms": "Tama Line"
            },
            {
              "nameInTerms": "Enoshima Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "greater",
            "quote": "Valid for the Odakyu Odawara Line (Shinjuku–Odawara), the Tama Line (Shin-Yurigaoka–Karakida) and the Enoshima Line (Sagami-Ono–Katase-Enoshima)."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Toei Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "gtrosen",
            "quote": "都營巴士 全路線 ※地方自治體的社區巴士、都營巴士以外的其他巴士業者運營的巴士除外"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "京王電鐵株式會社"
          },
          {
            "nameInTerms": "京成電鐵株式會社"
          },
          {
            "nameInTerms": "京濱急行電鐵株式會社"
          },
          {
            "nameInTerms": "相模鐵道株式會社"
          },
          {
            "nameInTerms": "西武鐵路股份公司"
          },
          {
            "nameInTerms": "東急電鐵公司"
          },
          {
            "nameInTerms": "東京地鐵株式會社"
          },
          {
            "nameInTerms": "都營交通"
          },
          {
            "nameInTerms": "東武鐵道株式會社"
          },
          {
            "nameInTerms": "横濱高速鐵路株式會社"
          },
          {
            "nameInTerms": "Transportation Bureau, City of Yokohama"
          },
          {
            "nameInTerms": "Yurikamome Inc."
          }
        ],
        "modes": [
          "rail",
          "tram"
        ],
        "scope": {
          "kind": "map_area",
          "note": "官網列出這 12 家業者（加上小田急共 13 家），但各家可搭哪些路線寫在「適用路線」PDF 地圖，頁面文字沒有；JR、東京單軌電車不能搭"
        },
        "certainty": "unclear",
        "certaintyNote": "業者名單有寫，但每家的路線範圍只在 PDF 地圖裡，文字沒列；成田 SKY ACCESS 線只有部分區間可用",
        "evidence": [
          {
            "sourceId": "gtrosen",
            "quote": "適用運輸機關［電車］ 小田急電鐵株式會社 京王電鐵株式會社 京成電鐵株式會社 京濱急行電鐵株式會社 相模鐵道株式會社 西武鐵路股份公司 東急電鐵公司 東京地鐵株式會社 都營交通 東武鐵道株式會社 横濱高速鐵路株式會社"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Hakone Tozan Line, the Hakone Ropeway and other transportation in the Hakone area",
        "kind": "not_covered",
        "note": "箱根區的交通，以及江之電等江之島鎌倉區交通，要另外買車票或其他票",
        "evidence": [
          {
            "sourceId": "greater",
            "quote": "A separate boarding ticket or Discount Pass is required for the Hakone Tozan Line, the Hakone Ropeway and other transportation in the Hakone area, and for the Enoshima Electric Railway and other transportation in the Enoshima and Kamakura area."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "activationDeadline": {
      "monthsAfterPurchase": 3
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "只有使用前可全額退款，退款手續費依各售票端點而異；使用後任何理由都不能退",
      "evidence": [
        {
          "sourceId": "gtp",
          "quote": "僅限使用前可全額退款。退款手續費依各售票端點而異。"
        }
      ]
    },
    "note": "兒童價適用 6～11 歲。只賣數位票（手機畫面「利用中」出示給站務員、車掌或司機），搭鐵路不能走自動驗票閘門。一天是凌晨 3:00 到隔天 2:59；若在 0:00～2:59 開始用，當天只算 1 天、之後剩 4 天。一次最多買 8 人份、同一批人要同時上車。",
    "evidence": [
      {
        "sourceId": "gtp",
        "quote": "僅訪日遊客可購買本車票。使用時，請務必隨身攜帶護照。"
      },
      {
        "sourceId": "gtp",
        "quote": "憑證有效期間（可使用開始期間）為自購票日起3個月內有效。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Buy Ticket Online",
      "obtain": "digital",
      "deviceRestriction": "手機 QR 碼／畫面出示",
      "evidence": [
        {
          "sourceId": "greater",
          "quote": "Access the ticket site from the “Buy Ticket Online” button, and enter the necessary information to make the purchase."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Greater Tokyo Pass｜Odakyu Railway",
    "source_url": "https://odakyu-global.com/passes/greater-tokyo-pass/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "greater",
      "tier": "terms",
      "name": "Greater Tokyo Pass｜Odakyu Railway",
      "url": "https://odakyu-global.com/passes/greater-tokyo-pass/",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "gtp",
      "tier": "terms",
      "name": "Greater Tokyo Pass 購票須知｜官網繁中",
      "url": "https://greater-tokyo-pass.jp/tch/ticket/",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "gtrosen",
      "tier": "terms",
      "name": "Greater Tokyo Pass 適用路線｜官網繁中",
      "url": "https://greater-tokyo-pass.jp/tch/rosen/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Greater Tokyo Pass",
  "applicableArea": {
    "cities": [
      "東京",
      "鎌倉"
    ],
    "region": "東京近郊"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。東京近郊 13 家私鐵、地鐵與都營巴士連續 5 天無限搭（不含 JR、箱根）；限訪日旅客。各家可搭範圍只在地圖，標不確定。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:29:41.000Z",
    "method": "autocheck+session_read"
  }
});
