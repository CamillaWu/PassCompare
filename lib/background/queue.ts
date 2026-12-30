import { getStore, today, type Store } from "../limits";

/**
 * 冷門地區的排隊（UJM B 站「背景讀取與進度」，2026-12-16 Camilla 選乙：排隊、每天固定讀，不當場讀）。
 *
 * 為什麼不當場讀：實測一區（找票＋讀條款兩次＋核對）約 US$20～30、十幾分鐘以上，是 11 月原估的 10 倍以上；
 * 當場讀的話全站一天只能讀 1 區，額度幾天就用完。所以使用者查到冷門地區時只「記下有人要」（不花錢），
 * 每天固定時間讀排最前面的地區，讀好放在程式外（Upstash），不經合併 main 就上線。
 *
 * 這裡只存：地區名（畫面顯示的城市名）、Google 地點 ID（條款允許長期存，讀的時候用它重查位置）、
 * 誰先要、幾個人要、最早的出發日。不存座標（Google 條款不准存），不存 IP。
 *
 * 兩層上限：每人每天最多讓 5 個新地區排進來（規則 2.16，數字在 daily-limit.ts）；
 * 全站排隊最多 QUEUE_MAX 個地區。地區名有長度限制。
 */

export const QUEUE_KEY = "bg:queue";
/** 排隊中的地區最多幾個：超過就不收新的（舊的照排）。排隊不花錢，這是擋亂送名字塞爆 Upstash */
export const QUEUE_MAX = 200;
/**
 * 一次請求最多處理幾個地區，多的不理。以前是 5、超過整個請求被退回，一份行程有 6 個冷門地區時連前 5 個都排不進去；
 * 每人每天 5 個由規則 2.16 擋，這裡只防有人一次送幾千個
 */
export const PER_REQUEST_MAX = 20;
/** 地區名最長幾個字（城市名，例：清邁、Kanazawa） */
export const NAME_MAX = 40;

export type QueueStatus = "queued" | "reading" | "done" | "failed";

export interface QueueEntry {
  name: string;
  status: QueueStatus;
  /** 第一次有人要的時間（ISO） */
  firstAt: string;
  /** 幾次有人要（同一個瀏覽器同一份行程只算一次，畫面那邊擋） */
  count: number;
  /** 要這區的行程裡，最早的出發日（YYYY-MM-DD）；沒填出發日的不算 */
  startDate?: string;
  /** Google 地點 ID，最多 3 個：讀的時候用來確認是哪個城市（同名城市很多） */
  placeIds: string[];
  /** 管理者按了插隊 */
  boost?: boolean;
  /**
   * Camilla 在 /admin 按了「讀這區」的時間（2026-12-16 她改決定：先不自動，每區等她同意才讀）。
   * 沒同意的只排隊，不會被讀
   */
  approvedAt?: string;
  /** 讀好或失敗的時間 */
  doneAt?: string;
  /** 讀好了幾張通票 */
  passCount?: number;
  /** 失敗的原因（給使用者看的一句話）＋下次重試日 */
  failReason?: string;
  retryOn?: string;
}

/** 畫面要的：這區現在怎樣、排第幾、預計哪天好 */
export interface RegionStatus {
  name: string;
  /** full＝隊伍滿了；limit＝這個人今天的新地區名額用完了（規則 2.16） */
  status: QueueStatus | "unavailable" | "full" | "limit";
  /** 排第幾（1 起算）；只有 queued 有 */
  position?: number;
  doneAt?: string;
  passCount?: number;
  failReason?: string;
  retryOn?: string;
  /** 讀好的資料包叫什麼名字：地點離那份資料包的城市中心 30 公里內就用它，不看城市名寫法（Google 回 Kanazawa、讀取程式存金澤，名字對不上，2026-12-16 Camilla 選乙：用座標認） */
  packName?: string;
}

/** 地區名整理：去頭尾空白、把連續空白變一個。比對同一區用整理後的名字 */
export function cleanName(name: string): string | null {
  const n = name.replace(/\s+/g, " ").trim();
  // 控制字元、角括號不收（名字會原樣顯示在 /admin，雖然 React 會跳脫，還是先擋掉明顯不是城市名的）
  if (!n || n.length > NAME_MAX || /[\u0000-\u001f<>]/.test(n)) return null;
  return n;
}

/**
 * 排隊順序：已同意的先、再來管理者插隊的；再來出發日近的先（快出發的人最需要）；沒出發日的排在有的後面；
 * 一樣的話要的人多的先；再一樣就先來的先。只排 queued 的。
 */
export function rankQueue(entries: QueueEntry[]): QueueEntry[] {
  return entries.filter(e => e.status === "queued").sort((a, b) =>
    Number(!!b.approvedAt) - Number(!!a.approvedAt)
    || Number(!!b.boost) - Number(!!a.boost)
    || (a.startDate ?? "9999").localeCompare(b.startDate ?? "9999")
    || b.count - a.count
    || a.firstAt.localeCompare(b.firstAt));
}

/** 日期加幾天（台灣日期字串進、字串出） */
export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** 一區的狀態（給畫面）。ranked 是 rankQueue 的結果 */
/**
 * 不給「預計哪天好」：2026-12-16 Camilla 改成每區等她同意才讀，沒有固定讀的節奏，寫日期會說到做不到
 */
export function statusOf(entry: QueueEntry | undefined, name: string, ranked: QueueEntry[]): RegionStatus {
  if (!entry) return { name, status: "unavailable" };
  if (entry.status === "queued") {
    const position = ranked.findIndex(e => e.name === entry.name) + 1;
    return { name, status: "queued", position };
  }
  if (entry.status === "reading") return { name, status: "reading" };
  if (entry.status === "done") return { name, status: "done", doneAt: entry.doneAt, passCount: entry.passCount };
  return { name, status: "failed", failReason: entry.failReason, retryOn: entry.retryOn };
}

/** lat／lng 只用來找「已經讀好的哪份資料包在附近」，不存進排隊（Google 條款：只存地點 ID，不存座標） */
export interface EnqueueInput { name: string; startDate?: string; placeId?: string; lat?: number; lng?: number }

// ---------- 用座標認城市（2026-12-16 Camilla 選乙） ----------

/** 資料包的城市中心：<資料包名> → {lat,lng}。中心是我們自己讀資料時給的（不是 Google 的座標），可以存 */
export const GEO_KEY = "bg:geo";
/** 地點離城市中心多遠算同一個地區：跟 lib/regions 的 REGION_RADIUS_KM（30 公里）同一個理由 */
export const PACK_RADIUS_M = 30_000;
type LatLng = { lat: number; lng: number };

/** 離這個地點最近、而且在 30 公里內的資料包名；沒有就 null（純函式，驗收題測） */
export function nearestPack(geo: Record<string, LatLng>, at: LatLng, radiusM = PACK_RADIUS_M): string | null {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dist = (a: LatLng, b: LatLng) => {
    const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
    return 2 * 6371000 * Math.asin(Math.sqrt(h));
  };
  let best: { name: string; d: number } | null = null;
  for (const [name, c] of Object.entries(geo)) {
    if (!Number.isFinite(c?.lat) || !Number.isFinite(c?.lng)) continue;
    const d = dist(at, c);
    if (d <= radiusM && (!best || d < best.d)) best = { name, d };
  }
  return best?.name ?? null;
}

async function readGeo(store: Store): Promise<Record<string, LatLng>> {
  const out: Record<string, LatLng> = {};
  for (const [k, v] of Object.entries(await store.hgetallText(GEO_KEY))) {
    try { out[k] = JSON.parse(v) as LatLng; } catch { /* 壞掉的一筆跳過 */ }
  }
  return out;
}

const validAt = (r: { lat?: number; lng?: number }): LatLng | null =>
  typeof r.lat === "number" && typeof r.lng === "number" && Math.abs(r.lat) <= 90 && Math.abs(r.lng) <= 180 ? { lat: r.lat, lng: r.lng } : null;

/**
 * 把新要求併進排隊（純函式，方便驗收測）：已經有的加一次人數、更新最早出發日與地點 ID；沒有的新增。
 * 失敗過的不在這裡重排（等 retryOn 那天排程自己重試），讀好的也不重排（重讀規則見 PRD 4.2：超過 30 天才重讀，之後做）
 */
export function mergeRequest(existing: QueueEntry | undefined, req: EnqueueInput, now = new Date()): QueueEntry {
  const date = req.startDate && /^\d{4}-\d{2}-\d{2}$/.test(req.startDate) ? req.startDate : undefined;
  const pid = req.placeId && /^[A-Za-z0-9_-]{10,300}$/.test(req.placeId) ? req.placeId : undefined;
  if (!existing) {
    return { name: req.name, status: "queued", firstAt: now.toISOString(), count: 1, placeIds: pid ? [pid] : [], ...(date ? { startDate: date } : {}) };
  }
  const placeIds = pid && !existing.placeIds.includes(pid) && existing.placeIds.length < 3 ? [...existing.placeIds, pid] : existing.placeIds;
  // 取還沒過的最早出發日：已經過了的不拿來排前面（舊行程重新打開不該插隊）
  const startDate = [existing.startDate, date].filter((d): d is string => !!d && d >= today(now)).sort()[0];
  return { ...existing, count: existing.count + 1, placeIds, startDate };
}

async function readAll(store: Store): Promise<Record<string, QueueEntry>> {
  const raw = await store.hgetallText(QUEUE_KEY);
  const out: Record<string, QueueEntry> = {};
  for (const [k, v] of Object.entries(raw)) {
    try { out[k] = JSON.parse(v) as QueueEntry; } catch { /* 壞掉的一筆跳過，不讓整個排隊壞掉 */ }
  }
  return out;
}

/**
 * 使用者查到冷門地區：記下來，回每區的狀態。Upstash 沒設定（正式網站）就回 unavailable，畫面照舊只說沒資料。
 * takeNew：要新開一筆排隊時才叫，用掉這個人一個名額，回 false＝今天用完了（規則 2.16）。
 * 隊伍裡已經有的、讀好的不叫：不會多一次讀取，不該算他的
 */
export async function enqueue(reqs: EnqueueInput[], takeNew: () => Promise<boolean>, now = new Date()): Promise<RegionStatus[]> {
  const store = getStore();
  const names = reqs.map(r => ({ ...r, name: cleanName(r.name) })).filter((r): r is EnqueueInput => !!r.name).slice(0, PER_REQUEST_MAX);
  if (!store) return names.map(r => ({ name: r.name, status: "unavailable" }));
  const all = await readAll(store);
  const waiting = Object.values(all).filter(e => e.status === "queued").length;
  const write: Record<string, string> = {};
  const full = new Set<string>();
  const limited = new Set<string>();
  const hit = new Map<string, string>();
  let added = 0;
  const geo = names.some(r => validAt(r)) ? await readGeo(store) : {};
  for (const r of names) {
    // 附近已經有讀好的資料包：直接用，不新開一筆排隊（名字不同也一樣）
    const at = validAt(r);
    const packName = at ? nearestPack(geo, at) : null;
    if (packName && all[packName]?.status === "done") { hit.set(r.name, packName); continue; }
    const old = all[r.name];
    if (!old && waiting + added >= QUEUE_MAX) { full.add(r.name); continue; }
    if (old && old.status !== "queued") continue;
    // 隊伍滿的檢查在前面：沒排到就不扣名額。用完一次後面的新地區都不用再問
    if (!old && (limited.size || !(await takeNew()))) { limited.add(r.name); continue; }
    if (!old) added++;
    all[r.name] = mergeRequest(old, r, now);
    write[r.name] = JSON.stringify(all[r.name]);
  }
  if (Object.keys(write).length) await store.hsetMany(QUEUE_KEY, write);
  const ranked = rankQueue(Object.values(all));
  return names.map(r => {
    if (hit.has(r.name)) return doneNearby(r.name, hit.get(r.name)!, all[hit.get(r.name)!]);
    if (limited.has(r.name)) return { name: r.name, status: "limit" };
    return full.has(r.name) ? { name: r.name, status: "full" } : statusOf(all[r.name], r.name, ranked);
  });
}

const doneNearby = (name: string, packName: string, e: QueueEntry): RegionStatus =>
  ({ name, status: "done", doneAt: e.doneAt, passCount: e.passCount, packName });

/** 只查狀態，不加人數（重新整理頁面、回來看用）。給了座標就先找附近讀好的資料包 */
export async function regionStatuses(rawReqs: (string | { name: string; lat?: number; lng?: number })[]): Promise<RegionStatus[]> {
  const store = getStore();
  const reqs = rawReqs.map(r => (typeof r === "string" ? { name: r } : r))
    .map(r => ({ ...r, name: cleanName(r.name) })).filter((r): r is { name: string; lat?: number; lng?: number } => !!r.name).slice(0, PER_REQUEST_MAX);
  if (!store) return reqs.map(r => ({ name: r.name, status: "unavailable" }));
  const all = await readAll(store);
  const ranked = rankQueue(Object.values(all));
  const geo = reqs.some(r => validAt(r)) ? await readGeo(store) : {};
  return reqs.map(r => {
    const at = validAt(r);
    const packName = at ? nearestPack(geo, at) : null;
    if (packName && all[packName]?.status === "done") return doneNearby(r.name, packName, all[packName]);
    return statusOf(all[r.name], r.name, ranked);
  });
}

/** /admin 看整個排隊 */
export async function queueSnapshot(): Promise<QueueEntry[]> {
  const store = getStore();
  if (!store) return [];
  const all = Object.values(await readAll(store));
  const ranked = rankQueue(all);
  return [...ranked, ...all.filter(e => e.status !== "queued").sort((a, b) => (b.doneAt ?? "").localeCompare(a.doneAt ?? ""))];
}

/** 改一筆（管理者按鈕、對話讀開始時標讀取中） */
async function patch(name: string, f: (e: QueueEntry) => QueueEntry): Promise<boolean> {
  const store = getStore();
  const n = cleanName(name);
  if (!store || !n) return false;
  const all = await readAll(store);
  if (!all[n]) return false;
  await store.hsetMany(QUEUE_KEY, { [n]: JSON.stringify(f(all[n])) });
  return true;
}

/** 管理者：同意讀這區／收回同意 */
export const setApproved = (name: string, on: boolean, now = new Date()) =>
  patch(name, e => ({ ...e, approvedAt: on ? now.toISOString() : undefined }));
/** 管理者插隊／取消插隊 */
export const setBoost = (name: string, boost: boolean) => patch(name, e => ({ ...e, boost }));
/** 改狀態（對話讀開始時標讀取中；管理者把失敗的重新排隊） */
export const setStatus = (name: string, status: QueueStatus) => patch(name, e => ({ ...e, status }));

// ---------- 每天讀一區的排程用（Mac 上的 scripts/background/read-region.ts 直接連同一份 Upstash） ----------

/** 讀好的資料包存這裡（我們自己讀官方條款產生的資料，可以存；不含 Google 的座標與名稱） */
export const packKey = (name: string) => `bg:pack:${name}`;
/** 存多久：一年多。PRD 4.2「超過 30 天先顯示舊資料並標抓取日期、同時背景重讀」之後做，資料本身不會因為過期就消失 */
export const PACK_TTL_S = 400 * 86400;
/** 每月花了多少（美金，台灣時間的月份） */
export const spentKey = (month: string) => `bg:spent:${month}`;

/**
 * 每月花費上限（美金）。Camilla 定，改 .env.local／Vercel 的 BG_MONTHLY_USD；沒設定＝0＝不讀。
 * 為什麼預設 0：排程是自動花錢的，上限沒人設就不能默默開始花（跟貼上行程「上限不能默默失效」同一個原則）
 */
export const monthlyCapUsd = () => Number(process.env.BG_MONTHLY_USD ?? 0);

/** 這個月花了多少 */
export async function spentThisMonth(month: string): Promise<number> {
  const store = getStore();
  if (!store) return 0;
  return Number((await store.getText(spentKey(month))) ?? 0);
}

/** 記一筆花費（跑完一區記一次） */
export async function addSpent(month: string, usd: number): Promise<number> {
  const store = getStore();
  if (!store) return 0;
  const total = (await spentThisMonth(month)) + usd;
  await store.setText(spentKey(month), total.toFixed(4), 62 * 86400);
  return total;
}

/** 拿排最前面的一區、標成讀取中；沒有就 null。失敗過、到了重試日的也算進來（排在最後） */
export async function takeNext(now = new Date()): Promise<QueueEntry | null> {
  const store = getStore();
  if (!store) return null;
  const all = Object.values(await readAll(store));
  const retry = all.filter(e => e.status === "failed" && e.retryOn && e.retryOn <= today(now));
  const next = rankQueue(all)[0] ?? retry[0];
  if (!next) return null;
  const reading: QueueEntry = { ...next, status: "reading" };
  await store.hsetMany(QUEUE_KEY, { [next.name]: JSON.stringify(reading) });
  return reading;
}

/** 讀好了：存資料包、標成讀好 */
export async function markDone(name: string, packJson: string, passCount: number, now = new Date()): Promise<void> {
  const store = getStore();
  if (!store) throw new Error("沒有設定 Upstash");
  const all = await readAll(store);
  const e = all[name];
  if (!e) throw new Error(`排隊裡沒有「${name}」`);
  await store.setText(packKey(name), packJson, PACK_TTL_S);
  // 城市中心：之後用座標認「這個地點在不在這份資料包的城市」
  try {
    const c = (JSON.parse(packJson) as { cities?: { center?: LatLng }[] }).cities?.[0]?.center;
    if (c && validAt(c)) await store.hsetMany(GEO_KEY, { [name]: JSON.stringify(c) });
  } catch { /* 資料包格式不對不會走到這裡（上面已用契約檢查） */ }
  const done: QueueEntry = { ...e, status: "done", doneAt: now.toISOString(), passCount, failReason: undefined, retryOn: undefined };
  await store.hsetMany(QUEUE_KEY, { [name]: JSON.stringify(done) });
}

/**
 * 沒讀成：寫原因（給使用者看的一句話）與重試日。retryDays 不給＝不再自動重試（例：找不到任何官方通票，
 * 這時畫面照實說「沒找到」比一直排隊好）
 */
export async function markFailed(name: string, reason: string, retryDays: number | null, now = new Date()): Promise<void> {
  const store = getStore();
  if (!store) throw new Error("沒有設定 Upstash");
  const all = await readAll(store);
  const e = all[name];
  if (!e) return;
  const failed: QueueEntry = { ...e, status: "failed", doneAt: now.toISOString(), failReason: reason.slice(0, 80), retryOn: retryDays === null ? undefined : addDays(today(now), retryDays) };
  await store.hsetMany(QUEUE_KEY, { [name]: JSON.stringify(failed) });
}

/** 讀好的資料包（JSON 字串）；沒有就 null */
export async function getPackText(name: string): Promise<string | null> {
  const store = getStore();
  const n = cleanName(name);
  if (!store || !n) return null;
  return store.getText(packKey(n));
}
