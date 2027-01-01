import { moveSplitSite, moveSplitSites } from "./itinerary/split-sites";
import type { SwapNote } from "./itinerary/retired-tickets";
import type { ItineraryDay, ItineraryItem, SearchResults } from "./types/schema";

/**
 * 行程自動存在使用者的瀏覽器（UJM H 站，2026-11-26 Camilla 同意 Claude 建議）。
 * - 存最近 5 份，首頁列出來；從首頁開始就是新的一份，舊的不會被蓋掉
 * - 只存在瀏覽器（localStorage），不上傳伺服器
 * - Google 的地點座標最多留 30 天（Google 條款），超過就丟掉，打開時用地點 ID 重查
 * - 路線不存，每次打開重查
 * - 記下當時每張票、每張通票的價格與資料日期，回來時比得出哪裡變了
 */
export const MAX_TRIPS = 5;
export const COORDS_KEEP_DAYS = 30;
const STORAGE_KEY = "passcompare.trips.v1";

/** 上次看的時候：每張票、每張通票的價格，與每一段最划算的買法 */
export interface TripSnapshot {
  at: string;
  prices: Record<string, { name: string; price: number; currency: string; dataDate?: string }>;
  segments: { name: string; currency: string; bestPlanName: string; bestTotal: number }[];
  /** 整趟約多少台幣（有匯率才有） */
  tripTwd?: number;
}

export interface SavedTrip {
  id: string;
  /** 打開這份行程時的地區（網址的 q） */
  primaryRegion: string;
  /** 「東京・首爾」 */
  title: string;
  days: ItineraryDay[];
  /** 還沒排（v3.11，決定 45）：貼上行程的備選、沒分天的地點。不算進比價 */
  unscheduled?: ItineraryItem[];
  updatedAt: string;
  /** 行程裡最早存下 Google 座標的時間；超過 30 天整份的座標一起丟掉 */
  coordsSince?: string;
  snapshot?: TripSnapshot;
  /**
   * 從分享連結打開的副本（2026-12-09，lib/share.ts）：連結內容的雜湊。
   * 同一條連結再點一次就打開這份，不再多存一份（最多只存 5 份，重複的會擠掉別的行程）
   */
  sharedKey?: string;
  /** 下架被換掉的門票，旅客還沒按掉說明（規則 7.15）。換好的行程存回去後就看不出換過，所以要另外記，重新整理才不會不見 */
  swapNotes?: SwapNote[];
}

/**
 * 冷門地區（UJM B 站「地區判斷」，2026-12-16 Camilla 選乙）：貼上行程時不在熱門地區的地點，標「在別的地區」（other_region）＋地區名。
 * 這裡照地區名分組、算現在還有哪幾天有地點（純函式，驗收測得到）。地區名就存在項目上，分享連結打開的副本也分得出來。
 * 天數照行程即時算：使用者把地點拖到別天、刪掉，說明跟著變；一個地點都不剩的地區不列。
 * hotNames：網站熱門地區的名稱。舊的「不在這次比價的地區（首爾）」是熱門地區，不算冷門
 */
export function coldTabs(days: ItineraryDay[], unscheduled: ItineraryItem[], hotNames: string[]): { name: string; days: number[]; places: number }[] {
  const out = new Map<string, { name: string; days: number[]; places: number }>();
  const isCold = (i: ItineraryItem) => i.type === "place" && i.reason === "other_region" && !!i.regionName && !hotNames.includes(i.regionName);
  const add = (i: ItineraryItem, day?: number) => {
    if (!isCold(i) || i.type !== "place") return;
    const c = out.get(i.regionName!) ?? { name: i.regionName!, days: [], places: 0 };
    c.places++;
    if (day !== undefined && !c.days.includes(day)) c.days.push(day);
    out.set(c.name, c);
  };
  for (const d of days) for (const i of d.items) add(i, d.dayIndex);
  for (const i of unscheduled) add(i);
  return [...out.values()].map(c => ({ ...c, days: [...c.days].sort((a, b) => a - b) }));
}

/** 「第 4～6 天」「第 2、5 天」 */
export function dayRangeText(days: number[]): string {
  if (!days.length) return "還沒排進哪一天";
  const continuous = days.every((d, i) => i === 0 || d === days[i - 1] + 1);
  return `第 ${days.length > 1 && continuous ? `${days[0]}～${days[days.length - 1]}` : days.join("、")} 天`;
}

// ---------- 存取（瀏覽器的 localStorage 可能被關掉，全部包 try/catch，失敗就當沒有） ----------

export function listTrips(): SavedTrip[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as SavedTrip[]) : [];
    return Array.isArray(list) ? [...list].map(dropRides).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)) : [];
  } catch {
    return [];
  }
}

/**
 * v3.10 之前存的「搭一趟車」讀進來直接移除（決定 44，Camilla 選甲）：
 * 那天改用景點之間的路段算，留著就是一張看得到、不算錢的卡片
 */
export function dropRides(trip: SavedTrip): SavedTrip {
  return {
    ...trip,
    days: moveSplitSites(trip.days.map(d => ({ ...d, items: d.items.filter(i => i.type !== "transport") }))),
    ...(trip.unscheduled ? { unscheduled: trip.unscheduled.map(moveSplitSite) } : {}),
  };
}

export function getTrip(id: string): SavedTrip | undefined {
  return listTrips().find(t => t.id === id);
}

/** 存一份；超過 5 份刪掉最久沒動的 */
export function saveTrip(trip: SavedTrip): void {
  try {
    const list = listTrips();
    const others = list.filter(t => t.id !== trip.id);
    // 畫面存檔時不知道 sharedKey，沿用原本那份的，才不會存一次就忘了它是哪條連結來的
    const prevKey = list.find(t => t.id === trip.id)?.sharedKey;
    const next = [{ ...(prevKey ? { sharedKey: prevKey } : {}), ...trip }, ...others].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, MAX_TRIPS);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 存不進去（無痕視窗、空間滿了）就算了，行程照樣能用
  }
}

export function deleteTrip(id: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(listTrips().filter(t => t.id !== id)));
  } catch {
    // 同上
  }
}

// ---------- 純函式（驗收測得到） ----------

const endpointHasCoords = (e: ItineraryDay["startFrom"]) => !!e && typeof e !== "string" && e.lat !== undefined;

const itemHasCoords = (i: ItineraryItem) => (i.type === "place" && i.lat !== undefined) || !!i.pending?.candidates?.some(c => c.lat !== undefined);
const hasCoords = (days: ItineraryDay[], unscheduled: ItineraryItem[] = []) =>
  days.some(d => d.lodging?.lat !== undefined || endpointHasCoords(d.startFrom) || endpointHasCoords(d.endAt) || d.items.some(itemHasCoords))
    || unscheduled.some(itemHasCoords);

/** 地點與待確認的候選地點拿掉座標，留名稱與地點 ID（v3.11：候選地點的座標也是 Google 資料） */
function stripItem(i: ItineraryItem): ItineraryItem {
  const out = i.type === "place" ? (({ lat: _lat, lng: _lng, ...rest }) => rest)(i) as ItineraryItem : i;
  if (!out.pending?.candidates) return out;
  return { ...out, pending: { ...out.pending, candidates: out.pending.candidates.map(({ lat: _a, lng: _b, ...c }) => c) } };
}

/** 搜尋到的起訖點（v3.9 決定 43）拿掉座標，留名稱、地點 ID、類型、國家；清單的 hub id 不是 Google 資料，照留 */
function stripEndpoint(e: ItineraryDay["startFrom"]): ItineraryDay["startFrom"] {
  if (!e || typeof e === "string") return e;
  const { lat: _lat, lng: _lng, ...rest } = e;
  return rest;
}

/**
 * 有地點 ID 卻沒有座標的地點、住宿、起訖點：分享連結打開的副本、或上次重查到一半就關掉的行程。
 * 打開時要用地點 ID 重查，不然路段算不出來
 */
export function missingCoords(days: ItineraryDay[]): boolean {
  const endpointMissing = (e: ItineraryDay["startFrom"]) => !!e && typeof e !== "string" && !!e.placeId && e.lat === undefined;
  return days.some(d => (!!d.lodging && d.lodging.lat === undefined) || endpointMissing(d.startFrom) || endpointMissing(d.endAt)
    || d.items.some(i => i.type === "place" && !!i.placeId && i.lat === undefined));
}

/** 座標從什麼時候開始存：之前就有就沿用，這次才出現就從現在算，沒有座標就清掉 */
export function nextCoordsSince(days: ItineraryDay[], prev: string | undefined, now: Date, unscheduled: ItineraryItem[] = []): string | undefined {
  if (!hasCoords(days, unscheduled)) return undefined;
  return prev ?? now.toISOString();
}

/**
 * 超過 30 天的座標丟掉（Google 條款）。地點留名稱與地點 ID，住宿留名稱、地點 ID 與類型，打開時再重查。
 * 回傳拿掉座標後的行程與「要不要重查」
 */
export function dropExpiredCoords(trip: SavedTrip, now: Date): { days: ItineraryDay[]; unscheduled: ItineraryItem[]; expired: boolean } {
  const unscheduled = trip.unscheduled ?? [];
  if (!trip.coordsSince) return { days: trip.days, unscheduled, expired: false };
  const ageDays = (now.getTime() - new Date(trip.coordsSince).getTime()) / 86_400_000;
  if (ageDays <= COORDS_KEEP_DAYS) return { days: trip.days, unscheduled, expired: false };
  const days = trip.days.map(d => ({
    ...d,
    // 住宿留名稱、地點 ID 與類型（v3.8）：有 ID 就能用 Place Details 重查，不用再靠名稱猜
    ...(d.lodging ? { lodging: { name: d.lodging.name, ...(d.lodging.placeId ? { placeId: d.lodging.placeId } : {}), ...(d.lodging.kind ? { kind: d.lodging.kind } : {}) } } : {}),
    ...(d.startFrom ? { startFrom: stripEndpoint(d.startFrom) } : {}),
    ...(d.endAt ? { endAt: stripEndpoint(d.endAt) } : {}),
    items: d.items.map(stripItem),
  }));
  return { days, unscheduled: unscheduled.map(stripItem), expired: true };
}

/** 現在這份行程用到的票與通票的價格（拿來存成「上次看的時候」） */
export function currentPrices(datas: SearchResults[], days: ItineraryDay[]): TripSnapshot["prices"] {
  const used = new Set(days.flatMap(d => d.items.flatMap(i => (i.type === "ticket" ? [i.refId] : []))));
  const out: TripSnapshot["prices"] = {};
  for (const data of datas) {
    const currency = data.locationInfo.currencyCode;
    for (const a of data.attractions) for (const t of a.ticketOptions) {
      // 換匯合段的門票記原價（決定 52）：換算後的數字每天跟著匯率動，會被誤判成「價格有變」
      if (used.has(t.id)) out[t.id] = { name: `${a.name.replace(/\s*\(.*\)$/, "")} ${t.name}`, price: t.original?.price ?? t.price, currency: t.original?.currency ?? currency, dataDate: t.provenance?.fetched_at };
    }
    for (const p of data.passes) {
      // 換算過的通票（賣的貨幣跟這一段不同）也記原價
      const rate = p.currency && p.currency !== currency ? data.meta.fx?.rates[p.currency] : undefined;
      out[p.id] = { name: p.groupName ? `${p.groupName} ${p.name}` : p.name, price: rate ? Math.round((p.price / rate) * 100) / 100 : p.price, currency: rate ? p.currency! : currency, dataDate: p.provenance?.fetched_at };
    }
  }
  return out;
}

export interface PriceChange { name: string; currency: string; before: number; after: number; dataDate?: string }

/** 上次看到這次：同一張票、同一張通票的價格變了哪些（新加的、拿掉的不算變動） */
export function priceChanges(prev: TripSnapshot["prices"], now: TripSnapshot["prices"]): PriceChange[] {
  const out: PriceChange[] = [];
  for (const [id, before] of Object.entries(prev)) {
    const after = now[id];
    if (!after || after.currency !== before.currency || after.price === before.price) continue;
    out.push({ name: after.name, currency: after.currency, before: before.price, after: after.price, dataDate: after.dataDate });
  }
  return out;
}

/** 首頁「最近的行程」那一行：「東京・首爾，6 天，9 個地點」 */
export function tripSummary(trip: SavedTrip): string {
  const used = trip.days.filter(d => d.items.length);
  const places = trip.days.reduce((n, d) => n + d.items.filter(i => i.type !== "transport").length, 0);
  const lastDay = used.length ? Math.max(...used.map(d => d.dayIndex)) : 0;
  return `${trip.title}${lastDay ? `，${lastDay} 天` : ""}，${places} 個地點`;
}
