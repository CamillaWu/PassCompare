import type { GeoArea } from "../types/schema";

/**
 * 手寫的地理範圍（契約 v3.33，決定 70）：行政區資料裝不下的。
 * 目前只有「州界外的指定車站」：Bayern-Ticket 條款寫可以搭到 Salzburg Hbf、Kufstein、Ulm Hbf，
 * 這三站在巴伐利亞外，不補的話慕尼黑→薩爾斯堡（最常見的用法）會被判成範圍外。
 * 每站是車站周圍約 400 公尺的方塊，不留緩衝：條款寫的是「到這一站」，不是一塊區域。
 * 照官方區域圖描的範圍（箱根、富士五湖等）之後也放這裡，basis 一樣是 traced、source.url 指官方圖
 */
const BAHN = { url: "https://www.bahn.de/angebot/regio/laender-tickets/bayern-ticket", license: "條款寫的站名；座標是車站位置" };
const around = (id: string, name: string, lat: number, lng: number): GeoArea => ({
  id, name, basis: "traced", edgeBufferM: 0, source: BAHN,
  polygons: [[[lng - 0.006, lat - 0.004], [lng + 0.006, lat - 0.004], [lng + 0.006, lat + 0.004], [lng - 0.006, lat + 0.004]]],
});

export const TRACED_GEO_AREAS: GeoArea[] = [
  around("geo_at_salzburg_hbf", "Salzburg Hbf", 47.8128, 13.0457),
  around("geo_at_kufstein", "Kufstein", 47.5833, 12.1660),
  around("geo_de_ulm_hbf", "Ulm Hbf", 48.3994, 9.9829),
];
