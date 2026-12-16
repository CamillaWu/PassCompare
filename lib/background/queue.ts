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
 * 每人每天最多觸發 5 個新地區（PRD 4.2 2026-11-25）是下一串的工作，這裡先用全站的保險上限擋：
 * 排隊最多 QUEUE_MAX 個地區、一次最多送 5 個，地區名有長度限制。
 */

export const QUEUE_KEY = "bg:queue";
/** 每天讀幾區（2026-12-16 乙：每天 1 區） */
export const READS_PER_DAY = 1;
/** 排隊中的地區最多幾個：超過就不收新的（舊的照排）。排隊不花錢，這是擋亂送名字塞爆 Upstash */
export const QUEUE_MAX = 200;
/** 一次請求最多送幾個地區 */
export const PER_REQUEST_MAX = 5;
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
  status: QueueStatus | "unavailable" | "full";
  /** 排第幾（1 起算）；只有 queued 有 */
  position?: number;
  /** 預計哪天前好（YYYY-MM-DD）；只有 queued、reading 有 */
  eta?: string;
  doneAt?: string;
  passCount?: number;
  failReason?: string;
  retryOn?: string;
}

/** 地區名整理：去頭尾空白、把連續空白變一個。比對同一區用整理後的名字 */
export function cleanName(name: string): string | null {
  const n = name.replace(/\s+/g, " ").trim();
  // 控制字元、角括號不收（名字會原樣顯示在 /admin，雖然 React 會跳脫，還是先擋掉明顯不是城市名的）
  if (!n || n.length > NAME_MAX || /[\u0000-\u001f<>]/.test(n)) return null;
  return n;
}

/**
 * 排隊順序：管理者插隊的先；再來出發日近的先（快出發的人最需要）；沒出發日的排在有的後面；
 * 一樣的話要的人多的先；再一樣就先來的先。只排 queued 的。
 */
export function rankQueue(entries: QueueEntry[]): QueueEntry[] {
  return entries.filter(e => e.status === "queued").sort((a, b) =>
    Number(!!b.boost) - Number(!!a.boost)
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

/**
 * 預計哪天前好：每天讀 READS_PER_DAY 區，排第 p 位要等 ceil(p / 每天幾區) 天。
 * 寫「預計○月○日前」而不是「○天後」：使用者隔幾天回來看還對得上
 */
export function etaFor(position: number, day = today()): string {
  return addDays(day, Math.ceil(position / READS_PER_DAY));
}

/** 一區的狀態（給畫面）。ranked 是 rankQueue 的結果 */
export function statusOf(entry: QueueEntry | undefined, name: string, ranked: QueueEntry[], day = today()): RegionStatus {
  if (!entry) return { name, status: "unavailable" };
  if (entry.status === "queued") {
    const position = ranked.findIndex(e => e.name === entry.name) + 1;
    return { name, status: "queued", position, eta: etaFor(position, day) };
  }
  if (entry.status === "reading") return { name, status: "reading", eta: addDays(day, 1) };
  if (entry.status === "done") return { name, status: "done", doneAt: entry.doneAt, passCount: entry.passCount };
  return { name, status: "failed", failReason: entry.failReason, retryOn: entry.retryOn };
}

export interface EnqueueInput { name: string; startDate?: string; placeId?: string }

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

/** 使用者查到冷門地區：記下來，回每區的狀態。Upstash 沒設定（正式網站）就回 unavailable，畫面照舊只說沒資料 */
export async function enqueue(reqs: EnqueueInput[], now = new Date()): Promise<RegionStatus[]> {
  const store = getStore();
  const names = reqs.map(r => ({ ...r, name: cleanName(r.name) })).filter((r): r is EnqueueInput => !!r.name).slice(0, PER_REQUEST_MAX);
  if (!store) return names.map(r => ({ name: r.name, status: "unavailable" }));
  const all = await readAll(store);
  const waiting = Object.values(all).filter(e => e.status === "queued").length;
  const write: Record<string, string> = {};
  const full = new Set<string>();
  let added = 0;
  for (const r of names) {
    const old = all[r.name];
    if (!old && waiting + added >= QUEUE_MAX) { full.add(r.name); continue; }
    if (old && old.status !== "queued") continue;
    if (!old) added++;
    all[r.name] = mergeRequest(old, r, now);
    write[r.name] = JSON.stringify(all[r.name]);
  }
  if (Object.keys(write).length) await store.hsetMany(QUEUE_KEY, write);
  const ranked = rankQueue(Object.values(all));
  return names.map(r => (full.has(r.name) ? { name: r.name, status: "full" } : statusOf(all[r.name], r.name, ranked, today(now))));
}

/** 只查狀態，不加人數（重新整理頁面、回來看用） */
export async function regionStatuses(rawNames: string[], now = new Date()): Promise<RegionStatus[]> {
  const store = getStore();
  const names = rawNames.map(cleanName).filter((n): n is string => !!n).slice(0, PER_REQUEST_MAX);
  if (!store) return names.map(name => ({ name, status: "unavailable" }));
  const all = await readAll(store);
  const ranked = rankQueue(Object.values(all));
  return names.map(name => statusOf(all[name], name, ranked, today(now)));
}

/** /admin 看整個排隊 */
export async function queueSnapshot(): Promise<QueueEntry[]> {
  const store = getStore();
  if (!store) return [];
  const all = Object.values(await readAll(store));
  const ranked = rankQueue(all);
  return [...ranked, ...all.filter(e => e.status !== "queued").sort((a, b) => (b.doneAt ?? "").localeCompare(a.doneAt ?? ""))];
}

/** 管理者插隊／取消插隊 */
export async function setBoost(name: string, boost: boolean): Promise<boolean> {
  const store = getStore();
  const n = cleanName(name);
  if (!store || !n) return false;
  const all = await readAll(store);
  if (!all[n]) return false;
  await store.hsetMany(QUEUE_KEY, { [n]: JSON.stringify({ ...all[n], boost }) });
  return true;
}
