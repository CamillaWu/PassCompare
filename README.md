# 票券通卡比價王 PassCompare

> 貼上你的旅遊行程，算出「買通票」還是「單買」比較省，並把每一筆錢怎麼算的攤開給你看。
> Paste your itinerary, find out whether a travel pass actually saves money — with every assumption shown.

**正式網站：** https://passcompare.vercel.app

<!-- 截圖：之後補上正式網站北海道 8 天範例的電腦版與手機版 -->
<!-- ![北海道 8 天範例：比價結果](docs/images/result-desktop.png) -->
<!-- ![手機版](docs/images/result-phone.png) -->

---

## 解決什麼問題 · The problem

出國前排好行程，最後常卡在「要不要買通票」：

- 通票種類多，每張涵蓋的路線、設施、天數算法都不一樣，條款常常只有日文或德文
- 要自己對著行程一筆一筆加門票與車資，再跟通票價格比
- 網路上的「買了超划算」文章，算的是作者的行程，不是你的

比價王讀官方條款，對照**你的**行程逐日計算，告訴你哪種買法最省、省多少，以及**哪些規則它算不準**。

## 已上線的地區 · Live regions

共 24 個地區、436 張通票、408 個景點（2026-12-31 從程式算）。同一種票的不同天數分開算；跨區的票（例如 JAPAN RAIL PASS、Interrail）每個能用的地區都列，總數只算一次。

| 地區 | 通票 | 景點 | 路線與車資 |
|---|---|---|---|
| 東京（含箱根、鎌倉、河口湖） | 36 張 | 103 個 | NAVITIME（日本大眾運輸） |
| 關西（大阪、京都、奈良、神戶） | 35 張 | 16 個 | NAVITIME（日本大眾運輸） |
| 北海道（札幌、函館、洞爺湖） | 12 張 | 23 個 | NAVITIME（日本大眾運輸） |
| 福岡 | 19 張 | 12 個 | NAVITIME（日本大眾運輸） |
| 熊本、阿蘇 | 16 張 | 3 個 | NAVITIME（日本大眾運輸） |
| 名古屋、高山 | 15 張 | 8 個 | NAVITIME（日本大眾運輸） |
| 金澤（含加賀、能登、高岡、富山、五箇山、白川鄉） | 36 張 | 55 個 | NAVITIME（日本大眾運輸） |
| 沖繩 | 20 張 | 11 個 | NAVITIME（日本大眾運輸） |
| 首爾 | 11 張 | 11 個 | Google Maps |
| 釜山 | 8 張 | 9 個 | Google Maps |
| 香港 | 18 張 | 6 個 | Google Maps |
| 澳門 | 3 張 | 6 個 | Google Maps |
| 奧地利（維也納、薩爾斯堡、哈修塔特） | 15 張 | 17 個 | Google Maps＋ÖBB／WESTbahn 官方票價 |
| 德國（慕尼黑、新天鵝堡、柏林） | 37 張 | 21 個 | Google Maps |
| 瑞士 | 26 張 | 7 個 | Google Maps |
| 義大利（羅馬、佛羅倫斯、威尼斯） | 29 張 | 20 個 | Google Maps |
| 巴黎（含凡爾賽） | 19 張 | 13 個 | Google Maps |
| 倫敦 | 20 張 | 8 個 | Google Maps＋TfL 感應卡封頂 |
| 阿姆斯特丹 | 30 張 | 9 個 | Google Maps |
| 巴塞隆納 | 24 張 | 13 個 | Google Maps |
| 里斯本（含辛特拉、卡斯卡伊斯） | 21 張 | 27 個 | Google Maps |
| 布達佩斯 | 17 張 | 9 個 | Google Maps |
| 布拉格 | 14 張 | 13 個 | Google Maps |
| 紐約 | 21 張 | 8 個 | Google Maps＋OMNY 7 天封頂 |

通票多半由 AI 讀官方條款產生、讀兩次核對；少數交通票是人工整理。門票是官網上的外國觀光客價。

行程跨好幾個地區時（例如香港加澳門），每個地區各自比價；有通票同時能用在兩個地區，就合成一段、換成通票的貨幣再比。

## 怎麼運作 · How it works

```
 使用者貼上行程文字、截圖或 PDF
        │
        ▼
 ① AI 讀行程（Claude）────────── 只負責把文字整理成「第幾天去哪裡」
        │
        ▼
 ② 地點比對（Google Places）──── 對到景點、車站、飯店；對不到的標「未查價」，不亂猜
        │
        ▼
 ③ 路線與車資（Google Maps／NAVITIME）
        │
        ▼
 ④ 比價引擎（純規則，不用 AI）── 試遍通票組合，逐日計算
        │
        ▼
 結果：最省方案、每一筆錢的來源、計算前提、算不準的地方
```

通票的條款不是即時讀的，而是**事先讀好、驗證過**才進資料（下一段）。

技術：Next.js 16（App Router）、TypeScript、Tailwind、Zod、Upstash Redis（用量計數）、Vercel。

## AI 用在哪，不用在哪 · Where AI is (and isn't) used

這個專案最重要的設計決定：**AI 只負責「讀」，不負責「算」與「判斷」。**

| 工作 | 誰做 | 為什麼 |
|---|---|---|
| 讀通票條款（涵蓋範圍、效期、排除） | AI（Claude，早期的票是 Gemini 讀的） | 條款是非結構化的多語文件，這是 AI 擅長的 |
| 讀使用者貼上的行程 | AI（Claude，失敗時改用 Gemini） | 同上 |
| 條款上的設施名稱對到哪個景點 | **規則**（`lib/algorithm/name-match.ts`） | 評測 F5 發現 AI 會把不同設施判成同一個（例如「綠色車廂」對「特等車廂」），所以拆成獨立一步，比對方法與結果都留下來 |
| 比價計算 | **規則**（`lib/algorithm/pricing-engine.ts`） | 同樣的輸入一定得到同樣的結果，可以寫驗收題、可以追查每一塊錢 |

引擎遇到算不準的規則，不會假裝算得出來：

- 做不到或刻意不算的規則，標上旗標（`DataFlag`），並寫進畫面上的「計算前提」
- 會影響金額但算不準的，**保守地當作沒涵蓋**，寧可少說省多少，也不給過度樂觀的結果
- 帶「規則沒有模型化」旗標的方案，不能被標成最划算

## 怎麼驗證 · Verification

**讀條款的流程**（`scripts/extract/`）

1. AI 讀兩次，兩次結果要一致
2. 每一條規則都要附官方原文引文，程式檢查引文真的出現在官方頁面裡
3. 金額、天數的數字要能在引文裡找到
4. 通過的規則直接算進比價；沒通過的不算進排名，改成畫面上的中文是非題，讓使用者自己確認

**驗收題**（`npm run acceptance`）：1702 項檢查，涵蓋比價規則、名稱比對、用量煞車、資料防呆等。其中算術題的答案來自事先手算的對照表，不是跑完引擎再回填。

**評測與假設台帳**：每個產品假設（例如「AI 讀條款夠準」「Google 查得到日本大眾運輸」）都有編號與驗證狀態。結果不如預期的也記錄下來，例如 F7 發現 Google 查不到日本大眾運輸，所以日本改用 NAVITIME。

## 成本與用量控管 · Cost guardrails

這是用個人預算經營的專案，每個付費 API 都有上限：

- **Gemini**：先用免費額度，失敗才改付費；每次付費都記帳
- **Google Places**：主控台設每日配額，程式另有每月煞車（`lib/limits.ts`），超過就改用示範地點與車資估算，畫面上會說明，不會一直扣錢
- **NAVITIME**：每月 500 次；用完自動改成估算，並在畫面上說明
- **貼上行程**：每人、全站每天都有次數上限

## 在本機跑 · Run locally

```bash
pnpm install
touch .env.local             # 填入自己的金鑰（見下表）
npm run dev                  # http://localhost:3000
npx tsc --noEmit             # 型別檢查
npm run acceptance           # 驗收題
```

沒有金鑰也能打開範例行程，只是路線會改成估算。

### 環境變數 · Environment variables

只列名稱與用途。金鑰只放 `.env.local`（已被 `.gitignore` 排除），不進版本控制。

| 名稱 | 用途 |
|---|---|
| `GEMINI_API_KEY` | 讀行程的備用、讀條款 |
| `GEMINI_MODEL` | 備用時讀行程的模型 |
| `AI_PROVIDER` | 讀條款腳本用哪家 AI：`gemini`（預設）或 `claude`；只影響 `scripts/extract/`，網站本身不用 |
| `ANTHROPIC_API_KEY`／`CLAUDE_MODEL`／`CLAUDE_EFFORT`／`CLAUDE_MAX_USD` | `ANTHROPIC_API_KEY`：網站讀行程（沒設就改用 Gemini）、讀條款腳本。其他三個只給讀條款腳本用：模型（預設 Sonnet 5.5）、思考深度（預設 high）、每次執行花費上限（預設 US$2） |
| `GOOGLE_MAPS_API_KEY` | 地點搜尋、路線 |
| `RAPIDAPI` | NAVITIME（日本大眾運輸） |
| `UPSTASH_REDIS_REST_URL`／`UPSTASH_REDIS_REST_TOKEN` | 用量計數與煞車（也接受 Vercel 的 `KV_REST_API_*`） |
| `PASTE_DAILY_SITE_LIMIT` | 全站每天可貼上行程的次數 |
| `ADMIN_PASSWORD` | `/admin` 用量與失敗紀錄頁 |
| `NEXT_PUBLIC_BASE_URL` | 網站網址 |

## 程式在哪 · Code map

| 路徑 | 內容 |
|---|---|
| `lib/algorithm/` | 比價引擎、名稱比對、資料防呆 |
| `lib/types/schema.ts` | 資料契約（Zod），版本號 `CONTRACT_VERSION` |
| `lib/mock/` | 各地區的通票、景點、路線資料；`extracted/` 是讀條款產生的通票 |
| `lib/paste/` | 貼上行程：AI 讀取與地點比對 |
| `scripts/extract/` | 讀條款流程與自動檢查 |
| `scripts/acceptance.ts` | 驗收題 |
| `app/` | 頁面與 API |

## 文件與決策 · Docs & decisions

產品規格（PRD、資料契約、使用者旅程、假設台帳、評測）放在我的 Obsidian 筆記，倉庫只放程式。程式碼裡的中文註解會寫出每個產品決定的**理由**與日期，例如：

> 名稱不像就當價格未查，少算比多算保守。（`lib/regions.ts`，2026-12-02：札幌時計台、大通公園都在電視塔 300 公尺內，只看距離會全被當成電視塔門票，讓通票看起來比實際划算）

## 我的角色 · About this project

我是 Camilla，產品經理。這是我學 AI 產品管理的實作專案：用 AI 協作，從問題定義做到正式上線。

- **我負責**：定義問題與範圍、寫 PRD 與資料契約、做每一個產品決定（甲乙丙方案由我選）、設計驗收題與評測、決定哪些假設要先驗證、管成本
- **AI 負責**：Claude Code 寫大部分的程式；Claude 與 Gemini 在產品裡讀條款與行程
- **我學到最多的地方**：AI 產品的關鍵不在「讓 AI 做更多」，而在劃清楚 AI 的邊界，並讓使用者看得到哪裡不確定

---

價格與規則整理自各官方網站，可能過期，購買前請以官網為準。
