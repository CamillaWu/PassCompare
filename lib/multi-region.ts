import { getMockData } from "./mock/data";
import { findRegion, REGIONS } from "./regions";
import type { ItineraryDay, ItineraryItem, SearchResults } from "./types/schema";

/**
 * 一份行程跨好幾個地區（UJM B 站第一步，2026-11-26 Camilla）。
 *
 * 分段規則看「有沒有票跨過這些地區」，不看貨幣（Camilla 選甲，起因是歐洲常有跨國家的票）：
 * 預設每個地區各自比價；有一張通票同時出現在兩個地區的資料包裡，這兩個地區就合成同一段。
 * 不同貨幣合成一段要先換匯才比得出排名，現在的資料還沒有這種票，遇到時先分開比並說明（還沒做）。
 */
export interface Segment {
  /** 這一段包含的地區 */
  regionKeys: string[];
  /** 「東京」「北海道・東京」 */
  name: string;
  /** 合併後的資料包 */
  data: SearchResults;
  /** 只留這一段的項目；第幾天照原本的，沒有項目的天拿掉 */
  days: ItineraryDay[];
  /** 不同貨幣的地區被跨區通票連起來，但還不會換匯比，先分開比 */
  splitByCurrency?: boolean;
}

/** 資料包快取：示範資料在前端就拿得到（之後換成背景讀取） */
const packs = new Map<string, SearchResults>();
/** 驗收測試用：換掉某個地區的資料包（例如造一張跨區通票） */
export function setRegionDataForTest(key: string, data: SearchResults | undefined) {
  if (data) packs.set(key, data); else packs.delete(key);
}
export function regionData(key: string): SearchResults {
  if (!packs.has(key)) packs.set(key, getMockData(key));
  return packs.get(key)!;
}

/** 票券 id 屬於哪個地區 */
function ticketRegion(ticketId: string): string | undefined {
  for (const r of REGIONS) {
    if (regionData(r.key).attractions.some(a => a.ticketOptions.some(t => t.id === ticketId))) return r.key;
  }
  return undefined;
}

/** 行程項目屬於哪個地區；搭一趟車、自訂項目沒有地區，跟著那天 */
export function itemRegion(item: ItineraryItem): string | undefined {
  if (item.type === "ticket") return ticketRegion(item.refId);
  if (item.type === "place") {
    if (item.reason === "other_region" && item.regionName) return REGIONS.find(r => r.name === item.regionName)?.key;
    if (item.lat !== undefined && item.lng !== undefined) return findRegion({ lat: item.lat, lng: item.lng })?.key;
  }
  return undefined;
}

/** 一天的地區：那天多數項目所在的地區（同一天有兩個地區時，2026-11-26 預設）；平手照先出現的 */
function dayRegion(day: ItineraryDay): string | undefined {
  const count = new Map<string, number>();
  for (const i of day.items) {
    const r = itemRegion(i);
    if (r) count.set(r, (count.get(r) ?? 0) + 1);
  }
  let best: string | undefined;
  for (const [r, n] of count) if (!best || n > count.get(best)!) best = r;
  return best;
}

/** 合併幾個地區的資料包。通票同一個 id 只留一份 */
export function mergePacks(keys: string[]): SearchResults {
  const list = keys.map(regionData);
  const first = list[0];
  if (list.length === 1) return first;
  const seen = new Set<string>();
  return {
    ...first,
    meta: {
      ...first.meta,
      source_count: list.reduce((n, d) => n + (d.meta.source_count ?? 0), 0),
      flags: [...new Set(list.flatMap(d => d.meta.flags ?? []))],
    },
    locationInfo: { ...first.locationInfo, cityName: list.map(d => d.locationInfo.cityName).join("・") },
    attractions: list.flatMap(d => d.attractions),
    passes: list.flatMap(d => d.passes).filter(p => (seen.has(p.id) ? false : (seen.add(p.id), true))),
    cities: list.flatMap(d => d.cities),
    hubs: list.flatMap(d => d.hubs),
    manualRoutes: list.flatMap(d => d.manualRoutes ?? []),
  };
}

/** 有跨區通票（同一個通票 id 出現在兩個地區的資料包）的地區連在一起 */
function groupBySpanningPasses(keys: string[]): string[][] {
  const parent = new Map(keys.map(k => [k, k]));
  const root = (k: string): string => (parent.get(k) === k ? k : root(parent.get(k)!));
  for (let i = 0; i < keys.length; i++) {
    for (let j = i + 1; j < keys.length; j++) {
      const a = new Set(regionData(keys[i]).passes.map(p => p.id));
      if (regionData(keys[j]).passes.some(p => a.has(p.id))) parent.set(root(keys[j]), root(keys[i]));
    }
  }
  const groups = new Map<string, string[]>();
  for (const k of keys) groups.set(root(k), [...(groups.get(root(k)) ?? []), k]);
  return [...groups.values()];
}

/**
 * 把行程切成要各自比價的段。primaryKey 是打開這一頁的地區：行程空的、或項目都看不出地區時用它。
 * 每個項目歸到自己的地區；沒有地區的項目（搭一趟車、自訂）跟著那天多數項目的地區，那天也看不出來就沿用前一天
 */
export function buildSegments(days: ItineraryDay[], primaryKey: string): Segment[] {
  const sorted = [...days].sort((a, b) => a.dayIndex - b.dayIndex);
  const dayKey = new Map<number, string>();
  let prev = primaryKey;
  for (const d of sorted) {
    const r = dayRegion(d) ?? prev;
    dayKey.set(d.dayIndex, r);
    prev = r;
  }
  const keyOf = (d: ItineraryDay, i: ItineraryItem) => itemRegion(i) ?? dayKey.get(d.dayIndex)!;

  const used = new Set<string>([primaryKey]);
  for (const d of sorted) for (const i of d.items) used.add(keyOf(d, i));
  const keys = REGIONS.map(r => r.key).filter(k => used.has(k));

  const segments: Segment[] = [];
  for (const group of groupBySpanningPasses(keys)) {
    // 不同貨幣被跨區通票連起來：換匯比價還沒做，先照貨幣分開
    const currencies = new Set(group.map(k => regionData(k).locationInfo.currencyCode));
    const parts = currencies.size > 1 ? [...currencies].map(c => group.filter(k => regionData(k).locationInfo.currencyCode === c)) : [group];
    for (const part of parts) {
      const inPart = new Set(part);
      const segDays = sorted
        .map(d => ({ ...d, items: d.items.filter(i => inPart.has(keyOf(d, i))) }))
        // 住宿那天沒有項目也要留：路段從住宿出發。其他地區的天拿掉
        .filter(d => d.items.length > 0 || inPart.has(dayKey.get(d.dayIndex)!));
      segments.push({
        regionKeys: part,
        name: part.map(k => REGIONS.find(r => r.key === k)?.name ?? k).join("・"),
        data: mergePacks(part),
        days: segDays,
        ...(currencies.size > 1 ? { splitByCurrency: true } : {}),
      });
    }
  }
  // 沒有項目的段拿掉；整份行程都空時只留主要地區
  const withItems = segments.filter(s => s.days.some(d => d.items.length));
  const result = withItems.length ? withItems : segments.filter(s => s.regionKeys.includes(primaryKey));
  // 照第一次出現的天排，同一天主要地區在前
  const firstDay = (s: Segment) => Math.min(...s.days.filter(d => d.items.length).map(d => d.dayIndex), Infinity);
  return result.sort((a, b) => firstDay(a) - firstDay(b) || (a.regionKeys.includes(primaryKey) ? -1 : 1));
}

/** 「第 1～3 天」「第 2、5 天」 */
export function segmentDayLabel(s: Segment): string {
  const idx = s.days.filter(d => d.items.length).map(d => d.dayIndex);
  if (!idx.length) return "";
  const contiguous = idx.every((d, i) => i === 0 || d === idx[i - 1] + 1);
  if (idx.length === 1) return `第 ${idx[0]} 天`;
  return contiguous ? `第 ${idx[0]}～${idx[idx.length - 1]} 天` : `第 ${idx.join("、")} 天`;
}
