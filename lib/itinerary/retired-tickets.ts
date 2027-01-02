import { includedPlaceOf, plainName } from "./shared-ticket";
import { cheapestTicket } from "../regions";
import { hasRegionData, regionData } from "../multi-region";
import { formatMoney } from "../money";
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

/** 下架的門票在哪個地區：跟還在賣的票一起給瀏覽器，它才知道要先下載哪一區（lib/region-source.ts） */
export const retiredRegions = (table = RETIRED_TICKETS): Record<string, string> => Object.fromEntries(Object.entries(table).map(([id, r]) => [id, r.region]));

/** 換掉的一個景點（規則 7.15）。沒有 ticket＝一張票都沒有了，只留景點名稱 */
export interface SwapNote { name: string; ticket?: { name: string; price: number; currency: string } }

function swap(item: ItineraryItem, table: Record<string, RetiredTicket>, notes: SwapNote[]): ItineraryItem {
  if (item.type !== "ticket") return item;
  const old = Object.prototype.hasOwnProperty.call(table, item.refId) ? table[item.refId] : undefined;
  // 那一區的資料包還沒下載（瀏覽器一區一區拿，規則 6.19）：先不換，下載好會再叫一次
  if (!old || !hasRegionData(old.region)) return item;
  const data = regionData(old.region);
  const a = old.attractionId ? data.attractions.find(x => x.id === old.attractionId) : undefined;
  // 登記了但票還在（例如重新上架）：照原本的
  if (a?.ticketOptions.some(t => t.id === item.refId)) return item;
  const { refId: _old, siteId, type: _type, ...keep } = item; // 順序、備選、待確認、原文都留著
  void _old; void _type;
  const site = includedPlaceOf(a, siteId);
  const next = a && cheapestTicket(data, a.id);
  const name = plainName((site ?? a)?.name ?? old.name);
  const t = a?.ticketOptions.find(x => x.id === next);
  // 同一個景點排兩次只說一次
  if (!notes.some(n => n.name === name)) notes.push({ name, ...(t ? { ticket: { name: t.name, price: t.price, currency: data.locationInfo.currencyCode } } : {}) });
  if (next) return { ...keep, type: "ticket", refId: next, ...(site ? { siteId: site.id } : {}) };
  // 一張票都沒有：不算進比價，寧可少算也不要拿別的票湊（CLAUDE.md 規則 3）
  return {
    ...keep, type: "place", name, reason: a?.kind === "area" ? "area" : "unpriced",
    ...(a?.location ? { lat: a.location.lat, lng: a.location.lng } : {}),
  };
}

/** 整份行程（含還沒排的）換一遍，順便記下換了哪些，給行程最上面那條說明用 */
export function swapRetired(days: ItineraryDay[], unscheduled: ItineraryItem[] = [], table = RETIRED_TICKETS): { days: ItineraryDay[]; unscheduled: ItineraryItem[]; notes: SwapNote[] } {
  const notes: SwapNote[] = [];
  return {
    days: days.map(d => ({ ...d, items: d.items.map(i => swap(i, table, notes)) })),
    unscheduled: unscheduled.map(i => swap(i, table, notes)),
    notes,
  };
}

/** 最多列幾個：全部列出來會把行程擠出手機畫面 */
const MAX_NOTES = 5;

/** 行程最上面那條說明的每一行（規則 7.15，決定 177，2027-01-02 Camilla 選甲） */
export function swapNoteLines(notes: SwapNote[]): { name?: string; text: string }[] {
  const lines: { name?: string; text: string }[] = notes.slice(0, MAX_NOTES).map(n => ({
    name: n.name,
    text: n.ticket ? `原本選的票已經沒有了，改用「${n.ticket.name}」${formatMoney(n.ticket.price, n.ticket.currency)}` : "原本選的票已經沒有了，目前查不到門票，先不算進比價",
  }));
  if (notes.length > MAX_NOTES) lines.push({ text: `還有 ${notes.length - MAX_NOTES} 個景點也換了` });
  return lines;
}
