import { REGIONS, placeToItem } from "../regions";
import { setRegionDataForTest } from "../multi-region";
import type { ItineraryDay, ItineraryItem, SearchResults } from "../types/schema";

/**
 * 冷門地區讀好之後，把資料包接進比價（UJM B 站背景讀取，2026-12-16 草圖流程③）。
 *
 * 熱門地區寫在程式裡；冷門地區的資料包放在 Upstash，畫面看到「讀好了」才拿。拿到就登記成一個地區：
 * 加進地區清單（30 公里認地區、分頁、分段比價都照熱門地區那一套），資料包放進快取。
 * 地區名用排隊時的名字（貼上行程與搜尋框給的城市名），冷門地點身上的 regionName 才對得起來。
 */
export const bgKey = (name: string) => `bg:${name}`;

/** 這個瀏覽器用過哪些冷門地區的資料包：行程裡的票 id 是那份資料包的，重新打開時要先把資料包拿回來 */
export const BG_REGISTRY = "passcompare.bgpacks.v1";

export function registerColdPack(name: string, data: SearchResults): string {
  const key = bgKey(name);
  if (!REGIONS.some(r => r.key === key)) REGIONS.push({ key, name, centers: data.cities.map(c => c.center) });
  setRegionDataForTest(key, data);
  return key;
}

export function isRegistered(name: string): boolean {
  return REGIONS.some(r => r.key === bgKey(name));
}

/**
 * 行程裡標「在別的地區（name）」的地點，改用讀好的資料包對門票（跟加進熱門地區的地點同一套 placeToItem：
 * 先比地點 ID、再比名稱與別名、最後 300 公尺內而且名稱像）。對不到的變成「價格未查」的地點，照樣留在那天。
 * instanceId 留原本的：行程裡的順序、停留時間不動
 */
export function resolveColdItems<T extends ItineraryItem>(items: T[], name: string, data: SearchResults): { items: ItineraryItem[]; changed: number } {
  let changed = 0;
  const out = items.map(i => {
    if (i.type !== "place" || i.reason !== "other_region" || i.regionName !== name) return i;
    changed++;
    const next = placeToItem(data, { name: i.name, ...(i.placeId ? { placeId: i.placeId } : {}), ...(i.lat !== undefined && i.lng !== undefined ? { lat: i.lat, lng: i.lng } : {}) });
    return { ...next, instanceId: i.instanceId, ...(i.stayMinutes ? { stayMinutes: i.stayMinutes } : {}) } as ItineraryItem;
  });
  return { items: out, changed };
}

export function resolveColdDays(days: ItineraryDay[], name: string, data: SearchResults): { days: ItineraryDay[]; changed: number } {
  let changed = 0;
  const out = days.map(d => {
    const r = resolveColdItems(d.items, name, data);
    changed += r.changed;
    return r.changed ? { ...d, items: r.items } : d;
  });
  return { days: out, changed };
}
