#!/usr/bin/env node
/**
 * 通票官網原文清點（2026-12-09 Camilla 同意）：沒被任何地方用到的原文，搬到 scripts/private/_to_delete/
 *
 * 用法（在倉庫根目錄，通常是她的 Mac 主資料夾）：
 *   npm run check-sources            清點並搬走
 *   npm run check-sources -- --dry   只列出會搬哪些，不動檔案
 *
 * 為什麼要有這支：各地區串把官網原文存進 scripts/private/sources/（gitignored，倉庫公開、原文有版權不能進 git），
 * 但讀條款最後只用到其中一部分，換版、改挑別張票之後舊檔就留在那裡，越積越多也沒人知道哪些還要。
 *
 * 為什麼只搬不刪：判斷「沒在用」是猜的，猜錯要能救回來。真正刪掉由 Camilla 看過 _to_delete/ 之後自己決定。
 * 搬回去：把 _to_delete/<日期>/sources/ 裡的檔案移回 scripts/private/sources/ 即可。
 *
 * 一個原文檔「有在用」的條件，任一成立就留著（拿不準就留）：
 *   1. 完整檔名出現在倉庫程式／設定（tickets.json、pipeline.ts 的 OUTPUT、f8 考卷…），
 *      包含所有本機分支與遠端分支（別串還沒合併的 tickets.json 也算）
 *   2. 完整檔名出現在 scripts/private/ 底下的文字檔（各串的 fetch／run 腳本、筆記）或 vault 專案資料夾（確認清單、評測）
 *   3. 地區標籤（檔名開頭【F8 東京】的「東京」）列在 scripts/sources-pending.json：存了原文、還沒寫進 tickets.json 的地區。
 *      為什麼要這張表：剛存的原文要等讀條款那一步才會寫進 tickets.json，在那之前全部「看起來沒在用」，不能被誤搬
 *   4. 最近 GRACE_DAYS 天內才存的檔（忘了加進待讀清單時的保險）
 *   5. 檔名不是「【標籤】…」格式的（看不出屬於哪區，留給人看）
 * 另外：scripts/private/ 最上層 tmp- 開頭的暫存檔也一起搬（各串的暫存檔規則：取名 tmp-，或直接放 _to_delete/）。
 */
import { readFileSync, readdirSync, existsSync, statSync, mkdirSync, renameSync, appendFileSync } from "fs";
import { join, dirname, extname, relative } from "path";
import { homedir } from "os";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";

const ROOT = process.cwd();
const DRY = process.argv.includes("--dry");
const GRACE_DAYS = Number(process.argv.find(a => a.startsWith("--grace-days="))?.split("=")[1] ?? 14);

// .env.local 的設定（跟 scripts/extract/lib.ts 同一套：worktree 要寫主資料夾的絕對路徑）
const envFile = join(ROOT, ".env.local");
const env = existsSync(envFile) ? readFileSync(envFile, "utf8") : "";
const get = k => process.env[k] ?? env.match(new RegExp(`^${k}=(.+)$`, "m"))?.[1]?.trim();
const DOCS = get("F8_DOCS_DIR") ?? join(ROOT, "scripts/private/sources");
const PRIVATE = dirname(DOCS);
const VAULT = get("VAULT_PROJECT_DIR")
  ?? join(homedir(), "Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王");
const TRASH = join(PRIVATE, "_to_delete");

if (!existsSync(DOCS)) {
  console.error(`找不到原文資料夾：${DOCS}\n在 worktree 跑的話，.env.local 的 F8_DOCS_DIR 要寫主資料夾的絕對路徑。`);
  process.exit(2);
}

// macOS 檔名的日文假名可能是拆開的（NFD），程式裡寫的是合起來的（NFC），統一成 NFC 再比
const nfc = s => s.normalize("NFC");
const TEXT_EXT = new Set([".ts", ".tsx", ".mjs", ".js", ".json", ".md", ".sh", ".txt", ".py", ".csv", ".yaml", ".yml"]);
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "worktrees", ".acceptance-build", ".extract-build", ".places-ids-build", ".station-build", "99 封存"]);

/** 把一個資料夾底下的文字檔全部讀進來（跳過原文資料夾本身、_to_delete、太大的檔） */
function slurp(dir, out) {
  if (!existsSync(dir)) return;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name) || p === DOCS || p === TRASH) continue;
      slurp(p, out);
    } else if (e.isFile() && TEXT_EXT.has(extname(e.name).toLowerCase())) {
      try { if (statSync(p).size < 5_000_000) out.push(readFileSync(p, "utf8")); } catch { /* 讀不到就跳過 */ }
    }
  }
}

const texts = [];
const where = [];
for (const d of ["scripts", "lib", "data"]) slurp(join(ROOT, d), texts);
where.push("工作中的程式");
slurp(PRIVATE, texts);
where.push("scripts/private 文字檔");
if (existsSync(VAULT)) { slurp(VAULT, texts); where.push("vault 專案資料夾"); }
else console.log(`△ 找不到 vault（${VAULT}），這次不比對 vault 裡的引用`);

// 所有分支：別串還沒合併的 tickets.json、pipeline OUTPUT 也算「有在用」
try {
  const refs = execFileSync("git", ["for-each-ref", "--format=%(refname)", "refs/heads", "refs/remotes"], { encoding: "utf8" })
    .split("\n").filter(r => r && !r.endsWith("/HEAD"));
  if (refs.length) {
    const out = execFileSync("git", ["grep", "-h", "-I", "-F", "-e", "】", ...refs, "--", "scripts", "lib", "data"],
      { encoding: "utf8", maxBuffer: 512 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
    texts.push(out);
    where.push(`${refs.length} 條分支`);
  }
} catch { console.log("△ 讀不到 git 分支（不在 git 資料夾，或沒有任何符合的行），這次只比對工作中的檔案"); }

const blob = nfc(texts.join("\n"));

// 待讀地區清單
// 跟本腳本放在同一個資料夾（scripts/），在 worktree 跑也讀得到
const pendingFile = join(dirname(fileURLToPath(import.meta.url)), "sources-pending.json");
const pending = existsSync(pendingFile) ? JSON.parse(readFileSync(pendingFile, "utf8")).labels ?? {} : {};
const pendingLabels = new Set(Object.keys(pending).map(nfc));

const now = Date.now();
const keep = { ref: [], pending: [], recent: [], odd: [] };
const move = [];
const labelOf = f => nfc(f).match(/^【(?:F8 )?([^】]+)】/)?.[1];

for (const f of readdirSync(DOCS).sort()) {
  const p = join(DOCS, f);
  if (f.startsWith(".") || f === "_網址清單.md" || !statSync(p).isFile()) continue;
  const name = nfc(f);
  const stem = name.slice(0, name.length - extname(name).length);
  const label = labelOf(f);
  if (blob.includes(name) || blob.includes(stem)) keep.ref.push(f);
  else if (!label) keep.odd.push(f);
  else if (pendingLabels.has(label)) keep.pending.push(f);
  else if ((now - statSync(p).mtimeMs) / 86_400_000 < GRACE_DAYS) keep.recent.push(f);
  else move.push(f);
}

// 待讀清單裡、已經全部被引用的地區：提醒可以從清單拿掉（不然它會永遠保護那區的舊檔）
const refLabels = new Set(keep.ref.map(labelOf));
const pendLabelsWithFiles = new Set(keep.pending.map(labelOf));
const doneLabels = [...pendingLabels].filter(l => refLabels.has(l) && !pendLabelsWithFiles.has(l));
const emptyLabels = [...pendingLabels].filter(l => !refLabels.has(l) && !pendLabelsWithFiles.has(l));

// 暫存檔：scripts/private 最上層 tmp- 開頭
const tmps = existsSync(PRIVATE) ? readdirSync(PRIVATE).filter(f => f.startsWith("tmp-") && statSync(join(PRIVATE, f)).isFile()) : [];

console.log(`\n通票官網原文清點（比對：${where.join("、")}）`);
console.log(`  ✓ 有被引用：${keep.ref.length} 個`);
console.log(`  ✓ 待讀地區（scripts/sources-pending.json）：${keep.pending.length} 個`);
if (keep.recent.length) {
  console.log(`  △ ${GRACE_DAYS} 天內新存、沒被引用也不在待讀清單：${keep.recent.length} 個（先留著；要讀的話把地區加進待讀清單）`);
  for (const f of keep.recent) console.log(`      ${f}`);
}
if (keep.odd.length) {
  console.log(`  △ 檔名不是【標籤】開頭，看不出屬於哪區，先留著：${keep.odd.length} 個`);
  for (const f of keep.odd) console.log(`      ${f}`);
}
if (doneLabels.length) console.log(`  △ 待讀清單裡這些地區的原文都已被引用，可以從 sources-pending.json 拿掉：${doneLabels.join("、")}`);
if (emptyLabels.length) console.log(`  △ 待讀清單裡這些地區找不到任何原文（標籤打錯，或還沒存）：${emptyLabels.join("、")}`);

const stamp = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
const total = move.length + tmps.length;
console.log(`\n${DRY ? "會搬" : "搬走"}：沒在用的原文 ${move.length} 個、暫存檔 ${tmps.length} 個${total ? ` → ${relative(ROOT, join(TRASH, stamp)) || join(TRASH, stamp)}/` : ""}`);
for (const f of move) console.log(`  → sources/${f}`);
for (const f of tmps) console.log(`  → ${f}`);

if (!DRY && total) {
  const log = [`\n## ${new Date().toLocaleString("sv-SE", { timeZone: "Asia/Taipei" })}（npm run check-sources）\n`];
  if (move.length) {
    mkdirSync(join(TRASH, stamp, "sources"), { recursive: true });
    for (const f of move) { renameSync(join(DOCS, f), join(TRASH, stamp, "sources", f)); log.push(`- sources/${f}`); }
  }
  if (tmps.length) {
    mkdirSync(join(TRASH, stamp), { recursive: true });
    for (const f of tmps) { renameSync(join(PRIVATE, f), join(TRASH, stamp, f)); log.push(`- ${f}`); }
  }
  const logFile = join(TRASH, "搬走紀錄.md");
  if (!existsSync(logFile)) appendFileSync(logFile, "# 搬到 _to_delete 的紀錄\n\n確認不要了再整個資料夾刪掉；要救回來就移回原位（sources/ 開頭的回 scripts/private/sources/，其他回 scripts/private/）。\n");
  appendFileSync(logFile, log.join("\n") + "\n");
  console.log(`\n已記在 ${logFile}`);
}
