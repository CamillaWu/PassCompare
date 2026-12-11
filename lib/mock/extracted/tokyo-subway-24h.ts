import { PassSchema, type Pass } from "../../types/schema";

/**
 * Tokyo Subway Ticket 24-hour：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish tk_subway_24h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-tk_subway_24h-2026-12-09T19-01-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const TOKYO_SUBWAY_24H: Pass = PassSchema.parse({
  "id": "pass_TRN_TYO_SUB24",
  "name": "24 小時",
  "category": "transport",
  "price": 1000,
  "validity": {
    "type": "continuous_hours",
    "hours": 24
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Tokyo Metro"
          },
          {
            "nameInTerms": "Toei Subway"
          }
        ],
        "modes": [
          "subway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "subway",
            "quote": "Information on the ticket that is valid for all lines of Tokyo Metro and Toei Subway for 24 hours, 48 hours or 72 hours from the travel starting time during the valid period"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "只賣給海外旅客，以及住在東京、神奈川、埼玉、千葉、茨城、栃木、群馬、山梨以外的日本國內旅客"
    },
    "note": "頁面也提到出示這張票可在東京各處景點享折扣（CHIKA TOKU），但這個檔案沒有列出店家，沒讀。大人價與兒童價（半價）寫在同一行。",
    "evidence": [
      {
        "sourceId": "subway",
        "quote": "Information regarding tickets for domestic visitors residing outside of Tokyo, Kanagawa, Saitama, Chiba, Ibaraki, Tochigi, Gunma and Yamanashi as well as overseas visitors."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Purchase now (online)",
      "obtain": "digital",
      "note": "原文寫 QR 碼版可用手機直接用，買多張可分送到別人的手機",
      "evidence": [
        {
          "sourceId": "subway",
          "quote": "This a great value product that allows you to use a Tokyo Subway Ticket via a QR code and ride freely all Tokyo Metro and Toei Subway lines for 24 hours, 48 hours, or 72 hours from the travel starting time."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tokyo Subway Ticket｜Tokyo Metro",
    "source_url": "https://www.tokyometro.jp/en/ticket/travel/index.html",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "subway",
      "tier": "terms",
      "name": "Tokyo Subway Ticket｜Tokyo Metro",
      "url": "https://www.tokyometro.jp/en/ticket/travel/index.html",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Tokyo Subway Ticket",
  "applicableArea": {
    "cities": [
      "東京"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。東京 Metro 與都營地下鐵全線，第一次使用起 24 小時無限搭；限訪日旅客等指定對象購買。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-09T19:02:32.000Z",
    "method": "autocheck+session_read"
  }
});
