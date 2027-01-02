import type { ItineraryDay, ItineraryItem } from "../types/schema";

/**
 * 以前收在別張門票裡、現在有自己門票的地點（2027-01-02 威尼斯四座小館）。
 * 為什麼要換：旅客存過的行程和分享連結還寫著「雷佐尼科宮門票裡的莫契尼哥宮」，
 * 不換的話會變成雷佐尼科宮，名稱和價格都錯。
 */
const SPLIT: Record<string, string> = {
  "tkt_CA_REZZONICO#mocenigo": "tkt_MOCENIGO",
  "tkt_CA_REZZONICO#goldoni": "tkt_GOLDONI",
  "tkt_MUSEO_VETRO#burano_lace": "tkt_MERLETTO",
  "tkt_MUSEO_VETRO#torcello": "tkt_TORCELLO",
};

export function moveSplitSite(i: ItineraryItem): ItineraryItem {
  const to = i.type === "ticket" && i.siteId ? SPLIT[`${i.refId}#${i.siteId}`] : undefined;
  if (!to || i.type !== "ticket") return i;
  const { siteId: _old, ...rest } = i;
  return { ...rest, refId: to };
}

export const moveSplitSites = (days: ItineraryDay[]): ItineraryDay[] => days.map(d => ({ ...d, items: d.items.map(moveSplitSite) }));
