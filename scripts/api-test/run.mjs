#!/usr/bin/env node
/**
 * API 整合測試（npm run api-test，要先 npm run build）。
 *
 * 為什麼要有：驗收題（scripts/acceptance.ts）直接呼叫 lib/ 的函式，測不到「API 把這些函式接起來的順序」。
 * 2027-01 總體檢抓到的洞就在接的順序上：次數是先查、AI 讀完才記，同時送 30 份全部通過，
 * 而每個函式單獨測都是對的。這支把正式版伺服器真的開起來、真的同時送請求。
 *
 * 不花錢、不用金鑰：對外連線全部攔下（mock-fetch.cjs），次數記在假的 Upstash（fake-upstash.cjs）。
 */
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const DIR = mkdtempSync(join(tmpdir(), "api-test-"));
const PORT = 3191, KV_PORT = 3192;
const BASE = `http://127.0.0.1:${PORT}`;
const PASSWORD = "api-test-only-not-a-real-password";

if (!existsSync(join(ROOT, ".next/BUILD_ID"))) { console.error("找不到正式版建置，先跑 npm run build"); process.exit(1); }

const setMock = o => writeFileSync(join(DIR, "mock.json"), JSON.stringify(o));
const calls = host => (existsSync(join(DIR, "calls.log")) ? readFileSync(join(DIR, "calls.log"), "utf8").split("\n").filter(h => h === host).length : 0);
const reset = async () => { await fetch(`http://127.0.0.1:${KV_PORT}/reset`, { method: "POST" }); rmSync(join(DIR, "calls.log"), { force: true }); };

const kids = [];
const start = (cmd, args, env) => { const k = spawn(cmd, args, { cwd: ROOT, env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"] }); kids.push(k); return k; };
const stop = () => { for (const k of kids) k.kill(); rmSync(DIR, { recursive: true, force: true }); };

let failed = 0;
const check = (name, ok, detail = "") => { console.log(`  ${ok ? "✓" : "✗"} ${name}${ok || !detail ? "" : `：${detail}`}`); if (!ok) failed++; };
const count = (xs, f) => xs.filter(f).length;

async function waitFor(url) {
  for (let i = 0; i < 100; i++) {
    try { await fetch(url); return; } catch { await new Promise(r => setTimeout(r, 200)); }
  }
  throw new Error(`伺服器沒起來：${url}`);
}

const paste = ip => fetch(`${BASE}/api/paste-itinerary`, {
  method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip },
  body: JSON.stringify({ text: "Day 1 維也納 美泉宮 美景宮" }),
}).then(r => r.json());
const remaining = ip => fetch(`${BASE}/api/paste-itinerary`, { headers: { "x-forwarded-for": ip } }).then(r => r.json()).then(j => j.remaining);
const login = (ip, password) => fetch(`${BASE}/api/admin`, {
  method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify({ password }),
});

try {
  setMock({});
  start("node", [join(HERE, "fake-upstash.cjs")], { FAKE_UPSTASH_PORT: String(KV_PORT) });
  const server = start("node", [join(ROOT, "node_modules/next/dist/bin/next"), "start", "-p", String(PORT)], {
    NODE_OPTIONS: `--require ${join(HERE, "mock-fetch.cjs")}`, API_TEST_DIR: DIR,
    UPSTASH_REDIS_REST_URL: `http://127.0.0.1:${KV_PORT}`, UPSTASH_REDIS_REST_TOKEN: "api-test",
    ANTHROPIC_API_KEY: "api-test", GOOGLE_MAPS_API_KEY: "api-test", ADMIN_PASSWORD: PASSWORD,
    PASTE_DAILY_SITE_LIMIT: "3", GEMINI_API_KEY: "", CRON_SECRET: "api-test-cron",
  });
  let log = ""; server.stdout.on("data", d => (log += d)); server.stderr.on("data", d => (log += d));
  await waitFor(`${BASE}/terms`).catch(e => { console.error(log); throw e; });

  console.log("\n每一頁都帶安全標頭");
  {
    const r = await fetch(`${BASE}/`); const h = r.headers; const html = await r.text();
    check("不讓瀏覽器猜檔案類型、不能被別的網站包在框架裡", h.get("x-content-type-options") === "nosniff" && h.get("x-frame-options") === "DENY" && (h.get("content-security-policy") ?? "").includes("frame-ancestors 'none'"));
    check("連到外站只帶網域；不透露用哪個框架", h.get("referrer-policy") === "strict-origin-when-cross-origin" && !h.has("x-powered-by"));
    check("完整 CSP 在只回報模式", (h.get("content-security-policy-report-only") ?? "").includes("default-src 'self'"));
    check("網頁語系標成繁體中文", html.includes('<html lang="zh-Hant"'));
  }

  console.log("\n亂打的網址不會讓伺服器出錯");
  {
    check("排隊狀態的 q 不是 JSON：照常回 200", (await fetch(`${BASE}/api/background?q=%7Bnot-json`)).status === 200);
    check("舊的 /api/search 已經拿掉", (await fetch(`${BASE}/api/search?q=x`)).status === 404);
    check("排程入口沒帶密鑰進不去", (await fetch(`${BASE}/api/cron/pass-monitor`)).status === 401);
    const anon = await fetch(`${BASE}/api/admin`).then(r => r.json());
    check("管理資料沒登入看不到（只回 admin: false，沒有任何數字）", anon.admin === false && Object.keys(anon).length === 1, JSON.stringify(Object.keys(anon)));
  }

  console.log("\n讀行程：同時送很多份也不會超過全站每天上限（3 份）");
  {
    await reset();
    const rs = await Promise.all(Array.from({ length: 30 }, () => paste("198.51.100.7")));
    check("同一個人同時送 30 份，只有 3 份讀成功，其餘都擋下", count(rs, r => r.status === "ok") === 3 && count(rs, r => r.status === "limit") === 27, JSON.stringify(rs.map(r => r.status)));
    check("AI 只被叫 3 次（被擋的不花錢）", calls("api.anthropic.com") === 3, String(calls("api.anthropic.com")));
    check("用完後別人看到剩 0 次", (await remaining("198.51.100.8")) === 0);
  }

  console.log("\n讀行程：AI 出錯不算次數");
  {
    await reset(); setMock({ aiFail: true });
    const rs = [await paste("198.51.100.9"), await paste("198.51.100.9")];
    check("回「這次不算次數」的錯誤訊息", rs.every(r => r.status === "error" && r.message.includes("不算次數")), JSON.stringify(rs));
    check("出錯兩次後，剩餘次數還是 3", (await remaining("198.51.100.9")) === 3);
    setMock({});
  }

  console.log("\n讀行程：一直失敗也有上限（全站每天 15 次嘗試）");
  {
    await reset(); setMock({ aiFail: true, aiDelayMs: 50 });
    // 一次一個送：同時送的話，還沒退回的次數會先把後面的擋掉，看不出嘗試次數的上限
    const rs = [];
    for (let i = 0; i < 20; i++) rs.push(await paste(`198.51.100.${100 + i}`));
    check("20 個人輪流送、AI 每次都出錯：只有 15 次交給 AI，後 5 次直接擋下", rs.slice(0, 15).every(r => r.status === "error") && rs.slice(15).every(r => r.status === "limit" && r.which === "site"), JSON.stringify(rs.map(r => r.status)));
    check("AI 只被叫 15 次", calls("api.anthropic.com") === 15, String(calls("api.anthropic.com")));
    setMock({});
    check("AI 恢復後，今天也不能再試（嘗試次數不退）", (await paste("198.51.100.99")).status === "limit");
  }

  console.log("\n埋點入口：灌很多筆也照常回應");
  {
    await reset();
    const rs = await Promise.all(Array.from({ length: 50 }, () => fetch(`${BASE}/api/track`, { method: "POST", headers: { "x-forwarded-for": "198.51.100.50" }, body: "step:home" }).then(r => r.status)));
    check("每一筆都回 204（超過上限只是不記，畫面不受影響）", rs.every(x => x === 204), JSON.stringify(rs));
  }

  console.log("\n管理者登入：同時猜很多次也只有 10 次有效");
  {
    await reset();
    const rs = await Promise.all(Array.from({ length: 60 }, (_, i) => login("198.51.100.20", `wrong-${i}`).then(r => r.status)));
    check("同時猜 60 次：10 次回密碼錯、50 次回試太多次", count(rs, s => s === 401) === 10 && count(rs, s => s === 429) === 50, JSON.stringify(rs));
    check("被擋住後，對的密碼也不收（不然等於沒擋）", (await login("198.51.100.20", PASSWORD)).status === 429);
    const ok = await login("198.51.100.21", PASSWORD);
    check("別的 IP 用對的密碼照常登入，拿到只有伺服器讀得到的記號", ok.status === 200 && (ok.headers.get("set-cookie") ?? "").includes("HttpOnly"));
    // 一次一個：同時送的話，還沒還回去的次數會暫時疊上去，那不是這題要看的
    const again = [];
    for (let i = 0; i < 12; i++) again.push((await login("198.51.100.21", PASSWORD)).status);
    check("密碼對的不算次數：連登 12 次都成功", again.every(s => s === 200), JSON.stringify(again));
  }
} catch (e) {
  console.error(e); failed++;
} finally {
  stop();
}
console.log(failed ? `\n${failed} 項沒過` : "\n全部通過");
process.exit(failed ? 1 : 0);
