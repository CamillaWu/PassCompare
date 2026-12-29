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
 }
};
