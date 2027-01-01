import { moveSplitSite, moveSplitSites } from "./itinerary/split-sites";
import { z } from "zod";
import { ItineraryDaySchema, ItineraryItemSchema, type ItineraryDay, type ItineraryItem } from "./types/schema";

/**
 * 分享連結（UJM G、H 站，2026-12-09 Camilla 選甲，PRD 4.2）。
 *
 * 整份行程壓縮後放在網址 # 後面：`/s#1.<資料>`。
 * - 為什麼放 # 後面：瀏覽器不會把 # 後面送到伺服器，行程就不會經過本站（隱私權聲明「行程不上傳」照樣成立），
 *   也不用存、不用防人灌爆、連結永久有效。代價是網址長（8 天北海道約 1,700 字），只能複製貼上
 * - 分享的是副本：對方打開後存成他自己瀏覽器裡的一份，改了不會影響分享的人
 * - 不放 Google 的座標：網址會被轉傳、存很久，Google 座標最多存 30 天（條款），所以只放地點 ID，對方打開時重查。
 *   沒有地點 ID 的地點（範例行程、我們自己資料裡的區域）座標是我們自己的，照放：拿掉就重查不回來，
 *   路段會變成「以一趟估算」，對方看到的金額跟分享的人不一樣（瀏覽器實測：範例行程 ¥20,770 變 ¥17,450）。
 *   住宿沒有地點 ID 時座標是用名稱 Geocoding 來的（Google），一樣拿掉，打開時用名稱重查
 * - 不放 pastedText（貼上時每項的原文）：那是使用者自己的筆記，可能有私人內容，對方也用不到；拿掉網址也短一點
 * - 開頭的 1 是格式版本：之後改格式時，舊連結還認得出來
 */

export const SHARE_VERSION = 1;
/** 網址 # 後面最多收幾個字：再長多半是被亂改或塞爆的連結。30 天的行程約 6,000 字 */
export const SHARE_MAX_CHARS = 30_000;
/** 解壓後最多幾個位元組：防「一小段壓縮資料解開變超大」把對方的瀏覽器卡死 */
const MAX_JSON_BYTES = 400_000;

export interface SharedTrip {
  /** 打開時的地區（網址的 q） */
  q: string;
  days: ItineraryDay[];
  /** 還沒排（v3.11） */
  unscheduled?: ItineraryItem[];
}

/** 網址進來的東西不可信：照資料契約檢查，數量也設上限 */
const SharedTripSchema = z.object({
  q: z.string().min(1).max(60),
  days: z.array(ItineraryDaySchema).min(1).max(60),
  unscheduled: z.array(ItineraryItemSchema).max(300).optional(),
});

const dropPasted = (i: ItineraryItem): ItineraryItem => {
  if (!i.pastedText) return i;
  const { pastedText: _p, ...rest } = i;
  void _p;
  return rest as ItineraryItem;
};

type Endpoint = ItineraryDay["startFrom"];
type Candidate = NonNullable<NonNullable<ItineraryItem["pending"]>["candidates"]>[number];

/** 有地點 ID 的才拿掉座標（理由見檔案開頭） */
function dropGoogleCoords<T extends { lat?: number; lng?: number; placeId?: string }>(x: T): T {
  if (!x.placeId) return x;
  const { lat: _a, lng: _b, ...rest } = x;
  void _a; void _b;
  return rest as T;
}

function shareItem(i: ItineraryItem): ItineraryItem {
  let out = i;
  if (out.type === "place") out = dropGoogleCoords(out);
  if (out.pastedText) {
    const { pastedText: _p, ...rest } = out;
    void _p;
    out = rest as ItineraryItem;
  }
  if (out.pending?.candidates) out = { ...out, pending: { ...out.pending, candidates: out.pending.candidates.map((c: Candidate) => dropGoogleCoords(c)) } };
  return out;
}

const shareEndpoint = (e: Endpoint): Endpoint => (!e || typeof e === "string" ? e : dropGoogleCoords(e));

/** 要放進網址的那份：拿掉 Google 座標與貼上原文，空的「還沒排」不放 */
export function shareable(trip: SharedTrip): SharedTrip {
  const days = trip.days.map(d => ({
    ...d,
    // 住宿只留名稱、地點 ID 與類型，跟座標過期時一樣（lib/saved-trips.ts）
    ...(d.lodging ? { lodging: { name: d.lodging.name, ...(d.lodging.placeId ? { placeId: d.lodging.placeId } : {}), ...(d.lodging.kind ? { kind: d.lodging.kind } : {}) } } : {}),
    ...(d.startFrom ? { startFrom: shareEndpoint(d.startFrom) } : {}),
    ...(d.endAt ? { endAt: shareEndpoint(d.endAt) } : {}),
    items: d.items.map(shareItem),
  }));
  const u = (trip.unscheduled ?? []).map(shareItem);
  return { q: trip.q, days, ...(u.length ? { unscheduled: u } : {}) };
}

// ---------- 壓縮與 base64url（瀏覽器與 Node 18+ 都有 CompressionStream，驗收腳本測得到） ----------

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream, max = Infinity): Promise<Uint8Array> {
  const reader = new Blob([bytes as BlobPart]).stream().pipeThrough(stream).getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > max) { await reader.cancel(); throw new Error("too large"); }
    chunks.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) { out.set(c, at); at += c.length; }
  return out;
}

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(s: string): Uint8Array {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}

/** 行程 → 網址 # 後面那段（不含 #） */
export async function encodeShare(trip: SharedTrip): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(shareable(trip)));
  return `${SHARE_VERSION}.${toBase64Url(await pipe(json, new CompressionStream("deflate-raw")))}`;
}

/** 網址 # 後面那段 → 行程。讀不懂（被截斷、被改過、版本不認得）回 null，由畫面說明 */
export async function decodeShare(hash: string): Promise<SharedTrip | null> {
  const s = hash.replace(/^#/, "").trim();
  const m = /^(\d+)\.([A-Za-z0-9_-]+)$/.exec(s);
  if (!m || Number(m[1]) !== SHARE_VERSION || s.length > SHARE_MAX_CHARS) return null;
  try {
    const json = await pipe(fromBase64Url(m[2]), new DecompressionStream("deflate-raw"), MAX_JSON_BYTES);
    const parsed = SharedTripSchema.safeParse(JSON.parse(new TextDecoder().decode(json)));
    if (!parsed.success) return null;
    const trip = parsed.data as SharedTrip;
    return { ...trip, days: moveSplitSites(trip.days), ...(trip.unscheduled ? { unscheduled: trip.unscheduled.map(moveSplitSite) } : {}) };
  } catch {
    return null;
  }
}
