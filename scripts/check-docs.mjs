#!/usr/bin/env node
/**
 * 文件對帳（2026-12-09 Camilla 同意）：程式與 vault 文件有沒有說法不一致
 *
 * 用法（在倉庫根目錄；要讀得到 vault，通常是她的 Mac）：
 *   npm run acceptance && npm run check-docs
 *   VAULT_PROJECT_DIR=/某處/票券通卡比價王 npm run check-docs   vault 在別的路徑時
 *
 * 為什麼要有這支：專案規則「每串做完順手更新碰到的文件」原本只靠 AI 記得。
 * 12-09 核對一次就抓到十幾處落後（技術規格停在舊契約版本、README 驗收題數不對、文件地圖沒列新文件）。
 * 靠記性的規則會慢慢鬆掉，能用程式比對的就交給程式；比不了的（例如 PRD 敘述對不對）還是要人看。
 *
 * 只讀不寫。✗ 是一定要修的，△ 是提醒（可能有分支還沒合併）。有 ✗ 時結束碼為 1。
 */
import { readFileSync, readdirSync, existsSync, statSync } from "fs";
import { join, basename, extname } from "path";
import { homedir } from "os";
import { execFileSync } from "child_process";

const ROOT = process.cwd();
const VAULT = process.env.VAULT_PROJECT_DIR
  ?? join(homedir(), "Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王");

let bad = 0, waiting = 0;
const fail = m => { bad++; console.log(`  ✗ ${m}`); };
const warn = m => console.log(`  △ ${m}`);
const ok = m => console.log(`  ✓ ${m}`);

if (!existsSync(VAULT)) {
  console.error(`找不到 vault：${VAULT}\n不在 Camilla 的 Mac 上時，先把 vault 專案資料夾拷過來，再設 VAULT_PROJECT_DIR。`);
  process.exit(2);
}
const read = rel => readFileSync(join(VAULT, rel), "utf8");

// ── 1. 契約版本：程式不能比文件新（專案規則 2：改契約要先有文件） ──
console.log("\n契約版本");
{
  const code = readFileSync(join(ROOT, "lib/types/schema.ts"), "utf8").match(/CONTRACT_VERSION = "(\d+)\.(\d+)/);
  const doc = read("02 規格/【資料契約】比價王：Schema v3.md").match(/^Version: v(\d+)\.(\d+)/m);
  if (!code || !doc) fail("讀不到版本號（schema.ts 的 CONTRACT_VERSION 或契約文件的 Version）");
  else {
    const c = Number(code[1]) * 1000 + Number(code[2]), d = Number(doc[1]) * 1000 + Number(doc[2]);
    const label = `程式 ${code[1]}.${code[2]}、文件 v${doc[1]}.${doc[2]}`;
    if (c > d) fail(`${label}：程式比文件新，先補契約文件`);
    // 文件比較新通常是別條分支已寫好契約、還沒合併，不算錯
    else if (c < d) warn(`${label}：文件比 main 新，可能有分支還沒合併`);
    else ok(label);
  }
}

// ── 2. README 的驗收題數跟實際一致 ──
console.log("\nREADME 驗收題數");
{
  const readme = readFileSync(join(ROOT, "README.md"), "utf8").match(/(\d[\d,]*) 項檢查/);
  const built = join(ROOT, ".acceptance-build/scripts/acceptance.js");
  if (!readme) warn("README 找不到「N 項檢查」");
  else if (!existsSync(built)) warn("還沒跑過 npm run acceptance，略過（先跑驗收再對帳）");
  else {
    let out = "";
    try { out = execFileSync("node", [built], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); }
    catch (e) { out = e.stdout ?? ""; }
    const n = (out.match(/^\s*[✓✗] /gm) ?? []).length;
    const said = Number(readme[1].replace(/,/g, ""));
    if (n === said) ok(`${n} 項`);
    else fail(`README 寫 ${said} 項，公開驗收實際 ${n} 項`);
  }
}

// ── 3. 每支 API 都寫進技術規格 ──
console.log("\nAPI 與技術規格");
{
  const spec = read("02 規格/【技術規格】比價王：系統架構與現況.md");
  const apis = readdirSync(join(ROOT, "app/api")).filter(d => statSync(join(ROOT, "app/api", d)).isDirectory());
  const missing = apis.filter(a => !spec.includes(`/api/${a}`));
  if (missing.length) fail(`技術規格沒寫到：${missing.map(a => `/api/${a}`).join("、")}`);
  else ok(`${apis.length} 支 API 都有寫`);
}

// ── 4. 文件地圖（自動產生）：每份文件都要有 Summary ──
// 2026-12-09 Camilla 選甲：_index 的地圖改成 dataview 讀每份文件的 Summary 自動列出，不再手寫。
// 為什麼：手寫清單靠每串記得去改，改了規則還是會漏（釜山門票對照表就漏過）。
// 自動產生後唯一會壞的是「文件沒寫 Summary」（地圖上會變成警告字），所以這裡只檢查這件事。
console.log("\n文件地圖（Summary）");
{
  const index = read("_index：票券通卡比價王.md");
  if (!/## 🧭 文件地圖[\s\S]*?```dataviewjs/.test(index)) fail("_index 的「🧭 文件地圖」不是自動產生的 dataviewjs（被改回手寫了？）");
  // 2026-12-10 Camilla 選丙：01／02／03 底下的子資料夾自動往下找，跟 _index 地圖同一套規則。
  // 為什麼：以前資料夾寫死在這裡和地圖兩處，每開一個子資料夾（對照表/、通票清單/、策略/）都要兩邊手加，忘一邊就漏。
  // 確認清單/ 由程式寫入、地圖也不列，所以不查。
  const walk = dir => readdirSync(join(VAULT, dir), { withFileTypes: true }).flatMap(e => {
    const rel = join(dir, e.name);
    if (e.isDirectory()) return e.name === "確認清單" ? [] : walk(rel);
    return e.name.endsWith(".md") ? [rel] : [];
  });
  const docs = ["01 產品", "02 規格", "03 驗證"].flatMap(walk);
  const noSummary = docs.filter(f => {
    const fm = read(f).match(/^---\n([\s\S]*?)\n---/);
    return !fm || !/^Summary: *\S/m.test(fm[1]);
  });
  if (noSummary.length) fail(`沒寫 Summary（地圖上會顯示警告）：${noSummary.map(f => basename(f, ".md")).join("、")}`);
  else ok(`${docs.length} 份文件都有 Summary`);
}

// 2026-12-09 Camilla 決定：官網原文搬出 vault（vault 走 iCloud），改放 Mac 本機 scripts/private/sources/（gitignored）。
// 為什麼要查：倉庫是公開的，原文有版權，一不小心 git add -f 就會推上 GitHub；04 原文 再出現代表有串照舊路徑存檔。
console.log("\n官網原文位置");
{
  const tracked = execFileSync("git", ["ls-files", "scripts/private"], { cwd: ROOT, encoding: "utf8" }).trim();
  if (tracked) fail(`scripts/private/ 有檔案進了 git（倉庫公開，原文與私人資料不能 commit）：${tracked.split("\n").slice(0, 5).join("、")}`);
  else ok("scripts/private/ 沒有檔案進 git");
  if (existsSync(join(VAULT, "04 原文"))) fail("vault 又出現「04 原文」：原文要存 scripts/private/sources/，不要放 iCloud 的 vault");
  else ok("vault 沒有 04 原文（原文在本機 scripts/private/sources/）");
}

// 2026-12-16 Camilla：「prompt 應該完整列在規劃書」。全文由 export-prompts 從程式抄進文件，這裡確認沒有落後
console.log("\nAI 提示詞全文");
{
  try { execFileSync("node", [join(ROOT, "scripts/export-prompts.mjs"), "--check"], { cwd: ROOT, encoding: "utf8", env: { ...process.env, VAULT_PROJECT_DIR: VAULT } }); ok("AI prompt 清單的全文跟程式一致"); }
  catch { fail("AI prompt 清單的全文跟程式不一致（或找不到全文段）：跑 node scripts/export-prompts.mjs"); }
}

// 2026-12-17 Camilla 選乙（決定 75）：功能規格是規則的唯一出處，每條規則編號；驗收題段名標［規則 N.M］。
// 為什麼要查：編號是規格和驗收題之間唯一的線，一邊改了另一邊沒跟上，就會出現「沒人驗的規則」或「驗一條不存在的規則」。
// 2026-12-30 Camilla 同意：題目已經寫在還沒合併的分支上，改成 △ 提醒，✗ 只留給真的沒人寫題的規則。
// 為什麼：vault 只有一份、程式有很多分支，照「先寫規格、後合併」做一定會有空窗期；每次都亮紅字，真的漏寫時就沒人看了。
/** 驗收題段名標了哪些規則編號 */
const taggedRules = text => new Set([...text.matchAll(/［規則 ([\d., ]+)］/g)].flatMap(m => m[1].split(/[, ]+/).filter(Boolean)));
/** 還沒合併的遠端分支各自「新加」了哪些編號。只看這台電腦上次 git fetch 的結果，不自己連網路 */
function pendingRules() {
  const git = args => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 }).trim();
  const tagsAt = ref => taggedRules(git(["show", `${ref}:scripts/acceptance.ts`]));
  const out = new Map(); // 編號 → 分支名
  let refs = [];
  // 已經在 main 或目前分支裡的不算：題目要是在這裡被刪掉，就是真的缺
  try { refs = git(["for-each-ref", "--no-merged=origin/main", "--no-merged=HEAD", "--format=%(refname)", "refs/remotes/origin"]).split("\n").filter(Boolean); }
  catch { return out; } // 沒有 origin/main（例如淺複製）就當作查不到，照樣亮紅字
  for (const ref of refs) {
    try {
      // 跟分出去那一點比：舊分支帶著 main 後來刪掉的題目，不能當成「等合併」
      const before = tagsAt(git(["merge-base", "origin/main", ref]));
      for (const k of tagsAt(ref)) if (!before.has(k)) out.set(k, [...(out.get(k) ?? []), ref.replace("refs/remotes/origin/", "")]);
    } catch { /* 這條分支沒有驗收檔或跟 main 沒有共同起點，跳過 */ }
  }
  return out;
}

console.log("\n功能規格 ↔ 驗收題");
{
  const dir = "01 產品/功能規格";
  if (!existsSync(join(VAULT, dir))) fail(`找不到 ${dir}`);
  else {
    const rules = new Map(); // 編號 → 驗收欄寫什麼
    for (const f of readdirSync(join(VAULT, dir)).filter(n => n.endsWith(".md"))) {
      const text = read(`${dir}/${f}`);
      // 寫法一：##### 規則 N.M：標題，放在「2.2 業務規則」或「2.4 非功能需求與監測」的小標題（####）底下 ……（下面一行 - **驗收**：…）
      // 標題 3～5 個 # 都認：2026-12-22 Camilla 選丙，規則多的那幾份先分組，規則退到第 5 層；規則少的（排時間）沒分組，還是第 4 層。
      // 編號可以再多一層（8.3.1）：以前只認兩層，8.3.1～8.3.3 沒寫驗收也不會被抓到。
      for (const m of text.matchAll(/^#{3,5} 規則 (\d+(?:\.\d+){1,2})[：:][^\n]*\n([\s\S]*?)(?=^#{2,5} |^\*\*〈|^---$|(?![\s\S]))/gm)) {
        const v = m[2].match(/^- \*\*驗收\*\*：(.*)$/m);
        rules.set(m[1], v ? v[1] : "");
      }
      // 寫法二：表格一列一條（出錯時那份），第一欄是編號、最後一欄是驗收
      for (const m of text.matchAll(/^\| (\d+(?:\.\d+){1,2}) \|(.*)\|\s*$/gm)) {
        const cells = m[2].split("|").map(s => s.trim());
        rules.set(m[1], cells[cells.length - 1]);
      }
    }
    const acc = readFileSync(join(ROOT, "scripts/acceptance.ts"), "utf8");
    const tagged = taggedRules(acc);
    const noField = [...rules].filter(([, v]) => !v).map(([k]) => k);
    const saysButNone = [...rules].filter(([k, v]) => v.startsWith("驗收題") && !tagged.has(k)).map(([k]) => k);
    const pending = saysButNone.length ? pendingRules() : new Map();
    const onBranch = saysButNone.filter(k => pending.has(k)), missing = saysButNone.filter(k => !pending.has(k));
    const ghost = [...tagged].filter(k => !rules.has(k));
    const untaggedSection = [...acc.matchAll(/console\.log\("\\n([^"]*)"\)/g)].filter(m => !m[1].includes("［規則 ")).map(m => m[1].slice(0, 30));
    if (noField.length) fail(`這些規則沒寫「驗收」：${noField.join("、")}`);
    if (onBranch.length) {
      waiting += onBranch.length;
      // 在同一批分支上的編號併成一行，不然十幾條時看不出是等哪條分支
      const byBranch = new Map();
      for (const k of onBranch) { const b = pending.get(k).join("、"); byBranch.set(b, [...(byBranch.get(b) ?? []), k]); }
      for (const [b, ks] of byBranch) warn(`${ks.join("、")}：題目在還沒合併的分支上，合併後就會有（${b}）`);
    }
    if (missing.length) fail(`規格寫有驗收題，但這裡和還沒合併的分支都沒有段落標這個編號：${missing.join("、")}（題目剛在別處推上去的話，先 git fetch 再跑）`);
    if (ghost.length) fail(`acceptance.ts 標了規格裡沒有的編號：${ghost.join("、")}`);
    if (untaggedSection.length) fail(`acceptance.ts 有段落沒標［規則 N.M］：${untaggedSection.join("、")}`);
    if (!noField.length && !missing.length && !ghost.length && !untaggedSection.length) {
      const none = [...rules].filter(([, v]) => v.startsWith("無")).length;
      ok(`${rules.size} 條規則：${rules.size - none - onBranch.length} 條有驗收題或評測，${onBranch.length ? `${onBranch.length} 條等分支合併，` : ""}${none} 條寫明沒有（原因在規格裡）`);
    }
  }
}

// 2026-12-17 Camilla 同意「照改動大小走流程」（分級表在功能規格總覽）：改規則要先改規格、再改驗收題和程式。
// 為什麼交給程式擋：順序靠人記一定會鬆掉；這裡看這條分支改了哪幾段驗收題，對應的規格當天以後有沒有更新。
// 判斷用「規格 updated 日期 ≥ 分支開始那天」：粗，但不用把 vault 放進 git 也比得出來。
// 小修（重構、修錯字、驗收題本身寫錯）不算改規則：commit 訊息寫［小修］就略過，跟分級表的第一級一致。
console.log("\n改規則的順序（規格要先改）");
{
  const git = args => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();
  let base = "";
  try { base = git(["merge-base", "origin/main", "HEAD"]); } catch { /* 沒有 origin/main（例如淺複製）就不查 */ }
  if (!base) warn("找不到 origin/main，略過這項");
  else {
    const msgs = git(["log", "--format=%B", `${base}..HEAD`]);
    // 分支開始那天，用台北時間（她寫 updated 用的是本地時間）
    const startDay = new Date(Number(git(["show", "-s", "--format=%ct", base])) * 1000)
      .toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
    const changedFiles = git(["diff", "--name-only", base]).split("\n").filter(Boolean);
    const diff = git(["diff", "-U0", base, "--", "scripts/acceptance.ts"]);
    // 改到的行號（以現在的檔案算）
    const lines = [...diff.matchAll(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/gm)]
      .flatMap(m => { const s = +m[1], n = m[2] === undefined ? 1 : +m[2]; return n ? Array.from({ length: n }, (_, i) => s + i) : [s]; });
    const acc = readFileSync(join(ROOT, "scripts/acceptance.ts"), "utf8").split("\n");
    // 每一行屬於哪一段：往上找最近的段名，取它標的規則編號
    const touched = new Set();
    for (const ln of lines) {
      for (let i = Math.min(ln, acc.length) - 1; i >= 0; i--) {
        const m = acc[i].match(/console\.log\("\\n[^"]*［規則 ([\d., ]+)］/);
        if (m) { m[1].split(/[, ]+/).filter(Boolean).forEach(r => touched.add(r)); break; }
      }
    }
    // 規則在哪份規格、那份規格的 updated 是哪天
    const dir = "01 產品/功能規格";
    const ruleDay = new Map();
    for (const f of readdirSync(join(VAULT, dir)).filter(n => n.endsWith(".md"))) {
      const text = read(`${dir}/${f}`);
      const day = (text.match(/^updated: (\d{4}-\d{2}-\d{2})/m) ?? [])[1] ?? "";
      for (const m of text.matchAll(/^#{3,5} 規則 (\d+(?:\.\d+){1,2})[：:]|^\| (\d+(?:\.\d+){1,2}) \|/gm)) ruleDay.set(m[1] ?? m[2], { f, day });
    }
    const stale = [...touched].filter(r => ruleDay.has(r) && ruleDay.get(r).day < startDay);
    const engineTouched = changedFiles.some(f => /^lib\/(algorithm|paste)\//.test(f));
    if (msgs.includes("［小修］")) ok("commit 標了［小修］，不查");
    else if (stale.length) fail(`這條分支改了這些規則的驗收題，但規格從 ${startDay} 起沒更新：${stale.map(r => `${r}（${ruleDay.get(r).f.replace(/^【功能規格】比價王 ?/, "").replace(/\.md$/, "")}）`).join("、")}。先改規格；只是小修就在 commit 寫［小修］`);
    else if (engineTouched && !touched.size) warn("改了引擎或讀行程的程式，卻沒動任何驗收題：行為有變就要先改規格和驗收題；沒變就在 commit 寫［小修］");
    else ok(touched.size ? `改到的 ${touched.size} 條規則，規格都在分支開始後更新過` : "這條分支沒改到規則");
  }
}

// 2026-12-31 Camilla 同意：未完成的看板卡前兩行合計 80 字以內，第二行開頭要寫誰來做；
// 第三行可以寫細節在哪份文件（📄 文件名），寫了就要真的找得到，不然新開的串會讀錯或找不到。
// 為什麼交給程式擋：「只留兩行」12-10 就訂了，但只寫在 skill 裡；各串一直往同一張卡加 PR 編號和分數，三週後最長的一張有 300 多字。
// 只查「✅ 完成」以前的欄：完成欄是紀錄；再後面是文件清單，由 MetaEdit 管。
console.log("\n看板卡片（80 字內、寫明誰做、文件找得到）");
{
  const MAX = 80;
  const file = readdirSync(VAULT).find(n => n.startsWith("_🪧【Kanban】") && n.endsWith(".md"));
  const [open, done] = file ? read(file).split(/^## ✅ 完成/m) : [];
  if (!file) fail("找不到看板檔案（_🪧【Kanban】…）");
  else if (done === undefined) fail("看板找不到「✅ 完成」欄，分不出哪些卡還沒完成（欄名被改了？）");
  else {
    // 文件名只比「比價王：」後面那段，卡片才不用寫一長串前綴
    const walkAll = dir => readdirSync(join(VAULT, dir), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walkAll(join(dir, e.name)) : [e.name]);
    const titles = new Set(["01 產品", "02 規格", "03 驗證"].flatMap(walkAll).filter(n => n.endsWith(".md")).map(n => n.replace(/^【[^】]*】比價王[^：]*：/, "").replace(/\.md$/, "")));
    // 一張卡＝「- [ ] 」那行加上後面縮排的行
    const cards = [...open.matchAll(/^- \[.\] (.*(?:\n[ \t]+\S.*)*)/gm)].map(m => m[1].split("\n").map(l => l.replace(/\*\*/g, "").trim()));
    const wrong = cards.flatMap(c => {
      const why = [];
      const len = [...c.slice(0, 2).join("")].length; // 用字元數算，表情符號才不會算成兩個字
      if (len > MAX) why.push(`${len} 字，超過 ${MAX}`);
      if (c.length < 2 || c.length > 3) why.push(`${c.length} 行，要 2 行（加文件名是 3 行）`);
      if (c.length === 3 && !c[2].startsWith("📄 ")) why.push("第三行只能寫「📄 文件名」");
      else if (c.length === 3 && !titles.has(c[2].slice("📄 ".length))) why.push(`找不到文件「${c[2].slice("📄 ".length)}」`);
      if (!/^(🙋|🤖|📅)/u.test(c[1] ?? "")) why.push("第二行沒用 🙋 等你／🤖 Claude 可以做／📅 等日期 開頭");
      return why.length ? [`「${[...c[0]].slice(0, 20).join("")}」${why.join("；")}`] : [];
    });
    if (wrong.length) fail(`${wrong.length} 張卡要改短（細節寫進對應文件，不要直接刪掉）：\n    ${wrong.join("\n    ")}`);
    else ok(`${cards.length} 張未完成的卡都符合`);
  }
}

console.log(bad ? `\n${bad} 項要修\n` : `\n文件對帳通過${waiting ? `（${waiting} 條規則的驗收題等合併）` : ""}\n`);
process.exit(bad ? 1 : 0);
