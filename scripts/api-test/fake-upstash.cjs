/**
 * API 整合測試用：假的 Upstash REST（只聽本機）。
 *
 * 為什麼每個請求故意慢 30 毫秒：真的 Upstash 隔著網路，「先查、再記」中間有空檔，
 * 同時送很多個請求才會全部通過。用記憶體版（沒有延遲）測不出這種錯，2027-01 總體檢就是這樣才抓到。
 * POST /reset 清空，測試每一段開頭呼叫。
 */
const http = require("http");
let kv = new Map(), h = new Map(), z = new Map();
const run = c => {
  const [op, k, ...a] = c;
  switch (String(op).toUpperCase()) {
    case "GET": return kv.get(k) ?? null;
    case "SET": kv.set(k, a[0]); return "OK";
    case "INCR": kv.set(k, Number(kv.get(k) ?? 0) + 1); return kv.get(k);
    case "DECR": kv.set(k, Number(kv.get(k) ?? 0) - 1); return kv.get(k);
    case "EXPIRE": return 1;
    case "HINCRBY": { const o = h.get(k) ?? {}; o[a[0]] = Number(o[a[0]] ?? 0) + Number(a[1]); h.set(k, o); return o[a[0]]; }
    case "HSET": { const o = h.get(k) ?? {}; for (let i = 0; i + 1 < a.length; i += 2) o[a[i]] = a[i + 1]; h.set(k, o); return 1; }
    case "HGETALL": return Object.entries(h.get(k) ?? {}).flat().map(String);
    case "HEXISTS": return (h.get(k) ?? {})[a[0]] !== undefined ? 1 : 0;
    case "HLEN": return Object.keys(h.get(k) ?? {}).length;
    case "ZADD": z.set(k, [...(z.get(k) ?? []), { s: Number(a[0]), m: a[1] }]); return 1;
    case "ZREMRANGEBYSCORE": return 0;
    case "ZREVRANGEBYSCORE": return (z.get(k) ?? []).sort((x, y) => y.s - x.s).slice(0, Number(a[a.length - 1])).map(x => x.m);
    default: return null;
  }
};
http.createServer((req, res) => {
  let b = "";
  req.on("data", d => (b += d));
  req.on("end", () => {
    if (req.url === "/reset") { kv = new Map(); h = new Map(); z = new Map(); res.end("ok"); return; }
    setTimeout(() => {
      let out = [];
      try { out = JSON.parse(b).map(c => ({ result: run(c) })); } catch { /* 格式不對就回空 */ }
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify(out));
    }, 30);
  });
}).listen(Number(process.env.FAKE_UPSTASH_PORT), "127.0.0.1");
