import { getMockData } from "./mock/data";
import { distanceKm } from "./transport/legs";
import { attractionAliases, matchName, normalizeName } from "./algorithm/name-match";
import { matchAttraction, matchAttractionByName } from "./places/same-place";
import type { ItineraryDay, ItineraryItem, SearchResults } from "./types/schema";

/**
 * 地點 → 地區（PRD 4.2「地點怎麼對到地區」，2026-11-25 Camilla 選乙：照距離）。
 * 現在只有預先讀好的熱門地區；冷門地區的背景讀取還沒做（UJM A 站第一步）。
 */
export const REGION_RADIUS_KM = 30;

interface Region { key: string; name: string; centers: { lat: number; lng: number }[] }

/** 城市資料有中心點就用它；東京、大阪的示範資料沒有，補車站座標 */
const EXTRA_CENTERS: Record<string, { lat: number; lng: number }[]> = {
  tokyo: [{ lat: 35.6812, lng: 139.7671 }],
  osaka: [{ lat: 34.7025, lng: 135.4959 }],
};

export const REGIONS: Region[] = ["tokyo", "osaka", "seoul", "hokkaido"].map(key => {
  const data = getMockData(key);
  const centers = [...data.cities.map(c => c.center), ...(EXTRA_CENTERS[key] ?? [])];
  return { key, name: data.locationInfo.cityName, centers };
});

/** 30 公里內最近的地區；都不在範圍內就是 null */
export function findRegion(at: { lat: number; lng: number }): Region | null {
  let best: { r: Region; d: number } | null = null;
  for (const r of REGIONS) {
    for (const c of r.centers) {
      const d = distanceKm(at, c);
      if (d <= REGION_RADIUS_KM && (!best || d < best.d)) best = { r, d };
    }
  }
  return best?.r ?? null;
}

/** 景點最便宜的票種（跟資源卡片「加入」一樣，寫在計算前提） */
function cheapestTicket(data: SearchResults, attractionId: string): string | undefined {
  const a = data.attractions.find(x => x.id === attractionId);
  return a ? [...a.ticketOptions].sort((x, y) => x.price - y.price)[0]?.id : undefined;
}

/**
 * 搜到的地點加成行程項目（UJM A 站第一步，2026-11-26）：
 * 對得到景點清單（名稱、別名，或 300 公尺內而且名稱像）就加門票（區域加成地點）；對不到加成「價格未查」的地點（v3.5，決定 39）
 */
export function placeToItem(data: SearchResults, place: { name: string; lat?: number; lng?: number; placeId?: string; foodShop?: boolean }): ItineraryItem {
  const coords = place.lat !== undefined && place.lng !== undefined ? { lat: place.lat, lng: place.lng } : {};
  const pid = place.placeId ? { placeId: place.placeId } : {};
  // 餐飲、商店不對門票（2026-12-02 Camilla 選「要擋」）：「札幌電視塔禮品店」名稱包含景點名，不能變成電視塔門票
  if (place.foodShop) return { instanceId: crypto.randomUUID(), type: "place", name: place.name, reason: "unpriced", ...coords, ...pid };
  const byName = matchName(place.name, data.attractions);
  let attractionId = byName.ticketId ? data.attractions.find(a => a.ticketOptions.some(t => t.id === byName.ticketId))?.id : undefined;
  // 區域沒有票種，名稱比對對不到票：另外比區域的名稱與別名
  if (!attractionId) {
    const target = normalizeName(place.name);
    attractionId = data.attractions.find(a => a.kind === "area" && [a.name, ...attractionAliases(a)].some(n => normalizeName(n) === target))?.id;
  }
  // 名稱互相包含（「東京晴空塔」對「東京晴空塔 (Tokyo Skytree)」），只對到一個才算
  if (!attractionId) attractionId = matchAttractionByName(place.name, data.attractions)?.id;
  // 距離：300 公尺內「而且名稱像」才算（matchAttraction，熱門景點同一套，F10）。
  // 以前只看距離，2026-12-02 貼上行程實測：札幌「市時計台」「大通公園」都在電視塔 300 公尺內，全變成電視塔門票，
  // 全部單買多算 ¥2,000、通票看起來比實際划算。Camilla 選甲：名稱不像就當價格未查，少算比多算保守（CLAUDE.md 規則 3）；
  // 同一個景點名稱寫法差很多（例如日文名）對不到時，補別名
  if (!attractionId && place.lat !== undefined && place.lng !== undefined) {
    attractionId = matchAttraction({ id: place.placeId ?? "", name: place.name, lat: place.lat, lng: place.lng }, data.attractions)?.id;
  }
  const attraction = attractionId ? data.attractions.find(a => a.id === attractionId) : undefined;
  if (attraction?.kind === "area") {
    return { instanceId: crypto.randomUUID(), type: "place", name: attraction.name, reason: "area", ...(attraction.location ?? coords), ...pid };
  }
  const ticket = attractionId ? cheapestTicket(data, attractionId) : undefined;
  return ticket
    ? { instanceId: crypto.randomUUID(), type: "ticket", refId: ticket }
    : { instanceId: crypto.randomUUID(), type: "place", name: place.name, reason: "unpriced", ...coords, ...pid };
}

/** 範例行程（UJM A 站：只用金額人工確認過的地區）：函館一日，住湯の川溫泉 */
export function sampleItinerary(key: string): { region: string; days: ItineraryDay[] } | null {
  if (key !== "hakodate") return null;
  const data = getMockData("hokkaido");
  const id = () => crypto.randomUUID();
  const ticket = (attractionId: string): ItineraryItem => ({ instanceId: id(), type: "ticket", refId: cheapestTicket(data, attractionId)! });
  // 不在景點清單裡的：價格未查，不影響比價結果（v3.5 地點）。帶座標才會產生路段
  const place = (name: string, lat: number, lng: number): ItineraryItem => ({ instanceId: id(), type: "place", name, reason: "unpriced", lat, lng });
  return {
    region: "hokkaido",
    days: [
      // 住湯の川溫泉的一天（2026-11-26 Camilla 選甲：照實呈現，不為了讓通票贏而多排車程）。
      // v3.10 拿掉「搭一趟車」（決定 44，Camilla 選甲）：原本 6 趟改成填住宿，路段自動產生
      // 「飯店 → 朝市 → 五稜郭塔 → 香雪園 → 金森 → 函館山纜車 → 飯店」，金額照 NAVITIME 查到的票價。
      // 住宿是區域（湯の川溫泉一帶，座標同驗收題的電車站附近），計算前提會說交通時間是估算
      { dayIndex: 1, lodging: { name: "湯の川溫泉", lat: 41.7795, lng: 140.7898, cityName: "函館", kind: "area" }, items: [
        place("函館朝市", 41.7737, 140.7265),
        ticket("attr_HKD_002"),
        place("香雪園（見晴公園）", 41.7959, 140.798),
        place("金森紅磚倉庫", 41.7667, 140.7170),
        ticket("attr_HKD_001"),
      ] },
      { dayIndex: 2, items: [] },
    ],
  };
}
