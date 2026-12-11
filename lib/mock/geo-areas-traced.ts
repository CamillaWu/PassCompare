import type { GeoArea } from "../types/schema";

/**
 * 手寫的地理範圍（契約 v3.33，決定 70）：行政區資料裝不下的。
 * 「範圍外的指定車站」：Bayern-Ticket 條款寫可以搭到 Salzburg Hbf、Kufstein、Ulm Hbf，
 * 這三站在巴伐利亞外，不補的話慕尼黑→薩爾斯堡（最常見的用法）會被判成範圍外。
 * 每站是車站周圍約 400 公尺的方塊，不留緩衝：條款寫的是「到這一站」，不是一塊區域。
 * 照官方區域圖描的範圍（箱根、富士五湖等）之後也放這裡，basis 一樣是 traced、source.url 指官方圖
 */
const BAHN = { url: "https://www.bahn.de/angebot/regio/laender-tickets/bayern-ticket", license: "條款寫的站名；座標是車站位置" };
/** 箱根周遊券官方「Available use area」圖：箱根町以外，巴士線畫到小田原、御殿場、三島三個端點 */
const HAKONE = { url: "https://www.hakonenavi.jp/international/en/discount_passes/free_pass", license: "官方範圍圖上的端點站名；座標是車站位置" };
const around = (id: string, name: string, lat: number, lng: number, source = BAHN): GeoArea => ({
  id, name, basis: "traced", edgeBufferM: 0, source,
  polygons: [[[lng - 0.006, lat - 0.004], [lng + 0.006, lat - 0.004], [lng + 0.006, lat + 0.004], [lng - 0.006, lat + 0.004]]],
});

export const TRACED_GEO_AREAS: GeoArea[] = [
  around("geo_at_salzburg_hbf", "Salzburg Hbf", 47.8128, 13.0457),
  around("geo_at_kufstein", "Kufstein", 47.5833, 12.1660),
  around("geo_de_ulm_hbf", "Ulm Hbf", 48.3994, 9.9829),
  // 箱根：中途的站（風祭、裾野一帶）沒補，當範圍外（保守）
  around("geo_jp_odawara_sta", "小田原站", 35.2562, 139.1554, HAKONE),
  around("geo_jp_gotemba_sta", "御殿場站", 35.3004, 138.9345, HAKONE),
  around("geo_jp_mishima_sta", "三島站", 35.1263, 138.9111, HAKONE),
];
