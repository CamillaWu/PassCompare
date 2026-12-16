import { request as httpRequest, type IncomingMessage } from "node:http";
import { request as httpsRequest } from "node:https";
import { lookup as dnsLookup, type LookupAddress } from "node:dns";
import { BlockList, isIP } from "node:net";
import { createGunzip, createInflate, createInflateRaw, createBrotliDecompress } from "node:zlib";
import { PassThrough, type Readable } from "node:stream";
import { getStore, today } from "./limits";

/**
 * 抓外部網頁的唯一入口（看板資安第 4 條 SSRF，2026-12-09）。
 *
 * SSRF 是什麼：網址不是我們寫死的（AI 搜尋到的、頁面上的連結、轉址後落點），壞人可以讓它指向
 * 我們自己伺服器才連得到的地方（127.0.0.1、內網、雲端主機的 169.254.169.254 金鑰服務），
 * 程式就替壞人去抓、甚至把內容交給 AI 讀出來。背景抓網頁上線前一定要擋。
 *
 * 這支做四件事，缺一不可：
 *  1. 擋內部位址：連線「當下」檢查對方 IP（不是先查一次再連），擋 DNS 換位址（rebinding）的手法；
 *     一個網域有多個 IP 時，任何一個是內部就整個不抓
 *  2. 轉址自己跟：每一跳都重新檢查，最多 5 跳。fetch 的自動轉址會把公開網址轉進內網，不能用
 *  3. 大小與時間上限：邊讀邊數，超過就中斷（解壓縮後的大小也算，防壓縮炸彈）；整次（含轉址）共用一個時限
 *  4. 全站每天總次數：伺服器上的背景抓取一定要算，Upstash 沒設定的正式網站直接不抓（跟貼上行程同一個原則：上限不能默默失效）
 *
 * 只收 http、https，只收預設連接埠（80、443）：官網、售票平台不會用怪的連接埠，內部服務常用（例 6379 Redis、8080）。
 */

export const SAFE_FETCH_DEFAULTS = {
  /** 5MB：跟原本 region-pages 的「檔案太大，不檢查」一致；PDF 條款通常 1～3MB */
  maxBytes: 5_000_000,
  timeoutMs: 20_000,
  maxRedirects: 5,
};

/**
 * 全站每天最多抓幾頁（背景抓取用）。要調整改 Vercel 環境變數 FETCH_DAILY_SITE_LIMIT。
 * 預設 300：一個地區找票約 100～300 頁（② 加條款頁），一天最多跑一個地區；之後看實際用量再調。
 */
export const fetchSiteLimit = () => Number(process.env.FETCH_DAILY_SITE_LIMIT ?? 300);

// ---------- 1. 哪些位址算內部 ----------

/**
 * 不能連的位址（IANA 特殊用途位址表）。用 Node 內建的 BlockList，不自己寫字串比對：
 * 原本 region-pages 的 /^(127\.|10\.|…)/ 漏了 100.64/10、IPv4 映射的 IPv6（::ffff:127.0.0.1）、0.0.0.0/8 以外的寫法等
 */
const blocked = new BlockList();
for (const [net, prefix] of [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16],
  ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16],
  ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4],
] as const) blocked.addSubnet(net, prefix, "ipv4");
for (const [net, prefix] of [
  ["::", 128], ["::1", 128], ["64:ff9b::", 96], ["64:ff9b:1::", 48], ["100::", 64], ["2001::", 23], ["2001:db8::", 32],
  ["2002::", 16], ["fc00::", 7], ["fe80::", 10], ["fec0::", 10], ["ff00::", 8],
] as const) blocked.addSubnet(net, prefix, "ipv6");

/** IP 是不是內部／保留位址。IPv4 映射的 IPv6（::ffff:a.b.c.d）拆出 IPv4 再判斷 */
export function isPrivateIp(ip: string): boolean {
  const mapped = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (mapped) return isPrivateIp(mapped[1]);
  const v = isIP(ip);
  if (v === 4) return blocked.check(ip, "ipv4");
  if (v === 6) return blocked.check(ip, "ipv6") || /^::ffff:/i.test(ip);
  return true; // 不是 IP 格式就當內部，寧可不抓
}

export type UrlCheck = { ok: true; url: URL } | { ok: false; reason: string };

/** 只看網址本身（不查 DNS）：協定、帳密、連接埠、直接寫 IP 的內部位址 */
export function checkUrlShape(raw: string): UrlCheck {
  let url: URL;
  try { url = new URL(raw); } catch { return { ok: false, reason: "網址格式錯誤" }; }
  if (url.protocol !== "http:" && url.protocol !== "https:") return { ok: false, reason: `不收 ${url.protocol} 網址` };
  // 帶帳密的網址（http://user:pass@host）正常網站不會用，常見於騙過檢查的寫法
  if (url.username || url.password) return { ok: false, reason: "網址帶帳號密碼" };
  if (url.port && url.port !== (url.protocol === "https:" ? "443" : "80")) return { ok: false, reason: `不收非預設連接埠 ${url.port}` };
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (!host) return { ok: false, reason: "沒有網域" };
  if (isIP(host) && isPrivateIp(host)) return { ok: false, reason: "內部位址" };
  // localhost 之類不用查 DNS 就知道是自己
  if (/^(localhost|.*\.localhost|.*\.local|.*\.internal)$/i.test(host)) return { ok: false, reason: "內部位址" };
  return { ok: true, url };
}

/** 查 DNS：所有 IP 都是公開的才算公開。給還沒換成 safeFetch 的地方（例：交給 Chrome 前）先擋一次 */
export async function isPublicUrl(raw: string): Promise<boolean> {
  const c = checkUrlShape(raw);
  if (!c.ok) return false;
  const host = c.url.hostname.replace(/^\[|\]$/g, "");
  if (isIP(host)) return true;
  try {
    const addrs = await new Promise<LookupAddress[]>((res, rej) => dnsLookup(host, { all: true }, (e, a) => e ? rej(e) : res(a)));
    return addrs.length > 0 && !addrs.some(a => isPrivateIp(a.address));
  } catch { return false; }
}

/**
 * 連線當下用的 DNS 查詢：查到任何內部 IP 就讓連線失敗。
 * 為什麼放在這裡而不是先查再連：先查再連之間，對方的 DNS 可以改回 127.0.0.1（rebinding），真正連的才是要檢查的那個
 */
export class PrivateAddressError extends Error { constructor(public host: string) { super(`內部位址：${host}`); } }
type LookupCb = (err: Error | null, address?: string | LookupAddress[], family?: number) => void;
type LookupOpts = { all?: boolean; family?: number; hints?: number };
export const guardedLookup = ((host: string, options: LookupOpts | LookupCb, cb?: LookupCb) => {
  const callback = (typeof options === "function" ? options : cb) as LookupCb;
  const opts: LookupOpts = typeof options === "object" && options ? options : {};
  dnsLookup(host, { ...opts, all: true }, (err, addrs: LookupAddress[]) => {
    if (err) return callback(err);
    if (!addrs.length || addrs.some(a => isPrivateIp(a.address))) return callback(new PrivateAddressError(host));
    if (opts.all) return callback(null, addrs);
    callback(null, addrs[0].address, addrs[0].family);
  });
}) as unknown as typeof dnsLookup;

// ---------- 4. 全站每天總次數 ----------

const fetchKey = (day = today()) => `fetch:${day}:all`;

/**
 * 先記再抓（同 gsearchTake）：記完超過上限就不抓。沒有儲存（正式網站沒設 Upstash）＝不能抓。
 * 回傳 "ok" | "used_up" | "unavailable"，畫面或報告可以分得出原因
 */
export async function takeFetchBudget(): Promise<"ok" | "used_up" | "unavailable"> {
  const store = getStore();
  if (!store) return "unavailable";
  try { return (await store.incr(fetchKey())) <= fetchSiteLimit() ? "ok" : "used_up"; } catch { return "unavailable"; }
}

/** 今天全站還能抓幾頁（管理頁顯示用） */
export async function fetchRemaining(): Promise<number | null> {
  const store = getStore();
  if (!store) return null;
  return Math.max(0, fetchSiteLimit() - (await store.get(fetchKey())));
}

// ---------- 主程式 ----------

export interface SafeFetchOptions {
  headers?: Record<string, string>;
  maxBytes?: number;
  timeoutMs?: number;
  maxRedirects?: number;
  /** false＝不跟轉址，回傳 3xx 本身（拿 Location 用，例：解開 Google 搜尋的轉址連結） */
  followRedirects?: boolean;
  /**
   * 要不要算進全站每天總次數。預設要（伺服器上的背景抓取一定要算）。
   * 只有 Camilla 在自己電腦跑的評測腳本傳 false：那不是網站使用者觸發的，次數由跑之前的報價控管
   */
  countToSiteLimit?: boolean;
}

export interface SafeResponse {
  ok: boolean;
  status: number;
  /** 最後落點（跟過轉址之後） */
  url: string;
  headers: Record<string, string>;
  body: Buffer;
  text(): string;
}

/** 擋下來的原因：呼叫端照這個寫進報告，不要當成「頁面不存在」 */
export class SafeFetchError extends Error {
  constructor(public kind: "blocked_address" | "too_large" | "timeout" | "too_many_redirects" | "site_limit" | "network", message: string) { super(message); }
}

/**
 * 「deflate」有兩種寫法：照規格是 zlib 包裝（開頭 0x78…），但不少伺服器（例 praguevisitorpass.eu，2026-12-16 每天比對官方頁抓到）
 * 直接送沒包裝的 raw deflate，用 createInflate 會報「incorrect header check」。看第一段的兩個位元組決定用哪個
 */
export function inflateEither(res: Readable): Readable {
  const out = new PassThrough();
  let started = false;
  res.once("data", (first: Buffer) => {
    started = true;
    const zlibHeader = first.length >= 2 && (first[0] & 0x0f) === 8 && ((first[0] << 8) | first[1]) % 31 === 0;
    const z = zlibHeader ? createInflate() : createInflateRaw();
    z.on("error", e => out.destroy(e));
    z.pipe(out);
    z.write(first);
    res.pipe(z);
  });
  res.on("error", e => out.destroy(e));
  // 空的回應不會有 data：直接結束，不然會一直等到逾時
  res.once("end", () => { if (!started) out.end(); });
  return out;
}

function decode(res: IncomingMessage): Readable {
  const enc = String(res.headers["content-encoding"] ?? "").toLowerCase();
  if (enc === "gzip" || enc === "x-gzip") return res.pipe(createGunzip());
  if (enc === "deflate") return inflateEither(res);
  if (enc === "br") return res.pipe(createBrotliDecompress());
  return res;
}

function once(url: URL, headers: Record<string, string>, maxBytes: number, signal: AbortSignal): Promise<{ status: number; headers: Record<string, string>; body: Buffer }> {
  return new Promise((resolve, reject) => {
    const req = (url.protocol === "https:" ? httpsRequest : httpRequest)(url, {
      method: "GET",
      headers: { "Accept-Encoding": "gzip, deflate, br", ...headers },
      lookup: guardedLookup,
      signal,
    }, res => {
      const flat: Record<string, string> = {};
      for (const [k, v] of Object.entries(res.headers)) if (v !== undefined) flat[k] = Array.isArray(v) ? v.join(", ") : v;
      const status = res.statusCode ?? 0;
      // 轉址不讀內容，省時間也避免對方用很大的轉址頁拖住
      if (status >= 300 && status < 400) { res.resume(); return resolve({ status, headers: flat, body: Buffer.alloc(0) }); }
      // 對方先說了大小、而且超過，就不讀
      if (Number(flat["content-length"] ?? 0) > maxBytes) { req.destroy(); return reject(new SafeFetchError("too_large", `超過 ${maxBytes} bytes`)); }
      const chunks: Buffer[] = [];
      let size = 0;
      const stream = decode(res);
      stream.on("data", (c: Buffer) => {
        size += c.length;
        // 邊讀邊數：對方可以不說大小或說謊，壓縮過的也可能解開變很大
        if (size > maxBytes) { req.destroy(); stream.destroy(); reject(new SafeFetchError("too_large", `超過 ${maxBytes} bytes`)); return; }
        chunks.push(c);
      });
      stream.on("end", () => resolve({ status, headers: flat, body: Buffer.concat(chunks) }));
      stream.on("error", e => reject(e));
    });
    req.on("error", e => reject(e));
    req.end();
  });
}

/** 安全地抓一個外部網址。被擋、太大、逾時、超過全站次數都丟 SafeFetchError */
export async function safeFetch(raw: string, opts: SafeFetchOptions = {}): Promise<SafeResponse> {
  const maxBytes = opts.maxBytes ?? SAFE_FETCH_DEFAULTS.maxBytes;
  const maxRedirects = opts.maxRedirects ?? SAFE_FETCH_DEFAULTS.maxRedirects;
  const signal = AbortSignal.timeout(opts.timeoutMs ?? SAFE_FETCH_DEFAULTS.timeoutMs);

  if (opts.countToSiteLimit !== false) {
    const b = await takeFetchBudget();
    if (b !== "ok") throw new SafeFetchError("site_limit", b === "used_up" ? "今天全站抓網頁的次數用完了" : "記次數的服務沒設定或連不上，不抓");
  }

  let current = raw;
  for (let hop = 0; ; hop++) {
    const c = checkUrlShape(current);
    if (!c.ok) throw new SafeFetchError("blocked_address", `${c.reason}：${current}`);
    let r;
    try {
      r = await once(c.url, opts.headers ?? {}, maxBytes, signal);
    } catch (e: unknown) {
      if (e instanceof SafeFetchError) throw e;
      if (e instanceof PrivateAddressError || (e as { cause?: unknown })?.cause instanceof PrivateAddressError) throw new SafeFetchError("blocked_address", `內部位址：${c.url.hostname}`);
      if (signal.aborted) throw new SafeFetchError("timeout", "逾時");
      throw new SafeFetchError("network", String((e as Error)?.message ?? e).slice(0, 120));
    }
    const location = r.headers["location"];
    if (r.status >= 300 && r.status < 400 && location && opts.followRedirects !== false) {
      if (hop >= maxRedirects) throw new SafeFetchError("too_many_redirects", `轉址超過 ${maxRedirects} 次`);
      // 下一跳一樣要過 checkUrlShape 與連線當下的 IP 檢查：公開網址轉進內網是最常見的繞法
      current = new URL(location, c.url).toString();
      continue;
    }
    const body = r.body;
    return {
      ok: r.status >= 200 && r.status < 300, status: r.status, url: c.url.toString(), headers: r.headers, body,
      text: () => body.toString("utf8"),
    };
  }
}
