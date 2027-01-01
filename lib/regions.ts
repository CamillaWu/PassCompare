import { getMockData } from "./mock/data";
import { distanceKm } from "./transport/legs";
import { attractionAliases, matchName, normalizeName } from "./algorithm/name-match";
import { matchAttraction, matchIncludedPlace, matchAttractionByName } from "./places/same-place";
import type { ItineraryDay, ItineraryItem, SearchResults, StayKind } from "./types/schema";

/**
 * 地點 → 地區（PRD 4.2「地點怎麼對到地區」，2026-11-25 Camilla 選乙：照距離）。
 * 現在只有預先讀好的熱門地區；冷門地區排隊、等 Camilla 同意後讀，讀好的資料包由 lib/background/packs.ts 加進這份清單（2026-12-16）。
 */
export const REGION_RADIUS_KM = 30;

export interface Region { key: string; name: string; centers: { lat: number; lng: number }[] }

/** 城市資料有中心點就用它；資料沒有城市清單的地區在這裡補車站座標（東京 2026-12-11 有了城市清單，不用再補，目前沒有要補的） */
const EXTRA_CENTERS: Record<string, { lat: number; lng: number }[]> = {
};

export const REGIONS: Region[] = ["tokyo", "kansai", "seoul", "hokkaido", "austria", "busan", "hongkong", "macau", "italy", "fukuoka", "london", "newyork", "germany", "paris", "nagoya", "kanazawa", "kumamoto", "switzerland", "okinawa", "amsterdam", "barcelona", "lisbon", "budapest", "prague"].map(key => {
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
export function cheapestTicket(data: SearchResults, attractionId: string): string | undefined {
  const a = data.attractions.find(x => x.id === attractionId);
  return a ? [...a.ticketOptions].sort((x, y) => x.price - y.price)[0]?.id : undefined;
}

/**
 * 搜到的地點加成行程項目（UJM A 站第一步，2026-11-26）：
 * 對得到景點清單（名稱、別名，或 300 公尺內而且名稱像）就加門票（區域加成地點）；對不到加成「價格未查」的地點（v3.5，決定 39）
 */
export function placeToItem(data: SearchResults, place: { name: string; lat?: number; lng?: number; placeId?: string; foodShop?: boolean; stayKind?: StayKind }): ItineraryItem {
  const coords = place.lat !== undefined && place.lng !== undefined ? { lat: place.lat, lng: place.lng } : {};
  const pid = place.placeId ? { placeId: place.placeId } : {};
  // 餐飲、商店不對門票（2026-12-02 Camilla 選「要擋」）：「札幌電視塔禮品店」名稱包含景點名，不能變成電視塔門票
  if (place.foodShop) return { instanceId: crypto.randomUUID(), type: "place", name: place.name, reason: "unpriced", ...coords, ...pid };
  // 門票裡的其中一個地點（v3.39）：要比景點本身先比，不然「舊猶太墓園」會因為離博物館近、名稱像，變成整張博物館門票，名稱和座標都不對
  const inside = matchIncludedPlace({ id: place.placeId, name: place.name, lat: place.lat, lng: place.lng }, data.attractions);
  const insideTicket = inside && cheapestTicket(data, inside.attraction.id);
  if (inside && insideTicket) return { instanceId: crypto.randomUUID(), type: "ticket", refId: insideTicket, siteId: inside.site.id };
  // 地點 ID 相同最可靠，先比（v3.23，決定 59）：Google 回的名稱是日文、英文或加了分店名時，名稱比對會漏
  const byId = place.placeId ? data.attractions.find(a => a.googlePlaceIds?.includes(place.placeId!)) : undefined;
  const byName = matchName(place.name, data.attractions);
  let attractionId = byId?.id ?? (byName.ticketId ? data.attractions.find(a => a.ticketOptions.some(t => t.id === byName.ticketId))?.id : undefined);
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
    : { instanceId: crypto.randomUUID(), type: "place", name: place.name, reason: "unpriced", ...coords, ...pid, ...(place.stayKind ? { stayKind: place.stayKind } : {}) };
}

/**
 * 範例行程（UJM A 站）：Camilla 2027-10 北海道 8 天（札幌、定山溪、函館、大沼、洞爺湖），2026-12-07 她同意當範例
 * （以前是函館一日，她說太簡單看不出比價的用處）。
 * 座標是手動填的（公開地圖上的大概位置），不是 Google 查到的：Google 條款不准存它的座標。
 * 沒訂飯店，照她 2026-12-07 選的甲：住宿框留空，每天「結束於」選車站，隔天自動從昨晚的車站出發。
 * 這裡的天數、景點跟私人驗收題一樣，但沒有她手算的路段票價，交通照常查路線；金額不當標準答案。
 * key 舊的 "hakodate" 也收，首頁舊連結還能開。
 */
export function sampleItinerary(key: string): { region: string; days: ItineraryDay[] } | null {
  if (key !== "hokkaido8" && key !== "hakodate") return null;
  const data = getMockData("hokkaido");
  const id = () => crypto.randomUUID();
  const ticket = (attractionId: string): ItineraryItem => ({ instanceId: id(), type: "ticket", refId: cheapestTicket(data, attractionId)! });
  // 不在景點清單裡的：未查價，不算進比價（v3.5 地點）。帶座標才會產生路段
  const place = (name: string, lat: number, lng: number): ItineraryItem => ({ instanceId: id(), type: "place", name, reason: "unpriced", lat, lng });
  const custom = (name: string, price: number): ItineraryItem => ({ instanceId: id(), type: "custom", name, price });
  const toyaOnsen = { name: "洞爺湖溫泉巴士總站", lat: 42.5655, lng: 140.8196, kind: "station" as const, countryCode: "JP" };
  return {
    region: "hokkaido",
    days: [
      // 10/24 15:00 到新千歲 → 札幌，晚上藻岩山夜景
      { dayIndex: 1, startFrom: "CTS", startTime: "15:00", endAt: "SAPPORO_STN", items: [ticket("attr_SPK_001")] },
      // 10/25 美瑛、旭川一日團（自訂項目，團費她估的）
      { dayIndex: 2, endAt: "SAPPORO_STN", items: [custom("美瑛、旭川一日團", 9000)] },
      // 10/26 定山溪一日遊：豐平峽水壩 → 二見吊橋 → 定山溪神社 → ふる川泡湯
      { dayIndex: 3, endAt: "SAPPORO_STN", items: [
        place("豐平峽水壩", 42.9041, 141.0760),
        place("二見吊橋", 42.9660, 141.1600),
        place("定山溪神社", 42.9677, 141.1583),
        ticket("attr_SPK_003"),
      ] },
      // 10/27 札幌 → 函館（JR 北斗號），金森紅磚倉庫 → 八幡坂 → 元町公園 → 函館山
      { dayIndex: 4, endAt: "HAKODATE_STN", items: [
        place("金森紅磚倉庫", 41.7667, 140.7170),
        place("八幡坂", 41.7652, 140.7124),
        place("函館元町公園", 41.7640, 140.7112),
        ticket("attr_HKD_001"),
      ] },
      // 10/28 函館朝市 → 大沼國定公園 → 香雪園（晚上點燈）
      { dayIndex: 5, endAt: "HAKODATE_STN", items: [
        place("函館朝市", 41.7737, 140.7265),
        place("大沼國定公園", 41.9717, 140.6690),
        place("香雪園（見晴公園）", 41.7959, 140.7980),
      ] },
      // 10/29 函館 → 洞爺湖（JR 北斗號＋道南巴士），SAIRO 展望台、浮見堂公園、溫泉街
      { dayIndex: 6, endAt: toyaOnsen, items: [
        place("SAIRO 展望台", 42.6128, 140.8766),
        place("浮見堂公園", 42.5672, 140.8265),
      ] },
      // 10/30 洞爺湖 → 札幌，北海道神宮＋圓山公園 → 中島公園
      { dayIndex: 7, endAt: "SAPPORO_STN", items: [
        place("北海道神宮", 43.0541, 141.3077),
        place("圓山公園", 43.0527, 141.3148),
        place("中島公園", 43.0459, 141.3540),
      ] },
      // 10/31 二條市場、北大銀杏並木 → 機場
      { dayIndex: 8, endAt: "CTS", items: [
        place("二條市場", 43.0584, 141.3563),
        place("北大銀杏並木", 43.0745, 141.3420),
      ] },
    ],
  };
}
