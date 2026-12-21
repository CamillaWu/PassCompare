#!/usr/bin/env node
/**
 * 部署後冒煙測試（smoke test）：npm run smoke -- <網址>
 *
 * 為什麼有這支：上線檢查清單「每次部署」那四項，以前是 Camilla 每次手動點。
 * 每次都一樣的檢查最容易漏，2026-12-22 她選甲：改成程式自動跑，她只看通過或沒過。
 *
 * 刻意只打「網站自己的 API」，不開瀏覽器：Mac 不用另外裝 Playwright，一個指令就能跑。
 * 代價是看不到畫面長相，所以改到畫面時照樣要用眼睛看（CLAUDE.md 規則 5）。
 *
 * 花費：每跑一次打 1 次 Google 自動建議（沒選地點的那種算 Autocomplete Essentials，每月 10,000 次免費）。
 * 不測日本路線：那會用掉 NAVITIME（整個月只有 500 次），改到日本路線時才手動試。
 * 不重試：Google 算配額，失敗就照實報（外部服務重試原則，2026-12-10）。
 */
import { randomUUID } from "node:crypto";

const base = (process.argv[2] ?? "https://passcompare.vercel.app").replace(/\/+$/, "");
const TIMEOUT_MS = 20_000;
const results = [];

async function get(path, init) {
  return fetch(base + path, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS), redirect: "follow" });
}

async function check(name, fn) {
  try {
    const why = await fn();
    results.push({ name, ok: !why, why });
  } catch (e) {
    results.push({ name, ok: false, why: e?.name === "TimeoutError" ? `超過 ${TIMEOUT_MS / 1000} 秒沒回應` : String(e?.message ?? e) });
  }
}

/** 預覽網址開了 Vercel 登入保護時，所有請求都會被擋：先講清楚，免得誤以為網站壞了 */
function protectedHint(res) {
  return res.status === 401 || res.status === 403 ? `HTTP ${res.status}：這個網址有 Vercel 登入保護，改用正式網址，或在 Vercel 關掉預覽保護再跑` : null;
}

console.log(`冒煙測試：${base}\n`);

await check("首頁打得開", async () => {
  const res = await get("/");
  return protectedHint(res) ?? (res.ok ? null : `HTTP ${res.status}`);
});

await check("搜尋框打「函館」有建議，而且沒有降級", async () => {
  const res = await get("/api/places/autocomplete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ input: "函館", sessionToken: randomUUID() }),
  });
  const hint = protectedHint(res);
  if (hint) return hint;
  const json = await res.json().catch(() => ({}));
  // degraded＝配額用完或每人上限到了，畫面上方會出現降級提示；error 多半是金鑰沒設或權限沒勾
  if (json.degraded) return `出現降級：${typeof json.degraded === "string" ? json.degraded : JSON.stringify(json.degraded)}`;
  if (json.error) return `Google 回錯誤：${json.error}（看上線檢查清單第二節 GOOGLE_MAPS_API_KEY）`;
  return Array.isArray(json.suggestions) && json.suggestions.length > 0 ? null : "沒有任何建議";
});

await check("範例行程頁打得開", async () => {
  const res = await get("/search?sample=hokkaido8");
  return protectedHint(res) ?? (res.ok ? null : `HTTP ${res.status}`);
});

await check("匯率拿得到（比價結果要換台幣）", async () => {
  const res = await get("/api/fx");
  const json = await res.json().catch(() => ({}));
  return json.rates ? null : "沒有匯率：央行與備援都連不上，比價結果只會顯示外幣";
});

await check("顯示「今天還能讀 N 次」（Upstash 有設好）", async () => {
  const res = await get("/api/paste-itinerary");
  const json = await res.json().catch(() => ({}));
  return typeof json.remaining === "number" ? null : "拿不到剩餘次數：Upstash（KV_REST_API_URL／TOKEN）沒設好";
});

for (const r of results) console.log(`${r.ok ? "✅" : "❌"} ${r.name}${r.ok ? "" : `\n   → ${r.why}`}`);
const failed = results.filter((r) => !r.ok).length;
console.log(failed ? `\n${failed} 項沒過` : "\n全部通過");
process.exit(failed ? 1 : 0);
