import { PassSchema, type Pass } from "../../types/schema";

/**
 * Museu de Lisboa 聯票：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish lis_museu_lisboa_joint 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-lis_museu_lisboa_joint-2026-12-29T19-52-40；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const MUSEU_DE_LISBOA_JOINT: Pass = PassSchema.parse({
  "id": "pass_ATT_LIS_MLX",
  "name": "3 館",
  "category": "attraction",
  "price": 8,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "PALÁCIO PIMENTA - MUSEU DE LISBOA",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "不含臨時展覽（Exposição Temporária）"
        }
      ],
      "evidence": [
        {
          "sourceId": "ml",
          "quote": "No caso do Evento PALÁCIO PIMENTA - MUSEU DE LISBOA  não inclui acesso à Exposição Temporária."
        },
        {
          "sourceId": "ml",
          "quote": "PALÁCIO PIMENTA - MUSEU DE LISBOA (de 02|jan|27 a 31|dez|27) (ML - Palácio Pimenta)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Museu de Lisboa - Santo António",
      "conditions": [
        {
          "kind": "other",
          "text": "售票頁只列出 2026-12-29～31 的場次，沒列 2027 年場次，不確定是不是還沒開賣；先不算"
        }
      ],
      "evidence": [
        {
          "sourceId": "ml",
          "quote": "Museu de Lisboa - Santo António (de 29|dez|26 a 31|dez|26) (ML - Santo António)"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "MUSEU DE LISBOA - TEATRO ROMANO",
      "conditions": [
        {
          "kind": "other",
          "text": "售票頁只列出 2026-12-29～31 的場次，沒列 2027 年場次，不確定是不是還沒開賣；先不算"
        }
      ],
      "evidence": [
        {
          "sourceId": "ml",
          "quote": "MUSEU DE LISBOA -  TEATRO ROMANO (de 29|dez|26 a 31|dez|26) (ML - Teatro Romano)"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "paymentMethods": [
      "credit_card"
    ],
    "refund": {
      "kind": "non_refundable",
      "note": "BOL 售出就不換不退；活動取消由主辦單位退票價，不含手續費",
      "evidence": [
        {
          "sourceId": "bolt",
          "quote": "As vendas são definitivas não sendo aceites trocas ou devoluções."
        }
      ]
    },
    "note": "在 BOL 線上買要另加 6% 手續費再加 IVA（每張至少 €0.05），€8 沒算這筆。原文沒寫這張票有效幾天、每館能進幾次；效期先填 1 天。2027 年的場次目前只列出 Palácio Pimenta。關聯清單沒有 Casa dos Bicos。",
    "evidence": [
      {
        "sourceId": "bolt",
        "quote": "o pagamento de custos de operação de 6%, acrescidos de IVA, sobre o valor total\nda compra (valor mínimo 0,05€ por bilhete), devidamente indicados no Passo 5."
      },
      {
        "sourceId": "bolt",
        "quote": "realizar a sua compra através do pagamento com cartão de\nCrédito/Débito VISA\nou\nMASTERCARD"
      },
      {
        "sourceId": "ml",
        "quote": "PALÁCIO PIMENTA - MUSEU DE LISBOA (de 02|jan|27 a 31|dez|27) (ML - Palácio Pimenta)"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "BOL 官方售票（museudelisboa.bol.pt）",
      "note": "Museu de Lisboa 的官方網路售票",
      "evidence": [
        {
          "sourceId": "ml",
          "quote": "Bilhete Conjunto | Museu de Lisboa"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Bilhete Conjunto｜Museu de Lisboa（BOL 官方售票）",
    "source_url": "https://museudelisboa.bol.pt/Comprar/Cartoes/5844-8977-0-bilhete_conjunto_museu_de_lisboa-ml_palacio_pimenta/",
    "fetched_at": "2026-12-29T19:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "ml",
      "tier": "terms",
      "name": "Bilhete Conjunto｜Museu de Lisboa（BOL 官方售票）",
      "url": "https://museudelisboa.bol.pt/Comprar/Cartoes/5844-8977-0-bilhete_conjunto_museu_de_lisboa-ml_palacio_pimenta/",
      "fetched_at": "2026-12-29T19:30:00Z"
    },
    {
      "id": "bolt",
      "tier": "terms",
      "name": "Condições Gerais（售票一般條款）｜BOL",
      "url": "https://museudelisboa.bol.pt/Ajuda/CondicoesGerais",
      "fetched_at": "2026-12-29T19:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Museu de Lisboa 聯票",
  "applicableArea": {
    "cities": [
      "里斯本"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。Palácio Pimenta、聖安東尼館、羅馬劇場館；後兩館的 2027 年場次還沒公布（不算錢）。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T19:52:43.470Z",
    "method": "autocheck+session_read"
  }
});
