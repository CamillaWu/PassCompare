import { recordCall } from "../track";
import { recordFailure } from "../failure-log";
import type { DayEndpoint, ItineraryDay, ItineraryItem, Lodging, SearchResults } from "../types/schema";
import { placeToItem } from "../regions";
import { nearestCity } from "../transport/legs";
import { distM, matchAttraction, samePlace, similar, type GooglePlace } from "../places/same-place";
import { lodgingKind, stayKindOf } from "../places/place-kind";
import { isQuotaError } from "../quota";
import type { AiItem, AiOutput } from "./read";

/**
 * 貼上行程：程式對地點（AI 說了不算，CLAUDE.md 規則 4）。做法照評測過關的版本（scripts/paste-itinerary-eval.mjs）：
 *  - 用 AI 給的搜尋名稱搜 Google，範圍是 AI 讀出的「這天在哪個城市」附近約 150 公里的方框（限制，2026-12-16 Camilla 選丙）；城市在北海道就照舊整個北海道。
 *    以前寫死北海道範圍（MVP 只做北海道；本州有同名的住吉神社、元町公園），貼維也納的行程就全部找錯。
 *    看不出城市的天不猜（決定 148）：前後天看得出來就用那個城市，還是不知道就不搜，地點放「還沒排」請旅客加城市名
 *  - 帶當天範圍：當天結果座標的中位數當「當天在哪裡」，離那裡超過 50 公里的，偏好當天附近 30 公里再搜一次
 *  - 要確認（UJM 入口二，評測加的）：AI 名稱與原文寫法搜到不同地方 → name_mismatch；重搜後還是離當天很遠 → far_from_day
 * Google 的名稱與座標只放進回應、存在使用者瀏覽器的行程裡，伺服器不保存（Google 條款）
 */

export const HOKKAIDO = { rectangle: { low: { latitude: 41.3, longitude: 139.3 }, high: { latitude: 45.6, longitude: 146.0 } } };
const FIELDS = "places.id,places.displayName,places.location,places.primaryType,places.types";
const FAR_M = 50000, NEAR_DAY_M = 30000;
/**
 * 城市範圍（北海道以外）：城市中心上下 1.5 度、左右 2 度的方框（約 150～170 公里），用「限制」不用「偏好」。
 * 2026-12-16 第一版用偏好 50 公里，F12 從 69 掉到 65／73（洞爺湖、大沼、紋別水族館跑到範圍外的同名地點）；
 * 原本北海道用的就是限制，改回限制；第二版框約 65 公里又掉到 64／73（一日遊跑出框），所以北海道照舊整個北海道、其他地方框放大到一日遊的距離
 */
const BOX_LAT = 1.5, BOX_LNG = 2;
/** 同名的區域（溫泉街）在 Google 上有好幾筆、彼此相距超過 300 公尺；同一品牌的分店相距幾十公尺。跟評測的 sameSpot 同一套 */
const AREA_M = 2000, BRAND_M = 100, BRAND_LEN = 4;

interface Hit extends GooglePlace { types: string[] }

/** Google 配額用完：還沒搜的項目改成自訂項目，不讓整份行程失敗（PRD 4.2 降級） */
export class QuotaError extends Error {}

const norm = (s: string) => s.normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").toLowerCase();
const sameBrand = (a: Hit, b: Hit) => { const x = norm(a.name), y = norm(b.name); return x.length >= BRAND_LEN && x.slice(0, BRAND_LEN) === y.slice(0, BRAND_LEN); };
export const sameSpot = (a: Hit, b: Hit) => samePlace(a, b)
  || (norm(a.name) === norm(b.name) && distM(a, b) <= AREA_M)
  || (sameBrand(a, b) && distM(a, b) <= BRAND_M)
  // 名稱包含（「函館朝市」與「函館朝市 どんぶり横丁市場」）、同一個區域內
  || (similar(a.name, b.name) === 1 && distM(a, b) <= AREA_M);

/** 交通設施：放進行程當地點（Camilla 2026-12-02：到車站也是一段交通）。由 Google 地點類型判斷，不由 AI 判斷 */
const TRANSIT = ["airport", "international_airport", "ferry_terminal"];
const isTransit = (h: Hit) => lodgingKind(h.types) === "station" || h.types.some(t => TRANSIT.includes(t));
const isAirport = (h: Hit) => h.types.some(t => t === "airport" || t === "international_airport");

/**
 * near：偏好這附近（radius 公尺，預設當天範圍 30 公里）；沒給就限制在北海道（只有城市在北海道的天會這樣搜）。
 * box：near 當中心、限制在附近約 150 公里的方框內（城市範圍）。anywhere：不限範圍（只用來找城市本身在哪）。lang：Google 回的名稱語言，日本用日文（對得到景點資料的日文名），其他國家用中文
 */
export interface SearchOpts { radius?: number; anywhere?: boolean; lang?: string; box?: boolean }
export interface Searcher { search(q: string, near?: { lat: number; lng: number }, opts?: SearchOpts): Promise<Hit | null>; calls: number }

/** Google 地點文字搜尋，取第一筆。同一個查詢在同一份行程裡只搜一次 */
/**
 * take：真的打 Google 前呼叫，回 false＝這個月的免費額度用完（lib/limits.ts gsearchTake），照配額用完一樣降級。
 * 寫成參數，驗收腳本不用碰 Upstash
 */
export function googleSearcher(key: string, take: () => Promise<boolean> = async () => true): Searcher {
  const cache = new Map<string, Promise<Hit | null>>();
  const s: Searcher = {
    calls: 0,
    search(q, near, opts = {}) {
      const lang = opts.lang ?? "ja";
      const ck = `${q}@${near ? `${near.lat.toFixed(2)},${near.lng.toFixed(2)},${opts.box ? "box" : opts.radius ?? NEAR_DAY_M}` : opts.anywhere ? "any" : "hkd"}@${lang}`;
      if (!cache.has(ck)) {
        s.calls++;
        cache.set(ck, (async () => {
          if (!(await take())) throw new QuotaError();
          // 有當天範圍時用偏好（bias）而不是限制：偏好附近、但真的在別處的地點還找得到
          const where = near && opts.box
            ? { locationRestriction: { rectangle: { low: { latitude: near.lat - BOX_LAT, longitude: near.lng - BOX_LNG }, high: { latitude: near.lat + BOX_LAT, longitude: near.lng + BOX_LNG } } } }
            : near
            ? { locationBias: { circle: { center: { latitude: near.lat, longitude: near.lng }, radius: opts.radius ?? NEAR_DAY_M } } }
            : opts.anywhere ? {} : { locationRestriction: HOKKAIDO };
          // 埋點：真的打出去一次就記一次。不等它記完，記帳失敗不影響讀行程
          void recordCall("text_search");
          const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELDS },
            body: JSON.stringify({ textQuery: q, languageCode: lang, pageSize: 1, ...where }),
            signal: AbortSignal.timeout(10000),
          });
          const json = await res.json().catch(() => ({}));
          if (isQuotaError(res.status, json)) throw new QuotaError();
          // Google 出錯（不是配額）照舊當「沒搜到」，但要記帳（2026-12-10）：原本默默吞掉，/admin 看不出是 Google 壞了還是地名寫不清楚
          if (!res.ok) { void recordFailure("paste_place", `http_${res.status}`); return null; }
          const p = json.places?.[0];
          if (!p?.location) return null;
          return { id: p.id, name: p.displayName?.text ?? q, lat: p.location.latitude, lng: p.location.longitude, primaryType: p.primaryType, types: p.types ?? [] };
        })());
      }
      return cache.get(ck)!;
    },
  };
  return s;
}

const median = (xs: number[]) => { const a = [...xs].sort((x, y) => x - y); return a[Math.floor(a.length / 2)]; };

interface Found { ai: AiItem; hit: Hit | null; textHit?: Hit | null; far?: number }

/** 一天的項目搜成地點，帶當天範圍（照評測腳本的 searchDay） */
async function searchDay(items: AiItem[], s: Searcher, city: Where): Promise<{ found: Found[]; center?: { lat: number; lng: number } }> {
  const found: Found[] = [];
  for (const ai of items) found.push({ ai, hit: ai.searchName ? await s.search(ai.searchName, city.at, { box: true, lang: city.lang }) : null });
  // 車站、機場、港口不拿來算「當天在哪裡」，也不判斷遠不遠：移動日從札幌站出發、到函館站，本來就離當天景點很遠
  // （評測版本不搜交通設施，2026-12-02 加了車站機場之後發現：只有小樽站與新千歲機場的那天，中心被算歪）
  const isSpot = (f: Found) => !(f.hit && isTransit(f.hit));
  const pts = found.filter(isSpot).map(f => f.hit).filter((h): h is Hit => !!h);
  // 當天搜到的地點少於 2 個就不判斷（沒有足夠的點判斷當天在哪）
  if (pts.length < 2) return { found };
  const center = { lat: median(pts.map(p => p.lat)), lng: median(pts.map(p => p.lng)) };
  for (const f of found) {
    if (!f.ai.searchName || !isSpot(f) || (f.hit && distM(f.hit, center) <= FAR_M)) continue;
    const again = await s.search(f.ai.searchName, center, { lang: city.lang });
    if (again) f.hit = again;
    if (f.hit && distM(f.hit, center) > FAR_M) f.far = distM(f.hit, center);
  }
  return { found, center };
}

/**
 * AI 名稱與原文寫法搜到不同地方（AI 會編名稱、拼錯）→ 請使用者確認。
 * 原文寫法跟 AI 名稱一樣就不用多搜。原文搜不到不算不一樣（原文常是中文俗名，搜不到很正常）
 */
async function checkText(f: Found, s: Searcher, center: { lat: number; lng: number } | undefined, city: Where) {
  if (!f.hit || !f.ai.searchName || norm(f.ai.text) === norm(f.ai.searchName)) return;
  f.textHit = await s.search(f.ai.text, center ?? city.at, { box: !center, lang: city.lang });
}

/** AI 讀出的城市在哪裡、用什麼語言搜。at 留空＝城市在北海道，用整個北海道的範圍 */
interface Where { at?: { lat: number; lng: number }; lang: string; japan: boolean; name: string }
const JAPAN = /,\s*japan\s*$/i;
/**
 * 城市 → 搜尋範圍。找城市本身不限範圍（找到才知道在哪）。沒寫城市、或 Google 找不到這個城市，回 undefined＝看不出城市。
 * 日本的城市用日文搜：景點資料的名稱、別名是日文，對得到門票（評測過關的做法）
 */
async function whereOf(city: string | null | undefined, s: Searcher): Promise<Where | undefined> {
  if (!city) return undefined;
  const japan = JAPAN.test(city);
  const lang = japan ? "ja" : "zh-TW";
  const hit = await s.search(city, undefined, { anywhere: true, lang });
  if (!hit) return undefined;
  // 城市在北海道：照舊整個北海道範圍（at 留空）。評測過關的就是這個做法；
  // 2026-12-16 試過用城市附近的範圍，F12 反而從 69 掉到 64～65／73（一日遊、城市寫成溫泉或島名時跑出範圍）
  return { ...(inHokkaido(hit) ? {} : { at: { lat: hit.lat, lng: hit.lng } }), lang, japan, name: hit.name };
}
/** 同一個城市：同一個名字、中心相距不到 50 公里，或都在北海道（反正都是整個北海道找） */
const sameCity = (a: Where, b: Where) => (a.at && b.at ? a.name === b.name || distM(a.at, b.at) <= FAR_M : !a.at && !b.at);

/**
 * 每天的城市。看不出來的天用前後最近的那兩天補（規則 2.1，決定 148）：兩邊是同一個城市、或只有一邊看得出來，就用它；
 * 兩邊不一樣就不猜（移動日猜錯，地點會跑到另一個城市的同名店）。
 * 為什麼不再找北海道：那是只做北海道時留下的，別國的行程會找錯地點、算錯錢
 */
async function citiesOf(ai: AiOutput, s: Searcher): Promise<(Where | undefined)[]> {
  // 同一個城市只查一次
  const asked = new Map<string, Where | undefined>();
  const own: (Where | undefined)[] = [];
  for (const d of ai.days) {
    if (d.city && !asked.has(d.city)) asked.set(d.city, await whereOf(d.city, s));
    own.push(d.city ? asked.get(d.city) : undefined);
  }
  // 沒分天的行程沒有「前一天、後一天」
  if (ai.undated) return own;
  return own.map((c, i) => {
    if (c) return c;
    const before = own.slice(0, i).reverse().find(x => !!x), after = own.slice(i + 1).find(x => !!x);
    return before && after ? (sameCity(before, after) ? before : undefined) : before ?? after;
  });
}
/** 札幌：北海道方框內、30 公里外的地點拿它找北海道的資料 */
const SAPPORO = { lat: 43.0687, lng: 141.3508 };
const inHokkaido = (p: { lat: number; lng: number }) => {
  const r = HOKKAIDO.rectangle;
  return p.lat >= r.low.latitude && p.lat <= r.high.latitude && p.lng >= r.low.longitude && p.lng <= r.high.longitude;
}

/**
 * 搜到的地點 → 行程項目。不直接用 placeToItem：它名稱對不到時，會拿 300 公尺內任何一個有門票的景點，不比名稱。
 * 2026-12-02 實測：論壇行程的「札幌市時計台」「大通公園」都在電視塔 300 公尺內，三個全變成電視塔門票，全部單買多算 ¥2,000，
 * 通票也會看起來比實際划算（CLAUDE.md 規則 3：算不準要保守）。這裡改成先比名稱，再用「300 公尺內而且名稱像」（matchAttraction，熱門景點同一套）
 */
function pasteItem(data: SearchResults, hit: Hit): ItineraryItem {
  const byName = placeToItem(data, { name: hit.name, placeId: hit.id, stayKind: stayKindOf(hit.types) }); // 沒給座標：只比名稱與別名
  const coords = { lat: hit.lat, lng: hit.lng };
  if (byName.type === "ticket") return byName;
  if (byName.type === "place" && byName.reason === "area") return { ...coords, ...byName };
  const near = matchAttraction(hit, data.attractions);
  if (near) return placeToItem(data, { name: near.name, placeId: hit.id, ...(near.location ?? coords) });
  return { ...byName, ...coords } as ItineraryItem;
}

export interface PasteSummary {
  days: number;
  places: number;
  /** 落成自訂項目的（讀不懂、雜事、一日團、搜不到的） */
  custom: number;
  pending: number;
  unscheduled: number;
  /** 搜到沒有地點的交通行（搭什麼車、車票），沒放進行程：交通費照路段算 */
  transportLines: string[];
  /** Google 配額用完、還沒搜的項目數 */
  unsearched: number;
  /** 看不出在哪個城市、沒去找的地點（還沒排裡的項目編號，規則 2.1）。只給畫面提醒用，不進行程契約 */
  noCity: string[];
}

/**
 * 冷門地區（UJM B 站「地區判斷」，2026-12-16）：搜到的地點不在任何熱門地區 30 公里內、這天的城市也不在熱門地區（packAt），就歸到「這天在哪個城市」。
 * 地區單位用城市：城市通票最多；大範圍的 JR、跨國票照 PRD 4.2 走固定清單，不靠這裡判斷。
 * 城市名稱用讀行程時本來就會搜的那一次（whereOf），不多打 Google；看不出城市的不搜，也就不會有冷門地點。
 * 之後背景讀取要讀的就是這個地區
 */
export interface ColdRegion {
  /** 畫面顯示的名稱（Google 回的城市名，例：清邁） */
  name: string;
  /** 城市中心；之後背景讀取、地點歸區用 */
  lat: number;
  lng: number;
  /** 有這個地區地點的天（第幾天） */
  days: number[];
  /** 這個地區有幾個地點 */
  places: number;
}

export interface PasteResult {
  days: ItineraryDay[];
  unscheduled: ItineraryItem[];
  summary: PasteSummary;
  googleCalls: number;
  /** 不在網站熱門地區的地點，照城市分組；沒有就是空陣列 */
  coldRegions: ColdRegion[];
}

const PLACE_TYPES = new Set(["attraction", "food", "shop", "transport"]);
/**
 * 只是轉車的站（決定 95，2026-12-30 Camilla 選甲）：不放進行程、不搜 Google，列在總結列。
 * 路段是照行程項目兩兩相連算的，轉車站放進去，一趟車就拆成兩三段收費：單買算太貴，通票看起來比實際划算（CLAUDE.md 規則 3）。
 * 只認交通項目：AI 把景點誤標成轉車時，景點不能因此不見
 */
const isTransfer = (it: AiItem) => it.type === "transport" && !!it.transfer;
const id = () => crypto.randomUUID();
const clip = (s: string) => s.slice(0, 200);

/**
 * AI 讀到的行程 → 規劃頁的行程。
 * data：地點對到哪個地區的景點資料（對門票、找最近的城市）。給函式時依搜到的座標決定（跨國行程每個地點各自的地區）
 */
export async function toItinerary(ai: AiOutput, data: SearchResults | ((at: { lat: number; lng: number }) => SearchResults | null), s: Searcher): Promise<PasteResult> {
  // null＝這個座標不在任何熱門地區（冷門地區）
  const dataAt = (at: { lat: number; lng: number }) => (typeof data === "function" ? data(at) : data);
  const cold = new Map<string, ColdRegion>();
  /**
   * 地點用哪個熱門地區的資料：地點本身在熱門地區 30 公里內就用那區；不在的話，看這天的城市。
   * 北海道的城市中心只有幾個，旭山動物園、美瑛、小樽都在 30 公里外，但以前整份行程都照北海道對門票、評測也是這樣過的，
   * 所以「這天在北海道」照舊用北海道，不算冷門。
   * 城市本身在熱門地區（例：城市寫東京、景點在 30 公里外的日光）也照那區對門票；城市跟地點都不在熱門地區才是冷門
   */
  const packAt = (hit: Hit, city: Where): SearchResults | null =>
    dataAt(hit) ?? (city.at ? dataAt(city.at) : inHokkaido(hit) ? dataAt(SAPPORO) : null);
  const summary: PasteSummary = { days: 0, places: 0, custom: 0, pending: 0, unscheduled: 0, transportLines: [], unsearched: 0, noCity: [] };
  const days: ItineraryDay[] = [];
  const unscheduled: ItineraryItem[] = [];
  let quotaOut = false;
  let prevStation: DayEndpoint | undefined;
  const customOf = (ai: AiItem): ItineraryItem => {
    summary.custom++;
    return { instanceId: id(), type: "custom", name: clip(ai.text), pastedText: clip(ai.text) };
  };

  let cities: (Where | undefined)[] = [];
  try {
    cities = await citiesOf(ai, s);
  } catch (e) {
    if (!(e instanceof QuotaError)) throw e;
    quotaOut = true;
  }

  for (const [i, d] of ai.days.entries()) {
    const dayIndex = i + 1;
    const city = cities[i];
    const toSearch = d.items.filter(it => PLACE_TYPES.has(it.type) && it.searchName && !isTransfer(it));
    let found: Found[] = [];
    let center: { lat: number; lng: number } | undefined;
    // 額度用完時不知道是哪個城市，但原因是額度，照額度用完處理，不叫旅客加城市名
    const unknownCity = !city && !quotaOut;
    if (city && !quotaOut) {
      try {
        ({ found, center } = await searchDay(toSearch, s, city));
        for (const f of found) await checkText(f, s, center, city);
      } catch (e) {
        if (!(e instanceof QuotaError)) throw e;
        quotaOut = true;
        found = [];
      }
    }
    const byItem = new Map(found.map(f => [f.ai, f]));

    const items: ItineraryItem[] = [];
    /** 原文第 j 個項目變成行程裡的哪個項目（自駕的取車、還車用）。沒放進這天的是 undefined */
    const madeAt: (string | undefined)[] = [];
    let startFrom: DayEndpoint | undefined = prevStation, endAt: DayEndpoint | undefined;
    let stationNight: DayEndpoint | undefined;
    for (const [j, it] of d.items.entries()) {
      if (it.type === "lodging") continue; // 住宿另外處理（stay）
      if (isTransfer(it)) { summary.transportLines.push(clip(`${it.text}（轉車）`)); continue; }
      const f = byItem.get(it);
      let item: ItineraryItem | null = null;
      if (city && f?.hit && (it.type !== "transport" || isTransit(f.hit))) {
        const hit = f.hit;
        // 第一天開頭、最後一天結尾的機場：填進出發地／結束地（Camilla 2026-12-02），不放成景點
        if (isAirport(hit) && !ai.undated) {
          // 國碼只在確定是日本時填；別的國家不猜，留空
          const ep: DayEndpoint = { name: hit.name, lat: hit.lat, lng: hit.lng, placeId: hit.id, kind: "place", ...(city.japan ? { countryCode: "JP" } : {}) };
          if (i === 0 && j === 0) { startFrom = ep; continue; }
          if (i === ai.days.length - 1 && j === d.items.length - 1) { endAt = ep; continue; }
        }
        const pack = packAt(hit, city);
        // 冷門地區的地點不對門票：拿熱門地區的景點清單比名稱，會把清邁的「元町公園」對成北海道的門票，算錯錢（CLAUDE.md 規則 3）。
        // 標成「在別的地區」（other_region，決定 39a 原本就有的）＋地區名：規劃頁的灰色按鈕照地區名分組；
        // 路段不算（不會用日圓估清邁的車資）、引擎寫「不在這次比價的地區（清邁），價格未查，不算進比價」。不用改契約
        item = pack
          ? { ...pasteItem(pack, hit), pastedText: clip(it.text) }
          : { instanceId: id(), type: "place", name: hit.name, reason: "other_region", regionName: addCold(cold, city, hit, dayIndex, !(it.optional || ai.undated)), lat: hit.lat, lng: hit.lng, placeId: hit.id, pastedText: clip(it.text) };
        summary.places++;
        // 同一句拆成好幾項的（「到五稜郭公園看五稜郭塔」，規則 1.24）：整句只會搜到其中一個，搜到同一句裡的任何一個都算對上，
        // 不然另一項會被標待確認、不算進比價
        const textHit = f.textHit;
        const sibling = !!textHit && found.some(o => o !== f && o.ai.text === it.text && !!o.hit && sameSpot(textHit, o.hit));
        if (f.textHit && !sibling && !sameSpot(f.textHit, hit)) {
          item.pending = {
            reason: "name_mismatch",
            note: `原文「${clip(it.text)}」搜到的是「${f.textHit.name}」，跟「${hit.name}」不是同一個地方`,
            candidates: [{ name: f.textHit.name, placeId: f.textHit.id, lat: f.textHit.lat, lng: f.textHit.lng }],
          };
        } else if (f.far !== undefined) {
          item.pending = { reason: "far_from_day", note: `離當天其他地點約 ${Math.round(f.far / 1000)} 公里，可能搜到別的地方` };
        }
        if (item.pending) summary.pending++;
      } else if (it.type === "transport" && !it.searchName) {
        // 搭什麼車、車票（AI 沒給搜尋名稱）：交通費照路段算，不放進行程，總結列列出來（貼的東西不消失）
        summary.transportLines.push(clip(it.text));
        continue;
      } else if (unknownCity && toSearch.includes(it)) {
        // 看不出城市就不猜（規則 2.1）：放「還沒排」，畫面請旅客加城市名再搜尋。不算「沒讀懂」，所以不走 customOf
        item = { instanceId: id(), type: "custom", name: clip(it.text), pastedText: clip(it.text) };
        summary.noCity.push(item.instanceId);
      } else {
        // 租車地點判斷不出來（Camilla 2026-12-02）：搜到的不是車站機場港口的交通行，跟雜事一樣放成自訂項目
        if (quotaOut && PLACE_TYPES.has(it.type) && it.searchName) summary.unsearched++;
        item = customOf(it); // 讀不懂的、雜事、一日團、搜不到的：沒有價格的自訂項目，使用者可以補價格或刪掉
      }
      // 備選、沒分天、看不出城市：放進「還沒排」，不算進比價（UJM 入口二情況 ③、備選；規則 2.1）
      if (it.optional || ai.undated || summary.noCity.includes(item.instanceId)) {
        if (it.optional) item.alternative = true;
        if (item.pending) { summary.pending--; delete item.pending; } // 還沒排本來就不算，排進某天之前不用先確認
        unscheduled.push(item);
        summary.unscheduled++;
      } else { items.push(item); madeAt[j] = item.instanceId; }
    }

    // 住宿：照當天範圍搜一次。只放確定是住宿、車站或區域的結果，其他（搜到別的東西）不填
    let lodging: Lodging | undefined;
    if (d.stay && city && !quotaOut) {
      try {
        const hit = await s.search(d.stay, center ?? city.at, { box: !center, lang: city.lang });
        const kind = hit ? lodgingKind(hit.types) : undefined;
        // 城市照座標判斷最近的城市（跟住宿搜尋框同一套，workspace 的 handleSetLodging）
        const lodgingPack = hit ? packAt(hit, city) : null;
        const cityName = hit && lodgingPack ? nearestCity(lodgingPack, hit) : undefined;
        if (hit && kind === "station") {
          // 住宿寫成車站（「住函館車站附近」）：不填進住宿框，改填當天的結束地與隔天的出發地（Camilla 2026-12-07）。
          // 住宿框只放飯店；以前車站填在住宿框、又擺在每天開頭，看起來像「從函館站出發」，飯店也沒地方填
          const ep: DayEndpoint = { name: hit.name, lat: hit.lat, lng: hit.lng, placeId: hit.id, kind: "station", ...(city.japan ? { countryCode: "JP" } : {}) };
          endAt ??= ep;
          stationNight = ep;
        } else if (hit && kind && kind !== "place") lodging = { name: hit.name, lat: hit.lat, lng: hit.lng, placeId: hit.id, kind, ...(cityName ? { cityName } : {}) };
      } catch (e) {
        if (!(e instanceof QuotaError)) throw e;
        quotaOut = true;
      }
    }
    // 前一晚住在車站：隔天從那個車站出發（不然會沿用更早的住宿，例如函館第二天從札幌出發）
    prevStation = stationNight;
    const drive = d.drive ? driveOf(d, madeAt) : undefined;
    if (!ai.undated) days.push({ dayIndex, items, ...(lodging ? { lodging } : {}), ...(startFrom ? { startFrom } : {}), ...(endAt ? { endAt } : {}), ...(drive ? { drive } : {}) });
  }
  // 沒分天：給 3 個空的天讓使用者排（跟首頁加第一個地點時一樣）
  if (ai.undated || days.length === 0) days.splice(0, days.length, ...[1, 2, 3].map(n => ({ dayIndex: n, items: [] })));
  summary.days = ai.undated ? 0 : days.length;
  // 地點多的地區排前面
  const coldRegions = [...cold.values()].sort((a, b) => b.places - a.places);
  return { days, unscheduled, summary, googleCalls: s.calls, coldRegions };
}

/** 冷門地點歸到哪個冷門地區：這天的城市（whereOf 搜到的名稱與中心）。同名的合成一個 */
function addCold(cold: Map<string, ColdRegion>, city: Where, hit: Hit, dayIndex: number, scheduled: boolean): string {
  const { name } = city;
  const at = city.at ?? { lat: hit.lat, lng: hit.lng };
  const c = cold.get(name) ?? { name, lat: at.lat, lng: at.lng, days: [], places: 0 };
  c.places++;
  // 還沒排的（備選、沒分天）不算在哪一天
  if (scheduled && !c.days.includes(dayIndex)) c.days.push(dayIndex);
  cold.set(name, c);
  return name;
}

/**
 * AI 說的取車、還車位置（原文第幾個項目）→ 行程裡的項目（決定 51）。
 * 那個項目沒放進這天（例如「搭 JR」這種交通行、機場被移到出發地）：取車往前找最近一個、還車往後找最近一個，
 * 找不到就是一出發就開車／開到最後。寧可多算開車（少算車資，通票看起來比較不划算，是保守的方向）
 */
export function driveOf(d: { pickUpItem?: number | null; dropOffItem?: number | null }, madeAt: (string | undefined)[]): NonNullable<ItineraryDay["drive"]> {
  const out: NonNullable<ItineraryDay["drive"]> = {};
  if (d.pickUpItem != null) {
    for (let j = Math.min(d.pickUpItem, madeAt.length - 1); j >= 0; j--) if (madeAt[j]) { out.pickUp = madeAt[j]; break; }
  }
  if (d.dropOffItem != null) {
    for (let j = d.dropOffItem; j < madeAt.length; j++) if (madeAt[j]) { out.dropOff = madeAt[j]; break; }
  }
  return out;
}
