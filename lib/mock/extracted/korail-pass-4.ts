import { PassSchema, type Pass } from "../../types/schema";

/**
 * KORAIL PASS 2 日（10 天內任選）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish rp_korail_pass_4 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-rp_korail_pass_2-2026-12-16T14-02-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 同系列「KORAIL PASS 2 日（10 天內任選）」的規則，價格 234000、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const KORAIL_PASS_4: Pass = PassSchema.parse({
  "id": "pass_RAIL_KORAIL4",
  "name": "4 日（10 天內任選）",
  "category": "transport",
  "price": 234000,
  "validity": {
    "type": "flexible_days",
    "days": 4,
    "withinDays": 10
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "perks": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "KORAIL"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "certaintyNote": "KORAIL 營運的旅客列車（含 KTX）都能搭；SRT、首都圈電鐵（地鐵）、觀光列車不行。",
        "evidence": [
          {
            "sourceId": "korail_pass",
            "quote": "KORAIL PASS is a rail pass for foreigners visiting Korea. It allows you to use passenger trains operated by KORAIL in Korea for a set period of time."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "SRT trains",
        "kind": "not_covered",
        "note": "SRT（水西出發的高鐵，另一家公司）不能搭",
        "evidence": [
          {
            "sourceId": "korail_pass",
            "quote": "*You cannot board SRT trains, metropolitan subway trains, and special tourist trains with a KORAIL PASS."
          }
        ]
      },
      {
        "nameInTerms": "metropolitan subway trains",
        "kind": "not_covered",
        "note": "首都圈電鐵（地鐵 1 號線等 KORAIL 經營的通勤電車）不能搭",
        "evidence": [
          {
            "sourceId": "korail_pass",
            "quote": "Please note that the KORAIL PASS does not include, the metropolitan railway, and temporary tourist trains."
          }
        ]
      },
      {
        "nameInTerms": "special tourist trains",
        "kind": "not_covered",
        "note": "觀光列車不能搭",
        "evidence": [
          {
            "sourceId": "korail_pass",
            "quote": "*You cannot board SRT trains, metropolitan subway trains, and special tourist trains with a KORAIL PASS."
          }
        ]
      },
      {
        "nameInTerms": "first-class seat",
        "kind": "surcharge",
        "note": "特室（頭等）要付該區間特室加價的 50%",
        "evidence": [
          {
            "sourceId": "korail_pass",
            "quote": "When booking a first-class seat, KORAIL PASS holders are charged 50% of the first-class seat price for the respective route."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": "foreign_passport_only",
    "note": "外國人都能用，韓國國籍不能用。開始日起 10 天內任選 2 天（3、4、5 日票同理）。兒童（6～12 歲）約半價；每位 13 歲以上成人可免費帶一位 6 歲以下兒童。一天最多劃兩張座位，客滿可站位搭。開始日前一天以前退票免手續費，開始日之後不能退。官網寫特定日期可能限制使用（另行公告）。",
    "evidence": [
      {
        "sourceId": "korail_pass",
        "quote": "Any foreigners visiting Korea can travel with the KORAIL PASS.\n* Unavailable for persons with Korean nationality."
      },
      {
        "sourceId": "korail_pass",
        "quote": "The use of the pass may be limited on specific dates, as notified on the website."
      },
      {
        "sourceId": "korail_pass",
        "quote": "Refunds are only available before the Pass's starting date and are unavailable afterward."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "KORAIL Official Website (BOOK KORAIL PASS)",
      "note": "要護照與信用卡；資料要跟護照完全一樣",
      "evidence": [
        {
          "sourceId": "korail_pass",
          "quote": "* A valid passport and credit card are required to purchase a KORAIL PASS."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "KORAIL Pass Information and User Guide | KORAIL Official Website（＋公告、購買頁）",
    "source_url": "https://www.korail.com/global/eng/passengerGuide/ticketTypes/korailpass",
    "fetched_at": "2026-12-16T14:20:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "korail_pass",
      "tier": "terms",
      "name": "KORAIL Pass Information and User Guide | KORAIL Official Website（＋公告、購買頁）",
      "url": "https://www.korail.com/global/eng/passengerGuide/ticketTypes/korailpass",
      "fetched_at": "2026-12-16T14:20:00Z"
    }
  ],
  "flags": [],
  "groupName": "KORAIL PASS",
  "applicableArea": {
    "cities": [
      "首爾",
      "釜山"
    ],
    "region": "韓國"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/opus-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。KORAIL 旅客列車（含 KTX）10 天內任選 4 天；不含 SRT、首都圈地鐵、觀光列車。限外國人。",
  "review": {
    "model": "claude-session/opus-5.5",
    "checkedAt": "2026-12-16T14:02:50.985Z",
    "method": "autocheck+session_read"
  }
});
