import type { Attraction, IncludedPlace, ItineraryDay } from "../types/schema";

/**
 * 一張門票含好幾個地點（契約 v3.39，規則 4.23）：布拉格猶太博物館一張票含平卡斯、西班牙、麥瑟會堂和舊猶太墓園。
 * 行程排了其中兩個，門票只收一次。
 * 另一種是含的那一處自己也單賣（契約 v3.43，決定 125）：佩納宮門票含佩納公園，同一天兩個都排只收宮殿那張。
 *
 * 為什麼獨立成一支：引擎（算錢）和行程卡片（寫「不另收」）要用同一套判斷，不然畫面說不收、總額卻收了兩次。
 * 為什麼寧可少收：門票重複算會讓單買變貴、通票看起來比實際划算（CLAUDE.md 規則 3）
 */

/** repeat＝同一天又去同一個地方（決定 74）；included＝同一張門票的另一個地點 */
export type FreeReason = "repeat" | "included";

/** ticketId＝實際付錢的那張門票（公園含在宮殿門票裡時是宮殿的票）；note＝含的範圍缺了什麼（「不含特展」） */
export type FreeTicket = { reason: FreeReason; ticketId: string; note?: string };

export const includedPlaceOf = (a: Attraction | undefined, siteId: string | undefined): IncludedPlace | undefined =>
  siteId ? a?.includedPlaces?.find(p => p.id === siteId) : undefined;

/** 名稱去掉後面括號的原文，畫面與計算前提用 */
export const plainName = (name: string) => name.replace(/\s*\(.*\)$/, "");

/** 名稱表、連結表的 key：整張票用票的 id，票裡的地點用「票#地點」 */
export const ticketKey = (i: { refId: string; siteId?: string }) => (i.siteId ? `${i.refId}#${i.siteId}` : i.refId);

/** 行程卡片寫的名稱：先找票裡的地點；資料改了、地點不在了，就退回整張票的名稱 */
export const ticketNameOf = (i: { refId: string; siteId?: string }, names?: Record<string, string>) => names?.[ticketKey(i)] ?? names?.[i.refId];

/** 哪些門票項目不用再付錢。沒列在裡面的門票照收 */
export function freeTicketItems(days: ItineraryDay[], attractionOf: (ticketId: string) => Attraction | undefined): Map<string, FreeTicket> {
  const free = new Map<string, FreeTicket>();
  /** 每張門票最近一次付錢是哪天、那張票已經去過哪些地點 */
  const paid = new Map<string, { day: number; sites: Set<string> }>();
  for (const day of [...days].sort((a, b) => a.dayIndex - b.dayIndex)) {
    const today = new Set<string>();
    // 先看當天所有門票含了哪些別的門票，再逐項判斷：先逛公園再進宮殿，買宮殿那一張就夠，順序不影響
    const covered = new Map<string, FreeTicket>();
    for (const item of day.items) {
      if (item.type !== "ticket" || item.pending) continue;
      const t = attractionOf(item.refId)?.ticketOptions.find(o => o.id === item.refId);
      for (const i of t?.includesTickets ?? []) covered.set(i.ticketId, { reason: "included", ticketId: item.refId, ...(i.note ? { note: i.note } : {}) });
    }
    for (const item of day.items) {
      if (item.type !== "ticket" || item.pending) continue;
      const a = attractionOf(item.refId);
      if (!a) continue;
      // 只看同一天：這種票限當天、只能進一次，隔天再去要另外買。不記進 paid，那張票沒有真的付錢
      const by = covered.get(item.refId);
      if (by) { free.set(item.instanceId, by); continue; }
      // 沒有 siteId＝排的是整張票（「猶太博物館」），跟裡面的會堂也算同一張
      const site = item.siteId ?? "";
      const last = paid.get(item.refId);
      const revisited = last?.sites.has(site) ?? false;
      // 隔天去同一張票的另一個地點：在效期內不重收。每個地點只能進一次，再去同一個地點就要重買
      const stillValid = !!last && !!a.includedPlaces?.length && !revisited
        && day.dayIndex - last.day < (a.includedValidDays ?? Infinity);
      if (last && (today.has(item.refId) || stillValid)) {
        free.set(item.instanceId, { reason: revisited ? "repeat" : "included", ticketId: item.refId });
        last.sites.add(site);
      } else {
        paid.set(item.refId, { day: day.dayIndex, sites: new Set([site]) });
      }
      today.add(item.refId);
    }
  }
  return free;
}
