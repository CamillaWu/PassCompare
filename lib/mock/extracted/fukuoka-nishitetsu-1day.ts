import { PassSchema, type Pass } from "../../types/schema";

/**
 * 西鉄 FUKUOKA 1DAY PASS：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_nishitetsu_1day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_nishitetsu_1day-2026-12-10T10-34-22；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：Nishitetsu｜鐵路｜車站清單 2 站（不完整）：Fukuoka (Tenjin) St
 *   - 標不確定：業者：Nishitetsu｜巴士｜依範圍判斷（福岡、久留米、佐賀、筑豐地區的西鐵一般路線巴士）｜沒寫
 */
export const FUKUOKA_NISHITETSU_1DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_FUK_NT1DAY",
  "name": "1日",
  "category": "transport",
  "price": 2980,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "first_use",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Nishitetsu",
            "aliases": [
              "西鉄",
              "西日本鉄道"
            ]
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
              "nameInTerms": "Fukuoka (Tenjin) Station"
            },
            {
              "nameInTerms": "Yanagawa station"
            }
          ],
          "incomplete": true
        },
        "certainty": "unclear",
        "certaintyNote": "天神大牟田線的「福岡（天神）站～柳川站」之間每一站都能搭，原文沒逐站列出，所以清單標不完整。",
        "evidence": [
          {
            "sourceId": "nt1day",
            "quote": "Every Station between Nishitetsu Tenjin Omuta Line Fukuoka (Tenjin) Station and Yanagawa station / Dazaifu and Amagi Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Nishitetsu",
            "aliases": [
              "西鉄",
              "西日本鉄道"
            ]
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Dazaifu and Amagi Line"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "nt1day",
            "quote": "Every Station between Nishitetsu Tenjin Omuta Line Fukuoka (Tenjin) Station and Yanagawa station / Dazaifu and Amagi Line"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Nishitetsu",
            "aliases": [
              "西鉄",
              "西日本鉄道"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "福岡、久留米、佐賀、筑豐地區的西鐵一般路線巴士"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫地區，沒列路線。",
        "evidence": [
          {
            "sourceId": "nt1day",
            "quote": "Nishitetsu local buses operated in Fukuoka, Kurume, Saga and Chikuho area"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "midnight bus",
        "kind": "surcharge",
        "note": "搭深夜巴士要另付單程車資",
        "evidence": [
          {
            "sourceId": "nt1day",
            "quote": "■Please pay separately a one-way fare when travelling on a midnight bus."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "刮刮卡式：刮開當天的月與日才生效（月、日各只能刮一個，刮多個會失效），出示刮開處給站務員或公車駕駛。不能過自動剪票口，要走有人剪票口；上公車要抽整理券。只限持票人本人使用。超出範圍要補付從範圍外第一站到下車站的單程車資；不正當使用要補收車資。",
    "evidence": [
      {
        "sourceId": "nt1day",
        "quote": "■You cannot use the automatic ticket gate with this pass, so please go through the manned gate. When boarding a bus, please make sure to take a numbered ticket.\n■This pass is only valid for the person who possesses it."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "Nishitetsu Fukuoka (Tenjin) Station",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Nishitetsu Fukuoka (Tenjin) Station"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Tenjin Train Pass Ticketing Office",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Tenjin Train Pass Ticketing Office"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Nishitetsu Tenjin Expressway Bus Terminal",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Nishitetsu Tenjin Expressway Bus Terminal"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Hakata Bus Terminal",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Hakata Bus Terminal"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Fukuoka Air Bus Terminal",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Fukuoka Air Bus Terminal"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Tenjin Station Tourist Information Center",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Tenjin Station Tourist Information Center"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Yakuin Station",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Yakuin Station"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Nishitetsu Yanagawa Station",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "nt1day",
          "quote": "Nishitetsu Yanagawa Station"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "FUKUOKA 1DAY PASS｜Nishitetsu",
    "source_url": "https://www.ensen24.jp/kippu/en/1day-pass/",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "nt1day",
      "tier": "terms",
      "name": "FUKUOKA 1DAY PASS｜Nishitetsu",
      "url": "https://www.ensen24.jp/kippu/en/1day-pass/",
      "fetched_at": "2026-12-09T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "西鐵 FUKUOKA 1DAY PASS",
  "applicableArea": {
    "cities": [
      "福岡",
      "太宰府",
      "柳川"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。西鐵天神大牟田線福岡（天神）～柳川、太宰府線、甘木線，加福岡、久留米、佐賀、筑豐的西鐵路線巴士一日無限搭；不含柳川遊船。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:34:53.497Z",
    "method": "autocheck+session_read"
  }
});
