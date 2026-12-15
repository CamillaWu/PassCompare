import type { CityInfo, FareCap, LegInput, LegOption, StationZone } from "../types/schema";
import { matchOperator, matchStation } from "./name-match";
import { distanceKm } from "../transport/legs";

/**
 * 交通封頂（契約 v3.27，決定 63，2026-12-10 Camilla 選乙＝封頂＋倫敦分區）
 *
 * 倫敦、紐約搭車是刷感應卡，系統自動把一天（或一週）的車錢封頂。引擎原本每段車錢直接加總，
 * 倫敦一天搭 6 趟會算成約 £18，實際只扣 £8.90。這裡在每個方案算完「哪幾段要自付」之後，
 * 把自付的段套上限，回傳折回多少。純規則計算，不呼叫 AI。
 *
 * 只看自付的段：被通票涵蓋的段現實中沒刷卡，不進封頂。所以通票省的錢是「封頂後的自付」減掉的部分，不會被高估。
 */

/** 一個要套封頂的自付單位：一段車，或「搭 N 趟」的一天 */
export interface CapUnit {
  dayIndex: number;
  /** 當天 0:00 起的分鐘數；不知道就是 undefined（算當天） */
  departMinute?: number;
  cityName?: string;
  cost: number;
  /** 一段車才有：每一小段，判斷業者、交通方式、分區 */
  steps?: LegOption["steps"];
  /** 「搭 N 趟」的日子：沒有車站，只進不限交通方式的上限，分區當對不到（用最高一級） */
  rides?: true;
}

export interface CapRebate {
  /** 折回記在哪一天（週封頂記在那一週最後搭車的那天） */
  dayIndex: number;
  capName: string;
  amount: number;
  /** 收據一句話，例「第 2 天 1～3 區每日上限 £10.50」 */
  detail: string;
}

export interface CapResult {
  rebates: CapRebate[];
  /** 寫進計算前提的事：對不到分區、超出分區、沒日期的週封頂 */
  notes: string[];
}

/** 城市中心多遠以內的路段算這個城市（當天沒有城市時才用） */
const CITY_RADIUS_KM = 50;

type Zone = number | "unknown";

interface Item {
  members: CapUnit[];
  cost: number;
  /** 套用分區時最遠到第幾區。只搭公車、電車的是 0（不影響分區） */
  zone: Zone;
  /** 交通日（倫敦凌晨 04:29 前算前一天） */
  day: number;
}

export function applyFareCaps(
  units: CapUnit[],
  cities: CityInfo[] | undefined,
  dates?: Map<number, Date>,
  sym = ""
): CapResult {
  const rebates: CapRebate[] = [];
  const notes = new Set<string>();
  const capped = (cities ?? []).filter(c => c.fareCaps?.length);
  if (capped.length === 0 || units.length === 0) return { rebates, notes: [] };

  for (const city of capped) {
    const caps = city.fareCaps!;
    const mine = units.filter(u => unitCity(u, cities!) === city.cityName && u.cost > 0);
    if (mine.length === 0) continue;
    const zoneCache = new Map<CapUnit, Zone>();
    const zoneOf = (u: CapUnit) => {
      if (!zoneCache.has(u)) zoneCache.set(u, unitZone(u, city.fareZones));
      return zoneCache.get(u)!;
    };
    const dayStart = parseHhmm(caps.find(c => c.dayStartsAt)?.dayStartsAt) ?? 0;
    const transitDay = (u: CapUnit) =>
      u.departMinute !== undefined && u.departMinute < dayStart ? Math.max(1, u.dayIndex - 1) : u.dayIndex;
    let items: Item[] = mine.map(u => ({ members: [u], cost: u.cost, zone: zoneOf(u), day: transitDay(u) }));

    const ctx = { notes, rebates, sym };
    // 1. 每日：同一個交通日一組
    const daily = caps.filter(c => c.period === "day");
    if (daily.length) {
      const byDay = groupBy(items, i => i.day);
      items = [...byDay.values()].flatMap(group => applyGroup(group, daily, ctx, g => `第 ${lastDay(g)} 天`));
    }
    // 2. 週一到週日
    const weekly = caps.filter(c => c.period === "calendar_week");
    if (weekly.length) items = applyCalendarWeeks(items, weekly, ctx, dates);
    // 3. 第一次刷卡起 7 天
    const rolling = caps.filter(c => c.period === "rolling_7_days");
    if (rolling.length) items = applyRolling(items, rolling, ctx);
  }
  return { rebates, notes: [...notes] };
}

/** 一組項目（同一天、同一週…）套上限：範圍小的上限先套，再併進範圍大的 */
function applyGroup(
  group: Item[],
  caps: FareCap[],
  ctx: { notes: Set<string>; rebates: CapRebate[]; sym: string },
  label: (g: Item[]) => string
): Item[] {
  let items = [...group];
  // 範圍小的先套（倫敦只搭公車的上限 £5.55 先套，再併進含地鐵的 £8.90）
  const order = [...caps].sort((a, b) => items.filter(i => eligible(i, a)).length - items.filter(i => eligible(i, b)).length);
  for (const cap of order) {
    const elig = items.filter(i => eligible(i, cap));
    if (elig.length === 0) continue;
    const sum = elig.reduce((s, i) => s + i.cost, 0);
    const zone = maxZone(elig);
    const tier = tierFor(cap, zone);
    if (zone === "unknown" && cap.tiers.some(t => t.maxZone !== undefined)) {
      ctx.notes.add(`${cap.name}：有車站對不到分區，當天用最高一級（${tierText(cap, cap.tiers[cap.tiers.length - 1], ctx.sym)}），寧可多算一點自付車錢`);
    }
    if (tier === null) {
      ctx.notes.add(`${cap.name}：有一天坐到 ${cap.tiers[cap.tiers.length - 1].maxZone} 區以外，那天不套上限（7 區以外另有尖峰離峰上限，沒收），照每段車錢算`);
    }
    const cost = tier !== null && sum > tier.amount ? tier.amount : sum;
    if (cost < sum) {
      const members = elig.flatMap(i => i.members);
      ctx.rebates.push({
        dayIndex: Math.max(...members.map(m => m.dayIndex)),
        capName: cap.name,
        amount: round2(sum - cost),
        detail: `${label(elig)}：${cap.name}${tier!.maxZone ? `（1～${tier!.maxZone} 區）` : ""}上限 ${ctx.sym}${tier!.amount}，原本 ${ctx.sym}${round2(sum)}`,
      });
    }
    const merged: Item = { members: elig.flatMap(i => i.members), cost, zone, day: Math.min(...elig.map(i => i.day)) };
    items = [...items.filter(i => !elig.includes(i)), merged];
  }
  return items;
}

/**
 * 週一到週日。有出發日期就照真的星期分；沒有就試 7 種對齊、取自付最少的
 * （對自付偏省的算法，寫進計算前提：沒日期不知道哪天是週一）
 */
function applyCalendarWeeks(
  items: Item[],
  caps: FareCap[],
  ctx: { notes: Set<string>; rebates: CapRebate[]; sym: string },
  dates?: Map<number, Date>
): Item[] {
  const run = (weekOf: (day: number) => number, out: CapRebate[]) => {
    const local = { notes: new Set<string>(), rebates: out, sym: ctx.sym };
    const groups = groupBy(items, i => weekOf(i.day));
    const result = [...groups.values()].flatMap(g => applyGroup(g, caps, local, x => `第 ${Math.min(...x.map(i => i.day))}～${lastDay(x)} 天這一週`));
    return { result, notes: local.notes };
  };
  const firstDate = dates?.get(1);
  if (firstDate) {
    // 第 1 天是星期幾（週一＝0），第 N 天落在第幾週
    const mon0 = (firstDate.getUTCDay() + 6) % 7;
    const out: CapRebate[] = [];
    const r = run(day => Math.floor((day - 1 + mon0) / 7), out);
    ctx.rebates.push(...out);
    r.notes.forEach(n => ctx.notes.add(n));
    return r.result;
  }
  let best: { result: Item[]; out: CapRebate[]; notes: Set<string> } | undefined;
  for (let offset = 0; offset < 7; offset++) {
    const out: CapRebate[] = [];
    const r = run(day => Math.floor((day - 1 + offset) / 7), out);
    const saved = out.reduce((s, x) => s + x.amount, 0);
    if (!best || saved > best.out.reduce((s, x) => s + x.amount, 0)) best = { result: r.result, out, notes: r.notes };
  }
  ctx.rebates.push(...best!.out);
  best!.notes.forEach(n => ctx.notes.add(n));
  if (best!.out.length) ctx.notes.add(`沒有填出發日期，不知道哪天是週一：週上限照最省的對齊方式算（實際可能少折一點）`);
  return best!.result;
}

/** 第一次刷卡起 7 天：從最早一筆起算，7 天到了，下一筆再重新起算 */
function applyRolling(
  items: Item[],
  caps: FareCap[],
  ctx: { notes: Set<string>; rebates: CapRebate[]; sym: string }
): Item[] {
  const sorted = [...items].sort((a, b) => a.day - b.day);
  const out: Item[] = [];
  let i = 0;
  while (i < sorted.length) {
    const start = sorted[i].day;
    const window = sorted.slice(i).filter(x => x.day < start + 7);
    out.push(...applyGroup(window, caps, ctx, () => `第 ${start}～${start + 6} 天`));
    i += window.length;
  }
  return out;
}

/** 這個項目能不能進這個上限：每一個單位的每一小段都要符合業者與交通方式 */
function eligible(item: Item, cap: FareCap): boolean {
  return item.members.every(u => {
    if (u.rides) return !cap.modes; // 搭 N 趟不知道搭什麼，只進不限交通方式的上限
    if (!u.steps?.length) return false;
    return u.steps.every(s =>
      (!cap.modes || cap.modes.includes(s.mode)) && matchOperator(s.operatorName, cap.operators) !== "unmatched");
  });
}

/** 分區上限：對不到分區用最高一級；超過最大分區回 null（不封頂） */
function tierFor(cap: FareCap, zone: Zone): FareCap["tiers"][number] | null {
  const tiers = [...cap.tiers].sort((a, b) => (a.maxZone ?? 0) - (b.maxZone ?? 0));
  if (tiers.every(t => t.maxZone === undefined)) return tiers[0];
  if (zone === "unknown") return tiers[tiers.length - 1];
  return tiers.find(t => t.maxZone === undefined || t.maxZone >= zone) ?? null;
}

function tierText(cap: FareCap, t: FareCap["tiers"][number], sym: string) {
  return `${t.maxZone ? `1～${t.maxZone} 區 ` : ""}${sym}${t.amount}`;
}

function maxZone(items: Item[]): Zone {
  if (items.some(i => i.zone === "unknown")) return "unknown";
  return Math.max(0, ...items.map(i => i.zone as number));
}

/**
 * 一個單位最遠到第幾區。公車、電車不看分區（TfL 公車單一票價）；其他每段的上下車站都要對得到。
 * 交界站算便宜的那區（TfL 照較便宜的區收）。城市沒有分區資料時一律 0
 */
function unitZone(u: CapUnit, zones?: StationZone[]): Zone {
  if (!zones?.length) return 0;
  if (u.rides) return "unknown";
  let max = 0;
  const terms = zones.map(z => ({ nameInTerms: z.name, aliases: z.aliases, lat: z.lat, lng: z.lng }));
  for (const s of u.steps ?? []) {
    if (s.mode === "bus" || s.mode === "tram") continue;
    for (const stop of [s.fromStop, s.toStop]) {
      if (!stop) return "unknown";
      const m = matchStation(stop, terms);
      if (m.method === "unmatched") return "unknown";
      const z = zones.find(x => x.name === m.station)!;
      max = Math.max(max, z.alsoZone ? Math.min(z.zone, z.alsoZone) : z.zone);
    }
  }
  return max;
}

/** 單位屬於哪個城市：當天的城市；沒有就看起點離哪個城市中心最近（50 公里內） */
function unitCity(u: CapUnit, cities: CityInfo[]): string | undefined {
  if (u.cityName) return u.cityName;
  const stop = u.steps?.[0]?.fromStop;
  if (stop?.lat === undefined || stop.lng === undefined) return undefined;
  const near = cities
    .map(c => ({ c, d: distanceKm({ lat: stop.lat!, lng: stop.lng! }, c.center) }))
    .filter(x => x.d <= CITY_RADIUS_KM)
    .sort((a, b) => a.d - b.d)[0];
  return near?.c.cityName;
}

export function legUnit(leg: LegInput, option: LegOption, cost: number, cityName?: string): CapUnit {
  return { dayIndex: leg.dayIndex, departMinute: leg.departMinute, cityName, cost, steps: option.steps };
}

function parseHhmm(s?: string): number | undefined {
  if (!s) return undefined;
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
}

function groupBy<T, K>(xs: T[], key: (x: T) => K): Map<K, T[]> {
  const m = new Map<K, T[]>();
  for (const x of xs) m.set(key(x), [...(m.get(key(x)) ?? []), x]);
  return m;
}

const lastDay = (items: Item[]) => Math.max(...items.flatMap(i => i.members.map(m => m.dayIndex)));
const round2 = (n: number) => Math.round(n * 100) / 100;
