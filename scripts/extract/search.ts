/**
 * 搜尋找條款（第一步：找網址）
 *
 * 只給票名和城市，Gemini 搭 Google 搜尋找出官方條款頁。每個網址檢查：
 * 打得開、是不是官方（名單；名單外標「待人工判斷」）、內容是不是這張票（票名＋價格）。
 * 設計見 vault：【評測】比價王：搜尋找條款
 *
 * 執行：npm run extract:search              三張票各 3 次
 *       npm run extract:search -- hakodate  只跑一張
 */
import { writeFileSync, mkdirSync, readFileSync, existsSync } from "fs";
import { join } from "path";
import { execFileSync } from "child_process";
import { ROOT, MODEL, RUNS, callGemini, requireEnv, readTicket, type Part } from "./lib";
import { safeFetch } from "../../lib/safe-fetch";


/** 每張票：輸入、官方網域名單（2026-11-25 Claude 初列，名單外的給人判斷）、內容要出現什麼、人存的網址 */
const SEARCH: Record<string, { query: string; official: string[]; mustHave: RegExp[]; saved: string[] }> = {
  jotetsu: {
    query: "定山溪 定鐵巴士 溫泉套票（溫泉日歸套票，線上版）",
    official: ["jotetsu.co.jp", "jotetsu.quicktrip.jp", "jozankei.jp"],
    mustHave: [/温泉|溫泉/, /3,?500/],
    saved: ["jotetsu.quicktrip.jp/buy"],
  },
  hakodate: {
    query: "函館 市電・函館巴士 一日券（市電・函館バス 1日乗車券）",
    official: ["city.hakodate.hokkaido.jp", "hakobus.co.jp", "hakodate.travel", "hakobura.jp", "dohna.jp"],
    mustHave: [/[1１]日乗車券|一日券|1日券/, /1,?600/],
    saved: ["city.hakodate.hokkaido.jp/tram/value-ticket"],
  },
  seoul: {
    query: "首爾 氣候同行卡 短期券（3日券）",
    official: ["seoul.go.kr", "tmoney.co.kr", "visitseoul.net", "visitkorea.or.kr"],
    mustHave: [/氣候同行|기후동행|climate card/i, /10,?000/],
    saved: ["tchinese.seoul.go.kr", "news.seoul.go.kr/traffic/climatecard-service"],
  },
};

const prompt = (q: string) => `請用 Google 搜尋，找出這張票的官方條款頁面：${q}

官方指票券發行單位、營運業者、地方政府或官方觀光機構的網站，可能不只一個網站，請全部列出。部落格、旅行社、比價網站不算。
同一張票常常有好幾個官方頁面，說法可能不同，請刻意都找：
- 其他語言版本（日文、韓文、英文、繁體中文、簡體中文）
- 其他官方網站（例如發行單位和營運業者各有一頁、官方觀光網站）
- 適用範圍圖、路線圖、可搭乘路線清單、常見問題
只列你在搜尋結果裡實際看到的網址，不要自己組合或猜網址。

只輸出 JSON，不要其他文字：
{"pages":[{"url":"完整網址","site":"網站是誰","kind":"terms（條款本文）| purchase（購票頁）| news（新聞公告）| faq（常見問題）| other","note":"這頁有什麼"}]}`;

// ───────── 檢查網址 ─────────

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";

function htmlToText(html: string) {
  return html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .split("\n").map(l => l.trim()).filter(Boolean).join("\n");
}

function pdfToText(buf: Buffer, dir: string) {
  const file = join(dir, `tmp-${Date.now()}.pdf`);
  writeFileSync(file, buf);
  const swift = join(dir, "pdftxt.swift");
  if (!existsSync(swift)) writeFileSync(swift, 'import PDFKit\nlet d = PDFDocument(url: URL(fileURLWithPath: CommandLine.arguments[1]))!\nprint(d.string ?? "")\n');
  try { return execFileSync("swift", [swift, file], { encoding: "utf8", maxBuffer: 64 << 20 }); } catch { return ""; }
}

/** Google 搜尋回的來源是轉址連結，拿到真正的網址 */
async function resolveRedirect(uri: string): Promise<string> {
  try {
    const r = await safeFetch(uri, { followRedirects: false, headers: { "User-Agent": UA }, countToSiteLimit: false });
    return r.headers["location"] ?? uri;
  } catch { return uri; }
}

async function checkPage(rawUrl: string, spec: (typeof SEARCH)[string], dir: string) {
  // AI 有時直接抄 Google 的轉址連結，先解開才看得出是哪個網站
  const url = rawUrl.includes("vertexaisearch.cloud.google.com") ? await resolveRedirect(rawUrl) : rawUrl;
  const host = (() => { try { return new URL(url).hostname; } catch { return ""; } })();
  const official = spec.official.some(d => host === d || host.endsWith(`.${d}`)) ? "官方" : host ? "待人工判斷" : "網址格式錯誤";
  const saved = spec.saved.some(s => url.includes(s));
  try {
    // safeFetch：擋內部位址（含轉址落點）、限大小（SSRF，2026-12-09）
    const r = await safeFetch(url, { headers: { "User-Agent": UA }, timeoutMs: 20000, countToSiteLimit: false });
    const type = r.headers["content-type"] ?? "";
    const buf = r.body;
    const text = type.includes("pdf") ? pdfToText(buf, dir) : htmlToText(buf.toString("utf8"));
    const missing = spec.mustHave.filter(re => !re.test(text)).map(re => re.source);
    return { url, finalUrl: r.url, status: r.status, opens: r.ok, official, saved, isTicket: r.ok && !missing.length, missing, chars: text.length, type };
  } catch (e: any) {
    // 連線失敗（被擋、逾時）不代表網址是編的，跟 404 分開記
    return { url, status: 0, opens: false, blocked: true, official, saved, isTicket: false, missing: [], chars: 0, error: String(e.message ?? e).slice(0, 80) };
  }
}

// ───────── 主程式 ─────────

// ───────── 第二步：把找到的頁面讀成合約 ─────────

/** 抓一頁：網頁轉文字，連同頁面上的圖片（服務店清單之類常常是圖片）；PDF 直接附 */
interface Cand { href: string; score: number; page: number; rank: number }
async function pageParts(url: string, id: string, dir: string, page: number): Promise<{ parts: Part[]; text: string; cands: Cand[] }> {
  const r = await safeFetch(url, { headers: { "User-Agent": UA }, timeoutMs: 30000, countToSiteLimit: false });
  const type = r.headers["content-type"] ?? "";
  const buf = r.body;
  if (type.includes("pdf")) {
    return { parts: [{ text: `【檔案代號：${id}】` }, { inline_data: { mime_type: "application/pdf", data: buf.toString("base64") } }], text: pdfToText(buf, dir), cands: [] };
  }
  const html = buf.toString("utf8");
  const text = htmlToText(html);
  const parts: Part[] = [{ text: `【檔案代號：${id}】\n${text}` }];
  // 同一個網站的圖片與 PDF 先列成候選，由 readFound 統一挑（整張票最多 IMAGE_BUDGET 張）。
  // 順序：檔名、圖片說明、連結文字像「範圍圖、路線圖、清單」的優先（2026-11-25：函館巴士範圍圖是頁面第 9 張圖，照順序抓會漏掉），
  // 其次是頁面「連結」的檔案（函館的服務店清單是連結出去的圖片），最後才是嵌在頁面裡的圖
  const safeDecode = (u: string) => { try { return decodeURIComponent(u); } catch { return u; } };
  const KEY = /範囲|範圍|エリア|area|map|マップ|路線|路線図|利用|対象|共通|kyou?tsuu?|list|リスト|一覧|노선|지도|이용/i;
  const cands = [
    ...[...html.matchAll(/<a[^>]+href=["']([^"']+\.(?:jpe?g|png|pdf))["'][^>]*>([\s\S]*?)<\/a>/gi)].map(m => ({ u: m[1], hint: m[2], linked: true })),
    ...[...html.matchAll(/<img[^>]*>/gi)].map(m => ({ u: m[0].match(/src=["']([^"']+\.(?:jpe?g|png))["']/i)?.[1] ?? "", hint: m[0].match(/alt=["']([^"']*)["']/i)?.[1] ?? "", linked: false,
      w: Number(m[0].match(/width=["']?(\d+)/i)?.[1] ?? 0), h: Number(m[0].match(/height=["']?(\d+)/i)?.[1] ?? 0) })),
  ].filter(c => c.u).map(c => ({ ...c, href: new URL(c.u, r.url).href }))
    .filter(c => new URL(c.href).hostname === new URL(r.url).hostname)
    // 大而不扁的圖（地圖、表格）加分，橫幅廣告不加：函館巴士範圍圖檔名是 260401_kyoutuuken，沒有關鍵字，但它是 1024×780（2026-11-25）
    .map(c => { const w = (c as any).w ?? 0, h = (c as any).h ?? 0; const bigNotBanner = w >= 600 && h > 0 && w / h < 1.8;
      return { ...c, score: (KEY.test(safeDecode(c.href) + " " + c.hint.replace(/<[^>]+>/g, "")) ? 2 : 0) + (c.linked ? 1 : 0) + (bigNotBanner ? 1 : 0) }; });
  const seen = new Set<string>();
  const out: Cand[] = cands.sort((a, b) => b.score - a.score).filter(c => !seen.has(c.href) && !!seen.add(c.href)).map((c, rank) => ({ href: c.href, score: c.score, page, rank }));
  return { parts, text, cands: out };
}

/** 整張票最多抓幾張圖（2026-11-25 省錢：每頁 12 張時函館一次 10 萬 tokens） */
const IMAGE_BUDGET = 20;

/** 所有頁面的候選圖一起排：先看分數（範圍圖、清單優先），同分照頁面順序；跳過圖示這類小圖 */
async function pickImages(cands: Cand[], ids: string[]): Promise<Map<number, Part[]>> {
  const byPage = new Map<number, Part[]>();
  // 先看分數；同分時各頁輪流（每頁第 1 名、再每頁第 2 名…），免得一頁的服務店清單吃掉所有名額
  const sorted = [...cands].sort((a, b) => b.score - a.score || a.rank - b.rank || a.page - b.page);
  let total = 0;
  for (const c of sorted) {
    if (total >= IMAGE_BUDGET) break;
    try {
      // 頁面上的圖片連結也是外來網址，一樣要擋
      const ir = await safeFetch(c.href, { headers: { "User-Agent": UA }, timeoutMs: 20000, countToSiteLimit: false });
      const ib = ir.body;
      if (!ir.ok || ib.length < 30_000) continue;
      const lower = c.href.toLowerCase();
      const mime = lower.endsWith(".pdf") ? "application/pdf" : lower.endsWith(".png") ? "image/png" : "image/jpeg";
      const list = byPage.get(c.page) ?? [];
      list.push({ text: `【檔案代號：${ids[c.page]} 的附件 ${list.length / 2 + 1}】` }, { inline_data: { mime_type: mime, data: ib.toString("base64") } });
      byPage.set(c.page, list);
      total++;
    } catch { /* 抓不到的圖就跳過 */ }
  }
  return byPage;
}

/** --read=<檢查過的批次>：每一次搜尋，把「官方、而且是這張票」的頁面讀成合約，存成 grade.ts 吃的格式 */
async function readFound(batch: string, e2e: boolean) {
  const src = join(ROOT, ".search-runs", batch);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  // --into=<既有批次>：補跑的結果存進原本那批；--n=3：只跑第幾次搜尋（只重跑出問題的）
  const into = process.argv.find(a => a.startsWith("--into="))?.split("=")[1];
  const onlyN = Number(process.argv.find(a => a.startsWith("--n="))?.split("=")[1] ?? 0);
  const out = join(ROOT, ".extract-runs", into ?? `search-${stamp}`);
  mkdirSync(out, { recursive: true });
  const only = process.argv.slice(2).find(x => !x.startsWith("--"));
  for (const key of only ? [only] : ["hakodate", "seoul"]) {
    for (let n = 1; existsSync(join(src, `${key}-${n}.json`)); n++) {
      const tag = `${key}-${n}`;
      if (onlyN && n !== onlyN) continue;
      const rec = JSON.parse(readFileSync(join(src, `${tag}.json`), "utf8"));
      // --e2e：官方頁面全部讀（不只有票價的那頁），依 AI 標的頁面種類分級：條款本文是第一級，其他是官方其他頁面
      const picked = rec.checks.filter((c: any) => c.official === "官方" && c.opens && (e2e || c.isTicket));
      const seen = new Set<string>();
      const pageList = picked.filter((c: any) => { const u = c.finalUrl ?? c.url; if (seen.has(u)) return false; seen.add(u); return true; })
        .map((c: any) => ({ url: c.finalUrl ?? c.url, tier: c.kind === "terms" ? "條款" : "官方其他頁面" }));
      const pages: string[] = pageList.map((p: any) => p.url);
      if (!pages.length) { console.log(`${tag}：沒有可讀的頁面`); continue; }
      const parts: Part[] = [];
      const sources: { id: string; url: string; text: string; images: number; tier?: string }[] = [];
      const fetched: { parts: Part[]; text: string; cands: Cand[] }[] = [];
      for (const [i, url] of pages.entries()) fetched.push(await pageParts(url, `page_${i + 1}`, out, i));
      const imgs = await pickImages(fetched.flatMap(f => f.cands), pages.map((_, i) => `page_${i + 1}`));
      for (const [i, url] of pages.entries()) {
        const extra = imgs.get(i) ?? [];
        parts.push(...fetched[i].parts, ...extra);
        sources.push({ id: `page_${i + 1}`, url, text: fetched[i].text, images: extra.length / 2, tier: pageList[i].tier } as any);
      }
      console.log(`${tag}：讀 ${pages.length} 頁（圖片 ${sources.reduce((s, x) => s + x.images, 0)} 張）…`);
      const fileList = sources.map((s: any) => `- ${s.id}：${s.url}${e2e ? `（${s.tier}）` : ""}`).join("\n");
      const multi = e2e && new Set(sources.map((s: any) => s.tier)).size > 1;
      const r = await readTicket(key, 0, { parts, fileList, multi });
      writeFileSync(join(out, `${tag}.json`), JSON.stringify({
        tag, ticket: e2e ? `${key}_multi` : key, run: n, model: MODEL, usage: r.attempts[0].usage, parsed: r.parsed,
        searchSources: sources.map((s: any) => ({ id: s.id, url: s.url, tier: s.tier, images: s.images, text: s.text })),
      }, null, 2));
    }
  }
  const name = into ?? `search-${stamp}`;
  console.log(`\n輸出在 .extract-runs/${name}/，批改：npm run extract:grade -- .extract-runs/${name}`);
}

async function main() {
  requireEnv();
  const readBatch = process.argv.find(a => a.startsWith("--read="))?.split("=")[1];
  if (readBatch) return readFound(readBatch, process.argv.includes("--e2e"));
  const recheck = process.argv.find(a => a.startsWith("--recheck="))?.split("=")[1];
  const only = process.argv.slice(2).find(a => !a.startsWith("--"));
  const keys = only ? [only] : Object.keys(SEARCH);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const dir = join(ROOT, ".search-runs", stamp);
  mkdirSync(dir, { recursive: true });
  const report: string[] = [`# 搜尋找條款：第一步（找網址）`, ``, `批次：\`.search-runs/${stamp}\`　模型：${MODEL}`, ``];
  const summary: string[] = [`| 票 | 次 | AI 列出幾頁 | 打得開 | 官方 | 待人工判斷 | 是這張票（官方） | 含人存的那頁 | 不存在（404，可能是編的） | 連不上（被擋或逾時） |`, `|---|---|---|---|---|---|---|---|---|---|`];

  for (const key of keys) {
    const spec = SEARCH[key];
    for (let n = 1; n <= RUNS; n++) {
      const tag = `${key}-${n}`;
      console.log(`${tag}…`);
      // --recheck <批次>：用存下來的 AI 回答重新檢查網址，不再呼叫 AI
      const old = recheck ? JSON.parse(readFileSync(join(ROOT, ".search-runs", recheck, `${tag}.json`), "utf8")) : null;
      const r = old ? { text: old.raw, usage: old.usage, grounding: { webSearchQueries: old.queries, groundingChunks: [] } } as any
        : await callGemini([{ role: "user", parts: [{ text: prompt(spec.query) }] }], { search: true });
      let pages: any[] = [];
      try { pages = JSON.parse(r.text.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1")).pages ?? []; } catch { /* 格式錯，記下來 */ }
      const chunks = (r.grounding?.groundingChunks ?? []).map((c: any) => c.web).filter(Boolean);
      const groundingUrls = old ? old.groundingUrls : await Promise.all(chunks.map(async (w: any) => ({ title: w.title, url: await resolveRedirect(w.uri) })));
      const checks: any[] = [];
      for (const p of pages) checks.push({ ...(await checkPage(String(p.url ?? ""), spec, dir)), site: p.site, kind: p.kind, note: p.note });
      writeFileSync(join(dir, `${tag}.json`), JSON.stringify({ tag, model: MODEL, usage: r.usage, queries: r.grounding?.webSearchQueries, raw: r.text, groundingUrls, checks }, null, 2));

      const cnt = (f: (c: any) => boolean) => checks.filter(f).length;
      summary.push(`| ${key} | ${n} | ${checks.length} | ${cnt(c => c.opens)} | ${cnt(c => c.official === "官方")} | ${cnt(c => c.official === "待人工判斷")} | ${cnt(c => c.isTicket && c.official === "官方")} | ${checks.some(c => c.saved) ? "✅" : "—"} | ${cnt(c => !c.opens && !c.blocked)} | ${cnt(c => c.blocked)} |`);
      report.push(`## ${tag}`, ``, `搜尋了：${(r.grounding?.webSearchQueries ?? []).join("、") || "（沒有紀錄）"}`, ``);
      report.push(`| 網址 | AI 說是 | 打得開 | 官方 | 這張票 | 人存的 |`, `|---|---|---|---|---|---|`);
      for (const c of checks) {
        report.push(`| ${c.url} | ${c.kind ?? ""}：${String(c.site ?? "").replace(/\|/g, "／")} | ${c.opens ? "✅" : `❌ ${c.status || c.error || ""}`} | ${c.official} | ${c.isTicket ? "✅" : c.opens ? `❌ 少了 ${c.missing.join("、")}` : "—"} | ${c.saved ? "✅" : ""} |`);
      }
      report.push(``, `搜尋引擎回傳的來源（Google 轉址解開後）：`, ...groundingUrls.map((g: any) => `- ${g.title}：${g.url}`), ``);
    }
  }
  const out = [...report.slice(0, 4), `## 總覽`, ``, ...summary, ``, ...report.slice(4)].join("\n");
  writeFileSync(join(dir, "報告.md"), out);
  console.log("\n" + summary.join("\n") + `\n\n報告：.search-runs/${stamp}/報告.md`);
}

main().catch(e => { console.error(e.message ?? e); process.exit(1); });
