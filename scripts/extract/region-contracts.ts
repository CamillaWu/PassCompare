/**
 * 給地區找票 ③ 讀成合約、④ 程式檢查錯誤率（F4 沖繩試跑，2026-12-07）
 *
 * 用第 ② 步「可用」的頁面（不是人存的檔案），讓 AI 讀成合約，每張票讀 2 次，再跑上線流程同一套程式檢查
 * （autocheck.checkUnits：兩次一致、有附原文且找得到、數字在原文裡、條款寫清楚）。
 * 為什麼用 ② 找到的頁面、不用標準合約那幾頁：F4 量的是「整條自動流程」。② 只找到首頁、沒找到利用條件頁，
 * 讀不到排除條款，就是這條流程真實會犯的錯，要算進來。
 *
 * ③ 不設門檻、只記分數（2026-12-07 Camilla 選甲）；④ 門檻：檢查全過的規則，太樂觀 0、太保守 ≤5%。
 * 批改（對／太樂觀／太保守）由 Claude 照 vault《給地區找出有哪些票》的標準合約逐條標，Camilla 抽查。
 *
 * 執行：
 *   npm run extract:region-contracts -- --pages=<② 的批次> --dry              抓頁面、組 prompt，不呼叫 AI
 *   npm run extract:region-contracts -- --pages=<② 的批次> --free-then-paid   正式跑：5 張 × 2 次
 *   npm run extract:region-contracts -- --reuse=<這支的批次>                   用存下來的讀取重跑檢查與報告（不花錢）
 *   加 --only=A,C 只跑某幾張；加 --region=tokyo／austria 跑東京、奧地利（預設沖繩）
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";
import { ROOT, MODEL, TICKETS, buildPrompt, htmlToText, readTicket, requireEnv, type Part } from "./lib";
import { checkUnits, norm, type Unit } from "./autocheck";
import { ITEMS } from "./pipeline";
import { UA, ACCEPT_LANG, isPublic, renderWithChrome, termsLinks, childLinks, FACILITY_PAGE, blockedBy, paceHost, BLOCK_WAIT_MS } from "./region-pages";
import { safeFetch } from "../../lib/safe-fetch";

/** 5 張標準合約的票（評測文件「標準合約：5 張」，Camilla 2026-12-01 確認）。family 對到 ② 結果的系列名 */
type Target = { id: string; key: string; family: string; name: string; focus: string };
const OKINAWA: Target[] = [
  { id: "A", key: "okinawa_bus_pass_1d", family: "沖縄路線バス周遊パス", name: "沖縄路線バス周遊パス 1日",
    focus: "頁面上有好幾種周遊パス（1日、3日、單軌電車付き、オフピーク等），只填「1日パス」大人、不含單軌電車的那一種。" },
  { id: "B", key: "yui_rail_1d", family: "單軌電車搭到飽（ゆいレール）", name: "ゆいレール 1日フリー乗車券",
    focus: "頁面上有好幾種票（1日、2日、數位版當日券等），只填「1日乗車券」大人這一張。" },
  { id: "C", key: "bus_mono_pass", family: "バスモノパス", name: "バスモノパス",
    focus: "頁面上有好幾種票，只填「バスモノパス」大人這一張。" },
  { id: "D", key: "churaumi_tokutoku5", family: "JTB とくとくパス", name: "美ら海とくとく5パス",
    focus: "頁面上可能有好幾種とくとくパス，只填「美ら海とくとく5パス」大人這一張。" },
  { id: "E", key: "funpass_churaumi3", family: "Okinawa FunPASS", name: "Okinawa FunPASS 美麗海 3合1",
    focus: "頁面上有好幾種 FunPASS 方案（2合1、3合1、Junglia 版等），只填「美麗海版 3合1」成人這一張。" },
];

/**
 * 東京 5 張（vault《評測：給地區找出有哪些票（東京）》標準合約 A～E，2026-12-08 Camilla 確認）。
 * focus 只寫「填哪一個版本」，跟沖繩一樣不提陷阱（起算、折扣不是免費、加購不是涵蓋），不然等於告訴 AI 答案。
 */
const TOKYO: Target[] = [
  { id: "A", key: "tokyo_subway_ticket_24h", family: "Tokyo Subway Ticket", name: "Tokyo Subway Ticket 24時間",
    focus: "頁面上有 24、48、72 小時好幾種，只填「24 小時」大人這一種。" },
  { id: "B", key: "tokyo_free_kippu", family: "東京フリーきっぷ", name: "東京フリーきっぷ",
    focus: "只填「東京フリーきっぷ」大人這一張。" },
  { id: "C", key: "skyliner_tst_oneway_24h", family: "Skyliner & Tokyo Subway Ticket", name: "Keisei Skyliner & Tokyo Subway Ticket（片道・24時間）",
    focus: "頁面上有 Skyliner 單程、來回 × 24／48／72 小時好幾種，只填「Skyliner 單程＋24 小時」大人這一種。" },
  { id: "D", key: "grutto_pass_2026", family: "ぐるっとパス", name: "東京・ミュージアム ぐるっとパス2026",
    focus: "只填「ぐるっとパス2026」本身，不是跟都營車票的套票。" },
  { id: "E", key: "tokyo_city_pass_1d", family: "Tokyo City Pass", name: "Tokyo City Pass 1日",
    focus: "頁面上有 1、2、3 日與好幾種加購方案，只填基本方案「1 日」大人這一種。" },
];

/**
 * 奧地利 5 張（vault《評測：給地區找出有哪些票（奧地利）》標準合約 A～E，2026-12-09 Camilla 確認）。
 * focus 照東京：只寫「填哪一個版本」，不提陷阱（機場不在核心區、折扣不是免費、平日 9 點前不能用）
 */
const AUSTRIA: Target[] = [
  { id: "A", key: "wien_7_tage", family: "7 Tage WIEN", name: "7 Tage WIEN",
    focus: "頁面上有 24 小時、7 天、31 天等好幾種，只填「7 Tage WIEN」大人這一種。" },
  { id: "B", key: "vienna_city_card_48h", family: "Vienna City Card", name: "Vienna City Card 48h",
    focus: "頁面上有 24、48、72 小時、7 天與好幾種加購方案，只填基本卡「48 小時」大人這一種。" },
  { id: "C", key: "salzburg_card_48h", family: "Salzburg Card", name: "Salzburg Card 48 Stunden",
    focus: "頁面上有 24、48、72 小時好幾種，只填「48 小時」大人這一種。" },
  { id: "D", key: "einfach_raus_ticket", family: "ÖBB Einfach-Raus-Ticket", name: "ÖBB Einfach-Raus-Ticket",
    focus: "只填「Einfach-Raus-Ticket」本身，不是帶腳踏車的版本。" },
  { id: "E", key: "sisi_pass", family: "Sisi Pass", name: "Sisi Pass",
    focus: "只填「Sisi Pass」大人這一張。" },
];

/** 地區用 --region= 選，預設沖繩（之前的指令照常能跑） */
const TARGETS_BY_REGION: Record<string, Target[]> = { okinawa: OKINAWA, tokyo: TOKYO, austria: AUSTRIA };

const arg = (k: string) => process.argv.find(a => a.startsWith(`--${k}=`))?.split("=")[1];

const REGION = arg("region") ?? "okinawa";
if (!TARGETS_BY_REGION[REGION]) throw new Error(`--region 只能是：${Object.keys(TARGETS_BY_REGION).join("、")}`);
const TARGETS = TARGETS_BY_REGION[REGION];

/** 被防機器人系統擋過的網站：之後只用 Chrome（直接抓最像機器人，會讓網站更快擋人） */
const blockedHosts = new Set<string>();
const hostKey = (u: string) => { try { return new URL(u).hostname; } catch { return ""; } };

/** 抓頁面：跟 ② 同一套（擋內部位址、帶瀏覽器 UA 與語言、字太少就用 Chrome 執行 JS 後再讀）。html 留著找條款連結。
 * 2026-12-08（Camilla 選甲）：認得防機器人擋頁，同網站放慢，被擋就等 30 秒、60 秒用 Chrome 重試；還是擋就回 blocked，
 * 呼叫端在報告標明被擋頁。為什麼：擋頁不是條款，當成條款讀會漏掉排除規則＝太樂觀（都營巴士 江東01） */
async function fetchPage(url: string): Promise<{ text: string; html: string; rendered: boolean; error?: string; blocked?: string }> {
  if (!(await isPublic(url))) return { text: "", html: "", rendered: false, error: "內部位址，不抓" };
  let html = "";
  let blocked = "";
  if (!blockedHosts.has(hostKey(url))) {
    try {
      await paceHost(url);
      // safeFetch：轉址每一跳都擋內部位址、超過 5MB 中斷（SSRF，2026-12-09）。本機評測不算全站次數
      const r = await safeFetch(url, { headers: { "User-Agent": UA, "Accept-Language": ACCEPT_LANG }, timeoutMs: 15000, countToSiteLimit: false });
      // 不是網頁的（PDF 等）不讀：htmlToText 會讀成亂碼
      if (r.ok && !/html|text\/plain/i.test(r.headers["content-type"] ?? "")) return { text: "", html: "", rendered: false, error: `不是網頁（${r.headers["content-type"]}）` };
      if (r.ok || [403, 429, 503].includes(r.status)) html = r.text();
      blocked = blockedBy(htmlToText(html));
      if (!r.ok && !blocked) return { text: "", html: "", rendered: false, error: `擋自動抓取（${r.status}）` };
      if (blocked) { html = ""; blockedHosts.add(hostKey(url)); }
    } catch { /* 連不上就試 Chrome */ }
  }
  const text = html ? htmlToText(html) : "";
  if (text.length >= 1500) return { text, html, rendered: false };
  // Chrome 最多 3 次：被擋就等 30 秒、再等 60 秒重試；沒被擋只是字少（真的很短的頁面），照舊只重試 1 次
  let best = { text: "", html: "" };
  let lastBlocked = "";
  for (let n = 0; n < 3; n++) {
    if (n > 0 && lastBlocked) await new Promise(res => setTimeout(res, BLOCK_WAIT_MS * n));
    if (n > 1 && !lastBlocked) break;
    await paceHost(url);
    const h2 = await renderWithChrome(url);
    const t2 = h2 ? htmlToText(h2) : "";
    lastBlocked = blockedBy(t2);
    if (lastBlocked) { blockedHosts.add(hostKey(url)); console.log(`  ${url} 被 ${lastBlocked} 擋（Chrome 第 ${n + 1} 次）`); continue; }
    if (t2.length > best.text.length) best = { text: t2, html: h2 };
    if (best.text.length >= 1500) break;
  }
  if (best.text.length > text.length) return { text: best.text, html: best.html, rendered: true };
  blocked = lastBlocked || blocked;
  if (blocked) return { text: "", html: "", rendered: false, error: `被網站防機器人系統擋（${blocked}），Chrome 重試 3 次還是擋`, blocked };
  return { text, html, rendered: false, error: text ? undefined : "抓不到內容" };
}

type Saved = { id: string; key: string; name: string; pages: { id: string; url: string; chars: number; rendered: boolean; error?: string; text: string; from?: string }[];
  reads: { parsed: any; error: string | null; usage: any[]; fixes: number }[];
  /** 被擋、沒讀到的頁面網址（報告標明；其他頁照讀） */
  blocked?: string[] };

/** 把 ② 找到的頁面註冊成一張「臨時的票」，lib 的 readTicket／toPass 就能照常用 */
function register(t: Target, pages: Saved["pages"], fetchedAt: string) {
  TICKETS[t.key] = {
    name: t.name, focus: t.focus, fetched_at: fetchedAt,
    files: pages.map(p => ({ id: p.id, tier: "terms" as const, name: p.url, url: p.url, file: "(region-contracts：搜尋找到的頁面，不是存檔)" })),
  };
}

const ok = (x: boolean) => x ? "✅" : "❌";

function report(dir: string, all: Saved[], pagesBatch: string) {
  const L: string[] = [`# 給地區找票 ③ 讀成合約、④ 程式檢查`, ``, `批次：\`.search-runs/${dir.split("/.search-runs/")[1]}\`　頁面來自 ②：\`${pagesBatch}\`　模型：${MODEL}`, ``];
  const sum: string[] = [`| 票 | 頁面 | 讀取合格 | 規則數（影響金額） | 程式檢查全過 |`, `|---|---|---|---|---|`];
  const body: string[] = [];
  const out: any[] = [];
  for (const s of all) {
    const good = s.reads.filter(r => r.parsed && !r.error);
    const texts = new Map(s.pages.map(p => [p.id, p.text ? norm(p.text) : null] as [string, string | null]));
    const units: Unit[] = good.length ? checkUnits(good[0].parsed, good[1]?.parsed, texts, ITEMS) : [];
    const passed = units.filter(u => u.passed);
    sum.push(`| ${s.id} ${s.name} | ${s.pages.length} | ${good.length}／${s.reads.length} | ${units.length} | ${passed.length} |`);
    out.push({ id: s.id, name: s.name, units: units.map(u => ({ field: u.field, label: u.label, text: u.text, passed: u.passed, reasons: u.reasons, evidence: u.evidence })) });

    body.push(`## ${s.id}. ${s.name}`, ``, `頁面：`, ...s.pages.map(p => `- ${p.id}：${p.url}（${p.from ?? "②"}，${p.chars} 字${p.rendered ? "，Chrome 執行 JS 後" : ""}${p.error ? `，${p.error}` : ""}）`), ``);
    if (s.blocked) body.push(`**有 ${s.blocked.length} 頁被網站防機器人系統擋，沒讀到（其他頁照讀）。** 被擋頁上的排除規則 AI 看不到，批改時特別注意太樂觀。`, ``);
    s.reads.forEach((r, i) => { if (r.error) body.push(`- 第 ${i + 1} 次讀取不合格：${r.error}`); });
    // 兩次讀到的並排（含只顯示的欄位，③ 逐欄批改用）
    body.push(``, `### ③ 兩次讀到的`, ``, `| 欄位 | 第 1 次 | 第 2 次 |`, `|---|---|---|`);
    for (const item of ITEMS) {
      const cell = (r: any) => r?.parsed ? item.show(item.get(r.parsed)).join("<br>").replace(/\|/g, "／") : "—";
      body.push(`| ${item.label} | ${cell(s.reads[0])} | ${cell(s.reads[1])} |`);
    }
    // ④ 只看影響金額的規則：全過的要批改「對／太樂觀／太保守」
    body.push(``, `### ④ 程式檢查（影響金額的規則）`, ``, `| 欄位 | 規則 | 檢查 | 沒過的原因 | 批改 |`, `|---|---|---|---|---|`);
    for (const u of units) body.push(`| ${u.label} | ${u.text.replace(/\|/g, "／")} | ${ok(u.passed)} | ${u.reasons.join("；").replace(/\|/g, "／")} |  |`);
    body.push(``);
  }
  L.push(`## 總覽`, ``, ...sum, ``, `批改：程式檢查全過的規則，逐條對標準合約標「對／太樂觀／太保守」（太樂觀 0、太保守 ≤5% 才過 ④）。標準合約有、AI 沒讀出來的（例：漏讀的排除），也算錯，另外列在批改結果。`, ``, ...body);
  writeFileSync(join(dir, "報告.md"), L.join("\n"));
  writeFileSync(join(dir, "檢查結果.json"), JSON.stringify(out, null, 2));
  console.log("\n" + sum.join("\n") + `\n\n報告：.search-runs/${dir.split("/.search-runs/")[1]}/報告.md`);
}

async function main() {
  const only = arg("only")?.split(",");
  const targets = TARGETS.filter(t => !only || only.includes(t.id));
  const reuse = arg("reuse");
  if (reuse) {
    const dir = join(ROOT, ".search-runs", reuse);
    const meta = JSON.parse(readFileSync(join(dir, "讀取.json"), "utf8"));
    for (const s of meta.tickets as Saved[]) register(TARGETS.find(t => t.id === s.id)!, s.pages, meta.fetchedAt);
    return report(dir, (meta.tickets as Saved[]).filter(s => targets.some(t => t.id === s.id)), meta.pagesBatch);
  }

  const pagesBatch = arg("pages");
  if (!pagesBatch || !existsSync(join(ROOT, ".search-runs", pagesBatch, "結果.json"))) {
    console.error("用法：npm run extract:region-contracts -- --pages=<② 的批次>（例：region-pages-airead-2026-12-02T10-56-52）");
    process.exit(1);
  }
  const dry = process.argv.includes("--dry");
  if (!dry) requireEnv();
  const rows: any[] = JSON.parse(readFileSync(join(ROOT, ".search-runs", pagesBatch, "結果.json"), "utf8"));
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const dir = join(ROOT, ".search-runs", `region-contracts-${REGION}${dry ? "-dry" : ""}-${stamp}`);
  mkdirSync(dir, { recursive: true });
  const fetchedAt = new Date().toISOString();
  const all: Saved[] = [];

  for (const t of targets) {
    const row = rows.find(r => r.family === t.family);
    const urls: string[] = [...new Set<string>((row?.checks ?? []).filter((c: any) => c.usable).map((c: any) => c.finalUrl ?? c.url))];
    const pages: Saved["pages"] = [];
    // ② 找到的頁面＋頁面上連到的條款頁（往下多看一層，2026-12-07 Camilla 選甲）
    const queue = [...urls];
    const fromOf = new Map<string, string>(urls.map(u => [u, "②"]));
    for (let i = 0; i < queue.length; i++) {
      const url = queue[i];
      const from = fromOf.get(url) ?? "條款連結";
      const p = await fetchPage(url);
      // 同一頁換個網址又抓一次（GO TOKYO 首頁帶不同 anchor_id）：內容一樣就不再給 AI 讀，省 token
      const dup = p.text ? pages.find(q => q.text === p.text) : undefined;
      pages.push({ id: `page_${i + 1}`, url, chars: p.text.length, rendered: p.rendered, error: dup ? `跟 ${dup.id} 內容一樣` : p.error, text: dup ? "" : p.text, from });
      if (!p.html || dup) continue;
      const add = (links: string[], tag: string) => { for (const link of links) if (!queue.includes(link)) { queue.push(link); fromOf.set(link, tag); } };
      if (from === "②") add(termsLinks(p.html, url), "條款連結");
      // 設施清單頁再往下一層（2026-12-08）：ぐるっとパス 的設施與「入場／割引」在各地區的子頁
      else if (from === "條款連結" && FACILITY_PAGE.test(new URL(url).pathname)) add(childLinks(p.html, url), "設施清單");
    }
    const readable = pages.filter(p => p.text);
    register(t, readable, fetchedAt);
    const blockedPages = pages.filter(p => p.error?.startsWith("被網站防機器人系統擋"));
    // 被擋的頁面一起列在報告，不然看不出少讀了哪頁
    const s: Saved = { id: t.id, key: t.key, name: t.name, pages: [...readable, ...blockedPages], reads: [], blocked: blockedPages.length ? blockedPages.map(p => p.url) : undefined };
    console.log(`${t.id} ${t.name}：② 可用頁面 ${urls.length}＋條款連結 ${pages.filter(p => p.from === "條款連結").length}＋設施清單 ${pages.filter(p => p.from === "設施清單").length}，抓到 ${readable.length}（${readable.map(p => `${p.from}${p.chars} 字`).join("、") || "—"}）`);
    if (!readable.length) { all.push(s); continue; }
    // 有頁面被擋：還有可讀的頁面就照讀，報告標明（2026-12-08 Camilla 選甲）。
    // 原本整張不送 AI，但 JR 東日本 multi 頁每次都被 Akamai 擋，上線時程式也一樣讀不到；照實評才知道產品真正的能力。
    // 被擋頁沒讀到的排除，批改時照算太樂觀，不會默默算錯
    if (s.blocked) console.log(`  有 ${s.blocked.length} 頁被網站擋、沒讀到，其他頁照送 AI（報告會標明）`);
    const parts: Part[] = readable.map(p => ({ text: `【檔案代號：${p.id}】\n${p.text}` }));
    const fileList = readable.map(p => `- ${p.id}：${p.url}`).join("\n");
    if (dry) {
      const prompt = buildPrompt(TICKETS[t.key], fileList, false);
      console.log(`  prompt ${prompt.length} 字＋頁面 ${readable.reduce((n, p) => n + p.text.length, 0)} 字`);
      all.push(s);
      continue;
    }
    // 讀 2 次（上線流程同一套：格式不合格把錯誤丟回去重寫，最多 2 次）
    for (let n = 1; n <= 2; n++) {
      try {
        const r = await readTicket(t.key, 2, { parts, fileList, multi: false });
        s.reads.push({ parsed: r.parsed, error: r.error, usage: r.attempts.map(a => a.usage), fixes: r.attempts.length - 1 });
        console.log(`  第 ${n} 次：${r.error ? `不合格（${r.error.slice(0, 60)}）` : "合格"}${r.attempts.length > 1 ? `，重寫 ${r.attempts.length - 1} 次` : ""}`);
      } catch (e: any) {
        s.reads.push({ parsed: null, error: `呼叫失敗：${String(e.message ?? e).slice(0, 120)}`, usage: [], fixes: 0 });
        console.log(`  第 ${n} 次：呼叫失敗 ${String(e.message ?? e).slice(0, 80)}`);
      }
    }
    all.push(s);
    // 每張讀完就存，中途失敗也不會白花錢
    writeFileSync(join(dir, "讀取.json"), JSON.stringify({ pagesBatch, fetchedAt, model: MODEL, tickets: all }, null, 2));
  }
  writeFileSync(join(dir, "讀取.json"), JSON.stringify({ pagesBatch, fetchedAt, model: MODEL, tickets: all }, null, 2));
  if (dry) { console.log(`\n乾跑完成（沒有呼叫 AI）：.search-runs/${dir.split("/.search-runs/")[1]}/`); return; }
  report(dir, all, pagesBatch);
}

main().catch(e => { console.error(e.message ?? e); process.exit(1); });
