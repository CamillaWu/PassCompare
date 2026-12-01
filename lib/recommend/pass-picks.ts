import type { Attraction, ItineraryDay, SearchResults, Ticket } from "../types/schema";
import { distanceKm } from "../transport/legs";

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
}

/** 這個景點被哪些通票涵蓋，寫成一行：「Discover Seoul Pass 涵蓋」「東京樂享周遊券可選（任選 3 個）」。沒有就是空字串 */
export function coverageLabel(data: SearchResults, a: Attraction): string {
  const ids = new Set(a.ticketOptions.map(t => t.id));
  const parts: string[] = [];
  for (const p of data.passes) {
    const c = p.coverage.find(x => x.match?.ticketId && ids.has(x.match.ticketId));
    if (!c) continue;
    const name = p.groupName ?? p.name;
    const text = c.mode === "quota" ? `${name}可選（任選 ${c.quota} 個）` : `${name}涵蓋`;
    if (!parts.includes(text)) parts.push(text);
  }
  return parts.join("・");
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
 * near：只列離這些點 radiusKm 內的景點（2026-12-01 Camilla 選甲，PRD 4.2）。
 * 起因：函館的推薦列出定山溪溫泉（札幌附近，約 250 公里）——原本從整個北海道挑、不看距離。
 * 呼叫端傳行程地點；行程還沒有地點時傳打開的城市中心。不傳或空陣列＝不過濾（維持舊行為）。
 * 景點沒有座標（東京、大阪示範資料）就照列：判斷不了距離，寧可多列一個推薦，不要漏掉
 */
export function passPicks(data: SearchResults, excludeIds: string[] = [], limit = PASS_PICKS_LIMIT, near: LatLng[] = [], radiusKm = 30): { picks: PassPick[]; coveredTotal: number } {
  const all: PassPick[] = [];
  for (const a of data.attractions) {
    if (!a.ticketOptions.length) continue;
    if (near.length && a.location && !near.some(p => distanceKm(p, a.location!) <= radiusKm)) continue;
    const label = coverageLabel(data, a);
    if (!label) continue;
    // 卡片「加入」用最便宜的票，排序也用它（同一個景點不會因為有貴的票種被排前面）
    const ticket = [...a.ticketOptions].sort((x, y) => x.price - y.price)[0];
    all.push({ attraction: a, ticket, label });
  }
  const picks = all.filter(x => !excludeIds.includes(x.attraction.id))
    .sort((x, y) => y.ticket.price - x.ticket.price)
    .slice(0, limit);
  return { picks, coveredTotal: all.length };
}
