import { countableDays } from "../itinerary/countable";
// 查路線用的出發時間跟引擎的推算時刻用同一組預設值（lib/itinerary/timeline.ts）
import { DEFAULT_START, dayTimeline } from "../itinerary/timeline";
import { stayLookup } from "../itinerary/stay";
import type { Access, DayEndpoint, ItineraryDay, LegInput, LegOption, Lodging, ManualRoute, SearchResults, TransportMode } from "../types/schema";
import { canonicalOperator } from "../algorithm/name-match";
import { estimateFromAccess, preferSharedLine } from "./access";

/**
 * 從行程產生要查的路段（模組 5B、5C）。純函式，前端與驗收腳本都能用。
 *
 * 規則（Schema v3「5B／5C 的實際落地」）：
 *  - 路段：出發地（預設前一晚：住宿，那晚沒填住宿但選了結束地就是結束地，見 lastNightOf）→ 各景點（照順序）→ 結束地（預設今晚住宿）。
 *    沒有住宿也沒選起訖點的天，路段就是「第一個景點 → … → 最後一個景點」（決定 44，v3.10）：
 *    只少算往返飯店兩段，引擎寫進計算前提。只有一個景點就沒有路段
 *    換城市但沒排景點的那天，也會有一段長途（決定 16）
 *  - 住宿有座標就用座標（Geocoding，決定 15）；沒有座標時，Google 用地址文字、NAVITIME 用城市大站
 *  - 路線 API 查不到的觀光巴士用手動資料；只有一端在範圍內就拆成兩段
 *  - 查路線的出發時間：每天一個（預設 09:00），當天每段都用它。停留時間是網站估的（決定 115），拿來查班表只會假裝很準
 *  - 出發地／結束地可以是清單外的地點（v3.9 決定 43）：同一國家照常查；在別的國家的那一端不算（見 resolveEndpoint）
 */

export type Endpoint = { address: string } | { lat: number; lng: number };

export interface LegRequest {
  /** 快取用的鍵：起點＋終點（Google 再加出發時間的整點，見 legKey） */
  key: string;
  dayIndex: number;
  fromName: string;
  toName: string;
  origin: Endpoint;
  destination: Endpoint;
  /** ISO 8601，UTC。查路線用 */
  departureTime: string;
  /** 推算的出發時刻（當地時間當天 0:00 起的分鐘數，v3.15 決定 50）。只給引擎算小時票，跟上面查路線用的時間分開 */
  departMinute: number;
  provider: "google" | "navitime";
  /** 有值代表不用查 API：手動整理的觀光巴士，或 NAVITIME 近到直接走路的路段（walkOption） */
  manual?: { options: LegOption[] };
  /** 開車的路段（決定 51）：不查 API、不算車資。畫面畫成「🚗 自駕」 */
  drive?: boolean;
  /**
   * 兩端的到達路線（v3.29，決定 65）。只在 NAVITIME 因額度查不到時拿來拼估算走法（toLegInput）。
   * 住宿、大站那端已照「先挑跟另一端同一條線」排好順序
   */
  fromAccess?: Access[];
  toAccess?: Access[];
}

/** 查路線的結果。reason 是伺服器說的原因，"quota"＝額度用完（429 或 navitime:quota-paused），"busy"＝查太快一直被擋（規則 6.17） */
export type LegResult = { status: "ok" | "pending" | "unavailable"; options: LegOption[]; reason?: string };

/**
 * 查好的結果 → 給引擎的路段。純函式，前端 useLegs 與驗收腳本共用。
 * NAVITIME 因額度查不到、兩端都有到達路線時，改用估算走法（v3.29，決定 65），並標 estimatedFrom 讓引擎寫旗標與前提。
 * 只認額度用完與太忙（路線其實有，只是這次問不到）：NAVITIME 真的查不到路線（例如只有公車）時，到達路線拼出來的走法不一定是真的，照舊當查不到
 */
export function toLegInput(req: LegRequest, r: LegResult | undefined): LegInput {
  const base = {
    dayIndex: req.dayIndex,
    fromName: req.fromName,
    toName: req.toName,
    // 推算的出發時刻：引擎算小時票用（v3.15）
    departMinute: req.departMinute,
    // 兩端位置：查不到路線時，引擎用來判斷在不在通票的公車範圍附近
    ...("lat" in req.origin ? { from: { name: req.fromName, lat: req.origin.lat, lng: req.origin.lng } } : {}),
    ...("lat" in req.destination ? { to: { name: req.toName, lat: req.destination.lat, lng: req.destination.lng } } : {}),
    ...(req.drive ? { drive: true } : {}),
  };
  if (req.manual) return { ...base, status: "ok", options: req.manual.options };
  if (req.drive) return { ...base, status: "ok", options: [] };
  if (r?.status === "unavailable" && (r.reason === "quota" || r.reason === "busy") && req.provider === "navitime") {
    const est = estimateFromAccess(req.fromAccess, req.toAccess);
    if (est) return { ...base, status: "ok", options: [est], estimatedFrom: "access" };
  }
  return { ...base, status: r?.status ?? "pending", options: r?.options ?? [] };
}


/** 每天實際的住宿：沒填就沿用前一晚 */
export function effectiveLodging(days: ItineraryDay[]): Map<number, Lodging | undefined> {
  const out = new Map<number, Lodging | undefined>();
  let last: Lodging | undefined;
  for (const d of [...days].sort((a, b) => a.dayIndex - b.dayIndex)) {
    if (d.lodging?.name) last = d.lodging;
    out.set(d.dayIndex, last);
  }
  return out;
}

/**
 * 前一晚在哪裡（隔天沒選出發地時從這裡出發）。2026-12-07 Camilla：新增一天時沒有「昨晚」，因為前一天只選了結束地（車站）、沒填飯店。
 *  - 那晚自己填了住宿 → 住宿
 *  - 沒填住宿但選了結束地 → 結束地（還沒訂飯店、先選車站，是每天結尾「結束於」的用法）
 *  - 都沒有 → 沿用更早的住宿（effectiveLodging）
 */
export function lastNightOf(prev: ItineraryDay | undefined, lodging: Map<number, Lodging | undefined>):
  { lodging: Lodging; endpoint?: undefined } | { endpoint: DayEndpoint; lodging?: undefined } | undefined {
  if (!prev) return undefined;
  if (prev.lodging?.name) return { lodging: prev.lodging };
  if (prev.endAt) return { endpoint: prev.endAt };
  const l = lodging.get(prev.dayIndex);
  return l ? { lodging: l } : undefined;
}

/** 兩點直線距離（公里） */
export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** 住宿座標落在哪個城市：離城市中心最近、且在 60 公里內 */
export function nearestCity(data: SearchResults, at: { lat: number; lng: number }): string | undefined {
  let best: { name: string; d: number } | undefined;
  for (const c of data.cities) {
    const d = distanceKm(at, c.center);
    if (d <= 60 && (!best || d < best.d)) best = { name: c.cityName, d };
  }
  return best?.name;
}

/** leave：推算的離開時刻（v3.15），起訖點沒有 */
/** access：到達路線（v3.29）；hub＝這端是交通大站（住宿備案或清單大站），有好幾條線時要挑 */
type Point = { name: string; at: Endpoint; stay?: number; leave?: number; access?: Access[]; hub?: boolean };

function lodgingPoint(l: Lodging, data: SearchResults, provider: "google" | "navitime"): Point | undefined {
  // 住宿沒有到達路線：用住宿城市交通大站的線（契約第三十節，沿用決定 10 的備案）。只有 NAVITIME 額度用完時才會用到
  if (l.lat !== undefined && l.lng !== undefined) {
    const cityName = l.cityName ?? nearestCity(data, { lat: l.lat, lng: l.lng });
    const access = data.cities.find(c => c.cityName === cityName)?.hub.access;
    return { name: l.name, at: { lat: l.lat, lng: l.lng }, ...(access ? { access, hub: true } : {}) };
  }
  if (provider === "google") return { name: l.name, at: { address: l.name } };
  // NAVITIME 只吃座標。沒有座標時用住宿城市的交通大站（決定 10 的備案）
  const city = data.cities.find(c => c.cityName === l.cityName) ?? data.cities[0];
  return city ? { name: `${l.name}（以${city.hub.name}估算）`, at: { lat: city.hub.lat, lng: city.hub.lng }, ...(city.hub.access ? { access: city.hub.access, hub: true } : {}) } : undefined;
}

/**
 * 出發地／結束地 → 路段的端點（v3.9 決定 43）。
 *  - 字串：清單的 hub id。查不到（例如換了地區）回 undefined，呼叫的人改用住宿
 *  - 地點：直接用座標。在別的國家回 abroad：路線查不到，若照「查不到以一趟單程估算」會算成幾百日圓，
 *    錯得離譜，所以這一端不算，改寫進計算前提（比照決定 39a 別的地區的地點）
 */
export function resolveEndpoint(e: DayEndpoint | undefined, data: SearchResults): { point?: Point; abroad?: boolean } {
  if (!e) return {};
  if (typeof e === "string") {
    const h = data.hubs.find(x => x.id === e);
    return h ? { point: { name: h.name, at: { lat: h.lat, lng: h.lng }, ...(h.access ? { access: h.access, hub: true } : {}) } } : {};
  }
  // 跨國行程合成一段時，每個國家都算國內（v3.48 決定 167）
  const home = data.locationInfo.countryCode
    ? [data.locationInfo.countryCode, ...(data.locationInfo.otherCountries ?? []).map(c => c.code)].map(c => c.toUpperCase())
    : undefined;
  // 兩邊都知道國家才判斷；示範地點沒有國家，當作同一國家
  if (e.countryCode && home && !home.includes(e.countryCode.toUpperCase())) return { abroad: true };
  // 座標過期丟掉、還在用地點 ID 重查：Google 可以用名稱查，NAVITIME 只吃座標，先回 undefined（暫時改用住宿）
  if (e.lat === undefined || e.lng === undefined) {
    return data.locationInfo.routeProvider === "navitime" ? {} : { point: { name: e.name, at: { address: e.name } } };
  }
  return { point: { name: e.name, at: { lat: e.lat, lng: e.lng } } };
}

/** 起訖點的顯示名稱（計算前提用） */
export function endpointName(e: DayEndpoint, data: SearchResults): string {
  return typeof e === "string" ? (data.hubs.find(x => x.id === e)?.name ?? e) : e.name;
}

/**
 * 起訖點造成「有一段沒算」的計算前提（v3.9 決定 43）。純函式，引擎呼叫。
 *  - endpoint_abroad：出發地或結束地在別的國家，那一端的交通沒算
 *  - endpoint_gap：某天選了結束地，隔天的出發點（隔天選的出發地，或當晚住宿）不是同一個地方。
 *    例如夜行巴士、渡輪：第 N 天結束於 大洗港、第 N+1 天從 苫小牧港 出發。中間那段沒算，只會少算省下的錢（保守）
 *  - endpoint_area：起訖點只選了區域，以區域中心估算（同住宿的 lodging_area）
 */
export function endpointNotes(days: ItineraryDay[], data: SearchResults): { key: string; label: string; value: string }[] {
  const sorted = [...days].sort((a, b) => a.dayIndex - b.dayIndex);
  const lodging = effectiveLodging(sorted);
  const country = [data.locationInfo.countryName, ...(data.locationInfo.otherCountries ?? []).map(c => c.name)].join("、");
  const abroad: string[] = [];
  const gaps: string[] = [];
  const areas = new Set<string>();
  for (let i = 0; i < sorted.length; i++) {
    const day = sorted[i];
    for (const [which, e] of [["出發地", day.startFrom], ["結束地", day.endAt]] as const) {
      if (!e) continue;
      if (resolveEndpoint(e, data).abroad) abroad.push(`第 ${day.dayIndex} 天的${which}「${endpointName(e, data)}」`);
      if (typeof e !== "string" && e.kind === "area") areas.add(e.name);
    }
    const next = sorted[i + 1];
    if (!day.endAt || !next) continue;
    const end = resolveEndpoint(day.endAt, data);
    if (!end.point) continue;
    const nextStart = next.startFrom ? resolveEndpoint(next.startFrom, data) : {};
    if (nextStart.abroad) continue;
    // 隔天沒選出發地：從前一晚出發（lastNightOf）。那晚沒填住宿時就是這個結束地本身，沒有缺口
    const night = lastNightOf(day, lodging);
    const startPoint = nextStart.point
      ?? (night?.lodging ? lodgingPoint(night.lodging, data, data.locationInfo.routeProvider ?? "google") : undefined)
      ?? (night?.endpoint ? resolveEndpoint(night.endpoint, data).point : undefined);
    if (!startPoint || endpointKey(startPoint.at) === endpointKey(end.point.at)) continue;
    gaps.push(`第 ${day.dayIndex} 天結束於 ${end.point.name}、第 ${next.dayIndex} 天從 ${startPoint.name} 出發`);
  }
  const out: { key: string; label: string; value: string }[] = [];
  if (abroad.length) {
    out.push({
      key: "endpoint_abroad",
      label: "起訖點在國外",
      value: `${abroad.join("、")}不在${country}，查不到路線，這段交通沒算進比價（每個方案都一樣，不影響哪個最划算）`,
    });
  }
  if (gaps.length) {
    out.push({
      key: "endpoint_gap",
      label: "兩天之間沒算的交通",
      value: `${gaps.join("；")}，中間這段（例如夜行巴士、渡輪）沒算進比價。如果有通票涵蓋這段，實際能省得更多`,
    });
  }
  if (areas.size) {
    out.push({
      key: "endpoint_area",
      label: "起訖點是區域",
      value: `出發地或結束地只選了區域（${[...areas].join("、")}），以區域中心估算，交通時間可能不準。選一個車站會比較準`,
    });
  }
  return out;
}

export function buildLegRequests(
  days: ItineraryDay[],
  data: SearchResults,
  startDate: string | undefined,
  today: Date = new Date()
): LegRequest[] {
  // 待確認的地點不產生路段（v3.11，決定 45）：位置可能搜錯，查出來的交通費也是錯的
  days = countableDays(days);
  const provider = data.locationInfo.routeProvider ?? "google";
  const lodging = effectiveLodging(days);
  const offset = data.locationInfo.utcOffsetMinutes ?? 540;
  const places = new Map<string, { name: string; at: Endpoint; access?: Access[] }>();
  for (const a of data.attractions) {
    if (!a.location) continue;
    for (const t of a.ticketOptions) for (const s of a.includedPlaces ?? []) places.set(`${t.id}#${s.id}`, { name: shortName(s.name), at: s.location ?? { lat: a.location.lat, lng: a.location.lng } });
    for (const t of a.ticketOptions) places.set(t.id, { name: shortName(a.name), at: { lat: a.location.lat, lng: a.location.lng }, ...(a.access ? { access: a.access } : {}) });
  }

  const sorted = [...days].sort((a, b) => a.dayIndex - b.dayIndex);
  const requests: LegRequest[] = [];
  const stayOf = stayLookup(data.attractions);
  for (let di = 0; di < sorted.length; di++) {
    const day = sorted[di];
    const tonight = lodging.get(day.dayIndex);
    const lastNight = lastNightOf(sorted[di - 1], lodging);
    // 前一天結束地在國外（飛走了）就不從那裡出發
    const lastNightPoint = lastNight?.lodging ? lodgingPoint(lastNight.lodging, data, provider)
      : lastNight?.endpoint ? resolveEndpoint(lastNight.endpoint, data).point : undefined;
    // 沒有住宿也沒選起訖點的天不跳過：路段就是景點到景點（決定 44）
    const from = resolveEndpoint(day.startFrom, data);
    const to = resolveEndpoint(day.endAt, data);
    // 出發地在別的國家（從首爾飛來）：不用住宿頂替，路段從第一個景點開始（決定 43）
    const start = from.abroad ? undefined
      : from.point ?? lastNightPoint
        ?? (tonight ? lodgingPoint(tonight, data, provider) : undefined);
    // 結束地：選了就用，沒選就回今晚住宿（含沿用前一晚）。最後一天要去機場，選「結束於 新千歲機場」
    const end = to.abroad ? undefined : to.point ?? (tonight ? lodgingPoint(tonight, data, provider) : undefined);

    const timeline = dayTimeline(day, stayOf);
    const stops: Point[] = [];
    const offset0 = start ? 1 : 0;
    // 自駕（決定 51）：取車、還車在路線上的第幾個點。開車的路段＝起點在 pickAt 之後、終點在 dropAt 之前
    let pickAt = 0;
    let dropAt = Infinity;
    for (const item of day.items) {
      const stopsBefore = stops.length;
      const leave = timeline.items.get(item.instanceId)?.leave;
      if (item.type === "ticket") {
        // 門票裡的其中一個地點（v3.39）：路線查到那個地點，不是景點本身（布拉諾蕾絲博物館在另一座島上）
        const p = (item.siteId ? places.get(`${item.refId}#${item.siteId}`) : undefined) ?? places.get(item.refId);
        if (p) stops.push({ ...p, leave });
      } else if (item.type === "place" && item.reason !== "other_region" && item.lat !== undefined && item.lng !== undefined) {
        // 沒有門票的地點（v3.5）：有座標就當一站。別的地區的不算（決定 39a），不然會出現「函館飯店 → 首爾」
        stops.push({ name: item.name, at: { lat: item.lat, lng: item.lng }, leave });
      }
      // 取車的項目本身是一站就從它開始；不是一站（自訂項目「租車」）就從它前一站開始，寧可多算一段開車（保守）
      if (day.drive?.pickUp === item.instanceId) pickAt = Math.max(0, offset0 + stops.length - 1);
      // 還車：開到它這一站；它不是一站就開到下一站（下一個加進來的點，所以先記「目前最後一站的下一個」）
      if (day.drive?.dropOff === item.instanceId) dropAt = offset0 + stops.length - (stopsBefore !== stops.length ? 1 : 0);
    }
    const isDrive = (i: number) => !!day.drive && i >= pickAt && i + 1 <= dropAt;

    const route: Point[] = [...(start ? [start] : []), ...stops, ...(end ? [end] : [])];
    if (route.length < 2) continue;
    if (stops.length === 0 && start && end && endpointKey(start.at) === endpointKey(end.at)) continue;

    const date = travelDate(startDate, day.dayIndex, today, offset);
    const departure = localToUtc(date, day.startTime ?? DEFAULT_START, 0, offset);

    for (let i = 0; i < route.length - 1; i++) {
      const from = route[i];
      const to = route[i + 1];
      if (isDrive(i)) {
        // 開車：不查路線（也省 NAVITIME 額度），不拆觀光巴士段
        requests.push({
          key: `drive:${endpointKey(from.at)}→${endpointKey(to.at)}`,
          dayIndex: day.dayIndex, fromName: from.name, toName: to.name,
          origin: from.at, destination: to.at, departureTime: departure, departMinute: from.leave ?? timeline.start, provider, drive: true,
        });
        continue;
      }
      // 走路就到的近路段（NAVITIME）不套「兩端都對到才用」的手動路線：站牌範圍有半徑，兩點可能只隔幾百公尺卻被當成要搭巴士
      const walkable = provider === "navitime" && walkOption(from.at, to.at) !== undefined;
      for (const piece of splitByManualRoutes(from, to, (data.manualRoutes ?? []).filter(r => !(walkable && r.bothEndsOnly)))) {
        // NAVITIME 近的路段直接當走路（乙）
        const walk = provider === "navitime" && !piece.manual ? walkOption(piece.from.at, piece.to.at) : undefined;
        requests.push({
          key: legKey(provider, piece.from.at, piece.to.at, departure),
          dayIndex: day.dayIndex,
          fromName: piece.from.name,
          toName: piece.to.name,
          origin: piece.from.at,
          destination: piece.to.at,
          departureTime: departure,
          // 從出發地出發＝當天出發時刻；從景點出發＝推算的離開時刻（v3.15）
          departMinute: from.leave ?? timeline.start,
          provider,
          ...(piece.manual ? { manual: { options: piece.manual } } : walk ? { manual: { options: [walk] } } : {}),
          ...accessPair(piece.from, piece.to),
        });
      }
    }
  }
  return requests;
}

/**
 * 手動路線（例如 NAVITIME 免費版查不到的觀光巴士）。`from` 是路線 API 查得到的車站端，`to` 是只有巴士能到的那端。
 *  - 起終點分別在兩端 → 整段用手動資料
 *  - 只有一端在「只有巴士能到」的範圍內 → 拆成「路線 API 查到車站」＋「手動巴士」
 *  - 其他情況（例如從車站出發去別的地方）→ 照常查 API
 */
function splitByManualRoutes(from: Point, to: Point, routes: ManualRoute[]):
  { from: Point; to: Point; manual?: LegOption[] }[] {
  const coords = (e: Endpoint) => ("lat" in e ? e : undefined);
  const f = coords(from.at);
  const t = coords(to.at);
  const near = (p: { lat: number; lng: number } | undefined, z: { lat: number; lng: number; radiusKm: number }) =>
    !!p && distanceKm(p, z) <= z.radiusKm;
  for (const r of routes) {
    const station: Point = { name: r.from.name, at: { lat: r.from.lat, lng: r.from.lng } };
    const fAtStation = near(f, r.from), fAtRemote = near(f, r.to);
    const tAtStation = near(t, r.from), tAtRemote = near(t, r.to);
    if (fAtStation && tAtRemote) return [{ from, to, manual: r.options }];
    if (fAtRemote && tAtStation) return [{ from, to, manual: reversed(r.options) }];
    // 長途火車：兩端都對到才用，不拆段（v3.12 補）
    if (r.bothEndsOnly) continue;
    if (tAtRemote && !fAtRemote) return [{ from, to: station }, { from: station, to, manual: r.options }];
    if (fAtRemote && !tAtRemote) return [{ from, to: station, manual: reversed(r.options) }, { from: station, to }];
  }
  return [{ from, to }];
}

type LegStop = NonNullable<LegOption["steps"][number]["fromStop"]>;

/** 兩站都有才放進去，只有一站等於判斷不了 */
function withStops(from?: LegStop, to?: LegStop) {
  return from && to ? { fromStop: from, toStop: to } : {};
}

/** 手動路線資料是「車站端 → 巴士端」的方向，反方向搭時上下車站要對調 */
function reversed(options: LegOption[]): LegOption[] {
  return options.map(o => ({
    ...o,
    steps: [...o.steps].reverse().map(st => ({ ...st, fromStop: st.toStop, toStop: st.fromStop })),
  }));
}

/** 兩端的到達路線；大站那端先挑跟另一端同一條線的（契約第三十節）。任一端沒有就都不放，省得前端誤用 */
function accessPair(from: Point, to: Point): { fromAccess?: Access[]; toAccess?: Access[] } {
  if (!from.access?.length || !to.access?.length) return {};
  return {
    fromAccess: from.hub ? preferSharedLine(from.access, to.access) : from.access,
    toAccess: to.hub ? preferSharedLine(to.access, from.access) : to.access,
  };
}

/** 景點名稱去掉括號裡的英文，路段標籤才不會太長 */
function shortName(name: string): string {
  return name.replace(/\s*[（(].*[）)]\s*$/, "");
}

/**
 * 路段的鍵：前端用它判斷這段查過沒（useLegs）。
 *
 * NAVITIME 不放日期與時間（甲，2026-12-08 Camilla 選）：免費方案回的是平均時間、不是班表，票價也不分幾點，
 * 同一段路不管哪天幾點查，答案都一樣。放了時間，改出發日期、插一個景點、改停留時間都會讓後面的路段換一把鍵、
 * 整份重查，一份 5 天行程改個日期就再花 24 次（每月只有 500 次）。
 * Google 照舊放到整點：它回的是真的班表，時間不同答案就不同（Google 的配額是每天的，另外管）
 */
function legKey(provider: "google" | "navitime", from: Endpoint, to: Endpoint, departure: string): string {
  const base = `${provider}:${endpointKey(from)}→${endpointKey(to)}`;
  return provider === "navitime" ? base : `${base}@${departure.slice(0, 13)}`;
}

/** 兩端直線距離在這以內就不查 NAVITIME，當成走路（乙，2026-12-08 Camilla 選） */
export const WALK_ONLY_RADIUS_M = 800;
/** 直線換成實際路程的係數：街道不是直線，抓多 3 成 */
const WALK_DETOUR = 1.3;
/** 每分鐘走幾公尺（時速 4.8 公里） */
const WALK_M_PER_MIN = 80;

/**
 * 近的路段當走路（乙）：同一區的景點之間常常只隔幾百公尺，查 NAVITIME 也多半回「步行」，
 * 白白花掉每月 500 次的額度。這裡直接給一條「只有步行」的走法，引擎照舊算成不用錢、顯示「步行，N 分」。
 * 只用在 NAVITIME：Google 的配額是每天另計的，而且它會自己回步行。
 * 只有兩端都有座標才判斷；用地址文字的端點量不出距離，照常查。
 */
export function walkOption(from: Endpoint, to: Endpoint): LegOption | undefined {
  if (!("lat" in from) || !("lat" in to)) return undefined;
  const meters = distanceKm(from, to) * 1000;
  if (meters > WALK_ONLY_RADIUS_M) return undefined;
  return { minutes: Math.max(1, Math.ceil((meters * WALK_DETOUR) / WALK_M_PER_MIN)), steps: [] };
}

function endpointKey(e: Endpoint): string {
  return "address" in e ? e.address.trim() : `${e.lat.toFixed(4)},${e.lng.toFixed(4)}`;
}

/**
 * 查班表用的日期（當地日期，YYYY-MM-DD）。
 * 有出發日期就用；沒有、或日期已經過了（不能查過去），就用下一個平日。
 */
function travelDate(startDate: string | undefined, dayIndex: number, today: Date, offset: number): string {
  const localToday = new Date(today.getTime() + offset * 60000);
  const todayYMD = localToday.toISOString().slice(0, 10);
  if (startDate) {
    const [y, m, d] = startDate.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d + dayIndex - 1)).toISOString().slice(0, 10);
    if (date > todayYMD) return date;
  }
  const next = new Date(Date.UTC(localToday.getUTCFullYear(), localToday.getUTCMonth(), localToday.getUTCDate() + 1));
  while (next.getUTCDay() === 0 || next.getUTCDay() === 6) next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

function localToUtc(ymd: string, hhmm: string, addMinutes: number, offset: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const [hh, mm] = hhmm.split(":").map(Number);
  return new Date(Date.UTC(y, m - 1, d, hh, mm + addMinutes) - offset * 60000).toISOString();
}

/** UTC ISO → 當地時間字串 YYYY-MM-DDThh:mm:ss（NAVITIME 要當地時間） */
export function utcToLocalString(iso: string, offset: number): string {
  return new Date(new Date(iso).getTime() + offset * 60000).toISOString().slice(0, 19);
}

// ==========================================
// Routes API 回傳 → LegOption（伺服器端用）
// ==========================================

/** Routes API 的車種對到我們的交通方式 */
export function mapVehicle(type: string | undefined): TransportMode {
  switch (type) {
    case "SUBWAY": return "subway";
    case "BUS": case "INTERCITY_BUS": case "TROLLEYBUS": case "SHARE_TAXI": return "bus";
    case "TRAM": case "LIGHT_RAIL": return "tram";
    case "MONORAIL": return "monorail";
    case "FERRY": return "ferry";
    case "CABLE_CAR": case "GONDOLA_LIFT": case "FUNICULAR": return "ropeway";
    default: return "rail";
  }
}

interface GoogleStop { name?: string; location?: { latLng?: { latitude?: number; longitude?: number } } }

/** 上下車站（v3.1）：判斷區間、區域型涵蓋用。沒有站名就不給，引擎會當作判斷不了 */
function googleStop(s?: GoogleStop): LegStop | undefined {
  if (!s?.name) return undefined;
  const ll = s.location?.latLng;
  return { name: s.name, ...(ll?.latitude !== undefined && ll?.longitude !== undefined ? { lat: ll.latitude, lng: ll.longitude } : {}) };
}

/** 羅馬機場站與特米尼站。兩站在 1 公里內都算（Google 的站點座標會差幾百公尺） */
const FIUMICINO = { lat: 41.7934, lng: 12.2521 }, ROMA_TERMINI = { lat: 41.9010, lng: 12.5018 };
/** Leonardo Express 官方時間 32 分鐘；區域車繞別站、要更久 */
const LEONARDO_MAX_MINUTES = 40;

/**
 * 荷蘭 Intercity Direct（2027-01-01 實查）：Google 只寫起訖站，看不出是要補 €3 的高速線班次。
 * 只有坐過史基浦～鹿特丹這一段才要補（Interrail 訂位費頁），所以要看一端在鹿特丹以南、另一端在史基浦以北。
 */
const ROTTERDAM = { lat: 51.9246, lng: 4.4690 }, BREDA = { lat: 51.5955, lng: 4.7800 };
/** 走高速線到鹿特丹的最長分鐘數：實查史基浦 26、Zuid 34，繞海牙的慢車要多 20 分左右，取中間。到布雷達再加 30 */
const HSL_NORTH = [{ at: { lat: 52.3094, lng: 4.7618 }, max: 36 }, { at: { lat: 52.3389, lng: 4.8724 }, max: 45 }];
const ROTTERDAM_TO_BREDA_MINUTES = 30;
/** 史基浦最南，再往北的站（阿爾梅勒、阿默斯福特…）緯度都比它高。海牙、萊頓都在它南邊 */
const SCHIPHOL_MIN_LAT = 52.29;
/** 實查走高速線的三條路線。更北的站沒有逐站的車程，靠路線名認 */
const HSL_LINES = [["Breda", "Amersfoort"], ["Rotterdam", "Lelystad"], ["Rotterdam", "Groningen"]];
/** 布魯塞爾機場站：上車或下車是這一站就要付 Diabolo 附加費 €6.4，路過不用。Google 的車名不會寫 */
const BRUSSELS_AIRPORT = { lat: 50.8986, lng: 4.4823 };

/**
 * Google 寫錯、或沒寫出要另外付錢的車名，照起訖站改回來（規則 4.15.11，2026-12-31、2027-01-01 實查）。
 * 羅馬機場直達特米尼的 32 分鐘班次就是 Leonardo Express，Google 卻寫「Regionale Veloce」（快速區域車）：
 * 不改的話，條款寫明不含 Leonardo Express 的義大利通票會把這段算成免費。荷蘭、比利時的附加費同理。
 * 在這裡改、不在引擎裡改：引擎拿到的就是對的車名，畫面顯示的也才是旅客會看到的車。
 * 原本的起訖站留在前面：旅客在月台要靠它找車，放進括號的話畫面會藏起來
 */
function fixLineName(line: string, operator: string, mode: TransportMode, minutes: number, from?: LegStop, to?: LegStop): string {
  if (mode !== "rail") return line;
  const near = (s: LegStop | undefined, at: { lat: number; lng: number }) => s?.lat !== undefined && s.lng !== undefined && distanceKm({ lat: s.lat, lng: s.lng }, at) <= 1;
  const airportLine = (near(from, FIUMICINO) && near(to, ROMA_TERMINI)) || (near(from, ROMA_TERMINI) && near(to, FIUMICINO));
  if (airportLine && minutes <= LEONARDO_MAX_MINUTES) return "Leonardo Express";
  if (near(from, BRUSSELS_AIRPORT) || near(to, BRUSSELS_AIRPORT)) return `${line}・Diabolo 附加費`;
  const direct = (south: LegStop | undefined, north: LegStop | undefined) => {
    const breda = near(south, BREDA);
    if (!breda && !near(south, ROTTERDAM)) return false;
    if (north?.lat === undefined || north.lat < SCHIPHOL_MIN_LAT) return false;
    return HSL_LINES.some(ends => ends.every(e => line.includes(e)))
      || HSL_NORTH.some(h => near(north, h.at) && minutes <= h.max + (breda ? ROTTERDAM_TO_BREDA_MINUTES : 0));
  };
  // Eurocity Direct（ECD）車名本來就寫得出來，不用改
  const isNs = operator.split(" / ").some(o => canonicalOperator(o) === "Nederlandse Spoorwegen");
  if (isNs && !line.includes("ECD") && (direct(from, to) || direct(to, from))) return `${line}・Intercity Direct`;
  return line;
}

interface RoutesApiRoute {
  duration?: string;
  travelAdvisory?: { transitFare?: { units?: string; nanos?: number } };
  legs?: {
    steps?: {
      travelMode?: string;
      staticDuration?: string;
      transitDetails?: {
        transitLine?: {
          name?: string;
          nameShort?: string;
          agencies?: { name?: string }[];
          vehicle?: { type?: string };
        };
        stopDetails?: { departureStop?: GoogleStop; arrivalStop?: GoogleStop };
      };
    }[];
  }[];
}

export function toLegOptions(routes: RoutesApiRoute[]): LegOption[] {
  const seconds = (d?: string) => (d ? parseInt(d, 10) || 0 : 0);
  const options = routes.map(r => {
    const steps = (r.legs ?? []).flatMap(l => l.steps ?? [])
      .filter(s => s.travelMode === "TRANSIT" && s.transitDetails?.transitLine)
      .map(s => {
        const line = s.transitDetails!.transitLine!;
        const mode = mapVehicle(line.vehicle?.type), minutes = Math.round(seconds(s.staticDuration) / 60);
        const from = googleStop(s.transitDetails?.stopDetails?.departureStop), to = googleStop(s.transitDetails?.stopDetails?.arrivalStop);
        const operatorName = (line.agencies ?? []).map(a => a.name).filter(Boolean).join(" / ");
        return {
          mode,
          operatorName,
          lineName: fixLineName(line.name ?? line.nameShort ?? "", operatorName, mode, minutes, from, to),
          minutes,
          ...withStops(from, to),
        };
      });
    // 票價分成整數（units）與小數（nanos，十億分之一）兩欄。2026-12-30 前只讀整數，€1.90 會變成 €1、
    // 不到 1 元的會整個不見，歐美地區的自付車資因此算太低
    const f = r.travelAdvisory?.transitFare;
    const fare = f && (f.units !== undefined || f.nanos !== undefined) ? Math.round((Number(f.units ?? 0) + (f.nanos ?? 0) / 1e9) * 100) / 100 : undefined;
    return {
      minutes: Math.round(seconds(r.duration) / 60),
      // Google 的長途票價多半是當下的特價，記下來源，畫面才能提醒（規則 4.24，決定 114）
      ...(fare !== undefined ? { fare, liveFare: true as const } : {}),
      steps,
    };
  });
  // 只有步行的走法：短的（20 分內）保留，代表走路就到；長的（例如大阪「步行 59 分」）不算
  const withTransit = options.filter(o => o.steps.length > 0 || o.minutes <= WALK_ONLY_MAX_MINUTES);
  // 同樣的走法（同業者、同路線）只留最快的一條
  const seen = new Set<string>();
  return withTransit
    .sort((a, b) => a.minutes - b.minutes)
    .filter(o => {
      const sig = o.steps.map(s => `${s.operatorName}|${s.lineName}`).join(">");
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    })
    .slice(0, 3);
}

/** 只有步行時，多久以內算「走路就到」 */
const WALK_ONLY_MAX_MINUTES = 20;
/** 一種走法裡步行加總超過這個值，代表中間缺了巴士之類的段（NAVITIME 免費版沒有巴士），不採用 */
const MAX_WALK_MINUTES_IN_OPTION = 30;

// ==========================================
// NAVITIME 回傳 → LegOption（伺服器端用）
// ==========================================

interface NavitimeSection {
  type?: string;
  /** type = "point" 時：站名與座標 */
  name?: string;
  coord?: { lat?: number; lon?: number };
  move?: string;
  time?: number;
  line_name?: string;
  transport?: { company?: { name?: string } };
}

export interface NavitimeItem {
  summary?: { move?: { fare?: { unit_0?: number }; reference_fare?: { lowest_total_ticket?: number } } };
  sections?: NavitimeSection[];
}

function navitimeStop(s?: NavitimeSection): LegStop | undefined {
  // 起點與終點是經緯度查詢，NAVITIME 會回 "start"、"goal" 這類名字，不是車站
  if (!s || s.type !== "point" || !s.name || s.name === "start" || s.name === "goal") return undefined;
  return { name: s.name, ...(s.coord?.lat !== undefined && s.coord?.lon !== undefined ? { lat: s.coord.lat, lng: s.coord.lon } : {}) };
}

/** NAVITIME 的移動種別對到我們的交通方式。地鐵與市電都叫 local_train，要看路線名 */
function navitimeMode(move: string | undefined, line: string): TransportMode {
  if (move === "shuttle_bus" || move === "local_bus" || move === "highway_bus") return "bus";
  if (move === "ferry") return "ferry";
  // 富山市電的環狀線、高岡的萬葉線不帶「市電」字樣（2026-12-30 實際查過）。環狀線要連公司名一起看，大阪環狀線是火車
  // 都電荒川線的正式名稱是「東京さくらトラム（都電荒川線）」，兩種寫法都要認（2026-12-31）
  if (/市電|都電|さくらトラム|路面|電車.*系統|系統$|富山地方鉄道環状線|万葉線/.test(line)) return "tram";
  // 舍人線雖然寫「都営」，不是地鐵：當成地鐵的話，只含地鐵的 Tokyo Subway Ticket 會把它算成免費（2026-12-31 實查）
  if (/舎人ライナー/.test(line)) return "rail";
  // 括號裡是補充說明，先去掉再看：「近鉄京都線急行（地下鉄直通）」是近鐵的火車。
  // Osaka Metro 的線名是英文字「OsakaMetro御堂筋線」，沒列的話會變成火車，大阪的地鐵一日券全部對不上（2026-12-31 實查）
  if (/地下鉄|市営.*線|メトロ|OsakaMetro|都営/.test(line.replace(/（[^）]*）/g, ""))) return "subway";
  if (/ロープウェイ|ケーブル/.test(line)) return "ropeway";
  return "rail";
}

export function toLegOptionsNavitime(items: NavitimeItem[]): LegOption[] {
  const options: LegOption[] = [];
  for (const item of items) {
    const sections = (item.sections ?? []).filter(s => s.type === "move");
    if (sections.some(s => s.move === "domestic_flight")) continue; // 不推薦搭飛機
    const walk = sections.filter(s => s.move === "walk").reduce((n, s) => n + (s.time ?? 0), 0);
    const rides = sections.filter(s => s.move !== "walk" && s.transport);
    if (walk > MAX_WALK_MINUTES_IN_OPTION) continue;
    if (rides.length === 0 && walk > WALK_ONLY_MAX_MINUTES) continue;
    const fare = item.summary?.move?.reference_fare?.lowest_total_ticket ?? item.summary?.move?.fare?.unit_0;
    // NAVITIME 的 sections 是「站點、移動、站點、移動…」交錯，每段搭車的前後站點就是上下車站
    const all = item.sections ?? [];
    const stopsOf = (s: NavitimeSection) => {
      const i = all.indexOf(s);
      return withStops(navitimeStop(all[i - 1]), navitimeStop(all[i + 1]));
    };
    options.push({
      // 各段時間加總：NAVITIME 的總時間含等車，而且是平均時間不是班表
      minutes: sections.reduce((n, s) => n + (s.time ?? 0), 0),
      ...(fare !== undefined ? { fare } : {}),
      steps: rides.map(s => ({
        mode: navitimeMode(s.move, s.line_name ?? ""),
        operatorName: s.transport?.company?.name ?? "",
        lineName: s.line_name ?? "",
        minutes: s.time ?? 0,
        ...stopsOf(s),
      })),
    });
  }
  const seen = new Set<string>();
  return options
    .sort((a, b) => a.minutes - b.minutes)
    .filter(o => {
      const sig = o.steps.map(s => `${s.operatorName}|${s.lineName}`).join(">") || "walk";
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    })
    .slice(0, 3);
}
