import { PassSchema, type Pass } from "../../types/schema";

/**
 * 西鉄バス 福岡市内1日フリー乗車券：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish fk_nishitetsu_bus_city 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-fk_nishitetsu_bus_city-2026-12-10T11-01-41；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：西鉄｜巴士｜依範圍判斷（福岡市內的西鐵路線巴士（範圍是頁面上的 PDF 地圖））｜沒寫清楚：原
 */
export const FUKUOKA_NISHITETSU_BUS_CITY: Pass = PassSchema.parse({
  "id": "pass_TRN_FUK_NTBUSCITY",
  "name": "1日（紙券）",
  "category": "transport",
  "price": 1200,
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
            "nameInTerms": "西鉄",
            "aliases": [
              "西日本鉄道"
            ]
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "福岡市內的西鐵路線巴士（範圍是頁面上的 PDF 地圖）"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「福岡市內を走る路線バス」，路線與範圍在「利用エリア」PDF 地圖，本批原文沒存。",
        "evidence": [
          {
            "sourceId": "ntbus",
            "quote": "福岡市内を走る路線バスに1日何度でも乗り降りできる乗車券です。"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "刮刮卡式：刮開使用當天的日期，下車時投整理券並向駕駛出示日期。同行大人 1 名可免費帶 1 名小孩（Kids Free）。數位版（6 小時／24 小時）比紙券便宜，但是另一種票，這裡沒讀。窗口購買（大人）有障礙者 5 折。路線巴士車上不賣。",
    "evidence": [
      {
        "sourceId": "ntbus",
        "quote": "※路線バス車内での発売はございません。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "西鉄天神高速バスターミナル",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "ntbus",
          "quote": "西鉄天神高速バスターミナル・博多バスターミナル・福岡空港バスターミナル・各定期券発売所・西鉄バス営業所等の各窓口など"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "博多バスターミナル",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "ntbus",
          "quote": "西鉄天神高速バスターミナル・博多バスターミナル・福岡空港バスターミナル・各定期券発売所・西鉄バス営業所等の各窓口など"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "福岡空港バスターミナル",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "ntbus",
          "quote": "西鉄天神高速バスターミナル・博多バスターミナル・福岡空港バスターミナル・各定期券発売所・西鉄バス営業所等の各窓口など"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "各定期券発売所",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "ntbus",
          "quote": "西鉄天神高速バスターミナル・博多バスターミナル・福岡空港バスターミナル・各定期券発売所・西鉄バス営業所等の各窓口など"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "西鉄バス営業所",
      "obtain": "physical",
      "evidence": [
        {
          "sourceId": "ntbus",
          "quote": "西鉄天神高速バスターミナル・博多バスターミナル・福岡空港バスターミナル・各定期券発売所・西鉄バス営業所等の各窓口など"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "福岡市内1日フリー乗車券｜西鉄バス",
    "source_url": "https://www.nishitetsu.jp/bus/jyousha/cityfree/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ntbus",
      "tier": "terms",
      "name": "福岡市内1日フリー乗車券｜西鉄バス",
      "url": "https://www.nishitetsu.jp/bus/jyousha/cityfree/",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "西鐵巴士 福岡市內 1 日自由乘車券",
  "applicableArea": {
    "cities": [
      "福岡"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。福岡市內的西鐵路線巴士一日無限搭；刮刮卡式紙券，窗口購買。數位 6／24 小時券是另一種票，這裡沒讀。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T11:01:58.595Z",
    "method": "autocheck+session_read"
  }
});
