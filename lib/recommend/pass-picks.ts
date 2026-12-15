import type { Attraction, ItineraryDay, SearchResults, Ticket } from "../types/schema";
import { distanceKm } from "../transport/legs";
import { quotaLabel, quotaPools, quotaSlotKey } from "../types/schema";

/**
 * C 站 C3（2026-11-26 Camilla 選丙：先做門票涵蓋，交通涵蓋之後做）：
 * 「用通票可以省錢」的景點，最多 5 個。只看通票的涵蓋（full、quota），不看折扣與優惠（只顯示、不算錢，決定 24）。
 * 依單買門票價格從高到低：越貴的票，被通票涵蓋時影響越大。
 * 只寫「單買 ¥X」「○○涵蓋」，不寫「可省 ¥X」：額度制的票不一定會用在這個景點，要不要買由引擎算
 */
export const PASS_PICKS_LIMIT = 5;

export interface PassPick {
  attraction: Attraction;
  ticket: Ticket;
  /** 「Discover Seoul Pass 涵蓋」「東京樂享周遊券可選（任選 3 個）」 */
  label: string;
  /**
   * 同一張任選票的其他景點（2026-12-08 Camilla 選乙）：說明一樣、都是任選制的合成一張代表卡，
   * 最貴的當代表，其他放這裡，點「同一張票還可以選另外 N 個」展開。
   * 起因：定鐵巴士定山溪 6 間選 1，原本 5 個名額全被同一張票佔掉，而且只能選一間
   */
  siblings?: PassPick[];
}

/**
 * 任選制的票要寫到哪一張：同一系列裡任選個數常常不同（Visit Busan Pass BIG3 是 A 組任選 1、BIG5 是任選 2），
 * 只寫系列名會變成「Visit Busan Pass 可選（A 組任選 1 個）・Visit Busan Pass 可選（A 組任選 2 個）」看不懂（2026-12-09）
 */
function quotaPassName(p: SearchResults["passes"][number]): string {
  return p.groupName ? `${p.groupName} ${p.name}` : p.name;
}

/** 一筆涵蓋寫成一句。打折的（v3.22）寫「打 5 折」，不能說涵蓋 */
function coverText(p: SearchResults["passes"][number], c: SearchResults["passes"][number]["coverage"][number]): string {
  if (c.mode === "quota") return `${quotaPassName(p)}可選（${quotaLabel(c)} 個）`;
  if (c.mode === "discount") {
    const zhe = (100 - c.discount.value) / 10;
    return c.discount.kind === "percent" ? `${p.groupName ?? p.name}打 ${Number.isInteger(zhe) ? zhe : zhe.toFixed(1)} 折` : `${p.groupName ?? p.name}折抵 ${c.discount.value}`;
  }
  return `${p.groupName ?? p.name}涵蓋`;
}

type PassT = SearchResults["passes"][number];
type CovT = PassT["coverage"][number];

/** [2,3,4,5,6,7,10] →「2～7、10」：連續的寫成區間 */
function numRuns(ns: number[]): string {
  const xs = [...new Set(ns)].sort((a, b) => a - b);
  const out: string[] = [];
  for (let i = 0; i < xs.length;) {
    let j = i;
    while (j + 1 < xs.length && xs[j + 1] === xs[j] + 1) j++;
    out.push(i === j ? String(xs[i]) : `${xs[i]}～${xs[j]}`);
    i = j + 1;
  }
  return out.join("、");
}

/**
 * 好幾筆涵蓋寫成一串。同系列好幾個任選版本併成一句（2026-12-16 Camilla：倫敦景點卡把 Explorer 選 2～7 個
 * 各寫一遍「The London Pass Explorer 選 2 個可選（任選 2 個）・…選 3 個可選（任選 3 個）…」太長）：
 * 「The London Pass Explorer 可選（任選 2～7 個）」。哪個版本多少錢看通票區的系列卡（同一天合併成一張卡）。
 * 同系列只有一個任選版本時照舊寫到票名（12-09 釜山：只寫系列名會分不出 BIG3、BIG5）
 */
function coverTexts(items: { p: PassT; c: CovT }[]): string[] {
  const quotaBySeries = new Map<string, { p: PassT; c: Extract<CovT, { mode: "quota" }> }[]>();
  for (const it of items) {
    if (it.c.mode !== "quota" || !it.p.groupName) continue;
    const k = it.p.groupName.trim();
    quotaBySeries.set(k, [...(quotaBySeries.get(k) ?? []), it as { p: PassT; c: Extract<CovT, { mode: "quota" }> }]);
  }
  const parts: string[] = [];
  const push = (t: string) => { if (!parts.includes(t)) parts.push(t); };
  for (const it of items) {
    const series = it.c.mode === "quota" && it.p.groupName ? quotaBySeries.get(it.p.groupName.trim()) : undefined;
    if (series && series.length > 1) {
      // 依任選的組分開寫：「A 組任選 1～2 個」，沒分組就「任選 2～7 個」
      const byGroup = new Map<string, number[]>();
      for (const x of series) byGroup.set(x.c.quotaGroup ?? "", [...(byGroup.get(x.c.quotaGroup ?? "") ?? []), x.c.quota]);
      const labels = [...byGroup].map(([g, ns]) => `${g ? `${g} 組` : ""}任選 ${numRuns(ns)} 個`);
      push(`${it.p.groupName!.trim()} 可選（${labels.join("、")}）`);
      continue;
    }
    push(coverText(it.p, it.c));
  }
  return parts;
}

/** 這個景點被哪些通票涵蓋，寫成一行：「Discover Seoul Pass 涵蓋」「東京樂享周遊券可選（任選 3 個）」。沒有就是空字串 */
export function coverageLabel(data: SearchResults, a: Attraction): string {
  const ids = new Set(a.ticketOptions.map(t => t.id));
  const items: { p: PassT; c: CovT }[] = [];
  for (const p of data.passes) {
    const c = p.coverage.find(x => x.match?.ticketId && ids.has(x.match.ticketId));
    if (c) items.push({ p, c });
  }
  return coverTexts(items).join("・");
}

type LatLng = { lat: number; lng: number };

/**
 * 行程裡有座標的點：門票景點的位置、沒有門票的地點、每晚住宿（跟「載入哪些地區」看的東西一樣：地點與住宿）。
 * 在別的地區的地點（other_region）不算：它們不在這次比價的地區
 */
export function tripAnchors(data: SearchResults, days: ItineraryDay[]): LatLng[] {
  const at = new Map(data.attractions.flatMap(a => a.ticketOptions.map(t => [t.id, a.location] as const)));
  const out: LatLng[] = [];
  for (const d of days) {
    if (d.lodging?.lat !== undefined && d.lodging.lng !== undefined) out.push({ lat: d.lodging.lat, lng: d.lodging.lng });
    for (const i of d.items) {
      if (i.type === "ticket" && at.get(i.refId)) out.push(at.get(i.refId)!);
      if (i.type === "place" && i.reason !== "other_region" && i.lat !== undefined && i.lng !== undefined) out.push({ lat: i.lat, lng: i.lng });
    }
  }
  return out;
}

/**
 * 這次推薦的情況（2026-12-08 Camilla 選乙，PRD 4.2）：
 * - browse：行程還沒有地點，列打開的城市附近有通票涵蓋的景點（標題「附近有通票涵蓋的景點」）
 * - related：行程裡已經有景點被某張通票涵蓋，推薦同一張票還涵蓋、還沒排的景點
 * - none：行程有地點，但沒有景點被通票涵蓋（或任選名額已經用完）→ 整段不出現
 */
export type PassPickMode = "browse" | "related" | "none";

/**
 * 行程裡被這張通票涵蓋的景點（去重，用景點算不用票種：同一個景點排兩種票只佔一個名額）。
 * 回傳 full 與 quota 各自的景點，任選制要知道還剩幾個名額
 */
function tripCoverage(data: SearchResults, p: SearchResults["passes"][number], tripTicketIds: Set<string>) {
  const ticketToAttr = new Map(data.attractions.flatMap(a => a.ticketOptions.map(t => [t.id, a] as const)));
  const full = new Set<Attraction>(), quota = new Set<Attraction>();
  // 每組用掉幾個（分組額度 v3.19；沒分組＝""）
  // 存的是名額 key：同一個選項（v3.26 quotaSlot，決定 62）裡的景點只佔 1 個名額
  const used = new Map<string, Set<string>>();
  for (const c of p.coverage) {
    const tid = c.match?.ticketId;
    if (!tid || !tripTicketIds.has(tid)) continue;
    const a = ticketToAttr.get(tid);
    if (!a) continue;
    (c.mode === "quota" ? quota : full).add(a);
    if (c.mode === "quota") { const g = c.quotaGroup ?? ""; if (!used.has(g)) used.set(g, new Set()); used.get(g)!.add(quotaSlotKey(c, a.id)); }
  }
  return { full, quota, used };
}

/**
 * near：只列離這些點 radiusKm 內的景點（2026-12-01 Camilla 選甲，PRD 4.2）。
 * 起因：函館的推薦列出定山溪溫泉（札幌附近，約 250 公里）——原本從整個北海道挑、不看距離。
 * 呼叫端傳行程地點；行程還沒有地點時傳打開的城市中心。不傳或空陣列＝不過濾（維持舊行為）。
 * 景點沒有座標（東京、大阪示範資料）就照列：判斷不了距離，寧可多列一個推薦，不要漏掉。
 *
 * tripTicketIds（2026-12-08 Camilla 選乙）：行程裡的門票 ID。傳了就只推薦「跟行程有關」的：
 * 行程裡已有景點被某張通票涵蓋，才推薦同一張票涵蓋的其他景點。
 * 起因：她貼上真實北海道行程（札幌、小樽、旭川、美瑛），推薦卻列出 5 間定山溪溫泉——
 * 離圓山公園 16 公里，30 公里擋不掉，但她根本沒去，推薦要有「跟我的行程有關」的理由。
 * 任選制（quota）的名額已經被行程用完就不推薦：再加一個，同一張票也不會多涵蓋（引擎只算單張）。
 * 不傳（undefined）＝行程還空白，照舊列附近有涵蓋的景點（browse）
 */
export function passPicks(data: SearchResults, excludeIds: string[] = [], limit = PASS_PICKS_LIMIT, near: LatLng[] = [], radiusKm = 30, tripTicketIds?: string[]): { picks: PassPick[]; coveredTotal: number; mode: PassPickMode } {
  const trip = tripTicketIds ? new Set(tripTicketIds) : undefined;
  // related：哪些通票跟行程有關，以及要在卡片上說「你行程裡的哪個景點也用這張」
  const relatedPasses = new Map<string, Related>();
  if (trip) {
    for (const p of data.passes) {
      const { full, quota, used } = tripCoverage(data, p, trip);
      if (!full.size && !quota.size) continue;
      // 任選名額用完時，同一張票 full 涵蓋的景點照樣推薦，只是 quota 的不推薦。
      // 分組額度（v3.19）一組一組看：2026-12-09 釜山 BIG3 行程放了 3 個 A 組，舊算法把三組加總當用完，B 組還有 2 個名額卻不推薦
      const fullGroups = new Set([...quotaPools(p.coverage)].filter(([g, n]) => (used.get(g)?.size ?? 0) >= n).map(([g]) => g));
      // 同一個選項已經被行程用掉的話，選項裡其他景點加進來也不會涵蓋，不推薦（v3.26）
      const usedSlots = new Set([...used.values()].flatMap(set => [...set]).filter(k => k.includes("|slot:")));
      relatedPasses.set(p.id, { names: [...full, ...quota].map(a => shortName(a.name)), fullGroups, usedSlots });
    }
  }
  const all: PassPick[] = [];
  for (const a of data.attractions) {
    if (!a.ticketOptions.length) continue;
    if (near.length && a.location && !near.some(p => distanceKm(p, a.location!) <= radiusKm)) continue;
    let label: string;
    if (trip) {
      // 已經在行程裡的景點不推薦
      if (a.ticketOptions.some(t => trip.has(t.id))) continue;
      label = relatedLabel(data, a, relatedPasses);
    } else {
      label = coverageLabel(data, a);
    }
    if (!label) continue;
    // 卡片「加入」用最便宜的票，排序也用它（同一個景點不會因為有貴的票種被排前面）
    const ticket = [...a.ticketOptions].sort((x, y) => x.price - y.price)[0];
    all.push({ attraction: a, ticket, label });
  }
  const sorted = all.filter(x => !excludeIds.includes(x.attraction.id))
    .sort((x, y) => y.ticket.price - x.ticket.price);
  // 任選制、說明完全一樣的合成一張（代表卡佔一個名額）。說明裡有別張 full 涵蓋的票就不合：那個景點有自己的理由
  const picks: PassPick[] = [];
  const groups = new Map<string, PassPick>();
  for (const x of sorted) {
    const quotaOnly = /可選（[^）]*任選 [^）]*個）/.test(x.label) && !/涵蓋(・|$)/.test(x.label);
    const lead = quotaOnly ? groups.get(x.label) : undefined;
    if (lead) { (lead.siblings ??= []).push(x); continue; }
    const card = { ...x };
    if (quotaOnly) groups.set(x.label, card);
    picks.push(card);
  }
  picks.splice(limit);
  const mode: PassPickMode = !trip ? "browse" : all.length ? "related" : "none";
  return { picks, coveredTotal: all.length, mode };
}

/** 「景福宮 (Gyeongbokgung)」→「景福宮」：卡片上提行程裡的景點，括號裡的外文太長 */
function shortName(name: string): string {
  return name.replace(/\s*\(.*\)$/, "");
}

/** related 的說明：「Discover Seoul Pass 涵蓋・行程裡的景福宮也用這張」。這個景點跟行程無關就是空字串 */
interface Related {
  /** 行程裡用到這張票的景點（卡片上提前兩個） */
  names: string[];
  /** 任選名額已被行程用完的組（沒分組＝""） */
  fullGroups: Set<string>;
  /** 已被行程用掉的選項（v3.26 quotaSlot），key 同 quotaSlotKey */
  usedSlots: Set<string>;
}

function relatedLabel(data: SearchResults, a: Attraction, related: Map<string, Related>): string {
  const ids = new Set(a.ticketOptions.map(t => t.id));
  // 同一組「行程裡的…也用這張」只寫一次（2026-12-09 釜山：同系列 4 張票，同一句重複三次很難讀）
  const byNames = new Map<string, { p: PassT; c: CovT }[]>();
  for (const p of data.passes) {
    const r = related.get(p.id);
    if (!r) continue;
    const c = p.coverage.find(x => x.match?.ticketId && ids.has(x.match.ticketId));
    if (!c) continue;
    if (c.mode === "quota" && r.fullGroups.has(c.quotaGroup ?? "")) continue;
    if (c.mode === "quota" && c.quotaSlot !== undefined && r.usedSlots.has(quotaSlotKey(c, a.id))) continue;
    const tail = `行程裡的${r.names.slice(0, 2).join("、")}也用這張`;
    byNames.set(tail, [...(byNames.get(tail) ?? []), { p, c }]);
  }
  return [...byNames].map(([tail, items]) => [...coverTexts(items), tail].join("・")).join("・");
}
