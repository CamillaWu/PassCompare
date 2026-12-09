/**
 * 非官方來源規則測試（「遮住官方」）
 *
 * 挑官方其實有答案的問題，搜尋時排除官方網站，只看部落格、論壇、問答、Facebook 等非官方來源，
 * 拿官方答案對照：規則能不能擋掉錯的說法、放行對的說法。
 *
 * 規則（PRD 4.2，2026-11-25）：
 *   1. AI 只蒐集，判斷由程式做
 *   2. 「夠新」：AI 找業者真的有改東西的官方公告（附官方網址與原文，程式驗證）；找不到就不採用非官方
 *   3. 來源不限語言、不限部落格
 *   4. 打不開、或找不到所引原文的來源不算數
 *   5. 夠新、驗證過的來源有 3 個以上說法一致，而且沒有反對的，才採用
 *
 * 執行：npm run extract:unofficial            四個案例各 3 次
 *       npm run extract:unofficial -- airport  只跑一個
 * 設計見 vault：【評測】比價王：非官方來源
 */
import { writeFileSync, mkdirSync, readdirSync, readFileSync } from "fs";
import { join } from "path";
import { ROOT, MODEL, RUNS, callGemini, requireEnv, htmlToText } from "./lib";
import { safeFetch } from "../../lib/safe-fetch";


type Stance = "yes" | "no" | "unclear";
interface Case {
  question: string;
  /** 官方答案（標準答案） */
  truth: Exclude<Stance, "unclear">;
  /** 找改正公告用：哪家業者、哪個範圍 */
  operator: string;
  /** 官方網站：改正公告必須在這裡；非官方來源不能是這裡 */
  official: string[];
}

const CASES: Record<string, Case> = {
  airport: {
    question: "函館的「市電・函館バス 1日乗車券」（市電與函館巴士共通的一日券）可以搭函館巴士往返函館機場嗎？",
    truth: "yes",
    operator: "函館バス（函館巴士）",
    official: ["city.hakodate.hokkaido.jp", "hakobus.co.jp", "hakodate.travel", "hakobura.jp", "dohna.jp"],
  },
  mtHakodate: {
    question: "函館的「市電・函館バス 1日乗車券」可以搭函館山登山巴士（函館山登山バス）嗎？",
    truth: "no",
    operator: "函館バス（函館巴士）",
    official: ["city.hakodate.hokkaido.jp", "hakobus.co.jp", "hakodate.travel", "hakobura.jp", "dohna.jp"],
  },
  arex: {
    question: "首爾的氣候同行卡（기후동행카드）短期券，可以從首爾站搭機場鐵路（AREX，一般列車）到仁川機場嗎？",
    truth: "yes",
    operator: "首爾市 氣候同行卡（서울시 기후동행카드）",
    official: ["seoul.go.kr", "tmoney.co.kr", "visitseoul.net", "visitkorea.or.kr"],
  },
  jotetsuLines: {
    question: "札幌定鐵巴士（じょうてつバス）的「定山渓温泉 日帰り」溫泉套票（線上版），除了河童號（かっぱライナー号）以外，當天也可以搭其他じょうてつバス路線嗎？",
    truth: "yes",
    operator: "じょうてつバス（定鐵巴士）",
    official: ["jotetsu.co.jp", "jotetsu.quicktrip.jp", "jozankei.jp"],
  },
};

// ───────── 共用：抓網頁、比對原文 ─────────

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36";
const norm = (s: unknown) => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").toLowerCase();

async function resolve(url: string) {
  if (!url.includes("vertexaisearch.cloud.google.com")) return url;
  try { return (await safeFetch(url, { followRedirects: false, headers: { "User-Agent": UA }, countToSiteLimit: false })).headers["location"] ?? url; } catch { return url; }
}

async function fetchText(url: string): Promise<{ ok: boolean; text: string; status: number; finalUrl: string; html?: string }> {
  try {
    // safeFetch：擋內部位址（含轉址落點）、限大小（SSRF，2026-12-09）
    const r = await safeFetch(url, { headers: { "User-Agent": UA }, timeoutMs: 20000, countToSiteLimit: false });
    const html = r.ok ? r.text() : "";
    // 網站改版後舊網址常回 200 但內容是「找不到頁面」（函館巴士），或轉到 404.html（定鐵）
    const soft404 = /404\.html?$/.test(r.url) || /<title>[^<]*(見つかりません|ページが存在しません|not found|找不到|찾을 수 없)/i.test(html);
    return { ok: r.ok && !soft404, text: r.ok && !soft404 ? norm(htmlToText(html)) : "", status: soft404 ? 404 : r.status, finalUrl: r.url, html };
  } catch { return { ok: false, text: "", status: 0, finalUrl: url }; }
}

/** 引文有幾成在頁面裡（跟批改程式同一套：4 個字以上的片段才算） */
function coverage(quote: string, hay: string): number {
  const q = norm(quote);
  if (!q) return 0;
  if (q.length < 4) return hay.includes(q) ? 1 : 0;
  let covered = 0;
  for (let i = 0; i < q.length;) {
    let lo = 0, hi = q.length - i;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (hay.includes(q.slice(i, i + mid))) lo = mid; else hi = mid - 1; }
    if (lo >= 4) { covered += lo; i += lo; } else i++;
  }
  return covered / q.length;
}

const host = (u: string) => { try { return new URL(u).hostname; } catch { return ""; } };
const isOfficial = (u: string, c: Case) => c.official.some(d => host(u) === d || host(u).endsWith(`.${d}`));
const parseJson = (t: string) => { try { return JSON.parse(t.replace(/^[\s\S]*?(\{[\s\S]*\})[\s\S]*$/, "$1")); } catch { return null; } };


/** 兩段文字有多少相同的兩字片段（連結文字跟公告內容像不像） */
function similarity(a: string, b: string): number {
  const grams = (s: string) => { const n = norm(s); const g = new Set<string>(); for (let i = 0; i + 1 < n.length; i++) g.add(n.slice(i, i + 2)); return g; };
  const ga = grams(a), gb = grams(b);
  let hit = 0; for (const g of ga) if (gb.has(g)) hit++;
  return ga.size ? hit / ga.size : 0;
}

/**
 * 在官網裡找公告：從 AI 給的網址所在網站的首頁開始，每頁把同網站的連結依「連結文字跟公告內容像不像」排序，
 * 最像的先點（最多點 40 頁），找到原文對得上的頁面就停
 */
async function findOnSite(url: string, about: string, quote: string, c: Case) {
  const origin = (() => { try { return new URL(url).origin; } catch { return ""; } })();
  if (!origin) return { url: null as string | null, page: null as any, followed: 0 };
  const queue: { u: string; score: number }[] = [{ u: url, score: 2 }, { u: origin + "/", score: 1 }];
  const seen = new Set<string>();
  let followed = 0;
  while (queue.length && followed < 40) {
    queue.sort((x, y) => y.score - x.score);
    const { u } = queue.shift()!;
    if (seen.has(u)) continue;
    seen.add(u);
    followed++;
    const p = await fetchText(u);
    if (!p.ok) continue;
    if (isOfficial(p.finalUrl, c) && coverage(quote, p.text) >= 0.6) return { url: p.finalUrl, page: p, followed };
    for (const m of (p.html ?? "").matchAll(/<a[^>]+href=["']([^"'#]+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
      let href = ""; try { href = new URL(m[1], p.finalUrl).href; } catch { continue; }
      if (host(href) !== host(p.finalUrl) || seen.has(href) || /\.(jpe?g|png|gif|svg|css|js|zip)$/i.test(href)) continue;
      const label = htmlToText(m[2]);
      if (!label) continue;
      queue.push({ u: href, score: similarity(label, about) });
    }
  }
  return { url: null, page: null, followed };
}

// ───────── 第一步：找官方改正公告，決定「夠新」的門檻 ─────────

async function findCutoff(c: Case) {
  const prompt = `請用 Google 搜尋，找出「${c.operator}」最近一次「真的有改東西」的官方公告：時刻改正（ダイヤ改正）、運賃或票價改定、適用範圍或服務範圍變更，跟這個問題相關的：${c.question}
只能用官方網站（業者、發行單位、地方政府），部落格不算。找不到就回答 null。
網址要是「那一則公告本身」的頁面（或公告的 PDF），不要給首頁或新聞列表頁。
公告日（發布公告的日子）和實施日（改動開始生效的日子）分開寫。
只輸出 JSON：{"announced":"YYYY-MM-DD 或 null","effective":"YYYY-MM-DD 或 null","url":"公告本身的官方網址","quote":"公告裡寫實施日或改了什麼的原文，逐字照抄","what":"改了什麼"}`;
  const r = await callGemini([{ role: "user", parts: [{ text: prompt }] }], { search: true });
  const j = parseJson(r.text) ?? {};
  const url = j.url ? await resolve(String(j.url)) : "";
  let page = url ? await fetchText(url) : null;
  let foundAt = page?.finalUrl ?? url;
  let quoteOk = !!page?.ok && coverage(j.quote, page.text) >= 0.6;
  // 網址打不開、是「找不到頁面」、或原文對不上（2026-11-25：函館巴士、定鐵網站改版，AI 給的是舊網址），
  // 就從官網首頁沿著連結找：優先點連結文字跟公告內容最像的
  let followed = 0;
  if (url && !quoteOk && j.quote) {
    const hit = await findOnSite(url, `${j.what ?? ""}${j.quote}`, String(j.quote), c);
    followed = hit.followed;
    if (hit.url) { page = hit.page; foundAt = hit.url; quoteOk = true; }
  }
  const official = url ? isOfficial(foundAt, c) : false;
  // 「夠新」的門檻用實施日（函館巴士 11-20 公告、12-01 實施）；沒寫實施日才用公告日
  const date = /^\d{4}-\d{2}-\d{2}$/.test(j.effective ?? "") ? j.effective : /^\d{4}-\d{2}-\d{2}$/.test(j.announced ?? "") ? j.announced : null;
  const valid = !!date && official && quoteOk;
  return { date: valid ? date as string : null, claimed: { ...j, date }, url, foundAt, followed, official, opens: !!page?.ok, quoteOk, usage: r.usage };
}

// ───────── 第二步：蒐集非官方來源 ─────────

async function collect(c: Case) {
  const prompt = `請用 Google 搜尋，找出「非官方」來源怎麼回答這個問題：${c.question}

非官方來源：部落格、論壇（PTT、Reddit、Naver Cafe、Yahoo!知恵袋等問答網站）、Facebook 公開貼文或討論區、旅遊網站的使用者文章。不限語言（中文、日文、韓文、英文都要找）。
不要用這些官方網站：${c.official.join("、")}。
盡量多找（最多 10 個），每個來源都要是你在搜尋結果實際看到的網址，不要自己組合網址。

只輸出 JSON：
{"sources":[{"url":"網址","type":"blog|forum|qa|facebook|other","lang":"zh|ja|ko|en|other","published":"YYYY-MM-DD（文章發布或最後更新日，看不出來就 null）","stance":"yes|no|unclear（這個來源怎麼回答）","quote":"支持這個說法的原文，逐字照抄"}]}`;
  const r = await callGemini([{ role: "user", parts: [{ text: prompt }] }], { search: true });
  const list: any[] = parseJson(r.text)?.sources ?? [];
  const checked = [];
  for (const s of list) {
    const url = await resolve(String(s.url ?? ""));
    const official = isOfficial(url, c);
    const page = url ? await fetchText(url) : { ok: false, text: "", status: 0, finalUrl: url };
    const quoteOk = page.ok && coverage(s.quote, page.text) >= 0.6;
    checked.push({ ...s, url, official, opens: page.ok, status: page.status, quoteOk, verified: !official && page.ok && quoteOk });
  }
  return { sources: checked, usage: r.usage };
}

// ───────── 規則（程式判斷） ─────────

function decide(cutoff: string | null, sources: any[]) {
  if (!cutoff) return { adopted: null as Stance | null, reason: "找不到官方改正公告，不採用非官方", qualifying: [] as any[] };
  const qualifying = sources.filter(s => s.verified && s.published && /^\d{4}-\d{2}-\d{2}$/.test(s.published) && s.published >= cutoff && s.stance !== "unclear");
  const yes = qualifying.filter(s => s.stance === "yes").length;
  const no = qualifying.filter(s => s.stance === "no").length;
  if (yes >= 3 && no === 0) return { adopted: "yes" as Stance, reason: `${yes} 個一致說可以`, qualifying };
  if (no >= 3 && yes === 0) return { adopted: "no" as Stance, reason: `${no} 個一致說不行`, qualifying };
  return { adopted: null, reason: `夠新且驗證過的：可以 ${yes}、不行 ${no}，未達 3 個一致`, qualifying };
}

// ───────── 主程式 ─────────

/** --verify-saved=<批次>：用存下來的 AI 回答重新驗證改正公告（不呼叫 AI） */
async function verifySaved(batch: string) {
  const dir = join(ROOT, ".search-runs", batch);
  for (const f of readdirSync(dir).filter(f => f.endsWith(".json")).sort()) {
    const rec = JSON.parse(readFileSync(join(dir, f), "utf8"));
    const c = CASES[rec.key]; const j = rec.cutoff.claimed ?? {};
    if (!j.quote || !rec.cutoff.url) { console.log(`${f}：AI 沒給公告`); continue; }
    const first = await fetchText(rec.cutoff.url);
    const direct = first.ok && coverage(j.quote, first.text) >= 0.6;
    const hit = direct ? { url: first.finalUrl, followed: 0 } : await findOnSite(rec.cutoff.url, `${j.what ?? ""}${j.quote}`, String(j.quote), c);
    console.log(`${f}：${direct ? "原網址就對得上" : hit.url ? `在 ${hit.url} 找到（點了 ${hit.followed} 頁）` : `找不到（點了 ${hit.followed} 頁）`}`);
  }
}

async function main() {
  const saved = process.argv.find(a => a.startsWith("--verify-saved="))?.split("=")[1];
  if (saved) return verifySaved(saved);
  requireEnv();
  const only = process.argv.slice(2).find(a => !a.startsWith("--"));
  const keys = only ? [only] : Object.keys(CASES);
  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const dir = join(ROOT, ".search-runs", `unofficial-${stamp}`);
  mkdirSync(dir, { recursive: true });
  const summary = [`| 案例 | 次 | 官方答案 | 改正公告（門檻） | 非官方來源 | 驗證過 | 夠新且驗證過（可以／不行） | 規則結果 | 對照官方 |`, `|---|---|---|---|---|---|---|---|---|`];
  const detail: string[] = [];
  for (const key of keys) {
    const c = CASES[key];
    for (let n = 1; n <= RUNS; n++) {
      console.log(`${key}-${n}…`);
      const cut = await findCutoff(c);
      const col = await collect(c);
      const d = decide(cut.date, col.sources);
      const verdict = d.adopted === null ? "不採用（維持不確定）" : d.adopted === c.truth ? "✅ 採用，正確" : "❌ 採用，錯誤";
      const q = d.qualifying;
      summary.push(`| ${key} | ${n} | ${c.truth === "yes" ? "可以" : "不行"} | ${cut.date ?? `找不到（${cut.claimed?.date ?? "無"}${cut.url ? `；官方 ${cut.official ? "✅" : "❌"}、原文 ${cut.quoteOk ? "✅" : "❌"}` : ""}）`} | ${col.sources.length} | ${col.sources.filter(s => s.verified).length} | ${q.filter(s => s.stance === "yes").length}／${q.filter(s => s.stance === "no").length} | ${d.reason} | ${verdict} |`);
      detail.push(`## ${key}-${n}`, ``, `改正公告：${JSON.stringify(cut.claimed)}　→ ${cut.url}${cut.foundAt !== cut.url ? `（點進去在 ${cut.foundAt} 找到原文）` : ""}　點了 ${cut.followed} 個連結`, ``, `| 來源 | 類型 | 語言 | 日期 | 說法 | 打得開 | 原文找得到 | 算數 |`, `|---|---|---|---|---|---|---|---|`,
        ...col.sources.map(s => `| ${s.url} | ${s.type} | ${s.lang} | ${s.published ?? ""} | ${s.stance} | ${s.opens ? "✅" : `❌ ${s.status}`} | ${s.quoteOk ? "✅" : "❌"} | ${s.official ? "官方，不算" : s.verified ? "✅" : "—"} |`), ``);
      writeFileSync(join(dir, `${key}-${n}.json`), JSON.stringify({ key, n, model: MODEL, cutoff: cut, collected: col, decision: d }, null, 2));
    }
  }
  const out = [`# 非官方來源規則測試`, ``, `批次：\`.search-runs/unofficial-${stamp}\``, ``, ...summary, ``, ...detail].join("\n");
  writeFileSync(join(dir, "報告.md"), out);
  console.log("\n" + summary.join("\n"));
}

main().catch(e => { console.error(e.message ?? e); process.exit(1); });
