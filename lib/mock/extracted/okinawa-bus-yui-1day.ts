import { PassSchema, type Pass } from "../../types/schema";

/**
 * 沖縄路線バス周遊パス＋ゆいレール 1日パス：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish oki_bus_yui_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-oki_bus_yui_1day-2026-12-09T19-19-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const OKINAWA_BUS_YUI_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_OKA_BUSYUI1",
  "name": "1日パス＋ゆいレール",
  "category": "transport",
  "price": 3500,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "琉球バス社",
            "aliases": [
              "琉球バス交通",
              "琉球バス"
            ]
          },
          {
            "nameInTerms": "那覇バス社",
            "aliases": [
              "那覇バス"
            ]
          },
          {
            "nameInTerms": "沖縄バス社",
            "aliases": [
              "沖縄バス"
            ]
          },
          {
            "nameInTerms": "東陽バス社",
            "aliases": [
              "東陽バス"
            ]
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
            "sourceId": "bus",
            "quote": "本券利用時に限り、沖縄県内の琉球バス社、那覇バス社、沖縄バス社、東陽バス社の運航する沖縄本島内路線バスに何度でもご乗車いただけます。（ただし、高速道路を通過する「111番」「117番」の路線及び、空港リムジンバス・定期観光バス等には利用できません。）"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "沖縄都市モノレール株式会社",
            "aliases": [
              "沖縄都市モノレール",
              "ゆいレール",
              "Yui Rail"
            ]
          }
        ],
        "modes": [
          "monorail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "bus",
            "quote": "ゆいレール利用時は、本券を駅務員にお渡しください。ゆいレール１日乗車券を発行いたします。お引き替え有効期限は、本券利用開始日の前後１週間以内に限ります。また、お引き換え時において、お客様個人での切り離しは無効となりますのでご注意ください。なお、本券につき１枚限りのお引き換えとなり、ご本人様に限り有効です。"
          },
          {
            "sourceId": "bus",
            "quote": "※1ゆいレール周遊券付きの「プラス」に付属するモノレール乗車券は１日券となります。"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "111番",
        "kind": "not_covered",
        "note": "高速道路を通過する路線（111番、117番）、空港リムジンバス、定期観光バス不能搭",
        "evidence": [
          {
            "sourceId": "bus",
            "quote": "本券利用時に限り、沖縄県内の琉球バス社、那覇バス社、沖縄バス社、東陽バス社の運航する沖縄本島内路線バスに何度でもご乗車いただけます。（ただし、高速道路を通過する「111番」「117番」の路線及び、空港リムジンバス・定期観光バス等には利用できません。）"
          }
        ]
      },
      {
        "nameInTerms": "117番",
        "kind": "not_covered",
        "note": "高速道路を通過する路線（111番、117番）、空港リムジンバス、定期観光バス不能搭",
        "evidence": [
          {
            "sourceId": "bus",
            "quote": "本券利用時に限り、沖縄県内の琉球バス社、那覇バス社、沖縄バス社、東陽バス社の運航する沖縄本島内路線バスに何度でもご乗車いただけます。（ただし、高速道路を通過する「111番」「117番」の路線及び、空港リムジンバス・定期観光バス等には利用できません。）"
          }
        ]
      },
      {
        "nameInTerms": "空港リムジンバス",
        "kind": "not_covered",
        "note": "高速道路を通過する路線（111番、117番）、空港リムジンバス、定期観光バス不能搭",
        "evidence": [
          {
            "sourceId": "bus",
            "quote": "本券利用時に限り、沖縄県内の琉球バス社、那覇バス社、沖縄バス社、東陽バス社の運航する沖縄本島内路線バスに何度でもご乗車いただけます。（ただし、高速道路を通過する「111番」「117番」の路線及び、空港リムジンバス・定期観光バス等には利用できません。）"
          }
        ]
      },
      {
        "nameInTerms": "定期観光バス",
        "kind": "not_covered",
        "note": "高速道路を通過する路線（111番、117番）、空港リムジンバス、定期観光バス不能搭",
        "evidence": [
          {
            "sourceId": "bus",
            "quote": "本券利用時に限り、沖縄県内の琉球バス社、那覇バス社、沖縄バス社、東陽バス社の運航する沖縄本島内路線バスに何度でもご乗車いただけます。（ただし、高速道路を通過する「111番」「117番」の路線及び、空港リムジンバス・定期観光バス等には利用できません。）"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "eligibility": {
      "other": "只限觀光目的、短期停留、居住在沖繩縣外的人；購買時可能被要求出示護照（或短期滯在證明）、縣外居住證明、回程機票（台灣旅客符合）"
    },
    "refund": {
      "kind": "non_refundable",
      "note": "不能退款、補發、變更或延長效期；只有颱風等使路線巴士與ゆいレール全日停駛時，未使用的部分可退，其他理由由購買處判斷、收 10% 手續費",
      "evidence": [
        {
          "sourceId": "bus",
          "quote": "払い戻し、再発行、有効期間の変更・延長はできません。"
        },
        {
          "sourceId": "bus",
          "quote": "台風などの事由、路線バス及びゆいレールが終日運休となる場合のみ、未使用分に限り所定の箇所にて払い戻し・再発行いたします。"
        }
      ]
    },
    "note": "價格只在官網的圖片上；原文檔裡的金額是存檔時看截圖轉寫的，不是官網文字，要對圖確認。「1日」「3日」是日曆日還是 24／72 小時，官網沒寫（這裡先填日曆日）。小兒是 6～11 歲，5 歲以下每位 6 歲以上同行者可帶 1 位免費、第 2 位起收小兒價。只賣 OTOPa 電子票、沒有紙票。不保證座位、不能與其他優惠併用。條款頁自己標「2019 年 4 月現在」，價格已在 2024-11 改定，這裡的使用條件可能不是最新。ゆいレール1日乗車券要在駅務員窗口把本券換成車票，兌換期限是本券使用開始日的前後 1 週內、只能換 1 張、限本人。",
    "evidence": [
      {
        "sourceId": "bus",
        "quote": "本券の使用は、観光を目的に短期滞在で沖縄県を訪問される県外在住の方に限るものとします。"
      },
      {
        "sourceId": "bus",
        "quote": "※OTOPa電子チケットのみの販売となります。紙チケットはございません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_app",
      "name": "OTOPa電子チケット",
      "obtain": "digital",
      "note": "只賣電子票；官網沒寫 OTOPa 由誰經營",
      "evidence": [
        {
          "sourceId": "bus",
          "quote": "※OTOPa電子チケットのみの販売となります。紙チケットはございません。"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "沖縄路線バス周遊パス 料金と使い方・ご利用の注意",
    "source_url": "https://www.okinawapass.com/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bus",
      "tier": "terms",
      "name": "沖縄路線バス周遊パス 料金と使い方・ご利用の注意",
      "url": "https://www.okinawapass.com/",
      "fetched_at": "2026-12-10T00:00:00Z",
      "source_updated_at": "2019-04-01T00:00:00.000Z"
    }
  ],
  "flags": [],
  "groupName": "沖縄路線バス周遊パス",
  "applicableArea": {
    "cities": [
      "那霸",
      "中部",
      "北部"
    ],
    "region": "沖繩"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。4 家路線巴士＋ゆいレール一天無限搭；不含 111、117 高速線。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-15T19:00:30.045Z",
    "method": "autocheck+session_read"
  }
});
