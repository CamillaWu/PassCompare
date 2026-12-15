import { PassSchema, type Pass } from "../../types/schema";

/**
 * Go City New York Essentials Pass 3 choices：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish nyc_gc_essentials 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-nyc_gc_essentials-2026-12-11T13-12-50；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const GOCITY_NYC_ES: Pass = PassSchema.parse({
  "id": "pass_ATT_NYC_GCES",
  "name": "Essentials 選 3 個",
  "category": "attraction",
  "price": 99,
  "validity": {
    "type": "consecutive_days",
    "days": 30
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "觀景台",
      "nameInTerms": "Empire State Building Observation Deck",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Empire State Building Observation Deck｜單買 $66｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED｜Sunset entry available"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "觀景台",
      "nameInTerms": "Edge Immersive Observation Deck",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Edge Immersive Observation Deck｜單買 $68.51｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "觀景台",
      "nameInTerms": "Top of the Rock Observatory",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Top of the Rock Observatory｜單買 $60｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 1,
      "quotaGroup": "觀景台",
      "nameInTerms": "One World Observatory",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "One World Observatory｜單買 $51｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED｜Sunset entry available"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "American Museum of Natural History",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "American Museum of Natural History｜單買 $43｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Museum of Modern Art (MoMA)",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Museum of Modern Art (MoMA)｜單買 $30｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Must See"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "9/11 Memorial and Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        },
        {
          "kind": "reservation_required",
          "note": "要先預約（Go City 官網景點清單標預約 REQUIRED）"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "9/11 Memorial and Museum｜單買 $36｜Explorer+Essentials+All-Inclusive｜預約 REQUIRED"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Intrepid Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Intrepid Museum｜單買 $38｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Central Park Full Day Bike Rental by Unlimited Biking",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Central Park Full Day Bike Rental by Unlimited Biking｜單買 $51.69｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Madame Tussauds New York + Jumanji: Safari Tours 4D Expedition",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Madame Tussauds New York + Jumanji: Safari Tours 4D Expedition｜單買 $37.02｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "The Museum of Broadway",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "The Museum of Broadway｜單買 $42.82｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Brand New!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Mercer Labs – Museum of Art and Technology",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Mercer Labs – Museum of Art and Technology｜單買 $56.62｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Free gift!"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Circle Line NYC Landmarks Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Circle Line NYC Landmarks Cruise｜單買 $45｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Statue at Sunset Cruise",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Statue at Sunset Cruise｜單買 $34｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Exclusive to Go City"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "quotaGroup": "其他景點",
      "nameInTerms": "Guggenheim Museum",
      "conditions": [
        {
          "kind": "once_per_pass"
        }
      ],
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Guggenheim Museum｜單買 $30｜Explorer+Essentials+All-Inclusive｜預約 NONE"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
        },
        {
          "sourceId": "gc_sites",
          "quote": "來源：https://gocity.com/en/new-york/attractions?productType=all-inclusive （頁面內嵌商品資料 getOffersForDestination，共 109 項）。每行：景點名｜官網寫的不用通票單買成人價｜哪種票可用（All-Inclusive／Explorer／Essentials）｜要不要預約｜頁面標籤。Essentials 的 15 項分兩組：觀景台 4 個（Empire State、Edge、Top of the Rock、One World）選 1，其他選 2（依比較表「1 viewing deck + 2 top attractions」）。擷取 2026-12-10（台灣時間），Camilla 的 Mac 內建瀏覽器。"
        },
        {
          "sourceId": "gc_price",
          "quote": "Sorry, you can only visit each attraction once per life of your pass."
        },
        {
          "sourceId": "gc_terms",
          "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Mercer Labs – Museum of Art and Technology",
      "offer": {
        "kind": "gift",
        "text": "官網標註 Free gift!，沒寫是什麼"
      },
      "note": "只顯示、不算錢",
      "evidence": [
        {
          "sourceId": "gc_sites",
          "quote": "Mercer Labs – Museum of Art and Technology｜單買 $56.62｜Explorer+Essentials+All-Inclusive｜預約 NONE｜Free gift!"
        }
      ]
    }
  ],
  "purchaseNotes": {
    "activationDeadline": {
      "monthsAfterPurchase": 12
    },
    "refund": {
      "kind": "not_after_activation",
      "note": "沒啟用的票，買後 90 天內可退；2026-05-01 以前買的是 30 天；啟用後不能退",
      "evidence": [
        {
          "sourceId": "gc_price",
          "quote": "How can I get a refund? Our cancelation policy gives you 90 days from your purchase date to return any non-activated passes. If you purchased before May 1, 2026, you'll still be entitled to our 30-day refund policy."
        },
        {
          "sourceId": "gc_price",
          "quote": "Free cancellation within 90 days of purchase: Yes / Yes / Yes"
        }
      ]
    },
    "note": "價格是大人（3～12 歲兒童票價格另計，這次沒讀）。分兩組：觀景台 4 選 1、其他 11 項選 2，合計 3 個；某一組選滿後那組就不能再進（條款）。哪 4 個算觀景台是依名稱（Empire State、Edge、Top of the Rock、One World），原文只寫「1 viewing deck + 2 top attractions」沒逐項列。買後一年內要啟用、啟用後 30 天內用完。每個景點在票的有效期間只能進一次（FAQ）。不含大眾運輸（FAQ）。票不能轉讓或給別人用。沒啟用的票買後 90 天內可退（2026-05-01 以前買的是 30 天）。官網景點清單的預約欄標 REQUIRED 的要先預約。條款全文（2026-09）搜尋過，沒有像倫敦那樣的金額上限（credits／purse value）段落，所以全包票沒有金額上限可填。",
    "evidence": [
      {
        "sourceId": "gc_price",
        "quote": "Pass validity: Valid for one year from date of purchase（三種都是）"
      },
      {
        "sourceId": "gc_terms",
        "quote": "Your pass will be activated on the date when you first use it at an attraction (the activation date). Your pass can be activated at any time during the period of 12 months starting from the date of purchase (a period of 24 months for passes purchased before 1 April 2025)."
      },
      {
        "sourceId": "gc_price",
        "quote": "Sorry, you can only visit each attraction once per life of your pass."
      },
      {
        "sourceId": "gc_terms",
        "quote": "Admission to attractions is subject to the pass being valid. All attractions are required to accept admission as outlined in the attraction offer for the pass purchased, subject to their normal admission criteria. You may only visit an attraction on one occasion on each pass."
      },
      {
        "sourceId": "gc_price",
        "quote": "While our passes don't include public transport, they do have a variety of tours and sightseeing buses to choose from."
      },
      {
        "sourceId": "gc_price",
        "quote": "Can other people use my pass? ... Our passes cannot be resold or used by more than one person."
      },
      {
        "sourceId": "gc_price",
        "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
      },
      {
        "sourceId": "gc_price",
        "quote": "Essentials Pass Your Essentials Pass consists of 2 groups of attractions with a fixed number of choices per group. Once you have visited the maximum number of choices per group, your pass will no longer permit entry to the remaining attractions in that group."
      },
      {
        "sourceId": "gc_price",
        "quote": "Explorer Pass: Pick how many attractions you want to visit - choose from 105 attractions."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Go City 紐約官網（gocity.com）",
      "url": "https://gocity.com/en/new-york/passes/essentials",
      "evidence": [
        {
          "sourceId": "gc_price",
          "quote": "來源：https://gocity.com/en/new-york/passes/essentials"
        },
        {
          "sourceId": "gc_price",
          "quote": "Essentials Pass: Choose 1 viewing deck + 2 top attractions. Choose your attractions anytime, no need to decide upfront."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Go City New York 票種、價格與 FAQ（官網）",
    "source_url": "https://gocity.com/en/new-york/passes/all-inclusive",
    "fetched_at": "2026-12-10T03:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "gc_price",
      "tier": "terms",
      "name": "Go City New York 票種、價格與 FAQ（官網）",
      "url": "https://gocity.com/en/new-york/passes/all-inclusive",
      "fetched_at": "2026-12-10T03:00:00Z"
    },
    {
      "id": "gc_sites",
      "tier": "terms",
      "name": "Go City New York 景點清單（官網）",
      "url": "https://gocity.com/en/new-york/attractions?productType=all-inclusive",
      "fetched_at": "2026-12-10T03:00:00Z"
    },
    {
      "id": "gc_terms",
      "tier": "terms",
      "name": "Go City New York 使用條款（官網，節錄）",
      "url": "https://gocity.com/en/new-york/terms",
      "fetched_at": "2026-12-10T03:00:00Z"
    }
  ],
  "flags": [],
  "groupName": "Go City 紐約",
  "applicableArea": {
    "cities": [
      "紐約"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（），經程式檢查與 AI 核對，每條規則附原文。觀景台、自由女神遊船等 15 個熱門景點分組選 3 個，第一次使用起 30 天；不含地鐵公車。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-11T13:15:25.083Z",
    "method": "autocheck+session_read"
  }
});
