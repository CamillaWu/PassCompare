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

let bad = 0;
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

// ── 4. _index 文件地圖：每份文件都列到、每個連結都找得到檔案 ──
console.log("\n_index 文件地圖");
{
  const index = read("_index：票券通卡比價王.md");
  const start = index.indexOf("## 🧭 文件地圖");
  const end = index.indexOf("\n## ", start + 1);
  if (start < 0) fail("_index 沒有「## 🧭 文件地圖」段落");
  else {
    const map = index.slice(start, end < 0 ? undefined : end);
    // 評測/、確認清單/ 以資料夾整批列，不逐份列；99 封存不列
    const docs = ["01 產品", "02 規格", "03 驗證"].flatMap(dir =>
      readdirSync(join(VAULT, dir)).filter(f => /\.(md|canvas)$/.test(f)).map(f => basename(f, extname(f))));
    const notListed = docs.filter(d => !map.includes(`[[${d}`) && !(d.endsWith("旅程總覽") && map.includes("canvas")));
    if (notListed.length) fail(`地圖沒列到：${notListed.join("、")}`);
    else ok(`${docs.length} 份文件都有列`);

    // 改名或封存後，地圖裡的舊連結會變死連結
    const all = new Set();
    const walk = d => readdirSync(d).forEach(f => {
      const p = join(d, f);
      if (statSync(p).isDirectory()) { if (!f.startsWith(".")) walk(p); }
      else all.add(basename(f, extname(f)));
    });
    walk(VAULT);
    const dead = [...map.matchAll(/\[\[([^\]|#]+)/g)].map(m => m[1]).filter(l => !all.has(l));
    if (dead.length) fail(`地圖裡找不到檔案的連結：${dead.join("、")}`);
    else ok("地圖裡的連結都找得到檔案");
  }
}

console.log(bad ? `\n${bad} 項要修\n` : "\n文件對帳通過\n");
process.exit(bad ? 1 : 0);
