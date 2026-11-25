import type { ItineraryDay, LegOption, Lodging, ManualRoute, SearchResults, TransportMode } from "../types/schema";

/**
 * 從行程產生要查的路段（模組 5B、5C）。純函式，前端與驗收腳本都能用。
 *
 * 規則（Schema v3「5B／5C 的實際落地」）：
 *  - 只有填了住宿（或沿用前一晚住宿）的日子才產生路段；沒有住宿就沒有起終點，沿用「搭 N 趟」
 *  - 路段：出發地（預設前一晚住宿）→ 各景點（照順序）→ 結束地（預設今晚住宿）。
 *    換城市但沒排景點的那天，也會有一段長途（決定 16）
 *  - 住宿有座標就用座標（Geocoding，決定 15）；沒有座標時，Google 用地址文字、NAVITIME 用城市大站
 *  - 路線 API 查不到的觀光巴士用手動資料；只有一端在範圍內就拆成兩段
 *  - 出發時間：每天一個（預設 09:00）。有人填了停留時間，才一路推算每段幾點出發（決定 14）
 */

export type Endpoint = { address: string } | { lat: number; lng: number };

export interface LegRequest {
  /** 快取用的鍵：起點＋終點＋出發時間（整點） */
  key: string;
  dayIndex: number;
  fromName: string;
  toName: string;
  origin: Endpoint;
  destination: Endpoint;
  /** ISO 8601，UTC */
  departureTime: string;
  provider: "google" | "navitime";
  /** 有值代表用手動資料，不用查 API */
  manual?: { options: LegOption[] };
}

const DEFAULT_START = "09:00";
/** 有人填了停留時間時，沒填的景點用這個值推算 */
const DEFAULT_STAY_MINUTES = 90;
/** 推算時還不知道路段要多久，先用這個值 */
const ASSUMED_LEG_MINUTES = 30;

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

type Point = { name: string; at: Endpoint; stay?: number };

function lodgingPoint(l: Lodging, data: SearchResults, provider: "google" | "navitime"): Point | undefined {
  if (l.lat !== undefined && l.lng !== undefined) return { name: l.name, at: { lat: l.lat, lng: l.lng } };
  if (provider === "google") return { name: l.name, at: { address: l.name } };
  // NAVITIME 只吃座標。沒有座標時用住宿城市的交通大站（決定 10 的備案）
  const city = data.cities.find(c => c.cityName === l.cityName) ?? data.cities[0];
  return city ? { name: `${l.name}（以${city.hub.name}估算）`, at: { lat: city.hub.lat, lng: city.hub.lng } } : undefined;
}

export function buildLegRequests(
  days: ItineraryDay[],
  data: SearchResults,
  startDate: string | undefined,
  today: Date = new Date()
): LegRequest[] {
  const provider = data.locationInfo.routeProvider ?? "google";
  const lodging = effectiveLodging(days);
  const offset = data.locationInfo.utcOffsetMinutes ?? 540;
  const hubs = new Map(data.hubs.map(h => [h.id, h]));
  const places = new Map<string, { name: string; at: Endpoint }>();
  for (const a of data.attractions) {
    if (!a.location) continue;
    for (const t of a.ticketOptions) places.set(t.id, { name: shortName(a.name), at: { lat: a.location.lat, lng: a.location.lng } });
  }

  const sorted = [...days].sort((a, b) => a.dayIndex - b.dayIndex);
  const requests: LegRequest[] = [];
  for (let di = 0; di < sorted.length; di++) {
    const day = sorted[di];
    const tonight = lodging.get(day.dayIndex);
    const lastNight = di > 0 ? lodging.get(sorted[di - 1].dayIndex) : undefined;
    // 沒有任何住宿資訊，也沒選起訖點：沒有起終點，沿用趟數
    if (!tonight && !lastNight && !day.startFrom && !day.endAt) continue;

    const hubPoint = (id?: string): Point | undefined => {
      const h = id ? hubs.get(id) : undefined;
      return h ? { name: h.name, at: { lat: h.lat, lng: h.lng } } : undefined;
    };
    const start = hubPoint(day.startFrom) ?? (lastNight ? lodgingPoint(lastNight, data, provider) : undefined)
      ?? (tonight ? lodgingPoint(tonight, data, provider) : undefined);
    // 結束地：選了就用，沒選就回今晚住宿（含沿用前一晚）。最後一天要去機場，選「結束於 新千歲機場」
    const end = hubPoint(day.endAt) ?? (tonight ? lodgingPoint(tonight, data, provider) : undefined);

    const stops: Point[] = [];
    for (const item of day.items) {
      if (item.type === "ticket") {
        const p = places.get(item.refId);
        if (p) stops.push({ ...p, stay: item.stayMinutes });
      } else if (item.type === "place" && item.reason !== "other_region" && item.lat !== undefined && item.lng !== undefined) {
        // 沒有門票的地點（v3.5）：有座標就當一站。別的地區的不算（決定 39a），不然會出現「函館飯店 → 首爾」
        stops.push({ name: item.name, at: { lat: item.lat, lng: item.lng }, stay: item.stayMinutes });
      }
    }

    const route: Point[] = [...(start ? [start] : []), ...stops, ...(end ? [end] : [])];
    if (route.length < 2) continue;
    if (stops.length === 0 && start && end && endpointKey(start.at) === endpointKey(end.at)) continue;

    const cascade = day.items.some(i => (i.type === "ticket" || i.type === "custom" || i.type === "place") && i.stayMinutes);
    const date = travelDate(startDate, day.dayIndex, today, offset);
    let minutesFromStart = 0;

    for (let i = 0; i < route.length - 1; i++) {
      const from = route[i];
      const to = route[i + 1];
      if (cascade && i > 0) minutesFromStart += ASSUMED_LEG_MINUTES + (from.stay ?? DEFAULT_STAY_MINUTES);
      const departure = localToUtc(date, day.startTime ?? DEFAULT_START, minutesFromStart, offset);
      for (const piece of splitByManualRoutes(from, to, data.manualRoutes ?? [])) {
        requests.push({
          key: `${provider}:${endpointKey(piece.from.at)}→${endpointKey(piece.to.at)}@${departure.slice(0, 13)}`,
          dayIndex: day.dayIndex,
          fromName: piece.from.name,
          toName: piece.to.name,
          origin: piece.from.at,
          destination: piece.to.at,
          departureTime: departure,
          provider,
          ...(piece.manual ? { manual: { options: piece.manual } } : {}),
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

/** 景點名稱去掉括號裡的英文，路段標籤才不會太長 */
function shortName(name: string): string {
  return name.replace(/\s*[（(].*[）)]\s*$/, "");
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
        return {
          mode: mapVehicle(line.vehicle?.type),
          operatorName: (line.agencies ?? []).map(a => a.name).filter(Boolean).join(" / "),
          lineName: line.name ?? line.nameShort ?? "",
          minutes: Math.round(seconds(s.staticDuration) / 60),
          ...withStops(googleStop(s.transitDetails?.stopDetails?.departureStop), googleStop(s.transitDetails?.stopDetails?.arrivalStop)),
        };
      });
    const fareUnits = r.travelAdvisory?.transitFare?.units;
    return {
      minutes: Math.round(seconds(r.duration) / 60),
      ...(fareUnits !== undefined ? { fare: Number(fareUnits) } : {}),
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

interface NavitimeItem {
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
  if (/市電|路面|電車.*系統|系統$/.test(line)) return "tram";
  if (/地下鉄|市営.*線|メトロ|都営/.test(line)) return "subway";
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
