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
| 文件正本 | Obsidian vault `~/Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王/`，起點 `_index`，進度看 `_🪧【Kanban】票券通卡比價王.md`。倉庫 `docs/` 只是封存。vault 不在工作資料夾內，Bash 寫入要 `dangerouslyDisableSandbox: true`；Write／Edit 可直接用 |
| AI PM 觀念卡 | vault `2 Areas/AI PM/`，一個觀念一張，標題不用【】；`Source_Type: 🤖 AI`、`Source: Claude` |
| 私人資料 | `scripts/private/`（gitignored，Camilla 的北海道行程），不能 commit、不能貼到外部 |
| 金鑰 | 只在 `.env.local`，不印出值 |

## 分支、commit、push

- **main 是唯一的主線**。新工作從 main 開短分支，多個對話平行時用 worktree `~/my_projects/pass_compare-<名稱>`，做完開 PR 合回 main，合完刪分支與資料夾
- **commit 前先看 `git branch --show-current`**：主資料夾常被別的對話切到它的分支，別把自己的 commit 落在別人分支上。只 `git add` 自己改的檔案
- 階段性 commit 不用問，做完告訴她 commit 了什麼；**每次 push 都要先問**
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
7. **每次付費跑完，在 vault《03 驗證/【成本】比價王：成本模型》「開發花費紀錄」加一列**（台灣時間、做什麼、請求數、金額註明回報或估計、從哪扣），更新每月累計
8. 不用第二個 Google 帳號疊免費額度（違反 Google APIs 條款）

## vault 文件與看板

- 檔名 `【類型】比價王：標題.md`；frontmatter 有 Project／Doc_Type／Version／Doc_Status／created／updated，內文開頭 `### Metadata` 的 parent／child／sibling
- **Doc_Status 只能用這四個值**：`⚪ 靈感/草稿 (Draft)`、`🟡 發展中 (Developing)`、`🟢 已定稿 (Finalized)`、`🔴 封存/觀察 (Pending)`
- **看板文件欄的欄名不能改**：MetaEdit 會把欄名寫回每份文件的 Doc_Status
- **工作卡片裡不要放 `[[文件連結]]`**：MetaEdit 會把那份文件的狀態改成工作欄名。用《文件名》文字代替
- 卡片格式：`【標籤】標題：做了什麼｜剩：下一步`，短。做完移到「✅ 完成」
- 新文件要掛進看板的文件欄；封存的搬到 `99 封存`
- `【UJM】比價王：旅程總覽.canvas` 她親手調過版面：只改節點文字，不重新產生
- **不再用「模組 N」編號**，用白話名稱（比價引擎、真實資料、成本、埋點……）與 UJM A～H 站
- 決定一做就同步進 vault（PRD 4.2 決策紀錄、資料契約決定、看板）

## 怎麼跟她做決定

- **先教後做**：先講觀念，給 2～3 個選項（甲乙丙）並說建議哪個，她選了才動手
- 產品決定、標準答案（golden）都由她定；看過結果才改的標準答案要註明
- 排版小修最後一起做；影響讀懂資訊的才現在修
- 密碼、付款、授權、主控台設定由她自己操作，我給步驟
