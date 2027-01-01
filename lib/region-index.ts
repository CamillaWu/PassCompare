/**
 * 熱門地區的索引：代號、名稱、中心點（認「地點在哪個地區」用）。
 *
 * 為什麼另外放一份、不從資料包算（2027-01-02）：以前 lib/regions.ts 為了拿這幾個座標，引用了全部 24 區的通票與門票，
 * 瀏覽器打開行程頁就得下載 9 MB 的程式檔，不管旅客只去一區。索引只有 3 KB，瀏覽器先有它就認得出地區，
 * 資料包等真的用到那一區才下載（lib/region-loader.ts）。
 * 新增地區、改城市中心點時這裡也要改；忘了改驗收會擋（驗收「地區索引跟資料包一致」）
 */
export interface Region { key: string; name: string; centers: { lat: number; lng: number }[] }

export const REGION_INDEX: Region[] = [
  { key: "tokyo", name: "東京", centers: [{ lat: 35.6812, lng: 139.7671 }, { lat: 35.24, lng: 139.05 }, { lat: 35.319, lng: 139.5503 }, { lat: 35.4986, lng: 138.7689 }] },
  { key: "kansai", name: "關西", centers: [{ lat: 34.7025, lng: 135.4959 }, { lat: 35.0116, lng: 135.7681 }, { lat: 34.6851, lng: 135.8048 }, { lat: 34.6913, lng: 135.183 }] },
  { key: "seoul", name: "首爾", centers: [{ lat: 37.5665, lng: 126.978 }] },
  { key: "hokkaido", name: "北海道", centers: [{ lat: 43.0618, lng: 141.3545 }, { lat: 41.7687, lng: 140.7288 }, { lat: 42.5654, lng: 140.8187 }] },
  { key: "austria", name: "奧地利", centers: [{ lat: 48.2082, lng: 16.3738 }, { lat: 47.5622, lng: 13.6493 }, { lat: 47.8, lng: 13.044 }, { lat: 47.63, lng: 13.002 }] },
  { key: "busan", name: "釜山", centers: [{ lat: 35.1796, lng: 129.0756 }] },
  { key: "hongkong", name: "香港", centers: [{ lat: 22.2988, lng: 114.1722 }] },
  { key: "macau", name: "澳門", centers: [{ lat: 22.17, lng: 113.553 }] },
  { key: "italy", name: "義大利", centers: [{ lat: 41.8986, lng: 12.4769 }, { lat: 43.7731, lng: 11.2558 }, { lat: 45.4372, lng: 12.3346 }] },
  { key: "fukuoka", name: "福岡", centers: [{ lat: 33.5902, lng: 130.4017 }, { lat: 33.5196, lng: 130.5354 }, { lat: 33.1631, lng: 130.4058 }, { lat: 33.9446, lng: 130.9617 }, { lat: 33.265, lng: 131.358 }, { lat: 33.2846, lng: 131.4914 }] },
  { key: "london", name: "倫敦", centers: [{ lat: 51.5074, lng: -0.1278 }] },
  { key: "newyork", name: "紐約", centers: [{ lat: 40.758, lng: -73.9855 }] },
  { key: "germany", name: "德國", centers: [{ lat: 48.1374, lng: 11.5755 }, { lat: 47.5696, lng: 10.7004 }, { lat: 52.52, lng: 13.405 }] },
  { key: "paris", name: "巴黎", centers: [{ lat: 48.8566, lng: 2.3522 }] },
  { key: "nagoya", name: "名古屋高山", centers: [{ lat: 35.1709, lng: 136.8815 }, { lat: 36.1408, lng: 137.2517 }, { lat: 36.24, lng: 137.565 }] },
  { key: "kanazawa", name: "金澤", centers: [{ lat: 36.5781, lng: 136.648 }, { lat: 36.3203, lng: 136.3497 }, { lat: 37.15, lng: 136.91 }, { lat: 36.7412, lng: 137.0152 }, { lat: 36.7013, lng: 137.2131 }, { lat: 36.33, lng: 136.91 }] },
  { key: "kumamoto", name: "熊本阿蘇", centers: [{ lat: 32.8031, lng: 130.7079 }, { lat: 32.918, lng: 131.07 }] },
  { key: "switzerland", name: "瑞士", centers: [{ lat: 47.3769, lng: 8.5417 }, { lat: 47.0502, lng: 8.3093 }, { lat: 46.6863, lng: 7.8632 }, { lat: 46.0207, lng: 7.7491 }, { lat: 46.8196, lng: 8.403 }] },
  { key: "okinawa", name: "沖繩", centers: [{ lat: 26.2124, lng: 127.6792 }, { lat: 26.37, lng: 127.79 }, { lat: 26.66, lng: 127.95 }] },
  { key: "amsterdam", name: "阿姆斯特丹", centers: [{ lat: 52.3676, lng: 4.9041 }] },
  { key: "barcelona", name: "巴塞隆納", centers: [{ lat: 41.3874, lng: 2.1686 }] },
  { key: "lisbon", name: "里斯本", centers: [{ lat: 38.7139, lng: -9.1394 }, { lat: 38.7976, lng: -9.3907 }, { lat: 38.697, lng: -9.4215 }] },
  { key: "budapest", name: "布達佩斯", centers: [{ lat: 47.4979, lng: 19.0402 }] },
  { key: "prague", name: "布拉格", centers: [{ lat: 50.0875, lng: 14.4213 }] },
];
