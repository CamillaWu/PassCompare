# [Frontend] 票券通卡比價王：前端元件與狀態規格書

- **文件版本**：1.0
- **日期**：2026-01-26
- **狀態**：Draft
- **適用範圍**：PassCompare MVP (Next.js App Router)

---

## 目錄 (Table of Contents)

### 1. 總覽 (Overview)

#### 1.1 文件目的
本文件是「票券通卡比價王 (PassCompare)」MVP 前端開發的**唯一事實來源 (Single Source of Truth)**。
鑑於 Solo 開發資源有限，本規格書旨在預先定義：
1.  **元件樹 (Component Tree)**：避免開發時隨意拆分導致結構混亂。
2.  **狀態邊界 (State Boundaries)**：明確區分 URL、Server 與 Client State，防止資料不同步。
3.  **視覺標準 (Visual Standards)**：確保實作符合 PRD 的「信賴感」與「高質感」要求。

本文件補足了 `[技術藍圖]` 中架構層面的不足，專注於 **`app/` 目錄下的實作細節**。

#### 1.2 技術選型 (Tech Stack)
基於 Vercel Stack 的 MVP 技術組合：

| 分層 | 技術/套件 | 說明 |
|---|---|---|
| **Framework** | **Next.js 14+ (App Router)** | 使用 Server Components 作為預設，Client Components 僅用於互動。 |
| **Styling** | **Tailwind CSS** | 快速樣式開發，需配合 `prettier-plugin-tailwindcss`。 |
| **Components** | **shadcn/ui** (Radix UI) | 高品質無頭元件库，提供 Accessible 的互動基礎。 |
| **Icons** | **Lucide React** | 統一圖標風格。 |
| **Client State** | **URL Query** + **Zustand** | URL 為主要 Source of Truth；Zustand 用於非持久化 UI 狀態（如 Modal 開關）。 |
| **Data Fetching** | **Native Fetch** | 利用 Next.js 內建的 fetch cache 與 dedupe 機制。 |
| **Validation** | **Zod** | 用於驗證 URL Search Params 與由 API 回傳的資料結構。 |

### 2. 目錄結構與路由 (Directory & Routing)

#### 2.1 專案目錄結構 (Project Structure)
採用 Feature-First 的結構，將商業邏輯與通用 UI 分離。

```text
pass-compare-mvp/
├── app/                        # App Router Pages
│   ├── api/                    # Backend API Routes (defined in Blueprint)
│   ├── search/                 # Main Application Page
│   │   └── page.tsx            # URL: /search?q=...
│   ├── globals.css             # Tailwind Imports
│   ├── layout.tsx              # Root Layout (Providers)
│   └── page.tsx                # Landing Page
├── components/
│   ├── ui/                     # Shadcn UI (Button, Input, Card...) - 原子元件
│   ├── features/               # 業務邏輯元件
│   │   ├── search/             # 搜尋框、篩選器
│   │   ├── discovery/          # 左側資源庫 (ResourceCard)
│   │   ├── itinerary/          # 右側行程區 (ItineraryBoard)
│   │   └── comparison/         # 比價結果 (ComparisonTable, SummaryCard)
│   └── layout/                 # Header, Footer, Hero
├── lib/
│   ├── api-client.ts           # 前端 API 呼叫封裝 (Fetch wrapper)
│   ├── types.ts                # 共用 TypeScript 定義 (Zod schemas)
│   ├── utils.ts                # cn() helper
│   └── hooks/                  # Custom Hooks (useSearch, useItinerary)
└── public/                     # Static Assets
```

#### 2.2 App Router 路由規劃
MVP 僅包含兩個核心頁面，狀態主要依賴 URL參數。

| Route | File Path | 功能 | 主要狀態 (URL) |
|---|---|---|---|
| **Landing** | `app/page.tsx` | 首頁。提供大搜尋框與價值主張。 | 無 |
| **Workspace** | `app/search/page.tsx` | 主要工作區。包含「資源發現」、「行程規劃」與「比價結果」三欄式或互動介面。 | `q` (關鍵字)<br>`days` (天數)<br>`adults` (人數)<br>`items` (已選項目 IDs - *選填*) |

#### 2.3 檔案命名慣例
- **Components**: PascalCase (e.g., `ResourceCard.tsx`)
- **Utilities/Hooks**: camelCase (e.g., `useItinerary.ts`, `api-client.ts`)
- **Constants**: ALL_CAPS inside files.

### 3. 設計系統與樣式 (Design System)

為達成 PRD 要求的「信賴感」與「高質感」，採用 **Slate (基底)** + **Indigo (專業)** + **Amber (價值)** 的配色策略。

#### 3.1 核心色票 (Color Palette)
應使用者要求，採用 **High-Energy Orange (`hsl(25, 100%, 50%)`)** 作為品牌主色，傳達「超值、活力、行動力」。搭配沈穩的 Slate 灰色系以維持資訊易讀性。

在 Tailwind 設定均以 CSS Variables (`--primary`, `--secondary`) 實作以支援動態調整。

| 語意 (Semantic) | 參考色碼 / Tailwind | 用途 |
|---|---|---|
| **Primary** | `hsl(25, 100%, 50%)`<br>*(~orange-500)* | **品牌主色**。用於主要 CTA 按鈕 (Search/Compare)、Logo、重點金額強調。 |
| **Secondary** | `slate-900`<br>*(~black)* | **次要強調**。用於標題 (Headings)、次要按鈕、黑色背景區塊 (Dark Mode對應)。 |
| **Accent** | `teal-600` | **功能性強調**。用於「推薦標籤 (Best Match)」、「安全性」或與橘色形成的互補對比。 |
| **Background** | `orange-50 / slate-50` | 暖色調極淺灰。用於頁面背景，營造溫潤氛圍。 |
| **Surface** | `white` | 卡片、Modal、Side Panel 背景。 |
| **Muted** | `slate-500` | 輔助說明、Meta 資訊 (如日期、來源)。 |
| **Error** | `red-600` | 錯誤警告、過期資訊 (Stale Data)。 |

> **設計備註**：
> 主色 `hsl(25, 100%, 50%)` 非常鮮豔，應避免大面積鋪底（易造成視覺疲勞）。建議僅用於 **CTA 按鈕** 與 **關鍵數字 (Savings)**，背景則維持大面積留白或淺灰。

#### 3.2 字體與排版 (Typography)
使用 `next/font` 載入 Google Fonts，確保最佳載入效能與無版面位移 (CLS)。

-   **主要字體 (Sans)**: `Inter` (英數), `Noto Sans TC` (繁中)。
-   **強調字體 (Heading)**: `Outfit` (英數標題，增加現代感)。
-   **等寬字體 (Mono)**: `JetBrains Mono` (用於顯示票券代碼或 JSON)。

#### 3.3 全域共用元件 (Global UI)
基於 `shadcn/ui` 封裝，並配合橘色系主視覺進行微調。

-   **Button**:
    -   Primary: 背景色 `hsl(25, 100%, 50%)` / 文字 `white` / Hover `opacity-90`。
    -   Outline: 邊框 `slate-300` / 文字 `slate-700` / Hover `slate-50`。
    -   Ghost: 文字 `slate-600` / Hover `orange-50`。
-   **Card**: 所有的 Resource/Itinerary 項目皆基於 `Card` 元件。
    -   Style: 白底、圓角 `rounded-xl`、邊框 `border-slate-100`。
    -   Shadow: 預設 `shadow-sm`，Hover 時提升為 `shadow-md` (增加互動感)。
-   **Badge**:
    -   Default: `slate-100` / `slate-800` (通用標籤)。
    -   Accent: `teal-50` / `teal-700` (功能強調，如「含地鐵」)。
    -   Highlight: `amber-100` / `orange-700` (推薦標籤，如「Best Value」)。
-   **Skeleton**: 使用 `slate-100` 搭配 `animate-pulse`，維持載入時的視覺熱度。

### 4. 狀態管理策略 (State Management)
本專案嚴格區分「Shareable State」與「Ephemeral State」，遵循 URL-First 開發原則。

#### 4.1 URL State (Query Params) - 核心狀態
**定義**：任何值得被分享、書籤化的狀態，**必須**存在於 URL Query String 中。這也是 `Context_In` 的數據來源。
**工具**：`next/navigation` (useSearchParams, useRouter) + `zod` (驗證)。

| 參數 Key | 說明 | 範例 | Zod 驗證規則 |
|---|---|---|---|
| `q` | 搜尋目標城市 | `?q=Tokyo` | `z.string().min(1)` |
| `days` | 行程天數 | `&days=3` | `z.number().min(1).max(30).default(3)` |
| `adults` | 成人人數 | `&adults=2` | `z.number().min(1).max(10).default(1)` |
| `items` | 已選票券清單 | `&items=tkt_01,pass_02` | `z.string().transform(s => s.split(','))` |
| `sort` | 排序方式 | `&sort=price_asc` | `z.enum(['price_asc', 'value_desc'])` |

#### 4.2 Client State (React Context/Zustand) - 互動狀態
**定義**：僅存在於當前瀏覽器 Session、不需分享的 UI 狀態。
**工具**：`zustand` (輕量級、無 Provider Hells)。

- **UI Store (`useUIStore`)**:
    - `isSidebarOpen`: Boolean (行動版側邊欄)
    - `isSearchModalOpen`: Boolean (全螢幕搜尋)
    - `viewMode`: 'grid' | 'list' (資源列表顯示模式)

#### 4.3 Server State (Async Data) - 資料快取
**定義**：從後端 API 獲取的非同步資料。
**工具**：Next.js **Native Fetch** (Server Components) + **SWR** (Client Polling/Revalidation)。

- **Discovery Data (`/api/search`)**:
    - 優先在 Server Component (`page.tsx`) 透過 `fetch` 獲取，利用 Next.js Request Memoization。
    - Client 端若需更新 (如 Filter)，使用 `useSWR` 或 `router.refresh()`。
- **Aggregation Status**:
    - 若後端採用 Streaming 或長輪詢架構，前端需處理 Loading/Error/Partial 狀態。

### 5. 核心元件規格 (Component Specifications)

#### 5.1 佈局容器 (Layout Containers)
- **`app/layout.tsx`**:
    - `RootLayout`: 包含 `<html>`, `<body>`, Font Variable, 以及全局 Providers (如 `SearchHistoryProvider` 但 MVP 暫無).
    - Header: 包含 Logo (Nav to `/`) 與簡易導航.
    - `div.min-h-screen`: 背景色設定 `bg-background` (Orange-50/Slate-50).

#### 5.2 Feature: 搜尋 (Search Module)
- **`SearchBox`** (`components/features/search/SearchBox.tsx`)
    - **Props**: `initialValue?: string`, `miniMode?: boolean`
    - **Behavior**:
        - Input 綁定 local state.
        - `onSearch` 觸發 `router.push(/search?q=...)`.
        - Mini Mode: 用於 Header 或結果頁上方，高度較小.

#### 5.3 Feature: 資源庫 (Discovery Module)
- **`ResourceCard`** (`components/features/discovery/ResourceCard.tsx`)
    - **Props**: `data: Attraction | Pass`, `onAdd?: (id) => void`
    - **Visual**:
        - 左圖右文 (Mobile: 上圖下文).
        - 顯示 `price` (Orange).
        - 顯示 `badges` (如 "JRPASS", "Subway").
    - **Action**: "加入比價" 按鈕 (觸發 Local/URL state update).

#### 5.4 Feature: 行程規劃 (Itinerary Module)
- **`ItineraryBoard`** (`components/features/itinerary/ItineraryBoard.tsx`)
    - **Props**: `days: number`, `items: SelectedItem[]`
    - **Logic**: 顯示 1~N 天的行程插槽. 支援拖曳或點擊移除.

#### 5.5 Feature: 比價結果 (Comparison Module)
- **`ComparisonTable`** (`components/features/comparison/ComparisonTable.tsx`)
    - **Props**: `results: ComparisonResult[]`
    - **Visual**:
        - 兩欄對照: [基準方案] vs [推薦方案].
        - **Total Price**: 使用 H1 甚至更強調的字體顯示.
        - **Savings**: 顯示 `(省下 ¥1,500)` 並使用 Accent Color.

---

### 6. 互動流程與錯誤處理 (Interactions)

#### 6.1 載入狀態 (Loading/Skeleton)
利用 React Suspense 與 Next.js `loading.tsx`。

- **全頁載入**: `app/search/loading.tsx` -> 顯示 `SearchSkeleton` (包含 Header + 3欄骨架).
- **局部載入**: 當 API 呼叫 (`/api/summarize`) 尚在進行時，`ComparisonSection` 顯示 `TableSkeleton`。

#### 6.2 錯誤邊界 (Error Boundaries)
- **`app/error.tsx`**: 全局錯誤捕捉 (500 Error).
- **API Error**: 若 `/api/search` 回傳 404，UI 顯示 `EmptyState` ("找不到相關景點，試試別的關鍵字？").
- **Stale Data**: 若 API 回傳 `flag: STALE_DATA`，在價格旁顯示黃色驚嘆號 Badge ("資料可能過期").
