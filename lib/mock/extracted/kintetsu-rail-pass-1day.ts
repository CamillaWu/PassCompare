import { PassSchema, type Pass } from "../../types/schema";

/**
 * 近鐵 KINTETSU RAIL PASS 1day：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kintetsu_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kintetsu_1day-2026-12-11T13-23-20；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Kintetsu｜鐵路｜車站清單 8 站（不完整）：Osaka-Namba、Kintetsu-
 *   - 標不確定：業者：Nara Kotsu｜巴士｜車站清單 3 站（不完整）：Nara Park、Nishinoky
 */
export const KINTETSU_RAIL_PASS_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_KSI_KRP1",
  "name": "1day",
  "category": "transport",
  "price": 1900,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "Special benefits offered by approx. 40 facilities",
      "offer": {
        "kind": "other",
        "text": "約 40 處設施出示票券有優惠，設施與內容官網另頁，這裡沒存"
      },
      "note": "原文沒列設施",
      "evidence": [
        {
          "sourceId": "kintetsu",
          "quote": "Special benefits offered by approx. 40 facilities."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Kintetsu"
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
              "nameInTerms": "Osaka-Namba"
            },
            {
              "nameInTerms": "Kintetsu-Nara"
            },
            {
              "nameInTerms": "Kyoto"
            },
            {
              "nameInTerms": "Tsutsui"
            },
            {
              "nameInTerms": "Nagata"
            },
            {
              "nameInTerms": "Ikoma"
            },
            {
              "nameInTerms": "Toriimae"
            },
            {
              "nameInTerms": "Ikomasanjo"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只列各區間的兩端站（大阪難波～近鐵奈良、京都～筒井、長田～生駒、鳥居前～生駒山上），中間站沒逐一列出。",
        "evidence": [
          {
            "sourceId": "kintetsu",
            "quote": "Designated zones on Kintetsu lines: Osaka-Namba and Kintetsu-Nara, Kyoto and Tsutsui, Nagata and Ikoma, and Toriimae and Ikomasanjo"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Nara Kotsu"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "area",
          "stations": [
            {
              "nameInTerms": "Nara Park"
            },
            {
              "nameInTerms": "Nishinokyo"
            },
            {
              "nameInTerms": "Horyuji Temple"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫區域名稱，沒列路線或站牌，所以清單標不完整。",
        "evidence": [
          {
            "sourceId": "kintetsu",
            "quote": "Designated zones on Nara Kotsu bus lines: Areas between Nara Park, Nishinokyo, and Horyuji Temple"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Limited Express",
        "kind": "surcharge",
        "note": "搭特急列車要另買特急券",
        "evidence": [
          {
            "sourceId": "kintetsu",
            "quote": "KINTETSU RAIL PASS alone does not allow you to board Limited Express trains."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "數位票，線上付款後馬上能用；兒童（6～11 歲）半價、未滿 6 歲免費；全年販售；設施優惠在票券效期內每處只能用一次。",
    "evidence": [
      {
        "sourceId": "kintetsu",
        "quote": "A convenient digital ticket that you can use immediately after payment online"
      },
      {
        "sourceId": "kintetsu",
        "quote": "Benefits are valid within the period of validity of the pass and good for one use per facility only."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "近鐵官網（線上付款的數位票）",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "kintetsu",
          "quote": "A convenient digital ticket that you can use immediately after payment online"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "KINTETSU RAIL PASS｜Kintetsu Railway",
    "source_url": "https://www.kintetsu.co.jp/foreign/english/ticket/krp_1day.html",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "kintetsu",
      "tier": "terms",
      "name": "KINTETSU RAIL PASS｜Kintetsu Railway",
      "url": "https://www.kintetsu.co.jp/foreign/english/ticket/krp_1day.html",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "KINTETSU RAIL PASS",
  "applicableArea": {
    "cities": [
      "大阪",
      "京都",
      "奈良"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。近鐵大阪難波－奈良、京都－筒井等指定區間加奈良公園一帶奈良交通巴士一天；特急要另買特急券。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:23:26.837Z",
    "method": "autocheck+session_read"
  }
});
