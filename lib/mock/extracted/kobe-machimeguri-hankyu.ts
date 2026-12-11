import { PassSchema, type Pass } from "../../types/schema";

/**
 * 神戶街めぐり1dayクーポン 阪急拡大版：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kobe_machimeguri_hankyu 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kobe_machimeguri_hankyu-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：神戸市営地下鉄｜地鐵｜車站清單 3 站（不完整）：新神戸、三宮、新長田｜寫清楚：西神・山手線只
 */
export const KOBE_MACHIMEGURI_HANKYU: Pass = PassSchema.parse({
  "id": "pass_TRN_KOB_MACHIHK",
  "name": "阪急拡大版",
  "category": "transport",
  "price": 2300,
  "validity": {
    "type": "calendar_days",
    "days": 1,
    "lastDate": "2027-03-31"
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "施設利用券（800円分）",
      "offer": {
        "kind": "amount",
        "value": 800
      },
      "note": "神戶市內約 50 處觀光設施任選 1 處、1 設施只能用 1 次；入場費 800 日圓以下可用，超過要補差額、便宜的不退差額。可用設施清單在另一頁，沒存，所以只記錄、不算進比價",
      "evidence": [
        {
          "sourceId": "kobe",
          "quote": "神戸市内の約50か所の観光施設等の中から1か所を利用できる「施設利用券（800円分）」が付いたデジタル企画券です。"
        },
        {
          "sourceId": "kobe",
          "quote": "・施設利用券は、1施設1回のみ、入場料が800円以下の施設でご利用になれます。"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "神戸市営地下鉄"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "新神戸"
            },
            {
              "nameInTerms": "三宮"
            },
            {
              "nameInTerms": "新長田"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "西神・山手線只列新神戸～三宮～新長田（區間內的站沒逐一列出）。",
        "evidence": [
          {
            "sourceId": "kobe",
            "quote": "神戸市営地下鉄：新神戸～三宮～新長田 および 海岸線全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "神戸市営地下鉄"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "海岸線"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "kobe",
            "quote": "神戸市営地下鉄：新神戸～三宮～新長田 および 海岸線全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "神戸高速線"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "含阪急、阪神的神戶三宮站。",
        "evidence": [
          {
            "sourceId": "kobe",
            "quote": "神戸高速線：全線（阪急･阪神　神戸三宮を含む）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "ポートライナー"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "kobe",
            "quote": "ポートライナー：全線"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "阪急電車"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "阪急擴大版比神戶エリア版多了阪急電車全線。",
        "evidence": [
          {
            "sourceId": "kobe",
            "quote": "神戸エリア版 + 阪急電車全線"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "note": "2026 年度起只賣數位券（磁卡版 2026-03-31 停賣）；要先在「スルッとQRtto」網頁註冊會員，用信用卡付款；效期是購買日起 3 個月內的任選一天，2027-01-02 以後購買的，期限到 2027-03-31；原文沒寫起算日是購買時指定還是第一次使用（這裡填第一次使用）。",
    "evidence": [
      {
        "sourceId": "kobe",
        "quote": "※クレジットカード決済のみです。"
      },
      {
        "sourceId": "kobe",
        "quote": "2026年度からは利便性向上のためデジタル企画券にて発売を開始いたします。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "スルッとQRtto Webページ",
      "url": "https://surutto-qrtto.com",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "kobe",
          "quote": "スルッとQRtto Webページ（https://surutto-qrtto.com）でお求めになれます。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "〈デジタル企画券〉神戸街めぐり１dayクーポン 2026年度｜阪急電鉄",
    "source_url": "https://www.hankyu.co.jp/ticket/otoku/014065.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "kobe",
      "tier": "terms",
      "name": "〈デジタル企画券〉神戸街めぐり１dayクーポン 2026年度｜阪急電鉄",
      "url": "https://www.hankyu.co.jp/ticket/otoku/014065.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "神戸街めぐり1dayクーポン",
  "applicableArea": {
    "cities": [
      "神戶",
      "大阪",
      "京都"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。神戶エリア版範圍再加阪急全線一天，附一張 ¥800 設施券（不算錢）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:27.737Z",
    "method": "autocheck+session_read"
  }
});
