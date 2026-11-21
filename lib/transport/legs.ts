import type { ItineraryDay, LegOption, SearchResults, TransportMode } from "../types/schema";

/**
 * 從行程產生要查的路段（模組 5B）。純函式，前端與驗收腳本都能用。
 *
 * 規則（Schema v3「5B 的實際落地」）：
 *  - 只有填了住宿（或沿用前一晚住宿）的日子才產生路段；沒有住宿就沒有起終點，沿用「搭 N 趟」
 *  - 路段：住宿 → 各景點（照順序）→ 當晚住宿。沒有位置的項目（自訂項目）跳過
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
}

const DEFAULT_START = "09:00";
/** 有人填了停留時間時，沒填的景點用這個值推算 */
const DEFAULT_STAY_MINUTES = 90;
/** 推算時還不知道路段要多久，先用這個值 */
const ASSUMED_LEG_MINUTES = 30;

/** 每天實際的住宿：沒填就沿用前一晚 */
export function effectiveLodging(days: ItineraryDay[]): Map<number, string | undefined> {
  const out = new Map<number, string | undefined>();
  let last: string | undefined;
  for (const d of [...days].sort((a, b) => a.dayIndex - b.dayIndex)) {
    if (d.lodging?.name) last = d.lodging.name;
    out.set(d.dayIndex, last);
  }
  return out;
}

export function buildLegRequests(
  days: ItineraryDay[],
  data: SearchResults,
  startDate: string | undefined,
  today: Date = new Date()
): LegRequest[] {
  const lodging = effectiveLodging(days);
  const offset = data.locationInfo.utcOffsetMinutes ?? 540;
  const places = new Map<string, { name: string; at: Endpoint }>();
  for (const a of data.attractions) {
    if (!a.location) continue;
    for (const t of a.ticketOptions) places.set(t.id, { name: shortName(a.name), at: { lat: a.location.lat, lng: a.location.lng } });
  }

  const requests: LegRequest[] = [];
  for (const day of [...days].sort((a, b) => a.dayIndex - b.dayIndex)) {
    const home = lodging.get(day.dayIndex);
    if (!home) continue;

    const stops: { name: string; at: Endpoint; stay?: number }[] = [];
    for (const item of day.items) {
      if (item.type !== "ticket") continue;
      const p = places.get(item.refId);
      if (p) stops.push({ ...p, stay: item.stayMinutes });
    }
    if (stops.length === 0) continue;

    const route = [{ name: home, at: { address: home } as Endpoint }, ...stops, { name: home, at: { address: home } as Endpoint }];
    const cascade = day.items.some(i => (i.type === "ticket" || i.type === "custom") && i.stayMinutes);
    const date = travelDate(startDate, day.dayIndex, today, offset);
    let minutesFromStart = 0;

    for (let i = 0; i < route.length - 1; i++) {
      const from = route[i];
      const to = route[i + 1];
      if (cascade && i > 0) minutesFromStart += ASSUMED_LEG_MINUTES + ((from as { stay?: number }).stay ?? DEFAULT_STAY_MINUTES);
      const departure = localToUtc(date, day.startTime ?? DEFAULT_START, minutesFromStart, offset);
      requests.push({
        key: `${endpointKey(from.at)}→${endpointKey(to.at)}@${departure.slice(0, 13)}`,
        dayIndex: day.dayIndex,
        fromName: from.name,
        toName: to.name,
        origin: from.at,
        destination: to.at,
        departureTime: departure,
      });
    }
  }
  return requests;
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
 * 有出發日期就用；沒有、或日期已經過了（Routes API 不能查過去），就用下一個平日。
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
        };
      });
    const fareUnits = r.travelAdvisory?.transitFare?.units;
    return {
      minutes: Math.round(seconds(r.duration) / 60),
      ...(fareUnits !== undefined ? { fare: Number(fareUnits) } : {}),
      steps,
    };
  });
  // 只有步行的走法不算大眾運輸（例如大阪那兩段「步行 59 分」），交給引擎當作查不到
  const withTransit = options.filter(o => o.steps.length > 0);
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
