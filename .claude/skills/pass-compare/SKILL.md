---
name: pass-compare
description: 票券通卡比價王（PassCompare）的工作規則：程式與 vault 在哪、分支與 push 流程、Gemini 用量與記帳、vault 文件與看板怎麼改、怎麼跟 Camilla 做決定。做比價王的任何事（改程式、跑 AI、改 vault、更新看板、commit／push）之前先讀。
---

# 票券通卡比價王：工作規則

Camilla 邊學 AI PM 邊做的專案。一律用繁體中文回覆，表頭、選項（甲乙丙）也用中文。

## 在哪

| 東西 | 位置 |
|---|---|
| 程式 | `~/my_projects/pass_compare`（GitHub `CamillaWu/PassCompare`）。比價王的對話從這個資料夾開（2026-11-30 起），worktree `pass_compare-<名稱>` 共用同一份記憶 |
| 文件正本 | Obsidian vault `~/Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王/`，起點 `_index`，**全部文件的地圖在 `_index` 的「🧭 文件地圖」，dataview 依每份文件的 `Summary` 自動產生**，不用手改；進度看 `_🪧【Kanban】票券通卡比價王.md`。倉庫 `docs/` 只是封存。vault 不在工作資料夾內，Bash 寫入要 `dangerouslyDisableSandbox: true`；Write／Edit 可直接用 |
| AI PM 觀念卡 | vault `2 Areas/AI PM/`，一個觀念一張，標題不用【】；`Source_Type: 🤖 AI`、`Source: Claude` |
| 私人資料 | `scripts/private/`（gitignored，Camilla 的北海道行程），不能 commit、不能貼到外部 |
| 通票官網原文 | `scripts/private/sources/`（gitignored，平放，檔名【F8 地區】前綴）。2026-12-09 從 vault `04 原文` 搬出（vault 走 iCloud，她不要原文進 iCloud；評測她直接 Google 查，不對原文）。倉庫公開，**絕不能 commit**。`F8_DOCS_DIR` 指這裡；worktree 寫主資料夾絕對路徑。**超過 5 MB 的 PDF 不存**，網址記在同資料夾 `_網址清單.md`。確認清單還在 vault `03 驗證/確認清單/`。**存新地區原文時，把地區標籤加進 `scripts/sources-pending.json`**；讀完條款、tickets.json 寫好後拿掉，不然 check-sources 會把沒用到的舊檔一直留著（2026-12-09） |
| 暫存檔 | 各串的暫存檔（中間稿、快照、給她貼的一次性腳本）放 `scripts/private/_to_delete/`，或在 `scripts/private/` 取名 `tmp-` 開頭，check-sources 會一起搬走。`_to_delete/` 由她看過再整個刪（2026-12-09） |
| 金鑰 | 只在 `.env.local`，不印出值 |

## 分支、commit、push

- **main 是唯一的主線**。新工作從 main 開短分支，多個對話平行時用 worktree `~/my_projects/pass_compare-<名稱>`，做完開 PR 合回 main，合完刪分支與資料夾
- **commit 前先看 `git branch --show-current`**：主資料夾常被別的對話切到它的分支，別把自己的 commit 落在別人分支上。只 `git add` 自己改的檔案
- 階段性 commit 不用問，做完告訴她 commit 了什麼
- **push 到功能分支不用問；開 PR、合併到 main 要先問**（2026-12-09）。push 前把分支名改成「類型/簡短英文主題」（例：`feat/busan-region`）。有了遠端分支，容器與 Mac 之間不用再傳 git bundle
- 例外：PR 開著 Auto-fix 時，依 Auto-fix 通知修的（CI 失敗、衝突、審查意見）修好、驗證過就直接 push，做完告訴她改了什麼（2026-11-30）。Vercel 部署通知這種不用修的留言不動
- 合併前跑 `npx tsc --noEmit` 與 `npm run acceptance`（含私人驗收）
- 不再用的檔案直接移到垃圾桶，不留【作廢】副本

## Gemini 用量與記帳

1. 預設用免費 key；免費失敗才改付費用 `--free-then-paid`；她明說才用 `--paid`
2. **跑之前先報請求數與估計金額，她同意才跑**（讀一張票約 US$0.03～0.07）
3. 只重跑出問題的那一項；能不用 AI 驗證的優先（`--verify-saved` 等）
4. 開發、確認流程用 `--dev`（Flash-Lite）；量分數才用 `gemini-3.8-flash`
5. 免費額度所有對話共用（台灣約 16:00 重置），同一天只讓一個對話跑 AI 測試
6. 錢：AI Pro 每月 US$10 先扣，再扣預付 US$5。402＝帳上沒錢，不是 key 錯
7. **付費跑完自動記帳**（2026-12-09）：`scripts/extract/` 的腳本每次付費請求成功，都記一行到 `scripts/private/cost-pending.jsonl`。給她貼的 `run-*.sh` 最後一行固定加 `node scripts/log-cost.mjs "這次做什麼"`，它會在 vault《03 驗證/【成本】比價王：成本模型》「紀錄」加一列、更新每月累計。中途停掉的話 pending 會留著，下次跑 log-cost 一起記。`--dry` 可先看那一列。沒經過 `scripts/extract/` 的（`scripts/f8/`、`paste-itinerary-eval.mjs`、網站本身）仍要手動加一列
8. 不用第二個 Google 帳號疊免費額度（違反 Google APIs 條款）

## vault 文件與看板

- 檔名 `【類型】比價王：標題.md`；frontmatter 有 Project／Doc_Type／Version／Doc_Status／created／updated，內文開頭 `### Metadata` 的 parent／child／sibling
- **Doc_Status 只能用這四個值**：`⚪ 靈感/草稿 (Draft)`、`🟡 發展中 (Developing)`、`🟢 已定稿 (Finalized)`、`🔴 封存/觀察 (Pending)`
- **看板文件欄的欄名不能改**：MetaEdit 會把欄名寫回每份文件的 Doc_Status
- **工作卡片裡不要放 `[[文件連結]]`**：MetaEdit 會把那份文件的狀態改成工作欄名。用《文件名》文字代替
- **看板卡片前兩行合計 80 字以內，第三行只寫文件名**（2026-12-10 訂，2026-12-31 Camilla 改成現在的格式）。第一行粗體寫要完成什麼，用白話；第二行縮排一個 tab，開頭用記號寫誰做、何時、下一步；第三行寫細節在哪份文件：

  ```
  - [ ] **讀行程的 AI 換回 Gemini**
  	🙋 等你・1/9 前：看 Gemini 餘額，決定要不要儲值
  	📄 上線檢查清單
  ```

  - 記號只有三種：🙋 等你（Camilla）、🤖 Claude 可以做、📅 等日期或條件。同一欄照這個順序排，等她的在最上面
  - 文件名只寫「比價王：」後面那段，只寫一份、要跟檔名一樣（她 12-31 問「內容會不會對你太少」：短沒關係，但要知道去哪讀）。**開工前先讀這份**，不要只看卡片。沒有對應文件就不寫第三行
  - 更新時是**改寫第二行**，不是往後加。PR 編號、分數、決定編號、做過什麼都寫進對應文件；卡片上只有的細節先搬進文件再刪
  - 兩件事要不同人做，就拆成兩張卡。做完移到「✅ 完成」，只留結果與 PR 編號
  - `npm run check-docs` 會擋：太長、沒寫誰做、文件找不到。為什麼：以前只靠記得，三週後最長的一張有 300 多字
- 新文件要掛進看板的文件欄；封存的搬到 `99 封存`
- `【UJM】比價王：旅程總覽.canvas` 她親手調過版面：只改節點文字，不重新產生
- **不再用「模組 N」編號**，用白話名稱（比價引擎、真實資料、成本、埋點……）與 UJM A～H 站
- 決定一做就同步進 vault（【決策紀錄】產品決策紀錄對應主題那組、資料契約決定、看板）
- **做了什麼事 → 改哪些文件**（2026-12-09 加。起因：過程紀錄兩週沒人更新，因為規則只列文件名，沒列「什麼事該改哪份」）。每串做完照這張對一次，只改有變的段落：

  | 這次發生的事 | 要改的文件 |
  |---|---|
  | 跑了評測、假設有新結果 | 該假設的【評測】文件「紀錄」段寫過程、發現、學到的事；【假設台帳】狀態格只改一句結論加連結（過程不寫進台帳） |
  | 結果還在雲端專案檔案 | 搬進 vault 對應的【評測】／【對照表】（專案指示第 9 條） |
  | 花了 Gemini | 【成本】紀錄（`log-cost.mjs` 自動；沒經過 `scripts/extract/` 的手記） |
  | 產品決定 | 【決策紀錄】產品決策紀錄對應主題那組最後一列（取代舊決定時，舊那列「已被取代」標是）；動到契約就改【資料契約】 |
  | 改了或新增網站的規則（門檻、退路、顯示、出錯文案） | **先**改 `01 產品/功能規格/` 對應那一份（編號接最後一號、不重用；放進內容對的小標題，旅客看不到的監測、換模型、資料保存放「2.4 非功能需求與監測」，寫假設／當／就＋為什麼＋出處＋驗收）→ `scripts/acceptance.ts` 加題、段名標［規則 N.M］→ 再改程式。check-docs 會檢查兩邊編號對得上（決定 75，2026-12-17） |
  | PR 合併、功能上線或改成不做 | 【PRD】2.2 範疇邊界、【UJM】對應的站、看板卡；新環境變數、配額寫【清單】上線檢查清單；新 API 寫【技術規格】 |
  | 抓外部網頁、上傳、個資、分享 | 【資安】對應那條的「現在做到哪」 |
  | 改了給 AI 的 prompt | 跑 `node scripts/export-prompts.mjs` 更新【清單】AI prompt 清單的全文，並改那一段的白話與原因表（新提示詞要加進腳本的 PARTS）；讀條款的 prompt 另在【技術規格】版本表加一列（改了什麼、分數，沒量就寫沒量）；貼上行程的要同步改評測副本 `scripts/paste-itinerary-eval.mjs`。讀行程、讀條款、自動找票三份有考題：跑 `npm run prompt-check` 看要不要重考；考完在 `scripts/prompt-exams.ts` 加一筆分數（沒過也加），要先上線就寫 `notYet` 的原因，只對那一版有效（規則 1.20、8.23，決定 135） |
  | 跟真人測試有關 | 【計畫】真人測試與埋點 |
  | 加、改、刪埋點事件，或改了連結上的字（點連結是看字認的） | **先**改【埋點】埋點規劃的事件表，再改程式；/admin 的算法或顯示寫功能規格第 7 份 |

  《【台帳紀錄】假設驗證過程紀錄》2026-12-09 已凍結封存（Camilla 選甲），不要再寫
- 新文件一定要放進 vault 對的資料夾（評測結果放 `03 驗證/評測/`；要她寫答案的考題、標準答案放 `03 驗證/考題/`，檔名有「盲測」的不要打開；讀條款、盲讀核對、抽查的過程放 `03 驗證/評測/過程紀錄/`；選完不再用的搬 `99 封存/`（決定 129）；在 vault 開新資料夾前，先看根目錄《📢 發布設定》要不要標隱藏；門票價格對照表放 `03 驗證/對照表/`，各地區【清單】通票清單放 `02 規格/通票清單/`），frontmatter 寫 `Summary`（一句話：這份是什麼、什麼時候讀），地圖就自動列出；要她勾或選的加 `待Camilla: 要她做什麼`，她處理完就刪掉這行。只放雲端 project-files 她看不到
- 做完跑 `npm run check-docs` 對帳（契約版本、README 驗收題數、API 是否寫進技術規格、每份文件有沒有 Summary、功能規格的規則編號和驗收題對不對得上；△「題目在還沒合併的分支上」是提醒，不用補題，✗ 才要補）
- 碰過原文或 `scripts/private/` 的串，收尾再跑 `npm run check-sources`（要在 Mac 主資料夾或設好 `F8_DOCS_DIR`）：沒被 tickets.json、各分支程式、`scripts/private` 文字檔、vault 引用，也不在待讀清單的原文，和 `tmp-` 暫存檔，搬到 `scripts/private/_to_delete/<日期>/`，只搬不刪。`--dry` 先看。回報時把搬走的檔名列給她

## 怎麼跟她做決定

- **先教後做**：先講觀念，給 2～3 個選項（甲乙丙）並說建議哪個，她選了才動手
- 產品決定、標準答案（golden）都由她定；看過結果才改的標準答案要註明
- 排版小修最後一起做；影響讀懂資訊的才現在修
- 密碼、付款、授權、主控台設定由她自己操作，我給步驟
