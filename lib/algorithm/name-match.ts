import type { Attraction, CoverageMatch, NamedTerm, Pass, StationTerm } from "../types/schema";

/**
 * 名稱比對：把條款上寫的設施名稱（nameInTerms）對到票券 id。
 *
 * 這是讀條款之外獨立的一步。F5 發現讀條款的 AI 在名稱對不上時會直接答
 * 「條款沒寫」（「綠色車廂」對「特等車廂」、「一般展望台」對「展望台」），
 * 所以比對不交給它順便做，而是在這裡用看得見的規則做，結果與方法都留下來。
 *
 *  - exact：正規化後名稱相同
 *  - alias：對上景點的別名（2026-11-25）：資料寫的別名（當地語言名稱），加上名稱括號裡的寫法
 *    （「函館山纜車 (Mt. Hakodate Ropeway)」的英文）。一樣要正規化後完全相同，不用「包含」
 *  - unmatched：對不上，引擎會標 NAME_UNMATCHED 並以原價計入
 * 人工指定（manual）由資料端直接寫在 match 裡，這裡不覆蓋。
 */

/**
 * 正規化的結果記起來。引擎試每一種通票組合時，會對同一批業者名、站名反覆正規化，
 * 北海道 8 天的行程一次比價要正規化幾百萬次、花掉 1 秒多，畫面在刪地點時整個卡住（2026-12-02 Camilla 回報）。
 * 正規化是純函式，同樣的字永遠得到同樣的結果，記起來不影響比價結果。
 * 名稱種類有限（票券、業者、站名），設上限只是保險，滿了就清掉重來
 */
const normalized = new Map<string, string>();
const NORMALIZED_MAX = 20000;

/** 去掉括號內容、空白與全形差異，只留比對用的骨幹 */
export function normalizeName(name: string): string {
  const hit = normalized.get(name);
  if (hit !== undefined) return hit;
  const out = name
    .normalize("NFKC")
    .replace(/[（(][^）)]*[）)]/g, "")
    .replace(/[\s　・·]/g, "")
    .toLowerCase();
  if (normalized.size >= NORMALIZED_MAX) normalized.clear();
  normalized.set(name, out);
  return out;
}

export function matchName(nameInTerms: string, attractions: Attraction[]): CoverageMatch {
  const target = normalizeName(nameInTerms);

  for (const attraction of attractions) {
    const attractionName = normalizeName(attraction.name);

    // 1. 景點名＋票種名，或只寫票種名
    for (const ticket of attraction.ticketOptions) {
      const ticketName = normalizeName(ticket.name);
      if (target === attractionName + ticketName || target === ticketName) {
        return { ticketId: ticket.id, method: "exact" };
      }
    }

    // 2. 只寫景點名：景點只有一種票才對得上，有好幾種就不猜
    if (target === attractionName && attraction.ticketOptions.length === 1) {
      return { ticketId: attraction.ticketOptions[0].id, method: "exact" };
    }
  }

  // 3. 別名：規則跟 1、2 一樣（別名＋票種名，或只寫別名而且只有一種票）
  for (const attraction of attractions) {
    for (const alias of attractionAliases(attraction)) {
      const a = normalizeName(alias);
      if (!a) continue;
      for (const ticket of attraction.ticketOptions) {
        if (target === a + normalizeName(ticket.name)) return { ticketId: ticket.id, method: "alias" };
      }
      if (target === a && attraction.ticketOptions.length === 1) return { ticketId: attraction.ticketOptions[0].id, method: "alias" };
    }
  }

  return { ticketId: null, method: "unmatched" };
}

/** 景點的別名：資料寫的，加上名稱括號裡的寫法 */
export function attractionAliases(attraction: Attraction): string[] {
  const inBrackets = [...attraction.name.normalize("NFKC").matchAll(/[（(]([^）)]+)[）)]/g)].map(m => m[1]);
  return [...(attraction.aliases ?? []), ...inBrackets];
}

/** 幫每張通票還沒有比對結果的涵蓋項目、折扣與優惠補上 match。已經有的不動 */
export function resolveCoverageMatches(passes: Pass[], attractions: Attraction[]): Pass[] {
  return passes.map(pass => ({
    ...pass,
    coverage: pass.coverage.map(c =>
      c.match ? c : { ...c, match: matchName(c.nameInTerms, attractions) }
    ),
    perks: (pass.perks ?? []).map(k =>
      k.match ? k : { ...k, match: matchName(k.nameInTerms, attractions) }
    ),
  }));
}

/**
 * 業者比對（決定 13）：Routes API 回傳的業者名，對不對得上通票條款寫的業者。
 * 先比條款原名（exact），再比別名（alias）。method 會留下來，F7 要量「不靠別名對上幾成」。
 * 一段路可能有好幾家業者（「A / B」），任何一家對上就算。
 */
export function matchOperator(
  operatorName: string,
  operators: NamedTerm[]
): "exact" | "alias" | "unmatched" {
  const names = operatorName.split(" / ").map(normalizeName).filter(Boolean);
  const same = (a: string, b: string) => a.length > 1 && b.length > 1 && (a === b || a.includes(b) || b.includes(a));
  for (const n of names) {
    if (operators.some(o => same(n, normalizeName(o.nameInTerms)))) return "exact";
  }
  for (const n of names) {
    if (operators.some(o => (o.aliases ?? []).some(al => same(n, normalizeName(al))))) return "alias";
  }
  return "unmatched";
}

/** 車站名去掉「駅、站、역、Station」字尾，「札幌駅」「札幌站」「札幌」才會是同一站 */
export function normalizeStation(name: string): string {
  return normalizeName(name).replace(/(駅|站|역|station)$/u, "");
}

/**
 * 路線、車站比對（v3.1，決定 17、18）。
 *
 * 跟業者不同，這裡**不用「包含」比對**：業者名包含關係大多是同一家（「JR北海道」對「ＪＲ北海道バス」會由交通方式擋掉），
 * 車站卻不是（「札幌」包含在「新札幌」裡，是兩個站）。對錯了會算出過度樂觀的結果，所以只認
 * 正規化後完全相同（exact）或對上別名（alias），其他都當對不上。
 */
export function matchTerm(
  name: string,
  terms: NamedTerm[],
  kind: "line" | "station"
): "exact" | "alias" | "unmatched" {
  const norm = kind === "station" ? normalizeStation : normalizeName;
  const n = norm(name);
  if (!n) return "unmatched";
  if (terms.some(t => norm(t.nameInTerms) === n)) return "exact";
  if (terms.some(t => (t.aliases ?? []).some(a => norm(a) === n))) return "alias";
  return "unmatched";
}

/** 預設比對範圍（決定 22）：小於市中心相鄰兩站距離的一半，不容易對到隔壁站 */
export const DEFAULT_STATION_RADIUS_M = 250;

function distanceM(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

export type StationMatch =
  | { method: "coordinate"; station: string; distanceM: number }
  | { method: "exact" | "alias"; station: string }
  | { method: "unmatched" };

/**
 * 上下車站對清單（v3.2，決定 21）：先比座標，沒有座標才比名稱。
 *
 * 實測 Google 回傳的首爾站名，同一條路線就混用簡體、羅馬拼音、繁簡混寫，名稱比對大多對不上。
 * 座標不分語言，所以兩邊都有座標時**只看距離**：就算名稱剛好對得上，距離太遠也不算
 * （同名不同站，例如不同城市的「中央」站）。對到好幾站時取最近的。
 */
export function matchStation(
  stop: { name: string; lat?: number; lng?: number },
  stations: StationTerm[]
): StationMatch {
  const hasStopCoord = stop.lat !== undefined && stop.lng !== undefined;
  let best: { station: string; distanceM: number } | undefined;
  for (const st of stations) {
    if (!hasStopCoord || st.lat === undefined || st.lng === undefined) continue;
    const d = distanceM({ lat: stop.lat!, lng: stop.lng! }, { lat: st.lat, lng: st.lng });
    if (d <= (st.radiusM ?? DEFAULT_STATION_RADIUS_M) && (!best || d < best.distanceM)) best = { station: st.nameInTerms, distanceM: Math.round(d) };
  }
  if (best) return { method: "coordinate", ...best };
  // 退回名稱：只比「沒辦法用座標比」的站（任一邊沒座標）
  const byName = stations.filter(st => !hasStopCoord || st.lat === undefined || st.lng === undefined);
  for (const st of byName) {
    const m = matchTerm(stop.name, [st], "station");
    if (m !== "unmatched") return { method: m, station: st.nameInTerms };
  }
  return { method: "unmatched" };
}
