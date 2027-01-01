import { includedPlaceOf, plainName } from "./shared-ticket";
import { cheapestTicket } from "../regions";
import { regionData } from "../multi-region";
import type { ItineraryDay, ItineraryItem } from "../types/schema";

/**
 * 下架的門票換成那個景點（規則 7.14，決定 173，2027-01-02 Camilla：「你應該要以景點來取代」）。
 *
 * 為什麼要登記：旅客存的行程和分享連結裡只有門票 id。我們把票從資料裡拿掉後，光看 id 查不出是哪個景點，
 * 所以拿掉或改 id 的那個人要在這裡補一行。忘了補，驗收會不通過（規則 8.39，名單在 scripts/ticket-attractions.json）。
 * 到 2027-01-02 為止沒有拿掉過任何一張門票，所以是空的。
 */
export interface RetiredTicket {
  /** lib/regions.ts 的地區 key */
  region: string;
  /** 景點還在就填；整個景點都拿掉了不填，行程只留名稱 */
  attractionId?: string;
  name: string;
}
export const RETIRED_TICKETS: Record<string, RetiredTicket> = {
  // 例：tkt_OLD_ID: { region: "austria", attractionId: "attr_KHM", name: "藝術史博物館" },
};

/** 查不到又沒登記時寫的名稱（連結被改壞、冷門地區資料重讀過）：旅客看不懂系統代號，所以不顯示 id */
export const UNKNOWN_PLACE = "認不出的景點";

function swap(item: ItineraryItem, table: Record<string, RetiredTicket>): ItineraryItem {
  if (item.type !== "ticket") return item;
  const old = Object.prototype.hasOwnProperty.call(table, item.refId) ? table[item.refId] : undefined;
  if (!old) return item;
  const data = regionData(old.region);
  const a = old.attractionId ? data.attractions.find(x => x.id === old.attractionId) : undefined;
  // 登記了但票還在（例如重新上架）：照原本的
  if (a?.ticketOptions.some(t => t.id === item.refId)) return item;
  const { refId: _old, siteId, type: _type, ...keep } = item; // 順序、備選、待確認、原文都留著
  void _old; void _type;
  const site = includedPlaceOf(a, siteId);
  const next = a && cheapestTicket(data, a.id);
  if (next) return { ...keep, type: "ticket", refId: next, ...(site ? { siteId: site.id } : {}) };
  // 一張票都沒有：不算進比價，寧可少算也不要拿別的票湊（CLAUDE.md 規則 3）
  return {
    ...keep, type: "place", name: plainName((site ?? a)?.name ?? old.name), reason: a?.kind === "area" ? "area" : "unpriced",
    ...(a?.location ? { lat: a.location.lat, lng: a.location.lng } : {}),
  };
}

export const swapRetiredItems = (items: ItineraryItem[], table = RETIRED_TICKETS) => items.map(i => swap(i, table));
export const swapRetiredDays = (days: ItineraryDay[], table = RETIRED_TICKETS): ItineraryDay[] =>
  days.map(d => ({ ...d, items: swapRetiredItems(d.items, table) }));
