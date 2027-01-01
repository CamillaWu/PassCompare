/**
 * 讀條款成合約：共用的部分（prompt、呼叫 AI、組成通票）
 *
 * run.ts（實驗：跑 3 次對答案）與 pipeline.ts（上線流程：讀兩次、比對、人工確認）共用，
 * 兩邊用的 prompt 一字不差。
 *
 * 讀條款的 AI 可以換（2026-12-09 加）：.env.local 的 AI_PROVIDER=gemini（預設）或 claude，
 * 或指令加 --provider=claude。Claude 的接法在 claude.ts，這裡只決定走哪條路。
 */
import { readFileSync, existsSync, appendFileSync, mkdirSync } from "fs";
import { join, extname, basename } from "path";
import { homedir } from "os";
import { PassSchema, type Pass } from "../../lib/types/schema";
import { callClaude, claudeCostUsd, type Part, type Content, type CallOptions, type Grounding, type ClaudeUsage } from "./claude";

export type { Part, Content, CallOptions, Grounding, ClaudeUsage } from "./claude";

export const ROOT = process.cwd();
// .env.local 不存在時當作空的：比較表、--dry、批改不需要金鑰，不該因為沒有這個檔就整支停掉
const envPath = join(ROOT, ".env.local");
const env = existsSync(envPath) ? readFileSync(envPath, "utf8") : "";
const get = (k: string) => env.match(new RegExp(`^${k}=(.+)$`, "m"))?.[1]?.trim();
const arg = (k: string) => process.argv.find(a => a.startsWith(`--${k}=`))?.split("=").slice(1).join("=");

/** 讀條款用哪家 AI：指令 --provider= 優先，其次 .env.local 的 AI_PROVIDER，都沒有就是 Gemini（維持原本行為） */
export const PROVIDER: "gemini" | "claude" = (arg("provider") ?? get("AI_PROVIDER") ?? "gemini") === "claude" ? "claude" : "gemini";

const KEY = get("GEMINI_API_KEY");
/** 免費專案的 key（2026-11-25）：先用免費的，次數用完或免費方案不支援時自動換付費的。只送公開的官方條款與網頁 */
const FREE_KEY = get("GEMINI_API_KEY_FREE");
let useFree = PROVIDER === "gemini" && !!FREE_KEY && !process.argv.includes("--paid");
const FREE_THEN_PAID = process.argv.includes("--free-then-paid");
const CLAUDE_KEY = get("ANTHROPIC_API_KEY");
/** compare.ts 用：沒有免費 Gemini key 時不能讓它重跑 Gemini（會直接走付費 key） */
export const HAS_FREE_GEMINI_KEY = !!FREE_KEY;
/** 每個測試跑幾次：預設 1 次（省錢），要看穩定度再加 --runs=3 */
export const RUNS = Number(arg("runs") ?? 1);
/**
 * 模型：
 * Gemini（2026-11-26 Camilla 選乙：只用免費額度）
 * - 預設 GEMINI_MODEL（gemini-3.8-flash）：正式量分數用，免費每天 20 次，跟之前的結果才能比
 * - --dev：開發用 Flash-Lite（GEMINI_MODEL_DEV，預設 gemini-3.5-flash-lite），只用來確認程式、格式、流程，**分數不能拿來比**
 * Claude（2026-12-09 Camilla 選甲：評測比 Sonnet 5.5 與 Haiku 5.5，不比 Opus）
 * - 預設 CLAUDE_MODEL，沒設就是 claude-sonnet-5-5
 * - --dev：CLAUDE_MODEL_DEV，預設 claude-haiku-5-5（便宜約 20 倍，確認流程用）
 * - 指令加 --model=… 可以臨時換（比較腳本用這個一次跑兩個模型）
 */
export const DEV = process.argv.includes("--dev");
export const MODEL = arg("model") ?? (PROVIDER === "claude"
  ? (DEV ? (get("CLAUDE_MODEL_DEV") ?? "claude-haiku-5-5") : (get("CLAUDE_MODEL") ?? "claude-sonnet-5-5"))
  : (DEV ? (get("GEMINI_MODEL_DEV") ?? "gemini-3.5-flash-lite") : (get("GEMINI_MODEL") ?? "")));
/**
 * 官網原文資料夾。2026-12-09 Camilla 決定：原文搬出 Obsidian vault（vault 走 iCloud 同步，她不想讓官網原文進 iCloud），
 * 改放 Mac 本機 scripts/private/sources/（gitignored；倉庫公開、原文有版權，絕不能 commit）。
 * worktree 裡的 scripts/private 是空的，所以各 worktree 的 .env.local 要寫主資料夾的絕對路徑；沒寫才用本資料夾的。
 */
export const DOCS = get("F8_DOCS_DIR") ?? join(ROOT, "scripts/private/sources");
/**
 * vault 的專案資料夾（確認清單、開發花費紀錄在這裡）。以前從 DOCS 往上一層推算，原文搬出 vault 後就推不到了，
 * 所以跟 check-docs、log-cost 一樣：先看環境變數／.env.local 的 VAULT_PROJECT_DIR，沒有就用 Camilla Mac 的預設位置。
 */
export const VAULT = process.env.VAULT_PROJECT_DIR ?? get("VAULT_PROJECT_DIR")
  ?? join(homedir(), "Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王");

const EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;
type Effort = typeof EFFORTS[number];
const effortRaw = arg("effort") ?? get("CLAUDE_EFFORT") ?? "high";
/** Claude 思考深度，預設 high（理由見 claude.ts 的 ClaudeConfig） */
export const CLAUDE_EFFORT: Effort = (EFFORTS as readonly string[]).includes(effortRaw) ? effortRaw as Effort : "high";

/**
 * Claude 每次執行最多花多少美元（預設 2）。為什麼要有：Gemini 有免費 key 擋在前面，Claude 沒有，
 * 每一次都直接扣那 US$100 額度；迴圈寫錯或條款很長時，一次執行就可能燒掉不少。
 * 超過就停，已經讀完的結果照樣存著。要提高就加 --max-usd=5 或在 .env.local 設 CLAUDE_MAX_USD。
 */
export const MAX_USD = Number(arg("max-usd") ?? get("CLAUDE_MAX_USD") ?? 2);
let spentUsd = 0;
/** 這次執行到目前估計花了多少（只算 Claude；Gemini 照舊以成本模型為準） */
export const spent = () => spentUsd;

export interface TicketFile { id: string; tier: "terms" | "official_other" | "unofficial"; name: string; url: string; file: string; /** 這份原文跟整張票不同天存的才填（2026-12-30：官網改版後只補存一段） */ fetched_at?: string }
export interface TicketConfig { name: string; focus: string; files: TicketFile[]; fetched_at: string }
export const TICKETS: Record<string, TicketConfig> = JSON.parse(readFileSync(join(ROOT, "scripts/extract/tickets.json"), "utf8"));

export function requireEnv() {
  if (PROVIDER === "claude") {
    if (!CLAUDE_KEY || !DOCS) {
      console.error("請確認 .env.local 有 ANTHROPIC_API_KEY、F8_DOCS_DIR（讀條款設成用 Claude）");
      process.exit(1);
    }
    console.log(`讀條款用 Claude（${MODEL}，effort ${CLAUDE_EFFORT}），這次最多花 US$${MAX_USD}`);
    return;
  }
  if (!KEY || !MODEL || !DOCS) {
    console.error("請確認 .env.local 有 GEMINI_API_KEY、GEMINI_MODEL、F8_DOCS_DIR");
    process.exit(1);
  }
}

// ───────── prompt ─────────

// 說明文字要寫繁體中文（契約決定 48，2026-12-08 Camilla 選甲；47 是東京串的 maxRides）：受測者看不懂日文須知，
// 存資料時翻一次最省，不用每次顯示都叫 AI 翻；日文原句留在引文，使用者還是看得到原文。
const FORMAT = `只輸出一個 JSON 物件，欄位如下。條款沒寫的欄位直接省略，不要猜（「沒寫」不等於「不限」）。

{
  "name": "票名，照抄原文",
  "price": 大人一張的價格（數字，當地貨幣）,
  "validity": 下列其中一種
    {"type":"continuous_hours","hours":N}   啟用後 N 小時
    {"type":"calendar_days","days":N}       N 個日曆日（例：當天到末班車＝1）
    {"type":"consecutive_days","days":N}    啟用後連續 N 天
    {"type":"flexible_days","days":N,"withinDays":M}  第一次使用起 M 天內任選 N 天，可以不連續（例：10 天內任選 4 天）
    {"type":"date_range","start":"YYYY-MM-DD","end":"YYYY-MM-DD"}（整段期間都能用的季節票；「啟用後 N 天」不要用這個）
    前四種可加 "lastDate":"YYYY-MM-DD"：條款寫「最晚到某天、有效期限某天」時填（例：最初使用日起 2 個月，最晚 2027-09-30）。
    條款寫「N 個月」時，days 填連續 N 個月最短的天數：1→28、2→59、3→89、4→120、5→150、6→181、12→365,
  "startTrigger": "first_use"（第一次使用時開始算，小時票也是這個）| "specified_date"（買的時候指定日期）| "purchase"（購買或儲值那天）。條款沒說那一天怎麼決定就省略,
  "usableOn": 只有特定日子才能用時才填（例：只限週六、週日、國定假日），每天都能用就省略。
    {"weekdays":[0～6，0＝週日、6＝週六], "holidays":true（國定假日也能用）, "extraDateRanges":[{"start":"MM-DD","end":"MM-DD"}]（另外能用的日期區間，例：暑假 8/1～8/20 填 {"start":"08-01","end":"08-20"}）},
  "fieldEvidence": {"price":[引文], "validity":[引文], "startTrigger":[引文], "usableOn":[引文]（有填 usableOn 才要）},
  "coverage": [票價已經包含的設施（免費入場，或任選 N 個），以及持票買門票一律打固定折扣、沒有其他條件的設施（mode "discount"，例：觀景台 20% off）。有條件的折扣（限某些時段、限套餐、要另外出示東西）、送東西的不放這裡，放 perks
    {"mode":"full"|"quota"|"discount", "discount":{"kind":"percent","value":折掉幾%} 或 {"kind":"amount","value":折抵金額}（discount 才有）, "quota":N（quota 才有）, "quotaGroup":"組名"（quota 才有，而且條款把設施分組、每組各選幾個時才填，例：A 組任選 1、B 組任選 2；同組每一項的 quota 寫那組能選幾個）, "quotaSlot":"選項編號"（quota 才有，而且條款的某一個選項本身又是「幾個裡選一個」時才填，例：7 個活動任選 5 個、第 7 項是 4 處景點選 1 處，那 4 處都寫 "7"；選中其中一處佔 1 個名額）, "nameInTerms":"設施名，照抄原文",
     "conditions":[使用這個設施的限制，下列其中一種；沒有限制就省略
        {"kind":"once_per_pass"}（效期內每處限用一次）
        | {"kind":"reservation_required","note":"…"}（照做就能用、只是提醒：要先預約、到指定窗口換票、出示護照、要跟導覽團參觀；
            以及免費的是哪一部分的說明，例如「只含觀景台，不含纜車」「不含快速通關、投幣設施」）
        | {"kind":"time_window","until":"HH:MM"（幾點前入場才免費）,"from":"HH:MM"（幾點後才免費）,"otherwise":{"kind":"percent","value":N}|{"kind":"amount","value":N}（時段外改成打折才填）}
            （只有某個時段入場才免費，例：「11:00 前入場免費，之後 8 折」）
        | {"kind":"unavailable_dates","ranges":[{"start":"MM-DD 或 YYYY-MM-DD","end":"同一種寫法，含當天","weekdays":[0～6，0＝週日]（選填）}],"text":"…"}
            （有寫具體日期的休館、暫停營業、通票不能用的期間、除外期間。只寫月日＝每年都一樣，有寫年份＝只有那一次；
            跨年寫 {"start":"11-20","end":"04-10"}。weekdays 有填＝區間內只有這幾個星期幾不能用，
            例：「11/20 與 3/1～3/15 休館」＝兩段區間 11-20～11-20、03-01～03-15；
            「只有 5、6 月的週六、週日營運」＝{"start":"05-01","end":"06-30","weekdays":[1,2,3,4,5]} 加上 {"start":"07-01","end":"04-30"}（其他月份整段都不能用）。
            條款列的是「可以用的日子」時，看最後的核對第 3 點）
        | {"kind":"other","text":"…"}（會讓這張票在某些日子或時段完全用不了、但寫不成上面幾種的限制，例如只限平日、「限定期間開放」這種沒寫日期的限期）。
        現場客滿就不能用、要換指定時段的票，放 reservation_required 提醒，不是 other。
        營業資訊（公休日、營業時間、最後入場時間）不是限制，不要放進 conditions], "evidence":[引文]}],
  "transportCoverage": 不含交通就省略。{
    "rules":[{
      "operators":[{"nameInTerms":"業者名，照抄原文"}]（條款沒寫業者就省略；省略時 scope 只能用 listed_stations。條款用發照單位或主管機關表示範圍時，例如「首爾市發照的公車」，nameInTerms 填那個發照單位在當地語言的正式名稱，例如「서울특별시」，aliases 放條款原文寫法）,
      "modes":["subway"|"rail"|"bus"|"tram"|"monorail"|"ferry"|"ropeway"],
      "scope": {"kind":"all_lines"}（全線）
             | {"kind":"listed_lines","lines":[{"nameInTerms":"路線名"}]}
             | {"kind":"listed_stations","label":"section"|"area","stations":[{"nameInTerms":"站名"}],"incomplete":true|false}（條款列出區間或站；只放能用的站。清單有分頁、沒列完，incomplete 填 true）
             | {"kind":"map_area","note":"說明"}（條款只說「指定區間」「依路線圖」，沒列出路線或車站）,
      "certainty": "stated"（條款寫清楚）| "unclear"（有提到但沒寫清楚）| "conflicting"（不同檔案說法不同）,
      "certaintyNote": "unclear 或 conflicting 時，說明哪裡不清楚",
      "discount": {"kind":"percent","value":折掉幾%}（條款寫搭這些車只打折、不是免費時才填，例：30% off＝30、八折＝20；免費就省略）,
      "maxRides": 效期內這條規則最多搭幾次（條款寫「單程」填 1、「去回／來回」填 2、「限搭 N 次」填 N；沒寫次數限制就省略）,
      "evidence":[引文]}],
    "exclusions":[{"nameInTerms":"不能搭或要補費的", "kind":"not_covered"|"surcharge", "fee":每搭一趟另付的固定金額（surcharge 才填，例：臥鋪費、座位費；條款寫範圍填上限，沒寫金額就省略。nameInTerms 寫條款上的車種名如 KTX、ITX，一個車種一筆）, "note":"…", "evidence":[引文]}]
  },
  "perks": [出示票券才有的折扣或贈品（票價沒包含）
    {"nameInTerms":"店名或設施名，照抄原文",
     "offer": {"kind":"percent","value":折掉幾%（10%割引＝10）} | {"kind":"amount","value":折抵金額} | {"kind":"gift","text":"送什麼"} | {"kind":"other","text":"…"},
     "note":"條件（例：套餐除外、點餐時出示、不可併用）", "evidence":[引文]}],
  "purchaseNotes": {
    "eligibility": "anyone"（條款明寫不限）| "foreign_passport_only" | {"other":"…"},
    "paymentMethods": ["cash"|"credit_card"|"ic_card"|"mobile_pay"],
    "activationDeadline": {"monthsAfterPurchase":N, "latestStartDate":"YYYY-MM-DD"}（購買後多久內要開始用）,
    "cardRestriction": {"kind":"domestic_cards_only", "certainty":"stated"|"unclear"|"conflicting", "note":"…", "evidence":[引文]}（只收當地發行的信用卡、提款卡時才填）,
    "refund": {"kind":"refundable"（可以退）|"not_after_activation"（開通或使用後不能退）|"non_refundable"（買了就不能退）, "note":"手續費、期限等", "evidence":[引文]}（條款沒寫就省略）,
    "note": "上面寫不進去、旅客買票或用票時要知道的事",
    "evidence":[引文]},
  "purchaseChannels": [檔案裡提到的購買管道，只列檔案寫到的，不要自己補
    {"kind":"official_site"（官網）|"official_app"（官方 App）|"counter"（窗口、案內所、車站）|"ticket_machine"（售票機）|"authorized_agent"（官方列出的代理商，例如 Klook）。判斷官方或代理商看「誰經營這個網站或 App」：檔案寫明由票券發行單位以外的公司營運（常寫在頁尾、註腳），就填 authorized_agent，即使是官方頁面介紹的,
     "name":"管道名稱，照抄原文（例：市電車内、函館駅前案内所）",
     "url":"購買頁網址，只填檔案裡寫出來的完整 https 網址，沒寫就省略",
     "deviceRestriction":"只能用特定裝置時寫出來（例：只限 Android 12 以上）",
     "obtain":"digital"（手機 QR 碼直接用）|"exchange_required"（拿到兌換券或 QR 碼，要到窗口換實體票）|"physical"（當場拿到實體票）|"card_then_charge"（要先買實體卡再儲值）（檔案沒寫就省略）,
     "note":"這個管道的限制（例：只收現金、只在某期間販售）", "evidence":[引文]}],
  "sources": [{"id":"檔案代號", "source_updated_at":"YYYY-MM-DD"（這份檔案的內容是哪天的資料：只看檔案自己標的「更新日期」「最後修改」「某年某月現在」。和曆換成西元（令和6年＝2024年），只寫到月就填該月 1 日。規定的生效日（「自某日起適用」）、販售期間、列印或存檔時間都不算。沒有就省略）}],
  "makerNotes": [給做資料的人看的筆記，不會給旅客看；沒有就省略
    {"field":"跟哪一欄有關，例：purchaseNotes.note、price、perks", "text":"一件事一筆"}]
}

引文的格式：{"sourceId":"檔案代號","quote":"逐字照抄檔案裡的句子，保留原文語言"}。每條交通規則、每個排除、每個設施、每個折扣與優惠、購買須知、每個購買管道，至少附一句。

說明文字寫給誰看：所有 note、text、certaintyNote、eligibility.other、deviceRestriction 都會直接顯示在網站上，讀的人是看不懂日文、英文的台灣旅客。
- 用繁體中文寫（金額、時間、App 名稱照抄），不要整段貼外文。原文只放在引文的 quote
- 只寫旅客買票或用票時用得到的事。你怎麼讀、哪一頁沒讀、欄位先填了什麼、檔案代號、同一頁還有哪些別的票，都寫進 makerNotes
- 官網沒寫清楚、會影響旅客的，用旅客的角度寫。例（虛構）：不要寫「原文沒寫能不能退，這裡先不填」，寫「能不能退，官網沒寫，買之前先問」；欄位沒填這件事寫進 makerNotes
- 行話、代號後面用中文說明拿來做什麼，檔案有寫才說明，不要猜。例（虛構）：不要只寫「先領引換證」，寫「先領引換證（到窗口換票用的單子，不能直接搭車）」。站名、App 名、票名是外文不用說明
- 會影響怎麼買、能用幾天、多少錢的事，檔案沒講定：寫清楚是哪裡沒講定，再告訴旅客怎麼做。例（虛構）：不要只寫「效期寫 5 或 6 天」，寫「效期官網寫 5 或 6 天，沒說哪一種票是幾天，買之前先問窗口」
- 兩個期限或規定是不同買法、不同身分的，分開寫，各寫清楚是哪一種情況。例（虛構）：不要寫「14 天內要領票。可提前 20 天買」，寫「在便利商店買的，14 天內要領票；在網站買，最早 20 天前」
nameInTerms、管道名稱照原文，不要翻譯（比對要用原名）。`;

// conditions 分三種（2026-12-09 Camilla 選乙＝改 prompt 重讀）：原本只給 AI「other」一種，
// 讀首爾 Discover Seoul Pass 時它把公休日、換票地點、「每處限一次」全寫成 other，引擎照規則當作不涵蓋，
// 120 小時券一個景點都算不到。讓 AI 直接分好類，營業資訊不進 conditions，比在 pipeline 逐字列白名單好維護。
// 同日第二輪（Camilla 選丙）：第一輪後 AI 仍把「只含觀景台、不含纜車」「不含 Magic Pass」「要跟導覽團」寫成 other，
// N 塔、樂天、宗廟算成不涵蓋。這些是說明免費的是哪一部分，對不對得上行程那張票由名稱比對負責（CLAUDE.md 規則 4），
// 所以改放提醒（資料契約 reservation_required 2026-12-09 的說明）。
// 2026-12-10 加 unavailable_dates（契約 v3.28，決定 64，Camilla 選乙）：大阪周遊卡有寫日期的休館、限期全寫成 other，
// 引擎整年都當不涵蓋；只休幾天的設施也被算成整年不能用。有日期就照日期擋，沒日期的才用 other。
const RULE_1 = `讀條款時遵守：條款列出完整清單時，沒列出的就是「不包含」，不是「沒寫」。只有「例如…等」舉例式的清單，沒列出才是「條款沒寫」。`;

/**
 * 交出去之前的核對（2026-12-31，決定 123，規則 8.18～8.20）。
 * 為什麼放在最後、單獨一段：考試錯的三種都不是格式沒教，是 AI 讀到了卻自己補、漏寫或只做一半，
 * 所以改成寫完再回頭對一次。例子一律虛構或用考題以外的票（規則 8.21），不然等於先給答案。
 * 以前「只有某兩個月的週末營運」那個範例只擋那兩個月，其他月份沒擋，剛好教 AI 做錯，一起改掉
 */
const FINAL_CHECK = `輸出之前，回頭對一次原文，這三件事最容易錯：

1. 起算方式沒寫就不要填。條款要說出那一天怎麼決定（第一次使用時、旅客選日期、購買那天），才填 startTrigger。只寫了能用多久、可以多早買、或只說有一個生效日，都不算，省略 startTrigger。不要用同類票券常見的做法推測。

2. 附帶的限制不能漏。限制常寫在名稱旁的星號、註腳、括號，或另一欄的注意事項裡；看到符號就去找它的說明。每一家能搭的業者、每一條路線、每一個設施都查一次：
   - 業者或路線要符合某個條件才能搭：單獨寫一條交通規則，certainty 填 unclear，certaintyNote 寫出條件，引文附上寫條件的那一句。不要跟沒有條件的業者寫在同一條，也不要因為不確定就整個省略
   - 明寫不能搭的車種、區間：放 exclusions
   - 設施的日期、時段限制：放那個設施的 conditions。同一個設施有好幾欄都寫了日期，每一欄都要收

3. 條款只列出能用的日子時，清單以外的每一天都不能用。用 unavailable_dates 把能用的日子之間、之前、之後的空檔全部寫成區間：
   - 往後要擋到這張票最晚能用的那天（條款沒寫，就擋到清單最後一天的一年後），清單沒提到的月份也要整個月擋掉
   - 往前擋到清單第一天的一年前
   - 要到某個時刻以後才免費、或只有打折的日子，不算能用的日子，一樣擋掉；text 寫出那幾天怎麼算
   - 清單只寫月日時，用販售期間或最晚使用日判斷是哪一年，寫成 YYYY-MM-DD
   例（虛構）：票最晚用到 2028-09-30，條款寫「可入場日：6 月 5～6 日、7 月 3 日」→ 2027-06-05～2028-06-04、2028-06-07～2028-07-02、2028-07-04～2028-09-30 三段。最後一段最容易漏`;

const TIER = { terms: "條款", official_other: "官方其他頁面", unofficial: "非官方" } as Record<string, string>;

/** 有不只一級來源時才加（PRD 4.2，2026-11-23 的兩條規則） */
const MULTI_SOURCE = `檔案分成「條款」和「官方其他頁面」（路線圖、購票頁、新聞、常見問題）。
- 官方其他頁面補充了條款沒寫清楚的地方（例如條款只說「指定區間」，路線圖列出了範圍），可以照官方其他頁面填，certainty 填 stated，引文指向那一頁
- 路線圖、範圍圖上有寫站名時，把圖上的站名逐一抄成 listed_stations（label 填 section），incomplete 填 true（圖通常只畫主要站）；不要只寫「依路線圖」（map_area 只留給沒有站名的圖）
- 條款和官方其他頁面說法不一樣時，不要自己挑一邊：交通規則的 certainty 填 conflicting，certaintyNote 寫出兩邊各怎麼說；購買須知寫在 note 裡，兩邊都寫出來（寫「官網說法不一：一處寫…，另一處寫…」，不要寫檔案代號）`;

export function buildPrompt(ticket: TicketConfig, fileList?: string, multiOverride?: boolean): string {
  const files = fileList ?? ticket.files.map(f => `- ${f.id}：${f.name}（${TIER[f.tier]}）`).join("\n");
  const multi = multiOverride ?? new Set(ticket.files.map(f => f.tier)).size > 1;
  return [
    `你是票券條款的閱讀助手。下面附上「${ticket.name}」的官方條款檔案。只根據這些檔案填寫，不要用檔案以外的知識。`,
    ticket.focus,
    `檔案代號：\n${files}`,
    RULE_1,
    ...(multi ? [MULTI_SOURCE] : []),
    FORMAT,
    FINAL_CHECK,
  ].join("\n\n");
}

/** 存下來的網頁轉成純文字（跟 F8 同一套） */
export function htmlToText(html: string) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .split("\n").map(l => l.trim()).filter(Boolean).join("\n");
}

// ───────── 檔案：PDF、圖片直接附 ─────────

export function fileParts(ticket: TicketConfig): Part[] {
  return ticket.files.flatMap((f): Part[] => {
    const path = join(DOCS, f.file);
    if (!existsSync(path)) throw new Error(`找不到條款檔案：${f.file}`);
    if (extname(f.file).toLowerCase() === ".html") return [{ text: `【檔案代號：${f.id}】\n${htmlToText(readFileSync(path, "utf8"))}` }];
    const mime = ({ ".pdf": "application/pdf", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png" } as Record<string, string>)[extname(f.file).toLowerCase()];
    // 不認得的副檔名以前會送出 mime 為 undefined 的請求、拿到難懂的 400；改成當場說清楚
    if (!mime) throw new Error(`不支援這種條款檔案：${f.file}`);
    return [{ text: `【檔案代號：${f.id}】` }, { inline_data: { mime_type: mime, data: readFileSync(path).toString("base64") } }];
  });
}

// ───────── 呼叫 AI（503、429 等一下再試，跟 F8 同一套） ─────────

/** Gemini 回傳的用量（照 API 原樣存，舊的紀錄 JSON 都是這個形狀） */
export interface GeminiUsage { promptTokenCount?: number; candidatesTokenCount?: number; thoughtsTokenCount?: number; totalTokenCount?: number }
export type Usage = GeminiUsage | ClaudeUsage;
export interface AIResult { text: string; usage?: Usage; modelVersion?: string; grounding?: Grounding; keyTier?: "free" | "paid" }

/** 兩家的用量欄位名不同；報表統一用這個印（輸出含思考） */
export function usageSummary(u?: Usage): { input: number; output: number; text: string } | null {
  if (!u) return null;
  if ("provider" in u) {
    const input = u.input_tokens + u.cache_read_input_tokens + u.cache_creation_input_tokens;
    return { input, output: u.output_tokens, text: `輸入 ${input}、輸出（含思考）${u.output_tokens}${u.web_search_requests ? `、搜尋 ${u.web_search_requests} 次` : ""}` };
  }
  const output = (u.candidatesTokenCount ?? 0) + (u.thoughtsTokenCount ?? 0);
  return { input: u.promptTokenCount ?? 0, output, text: `輸入 ${u.promptTokenCount}、輸出 ${u.candidatesTokenCount}${u.thoughtsTokenCount ? `、思考 ${u.thoughtsTokenCount}` : ""}` };
}

const errMsg = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** 讀條款、找票的腳本都經過這裡；依 PROVIDER 接到 Gemini 或 Claude */
export async function callAI(contents: Content[], opts: CallOptions = { json: true }): Promise<AIResult> {
  return PROVIDER === "claude" ? callClaudeGuarded(contents, opts) : callGemini(contents, opts);
}

/**
 * 還在跑的 Claude 請求先「預扣」的錢。為什麼要預扣（2026-12-16 奧地利 F4 ①）：找票腳本 6 個請求同時送出，
 * 送出時都還沒花錢，上限 US$2 一個也擋不住，結果花了 US$2.48。預扣讓同時送出的請求也算進上限。
 * 預估值照 ① 實測：搜尋請求一次約 US$0.2～0.6（搜到的網頁全算輸入），一般讀取通常 US$0.2 以下
 */
let reservedUsd = 0;
const reserveFor = (opts: CallOptions) => (opts.search ? 0.5 : 0.2);

async function callClaudeGuarded(contents: Content[], opts: CallOptions): Promise<AIResult> {
  const hold = reserveFor(opts);
  if (spentUsd + reservedUsd + hold > MAX_USD) throw new Error(`再送會超過這次的花費上限 US$${MAX_USD}（已花約 US$${spentUsd.toFixed(3)}、進行中預扣 US$${reservedUsd.toFixed(2)}），停止。要繼續請加 --max-usd=更高的數字`);
  reservedUsd += hold;
  try {
    const r = await callClaude({ apiKey: CLAUDE_KEY ?? "", model: MODEL, effort: CLAUDE_EFFORT }, contents, opts);
    chargeClaude(r.usage, !!opts.search);
    return { text: r.text, usage: r.usage, modelVersion: r.modelVersion, grounding: r.grounding, keyTier: "paid" };
  } catch (e) {
    // 被截斷、拒答也已經花了錢：claude.ts 把用量掛在錯誤上，照樣記帳
    const usage = (e as { usage?: ClaudeUsage }).usage;
    if (usage) chargeClaude(usage, !!opts.search);
    throw e;
  } finally {
    reservedUsd -= hold;
  }
}

function chargeClaude(u: ClaudeUsage, search: boolean) {
  spentUsd += claudeCostUsd(MODEL, u);
  recordPaidUsage({
    provider: "claude",
    // cache 讀寫也算進輸入；log-cost.mjs 照輸入價算會略為高估（cache 讀比較便宜），寧可高估
    input: u.input_tokens + u.cache_creation_input_tokens + u.cache_read_input_tokens,
    // Claude 的 output_tokens 已含思考
    output: u.output_tokens,
    search,
    searches: u.web_search_requests,
  });
}

/**
 * 付費 Gemini 的花費上限（2026-12-27 奧地利全國 F4：一次要送約 40 個請求，跑到一半失控要能自己停）。
 * 只有指令明寫 --max-usd 才擋：其他腳本以前沒有上限，套用 Claude 的預設 US$2 會讓它們跑到一半突然停。
 * 搜尋也要算錢（12-28 對帳：官方寫每月 5,000 次免費，帳單卻照收 NT$156，上限因此沒擋到）。
 * Gemini 多半不回傳搜了幾次，所以用實測平均估：159 個搜尋請求約 338 次、每次 US$0.014，一個請求約 US$0.03。
 */
const GEMINI_MAX_USD = arg("max-usd") ? Number(arg("max-usd")) : Infinity;
/** 一個搜尋請求的搜尋費估計（跟 log-cost.mjs 同一個數字） */
const GEMINI_SEARCH_USD = 0.03;
/** 價目跟 log-cost.mjs 同一份（官方價：2026 年底前 0.75／3.75，2027-01-01 起 1.50／7.50）；別的模型也照這個算 */
export function geminiCostUsd(u?: GeminiUsage, at = new Date()): number {
  const k = at >= new Date("2027-01-01T00:00:00+08:00") ? 2 : 1;
  return ((u?.promptTokenCount ?? 0) * 0.75 + ((u?.candidatesTokenCount ?? 0) + (u?.thoughtsTokenCount ?? 0)) * 3.75) * k / 1e6;
}

/** 付費請求送出前先預扣，同時送出的幾個請求才不會一起衝過上限（理由同 callClaudeGuarded） */
async function callGeminiPaid(contents: Content[], opts: CallOptions) {
  const hold = opts.search ? 0.18 : 0.1;
  if (spentUsd + reservedUsd + hold > GEMINI_MAX_USD) throw new Error(`再送會超過這次的花費上限 US$${GEMINI_MAX_USD}（已花約 US$${spentUsd.toFixed(3)}、進行中預扣 US$${reservedUsd.toFixed(2)}），停止`);
  reservedUsd += hold;
  try {
    const r = await callOnce(contents, opts, KEY!);
    spentUsd += geminiCostUsd(r.usage) + (opts.search ? GEMINI_SEARCH_USD : 0);
    return r;
  } finally {
    reservedUsd -= hold;
  }
}

export async function callGemini(contents: Content[], opts: CallOptions = { json: true }): Promise<AIResult> {
  const waits = [20, 40, 60, 90, 120];
  for (let i = 0; ; i++) {
    try {
      const r = useFree ? await callOnce(contents, opts, FREE_KEY!) : await callGeminiPaid(contents, opts);
      if (!useFree) recordPaidUsage({
        provider: "gemini",
        input: r.usage?.promptTokenCount ?? 0,
        // 思考 token 跟輸出同價，合在一起記（成本模型的價目表也是這樣寫）
        output: (r.usage?.candidatesTokenCount ?? 0) + (r.usage?.thoughtsTokenCount ?? 0),
        search: !!opts.search,
      });
      return { ...r, keyTier: useFree ? "free" : "paid" };
    } catch (e) {
      const msg = errMsg(e);
      // 只用免費額度（2026-11-26 Camilla 選乙）：免費 key 失敗就停，不自動改用付費 key；要用付費請明確加 --paid
      // --free-then-paid（2026-11-26 Camilla：先用免費的，免費的不行再用付費）：免費 key 額度用完、不能用、或重試 2 次還失敗，就改用付費 key 繼續
      const freeDead = useFree && (/per day|PerDay|quota|HTTP (400|403|402)/i.test(msg) || i >= 2);
      if (freeDead && FREE_THEN_PAID && KEY) {
        console.log(`  免費 key 不行（${msg.slice(0, 40)}…），改用付費 key`);
        useFree = false; i = -1; continue;
      }
      if (useFree && /per day|PerDay|quota|HTTP (400|403|402)/i.test(msg)) throw new Error(`免費額度用完或不能用，停止（不自動改用付費）：${msg.slice(0, 80)}`);
      // 免費 key 的重試最多 2 次：失敗的請求也算進每天的次數（2026-11-25 一次 503 重試 5 次就吃掉一大塊）
      if (useFree && i >= 2) throw e;
      // --no-retry：一失敗就停（2026-11-26，伺服器常 503 時，重試也會吃掉免費額度）
      if (process.argv.includes("--no-retry")) throw e;
      const retryable = /HTTP (503|429|500)|fetch failed|ECONNRESET|ETIMEDOUT/.test(msg) && !/per day/i.test(msg);
      if (!retryable || i >= waits.length) throw e;
      console.log(`  ${msg.slice(0, 40)}… ${waits[i]} 秒後重試（第 ${i + 1} 次）`);
      await new Promise(r => setTimeout(r, waits[i] * 1000));
    }
  }
}

/**
 * 付費請求每成功一次，就記一行到 scripts/private/cost-pending.jsonl（2026-12-09 Camilla 同意「付費跑完自動記帳」）。
 * 為什麼記在這裡：所有讀條款、找票的腳本都經過 callAI，記在這一個地方最不會漏；
 * 以前靠 AI 事後補進成本模型（現在拆成開發花費紀錄），12 月累計就漏過 F6 那筆。
 * 這裡只記 token，不算錢、不寫 vault：跑完由 scripts/log-cost.mjs 把整批合成開發花費紀錄的一列。
 * Gemini 免費 key 不記（不花錢）；Claude 每次都記（沒有免費 key，每次都扣 US$100 額度）。
 * 失敗的 Gemini 付費請求拿不到用量，照樣漏記，所以金額仍以 AI Studio／Claude Console 為準。
 */
export function recordPaidUsage(r: { provider: "gemini" | "claude"; input: number; output: number; search: boolean; searches?: number; discount?: number }) {
  try {
    const dir = join(ROOT, "scripts/private");
    mkdirSync(dir, { recursive: true });
    appendFileSync(join(dir, "cost-pending.jsonl"), JSON.stringify({
      at: new Date().toISOString(),
      cmd: [basename(process.argv[1] ?? "", ".js"), ...process.argv.slice(2)].join(" "),
      model: MODEL,
      ...r,
    }) + "\n");
  } catch (e) {
    // 記帳失敗不能讓整批讀條款停下來；印出來，事後手補
    console.log(`  記帳失敗（要手補開發花費紀錄）：${errMsg(e).slice(0, 80)}`);
  }
}

/** Gemini generateContent 回應裡我們用到的欄位 */
interface GeminiResponse {
  error?: { message?: string };
  candidates?: { content?: { parts?: { text?: string }[] }; groundingMetadata?: Grounding }[];
  usageMetadata?: GeminiUsage;
  modelVersion?: string;
}

async function callOnce(contents: Content[], opts: CallOptions, key: string): Promise<AIResult & { usage?: GeminiUsage }> {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents,
      ...(opts.json ? { generationConfig: { responseMimeType: "application/json" } } : {}),
      ...(opts.search ? { tools: [{ google_search: {} }] } : {}),
    }),
  });
  const body = await res.json() as GeminiResponse;
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${body.error?.message ?? "未知錯誤"}`);
  const text = body.candidates?.[0]?.content?.parts?.map(p => p.text ?? "").join("") ?? "";
  return { text, usage: body.usageMetadata, modelVersion: body.modelVersion, grounding: body.candidates?.[0]?.groundingMetadata };
}

// ───────── 組成通票，並用合約檢查 ─────────

/** AI 輸出 → 合約的 Pass。程式補 id、來源網址等；格式不合格回傳錯誤訊息（給重寫用） */
/**
 * 購買管道的連結檢查（v3.4，決定 37）：只收 https，而且網域跟某個官方來源相同，
 * 或某個官方來源的檔案裡真的出現這個網址。通不過的拿掉連結、保留管道名稱。
 */
/**
 * AI 輸出的 JSON：還沒經過合約檢查，形狀不保證，所以不假裝它是 Pass，交給 PassSchema 驗。
 * 欄位值用 any 而不是 unknown：下游（pipeline、grade）逐欄讀 AI 輸出做比對，全改成 unknown 要大改；
 * 先把「這是沒驗過的 AI 輸出」這件事寫進型別名稱，之後改到哪支再收緊。
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type RawJson = Record<string, any>;
const asObj = (v: unknown): RawJson => (v && typeof v === "object" && !Array.isArray(v) ? v as RawJson : {});

export function checkChannelUrls(key: string, rawIn: unknown): { raw: RawJson; removed: string[] } {
  const raw = asObj(rawIn);
  const t = TICKETS[key];
  const removed: string[] = [];
  const channels: unknown = raw.purchaseChannels;
  if (!Array.isArray(channels)) return { raw, removed };
  // www. 拿掉再比，官方的子網域也算
  const hosts = new Set(t.files.map(f => { try { return new URL(f.url).hostname.replace(/^www\./, ""); } catch { return ""; } }).filter(Boolean));
  let corpus: string | null = null;
  const inSources = (url: string) => {
    corpus ??= t.files.map(f => { const p = join(DOCS, f.file); return existsSync(p) ? readFileSync(p, "latin1") : ""; }).join("\n");
    return corpus.includes(url) || corpus.includes(Buffer.from(url, "utf8").toString("latin1"));
  };
  const out = channels.map((item: unknown) => {
    const c = asObj(item);
    if (typeof c.url !== "string" || !c.url) return item;
    let ok = false;
    try {
      const u = new URL(c.url);
      ok = u.protocol === "https:" && ([...hosts].some(h => u.hostname === h || u.hostname.endsWith(`.${h}`)) || inSources(c.url));
    } catch { ok = false; }
    if (ok) return item;
    removed.push(`${String(c.name)}：${c.url}`);
    const { url: _u, ...rest } = c;
    return rest;
  });
  return { raw: { ...raw, purchaseChannels: out }, removed };
}

export function toPass(key: string, raw: unknown): { pass: Pass | null; error: string | null } {
  const t = TICKETS[key];
  const first = t.files[0];
  const { fieldEvidence: _fe, sources: aiSourcesRaw, ...rest } = checkChannelUrls(key, raw).raw;
  const aiSources: unknown[] = Array.isArray(aiSourcesRaw) ? aiSourcesRaw : [];
  const candidate = {
    ...rest,
    id: `pass_EXTRACT_${key}`,
    category: asObj(raw).transportCoverage ? "transport" : "attraction",
    provenance: { source_name: first.name, source_url: first.url, fetched_at: t.fetched_at, is_official: true },
    sources: t.files.map(f => {
      const date: unknown = aiSources.map(asObj).find(s => s.id === f.id)?.source_updated_at;
      const iso = typeof date === "string" && /^\d{4}-\d{2}(-\d{2})?$/.test(date) ? new Date(`${date.length === 7 ? `${date}-01` : date}T00:00:00Z`).toISOString() : undefined;
      return { id: f.id, tier: f.tier, name: f.name, url: f.url, fetched_at: f.fetched_at ?? t.fetched_at, ...(iso ? { source_updated_at: iso } : {}) };
    }),
    flags: [],
  };
  const r = PassSchema.safeParse(candidate);
  if (r.success) return { pass: r.data as Pass, error: null };
  return { pass: null, error: r.error.issues.slice(0, 5).map(i => `${i.path.join(".")}：${i.message}`).join("；") };
}

/**
 * 讀一次。格式不合格（JSON 壞掉或違反合約）就把錯誤訊息丟回給 AI 重寫，最多 maxFixes 次（PRD 4.2，2026-11-25）。
 * maxFixes = 0 就是只讀一次（實驗用，維持 F8 以來的做法）。
 */
export async function readTicket(key: string, maxFixes: number, custom?: { parts: Part[]; fileList: string; multi?: boolean }) {
  const ticket = TICKETS[key];
  // custom：搜尋找來的頁面（不是人存的檔案）
  const prompt = buildPrompt(ticket, custom?.fileList, custom?.multi);
  const contents: Content[] = [{ role: "user", parts: [...(custom?.parts ?? fileParts(ticket)), { text: prompt }] }];
  const attempts: { raw: string; error: string | null; usage?: Usage }[] = [];
  let modelVersion: string | undefined;
  for (let i = 0; ; i++) {
    const r = await callAI(contents);
    modelVersion = r.modelVersion;
    let parsed: RawJson | null = null;
    let error: string | null = null;
    try {
      const j: unknown = JSON.parse(r.text);
      // 合法 JSON 但不是物件（例如陣列）也算格式錯，丟回去重寫
      if (j && typeof j === "object" && !Array.isArray(j)) parsed = j as RawJson; else error = "輸出不是一個 JSON 物件";
    } catch { error = "輸出不是合法的 JSON"; }
    if (parsed) error = toPass(key, parsed).error;
    attempts.push({ raw: r.text, error, usage: r.usage });
    if (!error || i >= maxFixes) return { prompt, parsed, error, attempts, modelVersion };
    console.log(`  格式不合格（${error.slice(0, 60)}…），把錯誤丟回去重寫`);
    contents.push({ role: "model", parts: [{ text: r.text }] });
    contents.push({ role: "user", parts: [{ text: `你的輸出不符合格式規定：${error}\n請修正這些地方，重新輸出完整的 JSON（其他欄位照原本的判斷，不要因為修正而改掉）。` }] });
  }
}
