import { PassSchema, type Pass } from "../../types/schema";

/**
 * Hakone Freepass（新宿出發 2 日）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish hk_freepass_shinjuku_2d 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-hk_freepass_shinjuku_2d-2026-12-09T19-27-53；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Hakone Tozan Bus、KANKO SHISETSU-MEGURI Bus、Odak
 *   - 起算方式：條款沒寫，留空（決定：12-09 Camilla 選甲）
 */
export const HAKONE_FREEPASS_SHINJUKU_2D: Pass = PassSchema.parse({
  "id": "pass_TRN_HKN_FREE_SJK2",
  "name": "新宿出發 2 日",
  "category": "transport",
  "price": 7100,
  "validity": {
    "type": "consecutive_days",
    "days": 2
  },
  "coverage": [],
  "perks": [
    {
      "nameInTerms": "Hakone Yuryo (Public bath)",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Yuryo (Public bath)"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Yuryo (Private bath)",
      "offer": {
        "kind": "amount",
        "value": 600
      },
      "note": "包廂每間 120 分鐘折 ¥600（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Yuryo (Private bath)"
        }
      ]
    },
    {
      "nameInTerms": "Kappa Tengoku",
      "offer": {
        "kind": "amount",
        "value": 90
      },
      "note": "大人折 ¥90、兒童折 ¥40（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Kappa Tengoku"
        }
      ]
    },
    {
      "nameInTerms": "Yunosato Okada (with towel)",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人、兒童都折 ¥200（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Yunosato Okada (with towel)"
        }
      ]
    },
    {
      "nameInTerms": "Tenzan Toji-kyo",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "大人折 ¥100、兒童折 ¥50（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Tenzan Toji-kyo"
        }
      ]
    },
    {
      "nameInTerms": "Tonosawa Ichinoyu Honkan",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Tonosawa Ichinoyu Honkan"
        }
      ]
    },
    {
      "nameInTerms": "Hidamari Ichinoyu",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hidamari Ichinoyu"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Kowaki-en Yunessun / Mori-no-Yu (Passport)",
      "offer": {
        "kind": "amount",
        "value": 500
      },
      "note": "國中以上折 ¥500、兒童折 ¥300（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Kowaki-en Yunessun / Mori-no-Yu"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Yutowa",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "日歸溫泉折 ¥100，只限週末與假日，新年、黃金週、盂蘭盆節除外（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Yutowa"
        }
      ]
    },
    {
      "nameInTerms": "Sengokuhara Shinanoki Ichinoyu",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Sengokuhara Shinanoki Ichinoyu"
        }
      ]
    },
    {
      "nameInTerms": "Susukinohara Ichinoyu",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Susukinohara Ichinoyu"
        }
      ]
    },
    {
      "nameInTerms": "Fuji Hakkei-no-Yu",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Fuji Hakkei-no-Yu"
        }
      ]
    },
    {
      "nameInTerms": "Day-trip Onsen Ryuguden Main Building",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "9 折（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Day-trip Onsen Ryuguden Main Building"
        }
      ]
    },
    {
      "nameInTerms": "Konohana-no-Yu (Public bath)",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Konohana-no-Yu (Public bath)"
        }
      ]
    },
    {
      "nameInTerms": "Konohana-no-Yu (Private bath)",
      "offer": {
        "kind": "amount",
        "value": 300
      },
      "note": "包廂每間 60 分鐘折 ¥300（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Konohana-no-Yu (Private bath)"
        }
      ]
    },
    {
      "nameInTerms": "Tennen Onsen Kiraku-bo",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "1 日券／夜間券：大人折 ¥200、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Tennen Onsen Kiraku-bo"
        }
      ]
    },
    {
      "nameInTerms": "Suzuhiro Kamaboko Suzunari Market",
      "offer": {
        "kind": "other",
        "text": "客製印章魚板（Puri-Kama）印製費 ¥1,491 → ¥1,058"
      },
      "note": "含稅（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Suzuhiro Kamaboko Suzunari Market"
        }
      ]
    },
    {
      "nameInTerms": "Kanagawa Prefectural Museum of Natural History",
      "offer": {
        "kind": "amount",
        "value": 110
      },
      "note": "20 歲以上非學生折 ¥110；未滿 20 歲與學生折 ¥100；高中生與 65 歲以上不折；國中以下免費（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Kanagawa Prefectural Museum of Natural History"
        }
      ]
    },
    {
      "nameInTerms": "Honma Yosegi Art Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "大人、兒童都折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Honma Yosegi Art Museum"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Local Museum",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "大人、國中小學生都折 ¥50（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Local Museum"
        }
      ]
    },
    {
      "nameInTerms": "Okada Museum of Art",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "折 ¥200（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Okada Museum of Art"
        }
      ]
    },
    {
      "nameInTerms": "The Hakone Open-Air Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "The Hakone Open-Air Museum"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Museum of Art",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200；高中、大學生折 ¥100（要學生證）；國中以下免費（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Museum of Art"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Venetian Glass Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Venetian Glass Museum"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Bushi no Sato Museum",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "折 ¥50；目前休館，沒說何時恢復（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Bushi no Sato Museum"
        }
      ]
    },
    {
      "nameInTerms": "Pola Museum of Art",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人與高中、大學生折 ¥200；國中小學生免費（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Pola Museum of Art"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Lalique Museum",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "折 ¥200（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Lalique Museum"
        }
      ]
    },
    {
      "nameInTerms": "Narukawa Art Museum",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人與高中、大學生折 ¥200；國中小學生折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Narukawa Art Museum"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Ekiden Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Ekiden Museum"
        }
      ]
    },
    {
      "nameInTerms": "Sano Art Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "大人折 ¥100、國中小學生折 ¥50；票價依展覽而定（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Sano Art Museum"
        }
      ]
    },
    {
      "nameInTerms": "Odawara Castle Keep",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "一般票折 ¥100、國中小學生折 ¥30（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Odawara Castle Keep"
        }
      ]
    },
    {
      "nameInTerms": "Tokiwagi Gate SAMURAI Museum",
      "offer": {
        "kind": "amount",
        "value": 30
      },
      "note": "一般票折 ¥30、國中小學生折 ¥10（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Tokiwagi Gate SAMURAI Museum"
        }
      ]
    },
    {
      "nameInTerms": "Odawara Castle NINJA Museum (History Museum)",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "一般票折 ¥50、國中小學生折 ¥20（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Odawara Castle NINJA Museum (History Museum)"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Shrine Treasure House",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "大人折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Shrine Treasure House"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Sekisho (Checkpoint) & Hakone Sekisho Museum",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "大人折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Sekisho (Checkpoint) & Hakone Sekisho Museum"
        }
      ]
    },
    {
      "nameInTerms": "Mishima Taisha Shrine Treasure House",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Mishima Taisha Shrine Treasure House"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Gora Park",
      "offer": {
        "kind": "other",
        "text": "入園免費（原文寫 Free）"
      },
      "note": "入場費欄寫 Free（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Gora Park"
        }
      ]
    },
    {
      "nameInTerms": "Nicolai Bergmann Hakone Gardens",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人與學生（國中、高中、大學）折 ¥200，只限現場購買（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Nicolai Bergmann Hakone Gardens"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Botanical Garden of Wetlands",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Botanical Garden of Wetlands"
        }
      ]
    },
    {
      "nameInTerms": "Chichibunomiya Memorial Park",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "折 ¥50（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Chichibunomiya Memorial Park"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Putter Golf",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "每場 9 洞折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Putter Golf"
        }
      ]
    },
    {
      "nameInTerms": "Forest Adventure Hakone",
      "offer": {
        "kind": "amount",
        "value": 300
      },
      "note": "折 ¥300（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Forest Adventure Hakone"
        }
      ]
    },
    {
      "nameInTerms": "HAKONATURE BASE (CAFÉ LOUNGE)",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "咖啡折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "HAKONATURE BASE (CAFÉ LOUNGE)"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Hotel Kowakien",
      "offer": {
        "kind": "amount",
        "value": 500
      },
      "note": "午餐自助餐折 ¥500（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Hotel Kowakien"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Gora Park Craft House",
      "offer": {
        "kind": "percent",
        "value": 5
      },
      "note": "所有體驗 95 折（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Gora Park Craft House"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Miyagino International Trout Fishing Ground",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "釣魚池入場折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Miyagino International Trout Fishing Ground"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Sengokuhara Prince Hotel (Tennis Courts)",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "每面每小時 9 折（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Sengokuhara Prince Hotel (Tennis Courts)"
        }
      ]
    },
    {
      "nameInTerms": "Hakone-en Aquarium",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "9 折（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone-en Aquarium"
        }
      ]
    },
    {
      "nameInTerms": "Hakone-en (Kuzuryu Forest)",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "折 ¥50（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone-en (Kuzuryu Forest)"
        }
      ]
    },
    {
      "nameInTerms": "Hakone-en (Golf Driving Range)",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "每籃（30 球）折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone-en (Golf Driving Range)"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Hotel (Kayak Tour & Kayak Rental)",
      "offer": {
        "kind": "percent",
        "value": 5
      },
      "note": "95 折（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Hotel (Kayak Tour & Kayak Rental)"
        }
      ]
    },
    {
      "nameInTerms": "Mori no Fureai Kan (Forest Information Center)",
      "offer": {
        "kind": "amount",
        "value": 50
      },
      "note": "大人折 ¥50、兒童折 ¥100（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Mori no Fureai Kan (Forest Information Center)"
        }
      ]
    },
    {
      "nameInTerms": "Mishima Skywalk",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "大人折 ¥100；國中、高中生折 ¥50；小學生折 ¥20（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Mishima Skywalk"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Cafe",
      "offer": {
        "kind": "amount",
        "value": 30
      },
      "note": "飲料（咖啡、紅茶）折 ¥30（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Cafe"
        }
      ]
    },
    {
      "nameInTerms": "Odakyu Hakone Highland Hotel",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "飯店交誼廳 9 折，有黑名單日期；長期整修中休館（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Odakyu Hakone Highland Hotel"
        }
      ]
    },
    {
      "nameInTerms": "Gotemba Premium Outlets",
      "offer": {
        "kind": "other",
        "text": "附贈優惠券冊（各種折扣與優惠）"
      },
      "note": "Complimentary coupon sheet（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Gotemba Premium Outlets"
        }
      ]
    },
    {
      "nameInTerms": "Odakyu Hotel de Yama",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "午餐 9 折，5 月 1 日～5 月 31 日除外（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Odakyu Hotel de Yama"
        }
      ]
    },
    {
      "nameInTerms": "RYO",
      "offer": {
        "kind": "other",
        "text": "送 Hakone Freepass 專屬菜單的飲料 1 杯"
      },
      "note": "原文 One complimentary drink（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "RYO"
        }
      ]
    },
    {
      "nameInTerms": "Fujino Kirameki Fujigotemba",
      "offer": {
        "kind": "other",
        "text": "三選一：柴火組折 ¥500／90 分鐘帳篷桑拿折 ¥2,200／延後 1 小時退房"
      },
      "note": "Choose one of the following offers（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Fujino Kirameki Fujigotemba"
        }
      ]
    },
    {
      "nameInTerms": "NINJA BUS",
      "offer": {
        "kind": "amount",
        "value": 200
      },
      "note": "大人折 ¥200、兒童折 ¥100；要預約（有空位時當天現場也可）（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "NINJA BUS"
        }
      ]
    },
    {
      "nameInTerms": "Hakone Sightseeing Cruise - First Class Special Cabin (One-way)",
      "offer": {
        "kind": "amount",
        "value": 100
      },
      "note": "普通船票（單程）大人折 ¥100、兒童折 ¥50（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Hakone Sightseeing Cruise - First Class Special Cabin (One-way)"
        }
      ]
    },
    {
      "nameInTerms": "Komagatake Ropeway",
      "offer": {
        "kind": "percent",
        "value": 10
      },
      "note": "來回票 9 折（官網優惠清單 2026-11-20 版，內容可能不預告變更）",
      "evidence": [
        {
          "sourceId": "hakonedisc",
          "quote": "Komagatake Ropeway"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Odakyu"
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
              "nameInTerms": "Shinjuku"
            },
            {
              "nameInTerms": "Odawara"
            }
          ],
          "incomplete": false
        },
        "certainty": "stated",
        "maxRides": 2,
        "evidence": [
          {
            "sourceId": "hakone",
            "quote": "The Hakone Freepass departing from Shinjuku includes a round-trip ticket for use between Shinjuku and Odawara."
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Tozan Train"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "hakone",
            "quote": "Hakone Tozan Train"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Tozan Cable Car"
          }
        ],
        "modes": [
          "rail"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "hakone",
            "quote": "Hakone Tozan Cable Car"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Ropeway"
          }
        ],
        "modes": [
          "ropeway"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "hakone",
            "quote": "Hakone Ropeway"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Sightseeing Cruise"
          }
        ],
        "modes": [
          "ferry"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "hakone",
            "quote": "Hakone Sightseeing Cruise"
          }
        ]
      },
      {
        "operators": [
          {
            "nameInTerms": "Hakone Tozan Bus"
          },
          {
            "nameInTerms": "KANKO SHISETSU-MEGURI Bus"
          },
          {
            "nameInTerms": "Odakyu Highway Bus"
          },
          {
            "nameInTerms": "Tokai Bus"
          }
        ],
        "modes": [
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "只含「指定區域」（designated areas）的巴士；原文沒列出路線或站名（地圖是圖片）"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫 designated areas，沒列範圍",
        "evidence": [
          {
            "sourceId": "hakone",
            "quote": "Hakone Tozan Bus (designated areas)"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Limited Express Romancecar",
        "kind": "surcharge",
        "note": "搭浪漫特快要另外買特急券（Shinjuku–Hakone-Yumoto 單程 +¥1,200 起）",
        "evidence": [
          {
            "sourceId": "hakone",
            "quote": "A separate Limited Express Romancecar ticket is required to use the Romancecar."
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "paymentMethods": [
      "cash",
      "ic_card",
      "credit_card"
    ],
    "note": "兒童價適用 6～11 歲（6 歲以下不用買票）。這張是「From Shinjuku」2 日版；頁面同時有新宿出發（含新宿～小田原來回）與小田原出發（只含箱根區）兩種。數位票退款規則依票種，沒有「退款」鈕就原則上不能退。日本人的優惠票條款只有日文 PDF，沒讀。",
    "evidence": [
      {
        "sourceId": "hakone",
        "quote": "In addition to cash, you can use an IC card (PASMO/Suica) or any of the following credit cards at ticket vending machines: American Express, Diners Club, JCB, MasterCard and Visa."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "EMot Online Tickets",
      "obtain": "digital",
      "deviceRestriction": "數位票只能用智慧型手機（日本兒童手機不行）；一支手機同時只能用一張，每張一人，帶小孩要選 For Group 或轉讓",
      "evidence": [
        {
          "sourceId": "hakone",
          "quote": "Access the ticket site (EMot Online Tickets) from the “Buy Ticket Online” button, and enter the necessary information to make the purchase."
        }
      ]
    },
    {
      "kind": "counter",
      "name": "Odakyu Sightseeing Service Center",
      "obtain": "physical",
      "note": "給紙本票",
      "evidence": [
        {
          "sourceId": "hakone",
          "quote": "Buy the Hakone Freepass at a Odakyu Sightseeing Service Center or vending machine. A paper ticket will be issued."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Hakone Freepass｜Odakyu Railway",
    "source_url": "https://odakyu-global.com/passes/hakone-freepass/",
    "fetched_at": "2026-12-10T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "hakone",
      "tier": "terms",
      "name": "Hakone Freepass｜Odakyu Railway",
      "url": "https://odakyu-global.com/passes/hakone-freepass/",
      "fetched_at": "2026-12-10T00:00:00Z"
    },
    {
      "id": "hakonedisc",
      "tier": "terms",
      "name": "Hakone Freepass Discounts and Perks List（優惠設施清單 PDF）",
      "url": "https://odakyu-global.com/_wp/wp-content/uploads/2026/11/d4fecb11681c77ac8aea6a21cbbc9cbb.pdf",
      "fetched_at": "2026-12-10T00:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Hakone Freepass",
  "applicableArea": {
    "cities": [
      "東京",
      "箱根"
    ],
    "region": "東京＋箱根"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查，每條規則附原文；還沒有獨立 AI 核對。新宿⇔小田原來回小田急，加箱根登山電車、纜車、空中纜車、海賊船，連續 2 天；浪漫特快要另買特急券；箱根巴士只寫指定區域。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:15.310Z",
    "method": "autocheck+session_read"
  }
});
