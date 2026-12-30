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
 },
 "enoden_kamakura_hase": {
  "note": "江之電 鎌倉～長谷（鎌倉市官網寫的區間）",
  "stations": [
   {
    "nameInTerms": "鎌倉",
    "lat": 35.31829,
    "lng": 139.55009,
    "radiusM": 300
   },
   {
    "nameInTerms": "和田塚",
    "lat": 35.31374,
    "lng": 139.54538,
    "radiusM": 300
   },
   {
    "nameInTerms": "由比ヶ浜",
    "lat": 35.31288,
    "lng": 139.54158,
    "radiusM": 300
   },
   {
    "nameInTerms": "長谷",
    "lat": 35.31132,
    "lng": 139.53626,
    "radiusM": 300
   }
  ]
 },
 "jrh_otaru_iwamizawa": {
  "note": "JR 函館線 小樽～岩見澤（JR 北海道 Area Pass 手冊範圍圖）",
  "stations": [
   {
    "nameInTerms": "小樽",
    "lat": 43.19712,
    "lng": 140.99368,
    "radiusM": 300
   },
   {
    "nameInTerms": "南小樽",
    "lat": 43.18653,
    "lng": 141.00789,
    "radiusM": 300
   },
   {
    "nameInTerms": "小樽築港",
    "lat": 43.18088,
    "lng": 141.02784,
    "radiusM": 300
   },
   {
    "nameInTerms": "朝里",
    "lat": 43.17686,
    "lng": 141.0639,
    "radiusM": 300
   },
   {
    "nameInTerms": "銭函",
    "lat": 43.14341,
    "lng": 141.15992,
    "radiusM": 300
   },
   {
    "nameInTerms": "ほしみ",
    "lat": 43.13346,
    "lng": 141.1915,
    "radiusM": 300
   },
   {
    "nameInTerms": "星置",
    "lat": 43.13227,
    "lng": 141.21064,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲穂",
    "lat": 43.1284,
    "lng": 141.22244,
    "radiusM": 300
   },
   {
    "nameInTerms": "手稲",
    "lat": 43.12013,
    "lng": 141.24385,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲積公園",
    "lat": 43.11231,
    "lng": 141.25676,
    "radiusM": 300
   },
   {
    "nameInTerms": "発寒",
    "lat": 43.10018,
    "lng": 141.27663,
    "radiusM": 300
   },
   {
    "nameInTerms": "発寒中央",
    "lat": 43.08927,
    "lng": 141.29458,
    "radiusM": 300
   },
   {
    "nameInTerms": "琴似",
    "lat": 43.08151,
    "lng": 141.3074,
    "radiusM": 300
   },
   {
    "nameInTerms": "桑園",
    "lat": 43.07075,
    "lng": 141.33192,
    "radiusM": 300
   },
   {
    "nameInTerms": "札幌",
    "lat": 43.06842,
    "lng": 141.35021,
    "radiusM": 300
   },
   {
    "nameInTerms": "苗穂",
    "lat": 43.0686,
    "lng": 141.37382,
    "radiusM": 300
   },
   {
    "nameInTerms": "白石",
    "lat": 43.05476,
    "lng": 141.41407,
    "radiusM": 300
   },
   {
    "nameInTerms": "厚別",
    "lat": 43.04497,
    "lng": 141.46323,
    "radiusM": 300
   },
   {
    "nameInTerms": "森林公園",
    "lat": 43.05644,
    "lng": 141.48153,
    "radiusM": 300
   },
   {
    "nameInTerms": "大麻",
    "lat": 43.07222,
    "lng": 141.49672,
    "radiusM": 300
   },
   {
    "nameInTerms": "野幌",
    "lat": 43.09262,
    "lng": 141.52981,
    "radiusM": 300
   },
   {
    "nameInTerms": "高砂",
    "lat": 43.10016,
    "lng": 141.5407,
    "radiusM": 300
   },
   {
    "nameInTerms": "江別",
    "lat": 43.11014,
    "lng": 141.55658,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊幌",
    "lat": 43.13649,
    "lng": 141.62476,
    "radiusM": 300
   },
   {
    "nameInTerms": "幌向",
    "lat": 43.15159,
    "lng": 141.65563,
    "radiusM": 300
   },
   {
    "nameInTerms": "上幌向",
    "lat": 43.18181,
    "lng": 141.71526,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩見沢",
    "lat": 43.20411,
    "lng": 141.75924,
    "radiusM": 300
   }
  ]
 },
 "jrh_sapporo_iryodaigaku": {
  "note": "JR 函館線＋札沼線 札幌～北海道醫療大學（札幌登別 Area Pass 手冊範圍圖）",
  "stations": [
   {
    "nameInTerms": "札幌",
    "lat": 43.06842,
    "lng": 141.35021,
    "radiusM": 300
   },
   {
    "nameInTerms": "桑園",
    "lat": 43.07075,
    "lng": 141.33192,
    "radiusM": 300
   },
   {
    "nameInTerms": "八軒",
    "lat": 43.08622,
    "lng": 141.31917,
    "radiusM": 300
   },
   {
    "nameInTerms": "新川",
    "lat": 43.09857,
    "lng": 141.32373,
    "radiusM": 300
   },
   {
    "nameInTerms": "新琴似",
    "lat": 43.11304,
    "lng": 141.33514,
    "radiusM": 300
   },
   {
    "nameInTerms": "太平",
    "lat": 43.12392,
    "lng": 141.34926,
    "radiusM": 300
   },
   {
    "nameInTerms": "百合が原",
    "lat": 43.1314,
    "lng": 141.36068,
    "radiusM": 300
   },
   {
    "nameInTerms": "篠路",
    "lat": 43.14508,
    "lng": 141.36424,
    "radiusM": 300
   },
   {
    "nameInTerms": "拓北",
    "lat": 43.15551,
    "lng": 141.38108,
    "radiusM": 300
   },
   {
    "nameInTerms": "あいの里教育大",
    "lat": 43.15511,
    "lng": 141.39876,
    "radiusM": 300
   },
   {
    "nameInTerms": "あいの里公園",
    "lat": 43.1609,
    "lng": 141.41303,
    "radiusM": 300
   },
   {
    "nameInTerms": "ロイズタウン",
    "lat": 43.17971,
    "lng": 141.43649,
    "radiusM": 300
   },
   {
    "nameInTerms": "太美",
    "lat": 43.18985,
    "lng": 141.44906,
    "radiusM": 300
   },
   {
    "nameInTerms": "当別",
    "lat": 43.22214,
    "lng": 141.51379,
    "radiusM": 300
   },
   {
    "nameInTerms": "北海道医療大学",
    "lat": 43.23108,
    "lng": 141.55012,
    "radiusM": 300
   }
  ]
 },
 "jrh_sapporo_airport": {
  "note": "JR 函館線＋千歲線 札幌～新千歲機場（JR 北海道 Area Pass 手冊範圍圖）",
  "stations": [
   {
    "nameInTerms": "札幌",
    "lat": 43.06842,
    "lng": 141.35021,
    "radiusM": 300
   },
   {
    "nameInTerms": "苗穂",
    "lat": 43.0686,
    "lng": 141.37382,
    "radiusM": 300
   },
   {
    "nameInTerms": "白石",
    "lat": 43.05476,
    "lng": 141.41407,
    "radiusM": 300
   },
   {
    "nameInTerms": "新札幌",
    "lat": 43.03869,
    "lng": 141.47251,
    "radiusM": 300
   },
   {
    "nameInTerms": "上野幌",
    "lat": 43.01626,
    "lng": 141.48715,
    "radiusM": 300
   },
   {
    "nameInTerms": "北広島",
    "lat": 42.97919,
    "lng": 141.56311,
    "radiusM": 300
   },
   {
    "nameInTerms": "島松",
    "lat": 42.92244,
    "lng": 141.57314,
    "radiusM": 300
   },
   {
    "nameInTerms": "恵み野",
    "lat": 42.90261,
    "lng": 141.57442,
    "radiusM": 300
   },
   {
    "nameInTerms": "恵庭",
    "lat": 42.88311,
    "lng": 141.58632,
    "radiusM": 300
   },
   {
    "nameInTerms": "サッポロビール庭園",
    "lat": 42.86697,
    "lng": 141.60543,
    "radiusM": 300
   },
   {
    "nameInTerms": "長都",
    "lat": 42.85217,
    "lng": 141.623,
    "radiusM": 300
   },
   {
    "nameInTerms": "千歳",
    "lat": 42.82816,
    "lng": 141.65198,
    "radiusM": 300
   },
   {
    "nameInTerms": "南千歳",
    "lat": 42.80821,
    "lng": 141.67521,
    "radiusM": 300
   },
   {
    "nameInTerms": "新千歳空港",
    "lat": 42.78754,
    "lng": 141.68079,
    "radiusM": 300
   }
  ]
 },
 "jrh_minamichitose_noboribetsu": {
  "note": "JR 千歲線＋室蘭線 南千歲～登別（札幌登別 Area Pass 手冊範圍圖，不含洞爺）",
  "stations": [
   {
    "nameInTerms": "南千歳",
    "lat": 42.80821,
    "lng": 141.67521,
    "radiusM": 300
   },
   {
    "nameInTerms": "植苗",
    "lat": 42.71362,
    "lng": 141.73529,
    "radiusM": 300
   },
   {
    "nameInTerms": "沼ノ端",
    "lat": 42.67195,
    "lng": 141.69304,
    "radiusM": 300
   },
   {
    "nameInTerms": "苫小牧",
    "lat": 42.63929,
    "lng": 141.59581,
    "radiusM": 300
   },
   {
    "nameInTerms": "青葉",
    "lat": 42.63055,
    "lng": 141.56992,
    "radiusM": 300
   },
   {
    "nameInTerms": "糸井",
    "lat": 42.62259,
    "lng": 141.54627,
    "radiusM": 300
   },
   {
    "nameInTerms": "錦岡",
    "lat": 42.60255,
    "lng": 141.48723,
    "radiusM": 300
   },
   {
    "nameInTerms": "社台",
    "lat": 42.57905,
    "lng": 141.41778,
    "radiusM": 300
   },
   {
    "nameInTerms": "白老",
    "lat": 42.55468,
    "lng": 141.35991,
    "radiusM": 300
   },
   {
    "nameInTerms": "萩野",
    "lat": 42.52145,
    "lng": 141.30618,
    "radiusM": 300
   },
   {
    "nameInTerms": "北吉原",
    "lat": 42.50885,
    "lng": 141.28584,
    "radiusM": 300
   },
   {
    "nameInTerms": "竹浦",
    "lat": 42.49294,
    "lng": 141.26031,
    "radiusM": 300
   },
   {
    "nameInTerms": "虎杖浜",
    "lat": 42.46489,
    "lng": 141.21518,
    "radiusM": 300
   },
   {
    "nameInTerms": "登別",
    "lat": 42.45207,
    "lng": 141.18088,
    "radiusM": 300
   }
  ]
 },
 "jrh_otaru_asahikawa": {
  "note": "JR 函館線 小樽～旭川（札幌富良野 Area Pass 手冊範圍圖）",
  "stations": [
   {
    "nameInTerms": "小樽",
    "lat": 43.19712,
    "lng": 140.99368,
    "radiusM": 300
   },
   {
    "nameInTerms": "南小樽",
    "lat": 43.18653,
    "lng": 141.00789,
    "radiusM": 300
   },
   {
    "nameInTerms": "小樽築港",
    "lat": 43.18088,
    "lng": 141.02784,
    "radiusM": 300
   },
   {
    "nameInTerms": "朝里",
    "lat": 43.17686,
    "lng": 141.0639,
    "radiusM": 300
   },
   {
    "nameInTerms": "銭函",
    "lat": 43.14341,
    "lng": 141.15992,
    "radiusM": 300
   },
   {
    "nameInTerms": "ほしみ",
    "lat": 43.13346,
    "lng": 141.1915,
    "radiusM": 300
   },
   {
    "nameInTerms": "星置",
    "lat": 43.13227,
    "lng": 141.21064,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲穂",
    "lat": 43.1284,
    "lng": 141.22244,
    "radiusM": 300
   },
   {
    "nameInTerms": "手稲",
    "lat": 43.12013,
    "lng": 141.24385,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲積公園",
    "lat": 43.11231,
    "lng": 141.25676,
    "radiusM": 300
   },
   {
    "nameInTerms": "発寒",
    "lat": 43.10018,
    "lng": 141.27663,
    "radiusM": 300
   },
   {
    "nameInTerms": "発寒中央",
    "lat": 43.08927,
    "lng": 141.29458,
    "radiusM": 300
   },
   {
    "nameInTerms": "琴似",
    "lat": 43.08151,
    "lng": 141.3074,
    "radiusM": 300
   },
   {
    "nameInTerms": "桑園",
    "lat": 43.07075,
    "lng": 141.33192,
    "radiusM": 300
   },
   {
    "nameInTerms": "札幌",
    "lat": 43.06842,
    "lng": 141.35021,
    "radiusM": 300
   },
   {
    "nameInTerms": "苗穂",
    "lat": 43.0686,
    "lng": 141.37382,
    "radiusM": 300
   },
   {
    "nameInTerms": "白石",
    "lat": 43.05476,
    "lng": 141.41407,
    "radiusM": 300
   },
   {
    "nameInTerms": "厚別",
    "lat": 43.04497,
    "lng": 141.46323,
    "radiusM": 300
   },
   {
    "nameInTerms": "森林公園",
    "lat": 43.05644,
    "lng": 141.48153,
    "radiusM": 300
   },
   {
    "nameInTerms": "大麻",
    "lat": 43.07222,
    "lng": 141.49672,
    "radiusM": 300
   },
   {
    "nameInTerms": "野幌",
    "lat": 43.09262,
    "lng": 141.52981,
    "radiusM": 300
   },
   {
    "nameInTerms": "高砂",
    "lat": 43.10016,
    "lng": 141.5407,
    "radiusM": 300
   },
   {
    "nameInTerms": "江別",
    "lat": 43.11014,
    "lng": 141.55658,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊幌",
    "lat": 43.13649,
    "lng": 141.62476,
    "radiusM": 300
   },
   {
    "nameInTerms": "幌向",
    "lat": 43.15159,
    "lng": 141.65563,
    "radiusM": 300
   },
   {
    "nameInTerms": "上幌向",
    "lat": 43.18181,
    "lng": 141.71526,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩見沢",
    "lat": 43.20411,
    "lng": 141.75924,
    "radiusM": 300
   },
   {
    "nameInTerms": "峰延",
    "lat": 43.26467,
    "lng": 141.81468,
    "radiusM": 300
   },
   {
    "nameInTerms": "光珠内",
    "lat": 43.29267,
    "lng": 141.84468,
    "radiusM": 300
   },
   {
    "nameInTerms": "美唄",
    "lat": 43.33066,
    "lng": 141.86213,
    "radiusM": 300
   },
   {
    "nameInTerms": "奈井江",
    "lat": 43.42401,
    "lng": 141.88927,
    "radiusM": 300
   },
   {
    "nameInTerms": "砂川",
    "lat": 43.49361,
    "lng": 141.90972,
    "radiusM": 300
   },
   {
    "nameInTerms": "滝川",
    "lat": 43.55522,
    "lng": 141.90078,
    "radiusM": 300
   },
   {
    "nameInTerms": "江部乙",
    "lat": 43.62763,
    "lng": 141.93592,
    "radiusM": 300
   },
   {
    "nameInTerms": "妹背牛",
    "lat": 43.69096,
    "lng": 141.96665,
    "radiusM": 300
   },
   {
    "nameInTerms": "深川",
    "lat": 43.72125,
    "lng": 142.04145,
    "radiusM": 300
   },
   {
    "nameInTerms": "近文",
    "lat": 43.7893,
    "lng": 142.32533,
    "radiusM": 300
   },
   {
    "nameInTerms": "旭川",
    "lat": 43.76344,
    "lng": 142.35792,
    "radiusM": 300
   }
  ]
 },
 "jrh_takikawa_furano": {
  "note": "JR 根室線 瀧川～富良野（札幌富良野 Area Pass 手冊範圍圖）",
  "stations": [
   {
    "nameInTerms": "滝川",
    "lat": 43.55522,
    "lng": 141.90078,
    "radiusM": 300
   },
   {
    "nameInTerms": "東滝川",
    "lat": 43.57393,
    "lng": 141.98041,
    "radiusM": 300
   },
   {
    "nameInTerms": "赤平",
    "lat": 43.55488,
    "lng": 142.04866,
    "radiusM": 300
   },
   {
    "nameInTerms": "茂尻",
    "lat": 43.5371,
    "lng": 142.08213,
    "radiusM": 300
   },
   {
    "nameInTerms": "平岸",
    "lat": 43.54129,
    "lng": 142.12527,
    "radiusM": 300
   },
   {
    "nameInTerms": "芦別",
    "lat": 43.51666,
    "lng": 142.18425,
    "radiusM": 300
   },
   {
    "nameInTerms": "上芦別",
    "lat": 43.48853,
    "lng": 142.21107,
    "radiusM": 300
   },
   {
    "nameInTerms": "野花南",
    "lat": 43.47447,
    "lng": 142.26175,
    "radiusM": 300
   },
   {
    "nameInTerms": "富良野",
    "lat": 43.3472,
    "lng": 142.39143,
    "radiusM": 300
   }
  ]
 },
 "jrh_asahikawa_furano": {
  "note": "JR 富良野線 旭川～美瑛～富良野（札幌富良野 Area Pass 手冊範圍圖）",
  "stations": [
   {
    "nameInTerms": "旭川",
    "lat": 43.76229,
    "lng": 142.35822,
    "radiusM": 300
   },
   {
    "nameInTerms": "神楽岡",
    "lat": 43.74507,
    "lng": 142.35825,
    "radiusM": 300
   },
   {
    "nameInTerms": "緑が丘",
    "lat": 43.73114,
    "lng": 142.36567,
    "radiusM": 300
   },
   {
    "nameInTerms": "西御料",
    "lat": 43.72084,
    "lng": 142.37155,
    "radiusM": 300
   },
   {
    "nameInTerms": "西瑞穂",
    "lat": 43.70247,
    "lng": 142.38211,
    "radiusM": 300
   },
   {
    "nameInTerms": "西神楽",
    "lat": 43.68224,
    "lng": 142.39366,
    "radiusM": 300
   },
   {
    "nameInTerms": "西聖和",
    "lat": 43.669,
    "lng": 142.4152,
    "radiusM": 300
   },
   {
    "nameInTerms": "千代ヶ岡",
    "lat": 43.64374,
    "lng": 142.45112,
    "radiusM": 300
   },
   {
    "nameInTerms": "北美瑛",
    "lat": 43.61789,
    "lng": 142.47966,
    "radiusM": 300
   },
   {
    "nameInTerms": "美瑛",
    "lat": 43.59118,
    "lng": 142.46169,
    "radiusM": 300
   },
   {
    "nameInTerms": "美馬牛",
    "lat": 43.53744,
    "lng": 142.44714,
    "radiusM": 300
   },
   {
    "nameInTerms": "上富良野",
    "lat": 43.46412,
    "lng": 142.4688,
    "radiusM": 300
   },
   {
    "nameInTerms": "西中",
    "lat": 43.42947,
    "lng": 142.44181,
    "radiusM": 300
   },
   {
    "nameInTerms": "中富良野",
    "lat": 43.40573,
    "lng": 142.42091,
    "radiusM": 300
   },
   {
    "nameInTerms": "鹿討",
    "lat": 43.38755,
    "lng": 142.40494,
    "radiusM": 300
   },
   {
    "nameInTerms": "学田",
    "lat": 43.36652,
    "lng": 142.38648,
    "radiusM": 300
   },
   {
    "nameInTerms": "富良野",
    "lat": 43.3472,
    "lng": 142.39143,
    "radiusM": 300
   }
  ]
 },
 "ir_kurikara_daishoji": {
  "note": "IR 石川鐵道 俱利伽羅～大聖寺（全線）",
  "stations": [
   {
    "nameInTerms": "倶利伽羅",
    "lat": 36.67248,
    "lng": 136.7916,
    "radiusM": 300
   },
   {
    "nameInTerms": "津幡",
    "lat": 36.65788,
    "lng": 136.73073,
    "radiusM": 300
   },
   {
    "nameInTerms": "森本",
    "lat": 36.61215,
    "lng": 136.68952,
    "radiusM": 300
   },
   {
    "nameInTerms": "東金沢",
    "lat": 36.59345,
    "lng": 136.66948,
    "radiusM": 300
   },
   {
    "nameInTerms": "金沢",
    "lat": 36.57829,
    "lng": 136.64781,
    "radiusM": 300
   },
   {
    "nameInTerms": "西金沢",
    "lat": 36.55315,
    "lng": 136.62117,
    "radiusM": 300
   },
   {
    "nameInTerms": "野々市",
    "lat": 36.54213,
    "lng": 136.59893,
    "radiusM": 300
   },
   {
    "nameInTerms": "松任",
    "lat": 36.52669,
    "lng": 136.56616,
    "radiusM": 300
   },
   {
    "nameInTerms": "西松任",
    "lat": 36.51779,
    "lng": 136.54906,
    "radiusM": 300
   },
   {
    "nameInTerms": "加賀笠間",
    "lat": 36.50293,
    "lng": 136.52738,
    "radiusM": 300
   },
   {
    "nameInTerms": "美川",
    "lat": 36.486,
    "lng": 136.48973,
    "radiusM": 300
   },
   {
    "nameInTerms": "小舞子",
    "lat": 36.4763,
    "lng": 136.47489,
    "radiusM": 300
   },
   {
    "nameInTerms": "能美根上",
    "lat": 36.4515,
    "lng": 136.45961,
    "radiusM": 300
   },
   {
    "nameInTerms": "明峰",
    "lat": 36.4253,
    "lng": 136.46316,
    "radiusM": 300
   },
   {
    "nameInTerms": "小松",
    "lat": 36.40269,
    "lng": 136.45294,
    "radiusM": 300
   },
   {
    "nameInTerms": "粟津",
    "lat": 36.35577,
    "lng": 136.42458,
    "radiusM": 300
   },
   {
    "nameInTerms": "動橋",
    "lat": 36.32839,
    "lng": 136.38307,
    "radiusM": 300
   },
   {
    "nameInTerms": "加賀温泉",
    "lat": 36.32057,
    "lng": 136.35037,
    "radiusM": 300
   },
   {
    "nameInTerms": "大聖寺",
    "lat": 36.30034,
    "lng": 136.31421,
    "radiusM": 300
   }
  ]
 },
 "ir_kanazawa_kurikara": {
  "note": "IR 石川鐵道 金澤～俱利伽羅",
  "stations": [
   {
    "nameInTerms": "金沢",
    "lat": 36.57829,
    "lng": 136.64781,
    "radiusM": 300
   },
   {
    "nameInTerms": "東金沢",
    "lat": 36.59345,
    "lng": 136.66948,
    "radiusM": 300
   },
   {
    "nameInTerms": "森本",
    "lat": 36.61215,
    "lng": 136.68952,
    "radiusM": 300
   },
   {
    "nameInTerms": "津幡",
    "lat": 36.65788,
    "lng": 136.73073,
    "radiusM": 300
   },
   {
    "nameInTerms": "倶利伽羅",
    "lat": 36.67248,
    "lng": 136.7916,
    "radiusM": 300
   }
  ]
 },
 "ir_kanazawa_tsubata": {
  "note": "IR 石川鐵道 金澤～津幡",
  "stations": [
   {
    "nameInTerms": "金沢",
    "lat": 36.57829,
    "lng": 136.64781,
    "radiusM": 300
   },
   {
    "nameInTerms": "東金沢",
    "lat": 36.59345,
    "lng": 136.66948,
    "radiusM": 300
   },
   {
    "nameInTerms": "森本",
    "lat": 36.61215,
    "lng": 136.68952,
    "radiusM": 300
   },
   {
    "nameInTerms": "津幡",
    "lat": 36.65788,
    "lng": 136.73073,
    "radiusM": 300
   }
  ]
 },
 "ainokaze_all": {
  "note": "愛之風富山鐵道 俱利伽羅～越中宮崎",
  "stations": [
   {
    "nameInTerms": "倶利伽羅",
    "lat": 36.67248,
    "lng": 136.7916,
    "radiusM": 300
   },
   {
    "nameInTerms": "石動",
    "lat": 36.67244,
    "lng": 136.86565,
    "radiusM": 300
   },
   {
    "nameInTerms": "福岡",
    "lat": 36.70829,
    "lng": 136.93207,
    "radiusM": 300
   },
   {
    "nameInTerms": "西高岡",
    "lat": 36.72428,
    "lng": 136.96528,
    "radiusM": 300
   },
   {
    "nameInTerms": "高岡やぶなみ",
    "lat": 36.73723,
    "lng": 136.98871,
    "radiusM": 300
   },
   {
    "nameInTerms": "高岡",
    "lat": 36.7412,
    "lng": 137.01471,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中大門",
    "lat": 36.73377,
    "lng": 137.05606,
    "radiusM": 300
   },
   {
    "nameInTerms": "小杉",
    "lat": 36.72074,
    "lng": 137.09258,
    "radiusM": 300
   },
   {
    "nameInTerms": "呉羽",
    "lat": 36.71888,
    "lng": 137.16487,
    "radiusM": 300
   },
   {
    "nameInTerms": "富山",
    "lat": 36.70169,
    "lng": 137.21321,
    "radiusM": 300
   },
   {
    "nameInTerms": "新富山口",
    "lat": 36.71957,
    "lng": 137.2404,
    "radiusM": 300
   },
   {
    "nameInTerms": "東富山",
    "lat": 36.74107,
    "lng": 137.24892,
    "radiusM": 300
   },
   {
    "nameInTerms": "水橋",
    "lat": 36.74345,
    "lng": 137.29843,
    "radiusM": 300
   },
   {
    "nameInTerms": "滑川",
    "lat": 36.76946,
    "lng": 137.34889,
    "radiusM": 300
   },
   {
    "nameInTerms": "東滑川",
    "lat": 36.78798,
    "lng": 137.37786,
    "radiusM": 300
   },
   {
    "nameInTerms": "魚津",
    "lat": 36.82647,
    "lng": 137.40571,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒部",
    "lat": 36.86954,
    "lng": 137.4344,
    "radiusM": 300
   },
   {
    "nameInTerms": "生地",
    "lat": 36.90578,
    "lng": 137.42658,
    "radiusM": 300
   },
   {
    "nameInTerms": "西入善",
    "lat": 36.93014,
    "lng": 137.45929,
    "radiusM": 300
   },
   {
    "nameInTerms": "入善",
    "lat": 36.94128,
    "lng": 137.4991,
    "radiusM": 300
   },
   {
    "nameInTerms": "泊",
    "lat": 36.95192,
    "lng": 137.55601,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中宮崎",
    "lat": 36.97387,
    "lng": 137.5995,
    "radiusM": 300
   }
  ]
 },
 "ainokaze_takaoka_toyama": {
  "note": "愛之風富山鐵道 高岡～富山",
  "stations": [
   {
    "nameInTerms": "高岡",
    "lat": 36.7412,
    "lng": 137.01471,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中大門",
    "lat": 36.73377,
    "lng": 137.05606,
    "radiusM": 300
   },
   {
    "nameInTerms": "小杉",
    "lat": 36.72074,
    "lng": 137.09258,
    "radiusM": 300
   },
   {
    "nameInTerms": "呉羽",
    "lat": 36.71888,
    "lng": 137.16487,
    "radiusM": 300
   },
   {
    "nameInTerms": "富山",
    "lat": 36.70169,
    "lng": 137.21321,
    "radiusM": 300
   }
  ]
 },
 "hapiline_all": {
  "note": "HAPI-LINE 福井 大聖寺～敦賀（全線）",
  "stations": [
   {
    "nameInTerms": "大聖寺",
    "lat": 36.30034,
    "lng": 136.31421,
    "radiusM": 300
   },
   {
    "nameInTerms": "牛ノ谷",
    "lat": 36.25944,
    "lng": 136.28175,
    "radiusM": 300
   },
   {
    "nameInTerms": "細呂木",
    "lat": 36.24063,
    "lng": 136.25671,
    "radiusM": 300
   },
   {
    "nameInTerms": "芦原温泉",
    "lat": 36.21541,
    "lng": 136.2352,
    "radiusM": 300
   },
   {
    "nameInTerms": "丸岡",
    "lat": 36.16254,
    "lng": 136.23356,
    "radiusM": 300
   },
   {
    "nameInTerms": "春江",
    "lat": 36.12976,
    "lng": 136.22874,
    "radiusM": 300
   },
   {
    "nameInTerms": "森田",
    "lat": 36.10932,
    "lng": 136.22251,
    "radiusM": 300
   },
   {
    "nameInTerms": "福井",
    "lat": 36.06219,
    "lng": 136.22338,
    "radiusM": 300
   },
   {
    "nameInTerms": "越前花堂",
    "lat": 36.03856,
    "lng": 136.21803,
    "radiusM": 300
   },
   {
    "nameInTerms": "大土呂",
    "lat": 36.01055,
    "lng": 136.2165,
    "radiusM": 300
   },
   {
    "nameInTerms": "北鯖江",
    "lat": 35.97164,
    "lng": 136.19843,
    "radiusM": 300
   },
   {
    "nameInTerms": "鯖江",
    "lat": 35.94348,
    "lng": 136.18892,
    "radiusM": 300
   },
   {
    "nameInTerms": "武生",
    "lat": 35.90331,
    "lng": 136.17097,
    "radiusM": 300
   },
   {
    "nameInTerms": "王子保",
    "lat": 35.86632,
    "lng": 136.16555,
    "radiusM": 300
   },
   {
    "nameInTerms": "南条",
    "lat": 35.8318,
    "lng": 136.19353,
    "radiusM": 300
   },
   {
    "nameInTerms": "湯尾",
    "lat": 35.80334,
    "lng": 136.19302,
    "radiusM": 300
   },
   {
    "nameInTerms": "今庄",
    "lat": 35.77309,
    "lng": 136.19922,
    "radiusM": 300
   },
   {
    "nameInTerms": "南今庄",
    "lat": 35.75746,
    "lng": 136.1848,
    "radiusM": 300
   },
   {
    "nameInTerms": "敦賀",
    "lat": 35.64478,
    "lng": 136.07648,
    "radiusM": 300
   }
  ]
 },
 "etr_ichiburi_naoetsu": {
  "note": "越後心動鐵道 市振～直江津",
  "stations": [
   {
    "nameInTerms": "市振",
    "lat": 36.98045,
    "lng": 137.65049,
    "radiusM": 300
   },
   {
    "nameInTerms": "親不知",
    "lat": 37.00685,
    "lng": 137.73803,
    "radiusM": 300
   },
   {
    "nameInTerms": "青海",
    "lat": 37.0225,
    "lng": 137.79582,
    "radiusM": 300
   },
   {
    "nameInTerms": "糸魚川",
    "lat": 37.0438,
    "lng": 137.86258,
    "radiusM": 300
   },
   {
    "nameInTerms": "えちご押上ひすい海岸",
    "lat": 37.04824,
    "lng": 137.8784,
    "radiusM": 300
   },
   {
    "nameInTerms": "梶屋敷",
    "lat": 37.05659,
    "lng": 137.90578,
    "radiusM": 300
   },
   {
    "nameInTerms": "浦本",
    "lat": 37.07416,
    "lng": 137.9398,
    "radiusM": 300
   },
   {
    "nameInTerms": "能生",
    "lat": 37.09599,
    "lng": 137.98841,
    "radiusM": 300
   },
   {
    "nameInTerms": "筒石",
    "lat": 37.12732,
    "lng": 138.06058,
    "radiusM": 300
   },
   {
    "nameInTerms": "名立",
    "lat": 37.15579,
    "lng": 138.09267,
    "radiusM": 300
   },
   {
    "nameInTerms": "有間川",
    "lat": 37.16332,
    "lng": 138.13666,
    "radiusM": 300
   },
   {
    "nameInTerms": "谷浜",
    "lat": 37.16239,
    "lng": 138.17391,
    "radiusM": 300
   },
   {
    "nameInTerms": "直江津",
    "lat": 37.17026,
    "lng": 138.24223,
    "radiusM": 300
   }
  ]
 },
 "etr_naoetsu_joetsumyoko": {
  "note": "越後心動鐵道 直江津～上越妙高",
  "stations": [
   {
    "nameInTerms": "直江津",
    "lat": 37.17026,
    "lng": 138.24223,
    "radiusM": 300
   },
   {
    "nameInTerms": "春日山",
    "lat": 37.14798,
    "lng": 138.23505,
    "radiusM": 300
   },
   {
    "nameInTerms": "高田",
    "lat": 37.11462,
    "lng": 138.24196,
    "radiusM": 300
   },
   {
    "nameInTerms": "南高田",
    "lat": 37.0968,
    "lng": 138.24303,
    "radiusM": 300
   },
   {
    "nameInTerms": "上越妙高",
    "lat": 37.08135,
    "lng": 138.24807,
    "radiusM": 300
   }
  ]
 },
 "jrw_tsubata_nanao": {
  "note": "JR 七尾線 津幡～七尾",
  "stations": [
   {
    "nameInTerms": "津幡",
    "lat": 36.65788,
    "lng": 136.73073,
    "radiusM": 300
   },
   {
    "nameInTerms": "中津幡",
    "lat": 36.67161,
    "lng": 136.74036,
    "radiusM": 300
   },
   {
    "nameInTerms": "本津幡",
    "lat": 36.6766,
    "lng": 136.73231,
    "radiusM": 300
   },
   {
    "nameInTerms": "能瀬",
    "lat": 36.69321,
    "lng": 136.71986,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇野気",
    "lat": 36.72264,
    "lng": 136.70297,
    "radiusM": 300
   },
   {
    "nameInTerms": "横山",
    "lat": 36.74757,
    "lng": 136.71676,
    "radiusM": 300
   },
   {
    "nameInTerms": "高松",
    "lat": 36.76849,
    "lng": 136.72897,
    "radiusM": 300
   },
   {
    "nameInTerms": "免田",
    "lat": 36.79582,
    "lng": 136.74758,
    "radiusM": 300
   },
   {
    "nameInTerms": "宝達",
    "lat": 36.81989,
    "lng": 136.76231,
    "radiusM": 300
   },
   {
    "nameInTerms": "敷浪",
    "lat": 36.84808,
    "lng": 136.77349,
    "radiusM": 300
   },
   {
    "nameInTerms": "南羽咋",
    "lat": 36.87079,
    "lng": 136.77481,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽咋",
    "lat": 36.89706,
    "lng": 136.78339,
    "radiusM": 300
   },
   {
    "nameInTerms": "千路",
    "lat": 36.92822,
    "lng": 136.80121,
    "radiusM": 300
   },
   {
    "nameInTerms": "金丸",
    "lat": 36.94337,
    "lng": 136.83589,
    "radiusM": 300
   },
   {
    "nameInTerms": "能登部",
    "lat": 36.96099,
    "lng": 136.86938,
    "radiusM": 300
   },
   {
    "nameInTerms": "良川",
    "lat": 36.97667,
    "lng": 136.89468,
    "radiusM": 300
   },
   {
    "nameInTerms": "能登二宮",
    "lat": 36.98487,
    "lng": 136.91748,
    "radiusM": 300
   },
   {
    "nameInTerms": "徳田",
    "lat": 37.00749,
    "lng": 136.93028,
    "radiusM": 300
   },
   {
    "nameInTerms": "七尾",
    "lat": 37.04178,
    "lng": 136.96422,
    "radiusM": 300
   }
  ]
 },
 "noto_nanao_wakura": {
  "note": "能登鐵道 七尾～和倉溫泉",
  "stations": [
   {
    "nameInTerms": "七尾",
    "lat": 37.04178,
    "lng": 136.96422,
    "radiusM": 300
   },
   {
    "nameInTerms": "和倉温泉",
    "lat": 37.07469,
    "lng": 136.92585,
    "radiusM": 300
   }
  ]
 },
 "jrw_tsuruga_aonogo": {
  "note": "JR 小濱線 敦賀～青鄉",
  "stations": [
   {
    "nameInTerms": "敦賀",
    "lat": 35.64478,
    "lng": 136.07648,
    "radiusM": 300
   },
   {
    "nameInTerms": "西敦賀",
    "lat": 35.61796,
    "lng": 136.06775,
    "radiusM": 300
   },
   {
    "nameInTerms": "粟野",
    "lat": 35.61729,
    "lng": 136.02717,
    "radiusM": 300
   },
   {
    "nameInTerms": "東美浜",
    "lat": 35.61407,
    "lng": 135.98567,
    "radiusM": 300
   },
   {
    "nameInTerms": "美浜",
    "lat": 35.60524,
    "lng": 135.93662,
    "radiusM": 300
   },
   {
    "nameInTerms": "気山",
    "lat": 35.58491,
    "lng": 135.90967,
    "radiusM": 300
   },
   {
    "nameInTerms": "三方",
    "lat": 35.55542,
    "lng": 135.90942,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤井",
    "lat": 35.53217,
    "lng": 135.90632,
    "radiusM": 300
   },
   {
    "nameInTerms": "十村",
    "lat": 35.51605,
    "lng": 135.89667,
    "radiusM": 300
   },
   {
    "nameInTerms": "大鳥羽",
    "lat": 35.50485,
    "lng": 135.86694,
    "radiusM": 300
   },
   {
    "nameInTerms": "若狭有田",
    "lat": 35.48557,
    "lng": 135.86837,
    "radiusM": 300
   },
   {
    "nameInTerms": "上中",
    "lat": 35.46365,
    "lng": 135.85584,
    "radiusM": 300
   },
   {
    "nameInTerms": "新平野",
    "lat": 35.4731,
    "lng": 135.80725,
    "radiusM": 300
   },
   {
    "nameInTerms": "東小浜",
    "lat": 35.4852,
    "lng": 135.7812,
    "radiusM": 300
   },
   {
    "nameInTerms": "小浜",
    "lat": 35.49164,
    "lng": 135.74564,
    "radiusM": 300
   },
   {
    "nameInTerms": "勢浜",
    "lat": 35.4812,
    "lng": 135.70804,
    "radiusM": 300
   },
   {
    "nameInTerms": "加斗",
    "lat": 35.48071,
    "lng": 135.66618,
    "radiusM": 300
   },
   {
    "nameInTerms": "若狭本郷",
    "lat": 35.4827,
    "lng": 135.61904,
    "radiusM": 300
   },
   {
    "nameInTerms": "若狭和田",
    "lat": 35.48863,
    "lng": 135.5815,
    "radiusM": 300
   },
   {
    "nameInTerms": "若狭高浜",
    "lat": 35.48618,
    "lng": 135.54805,
    "radiusM": 300
   },
   {
    "nameInTerms": "三松",
    "lat": 35.48866,
    "lng": 135.52049,
    "radiusM": 300
   },
   {
    "nameInTerms": "青郷",
    "lat": 35.48158,
    "lng": 135.49989,
    "radiusM": 300
   }
  ]
 },
 "jrw_toyama_inotani": {
  "note": "JR 高山線 富山～豬谷",
  "stations": [
   {
    "nameInTerms": "富山",
    "lat": 36.70169,
    "lng": 137.21321,
    "radiusM": 300
   },
   {
    "nameInTerms": "西富山",
    "lat": 36.69938,
    "lng": 137.17708,
    "radiusM": 300
   },
   {
    "nameInTerms": "婦中鵜坂",
    "lat": 36.67781,
    "lng": 137.16861,
    "radiusM": 300
   },
   {
    "nameInTerms": "速星",
    "lat": 36.66407,
    "lng": 137.16044,
    "radiusM": 300
   },
   {
    "nameInTerms": "千里",
    "lat": 36.63465,
    "lng": 137.13246,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中八尾",
    "lat": 36.59175,
    "lng": 137.13824,
    "radiusM": 300
   },
   {
    "nameInTerms": "東八尾",
    "lat": 36.5896,
    "lng": 137.17526,
    "radiusM": 300
   },
   {
    "nameInTerms": "笹津",
    "lat": 36.56141,
    "lng": 137.21157,
    "radiusM": 300
   },
   {
    "nameInTerms": "楡原",
    "lat": 36.52937,
    "lng": 137.22872,
    "radiusM": 300
   },
   {
    "nameInTerms": "猪谷",
    "lat": 36.47181,
    "lng": 137.23784,
    "radiusM": 300
   }
  ]
 },
 "jrw_toyama_yatsuo": {
  "note": "JR 高山線 富山～越中八尾",
  "stations": [
   {
    "nameInTerms": "富山",
    "lat": 36.70169,
    "lng": 137.21321,
    "radiusM": 300
   },
   {
    "nameInTerms": "西富山",
    "lat": 36.69938,
    "lng": 137.17708,
    "radiusM": 300
   },
   {
    "nameInTerms": "婦中鵜坂",
    "lat": 36.67781,
    "lng": 137.16861,
    "radiusM": 300
   },
   {
    "nameInTerms": "速星",
    "lat": 36.66407,
    "lng": 137.16044,
    "radiusM": 300
   },
   {
    "nameInTerms": "千里",
    "lat": 36.63465,
    "lng": 137.13246,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中八尾",
    "lat": 36.59175,
    "lng": 137.13824,
    "radiusM": 300
   }
  ]
 },
 "jrw_itoigawa_nakatsuchi": {
  "note": "JR 大糸線 糸魚川～中土",
  "stations": [
   {
    "nameInTerms": "糸魚川",
    "lat": 37.0438,
    "lng": 137.86258,
    "radiusM": 300
   },
   {
    "nameInTerms": "姫川",
    "lat": 37.02042,
    "lng": 137.86097,
    "radiusM": 300
   },
   {
    "nameInTerms": "頸城大野",
    "lat": 37.00616,
    "lng": 137.87249,
    "radiusM": 300
   },
   {
    "nameInTerms": "根知",
    "lat": 36.96666,
    "lng": 137.86712,
    "radiusM": 300
   },
   {
    "nameInTerms": "小滝",
    "lat": 36.93818,
    "lng": 137.85951,
    "radiusM": 300
   },
   {
    "nameInTerms": "平岩",
    "lat": 36.88688,
    "lng": 137.86562,
    "radiusM": 300
   },
   {
    "nameInTerms": "北小谷",
    "lat": 36.84257,
    "lng": 137.90645,
    "radiusM": 300
   },
   {
    "nameInTerms": "中土",
    "lat": 36.80562,
    "lng": 137.90789,
    "radiusM": 300
   }
  ]
 },
 "jrw_hokuriku_shinkansen": {
  "note": "北陸新幹線 敦賀～黑部宇奈月溫泉",
  "stations": [
   {
    "nameInTerms": "敦賀",
    "lat": 35.64495,
    "lng": 136.07792,
    "radiusM": 300
   },
   {
    "nameInTerms": "越前たけふ",
    "lat": 35.89567,
    "lng": 136.19891,
    "radiusM": 300
   },
   {
    "nameInTerms": "福井",
    "lat": 36.06165,
    "lng": 136.22338,
    "radiusM": 300
   },
   {
    "nameInTerms": "芦原温泉",
    "lat": 36.21543,
    "lng": 136.23536,
    "radiusM": 300
   },
   {
    "nameInTerms": "加賀温泉",
    "lat": 36.32029,
    "lng": 136.35081,
    "radiusM": 300
   },
   {
    "nameInTerms": "小松",
    "lat": 36.40234,
    "lng": 136.4531,
    "radiusM": 300
   },
   {
    "nameInTerms": "金沢",
    "lat": 36.57792,
    "lng": 136.64804,
    "radiusM": 300
   },
   {
    "nameInTerms": "新高岡",
    "lat": 36.72695,
    "lng": 137.01188,
    "radiusM": 300
   },
   {
    "nameInTerms": "富山",
    "lat": 36.70144,
    "lng": 137.21331,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒部宇奈月温泉",
    "lat": 36.87406,
    "lng": 137.48113,
    "radiusM": 300
   }
  ]
 },
 "manyo_takaoka_yoshihisa": {
  "note": "萬葉線 高岡站～吉久",
  "stations": [
   {
    "nameInTerms": "高岡駅",
    "lat": 36.74155,
    "lng": 137.01508,
    "radiusM": 300
   },
   {
    "nameInTerms": "末広町",
    "lat": 36.74448,
    "lng": 137.01344,
    "radiusM": 300
   },
   {
    "nameInTerms": "片原町",
    "lat": 36.7463,
    "lng": 137.0129,
    "radiusM": 300
   },
   {
    "nameInTerms": "坂下町",
    "lat": 36.74741,
    "lng": 137.01488,
    "radiusM": 300
   },
   {
    "nameInTerms": "急患医療センター前",
    "lat": 36.74996,
    "lng": 137.0181,
    "radiusM": 300
   },
   {
    "nameInTerms": "広小路",
    "lat": 36.75251,
    "lng": 137.02069,
    "radiusM": 300
   },
   {
    "nameInTerms": "志貴野中学校前",
    "lat": 36.7553,
    "lng": 137.02352,
    "radiusM": 300
   },
   {
    "nameInTerms": "市民病院前",
    "lat": 36.75819,
    "lng": 137.02621,
    "radiusM": 300
   },
   {
    "nameInTerms": "江尻",
    "lat": 36.76149,
    "lng": 137.02985,
    "radiusM": 300
   },
   {
    "nameInTerms": "旭ヶ丘",
    "lat": 36.76331,
    "lng": 137.03189,
    "radiusM": 300
   },
   {
    "nameInTerms": "荻布",
    "lat": 36.7668,
    "lng": 137.03575,
    "radiusM": 300
   },
   {
    "nameInTerms": "新能町",
    "lat": 36.77028,
    "lng": 137.03782,
    "radiusM": 300
   },
   {
    "nameInTerms": "米島口",
    "lat": 36.77202,
    "lng": 137.03848,
    "radiusM": 300
   },
   {
    "nameInTerms": "能町口",
    "lat": 36.77315,
    "lng": 137.04878,
    "radiusM": 300
   },
   {
    "nameInTerms": "新吉久",
    "lat": 36.77613,
    "lng": 137.05298,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉久",
    "lat": 36.78186,
    "lng": 137.05635,
    "radiusM": 300
   }
  ]
 },
 "chitetsu_toyama_minamitoyama": {
  "note": "富山地鐵 電鐵富山～南富山",
  "stations": [
   {
    "nameInTerms": "電鉄富山",
    "lat": 36.70052,
    "lng": 137.21474,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲荷町",
    "lat": 36.69696,
    "lng": 137.2317,
    "radiusM": 300
   },
   {
    "nameInTerms": "栄町",
    "lat": 36.69113,
    "lng": 137.23329,
    "radiusM": 300
   },
   {
    "nameInTerms": "不二越",
    "lat": 36.68787,
    "lng": 137.23246,
    "radiusM": 300
   },
   {
    "nameInTerms": "大泉",
    "lat": 36.67782,
    "lng": 137.22913,
    "radiusM": 300
   },
   {
    "nameInTerms": "南富山",
    "lat": 36.67031,
    "lng": 137.22044,
    "radiusM": 300
   }
  ]
 },
 "nishitetsu_tenjin_yanagawa": {
  "note": "西鐵天神大牟田線 福岡（天神）～柳川",
  "stations": [
   {
    "nameInTerms": "西鉄福岡（天神）",
    "lat": 33.58943,
    "lng": 130.39938,
    "radiusM": 300
   },
   {
    "nameInTerms": "薬院",
    "lat": 33.58191,
    "lng": 130.40181,
    "radiusM": 300
   },
   {
    "nameInTerms": "西鉄平尾",
    "lat": 33.5738,
    "lng": 130.40631,
    "radiusM": 300
   },
   {
    "nameInTerms": "高宮",
    "lat": 33.56687,
    "lng": 130.41501,
    "radiusM": 300
   },
   {
    "nameInTerms": "大橋",
    "lat": 33.55909,
    "lng": 130.42681,
    "radiusM": 300
   },
   {
    "nameInTerms": "井尻",
    "lat": 33.55222,
    "lng": 130.44301,
    "radiusM": 300
   },
   {
    "nameInTerms": "雑餉隈",
    "lat": 33.54727,
    "lng": 130.46238,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜並木",
    "lat": 33.54469,
    "lng": 130.46656,
    "radiusM": 300
   },
   {
    "nameInTerms": "春日原",
    "lat": 33.53795,
    "lng": 130.47311,
    "radiusM": 300
   },
   {
    "nameInTerms": "白木原",
    "lat": 33.52857,
    "lng": 130.48281,
    "radiusM": 300
   },
   {
    "nameInTerms": "下大利",
    "lat": 33.52249,
    "lng": 130.48919,
    "radiusM": 300
   },
   {
    "nameInTerms": "都府楼前",
    "lat": 33.51164,
    "lng": 130.50801,
    "radiusM": 300
   },
   {
    "nameInTerms": "西鉄二日市",
    "lat": 33.50214,
    "lng": 130.51788,
    "radiusM": 300
   },
   {
    "nameInTerms": "紫",
    "lat": 33.49603,
    "lng": 130.52256,
    "radiusM": 300
   },
   {
    "nameInTerms": "朝倉街道",
    "lat": 33.48403,
    "lng": 130.5326,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜台",
    "lat": 33.47161,
    "lng": 130.54242,
    "radiusM": 300
   },
   {
    "nameInTerms": "筑紫",
    "lat": 33.46281,
    "lng": 130.55296,
    "radiusM": 300
   },
   {
    "nameInTerms": "津古",
    "lat": 33.44644,
    "lng": 130.56557,
    "radiusM": 300
   },
   {
    "nameInTerms": "三国が丘",
    "lat": 33.43668,
    "lng": 130.56317,
    "radiusM": 300
   },
   {
    "nameInTerms": "三沢",
    "lat": 33.42281,
    "lng": 130.56037,
    "radiusM": 300
   },
   {
    "nameInTerms": "大保",
    "lat": 33.41146,
    "lng": 130.55812,
    "radiusM": 300
   },
   {
    "nameInTerms": "西鉄小郡",
    "lat": 33.39637,
    "lng": 130.55365,
    "radiusM": 300
   },
   {
    "nameInTerms": "端間",
    "lat": 33.37888,
    "lng": 130.55083,
    "radiusM": 300
   },
   {
    "nameInTerms": "味坂",
    "lat": 33.35296,
    "lng": 130.54059,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮の陣",
    "lat": 33.32935,
    "lng": 130.53093,
    "radiusM": 300
   },
   {
    "nameInTerms": "櫛原",
    "lat": 33.3195,
    "lng": 130.52433,
    "radiusM": 300
   },
   {
    "nameInTerms": "西鉄久留米",
    "lat": 33.31226,
    "lng": 130.52105,
    "radiusM": 300
   },
   {
    "nameInTerms": "花畑",
    "lat": 33.30586,
    "lng": 130.51504,
    "radiusM": 300
   },
   {
    "nameInTerms": "聖マリア病院前",
    "lat": 33.30214,
    "lng": 130.5104,
    "radiusM": 300
   },
   {
    "nameInTerms": "津福",
    "lat": 33.29653,
    "lng": 130.49775,
    "radiusM": 300
   },
   {
    "nameInTerms": "安武",
    "lat": 33.28654,
    "lng": 130.48934,
    "radiusM": 300
   },
   {
    "nameInTerms": "大善寺",
    "lat": 33.27044,
    "lng": 130.47406,
    "radiusM": 300
   },
   {
    "nameInTerms": "三潴",
    "lat": 33.25603,
    "lng": 130.46947,
    "radiusM": 300
   },
   {
    "nameInTerms": "犬塚",
    "lat": 33.24732,
    "lng": 130.46287,
    "radiusM": 300
   },
   {
    "nameInTerms": "大溝",
    "lat": 33.22694,
    "lng": 130.44979,
    "radiusM": 300
   },
   {
    "nameInTerms": "八丁牟田",
    "lat": 33.20887,
    "lng": 130.43752,
    "radiusM": 300
   },
   {
    "nameInTerms": "蒲池",
    "lat": 33.18994,
    "lng": 130.42287,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢加部",
    "lat": 33.17386,
    "lng": 130.41587,
    "radiusM": 300
   },
   {
    "nameInTerms": "西鉄柳川",
    "lat": 33.16511,
    "lng": 130.41924,
    "radiusM": 300
   }
  ]
 },
 "nishitetsu_dazaifu": {
  "note": "西鐵太宰府線 全線",
  "stations": [
   {
    "nameInTerms": "西鉄二日市",
    "lat": 33.50214,
    "lng": 130.51788,
    "radiusM": 300
   },
   {
    "nameInTerms": "西鉄五条",
    "lat": 33.51105,
    "lng": 130.52606,
    "radiusM": 300
   },
   {
    "nameInTerms": "太宰府",
    "lat": 33.51834,
    "lng": 130.5312,
    "radiusM": 300
   }
  ]
 },
 "nishitetsu_amagi": {
  "note": "西鐵甘木線 全線",
  "stations": [
   {
    "nameInTerms": "宮の陣",
    "lat": 33.32897,
    "lng": 130.53075,
    "radiusM": 300
   },
   {
    "nameInTerms": "五郎丸",
    "lat": 33.33047,
    "lng": 130.53994,
    "radiusM": 300
   },
   {
    "nameInTerms": "学校前",
    "lat": 33.3363,
    "lng": 130.54749,
    "radiusM": 300
   },
   {
    "nameInTerms": "古賀茶屋",
    "lat": 33.34359,
    "lng": 130.56699,
    "radiusM": 300
   },
   {
    "nameInTerms": "北野",
    "lat": 33.34537,
    "lng": 130.58273,
    "radiusM": 300
   },
   {
    "nameInTerms": "大城",
    "lat": 33.35099,
    "lng": 130.60782,
    "radiusM": 300
   },
   {
    "nameInTerms": "金島",
    "lat": 33.35324,
    "lng": 130.62309,
    "radiusM": 300
   },
   {
    "nameInTerms": "大堰",
    "lat": 33.37222,
    "lng": 130.62406,
    "radiusM": 300
   },
   {
    "nameInTerms": "本郷",
    "lat": 33.38484,
    "lng": 130.62883,
    "radiusM": 300
   },
   {
    "nameInTerms": "上浦",
    "lat": 33.39871,
    "lng": 130.63715,
    "radiusM": 300
   },
   {
    "nameInTerms": "馬田",
    "lat": 33.40754,
    "lng": 130.64067,
    "radiusM": 300
   },
   {
    "nameInTerms": "甘木",
    "lat": 33.41826,
    "lng": 130.65479,
    "radiusM": 300
   }
  ]
 },
 "odakyu_shinjuku_odawara": {
  "note": "小田急 新宿～小田原（只算兩端）",
  "stations": [
   {
    "nameInTerms": "新宿",
    "lat": 35.69118,
    "lng": 139.69966,
    "radiusM": 300
   },
   {
    "nameInTerms": "小田原",
    "lat": 35.25635,
    "lng": 139.15543,
    "radiusM": 300
   }
  ]
 },
 "odakyu_shinjuku_enoshima": {
  "note": "小田急 新宿～片瀨江之島（只算兩端）",
  "stations": [
   {
    "nameInTerms": "新宿",
    "lat": 35.69118,
    "lng": 139.69966,
    "radiusM": 300
   },
   {
    "nameInTerms": "片瀬江ノ島",
    "lat": 35.30931,
    "lng": 139.48292,
    "radiusM": 300
   }
  ]
 },
 "jr_nagoya_inotani": {
  "note": "JR 東海道線＋高山線 名古屋～豬谷",
  "stations": [
   {
    "nameInTerms": "名古屋",
    "lat": 35.17119,
    "lng": 136.88177,
    "radiusM": 300
   },
   {
    "nameInTerms": "枇杷島",
    "lat": 35.19965,
    "lng": 136.86134,
    "radiusM": 300
   },
   {
    "nameInTerms": "清洲",
    "lat": 35.22543,
    "lng": 136.83453,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲沢",
    "lat": 35.25304,
    "lng": 136.82096,
    "radiusM": 300
   },
   {
    "nameInTerms": "尾張一宮",
    "lat": 35.302,
    "lng": 136.79738,
    "radiusM": 300
   },
   {
    "nameInTerms": "木曽川",
    "lat": 35.34807,
    "lng": 136.78116,
    "radiusM": 300
   },
   {
    "nameInTerms": "岐阜",
    "lat": 35.40954,
    "lng": 136.75653,
    "radiusM": 300
   },
   {
    "nameInTerms": "長森",
    "lat": 35.40208,
    "lng": 136.80285,
    "radiusM": 300
   },
   {
    "nameInTerms": "那加",
    "lat": 35.40054,
    "lng": 136.83558,
    "radiusM": 300
   },
   {
    "nameInTerms": "蘇原",
    "lat": 35.40326,
    "lng": 136.87163,
    "radiusM": 300
   },
   {
    "nameInTerms": "各務ケ原",
    "lat": 35.40389,
    "lng": 136.90116,
    "radiusM": 300
   },
   {
    "nameInTerms": "鵜沼",
    "lat": 35.39756,
    "lng": 136.94605,
    "radiusM": 300
   },
   {
    "nameInTerms": "坂祝",
    "lat": 35.42639,
    "lng": 136.97681,
    "radiusM": 300
   },
   {
    "nameInTerms": "美濃太田",
    "lat": 35.44561,
    "lng": 137.01957,
    "radiusM": 300
   },
   {
    "nameInTerms": "古井",
    "lat": 35.45736,
    "lng": 137.04753,
    "radiusM": 300
   },
   {
    "nameInTerms": "中川辺",
    "lat": 35.48709,
    "lng": 137.06513,
    "radiusM": 300
   },
   {
    "nameInTerms": "下麻生",
    "lat": 35.51494,
    "lng": 137.08712,
    "radiusM": 300
   },
   {
    "nameInTerms": "上麻生",
    "lat": 35.54132,
    "lng": 137.1188,
    "radiusM": 300
   },
   {
    "nameInTerms": "白川口",
    "lat": 35.57937,
    "lng": 137.18484,
    "radiusM": 300
   },
   {
    "nameInTerms": "下油井",
    "lat": 35.63327,
    "lng": 137.18311,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨金山",
    "lat": 35.66249,
    "lng": 137.16439,
    "radiusM": 300
   },
   {
    "nameInTerms": "焼石",
    "lat": 35.72563,
    "lng": 137.20061,
    "radiusM": 300
   },
   {
    "nameInTerms": "下呂",
    "lat": 35.80595,
    "lng": 137.23951,
    "radiusM": 300
   },
   {
    "nameInTerms": "禅昌寺",
    "lat": 35.84911,
    "lng": 137.22523,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨萩原",
    "lat": 35.87462,
    "lng": 137.21385,
    "radiusM": 300
   },
   {
    "nameInTerms": "上呂",
    "lat": 35.91096,
    "lng": 137.20466,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨宮田",
    "lat": 35.92845,
    "lng": 137.23555,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨小坂",
    "lat": 35.95078,
    "lng": 137.25686,
    "radiusM": 300
   },
   {
    "nameInTerms": "渚",
    "lat": 36.00145,
    "lng": 137.28795,
    "radiusM": 300
   },
   {
    "nameInTerms": "久々野",
    "lat": 36.05234,
    "lng": 137.27683,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨一ノ宮",
    "lat": 36.08837,
    "lng": 137.24767,
    "radiusM": 300
   },
   {
    "nameInTerms": "高山",
    "lat": 36.14069,
    "lng": 137.2514,
    "radiusM": 300
   },
   {
    "nameInTerms": "上枝",
    "lat": 36.18099,
    "lng": 137.24583,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨国府",
    "lat": 36.21112,
    "lng": 137.21577,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨古川",
    "lat": 36.23662,
    "lng": 137.18998,
    "radiusM": 300
   },
   {
    "nameInTerms": "杉崎",
    "lat": 36.24989,
    "lng": 137.16899,
    "radiusM": 300
   },
   {
    "nameInTerms": "飛騨細江",
    "lat": 36.26112,
    "lng": 137.14563,
    "radiusM": 300
   },
   {
    "nameInTerms": "角川",
    "lat": 36.29991,
    "lng": 137.11336,
    "radiusM": 300
   },
   {
    "nameInTerms": "坂上",
    "lat": 36.32754,
    "lng": 137.14091,
    "radiusM": 300
   },
   {
    "nameInTerms": "打保",
    "lat": 36.38394,
    "lng": 137.182,
    "radiusM": 300
   },
   {
    "nameInTerms": "杉原",
    "lat": 36.41586,
    "lng": 137.19247,
    "radiusM": 300
   },
   {
    "nameInTerms": "猪谷",
    "lat": 36.47181,
    "lng": 137.23784,
    "radiusM": 300
   }
  ]
 },
 "jrw_toyama_tsuruga_shinkansen": {
  "note": "北陸新幹線 富山～敦賀",
  "stations": [
   {
    "nameInTerms": "富山",
    "lat": 36.70144,
    "lng": 137.21331,
    "radiusM": 300
   },
   {
    "nameInTerms": "新高岡",
    "lat": 36.72695,
    "lng": 137.01188,
    "radiusM": 300
   },
   {
    "nameInTerms": "金沢",
    "lat": 36.57792,
    "lng": 136.64804,
    "radiusM": 300
   },
   {
    "nameInTerms": "小松",
    "lat": 36.40234,
    "lng": 136.4531,
    "radiusM": 300
   },
   {
    "nameInTerms": "加賀温泉",
    "lat": 36.32029,
    "lng": 136.35081,
    "radiusM": 300
   },
   {
    "nameInTerms": "芦原温泉",
    "lat": 36.21543,
    "lng": 136.23536,
    "radiusM": 300
   },
   {
    "nameInTerms": "福井",
    "lat": 36.06165,
    "lng": 136.22338,
    "radiusM": 300
   },
   {
    "nameInTerms": "越前たけふ",
    "lat": 35.89567,
    "lng": 136.19891,
    "radiusM": 300
   },
   {
    "nameInTerms": "敦賀",
    "lat": 35.64495,
    "lng": 136.07792,
    "radiusM": 300
   }
  ]
 },
 "jrw_tsuruga_osaka": {
  "note": "JR 北陸線＋湖西線＋東海道線 敦賀～京都～大阪",
  "stations": [
   {
    "nameInTerms": "敦賀",
    "lat": 35.64483,
    "lng": 136.07662,
    "radiusM": 300
   },
   {
    "nameInTerms": "新疋田",
    "lat": 35.59421,
    "lng": 136.10069,
    "radiusM": 300
   },
   {
    "nameInTerms": "近江塩津",
    "lat": 35.53971,
    "lng": 136.15139,
    "radiusM": 300
   },
   {
    "nameInTerms": "永原",
    "lat": 35.49879,
    "lng": 136.12227,
    "radiusM": 300
   },
   {
    "nameInTerms": "マキノ",
    "lat": 35.46116,
    "lng": 136.05954,
    "radiusM": 300
   },
   {
    "nameInTerms": "近江中庄",
    "lat": 35.4406,
    "lng": 136.03856,
    "radiusM": 300
   },
   {
    "nameInTerms": "近江今津",
    "lat": 35.39821,
    "lng": 136.0323,
    "radiusM": 300
   },
   {
    "nameInTerms": "新旭",
    "lat": 35.35549,
    "lng": 136.03557,
    "radiusM": 300
   },
   {
    "nameInTerms": "安曇川",
    "lat": 35.32795,
    "lng": 136.01988,
    "radiusM": 300
   },
   {
    "nameInTerms": "近江高島",
    "lat": 35.29278,
    "lng": 136.01015,
    "radiusM": 300
   },
   {
    "nameInTerms": "北小松",
    "lat": 35.25334,
    "lng": 135.97009,
    "radiusM": 300
   },
   {
    "nameInTerms": "近江舞子",
    "lat": 35.23636,
    "lng": 135.95937,
    "radiusM": 300
   },
   {
    "nameInTerms": "比良",
    "lat": 35.21996,
    "lng": 135.94407,
    "radiusM": 300
   },
   {
    "nameInTerms": "志賀",
    "lat": 35.20236,
    "lng": 135.9249,
    "radiusM": 300
   },
   {
    "nameInTerms": "蓬莱",
    "lat": 35.18255,
    "lng": 135.91513,
    "radiusM": 300
   },
   {
    "nameInTerms": "和邇",
    "lat": 35.16155,
    "lng": 135.92239,
    "radiusM": 300
   },
   {
    "nameInTerms": "小野",
    "lat": 35.13885,
    "lng": 135.92269,
    "radiusM": 300
   },
   {
    "nameInTerms": "堅田",
    "lat": 35.12101,
    "lng": 135.9151,
    "radiusM": 300
   },
   {
    "nameInTerms": "おごと温泉",
    "lat": 35.09693,
    "lng": 135.8946,
    "radiusM": 300
   },
   {
    "nameInTerms": "比叡山坂本",
    "lat": 35.07078,
    "lng": 135.8784,
    "radiusM": 300
   },
   {
    "nameInTerms": "唐崎",
    "lat": 35.0498,
    "lng": 135.86696,
    "radiusM": 300
   },
   {
    "nameInTerms": "大津京",
    "lat": 35.02442,
    "lng": 135.85725,
    "radiusM": 300
   },
   {
    "nameInTerms": "山科",
    "lat": 34.9926,
    "lng": 135.81658,
    "radiusM": 300
   },
   {
    "nameInTerms": "京都",
    "lat": 34.98568,
    "lng": 135.75852,
    "radiusM": 300
   },
   {
    "nameInTerms": "西大路",
    "lat": 34.98106,
    "lng": 135.73163,
    "radiusM": 300
   },
   {
    "nameInTerms": "桂川",
    "lat": 34.96464,
    "lng": 135.71038,
    "radiusM": 300
   },
   {
    "nameInTerms": "向日町",
    "lat": 34.95486,
    "lng": 135.70977,
    "radiusM": 300
   },
   {
    "nameInTerms": "長岡京",
    "lat": 34.9235,
    "lng": 135.7009,
    "radiusM": 300
   },
   {
    "nameInTerms": "山崎",
    "lat": 34.89226,
    "lng": 135.67924,
    "radiusM": 300
   },
   {
    "nameInTerms": "島本",
    "lat": 34.88038,
    "lng": 135.66252,
    "radiusM": 300
   },
   {
    "nameInTerms": "高槻",
    "lat": 34.85124,
    "lng": 135.61711,
    "radiusM": 300
   },
   {
    "nameInTerms": "摂津富田",
    "lat": 34.83768,
    "lng": 135.59333,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR総持寺",
    "lat": 34.82852,
    "lng": 135.57767,
    "radiusM": 300
   },
   {
    "nameInTerms": "茨木",
    "lat": 34.81511,
    "lng": 135.56209,
    "radiusM": 300
   },
   {
    "nameInTerms": "千里丘",
    "lat": 34.79149,
    "lng": 135.55145,
    "radiusM": 300
   },
   {
    "nameInTerms": "岸辺",
    "lat": 34.77694,
    "lng": 135.54133,
    "radiusM": 300
   },
   {
    "nameInTerms": "吹田",
    "lat": 34.76322,
    "lng": 135.52376,
    "radiusM": 300
   },
   {
    "nameInTerms": "東淀川",
    "lat": 34.73921,
    "lng": 135.504,
    "radiusM": 300
   },
   {
    "nameInTerms": "新大阪",
    "lat": 34.73404,
    "lng": 135.50176,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪",
    "lat": 34.70247,
    "lng": 135.4948,
    "radiusM": 300
   }
  ]
 },
 "jrw_tennoji_kix": {
  "note": "JR 阪和線＋關西機場線 天王寺～關西機場",
  "stations": [
   {
    "nameInTerms": "天王寺",
    "lat": 34.64731,
    "lng": 135.5153,
    "radiusM": 300
   },
   {
    "nameInTerms": "美章園",
    "lat": 34.63863,
    "lng": 135.52378,
    "radiusM": 300
   },
   {
    "nameInTerms": "南田辺",
    "lat": 34.62556,
    "lng": 135.52087,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴ヶ丘",
    "lat": 34.61803,
    "lng": 135.5171,
    "radiusM": 300
   },
   {
    "nameInTerms": "長居",
    "lat": 34.61052,
    "lng": 135.51252,
    "radiusM": 300
   },
   {
    "nameInTerms": "我孫子町",
    "lat": 34.60229,
    "lng": 135.50704,
    "radiusM": 300
   },
   {
    "nameInTerms": "杉本町",
    "lat": 34.59301,
    "lng": 135.50302,
    "radiusM": 300
   },
   {
    "nameInTerms": "浅香",
    "lat": 34.58529,
    "lng": 135.50248,
    "radiusM": 300
   },
   {
    "nameInTerms": "堺市",
    "lat": 34.57762,
    "lng": 135.49867,
    "radiusM": 300
   },
   {
    "nameInTerms": "三国ヶ丘",
    "lat": 34.5662,
    "lng": 135.49277,
    "radiusM": 300
   },
   {
    "nameInTerms": "百舌鳥",
    "lat": 34.55854,
    "lng": 135.48914,
    "radiusM": 300
   },
   {
    "nameInTerms": "上野芝",
    "lat": 34.54939,
    "lng": 135.47802,
    "radiusM": 300
   },
   {
    "nameInTerms": "津久野",
    "lat": 34.54228,
    "lng": 135.46825,
    "radiusM": 300
   },
   {
    "nameInTerms": "鳳",
    "lat": 34.5319,
    "lng": 135.45877,
    "radiusM": 300
   },
   {
    "nameInTerms": "富木",
    "lat": 34.52252,
    "lng": 135.45122,
    "radiusM": 300
   },
   {
    "nameInTerms": "北信太",
    "lat": 34.51054,
    "lng": 135.44144,
    "radiusM": 300
   },
   {
    "nameInTerms": "信太山",
    "lat": 34.50026,
    "lng": 135.43296,
    "radiusM": 300
   },
   {
    "nameInTerms": "和泉府中",
    "lat": 34.48798,
    "lng": 135.42387,
    "radiusM": 300
   },
   {
    "nameInTerms": "久米田",
    "lat": 34.46569,
    "lng": 135.4055,
    "radiusM": 300
   },
   {
    "nameInTerms": "下松",
    "lat": 34.45743,
    "lng": 135.39693,
    "radiusM": 300
   },
   {
    "nameInTerms": "東岸和田",
    "lat": 34.44933,
    "lng": 135.38583,
    "radiusM": 300
   },
   {
    "nameInTerms": "東貝塚",
    "lat": 34.44005,
    "lng": 135.37304,
    "radiusM": 300
   },
   {
    "nameInTerms": "和泉橋本",
    "lat": 34.4273,
    "lng": 135.35882,
    "radiusM": 300
   },
   {
    "nameInTerms": "東佐野",
    "lat": 34.41663,
    "lng": 135.35004,
    "radiusM": 300
   },
   {
    "nameInTerms": "熊取",
    "lat": 34.40629,
    "lng": 135.34122,
    "radiusM": 300
   },
   {
    "nameInTerms": "日根野",
    "lat": 34.39073,
    "lng": 135.33129,
    "radiusM": 300
   },
   {
    "nameInTerms": "りんくうタウン",
    "lat": 34.41097,
    "lng": 135.29945,
    "radiusM": 300
   },
   {
    "nameInTerms": "関西空港",
    "lat": 34.43588,
    "lng": 135.24319,
    "radiusM": 300
   }
  ]
 }
};
