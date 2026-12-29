import { PassSchema, type Pass } from "../../types/schema";

/**
 * Bairro dos Museus 一日票（卡斯凱什）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_bairro_museus_day 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_bairro_museus_day-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const BAIRRO_DOS_MUSEUS_DAY: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_BAIRRO",
  "name": "1 日",
  "category": "attraction",
  "price": 7.5,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Centro Cultural de Cascais",
      "conditions": [
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "05-01",
              "end": "05-01"
            },
            {
              "start": "12-25",
              "end": "12-25"
            },
            {
              "start": "01-01",
              "end": "01-01"
            }
          ],
          "text": "休館日：復活節週日、5/1、聖誕節、元旦（復活節沒放進日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "bm",
          "quote": "- Bilhete diário para visita de todos os equipamentos válido por 1 dia – 7.5€*"
        },
        {
          "sourceId": "bm",
          "quote": "- Centro Cultural de Cascais – 5€a)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Casa das Histórias Paula Rego",
      "conditions": [
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "05-01",
              "end": "05-01"
            },
            {
              "start": "12-25",
              "end": "12-25"
            },
            {
              "start": "01-01",
              "end": "01-01"
            }
          ],
          "text": "休館日：復活節週日、5/1、聖誕節、元旦（復活節沒放進日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "bm",
          "quote": "- Bilhete diário para visita de todos os equipamentos válido por 1 dia – 7.5€*"
        },
        {
          "sourceId": "bm",
          "quote": "- Casa das Histórias Paula Rego – 5€ a)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Casa Duarte Pinto Coelho",
      "conditions": [
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "05-01",
              "end": "05-01"
            },
            {
              "start": "12-25",
              "end": "12-25"
            },
            {
              "start": "01-01",
              "end": "01-01"
            }
          ],
          "text": "休館日：復活節週日、5/1、聖誕節、元旦（復活節沒放進日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "bm",
          "quote": "- Bilhete diário para visita de todos os equipamentos válido por 1 dia – 7.5€*"
        },
        {
          "sourceId": "bm",
          "quote": "- Casa Duarte Pinto Coelho - Entrada gratuita"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Palácio da Presidência na Cidadela de Cascais",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "參觀 Cidadela 宮殿一定是導覽、要先預約並照指定時段（原文註 b）；展覽廳（Galeria）另算"
        },
        {
          "kind": "unavailable_dates",
          "ranges": [
            {
              "start": "05-01",
              "end": "05-01"
            },
            {
              "start": "12-25",
              "end": "12-25"
            },
            {
              "start": "01-01",
              "end": "01-01"
            }
          ],
          "text": "休館日：復活節週日、5/1、聖誕節、元旦（復活節沒放進日期）"
        }
      ],
      "evidence": [
        {
          "sourceId": "bm",
          "quote": "- Bilhete diário para visita de todos os equipamentos válido por 1 dia – 7.5€*"
        },
        {
          "sourceId": "bm",
          "quote": "*Os 4 espaços são: Centro Cultural de Cascais; Casa das Histórias Paula Rego; Casa Duarte Pinto Coelho; Palácio da Presidência na Cidadela de Cascais"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "原文是葡萄牙文。價格 €7.5 是「全部設施一日票」（每館單買 €5、Cidadela 宮殿加展覽廳 €10）。效期兩種寫法不一致：價目表寫「válido por 1 dia（1 日）」，折扣表寫「Passe 24 horas（24 小時）」，沒寫從何時起算，這裡先當作 1 個日曆日。「todos os equipamentos（全部設施）」沒逐一列名；原文只明列 4 個（Centro Cultural、Casa das Histórias Paula Rego、Casa Duarte Pinto Coelho、Cidadela 宮殿），其他 Bairro dos Museus 的館（Museu do Mar、Farol Museu de Santa Marta、Museu Condes de Castro Guimarães 等）沒寫包不包含，沒算。臨時展覽等活動可能另外加價（原文註 a）。",
    "evidence": [
      {
        "sourceId": "bm",
        "quote": "*Os 4 espaços são: Centro Cultural de Cascais; Casa das Histórias Paula Rego; Casa Duarte Pinto Coelho; Palácio da Presidência na Cidadela de Cascais"
      },
      {
        "sourceId": "bm",
        "quote": "a) exceto realização de exposições temporárias ou outros eventos e iniciativas cujo valor de entrada possa acrescer ao valor de visita do espaço."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "nos próprios equipamentos（各館現場）",
      "obtain": "physical",
      "note": "原文：可在各設施現場買票",
      "evidence": [
        {
          "sourceId": "bm",
          "quote": "Pode adquirir os seus bilhetes nos próprios equipamentos."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Bilhética｜Bairro dos Museus",
    "source_url": "https://bairrodosmuseus.cascais.pt/bilhetica",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "bm",
      "tier": "terms",
      "name": "Bilhética｜Bairro dos Museus",
      "url": "https://bairrodosmuseus.cascais.pt/bilhetica",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Bairro dos Museus（卡斯卡伊斯博物館區）",
  "applicableArea": {
    "cities": [
      "卡斯卡伊斯"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。卡斯卡伊斯 4 間館當天參觀，不含交通。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:41.386Z",
    "method": "autocheck+session_read"
  }
});
