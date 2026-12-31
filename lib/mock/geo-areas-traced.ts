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

/** 照官方範圍圖描的一塊區域：點是 [經度, 緯度]。刻意畫得比圖上小一圈，邊界附近交給緩衝判成不確定 */
const traced = (id: string, name: string, edgeBufferM: number, source: GeoArea["source"], ring: [number, number][]): GeoArea => ({
  id, name, basis: "traced", edgeBufferM, source, polygons: [ring],
});
/**
 * わくわく1dayパス 區間指定①：官方圖是一圈邊界站牌（北熊本、渡鹿、県会議事堂、動植物園前、田迎、近見町、池の上、池田二丁目…）。
 * 站牌沒有公開座標可抄，所以用圈內認得出位置的地標（熊本站、熊本城、熊本大學、縣廳、動植物園、田迎）往內畫一圈
 */
const WAKUWAKU = { url: "https://oneday-pass.jp/img/area1.jpg", license: "官方「バス利用可能エリア」圖（2026-04-01 版）上的邊界站名；座標是照地標往內描的近似值" };
/** 濃飛巴士高山市內 2 日券：官網只寫「高山市內路線巴士（Takayama City Line）」。高山市行政區大到包含新穗高，所以只描市區（高山站到飛驒之里、櫻山八幡宮一帶） */
const NOHI = { url: "https://www.nouhibus.co.jp/english/ticket/", license: "官網文字「all Takayama City route buses」；範圍是照高山市區描的近似值" };

/** 港鐵遊客一日通：全線都能搭，只有羅湖、落馬洲兩站不能到。全線用一個包住香港的方框，再挖掉這兩站 */
const MTR = { url: "https://www.mtr.com.hk/en/customer/tickets/day_pass_tourist.html", license: "條款寫的站名；座標是車站位置" };

export const TRACED_GEO_AREAS: GeoArea[] = [
  traced("geo_hk_all", "香港", 0, MTR, [[113.80, 22.13], [114.52, 22.13], [114.52, 22.58], [113.80, 22.58]]),
  around("geo_hk_lo_wu", "羅湖站", 22.5282, 114.1133, MTR),
  around("geo_hk_lok_ma_chau", "落馬洲站", 22.5146, 114.0658, MTR),
  traced("geo_jp_kumamoto_wakuwaku1", "熊本市中心（わくわく1dayパス 區間指定①）", 700, WAKUWAKU, [
    [130.716, 32.826], [130.738, 32.814], [130.744, 32.800], [130.742, 32.789], [130.748, 32.778], [130.735, 32.768], [130.715, 32.767],
    [130.700, 32.764], [130.680, 32.772], [130.672, 32.785], [130.672, 32.800], [130.680, 32.815], [130.695, 32.824],
  ]),
  traced("geo_jp_takayama_urban", "高山市區（高山站、古街、飛驒之里一帶）", 500, NOHI, [
    [137.225, 36.122], [137.275, 36.122], [137.275, 36.165], [137.225, 36.165],
  ]),
  around("geo_at_salzburg_hbf", "Salzburg Hbf", 47.8128, 13.0457),
  around("geo_at_kufstein", "Kufstein", 47.5833, 12.1660),
  around("geo_de_ulm_hbf", "Ulm Hbf", 48.3994, 9.9829),
  // 箱根：中途的站（風祭、裾野一帶）沒補，當範圍外（保守）
  around("geo_jp_odawara_sta", "小田原站", 35.2562, 139.1554, HAKONE),
  around("geo_jp_gotemba_sta", "御殿場站", 35.3004, 138.9345, HAKONE),
  around("geo_jp_mishima_sta", "三島站", 35.1263, 138.9111, HAKONE),
];
