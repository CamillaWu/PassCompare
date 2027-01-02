import { PassSchema, type Pass } from "../../types/schema";

/**
 * MobiCascais 公車一日票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_mobicascais_day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_mobicascais_day-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 *   - 售價與查詢日期：里斯本都會區交通局 2027 票價總表寫 MobiCascais「跟 2026 年一樣」：車上 2.00、數位 1.50
 */
export const MOBICASCAIS_DAY: Pass = PassSchema.parse({
  "id": "pass_TRN_LIS_MOBICASCAIS",
  "name": "車上買",
  "category": "transport",
  "price": 2,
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
            "nameInTerms": "MobiCascais"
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
            "sourceId": "mobi",
            "quote": "Rede Municipal de Cascais - MobiCascais"
          },
          {
            "sourceId": "mobi",
            "quote": "> Bilhete diário\n(a bordo) -"
          },
          {
            "sourceId": "mobi",
            "quote": "(bilhetes válidos durante o horário completo de um dia de operação)"
          }
        ]
      }
    ],
    "exclusions": []
  },
  "purchaseNotes": {
    "note": "原文是葡萄牙文。價格欄用車上買的 €2.00；用 MobiCascais App 買「數位一日票」是 €1.50（較便宜）。兩頁都寫「2026 年可購買的票」，2027 年價格還沒公布。效期寫「整個營運日的完整營運時間」，沒寫從何時起算。",
    "evidence": [
      {
        "sourceId": "mobi",
        "quote": "> Bilhete diário digital\n(app MobiCascais) -\n€ 1,50"
      },
      {
        "sourceId": "casc",
        "quote": "TÍTULOS DISPONÍVEIS para 2026"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_app",
      "name": "app MobiCascais",
      "obtain": "digital",
      "note": "數位一日票 €1.50",
      "evidence": [
        {
          "sourceId": "mobi",
          "quote": "> Bilhete diário digital\n(app MobiCascais) -\n€ 1,50"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "a bordo（車上購買）",
      "obtain": "physical",
      "note": "一日票 €2.00",
      "evidence": [
        {
          "sourceId": "mobi",
          "quote": "> Bilhete diário\n(a bordo) -\n€ 2,00"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Tarifário e regulamento da rede MobiCascais",
    "source_url": "https://mobi.cascais.pt/geral/tarifario-e-regulamento-do-sistema-tarifario-da-rede-mobicascais",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "mobi",
      "tier": "terms",
      "name": "Tarifário e regulamento da rede MobiCascais",
      "url": "https://mobi.cascais.pt/geral/tarifario-e-regulamento-do-sistema-tarifario-da-rede-mobicascais",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "casc",
      "tier": "terms",
      "name": "Tarifários da rede｜Câmara Municipal de Cascais",
      "url": "https://www.cascais.pt/sub-area/tarifarios-da-rede",
      "fetched_at": "2026-12-29T19:30:00Z",
      "source_updated_at": "2025-11-30T00:00:00.000Z"
    },
    {
      "id": "tml27",
      "name": "TML：2027 年各業者票價總表",
      "url": "https://www.tmlmobilidade.pt/wp/wp-content/uploads/2026/12/tabela_tarifario_operadores_2027.pdf",
      "tier": "official_other",
      "fetched_at": "2027-01-02T10:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "MobiCascais 一日票",
  "applicableArea": {
    "cities": [
      "卡斯卡伊斯"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。卡斯卡伊斯市公車當天不限次數；用 App 買 €1.50。2027 年價。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:43.250Z",
    "method": "autocheck+session_read"
  }
});
