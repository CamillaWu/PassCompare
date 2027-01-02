/**
 * API 整合測試用：在伺服器啟動前載入（node --require），把所有「對外」的連線攔下來。
 *
 * 為什麼：測的是我們自己的 API（次數上限、退次數、登入），不是 AI 或 Google。
 * 攔下來就不用金鑰、不花錢、不吃配額，CI 上也能跑；順便數每個外部服務被叫了幾次，
 * 「上限擋住了」要看的正是這個數字。只放行本機（假的 Upstash）。
 * 行為由 API_TEST_DIR/mock.json 決定（每次請求都重讀，測試中途可以改）。
 */
const fs = require("fs");
const path = require("path");
const DIR = process.env.API_TEST_DIR;
const real = globalThis.fetch;
const cfg = () => { try { return JSON.parse(fs.readFileSync(path.join(DIR, "mock.json"), "utf8")); } catch { return {}; } };
const sleep = (ms, signal) => new Promise((res, rej) => {
  const t = setTimeout(res, ms);
  signal?.addEventListener("abort", () => { clearTimeout(t); rej(signal.reason ?? new Error("aborted")); });
});
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

globalThis.fetch = async (input, init = {}) => {
  const url = typeof input === "string" ? input : input.url ?? String(input);
  const host = new URL(url).hostname;
  if (host === "localhost" || host === "127.0.0.1") return real(input, init);
  const c = cfg();
  fs.appendFileSync(path.join(DIR, "calls.log"), `${host}\n`);
  const signal = init.signal ?? input.signal;
  if (host === "api.anthropic.com") {
    await sleep(c.aiDelayMs ?? 300, signal);
    if (c.aiFail) return json({ type: "error", error: { type: "overloaded_error", message: "test" } }, 529);
    const items = Array.from({ length: c.items ?? 2 }, (_, i) => ({ text: `景點${i}`, searchName: `Place ${i}`, type: "attraction" }));
    return json({
      id: "msg_test", type: "message", role: "assistant", model: "claude-sonnet-5-5", stop_reason: "end_turn",
      content: [{ type: "text", text: JSON.stringify({ days: [{ day: 1, city: "Vienna", items }] }) }],
      usage: { input_tokens: 100, output_tokens: 100 },
    });
  }
  if (host === "places.googleapis.com") {
    await sleep(c.placeDelayMs ?? 20, signal);
    return json({ places: [{ id: "p" + Math.random(), displayName: { text: "Stephansdom" }, location: { latitude: 48.2085, longitude: 16.3731 }, primaryType: "tourist_attraction", types: ["tourist_attraction"] }] });
  }
  // 其他外部服務一律當成連不上：測試不該碰到它們
  return new Response("blocked by api-test", { status: 599 });
};
