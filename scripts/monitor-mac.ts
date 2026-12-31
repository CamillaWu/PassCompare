/**
 * Mac 每天用 Chrome 補抓伺服器抓不到的通票官方頁（2026-12-16 Camilla 選乙）。
 *
 * 為什麼要 Mac：伺服器在美國、沒有瀏覽器。12-16 第一次實跑有 14 頁要跑 JavaScript 才有內容（Roma Pass、Venezia Unica…），
 * 幾頁從美國逾時或連不上（福岡、熊本）。Mac 在台灣、有真的 Chrome，兩種都抓得到。
 *
 * 只補這兩種，加上伺服器拿到 404 的頁（可能是單頁 App，見 lib/monitor/targets.ts MAC_RETRY）。不補的：
 *  - 被防機器人系統擋（403／429）的：網站明確不要機器抓，用真瀏覽器過關就是繞過（專案規矩）
 *  - robots.txt 不准、網站條款不允許（NO_AUTOMATED）的
 * 一天跑一次、同網站間隔 5 秒、不存原文（只存指紋雜湊，跟伺服器同一份 Upstash），結果併進當天的報告，/admin 看得到。
 *
 * 執行：npm run monitor-mac          （launchd 每天自動跑，安裝見 scripts/monitor-mac-install.sh）
 *       npm run monitor-mac -- --dry  只列出要補抓哪幾頁，不抓
 */
import { readFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawn } from "node:child_process";
import { getStore, today } from "../lib/limits";
import { safeFetch } from "../lib/safe-fetch";
import { latestMonitorReport, judgePage, robotsAllows, reportKey, FP_KEY, MONITOR_UA, type PageState, type MonitorReport } from "../lib/monitor/run";
import { MAC_RETRY, NO_AUTOMATED } from "../lib/monitor/targets";
import { urlKey, looksNotFound } from "../lib/monitor/fingerprint";

const ROOT = process.cwd();
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const HOST_GAP_MS = 5000;

// .env.local 的 Upstash 金鑰（跟網站同一組），不印出來
const envFile = join(ROOT, ".env.local");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

function render(url: string): Promise<string> {
  // 每次用自己的暫存設定檔（跟 region-pages 同一個理由：共用設定檔會被上一個沒收乾淨的 Chrome 鎖住）
  const profile = mkdtempSync(join(tmpdir(), "monitor-mac-chrome-"));
  return new Promise(res => {
    const out: Buffer[] = [];
    const p = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--lang=ja", `--user-data-dir=${profile}`, "--virtual-time-budget=8000", "--dump-dom", url], { stdio: ["ignore", "pipe", "ignore"] });
    const timer = setTimeout(() => p.kill(), 30000);
    p.stdout.on("data", d => out.push(d));
    p.on("close", () => {
      clearTimeout(timer);
      try { rmSync(profile, { recursive: true, force: true }); } catch { /* 系統會清 */ }
      res(Buffer.concat(out).toString("utf8"));
    });
  });
}

async function main() {
  const dry = process.argv.includes("--dry");
  const store = getStore();
  if (!store || !process.env.KV_REST_API_URL && !process.env.UPSTASH_REDIS_REST_URL) throw new Error(".env.local 沒有 Upstash 設定（KV_REST_API_URL、KV_REST_API_TOKEN），不能跟網站的報告合併");
  if (!existsSync(CHROME)) throw new Error("找不到 Google Chrome");
  const report = await latestMonitorReport(store);
  if (!report) { console.log("網站還沒跑過每天比對，沒有東西要補"); return; }
  // 只補今天或昨天的報告：太舊代表伺服器排程沒在跑，該先修那邊
  if ((Date.parse(today()) - Date.parse(report.date)) / 864e5 > 1) { console.log(`最近的報告是 ${report.date}，太舊，先確認網站的排程有在跑`); return; }

  const todo = report.pages.filter(p => MAC_RETRY(p.status, p.detail) && !NO_AUTOMATED[new URL(p.url).hostname]);
  console.log(`${report.date} 的報告：伺服器抓不到、要用 Chrome 補抓 ${todo.length} 頁`);
  if (dry) { for (const p of todo) console.log(`  ${p.url}（${p.detail}）`); return; }

  const fp = await store.hgetallText(FP_KEY);
  const robotsCache = new Map<string, string>();
  const lastHit = new Map<string, number>();
  const updates: Record<string, string> = {};
  const results = new Map<string, MonitorReport["pages"][number]>();
  for (const p of todo) {
    const u = new URL(p.url);
    const wait = (lastHit.get(u.host) ?? 0) + HOST_GAP_MS - Date.now();
    if (wait > 0) await new Promise(r => setTimeout(r, wait));
    if (!robotsCache.has(u.host)) {
      try { const r = await safeFetch(`${u.origin}/robots.txt`, { headers: { "User-Agent": MONITOR_UA }, timeoutMs: 15000, countToSiteLimit: false }); robotsCache.set(u.host, r.status === 200 ? r.text() : ""); }
      catch { robotsCache.set(u.host, ""); }
    }
    const robots = robotsCache.get(u.host)!;
    if (robots && !robotsAllows(robots, u.pathname + u.search)) { results.set(p.url, { ...p, status: "robots", detail: "robots.txt 不准自動抓，不盯", via: "mac" }); continue; }
    const html = await render(p.url);
    lastHit.set(u.host, Date.now());
    const k = urlKey(p.url);
    const prev: PageState | null = fp[k] ? JSON.parse(fp[k]) : null;
    if (!html) { results.set(p.url, { ...p, detail: `${p.detail}；Mac 的 Chrome 也抓不到`, via: "mac" }); continue; }
    const was404 = /^(頁面不見了|伺服器回 404)/.test(p.detail ?? "");
    // 伺服器 404、Chrome 開也是「找不到頁面」：真的不見了，維持原本的通知；已知單頁 App 卻變成找不到的，改成「不見了」通知
    if (was404 && looksNotFound(html)) {
      results.set(p.url, p.status === "unwatchable"
        ? { ...p, status: "changed", gone: true, detail: "頁面不見了（Chrome 開也找不到）：可能改網址、改版或停售，要重找來源", via: "mac" }
        : { ...p, detail: `${p.detail}；Chrome 開也找不到`, via: "mac" });
      continue;
    }
    const j = judgePage({ url: p.url, passes: p.passes, body: Buffer.from(html), contentType: "text/html; charset=utf-8", prev, date: report.date, via: "mac" });
    results.set(p.url, j.result);
    // Chrome 看得到內容：記成單頁 App，之後伺服器的 404 就不再通知
    if (j.state) updates[k] = JSON.stringify(was404 ? { ...j.state, spa: true } : j.state);
    console.log(`  ${j.result.status}　${p.url}${j.result.detail ? `（${j.result.detail}）` : ""}`);
  }
  await store.hsetMany(FP_KEY, updates);

  // 併進同一份報告：重新讀一次（剛剛這段時間伺服器可能又寫過），只換掉補抓的那幾頁，重算數字
  const fresh = (await latestMonitorReport(store)) ?? report;
  fresh.pages = fresh.pages.map(p => results.get(p.url) ?? p);
  for (const k of Object.keys(fresh.counts) as (keyof MonitorReport["counts"])[]) if (k !== "newsHits" && k !== "newsNotFound") fresh.counts[k] = 0;
  for (const p of fresh.pages) fresh.counts[p.status] = (fresh.counts[p.status] ?? 0) + 1;
  await store.setText(reportKey(fresh.date), JSON.stringify(fresh), 120 * 86400);
  console.log(`補抓完成：${[...results.values()].filter(r => r.status !== "unwatchable" && r.status !== "error" && r.status !== "robots").length}／${todo.length} 頁盯得到了`);
}

main().catch(e => { console.error(`沒跑完：${(e as Error).message}`); process.exit(1); });
