import { PassSchema, type Pass } from "../../types/schema";

/**
 * 兼六園・文化施設共通利用券（兼六園＋1）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish kz_kenrokuen_plus1 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-kz_kenrokuen_plus1-2026-12-30T04-30-00；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const KENROKUEN_PLUS1: Pass = PassSchema.parse({
  "id": "pass_ATT_KNZ_KENPLUS1",
  "name": "2 日",
  "category": "attraction",
  "price": 500,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "兼六園",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "入場只限當天，不能隔天再進"
        }
      ],
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "兼六園と対象施設1施設に入館できる券です。"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "菱櫓・五十間長屋・橋爪門続櫓・橋爪門（金沢城公園）",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "六選一；限常設展。傳單寫全年無休。"
        }
      ],
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "＋以下の文化施設のうち1施設（常設展）"
        },
        {
          "sourceId": "kadisc",
          "quote": "・菱櫓・五十間長屋・橋爪門続櫓・橋爪門（金沢城公園）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "加賀本多博物館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "六選一；限常設展。冬季（12～2 月）週四公休、換展期間休館（傳單版面混排，依地址電話判讀）。"
        }
      ],
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "＋以下の文化施設のうち1施設（常設展）"
        },
        {
          "sourceId": "kadisc",
          "quote": "・加賀本多博物館"
        },
        {
          "sourceId": "k1flyer",
          "quote": "年末年始（12月29日～1月3日）\n毎週木曜日（12月～2月）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "石川県立歴史博物館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "六選一；限常設展。換展期間休館（傳單版面混排，依地址電話判讀）。"
        }
      ],
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "＋以下の文化施設のうち1施設（常設展）"
        },
        {
          "sourceId": "kadisc",
          "quote": "・石川県立歴史博物館"
        },
        {
          "sourceId": "k1flyer",
          "quote": "年末年始（12月28日～1月3日）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "いしかわ生活工芸ミュージアム(石川県立伝統産業工芸館)",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "六選一；限常設展。4～11 月第 3 個週四、12～3 月每週四公休。"
        }
      ],
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "＋以下の文化施設のうち1施設（常設展）"
        },
        {
          "sourceId": "kadisc",
          "quote": "・いしかわ生活工芸ミュージアム(石川県立伝統産業工芸館)"
        },
        {
          "sourceId": "k1flyer",
          "quote": "年末年始（12月31日～1月3日）"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "石川四高記念文化交流館（石川近代文学館）",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "六選一；限常設展。"
        },
        {
          "kind": "other",
          "text": "目前休館，重新開放日未定"
        }
      ],
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "＋以下の文化施設のうち1施設（常設展）"
        },
        {
          "sourceId": "kadisc",
          "quote": "・石川四高記念文化交流館（石川近代文学館）"
        },
        {
          "sourceId": "k1flyer",
          "quote": "年末年始（12月29日～1月3日）"
        },
        {
          "sourceId": "odk",
          "quote": "石川四高記念文化交流館\n※当面の間休館"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "nameInTerms": "石川県立美術館",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "六選一；限常設展。換展期間休館。"
        }
      ],
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "＋以下の文化施設のうち1施設（常設展）"
        },
        {
          "sourceId": "kadisc",
          "quote": "・石川県立美術館"
        },
        {
          "sourceId": "k1flyer",
          "quote": "年末年始（12月29日～1月3日）\n展示替期間"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "note": "團體 30 人以上每人 400 円。券有效 2 天，但傳單寫「各設施入場僅限當天」。石川四高記念文化交流館另有預售（電話 076-262-5464）。",
    "evidence": [
      {
        "sourceId": "kadisc",
        "quote": "料金：500円（30名以上の場合は400円）"
      },
      {
        "sourceId": "kadisc",
        "quote": "石川四高記念文化交流館（チケットの前売りについてはこちら）"
      },
      {
        "sourceId": "k1flyer",
        "quote": "※ただし、各施設のご入場は、当日限りです。"
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "counter",
      "name": "利用できる文化施設の受付窓口",
      "obtain": "physical",
      "note": "在可使用的各設施櫃台購買。",
      "evidence": [
        {
          "sourceId": "kadisc",
          "quote": "※利用できる文化施設の受付窓口で購入可能"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "割引券・共通券｜金沢市観光協会",
    "source_url": "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html",
    "fetched_at": "2026-12-30T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "kadisc",
      "tier": "terms",
      "name": "割引券・共通券｜金沢市観光協会",
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/support/detail_3.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "k1flyer",
      "tier": "official_other",
      "name": "兼六園・文化施設共通利用券 チラシ｜石川県",
      "url": "https://www.kanazawa-kankoukyoukai.or.jp/lsc/upfile/articleDetail/0000/0013/13_1_file.pdf",
      "fetched_at": "2026-12-30T00:00:00Z"
    },
    {
      "id": "odk",
      "tier": "terms",
      "name": "文化の森おでかけパス",
      "url": "https://odekakepass.hot-ishikawa.jp/index.html",
      "fetched_at": "2026-12-30T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "兼六園＋1",
  "applicableArea": {
    "cities": [
      "金澤"
    ]
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。兼六園，加金澤城菱櫓、縣立美術館等 6 處任選 1 處，連續 2 天。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-29T20:35:11.004Z",
    "method": "autocheck+session_read"
  }
});
