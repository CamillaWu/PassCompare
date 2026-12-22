# 票券通卡比價王：給 AI 的專案規則

這是 Camilla 學 AI PM 的專案。工作方式是**先教後做**：先講清楚概念與選項，她決定之後才動手。

**工作流程（分支、Gemini 用量與記帳、vault 與看板規則）寫在 `pass-compare` skill**（`.claude/skills/pass-compare/SKILL.md`），做事前先讀。這份只放寫程式的規則。

## 文件在哪裡：照任務讀，不要整份讀

正本在 Obsidian vault `~/Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王/`。**全部文件的地圖在 `_index：票券通卡比價王` 的「🧭 文件地圖」，由 dataview 自動產生**（讀每份文件開頭的 `Summary`）。新文件放進 `01 產品`／`02 規格`／`03 驗證`（評測放 `03 驗證/評測/`，門票價格對照表放 `03 驗證/對照表/`，各地區通票清單放 `02 規格/通票清單/`）、寫好 `Summary` 就會出現，不用手改地圖；子資料夾地圖與 check-docs 都會自動往下找，開新的不用改；等 Camilla 勾或選的，開頭加 `待Camilla: 要她做什麼`，會自動列到 `_index` 最上面。這裡只放照任務分的短表。

**通票官網原文不在 vault**：放 Mac 本機 `scripts/private/sources/`（gitignored，倉庫公開、原文有版權，絕不能 commit）。2026-12-09 Camilla 決定搬出 vault，因為 vault 走 iCloud 同步。`.env.local` 的 `F8_DOCS_DIR` 指這裡（worktree 寫主資料夾的絕對路徑）；確認清單仍在 vault `03 驗證/確認清單/`（`VAULT_PROJECT_DIR` 或預設 vault 路徑）。超過 5 MB 的 PDF 不存，網址記在 `scripts/private/sources/_網址清單.md`。

PRD（175 KB）、資料契約（101 KB）、`評測/`【評測】F8 批改表（209 KB）很大：先 `grep -n '^## '` 找章節，只讀需要的那段。

| 要做什麼 | 先讀 |
|---|---|
| 任何工作開始前 | `pass-compare` skill；看板 `_🪧【Kanban】` 找對應卡片 |
| 改 `lib/types/schema.ts`、引擎規則 | `02 規格/`【資料契約】Schema v3 的對應章節與決定表 |
| 做產品決定、查以前怎麼決定 | `01 產品/`【決策紀錄】產品決策紀錄（照主題分組，新決定加在那組最後）、【PRD】4.3 待解決 |
| 加 API、外部服務、環境變數 | `02 規格/`【技術規格】、【清單】上線檢查清單 |
| 碰個資、抓外部網頁、上傳、分享 | `02 規格/`【資安】資安清單 |
| 改給 AI 的 prompt（讀條款、貼上行程等） | `02 規格/`【清單】AI prompt 清單（在哪、用哪個模型、何時觸發）；改讀條款的看【技術規格】「讀條款 prompt 的版本與分數」 |
| 換 AI 模型（換供應商、新版本、改思考設定） | `02 規格/`【模型卡】第 3 節「考過試的模型清單」＋功能規格 1.16：新舊兩個模型考同一份黃金集，過了才把模型加進 `lib/paste/model-exam.ts` |
| 跑付費 AI | `03 驗證/`【成本】成本模型（價目、先報價）；跑完 `scripts/log-cost.mjs` 自動記進【帳本】開發花費紀錄 |
| 跑評測、改驗收題 | `03 驗證/`【假設台帳】＋ `評測/` 該項上次的結果 |
| 查或改網站遇到某情況會怎樣（門檻、退路、推薦怎麼挑） | `01 產品/功能規格/`【功能規格】總覽＋對應那一份。先照總覽 3.1 判斷改動等級（小修／改規則／新功能）。改規則的順序：先改規格（編號 N.M）→ `scripts/acceptance.ts` 加題、段名標［規則 N.M］→ 改程式（決定 75）；小修 commit 寫［小修］，check-docs 才不擋 |
| 判斷算不算 MVP | `01 產品/`【範疇】MVP 完成定義 |
| 寫介面文字 | `01 產品/`【詞彙表】 |

做完照專案規則，更新表裡這次碰到的文件（看板卡片只留兩行：狀態一句＋剩一句，細節寫進文件），並跑 `npm run check-docs` 對帳；碰過原文或 `scripts/private/` 的，再跑 `npm run check-sources`（沒在用的原文與 `tmp-` 暫存檔搬到 `scripts/private/_to_delete/`，只搬不刪；新地區原文要先把標籤加進 `scripts/sources-pending.json`）。`99 封存/` 與倉庫 `docs/archive/` 是舊文件，不要照它們寫程式。教學內容寫在 vault 的 `2 Areas/AI PM/` 概念卡，不寫進規格文件。

## 規則

### 1. 寫程式時做的產品決定，當下就同步到 vault

寫程式常常會碰到規格沒想到的情況，需要臨時做決定（例如：額度制要不要算、票種不同算不算涵蓋）。

- 先問 Camilla，不要自己決定
- 決定之後**馬上**更新 vault 的對應文件（契約、【決策紀錄】產品決策紀錄、功能規格），不要等收尾
- 文件與程式說法不一致時，以 Camilla 最新的決定為準，兩邊都改

### 2. 改契約要先有文件

`lib/types/schema.ts` 照 vault 的資料契約文件改，不能反過來先改程式再補文件。契約版本號 `CONTRACT_VERSION` 跟著文件走。

### 3. 引擎是純規則計算

- `lib/algorithm/` 裡的比價引擎**不呼叫任何 AI**，同樣的輸入永遠得到同樣的輸出
- 做不到或刻意不算的規則，一定要：標旗標（`DataFlag`）＋寫進計算前提（assumptions）讓使用者看得到。**記錄但不計算，跟完全不管是兩件事**
- 會影響金額但算不準的，保守地當作沒涵蓋，不要算出過度樂觀的結果
- 帶 `RULE_NOT_MODELLED` 的方案不能被標成最划算

### 4. 名稱比對獨立於讀條款

通票涵蓋只記條款原名（`nameInTerms`），對到票券是 `lib/algorithm/name-match.ts` 的工作，結果與方法都要留下來。不要讓讀條款的 AI 順便判斷「這是不是同一個設施」（F5 證明它會判錯）。

### 5. 說完成之前要驗證

- `npx tsc --noEmit` 零錯誤
- 驗收題全部通過（`npm run acceptance`）
- 改到畫面的，要實際在瀏覽器看過

沒過就照實說哪裡沒過，不能說完成。

### 6. git

- 階段性 commit 不用問，做完告訴她 commit 了什麼
- **push 到自己的功能分支不用問；開 PR、合併到 main 一定先問**（2026-12-09 Camilla 改的。理由：功能分支最多只有 Vercel 預覽、隨時能刪，合併到 main 才會上線。倉庫是公開的，所以金鑰與 `scripts/private/` 照樣不能進 git）
- 例外：PR 開著 Auto-fix 時，依 Auto-fix 通知修的（CI 失敗、衝突、審查意見）修好、驗證過就直接 push，做完告訴她改了什麼（2026-11-30 Camilla 同意）
- 從 main 開短分支，做完開 PR 合回 main；commit 前先確認自己在哪條分支，只 add 自己改的檔案
- 金鑰只放 `.env.local`（已被 `.gitignore` 排除），不寫進程式碼，也不貼在對話裡

### 7. 寫法

- 註解用中文，寫**為什麼**，不只寫做什麼。尤其是產品決定，要寫出理由
- `lib/` 底下的檔案互相引用用相對路徑（`../types/schema`），讓驗收腳本不靠 Next.js 也能跑
- 使用者看得到的文字用繁體中文
