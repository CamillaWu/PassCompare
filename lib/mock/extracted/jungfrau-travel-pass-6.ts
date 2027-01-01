import { PassSchema, type Pass } from "../../types/schema";

/**
 * Jungfrau Travel Pass 3 days：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish jtp_6 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-jtp_3-2026-12-09T11-27-39；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 可靠度靠程式檢查＋AI 核對＋附原文（PRD 4.2，2026-11-26）。沒通過的規則標「沒寫清楚」，引擎當不確定。
 *   - 標不確定：業者：Bernese Oberland Railway (BOB)｜鐵路｜只有這些路線：Interl
 *   - 標不確定：業者：Wengernalp Railway (WAB)｜鐵路｜只有這些路線：Lauterbrunne
 *   - 標不確定：業者：The Lauterbrunnen-Mürren Rail & Cableway (BLM)｜
 *   - 不加（只有第 2 次、沒確認）：業者：Bernese Oberland Railway (BOB)｜鐵路｜車站清單 3 站（完整）：
 *   - 不加（只有第 2 次、沒確認）：業者：Wengernalp Railway (WAB)｜鐵路｜車站清單 3 站（完整）：Lauter
 *   - 不加（只有第 2 次、沒確認）：業者：The Lauterbrunnen-Mürren Rail & Cableway (BLM)｜
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 *   - 售價與查詢日期：官網 2026-12-13 起的新價目（舊價 210），範圍與排除的路線跟 2026-12-09 存的原文一樣
 *   - 同系列「Jungfrau Travel Pass 3 days」的規則，價格 305、效期照官網價格表（pipeline 設定，2026-12-09 Camilla 選甲：同一頁只差天數與價格，不重讀）
 */
export const JUNGFRAU_TRAVEL_PASS_6: Pass = PassSchema.parse({
  "id": "pass_TRN_CHE_JTP6",
  "name": "6 天",
  "category": "transport",
  "price": 305,
  "validity": {
    "type": "consecutive_days",
    "days": 6
  },
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Grindelwald-First",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Grindelwald First – Top of Adventure — incl. in pass"
        },
        {
          "sourceId": "jb_jtp",
          "quote": "First Cable Car (FB)\nGrindelwald - First"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Harder Kulm",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Harder Kulm – Top of Interlaken — incl. in pass"
        },
        {
          "sourceId": "jb_jtp",
          "quote": "Harder funicular (HB)\nInterlaken - Harder Kulm"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Schynige Platte",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Schynige Platte – Top of Swiss Tradition — incl. in pass"
        },
        {
          "sourceId": "jb_jtp",
          "quote": "Schynige Platte Railway (SPB)\nWilderswil - Schynige Platte"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Männlichen",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Grindelwald-Männlichen Gondola Cableway (GGM)\nGrindelwald Terminal - Männlichen"
        },
        {
          "sourceId": "jb_jtp",
          "quote": "Aerial cableway Wengen Männlichen (LWM)\nWengen - Männlichen"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Winteregg-Mürren",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Winteregg-Mürren – Top of Family — incl. in pass"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Kleine Scheidegg",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Lauterbrunnen, Wengen and Kleine Scheidegg — incl. in pass"
        },
        {
          "sourceId": "jb_jtp",
          "quote": "Jungfrau Railway (JB)\nKleine Scheidegg - Eigergletscher"
        },
        {
          "sourceId": "jb_jtp",
          "quote": "Eiger Express (EE)\nGridelwald Terminal - Eigergletscher"
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Schilthorn",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "With the Jungfrau Travel Pass, you also benefit from a 20% discount on tickets for the Mürren–Schilthorn and Mürren–Allmendhubel routes."
        }
      ]
    },
    {
      "mode": "discount",
      "discount": {
        "kind": "percent",
        "value": 20
      },
      "nameInTerms": "Allmendhubel",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "With the Jungfrau Travel Pass, you also benefit from a 20% discount on tickets for the Mürren–Schilthorn and Mürren–Allmendhubel routes."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Jungfraujoch – Top of Europe",
      "offer": {
        "kind": "other",
        "text": "可用特惠價購買銜接票（connecting ticket），Eigergletscher 往返 Jungfraujoch 特價 CHF 63 起（2026-05-01 至 2026-10-31 期間為 CHF 89 起）"
      },
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Jungfraujoch – Top of Europe at a special price: «connecting ticket» from CHF 63 (CHF 89 from 01.05.–31.10.2026)"
        },
        {
          "sourceId": "jb_jtp",
          "quote": "Jungfraujoch - Top of Europe at a special price:\nEigergletscher - Jungfraujoch return at the special price from just\nCHF 63"
        }
      ]
    },
    {
      "nameInTerms": "Top of Europe Shops",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "出示票券可於 Top of Europe Shops Jungfraujoch、Grindelwald Terminal、Grindelwald-First 以及 Interlaken 的 Top of Europe 旗艦店享 10% 折扣（Lindt & Sprüngli、SWATCH 及 Cosmetics Chalet 除外）",
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "On presentation of your pass, you receive a 10% discount in the Top of Europe Shops Jungfraujoch, Grindelwald Terminal and Grindelwald-First, as well as in the Top of Europe Flagship Store Interlaken (excl. Lindt & Sprüngli, SWATCH and Cosmetics Chalet)."
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Bernese Oberland Railway (BOB)"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Interlaken Ost - Lauterbrunnen"
            },
            {
              "nameInTerms": "Interlaken Ost - Grindelwald"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "官網沒寫清楚能不能搭，搭之前請先確認",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "Bernese Oberland Railway (BOB)\nInterlaken Ost - Lauterbrunnen\nInterlaken Ost - Grindelwald"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Wengernalp Railway (WAB)"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Lauterbrunnen - Kleine Scheidegg - Grindelwald"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "官網沒寫清楚能不能搭，搭之前請先確認",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "Wengernalp Railway (WAB)\nLauterbrunnen - Kleine Scheidegg - Grindelwald"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "The Lauterbrunnen-Mürren Rail & Cableway (BLM)"
          }
        ],
        "modes": [
          "rail",
          "ropeway"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Lauterbrunnen - Grütschalp"
            },
            {
              "nameInTerms": "Grütschalp - Winteregg - Mürren"
            }
          ]
        },
        "certainty": "unclear",
        "certaintyNote": "官網沒寫清楚能不能搭，搭之前請先確認",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "The Lauterbrunnen-Mürren Rail & Cableway (BLM)\nLauterbrunnen - Grütschalp\nGrütschalp - Winteregg - Mürren"
          }
        ]
      },
      {
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "listed_stations",
          "label": "section",
          "stations": [
            {
              "nameInTerms": "Interlaken Ost"
            },
            {
              "nameInTerms": "Interlaken West"
            },
            {
              "nameInTerms": "Brienz"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "Rail connections\nInterlaken Ost - Interlaken West\nInterlaken Ost - Brienz"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "BLS"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Cruise Thunersee BLS"
            }
          ]
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "Cruise Thunersee BLS"
          },
          {
            "sourceId": "jb_jtp",
            "quote": "Thun: 14.12.2025–12.12.2026"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "BLS"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "listed_lines",
          "lines": [
            {
              "nameInTerms": "Cruisse Brienzersee BLS"
            }
          ]
        },
        "certainty": "stated",
        "certaintyNote": "布里恩茨湖遊船營運期間為 2026-04-03 至 2026-12-06",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "Cruisse Brienzersee BLS"
          },
          {
            "sourceId": "jb_jtp",
            "quote": "Brienz: 03.04.–06.12.2026"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "GrindelwaldBus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "GrindelwaldBus 市區路線"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "GrindelwaldBus The local routes of GrindelwaldBus are included in the Jungfrau Travel Pass."
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "GrindelwaldBus lines 126, 127, 128",
        "kind": "not_covered",
        "note": "登山路線 Grindelwald Bahnhof–Bussalp/Waldspitz/Grosse Scheidegg（126、127、128 線）不包含在此票券範圍內",
        "evidence": [
          {
            "sourceId": "jb_jtp",
            "quote": "The mountain routes Grindelwald Bahnhof–Bussalp/Waldspitz/Grosse Scheidegg (lines 126, 127, 128) are excluded and therefore not valid."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "refund": {
      "kind": "non_refundable",
      "note": "營業時間或時刻表如有變動，持票人不得要求延長、換票、退票或部分退款",
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Operating hours or timetables are subject to change and do not entitle the holder to an extension, exchange, return, refund or partial refund of the passes."
        }
      ]
    },
    "note": "現有票券可於少女峰鐵路人工售票處購買緊接在後的 1 天延長日（成人 CHF 45、優待票 CHF 35、兒童免費），查票時須同時出示原票券與延長日票",
    "evidence": [
      {
        "sourceId": "jb_jtp",
        "quote": "Extension day Jungfrau Travel Pass\n1 additional day directly following your existing pass¹. Available at staffed sales points of the Jungfrau Railways.\nAdults: CHF 45.– / CHF 35.– (reduced) · Children: free of charge\n¹ The extension day directly follows the validity of the existing pass. For inspections, the existing pass and the extension day must be presented together."
      }
    ]
  },
  "makerNotes": [
    {
      "field": "transportCoverage.rules.certaintyNote",
      "text": "程式檢查或 AI 核對沒通過：檔案明確列出「Bernese Oberland Railway (BOB) Interlaken Ost - Lauterbrunnen Interlaken Ost - Grindelwald」。"
    },
    {
      "field": "transportCoverage.rules.certaintyNote",
      "text": "程式檢查或 AI 核對沒通過：檔案明確列出「Wengernalp Railway (WAB) Lauterbrunnen - Kleine Scheidegg - Grindelwald」。"
    },
    {
      "field": "transportCoverage.rules.certaintyNote",
      "text": "程式檢查或 AI 核對沒通過：檔案明確列出「The Lauterbrunnen-Mürren Rail & Cableway (BLM) Lauterbrunnen - Grütschalp Grütschalp - Winteregg - Mürren」。"
    }
  ],
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "jungfrau.ch",
      "url": "https://www.jungfrau.ch/en-gb/jungfrau-travel-pass/",
      "obtain": "digital",
      "note": "線上購買後會透過確認電子郵件收到 PDF 格式的票券，可直接以手機出示 QR code，無需列印紙本",
      "evidence": [
        {
          "sourceId": "jb_jtp",
          "quote": "Convenient and digital: buy online, receive the QR code on your smartphone – and you’re good to go. No further tickets required."
        },
        {
          "sourceId": "jb_jtp",
          "quote": "You will receive the Jungfrau Travel Pass in the confirmation email as a PDF. The ticket can be presented as a mobile ticket on the smartphone without printing."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Jungfrau Travel Pass（少女峰鐵路官網）",
    "source_url": "https://www.jungfrau.ch/en-gb/jungfrau-travel-pass/",
    "fetched_at": "2027-01-01T09:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "jb_jtp",
      "tier": "terms",
      "name": "Jungfrau Travel Pass（少女峰鐵路官網）",
      "url": "https://www.jungfrau.ch/en-gb/jungfrau-travel-pass/",
      "fetched_at": "2027-01-01T09:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Jungfrau Travel Pass",
  "applicableArea": {
    "cities": [
      "因特拉肯"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（gemini-3.8-flash），經程式檢查與 AI 核對，每條規則附原文。少女峰地區火車、First、Harder Kulm、Schynige Platte、圖恩湖與布里恩茨湖船連續 6 天任搭；少女峰頂要另買特價連接票。",
  "review": {
    "model": "gemini-3.8-flash",
    "checkedAt": "2026-12-09T11:29:47.000Z",
    "method": "autocheck+ai_verify"
  }
});
