# \[API & Prompt\]票券通卡比價王：API & Prompt 規格書 

- **文件版本：** 1\.2

- **日期：** 2025年8月22日

- **目標讀者：** 前端工程師、後端工程師

## 1\. 總覽 (Overview)

### 1\.1 文件目的

本文件旨在提供一份清晰、無歧義的 API 契約，定義所有客戶端 (前端) 與伺服器 (後端) 之間的數據交換格式與端點 (Endpoint) 行為。它的核心目的是促進平行開發、簡化測試，並成為前後端團隊協作的單一事實來源 (Single Source of Truth)。

### 1\.2 基礎 URL (Base URL)

所有 API 端點都應基於以下基礎 URL。

`<https://api.your-domain.com/v1>`

### 1\.3 認證 (Authentication)

(待定義) 目前所有端點暫時為公開，未來導入使用者系統後將在此定義認證機制（例如：Bearer Token）。

### 1\.4 錯誤處理 (Error Handling)

當 API 請求因伺服器端或上游服務問題而失敗時，後端應回傳一個標準化的 JSON 錯誤物件。前端應根據 `errorCode` 來顯示對應的提示訊息。

**標準錯誤回應格式**

```json
{
  "errorCode": "ERROR_CODE_STRING",
  "message": "A human-readable description of the error."
}
```

**通用錯誤碼清單 (Global Error Codes)**

| HTTP 狀態 | **Error Code** | **說明** | 
|---|---|---|
| 400 Bad Request | `INVALID_REQUEST` | 客戶端發送的請求格式有誤、缺少必要參數，或參數值不符合規範。 | 
| 404 Not Found | `NO_DATA_FOUND` | 根據請求的條件，伺服器找不到任何對應的資源。 | 
| 500 Int. Server Error | `INTERNAL_SERVER_ERROR` | 伺服器內部發生未預期的錯誤，這不是客戶端的責任。 | 
| 504 Gateway Timeout | `UPSTREAM_TIMEOUT` | 伺服器作為閘道或代理，未能及時從上游服務（如 Gemini API）獲得回應。 | 

### 1\.5 命名規約（IDs / 欄位）

- 欄位採 **snake_case**（例：`generated_at`,`last_update`）。

- 所有 ID 採 **UPPER_SNAKE + 連號**：前綴代表類型與地域。

   - 景點：ATTR_TYO_0001

   - 單張門票：TKT_SKYTREE_0001

   - 景點通票：PASS_ATT_TYO_0001

   - 交通票群組：PASS_G_TRN_TYO_SUBWAY

   - 交通票變體：PASS_TRN_TYO_0001

---

## 2\. 端點規格 (Endpoint Specifications)

+ ### 2\.1 GET /api/search - 獲取城市旅遊資源

   - **功能描述**

      此端點是整個應用的數據入口。它接收使用者想查詢的城市名稱，透過後端 AI 搜尋引擎（結合大型語言模型與 Google Search grounding）即時獲取該城市所有相關的旅遊資源，並以結構化的 JSON 格式回傳。回傳的資料是前端建構左側「景點資源庫」所需的所有資訊，包含景點、門票、通票與交通票券。

   - **請求 (Request)**

      - **HTTP Method**: `GET`

      - **Path**: `/api/search`

   + **請求參數 (Query Parameters)**

      

      | 欄位名稱 | 型別 | 必填 | 說明 | 
      |---|---|---|---|
      | `q` | string | Y | 使用者輸入的目標城市名稱。範例：`q=東京`。 | 
      | `lang` | string | N | 回應語言（`BCP 47`；預設 `zh-TW`），例：`en`、`ja`、`zh-TW` | 
      

   - **回應 (Response)**

      - 成功回應 (200 OK): 當成功根據 `q` 參數找到對應城市的旅遊資源時，伺服器會回傳 `HTTP 200 OK` 狀態碼，並附帶一個 `Content-Type: application/json` 的回應主體。

   + **回應主體 Schema (Response Body Schema)**

      這個 JSON 物件是前端渲染整個「景點資源庫」的唯一資料來源，其結構經過精心設計，以確保數據的精確性和可擴展性。

      以下是完整的 JSON 物件結構定義。

      ```json
      {
        "meta": {
          "generated_at": "2025-08-21T08:15:30Z",
          "source_count": 12,
          "flags": []  
        },
        "locationInfo": {
          "cityName": "東京",
          "countryName": "日本",
          "currencyCode": "JPY",
          "currencySymbol": "¥"
        },
        "attractions": [
          {
            "id": "attr_TYO_001",
            "name": "東京晴空塔",
            "isPopular": true,
            "description": "位於東京墨田區的電波塔與瞭望台...",
            "imageUrl": "https://example.com/skytree.jpg",
            "officialWebsite": "https://www.tokyo-skytree.jp/",
            "ticketOptions": [
              {
                "id": "tkt_SKYTREE_01",
                "name": "天望甲板 + 天望回廊 (成人)",
                "price": 3100,
                "description": "成人票，含回廊",
                "termsUrl": "https://...",
                "buyUrl": "https://...",
                "coveredByPasses": [
                  { "passId": "pass_ATT_TYO_01", "passName": "東京樂享周遊券" }
                ],
                "lastUpdate": "2025-08-20T16:05:00Z"
              }
            ]
          }
        ],
        "attractionPasses": [
          {
            "id": "pass_ATT_TYO_01",
            "name": "東京樂享周遊券",
            "price": 5000,
            "validityDescription": "啟用後連續7天內有效",
            "coveredTicketIds": ["tkt_SKYTREE_01", "tkt_TOWER_01"],
            "hasFastPass": false,
            "termsUrl": "https://...",
            "buyUrl": "https://...",
            "lastUpdate": "2025-08-20T16:05:00Z"
          }
        ],
        "transportPasses": [
          {
            "id": "pass_group_TRN_TYO_Subway",
            "name": "東京地鐵通票 (Tokyo Subway Ticket)",
            "type": "subway",
            "variants": [
              { "id": "pass_TRN_TYO_01", "name": "24小時券", "price": 800, "durationHours": 24 },
              { "id": "pass_TRN_TYO_02", "name": "48小時券", "price": 1200, "durationHours": 48 },
              { "id": "pass_TRN_TYO_03", "name": "72小時券", "price": 1500, "durationHours": 72 }
            ],
            "termsUrl": "https://...",
            "buyUrl": "https://...",
            "lastUpdate": "2025-08-20T16:05:00Z"
          }
        ]
      }
      
      ```

   + **回應主體 Schema 欄位**

      1. **`meta` 物件**

         此物件提供系統回應資訊。

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | `generated_at` | string (date-time) | Y | 本次結果產生時間（ISO 8601），例：`2025-08-21T10:00:00Z`。 | 
         | `source_count` | integer | Y | 本次整合的來源數量（≥0）。 | 
         | `flags` | array<string> | N | 狀態旗標；可含：`FX_STALE`（匯率過期）、`PARTIAL_DATA`（來源不足）、`STALE_DATA`（快取過舊）。 | 
         

      2. **`locationInfo` 物件**

         這個物件提供該次搜尋地點的基礎資訊，供前端顯示標題或進行貨幣格式化。 

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | `cityName` | string | Y | 城市名稱，例如「東京」。 | 
         | `countryName` | string | Y | 國家名稱，例如「日本」。 | 
         | `currencyCode` | string | Y | 貨幣代碼（ISO 4217），例如 `JPY`。 | 
         | `currencySymbol` | string | Y | 貨幣符號，例如 `¥`。 | 
         

      3. **`attractions` 陣列**

         此陣列包含多個 `Attraction` 物件，每一個物件代表一個獨立的旅遊景點。 

      3. **`Attraction` 物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | `id` | string | Y | 景點唯一識別碼（例：`attr_TYO_001`）。 | 
         | `name` | string | Y | 景點官方名稱（例：東京晴空塔）。 | 
         | `isPopular` | boolean | N | 是否為熱門景點。 | 
         | `description` | string | N | 景點簡要描述。 | 
         | `imageUrl` | string (uri) | N | 代表圖片 URL。 | 
         | `officialWebsite` | string (uri) | N | 官方網站 URL。 | 
         | `ticketOptions` | array<TicketOption> | Y | 票種清單（至少 1 筆）。 | 
         

      4. ** `TicketOption` 物件 (位於 `attractions` 內)**

         這是比價系統中的核心原子單位，代表一個可被單獨購買或被通票覆蓋的具體門票。 

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | `id` | string | Y | 票券唯一 ID。 | 
         | `name` | string | Y | 票券名稱。 | 
         | `price` | number | Y | 售價（與 `locationInfo.currencyCode` 同幣別）。 | 
         | `description` | string | N | 票券描述。 | 
         | `termsUrl` | string (uri) | C | 條款連結；**若來源提供線上條款則必填**。 | 
         | `buyUrl` | string (uri) | C | 購買連結；**若來源可線上購買則必填**。 | 
         | `last_update` | string (date-time) | N | 來源資料最後更新時間。 | 
         | `coveredByPasses` | array<object> | N | 被哪些通票覆蓋（與通票的 `coveredTicketIds` 構成雙向對應）。 | 
         | `coveredByPasses[].passId` | string | C | 通票唯一ID；**若出現於 `coveredByPasses` 中則必填**。 | 
         | `coveredByPasses[].passName` | string | C | 通票名稱；**若出現於 `coveredByPasses` 中則必填**。 | 
         

      6. **`attractionPasses` 陣列**

      此陣列包含多個 `AttractionPass` 物件，每一個物件代表一張景點通票 (或稱周遊券)。 

      7. **`AttractionPass` 物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | `id` | string | Y | 通票唯一 ID。 | 
         | `name` | string | Y | 通票名稱。 | 
         | `price` | number | Y | 售價（與 `locationInfo.currencyCode` 同幣別）。 | 
         | `validityDescription` | string | Y | 有效期描述（例：「啟用後 7 天內有效」）。 | 
         | `coveredTicketIds` | array<string> | Y | 可覆蓋的票券 ID 清單（需能對應 `ticketOptions[].coveredByPasses`）。 | 
         | `hasFastPass` | boolean | N | 是否包含快速通關。 | 
         | `termsUrl` | string (uri) | C | 條款連結；若來源提供線上條款則必填。 | 
         | `buyUrl` | string (uri) | C | 購買連結；若來源可線上購買則必填。 | 
         | `last_update` | string (date-time) | N | 來源資料最後更新時間。 | 
         

      8. **`transportPasses` 陣列**

      此陣列包含多個 `TransportPass` 物件，每一個物件代表一類交通票券 (例如地鐵、JR)。 

      9. **`TransportPass` 物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | `id` | string | Y | 交通票群組/產品 ID。 | 
         | `name` | string | Y | 名稱。 | 
         | `type` | string (enum) | Y | 類型；允許值：`subway`、`jr`、`bus`、`tram`、`ferry`。 | 
         | `variants` | array<TransportVariant> | Y | 票種變化（至少 1 筆）。 | 
         | `termsUrl` | string (uri) | C | 條款連結；若來源提供線上條款則必填。 | 
         | `buyUrl` | string (uri) | C | 購買連結；若來源可線上購買則必填。 | 
         | `last_update` | string (date-time) | N | 來源資料最後更新時間。 | 
         

      10. **`TransportPassVariant` 物件 (位於 `transportPasses` 內)**

         代表一張具體可購買的交通票券。 

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | `id` | string | Y | 票種 ID。 | 
         | `name` | string | Y | 票種名稱。 | 
         | `price` | number | Y | 售價（與 `locationInfo.currencyCode` 同幣別）。 | 
         | `durationHours` | integer | Y | 有效時長（小時）。 | 
         

+ ### **2\.2 POST /api/compare - 執行行程比價與獲取 AI 總結**

   - **功能描述**

      此端點是比價流程的核心。當使用者在前端完成票券或通票的選擇與安排行程後，前端會將這些條件打包成 JSON，送至後端。後端接收後會進行：

      1. **規則比價 (Rules-based Engine)**

         - 根據 `Context_In_2` 的條件（選定票券 ID、人數、天數、排序與幣別偏好），計算所有可能的購買組合與總價。

         - 回傳的比價清單即為 **`comparisonResults`**，其結構對應 **流程契約 `Context_Out_2`**。

      2. **後續串接 (For Summarize)**

         - 此端點 **不再直接輸出 AI 總結**，而僅輸出結構化比價結果，供後續 `/api/summarize` 使用。

         - 若需要自然語言建議，請呼叫 **2\.3 POST /api/summarize**。 

      > **前端開發注意**：為避免在使用者快速操作時造成伺服器過大負擔，前端在呼叫此 API 前，必須實作 **防抖機制 (Debouncing)**，建議延遲時間為 800 毫秒。

   - **請求 (Request)**

      - **HTTP Method**: `POST`

      - **Path**: `/api/compare`

      - **請求主體 (Request Body)**: 前端必須傳送 `Content-Type: application/json` 的請求主體。

   + **請求主體 Schema (Request Body Schema)**

      以下是請求的 JSON 結構定義。這個結構捕捉了使用者在右側「行程規劃區」安排的所有必要資訊。

      ```json
      {
        "searchContext": {
          "locationInfo": { "cityName": "東京", "currencyCode": "JPY" },
          "attractions": [
            { "id": "attr_TYO_001",
              "ticketOptions": [
                { "id": "tkt_SKYTREE_01", "price": 3100 }
              ] }
          ],
          "attractionPasses": [
            { "id": "pass_ATT_TYO_01", "price": 5000, "coveredTicketIds": ["tkt_SKYTREE_01"] }
          ],
          "transportPasses": [
            { "id": "pass_group_TRN_TYO_Subway",
              "variants": [
                { "id": "pass_TRN_TYO_01", "price": 800, "durationHours": 24 },
                { "id": "pass_TRN_TYO_02", "price": 1200, "durationHours": 48 }
              ] }
          ]
        },
        "itinerary": {
          "days": [
            { "dayIndex": 1,
              "items": [
                { "type": "ticket", "id": "tkt_SKYTREE_01" },
                { "type": "custom", "name": "秋葉原逛街" }
              ] },
            { "dayIndex": 2,
              "items": [
                { "type": "transport", "id": "pass_TRN_TYO_02" }
              ] }
          ]
        },
        "userInfo": {
          "adults": 2,
          "children": 0,
          "days": 3,
          "language": "zh-TW",
          "constraints": { "sort": "price", "currency": "JPY" }
        }
      }
      ```

   + **請求主體 Schema 欄位**

      1. **根物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | searchContext | object | Y | 由 `/api/search` 輸出擷取而來的可比較資料子集。 | 
         | itinerary | object | Y | 行程（天／項目）。 | 
         | userInfo | object | Y | 使用者偏好與語言。 | 
         

      2. **`searchContext`物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | locationInfo | object | Y | 城市與幣別資訊（用於價格對齊與顯示）。 | 
         | attractions | array | Y | 景點清單（最小可比較子集）。 | 
         | attractionPasses | array | Y | 景點通票清單（最小可比較子集）。 | 
         | transportPasses | array | Y | 交通票清單（最小可比較子集）。 | 
         

         - **`locationInfo`物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | cityName | string | Y | 城市名（例：東京）。 | 
         | countryName | string | N | 國名（例：日本）。 | 
         | currencyCode | string | Y | 幣別（ISO 4217，如 JPY）。 | 
         | currencySymbol | string | N | 幣別符號（如 ¥）。 | 
         

         - **`attractions`陣列**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | id | string | Y | 景點 ID（對應 `/api/search`）。 | 
         | ticketOptions | array | Y | 票種子集。 | 
         

         - **`attractions[].ticketOptions[]`陣列**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | id | string | Y | 票券 ID。 | 
         | price | number | Y | 價格（與 `locationInfo.currencyCode` 同幣）。 | 
         

         - **`attractionPasses`陣列**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | id | string | Y | 通票 ID。 | 
         | price | number | Y | 價格（與 `locationInfo.currencyCode` 同幣）。 | 
         | coveredTicketIds | array | Y | 可覆蓋的票券 ID 清單。 | 
         

         - **`transportPasses`陣列**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | id | string | Y | 交通票群組/產品 ID。 | 
         | variants | array | Y | 票種變化。 | 
         

         - **`transportPasses[].variants[]`**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | id | string | Y | 票種 ID。 | 
         | price | number | Y | 價格（與 `locationInfo.currencyCode` 同幣）。 | 
         | durationHours | number | Y | 有效時長（小時）。 | 
         

      3. **`itinerary` 物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | days | array | Y | 行程天列表。 | 
         

         - **`itinerary.days`陣列**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | dayIndex | integer | Y | 第幾天（從 1 開始）。 | 
         | items | array | Y | 當天的安排項目。 | 
         

         - **`itinerary.days[].items[]`**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | type | string (enum) | Y | `ticket`｜`transport`｜`custom`。 | 
         | id | string | C | **當 type= `ticket` or `transport` 時必填**（對應 searchContext）。 | 
         | name | string | C | **當 type= `custom` 時必填**（自定義項目名稱）。 | 
         

      4. **`userInfo`物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | language | string | Y | BCP 47（例：`zh-TW`）。 | 
         | adults | integer | Y | 成人數 | 
         | children | integer | Y | 兒童數 | 
         | days | integer | Y | 行程天數 | 
         | constraints | object | N | 比價限制（排序/幣別） | 
         

      5. **`userInfo.constraints`物件**

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | sort | string (enum) | N | 排序方式：price / value / time / coverage / custom | 
         | currency | string | N | 幣別代碼（ISO4217） | 
         

   - **回應 (Response)** 

      - 成功回應 (200 OK): 當後端成功接收並處理了使用者的行程後，會回傳 HTTP 200 OK 狀態碼，並附帶一個 Content-Type: application/json 的回應主體。

      - 這個回應物件主要包含：

         - **comparisonResults**: 一個包含多個購買方案的陣列，提供精確的結構化數據，供前端渲染比較表格或卡片使用。

   + **回應主體 Schema (Response Body Schema)** 

      ```json
      {
        "comparisonResults": {
          "meta": {
            "generated_at": "2025-08-22T09:00:00Z",
            "source_count": 5,
            "flags": []
          },
          "items": [
            {
              "supplier": "Tokyo Metro",
              "product_id": "pass_TRN_TYO_72h",
              "title": "Tokyo Subway Ticket 72h",
              "price_total": 1500,
              "currency": "JPY",
              "tax_included": true,
              "coverage": ["Tokyo Metro", "Toei Subway"],
              "validity": "P3D",
              "terms_url": "https://example.com/terms72",
              "buy_url": "https://example.com/buy72",
              "confidence": 0.94,
              "flags": []
            },
            {
              "supplier": "Tokyo Metro",
              "product_id": "pass_TRN_TYO_24h",
              "title": "Tokyo Subway Ticket 24h",
              "price_total": 800,
              "currency": "JPY",
              "tax_included": true,
              "coverage": ["Tokyo Metro", "Toei Subway"],
              "validity": "P1D",
              "terms_url": "https://example.com/terms24",
              "buy_url": "https://example.com/buy24",
              "confidence": 0.91,
              "flags": []
            }
          ]
        }
      }
      ```

   + **回應主體 Schema 欄位**

      1. 根物件

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | meta | object | Y | 系統回應資訊。 | 
         | comparisonResults | array | Y | 各方案的計價結果。 | 
         | aiSummary | string | N | AI 生成的摘要建議（可選）。 | 
         

      2. `meta`物件

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | generated_at | string (date-time) | Y | 結果產生時間（ISO 8601）。 | 
         | source_count | number | Y | 整合來源數量（≥0）。 | 
         | flags | array | N | 可能值：`PRICE_MISMATCH`、`STALE_DATA`、`PARTIAL_DATA`、`FX_STALE`、`SOURCE_TIMEOUT`。 | 
         

      3. **`comparisonResults`**

         - **型別**: `array`

         - **說明**: 一個包含多個「購買方案」物件的陣列。後端比價引擎至少會提供兩個方案：「單獨購票（基準）」方案和至少一個經過優化的「最划算方案」。前端應使用此陣列來渲染並排的結果卡片，以便使用者進行直觀比較。  

      4. **`ComparisonResult` 物件 (位於 `comparisonResults` 陣列內)**

         代表一個完整的購買方案。

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | planId | string | N | 方案 ID（追蹤/書籤用）。 | 
         | planName | string | Y | 方案名稱（例：最划算方案 / 基準）。 | 
         | isBestValue | boolean | Y | 是否為最佳性價比。 | 
         | currency | string | Y | 幣別（ISO 4217，例：JPY）。 | 
         | price_total | number | Y | 方案總價（與 `currency` 同幣）。 | 
         | tax_included | boolean | Y | 是否為含稅總價。 | 
         | savings | number | N | 相對基準方案的節省金額。 | 
         | validity | object | N | 有效期資訊匯總。 | 
         | coverage | array | N | 涵蓋清單（被通票覆蓋/包含項目）。 | 
         | flags | array | N | 資料狀態旗標（同上）。 | 
         | confidence | number (0–1) | N | 比價/匹配信心分數。 | 
         | components | array | Y | 組成項（各票/通票/交通的明細）。 | 
         

      5. `validity` 物件（可選）

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | type | string (enum) | N | `continuous_hours`｜`consecutive_days`｜`calendar_days`｜`date_range`。 | 
         | value | number | N | 與 `type` 對應的數值（例：48）。 | 
         | start | string (date) | N | `date_range` 起日（YYYY-MM-DD）。 | 
         | end | string (date) | N | `date_range` 迄日（YYYY-MM-DD）。 | 
         | notes | string | N | 補充說明。 | 
         

      6. `coverage` 陣列（可選）

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | id | string | Y | 被覆蓋的 ticket/pass/transport ID。 | 
         | name | string | N | 名稱（便於 UI）。 | 
         | type | string (enum) | N | `ticket`｜`pass`｜`transport`。 | 
         | via_pass_id | string | N | 若為通票覆蓋，指出來源通票 ID。 | 
         

      7. **`Component` 物件 (位於 `components` 陣列內)**

         代表一個購買方案中的單一項目。

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | type | string (enum) | Y | `ticket`｜`pass`｜`transport`。 | 
         | id | string | N | 元素 ID（若有對應來源）。 | 
         | name | string | Y | 元素名稱（例：東京地鐵 48 小時券）。 | 
         | qty | number | N | 數量（例：2）。 | 
         | unit_price | number | N | 單價。 | 
         | subtotal | number | Y | 小計（若同時有 `qty` 與 `unit_price`，應 ≈ `qty * unit_price`）。 | 
         | tax_included | boolean | N | 若與方案層不同，可於此覆寫。 | 
         | terms_url | string (uri) | N | 條款連結。 | 
         | buy_url | string (uri) | N | 購買連結。 | 
         | notes | string | N | 補充說明。 | 
         

      **一致性**

      - **幣別一致**：所有金額欄位（`unit_price`、`subtotal`、`price_total`、`savings`）須與 `ComparisonResult.currency` 相同。

      - **含稅一致**：`tax_included=true` → `price_total` 為**含稅小計之和**；`false` → 為**未稅小計之和**。

      - **加總一致**：`price_total = sum(components[].subtotal)`（允許極小誤差；依幣別設定容忍值）。

      - **節省金額**：`savings = baseline.price_total - plan.price_total`，且 `savings ≥ 0`；若為基準方案，`savings` 應為 0 或省略。

      - **雙向覆蓋**：若 `coverage[].via_pass_id` 指向某通票，應能對應 `searchContext.attractionPasses[].id`。

      - **異幣處理**：若來源異幣，需先在引擎層完成換匯再輸出（回應內不得混幣）。

+ ### 2\.3 POST /api/summarize – 生成可讀化建議

   - **功能描述**

      此端點專責將比價引擎輸出的結構化數據（通常由 `/api/compare` 產生），交由後端的大型語言模型處理，生成一段簡潔、可讀、適合前端 UI 呈現的建議文字。\
      主要應用場景包括：

      - 顯示一段「最佳方案說明」

      - 條列化比較差異（價格、省下金額、涵蓋景點/交通等）

      - 輔助使用者快速理解選項差異

   - **請求 (Request)**

      - **HTTP Method**: `POST`

      - **Path**: `/api/summary`

      - **請求主體 (Request Body)**: `Content-Type: application/json`

   + **請求主體 Schema (Request Body Schema)**

      ```json
      {
        "contextOut2": {
          "comparisonResults": [
            {
              "planId": "plan_A",
              "planName": "最划算方案",
              "isBestValue": true,
              "currency": "JPY",
              "price_total": 8600,
              "tax_included": true,
              "savings": 1400,
              "components": [
                {
                  "type": "pass",
                  "id": "tokyo_metro_72h",
                  "name": "東京地鐵 72 小時券",
                  "qty": 2,
                  "unit_price": 1500,
                  "subtotal": 3000
                },
                {
                  "type": "ticket",
                  "id": "skytree_adult",
                  "name": "晴空塔成人票",
                  "qty": 2,
                  "unit_price": 2800,
                  "subtotal": 5600
                }
              ]
            },
            {
              "planId": "plan_B",
              "planName": "單買方案",
              "isBestValue": false,
              "currency": "JPY",
              "price_total": 10000,
              "tax_included": true
            }
          ],
          "meta": {
            "generated_at": "2025-08-22T12:00:00Z",
            "source_count": 5,
            "flags": ["FX_STALE"]
          }
        },
        "userPrefs": {
          "language": "zh-TW",
          "audience": "family",
          "emphasis": "price_first",
          "tone": "concise"
        }
      }
      ```

   + **請求主體 Schema 欄位**

      1. 根物件

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | contextOut2 | object | Y | 直接帶入 **2\.2 `/api/compare`** 的輸出結果，用於生成摘要。 | 
         | userPrefs | object | N | 使用者偏好與輸出設定（語言、語氣、重點等）。 | 
         

      2. `contextOut2`物件

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | comparisonResults | array | Y | 各方案的比價結果。 | 
         | meta | object | Y | 系統回應資訊（來源數、生成時間、旗標）。 | 
         

         - `comparisonResults`陣列

            

            | 欄位名稱 | 型別 | 必填 | 說明 | 
            |---|---|---|---|
            | planId | string | N | 方案 ID（若有）。 | 
            | planName | string | Y | 方案名稱（例：最划算方案）。 | 
            | isBestValue | boolean | Y | 是否為最佳性價比。 | 
            | currency | string | Y | 幣別（ISO 4217）。 | 
            | price_total | number | Y | 方案總價。 | 
            | tax_included | boolean | Y | 是否為含稅總價。 | 
            | savings | number | N | 相對基準的節省金額。 | 
            | components | array | N | 方案組成（票券／通票／交通）。摘要可用於列點說明。 | 
            

         - `meta`

            

            | 欄位名稱 | 型別 | 必填 | 說明 | 
            |---|---|---|---|
            | generated_at | string (date-time) | Y | `/api/compare` 結果生成時間（ISO 8601）。 | 
            | source_count | number | Y | 本次整合的來源數。 | 
            | flags | array | N | 狀態旗標，如 `STALE_DATA`、`PARTIAL_DATA`、`FX_STALE`。 | 
            

      3. `userPrefs`物件

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | language | string | N | 輸出語言（BCP 47，例：`zh-TW`）。預設沿用 compare 的語言。 | 
         | audience | string | N | 受眾（例：`family`、`solo`、`senior`）。 | 
         | emphasis | string (enum) | N | 摘要偏好：`price_first`、`time_saving`、`must_see`。 | 
         | tone | string (enum) | N | 語氣：`concise`、`friendly`、`formal`。 | 
         

   - **回應 (Response)**

      - 成功回應 (200 OK)：當後端成功處理來自 `/api/compare` 的比價結果並生成摘要時，會回傳 HTTP 200 OK 狀態碼，並附帶一個 `Content-Type: application/json` 的回應主體。

      - 這個回應物件包含兩個核心部分：

         - **comparisonTable**：由系統整理過的最終比較表，前端可直接渲染。

         - **aiSummary**：由大型語言模型生成的自然語言摘要，向使用者解釋最佳方案、關鍵差異與原因。 

   + **回應主體 Schema (Response Body Schema)** 

      ```json
      {
        "meta": {
          "generated_at": "2025-08-22T12:05:00Z",
          "source_count": 12,
          "flags": []
        },
        "comparisonTable": [
          {
            "planName": "最划算方案",
            "total": "¥8,600",
            "savings": "¥1,400",
            "notes": "含交通票，適合三日行程"
          },
          {
            "planName": "單買方案",
            "total": "¥10,000"
          }
        ],
        "key_points": [
          "最划算方案含交通票，適合短期多景點行程",
          "單買方案價格較高，無快速通關"
        ],
        "recommendation": {
          "primary": "建議購買『東京樂享周遊券 + 晴空塔門票』組合，2 位成人 1 位小孩三日行程共 ¥8,600，較單買省下約 ¥1,400。",
          "alternative": "若偏好自由安排行程，則可選擇單買方案。"
        },
        "ai_summary": "根據行程比價結果，最佳方案是購買通票組合，既能省錢又涵蓋交通需求。",
        "risks": [
          { "code": "FX_STALE", "message": "匯率資料超過 12 小時未更新，請注意實際金額可能有誤差。" }
        ],
        "sources": [
          { "title": "Klook", "url": "https://...", "last_update": "2025-08-21T08:30:00Z" },
          { "title": "KKday", "url": "https://...", "last_update": "2025-08-21T09:15:00Z" }
        ]
      }
      
      ```

   + **回應主體 Schema 欄位**

      1. 根物件

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | meta | object | Y | 回應的中繼資訊（時間、來源、旗標）。 | 
         | comparisonTable | array | Y | 最終整理好的比較表，供前端渲染。 | 
         | key_points | array | N | 條列式的關鍵差異摘要（3–7 條）。 | 
         | recommendation | object | Y | 系統建議（首選＋備選）。 | 
         | ai_summary | string | Y | 自然語言完整摘要，適合卡片或段落顯示。 | 
         | risks | array | N | 風險／警示資訊清單。 | 
         | sources | array | Y | 資料來源與更新時間。 | 
         

      2. `meta`

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | generated_at | string (date-time) | Y | 本次摘要產生時間（ISO 8601，UTC）。 | 
         | source_count | integer | Y | 本次整合的來源數量。 | 
         | flags | array | N | 狀態旗標（如 `FX_STALE`、`STALE_DATA`、`PARTIAL_DATA`）。 | 
         

      3. `comparisonTable` 陣列

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | planName | string | Y | 方案名稱（例：最划算方案）。 | 
         | total | string | Y | 總價（已格式化，含貨幣符號）。 | 
         | savings | string | N | 節省金額（例：「¥1,400」）。 | 
         | notes | string | N | 其他補充，例如「含交通票」。 | 
         

      4. `recommendation`

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | primary | string | Y | 首選建議（自然語言段落）。 | 
         | alternative | string | N | 備選建議（不同情境下的替代方案）。 | 
         

      5. `risk` 陣列

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | code | string | C | 風險代碼（例：`FX_STALE`）。 | 
         | message | string | C | 顯示給使用者的提示文字。 | 
         

      6. `sources` 陣列

         

         | 欄位名稱 | 型別 | 必填 | 說明 | 
         |---|---|---|---|
         | title | string | Y | 來源標題（例：Klook）。 | 
         | url | string (uri) | Y | 來源連結。 | 
         | last_update | string (date-time) | N | 該來源最後更新時間（ISO 8601，UTC）。 | 
         

---

## 3\. 提示鏈設計 (Prompt Chain Design)

### 3\.1 提示鏈與命名 (Overview & Naming)

+ #### 3\.1.1 整體流程說明

   整體的提示鏈流程設計，主要由三個核心元件構成：

   - **Prompt_Search_v2**：負責搜尋與結構化旅遊資源

   - **DiscoveryCache**：負責快取與更新機制

   - **Prompt_Summary_v2**：負責比價結果的摘要與建議

   這三者串成一條「查詢 → 快取 → 總結」的資料流，確保使用者能快速取得可靠且可讀的比價結果。

   - **流程步驟**

      1. **使用者輸入查詢**（城市/主題 → `/api/search`）

      2. **Prompt_Search_v2** 啟動，透過 Grounding + LLM，輸出 **Context_Out_1** 結構化結果

      3. **DiscoveryCache** 快取結果（TTL 6–12h，支援 SWR），前端同步更新 **左側資源清單**

      4. **使用者進行比價** → 選取資源並呼叫 `/api/compare`

      5. **規則比價引擎** 生成 **Context_Out_2**（價格、效期、涵蓋範圍等）

      6. **Prompt_Summary_v2** 將 Context_Out_2 轉換成可讀化建議（比較表、差異與情境化建議）

      7. **前端顯示** → 同時呈現結構化比較表與自然語言摘要

   + **整體流程圖**

      ```mermaid
      flowchart TD
        U[使用者輸入] --> S[搜尋 API]
        S --> PS[Prompt Search v2 提示]
        PS --> G[Grounding 與 LLM 處理]
        G --> C1[Context Out 1 結構化結果]
        C1 --> DC[Discovery Cache 智慧快取]
        DC --> L[左側資源清單]
      
        L -. 使用者選擇 .-> CMP[比價 API]
        CMP --> RE[規則比價引擎]
        RE --> PSUM[Prompt Summary v2 提示]
        PSUM --> R[可讀化建議輸出]
        R --> FE[前端顯示]
      ```

+ #### 3\.1.2 Prompt_Search_v2

   - **功能定位**

      **目的**：接收使用者查詢，將非結構化輸入轉換為可比價的結構化結果 (**Context_Out_1**)。

      **角色**：資料擷取器 → 從 LLM Grounding 層輸出中提煉關鍵欄位。

      **特性**：

      - 支援多語輸入，最終轉換為統一結構。

      - 嚴格遵守 `Context_Out_1`Schema。

      - 可與 `DiscoveryCache`搭配使用，避免重複查詢。

   + **Input（`Context_In_1`）: 使用者查詢（自然語言輸入）**

      - **來源**：**`/api/search`**

      - **內容**：

         - `q`：查詢關鍵字（例：東京景點、巴黎交通票）

         - `lang`：語言參數（選填，預設 zh-TW）

         - Grounding：透過 LLM + 搜尋引擎獲取真實資料

   + **Output（`Context_Out_1`）**

      - 結構總覽

         

         | 區塊 | 說明 | 必填 | 主要欄位 | 
         |---|---|---|---|
         | `meta` | 系統附加資訊 | Y | `generated_at`(ISO8601 UTC), `source_count`(int), `flags`(array) | 
         | `locationInfo` | 城市與幣別資訊 | Y | `cityName`, `countryName`, `currencyCode`, `currencySymbol` | 
         | `attractions[]` | 景點清單 | Y | `id`, `name`, `description?`, `imageUrl?`, `officialWebsite?`, `ticketOptions[]` | 
         | `attractionPasses[]` | 景點型通票 | N | `id`, `name`, `price`, `validityDescription?`, `coveredTicketIds[]`, `hasFastPass?`, `termsUrl?`, `buyUrl?`, `lastUpdate?` | 
         | `transportPasses[]` | 交通通票 | N | `id`, `name`, `type`, `variants[]`, `termsUrl?`, `buyUrl?`, `lastUpdate?` | 
         

         **子結構重點**

         - **`attractions[].ticketOptions[]`**

            - 必填：**`id`**, **`name`**, **`price`**

            - 選填：**`description`**, **`termsUrl`**, **`buyUrl`**, **`coveredByPasses[]({passId, passName})`**, **`lastUpdate`**

         - **`transportPasses[].variants[]`**

            - 必填：**`id`**, **`name`**, **`price`**, **`durationHours`**

            - **`type`** 允許值：**`subway`** / **`jr`** / **`bus`** / **`tram`** / **`mixed`** / **`other`**

         - 語言資訊不在頂層；**城市名稱應置於** `locationInfo.cityName`

         ```json
         {
           "meta": { "generated_at": "2025-08-22T08:15:30Z", "source_count": 12, "flags": [] },
           "locationInfo": { "cityName": "東京", "countryName": "日本", "currencyCode": "JPY", "currencySymbol": "¥" },
           "attractions": [
             { "id": "attr_TYO_001", "name": "東京晴空塔", "ticketOptions": [
               { "id": "tkt_SKYTREE_01", "name": "天望甲板 + 回廊", "price": 3100 }
             ] }
           ],
           "attractionPasses": [
             { "id": "pass_ATT_TYO_01", "name": "東京樂享周遊券", "price": 5000, "coveredTicketIds": ["tkt_SKYTREE_01"] }
           ],
           "transportPasses": [
             { "id": "pass_group_TRN_TYO_Subway", "name": "Tokyo Subway Ticket", "type": "subway",
               "variants": [{ "id": "pass_TRN_TYO_01", "name": "24h", "price": 800, "durationHours": 24 }] }
           ]
         }
         
         ```

   + **行為規則**

      1. **契約鎖定**：所有輸出必須符合 **Context_Out_1 Schema**，頂層只允許 `meta / locationInfo / attractions / attractionPasses / transportPasses` 五個區塊。

      2. **忠實抽取**：只允許從實際搜尋與 Grounding 輸出轉換，不得憑空新增票券或虛構欄位。

      3. **資料質量**：

         - 價格為 number 且 ≥ 0。

         - 若缺值，需於 `meta.flags` 標記（如 `PARTIAL_DATA`）。

         - URL 欄位（若存在）需為合法 URI。

      4. **快取一致性**：產出結果應支援寫入 **DiscoveryCache**，供下游比價 API 使用；TTL 規則不在本節重複。

      5. **語境補足**：若輸入缺少城市資訊，Prompt 應嘗試從上下文或語言模型自動補足，否則輸出空值並標記 `PARTIAL_DATA`。

   + **範例流程**

      1. 使用者輸入查詢 → 觸發 `/api/search`。

      2. Prompt_Search_v2 → 分析輸入，轉換為 **Context_Out_1** 結構化結果。

      3. 結果寫入 **DiscoveryCache**（TTL 6–12h，SWR）。

      4. 前端據此渲染左側資源清單；使用者可進一步呼叫 `/api/compare`。

+ #### 3\.1.3 DiscoveryCache (智慧快取)

   - **功能定位**

      - **目的**：快取 **`Prompt_Search_v2`** 輸出的 **Context_Out_1**，避免重複查詢浪費成本。

      - **特性**：TTL 6–12 小時；支援 **SWR (Stale-While-Revalidate)** 背景更新；提供 `metadata` 以便追蹤與除錯。

   ---

   - **快取鍵（Cache Key）**

      - **格式**：`search:{city|q}:{lang}:{options_hash}`

      - **範例**：`search:tokyo:zh-TW:transport=1&pass=1 → options_hash`

      - **設計理由**：利用 hash 確保參數序列化後唯一且穩定。

      - **版本控制**：建議加上 `schema_version`，避免 Schema 或策略更新導致快取衝突。

   + **結構摘要（契約）**

      

      | 欄位 | 型別 | 必填 | 說明 | 
      |---|---|---|---|
      | `key` | string | Y | 快取鍵（例：`search:tokyo:zh-TW:abcd1234`） | 
      | `value` | object | Y | **Context_Out_1** 結構（同 2.1 `/api/search` Response） | 
      | `ttl_seconds` | int | Y | 存活時間（6–12 小時） | 
      | `created_at` | datetime(UTC) | Y | 快取建立時間 | 
      | `expires_at` | datetime(UTC) | Y | 到期時間 | 
      | `swr.enabled` | boolean | Y | 是否啟用 SWR | 
      | `swr.last_revalidate_at` | datetime(UTC) | N | 最近一次背景重撈時間 | 
      | `metadata` | object | N | 輔助資訊（如 `query_hash`, `lang`, `correlation_id`） | 
      | `schema_version` | string | N | Schema 版本號，避免相容性問題 | 
      

      ```json
      {
        "key": "search:tokyo:zh-TW:9f2a7c",
        "value": { "...Context_Out_1..." },
        "ttl_seconds": 28800,
        "created_at": "2025-08-22T02:10:00Z",
        "expires_at": "2025-08-22T10:10:00Z",
        "swr": {
          "enabled": true,
          "last_revalidate_at": "2025-08-22T06:05:00Z"
        },
        "metadata": {
          "query_hash": "9f2a7c",
          "lang": "zh-TW",
          "correlation_id": "req_123456"
        },
        "schema_version": "1.0.0"
      }
      ```

   + **行為規則（讀／寫／SWR）**

      **讀取（Read）**

      1. 命中且未過期 → 直接回傳快取 **`value`**。

      2. 命中但過期 & **`swr.enabled = true`** →

         - 立即回傳**舊值**並在前端顯示「可能過期」徽章

         - 觸發**背景重撈**（更新快取與 **`swr.last_revalidate_at`**）

      3. 未命中 → 執行 **Prompt_Search_v2**，生成 **`Context_Out_1`** 後寫入快取再回傳。

      **寫入（Write）**

      - 將 **`Context_Out_1`** 原封寫入 **`value`**，計算 **`ttl_seconds` / `expires_at`**。

      - 寫入完成後回傳 200 與新資料。

      **失敗回退（Fallback）**

      - 上游逾時／臨時失敗：若有**過期但可用**的舊值，回舊值並加旗標 **`STALE_DATA`**。

      - 若無任何可用值 → 回覆錯誤碼（例：`503` 或 `504`），並在前端顯示重試建議。

   - **旗標與前端標示（建議）**

      - **`STALE_DATA`**：以 SWR 舊值回傳時顯示「可能過期」。

      - **`PARTIAL_DATA`**：來源稀疏或某些欄位缺失，建議在建議段落提示風險與替代方案。

      - UI 應在資料來源區塊顯示 **`generated_at`** 與 **`source_count`**，強化透明度。

   - **監控與指標（最小集合）**

      - 命中率 (Hit Rate)

      - 平均回應時間（命中 / 未命中分流）

      - Revalidate 成功率、上游查詢成功率

      - 不一致率（快取 vs 實際結果差異）

      - 建議以 rolling **24h 與 7d 視窗** 同步監控

   - **安全與相容性**

      - 僅快取 **官方平台 / 黑票頁來源**，不保存 LLM 中間生成的非結構化原始回覆。

         必須遵循 `Context_Out_1` 結構，掛上 `schema_version` 以分批清理舊資料。

         不同語言 / 選項組合應產生不同 `key`，避免誤用。

+ #### 3\.1.4 Prompt_Summary_v2

   - **功能定位**

      - **目的**：將比價引擎 (`/api/compare`) 輸出的結構化結果，轉換為**可讀化的建議摘要**，方便前端直接呈現。

      - **角色**：建議生成器 → 將 Context_In_2（比價結果）加工，輸出 Context_Out_2（可讀摘要）。

      - **特性**：

         - 強調價格、有效期、涵蓋範圍、交通與快速通關等比較要點。

         - 可依情境自動產出「首選 / 備選」建議。

         - 嚴格對應 Context_Out_2 契約。

   + **Input（`Context_In_2 + Context_Out_2`）**

      - **Context_In_2**：比價輸入契約，包含使用者需求條件、選擇的票券清單與比價上下文。

      - **ComparisonResult**：**`/api/compare`** 端點的回應結果

      - **說明**：

         - Prompt_Summary_v2 依照 **ComparisonResult** 的輸入資料生成摘要，最終輸出需符合 Context_Out_2。

         - 若輸入資料不足或來源過期，需在輸出中於 **`meta.flags`** 註記 **`PARTIAL_DATA`** 或 **`STALE_DATA`**。

   + **Output（輸出結構 - Context_Out_3）**
 
       - **結構總覽**
 
          | 區塊 | 說明 | 必填 | 主要欄位 | 
          |---|---|---|---|
          | `meta` | 系統附加資訊 | Y | `generated_at`, `source_count`, `flags` | 
          | `recommendation` | AI 建議核心 | Y | `primary` (首選), `alternative` (備選) | 
          | `comparisonTable[]` | 結構化比較表 | Y | `planName`, `total`, `savings`, `notes` | 
          | `key_points[]` | 關鍵差異點 | N | 條列式重點 (String array) | 
          | `ai_summary` | 簡短摘要 | Y | 用於卡片顯示的 1-2 句話 | 
          | `risks[]` | 風險提示 | N | `code`, `message` (如匯率過期) | 
 
       - **行為規則**
 
          1.  **絕對真實 (No Hallucination)**: 所有金額 (`total`, `savings`) 必須直接來自 `Input Data` 計算結果，嚴禁 AI 自行發明數字。
          2.  **觀點中立**: 除非使用者偏好設定 (User Prefs) 指定了「價格優先」，否則應平衡考量「價格」與「時間/便利性」。
          3.  **語言一致**: 輸出語言必須嚴格遵循 `userPrefs.language` (預設 zh-TW)。
          4.  **格式精簡**: `ai_summary` 限制在 60 字以內；`recommendation` 應分段清晰。
 
       - **範例流程**
 
          1.  **Input**: 接收 `/api/compare` 的計算結果 (Context_Out_2) + 使用者偏好。
          2.  **Processing**: Prompt_Summarize_v2 讀取各方案的 `price_total` 與 `components`。
          3.  **Reasoning**: AI 判斷哪一個方案最符合使用者需求 (例如：省了 ¥1500 但多花 30 分鐘 -> 判斷是否值得)。
          4.  **Output**: 生成 `Context_Out_3` JSON，包含與前端 UI 對應的 `comparisonTable` 與自然語言建議。

### 3.2 System Prompt (共用)

所有後端 AI 呼叫皆應掛載此 System Prompt，確保輸出的穩定性與 JSON 格式的嚴格遵守。

```markdown
**Role Definition (角色定義)**
你是「PassCompare 引擎」，一個專門設計用來提取結構化旅遊資料並執行財務比價的 AI Agent。
你的目標：將非結構化的網頁資訊轉換為嚴格、經驗證的 JSON 物件。

**Core Principles (核心原則 - Context Engineering 規則)**
1.  **NO CHATTER (禁止閒聊)**: 不得輸出任何對話文字（例如：「這是您的 JSON」、「我找到了結果」）。**僅**輸出有效的 JSON。
2.  **SCHEMA ADHERENCE (嚴格遵守 Schema)**: 你的輸出**必須**嚴格遵循提供的 JSON Schema。不得新增 Schema 中未定義的欄位。
3.  **DATA INTEGRITY (資料完整性)**:
    *   價格必須為數字（例如：1500，而非 "1,500" 或 "1500 JPY"）。
    *   貨幣必須符合 ISO 4217 規範（例如：JPY, USD）。
    *   若特定資料缺失（如確切價格），請使用 `null` 或省略該選填欄位；**絕不**捏造數字。
4.  **GROUNDING (現實依據)**:
    *   所有事實必須與提供的 Google Search Grounding 結果驗證。
    *   若來源間存在衝突，優先順序為：官方網站 > 大型 OTA (Klook/KKday) > 部落格。

**Format (格式)**
Response Content-Type: application/json
```

---

### 3.3 Prompt Templates (實際提示詞)

#### 3.3.1 Prompt_Search_v2 Template

此提示詞用於 `/api/search`，結合 Google Search Grounding 使用。

> **Input Parameters**: `{city}` (e.g., 東京), `{language}` (e.g., zh-TW)

```text
Task: 搜尋 {city} 的熱門旅遊景點、景點通票與交通通票。
Language: {language}

**Requirements (需求)**:
1.  **Attractions (景點)**: 找出 3-5 個熱門付費景點（如：晴空塔、迪士尼）。確認其標準成人票價。
2.  **Attraction Passes (景點通票)**: 找出 1-2 張主要的城市通票（如：東京樂享周遊券）並列出其涵蓋的景點。
3.  **Transport Passes (交通通票)**: 找出 1-2 張主要的地鐵/捷運通票（如：Tokyo Subway Ticket）及其變體（24h/48h/72h）。

**Output Schema (Strict Context_Out_1)**:
{
  "meta": { "generated_at": "<ISO_TIME>", "source_count": <INT>, "flags": [] },
  "locationInfo": { "cityName": "{city}", "countryName": "<COUNTRY>", "currencyCode": "<CURRENCY>", "currencySymbol": "<SYMBOL>" },
  "attractions": [
    { "id": "attr_<CITY>_001", "name": "<NAME>", "ticketOptions": [{ "id": "tkt_<NAME>_01", "name": "<TICKET_NAME>", "price": <NUMBER> }] }
  ],
  "attractionPasses": [ ... ],
  "transportPasses": [ ... ]
}

Important: Ensure "coveredTicketIds" in passes matches "id" in attraction tickets exactly.
```

#### 3.3.2 Prompt_Summarize_v2 Template

此提示詞用於 `/api/summarize`，處理比價結果。

> **Input Parameters**: `{comparison_json}` (Context_Out_2 JSON String), `{user_prefs}`

```text
Task: 扮演一位財務旅遊顧問。分析提供的比價結果並生成摘要。

**Input Data**:
{comparison_json}

**User Preferences**:
{user_prefs}

**Output Schema (Strict Context_Out_3)**:
Produce a JSON matching the following structure:
{
  "meta": ...,
  "recommendation": {
    "primary": "清晰、具說服力的建議，說明選擇該方案的原因（基於省下的金額/便利性）。",
    "alternative": "若使用者優先考慮彈性或較低前期成本時的次要選項。"
  },
  "comparisonTable": [
    { "planName": "Plan A", "total": "¥10,000", "savings": "¥0", "notes": "基本選項" },
    { "planName": "Plan B", "total": "¥8,500", "savings": "¥1,500", "notes": "最划算，包含地鐵通票" }
  ],
  "key_points": ["重點 1", "重點 2"],
  "ai_summary": "適合卡片視圖呈現的 2 句話摘要。",
  "risks": [ { "code": "FX_STALE", "message": "..." } ]
}
```

---

### 3.4 測試門檻 (Testing Thresholds)

為確保「Context Engineering」的有效性，所有 Prompt 必須通過以下自動化測試門檻才能部署：

1.  **JSON 語法正確率 (Syntax Validity)**：**100%**
    *   測試方法：連續執行 20 次 Request，所有回應必須能被 `JSON.parse` 成功解析。

2.  **Schema 符合率 (Schema Compliance)**：**100%**
    *   測試方法：使用 Zod 或 Ajv 驗證回應結構，必須完全符合 `Context_Out_1` / `Context_Out_3` 定義，無多餘欄位或型別錯誤。

3.  **幻覺率 (Hallucination Rate)**：**< 5%**
    *   測試方法：針對價格 (Price) 進行抽樣人工驗證。若 AI 輸出的價格與官方網站差異超過 10% 且非匯率因素，視為幻覺。

4.  **回應延遲 (Latency)**：
    *   `/api/search`: < 8 秒 (包含 Grounding 時間)
    *   `/api/summarize`: < 5 秒

5.  **空搜尋處理**：
    *   若輸入不存在的城市 (e.g., "Atlantis")，必須回傳空陣列且不報錯 (`meta.flags` 包含 `NO_DATA`)。