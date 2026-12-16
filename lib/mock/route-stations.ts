/**
 * 路線圖展開的站清單（PRD 決定 70）。由 scripts/geo/route-stations.py 產生，不要手改。
 * 站名與座標：國土交通省 國土數值情報（鐵道資料）N02-24
 */
export const ROUTE_STATIONS: Record<string, { note: string; stations: { nameInTerms: string; lat: number; lng: number; radiusM: number }[] }> = {
 "keihan_kyoto_main": {
  "note": "京阪本線 出町柳～石清水八幡宮（官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "出町柳",
    "lat": 35.0299,
    "lng": 135.77258,
    "radiusM": 300
   },
   {
    "nameInTerms": "神宮丸太町",
    "lat": 35.01836,
    "lng": 135.77224,
    "radiusM": 300
   },
   {
    "nameInTerms": "三条",
    "lat": 35.00879,
    "lng": 135.77234,
    "radiusM": 300
   },
   {
    "nameInTerms": "祇園四条",
    "lat": 35.00336,
    "lng": 135.77195,
    "radiusM": 300
   },
   {
    "nameInTerms": "清水五条",
    "lat": 34.99657,
    "lng": 135.7687,
    "radiusM": 300
   },
   {
    "nameInTerms": "七条",
    "lat": 34.9901,
    "lng": 135.76763,
    "radiusM": 300
   },
   {
    "nameInTerms": "東福寺",
    "lat": 34.98143,
    "lng": 135.77001,
    "radiusM": 300
   },
   {
    "nameInTerms": "鳥羽街道",
    "lat": 34.97382,
    "lng": 135.77001,
    "radiusM": 300
   },
   {
    "nameInTerms": "伏見稲荷",
    "lat": 34.96913,
    "lng": 135.76931,
    "radiusM": 300
   },
   {
    "nameInTerms": "龍谷大前深草",
    "lat": 34.96402,
    "lng": 135.77014,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤森",
    "lat": 34.95688,
    "lng": 135.77022,
    "radiusM": 300
   },
   {
    "nameInTerms": "墨染",
    "lat": 34.94817,
    "lng": 135.7691,
    "radiusM": 300
   },
   {
    "nameInTerms": "丹波橋",
    "lat": 34.93892,
    "lng": 135.76542,
    "radiusM": 300
   },
   {
    "nameInTerms": "伏見桃山",
    "lat": 34.9325,
    "lng": 135.76436,
    "radiusM": 300
   },
   {
    "nameInTerms": "中書島",
    "lat": 34.92678,
    "lng": 135.76027,
    "radiusM": 300
   },
   {
    "nameInTerms": "淀",
    "lat": 34.90652,
    "lng": 135.721,
    "radiusM": 300
   },
   {
    "nameInTerms": "石清水八幡宮",
    "lat": 34.88469,
    "lng": 135.69988,
    "radiusM": 300
   }
  ]
 },
 "keihan_nakanoshima": {
  "note": "京阪中之島線 天滿橋～中之島（官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "天満橋",
    "lat": 34.69039,
    "lng": 135.5163,
    "radiusM": 300
   },
   {
    "nameInTerms": "なにわ橋",
    "lat": 34.69228,
    "lng": 135.50799,
    "radiusM": 300
   },
   {
    "nameInTerms": "大江橋",
    "lat": 34.69436,
    "lng": 135.50097,
    "radiusM": 300
   },
   {
    "nameInTerms": "渡辺橋",
    "lat": 34.69405,
    "lng": 135.4959,
    "radiusM": 300
   },
   {
    "nameInTerms": "中之島",
    "lat": 34.6917,
    "lng": 135.4879,
    "radiusM": 300
   }
  ]
 },
 "odakyu_fujisawa_enoshima": {
  "note": "小田急江之島線 藤澤～片瀨江之島（官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "藤沢",
    "lat": 35.33859,
    "lng": 139.48712,
    "radiusM": 300
   },
   {
    "nameInTerms": "本鵠沼",
    "lat": 35.33103,
    "lng": 139.47529,
    "radiusM": 300
   },
   {
    "nameInTerms": "鵠沼海岸",
    "lat": 35.32075,
    "lng": 139.47122,
    "radiusM": 300
   },
   {
    "nameInTerms": "片瀬江ノ島",
    "lat": 35.30931,
    "lng": 139.48292,
    "radiusM": 300
   }
  ]
 }
};
