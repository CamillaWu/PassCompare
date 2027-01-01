import { crossRate, FX_EXTRA_SOURCE, FX_SOURCE, isCbcCurrency, type FxRates } from "./fx";
import { formatMoney } from "./money";
import { findRegion, REGIONS } from "./regions";
import type { ItineraryDay, ItineraryItem, Pass, SearchResults } from "./types/schema";

/**
 * 一份行程跨好幾個地區（UJM B 站第一步，2026-11-26 Camilla）。
 *
 * 分段規則看「有沒有票跨過這些地區」，不看貨幣（Camilla 選甲，起因是歐洲常有跨國家的票）：
 * 預設每個地區各自比價；有一張通票同時出現在兩個地區的資料包裡，這兩個地區就合成同一段。
 * 不同貨幣合成一段（v3.17，決定 52，2026-12-09 Camilla 選甲）：換成跨區通票賣的貨幣再比，原價留著給畫面顯示。
 * 換算在這裡做、不在引擎做：引擎照舊只看到一種貨幣，匯率寫進 meta.fx 當輸入的一部分，同樣輸入同樣結果。
 * 有一種貨幣查不到匯率（中央銀行沒有、Frankfurter 也沒補的，例：捷克克朗、匈牙利福林），或匯率還沒抓到，就照舊分開比並說明。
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
  /** 不同貨幣的地區被跨區通票連起來，但查不到匯率，先分開比（畫面要說明通票可能更划算） */
  splitByCurrency?: boolean;
  /**
   * 這一段有換匯（決定 52）：那幾天的路段車資、自訂項目價格也要乘上匯率才跟資料包同一種貨幣。
   * dayRate：第幾天 → 1 單位當天貨幣 ＝ 幾單位比價貨幣；比價貨幣的天不列
   */
  fx?: { currency: string; dayRate: Record<number, number> };
}

/**
 * 手上有的資料包。瀏覽器：打開的那一區跟著頁面來，其他區用到才下載（lib/region-loader.ts）；
 * 冷門地區讀好的由 lib/background/packs.ts 放進來。伺服器與腳本：沒有的向 source 拿（lib/region-source.ts）
 */
const packs = new Map<string, SearchResults>();
let source: ((key: string) => SearchResults) | undefined;
/** 伺服器與腳本才呼叫。這個檔不直接引用 lib/mock/data：瀏覽器也用這個檔，引用了 24 區資料就會全部塞進手機（2027-01-02） */
export function setRegionSource(get: ((key: string) => SearchResults) | undefined) { source = get; }

export function setRegionData(key: string, data: SearchResults) { packs.set(key, data); }
/** 驗收測試用：換掉某個地區的資料包（例如造一張跨區通票） */
export function setRegionDataForTest(key: string, data: SearchResults | undefined) {
  if (data) packs.set(key, data); else packs.delete(key);
}
export const hasRegionData = (key: string) => packs.has(key) || !!source;

/** 還沒下載就丟錯，不回空的資料包：空的會算出「沒有通票」，看起來像真的結果。呼叫前先用 missingRegions 檢查 */
export function regionData(key: string): SearchResults {
  const have = packs.get(key);
  if (have) return have;
  if (!source) throw new Error(`地區資料還沒載入：${key}`);
  const data = source(key);
  packs.set(key, data);
  return data;
}

/** 門票 id → 地區代號（伺服器給的，lib/region-source.ts）。還沒下載那一區時，靠它知道要下載哪一區 */
let ticketIndex = new Map<string, string>();
export function setTicketIndex(index: Record<string, string>) { ticketIndex = new Map(Object.entries(index)); }

/** 票券 id 屬於哪個地區 */
function ticketRegion(ticketId: string): string | undefined {
  for (const r of REGIONS) {
    if (hasRegionData(r.key) && regionData(r.key).attractions.some(a => a.ticketOptions.some(t => t.id === ticketId))) return r.key;
  }
  return ticketIndex.get(ticketId);
}

/** 行程用到、但資料包還沒下載的地區。有的話先不要切段比價：少一區的通票，結果會錯 */
export function missingRegions(days: ItineraryDay[]): string[] {
  const keys = new Set(days.flatMap(d => d.items.map(itemRegion)));
  return [...keys].filter((k): k is string => k !== undefined && !hasRegionData(k));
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
  return mergeData(keys.map(regionData));
}

/** 合併資料包。第一包的地區資訊（貨幣、時區、查路線的服務）當整段的；同一張通票留第一包的那份 */
function mergeData(list: SearchResults[]): SearchResults {
  const first = list[0];
  if (list.length === 1) return first;
  const seen = new Set<string>();
  // 地區資訊只留第一包，其他國家另外記（v3.48 決定 167）：起訖點在這一段的任何一國都算國內，車錢才不會漏算
  const others = new Map<string, string>();
  for (const { locationInfo: l } of list.slice(1)) {
    if (l.countryCode && l.countryCode !== first.locationInfo.countryCode) others.set(l.countryCode, l.countryName);
  }
  return {
    ...first,
    meta: {
      ...first.meta,
      source_count: list.reduce((n, d) => n + (d.meta.source_count ?? 0), 0),
      flags: [...new Set(list.flatMap(d => d.meta.flags ?? []))],
    },
    locationInfo: { ...first.locationInfo, cityName: list.map(d => d.locationInfo.cityName).join("・"),
      ...(others.size ? { otherCountries: [...others].map(([code, name]) => ({ code, name })) } : {}) },
    attractions: list.flatMap(d => d.attractions),
    passes: list.flatMap(d => d.passes).filter(p => (seen.has(p.id) ? false : (seen.add(p.id), true))),
    cities: list.flatMap(d => d.cities),
    hubs: list.flatMap(d => d.hubs),
    manualRoutes: list.flatMap(d => d.manualRoutes ?? []),
    // 地理範圍表（v3.33）：熊本引用福岡讀好的 SUNQ，範圍可能定義在別的地區，合併時要一起帶，同 id 只留一份
    geoAreas: [...new Map(list.flatMap(d => d.geoAreas ?? []).map(a => [a.id, a])).values()],
  };
}

/** 這種貨幣金額取到幾位小數：歐元到分，日圓、韓元到整數。換算後照當地習慣四捨五入，不留 7.4999 這種數字 */
function roundFor(currency: string): (n: number) => number {
  const d = new Intl.NumberFormat("en", { style: "currency", currency }).resolvedOptions().maximumFractionDigits ?? 2;
  const f = 10 ** d;
  return n => Math.round(n * f) / f;
}

/**
 * 把一個地區的資料包換成比價貨幣（決定 52）。門票記下原價（畫面寫「Ft 3,000 ≈ €7.50」）；
 * 通票記下賣的貨幣（原價＝price ÷ 匯率）。手寫路線不在這裡換：它變成路段，跟其他路段一起照那天的匯率換，才不會換兩次
 */
function convertPack(data: SearchResults, rate: number, to: string): SearchResults {
  const from = data.locationInfo.currencyCode;
  const round = roundFor(to);
  const conv = (n: number) => round(n * rate);
  const byDate = <T extends { price?: number }>(list: T[] | undefined) => list?.map(e => (e.price === undefined ? e : { ...e, price: conv(e.price) }));
  return {
    ...data,
    singleRideFare: conv(data.singleRideFare),
    cities: data.cities.map(c => ({ ...c, singleRideFare: conv(c.singleRideFare) })),
    attractions: data.attractions.map(a => ({
      ...a,
      ticketOptions: a.ticketOptions.map(t => ({
        ...t,
        price: conv(t.price),
        ...(t.priceByDate ? { priceByDate: byDate(t.priceByDate) } : {}),
        original: { price: t.price, currency: from },
      })),
    })),
    passes: data.passes.map(p => ({
      ...p,
      price: conv(p.price),
      ...(p.priceByDate ? { priceByDate: byDate(p.priceByDate) } : {}),
      currency: p.currency ?? from,
    })),
  };
}

/** 畫面與計算前提用的通票名：「Klook Pass 澳門」；沒有分組名就用票名 */
function passLabel(p: Pass): string {
  return p.groupName ?? p.name;
}

/** 匯率出處：用到澳門幣、福林這類央行沒有、另外向 Frankfurter 補的貨幣，兩個都寫 */
function fxSourceName(currencies: string[]): string {
  return currencies.some(c => !isCbcCurrency(c)) ? `${FX_SOURCE.name}、${FX_EXTRA_SOURCE.name}` : FX_SOURCE.name;
}

/**
 * 同一個地區裡用別的貨幣標價的通票，換成資料包的貨幣（v3.25，決定 61，2026-12-09 Camilla 選甲）。
 * 起因：澳門資料包是澳門幣，Klook Pass 澳門照條款原文用港幣標價。不換的話 HK$957 會被當成 MOP 957，通票看起來便宜約 3%。
 * 金額照原文存在資料裡，到這一步才照當天匯率換，價格永遠對得上原文；currency 留著，畫面才寫得出原價。
 * 查不到匯率：這張先不比（skipped），不照原數字算（過度樂觀），也不猜匯率（沒有出處）
 */
export function localizePasses(data: SearchResults, fx: FxRates | null | undefined): { data: SearchResults; rates: Record<string, number>; names: string[]; skipped: string[] } {
  const to = data.locationInfo.currencyCode;
  if (!data.passes.some(p => p.currency && p.currency !== to)) return { data, rates: {}, names: [], skipped: [] };
  const round = roundFor(to);
  const rates: Record<string, number> = {};
  const names = new Set<string>();
  const skipped = new Set<string>();
  const passes = data.passes.flatMap(p => {
    if (!p.currency || p.currency === to) return [p];
    const r = crossRate(p.currency, to, fx);
    if (!r) { skipped.add(passLabel(p)); return []; }
    rates[p.currency] = r;
    names.add(passLabel(p));
    const conv = (n: number) => round(n * r);
    return [{
      ...p,
      price: conv(p.price),
      ...(p.priceByDate ? { priceByDate: p.priceByDate.map(e => (e.price === undefined ? e : { ...e, price: conv(e.price) })) } : {}),
      // 金額上限與業者的單買價（v3.20）也是通票那個貨幣寫的
      ...(p.valueCap ? { valueCap: { ...p.valueCap, amount: conv(p.valueCap.amount) } } : {}),
      coverage: p.coverage.map(c => (c.capPrice === undefined ? c : { ...c, capPrice: conv(c.capPrice) })),
      // 訂位費（v3.34）也是通票那個貨幣寫的
      ...(p.transportCoverage?.exclusions.some(e => e.fee !== undefined) ? { transportCoverage: { ...p.transportCoverage, exclusions: p.transportCoverage.exclusions.map(e => (e.fee === undefined ? e : { ...e, fee: conv(e.fee) })) } } : {}),
    }];
  });
  return { data: { ...data, passes }, rates, names: [...names], skipped: [...skipped] };
}

/**
 * 不同貨幣的地區合成一段時，換成哪種貨幣比：跨區通票賣的貨幣。
 * 幾張跨區通票貨幣不同、或資料沒寫通票賣什麼貨幣，用這一段第一天所在地區的貨幣
 */
function targetCurrency(group: string[], firstKey: string): string {
  const cur = (k: string) => regionData(k).locationInfo.currencyCode;
  const seen = new Map<string, Set<string>>();
  const sells = new Map<string, string | undefined>();
  for (const k of group) for (const p of regionData(k).passes) {
    seen.set(p.id, (seen.get(p.id) ?? new Set()).add(cur(k)));
    if (p.currency) sells.set(p.id, p.currency); else if (!sells.has(p.id)) sells.set(p.id, undefined);
  }
  const spanning = [...seen].filter(([, cs]) => cs.size > 1).map(([id]) => sells.get(id));
  const set = new Set(spanning);
  const only = set.size === 1 ? [...set][0] : undefined;
  return only && group.some(k => cur(k) === only) ? only : cur(firstKey);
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
export function buildSegments(days: ItineraryDay[], primaryKey: string, fx?: FxRates | null): Segment[] {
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
  const daysOf = (part: string[]) => {
    const inPart = new Set(part);
    return sorted
      .map(d => ({ ...d, items: d.items.filter(i => inPart.has(keyOf(d, i))) }))
      // 住宿那天沒有項目也要留：路段從住宿出發。其他地區的天拿掉
      .filter(d => d.items.length > 0 || inPart.has(dayKey.get(d.dayIndex)!));
  };
  const nameOf = (part: string[]) => part.map(k => REGIONS.find(r => r.key === k)?.name ?? k).join("・");
  // 先把每個地區裡別的貨幣標價的通票換成那個地區的貨幣（v3.25，決定 61），再照 v3.17 合段
  const local = new Map(keys.map(k => [k, localizePasses(regionData(k), fx)]));
  const pack = (k: string) => local.get(k)!.data;
  /** 這幾個地區換過的通票、匯率、查不到匯率先不比的通票，寫進 meta 給計算前提用 */
  const passFx = (part: string[]) => ({
    rates: Object.assign({}, ...part.map(k => local.get(k)!.rates)) as Record<string, number>,
    names: part.flatMap(k => local.get(k)!.names),
    skipped: [...new Set(part.flatMap(k => local.get(k)!.skipped))],
  });
  /** 同一種貨幣的一段：有換過通票才寫 meta.fx */
  const sameCurrency = (part: string[]): SearchResults => {
    const merged = mergeData(part.map(pack));
    const { rates, names, skipped } = passFx(part);
    const currency = merged.locationInfo.currencyCode;
    return {
      ...merged,
      meta: {
        ...merged.meta,
        ...(names.length && fx ? { fx: { currency, date: fx.date, source: fxSourceName([currency, ...Object.keys(rates)]), rates, regions: [], passes: [...new Set(names)] } } : {}),
        ...(skipped.length ? { fxSkippedPasses: skipped } : {}),
      },
    };
  };
  for (const group of groupBySpanningPasses(keys)) {
    const cur = (k: string) => regionData(k).locationInfo.currencyCode;
    const currencies = new Set(group.map(cur));
    if (currencies.size === 1) {
      segments.push({ regionKeys: group, name: nameOf(group), data: sameCurrency(group), days: daysOf(group) });
      continue;
    }
    // 不同貨幣被跨區通票連起來（決定 52）：換成通票賣的貨幣，合成一段比
    const inGroup = new Set(group);
    const firstKey = sorted.map(d => dayKey.get(d.dayIndex)!).find(k => inGroup.has(k)) ?? group[0];
    const target = targetCurrency(group, firstKey);
    const rate = new Map(group.map(k => [k, crossRate(cur(k), target, fx)]));
    if (fx && [...rate.values()].every(r => r !== undefined)) {
      // 比價貨幣的地區排前面：合併後的地區資訊（貨幣）取第一包，跨區通票也留不用換算的那份
      const ordered = [...group.filter(k => cur(k) === target), ...group.filter(k => cur(k) !== target)];
      const converted = ordered.map(k => (cur(k) === target ? pack(k) : convertPack(pack(k), rate.get(k)!, target)));
      const merged = mergeData(converted);
      const others = group.filter(k => cur(k) !== target);
      const rates: Record<string, number> = {};
      for (const k of others) rates[cur(k)] = rate.get(k)!;
      // 別的貨幣標價的通票（v3.25）：畫面反推原價要用「1 單位通票貨幣 ＝ 幾單位比價貨幣」
      const pf = passFx(group);
      for (const c of Object.keys(pf.rates)) if (c !== target) { const r = crossRate(c, target, fx); if (r) rates[c] = r; }
      const segDays = daysOf(group);
      const dayRate: Record<number, number> = {};
      for (const d of segDays) {
        const k = dayKey.get(d.dayIndex)!;
        if (inGroup.has(k) && cur(k) !== target) dayRate[d.dayIndex] = rate.get(k)!;
      }
      segments.push({
        regionKeys: group,
        name: nameOf(group),
        data: { ...merged, meta: { ...merged.meta, fx: { currency: target, date: fx.date, source: fxSourceName([target, ...Object.keys(rates)]), rates, regions: others.map(k => REGIONS.find(r => r.key === k)?.name ?? k), ...(pf.names.length ? { passes: [...new Set(pf.names)] } : {}) }, ...(pf.skipped.length ? { fxSkippedPasses: pf.skipped } : {}) } },
        days: segDays,
        fx: { currency: target, dayRate },
      });
      continue;
    }
    // 查不到匯率：照貨幣分開比，畫面說明通票可能更划算
    for (const c of currencies) {
      const part = group.filter(k => cur(k) === c);
      segments.push({ regionKeys: part, name: nameOf(part), data: sameCurrency(part), days: daysOf(part), splitByCurrency: true });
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

/**
 * 金額換回原幣。小計剛好是幾張票的換算價時直接用原價×張數（換算價取過整數，反推會差幾元：₩3,000 變 ₩2,996）；
 * 其他情況（季節價）才用匯率反推
 */
function backToOriginal(amount: number, cur: string, rate: number, t?: { price: number; original?: { price: number } }): string {
  const k = t && t.price > 0 ? amount / t.price : NaN;
  if (t?.original && Number.isInteger(Math.round(k * 1e6) / 1e6)) return formatMoney(t.original.price * Math.round(k), cur);
  const d = new Intl.NumberFormat("en", { style: "currency", currency: cur }).resolvedOptions().maximumFractionDigits ?? 2;
  return formatMoney(Math.round((amount / rate) * 10 ** d) / 10 ** d, cur);
}

/**
 * 換算過的一筆的原價（決定 52）：「Ft 3,000」，畫面寫成「Ft 3,000 ≈ €7.50」。
 * 用這一筆的小計反推，季節價、張數都會對；不是換算過的、或這筆不用付錢，就是 undefined
 */
export function originalText(comp: { type: string; id?: string; subtotal: number }, data: SearchResults): string | undefined {
  const fx = data.meta.fx;
  if (!fx || !comp.id || comp.subtotal <= 0) return undefined;
  let cur: string | undefined;
  let ticket: { price: number; original?: { price: number; currency: string } } | undefined;
  if (comp.type === "ticket") {
    ticket = data.attractions.flatMap(a => a.ticketOptions).find(t => t.id === comp.id);
    cur = ticket?.original?.currency;
  } else if (comp.type === "pass") {
    const p = data.passes.find(x => x.id === comp.id);
    cur = p?.currency && p.currency !== fx.currency ? p.currency : undefined;
  }
  const rate = cur ? fx.rates[cur] : undefined;
  if (!cur || !rate) return undefined;
  return backToOriginal(comp.subtotal, cur, rate, ticket);
}

/**
 * 「每天用了什麼」那一列的原價（決定 52）：那一列只有景點名稱，用名稱找換算過的門票。
 * 回傳像「₩3,000」的字，沒換算過回 undefined
 */
export function originalForLine(line: { kind: string; name: string; paid: number }, data: SearchResults): string | undefined {
  const fx = data.meta.fx;
  if (!fx || line.kind !== "ticket" || line.paid <= 0) return undefined;
  const a = data.attractions.find(x => x.name.replace(/\s*\(.*\)$/, "") === line.name && x.ticketOptions.some(t => t.original));
  // 同一個景點有好幾種票：挑換算價剛好等於這一列的那張
  const t = a?.ticketOptions.find(x => x.original && x.price === line.paid) ?? a?.ticketOptions.find(x => x.original);
  const cur = t?.original?.currency;
  const rate = cur ? fx.rates[cur] : undefined;
  if (!cur || !rate) return undefined;
  return backToOriginal(line.paid, cur, rate, t);
}
