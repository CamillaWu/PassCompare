import { regionData } from "./region-source";
import { cheapestTicket } from "./regions";
import type { ItineraryDay, ItineraryItem } from "./types/schema";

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
  const data = regionData("hokkaido");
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
