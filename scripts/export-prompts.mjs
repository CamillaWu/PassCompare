#!/usr/bin/env node
/**
 * 把程式裡給 AI 的提示詞全文，抄進 vault《AI prompt 清單》的「全文」段（2026-12-16 Camilla）。
 *
 * 為什麼：她說「prompt 應該完整列在規劃書，我去程式找來看也太累」。但手抄進文件，程式一改文件就落後，
 * 所以全文由這支從程式原始碼抽出來，文件只在兩個標記之間被覆寫，標記外面的白話說明是人寫的、不動。
 * 抽的是原始碼裡的樣板字串，${…} 原樣保留（那是程式每次填進去的東西，例如票名、要核對的規則清單），
 * 白話說明段會寫每個 ${…} 填的是什麼。
 *
 * 用法（在倉庫根目錄；要讀得到 vault，通常是她的 Mac）：
 *   node scripts/export-prompts.mjs           改寫文件裡的全文段
 *   node scripts/export-prompts.mjs --check   只比對，不一樣就結束碼 1（check-docs 會呼叫）
 *   VAULT_PROJECT_DIR=/某處/票券通卡比價王 node scripts/export-prompts.mjs
 */
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";
import { homedir } from "os";

const ROOT = process.cwd();
const VAULT = process.env.VAULT_PROJECT_DIR
  ?? join(homedir(), "Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian-Vault/1 Projects/票券通卡比價王");
export const DOC = "02 規格/【清單】比價王：AI prompt 清單.md";
const BEGIN = "<!-- 全文自動產生：開始（node scripts/export-prompts.mjs 產生，不要手改這段） -->";
const END = "<!-- 全文自動產生：結束 -->";

/**
 * 每一段：標題、檔案、定位用的字（那一行的第一個反引號就是提示詞開頭）。
 * 用字定位、不用行號：行號程式一改就跑掉（舊版清單的教訓）
 */
const PARTS = [
  { h: "1. 貼上行程：主體（PROMPT_HEAD）", file: "lib/paste/read.ts", at: "export const PROMPT_HEAD" },
  { h: "1. 貼上行程：有附截圖、PDF 才加（FILE_NOTE）", file: "lib/paste/read.ts", at: "export const FILE_NOTE" },
  { h: "2. 讀條款：第一段", file: "scripts/extract/lib.ts", at: "你是票券條款的閱讀助手" },
  { h: "2. 讀條款：完整清單規則（RULE_1）", file: "scripts/extract/lib.ts", at: "const RULE_1" },
  { h: "2. 讀條款：有官方其他頁面才加（MULTI_SOURCE）", file: "scripts/extract/lib.ts", at: "const MULTI_SOURCE" },
  { h: "2. 讀條款：輸出格式（FORMAT）", file: "scripts/extract/lib.ts", at: "const FORMAT" },
  { h: "2. 讀條款：輸出前的核對（FINAL_CHECK）", file: "scripts/extract/lib.ts", at: "const FINAL_CHECK" },
  { h: "2b. 讀條款：格式不合格時丟回去重寫", file: "scripts/extract/lib.ts", at: "你的輸出不符合格式規定" },
  { h: "3. AI 核對規則", file: "scripts/extract/pipeline.ts", at: "你是票券條款的核對員" },
  { h: "4. 依是非題回答改規則", file: "scripts/extract/pipeline.ts", at: "每條規則問了旅客一個具體例子的是非題" },
  { h: "5. 搜尋找條款網址", file: "scripts/extract/search.ts", at: "const prompt = (q: string) =>" },
  { h: "6. 給地區找票 ①：列出地區有哪些通票", file: "scripts/extract/region.ts", at: "const prompt = (q: string, focus" },
  { h: "6. 範圍句：全部（all，預設）", file: "scripts/extract/region.ts", at: "  all: `" },
  { h: "6. 範圍句：只列交通（transport）", file: "scripts/extract/region.ts", at: "  transport: `" },
  { h: "6. 範圍句：只列套票（attraction）", file: "scripts/extract/region.ts", at: "  attraction: `" },
  { h: "6. 範圍句：售票平台（Klook、KKday、ジョルダン 各問一次）", file: "scripts/extract/region.ts", at: "const platformScope" },
  // 6b＝先列營運商再逐家查（--operators），2026-12-16 起的主要做法；12-27 補進清單
  { h: "6b. 先列營運商：問法（8 類各問一次）", file: "scripts/extract/region.ts", at: "const operatorListPrompt" },
  { h: "6b. 先列營運商：8 個類別", file: "scripts/extract/region.ts", at: "const OPERATOR_KINDS" },
  { h: "6b. 逐家查票：問法（每 3 家一題）", file: "scripts/extract/region.ts", at: "const operatorPassPrompt" },
  { h: "6b. 售票平台補漏：問法", file: "scripts/extract/region.ts", at: "const platformPassPrompt" },
  { h: "6b. 共用：哪些票要列（PASS_RULES）", file: "scripts/extract/region.ts", at: "const PASS_RULES" },
  { h: "6b. 共用：輸出格式（PASS_JSON）", file: "scripts/extract/region.ts", at: "const PASS_JSON" },
  { h: "7. 給地區找票 ②：先找官網，再找每張票的頁面", file: "scripts/extract/official-page.ts", at: "export const findPrompt" },
  { h: "8. 給地區找票 ②：讀一頁判斷是不是這張票", file: "scripts/extract/region-pages.ts", at: "const readPrompt" },
  { h: "8b. 給地區找票 ②：另外搜一次是不是停售了", file: "scripts/extract/region-pages.ts", at: "export const stalePrompt" },
  { h: "8c. 給地區找票 ②：官網擋住時找別的官方頁", file: "scripts/extract/alternatives.ts", at: "export const alternativePrompt" },
  { h: "8d. 給地區找票 ②：沒找到官方頁時換說法再找", file: "scripts/extract/official-page.ts", at: "export const againPrompt" },
  { h: "9. 非官方來源 ①：找官方改正公告", file: "scripts/extract/unofficial.ts", at: "最近一次「真的有改東西」" },
  { h: "10. 非官方來源 ②：蒐集部落格、論壇怎麼說", file: "scripts/extract/unofficial.ts", at: "找出「非官方」來源怎麼回答" },
  { h: "12. 讀路線圖（ROUTE_MAP_PROMPT）", file: "scripts/extract/route-maps.ts", at: "export const ROUTE_MAP_PROMPT" },
  { h: "13. 冷門地區背景讀取 ①：找城市卡和市區交通票", file: "scripts/background/read-region.ts", at: "function findPrompt" },
  { h: "13. 冷門地區背景讀取 ②：官網讀不到價格時找別的官方頁面", file: "scripts/background/read-region.ts", at: "function anotherPrompt" },
  { h: "13. 冷門地區背景讀取 ⑤：查景點門票價", file: "scripts/background/read-region.ts", at: "function pricePrompt" },
  { h: "13. 冷門地區背景讀取 ⑤-2：官網有新舊票價時，看今天適用哪個", file: "scripts/background/read-region.ts", at: "function todayPricePrompt" },
];

/** 從某一行的第一個反引號開始，掃到對應的結尾反引號（${…} 裡面可能還有反引號） */
function template(src, from) {
  const start = src.indexOf("`", from);
  const scanTpl = i => {
    while (i < src.length) {
      if (src[i] === "\\") { i += 2; continue; }
      if (src[i] === "`") return i;
      if (src[i] === "$" && src[i + 1] === "{") { i = scanExpr(i + 2); continue; }
      i++;
    }
    throw new Error("找不到提示詞的結尾");
  };
  const scanExpr = i => {
    let depth = 1;
    while (i < src.length) {
      const c = src[i];
      if (c === "`") { i = scanTpl(i + 1) + 1; continue; }
      if (c === '"' || c === "'") { i++; while (src[i] !== c) { if (src[i] === "\\") i++; i++; } i++; continue; }
      if (c === "{") depth++;
      if (c === "}" && --depth === 0) return i + 1;
      i++;
    }
    throw new Error("${…} 沒有結尾");
  };
  return src.slice(start + 1, scanTpl(start + 1)).replace(/\\`/g, "`").replace(/\\n/g, "\n");
}

export function buildSection() {
  const out = [BEGIN, ""];
  for (const p of PARTS) {
    const src = readFileSync(join(ROOT, p.file), "utf8");
    const at = src.indexOf(p.at);
    if (at < 0) throw new Error(`${p.file} 找不到「${p.at}」：提示詞搬家或改名了，要改 scripts/export-prompts.mjs 的 PARTS`);
    const lineStart = src.lastIndexOf("\n", at) + 1;
    const text = template(src, lineStart).replace(/^\n+|\n+$/g, "");
    // 提示詞裡有 ``` 的話要用更長的圍欄，現在沒有，先擋著
    if (text.includes("````")) throw new Error(`${p.h} 裡有四個反引號，圍欄要加長`);
    out.push(`#### ${p.h}`, "", `出處：\`${p.file}\``, "", "````text", text, "````", "");
  }
  out.push(END);
  return out.join("\n");
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop());
if (isMain) {
  const path = join(VAULT, DOC);
  if (!existsSync(path)) { console.error(`找不到 ${path}`); process.exit(2); }
  const doc = readFileSync(path, "utf8");
  const a = doc.indexOf(BEGIN), b = doc.indexOf(END);
  if (a < 0 || b < a) { console.error(`文件裡找不到全文段的兩個標記：\n${BEGIN}\n${END}`); process.exit(2); }
  const now = doc.slice(a, b + END.length);
  const fresh = buildSection();
  if (process.argv.includes("--check")) {
    if (now === fresh) { console.log("  ✓ AI prompt 清單的全文跟程式一致"); process.exit(0); }
    console.log("  ✗ AI prompt 清單的全文跟程式不一致：跑 node scripts/export-prompts.mjs 更新");
    process.exit(1);
  }
  if (now === fresh) console.log("全文沒有變");
  else { writeFileSync(path, doc.slice(0, a) + fresh + doc.slice(b + END.length)); console.log(`已更新 ${DOC} 的全文段（${PARTS.length} 段）`); }
}
