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
 },
 "keihan_main": {
  "note": "京阪本線 出町柳～淀屋橋",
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
   },
   {
    "nameInTerms": "橋本",
    "lat": 34.88198,
    "lng": 135.68422,
    "radiusM": 300
   },
   {
    "nameInTerms": "樟葉",
    "lat": 34.86199,
    "lng": 135.67542,
    "radiusM": 300
   },
   {
    "nameInTerms": "牧野",
    "lat": 34.84383,
    "lng": 135.66555,
    "radiusM": 300
   },
   {
    "nameInTerms": "御殿山",
    "lat": 34.82917,
    "lng": 135.654,
    "radiusM": 300
   },
   {
    "nameInTerms": "枚方市",
    "lat": 34.81624,
    "lng": 135.64872,
    "radiusM": 300
   },
   {
    "nameInTerms": "枚方公園",
    "lat": 34.81162,
    "lng": 135.6395,
    "radiusM": 300
   },
   {
    "nameInTerms": "光善寺",
    "lat": 34.79776,
    "lng": 135.63017,
    "radiusM": 300
   },
   {
    "nameInTerms": "香里園",
    "lat": 34.78456,
    "lng": 135.63094,
    "radiusM": 300
   },
   {
    "nameInTerms": "寝屋川市",
    "lat": 34.76397,
    "lng": 135.62074,
    "radiusM": 300
   },
   {
    "nameInTerms": "萱島",
    "lat": 34.7475,
    "lng": 135.61122,
    "radiusM": 300
   },
   {
    "nameInTerms": "大和田",
    "lat": 34.74294,
    "lng": 135.60259,
    "radiusM": 300
   },
   {
    "nameInTerms": "古川橋",
    "lat": 34.73992,
    "lng": 135.59139,
    "radiusM": 300
   },
   {
    "nameInTerms": "門真市",
    "lat": 34.7381,
    "lng": 135.583,
    "radiusM": 300
   },
   {
    "nameInTerms": "西三荘",
    "lat": 34.73734,
    "lng": 135.57589,
    "radiusM": 300
   },
   {
    "nameInTerms": "守口市",
    "lat": 34.73525,
    "lng": 135.56516,
    "radiusM": 300
   },
   {
    "nameInTerms": "土居",
    "lat": 34.73063,
    "lng": 135.55978,
    "radiusM": 300
   },
   {
    "nameInTerms": "滝井",
    "lat": 34.7279,
    "lng": 135.55745,
    "radiusM": 300
   },
   {
    "nameInTerms": "千林",
    "lat": 34.72405,
    "lng": 135.55482,
    "radiusM": 300
   },
   {
    "nameInTerms": "森小路",
    "lat": 34.71945,
    "lng": 135.55168,
    "radiusM": 300
   },
   {
    "nameInTerms": "関目",
    "lat": 34.71263,
    "lng": 135.54699,
    "radiusM": 300
   },
   {
    "nameInTerms": "野江",
    "lat": 34.7073,
    "lng": 135.54334,
    "radiusM": 300
   },
   {
    "nameInTerms": "京橋",
    "lat": 34.69702,
    "lng": 135.53242,
    "radiusM": 300
   },
   {
    "nameInTerms": "天満橋",
    "lat": 34.69039,
    "lng": 135.5163,
    "radiusM": 300
   },
   {
    "nameInTerms": "北浜",
    "lat": 34.6915,
    "lng": 135.50759,
    "radiusM": 300
   },
   {
    "nameInTerms": "淀屋橋",
    "lat": 34.69227,
    "lng": 135.50272,
    "radiusM": 300
   }
  ]
 },
 "keihan_uji": {
  "note": "京阪宇治線 全線",
  "stations": [
   {
    "nameInTerms": "中書島",
    "lat": 34.92664,
    "lng": 135.76005,
    "radiusM": 300
   },
   {
    "nameInTerms": "観月橋",
    "lat": 34.92815,
    "lng": 135.76896,
    "radiusM": 300
   },
   {
    "nameInTerms": "桃山南口",
    "lat": 34.93102,
    "lng": 135.78351,
    "radiusM": 300
   },
   {
    "nameInTerms": "六地蔵",
    "lat": 34.93199,
    "lng": 135.79324,
    "radiusM": 300
   },
   {
    "nameInTerms": "木幡",
    "lat": 34.92622,
    "lng": 135.79609,
    "radiusM": 300
   },
   {
    "nameInTerms": "黄檗",
    "lat": 34.91398,
    "lng": 135.80297,
    "radiusM": 300
   },
   {
    "nameInTerms": "三室戸",
    "lat": 34.89896,
    "lng": 135.80637,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇治",
    "lat": 34.89516,
    "lng": 135.80633,
    "radiusM": 300
   }
  ]
 },
 "keihan_katano": {
  "note": "京阪交野線 全線",
  "stations": [
   {
    "nameInTerms": "枚方市",
    "lat": 34.81618,
    "lng": 135.64887,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮之阪",
    "lat": 34.81368,
    "lng": 135.65669,
    "radiusM": 300
   },
   {
    "nameInTerms": "星ヶ丘",
    "lat": 34.80759,
    "lng": 135.65983,
    "radiusM": 300
   },
   {
    "nameInTerms": "村野",
    "lat": 34.80186,
    "lng": 135.6642,
    "radiusM": 300
   },
   {
    "nameInTerms": "郡津",
    "lat": 34.79445,
    "lng": 135.66989,
    "radiusM": 300
   },
   {
    "nameInTerms": "交野市",
    "lat": 34.78692,
    "lng": 135.67564,
    "radiusM": 300
   },
   {
    "nameInTerms": "河内森",
    "lat": 34.77383,
    "lng": 135.68565,
    "radiusM": 300
   },
   {
    "nameInTerms": "私市",
    "lat": 34.76763,
    "lng": 135.68656,
    "radiusM": 300
   }
  ]
 },
 "keihan_cable": {
  "note": "石清水八幡宮參道纜車",
  "stations": [
   {
    "nameInTerms": "ケーブル八幡宮口",
    "lat": 34.88426,
    "lng": 135.69937,
    "radiusM": 300
   },
   {
    "nameInTerms": "ケーブル八幡宮山上",
    "lat": 34.88093,
    "lng": 135.69987,
    "radiusM": 300
   }
  ]
 },
 "jrc_atami_toyohashi": {
  "note": "JR 東海道線 熱海～豐橋",
  "stations": [
   {
    "nameInTerms": "熱海",
    "lat": 35.10389,
    "lng": 139.07794,
    "radiusM": 300
   },
   {
    "nameInTerms": "函南",
    "lat": 35.10874,
    "lng": 138.97123,
    "radiusM": 300
   },
   {
    "nameInTerms": "三島",
    "lat": 35.12619,
    "lng": 138.91082,
    "radiusM": 300
   },
   {
    "nameInTerms": "沼津",
    "lat": 35.10304,
    "lng": 138.86056,
    "radiusM": 300
   },
   {
    "nameInTerms": "片浜",
    "lat": 35.11824,
    "lng": 138.81896,
    "radiusM": 300
   },
   {
    "nameInTerms": "原",
    "lat": 35.12494,
    "lng": 138.79334,
    "radiusM": 300
   },
   {
    "nameInTerms": "東田子の浦",
    "lat": 35.13627,
    "lng": 138.74549,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉原",
    "lat": 35.14388,
    "lng": 138.70264,
    "radiusM": 300
   },
   {
    "nameInTerms": "富士",
    "lat": 35.15126,
    "lng": 138.65209,
    "radiusM": 300
   },
   {
    "nameInTerms": "富士川",
    "lat": 35.14113,
    "lng": 138.61871,
    "radiusM": 300
   },
   {
    "nameInTerms": "新蒲原",
    "lat": 35.11939,
    "lng": 138.60805,
    "radiusM": 300
   },
   {
    "nameInTerms": "蒲原",
    "lat": 35.11406,
    "lng": 138.58288,
    "radiusM": 300
   },
   {
    "nameInTerms": "由比",
    "lat": 35.09712,
    "lng": 138.55282,
    "radiusM": 300
   },
   {
    "nameInTerms": "興津",
    "lat": 35.05251,
    "lng": 138.52191,
    "radiusM": 300
   },
   {
    "nameInTerms": "清水",
    "lat": 35.0234,
    "lng": 138.4891,
    "radiusM": 300
   },
   {
    "nameInTerms": "草薙",
    "lat": 35.00221,
    "lng": 138.44089,
    "radiusM": 300
   },
   {
    "nameInTerms": "東静岡",
    "lat": 34.98389,
    "lng": 138.41265,
    "radiusM": 300
   },
   {
    "nameInTerms": "静岡",
    "lat": 34.97178,
    "lng": 138.38892,
    "radiusM": 300
   },
   {
    "nameInTerms": "安倍川",
    "lat": 34.94096,
    "lng": 138.36409,
    "radiusM": 300
   },
   {
    "nameInTerms": "用宗",
    "lat": 34.92188,
    "lng": 138.35932,
    "radiusM": 300
   },
   {
    "nameInTerms": "焼津",
    "lat": 34.87229,
    "lng": 138.31848,
    "radiusM": 300
   },
   {
    "nameInTerms": "西焼津",
    "lat": 34.8598,
    "lng": 138.2856,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤枝",
    "lat": 34.84957,
    "lng": 138.25287,
    "radiusM": 300
   },
   {
    "nameInTerms": "六合",
    "lat": 34.83641,
    "lng": 138.20358,
    "radiusM": 300
   },
   {
    "nameInTerms": "島田",
    "lat": 34.83015,
    "lng": 138.17343,
    "radiusM": 300
   },
   {
    "nameInTerms": "金谷",
    "lat": 34.81924,
    "lng": 138.12583,
    "radiusM": 300
   },
   {
    "nameInTerms": "菊川",
    "lat": 34.76177,
    "lng": 138.08567,
    "radiusM": 300
   },
   {
    "nameInTerms": "掛川",
    "lat": 34.76941,
    "lng": 138.01456,
    "radiusM": 300
   },
   {
    "nameInTerms": "愛野",
    "lat": 34.75245,
    "lng": 137.96184,
    "radiusM": 300
   },
   {
    "nameInTerms": "袋井",
    "lat": 34.74143,
    "lng": 137.926,
    "radiusM": 300
   },
   {
    "nameInTerms": "御厨",
    "lat": 34.71866,
    "lng": 137.88563,
    "radiusM": 300
   },
   {
    "nameInTerms": "磐田",
    "lat": 34.71021,
    "lng": 137.85227,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊田町",
    "lat": 34.71209,
    "lng": 137.8198,
    "radiusM": 300
   },
   {
    "nameInTerms": "天竜川",
    "lat": 34.71706,
    "lng": 137.7794,
    "radiusM": 300
   },
   {
    "nameInTerms": "浜松",
    "lat": 34.70402,
    "lng": 137.73502,
    "radiusM": 300
   },
   {
    "nameInTerms": "高塚",
    "lat": 34.69043,
    "lng": 137.68135,
    "radiusM": 300
   },
   {
    "nameInTerms": "舞阪",
    "lat": 34.68569,
    "lng": 137.62633,
    "radiusM": 300
   },
   {
    "nameInTerms": "弁天島",
    "lat": 34.69015,
    "lng": 137.60309,
    "radiusM": 300
   },
   {
    "nameInTerms": "新居町",
    "lat": 34.69428,
    "lng": 137.56898,
    "radiusM": 300
   },
   {
    "nameInTerms": "鷲津",
    "lat": 34.71677,
    "lng": 137.54619,
    "radiusM": 300
   },
   {
    "nameInTerms": "新所原",
    "lat": 34.72326,
    "lng": 137.48445,
    "radiusM": 300
   },
   {
    "nameInTerms": "二川",
    "lat": 34.7258,
    "lng": 137.43887,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊橋",
    "lat": 34.76228,
    "lng": 137.38254,
    "radiusM": 300
   }
  ]
 },
 "jrc_numazu_matsuda": {
  "note": "JR 御殿場線 沼津～松田",
  "stations": [
   {
    "nameInTerms": "沼津",
    "lat": 35.10315,
    "lng": 138.86017,
    "radiusM": 300
   },
   {
    "nameInTerms": "大岡",
    "lat": 35.1161,
    "lng": 138.88195,
    "radiusM": 300
   },
   {
    "nameInTerms": "下土狩",
    "lat": 35.12861,
    "lng": 138.89511,
    "radiusM": 300
   },
   {
    "nameInTerms": "長泉なめり",
    "lat": 35.14735,
    "lng": 138.89932,
    "radiusM": 300
   },
   {
    "nameInTerms": "裾野",
    "lat": 35.17133,
    "lng": 138.90926,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩波",
    "lat": 35.21496,
    "lng": 138.91926,
    "radiusM": 300
   },
   {
    "nameInTerms": "富士岡",
    "lat": 35.25489,
    "lng": 138.91964,
    "radiusM": 300
   },
   {
    "nameInTerms": "南御殿場",
    "lat": 35.27723,
    "lng": 138.92573,
    "radiusM": 300
   },
   {
    "nameInTerms": "御殿場",
    "lat": 35.29995,
    "lng": 138.93422,
    "radiusM": 300
   },
   {
    "nameInTerms": "足柄",
    "lat": 35.33207,
    "lng": 138.98175,
    "radiusM": 300
   },
   {
    "nameInTerms": "駿河小山",
    "lat": 35.35919,
    "lng": 138.99775,
    "radiusM": 300
   },
   {
    "nameInTerms": "谷峨",
    "lat": 35.36658,
    "lng": 139.0383,
    "radiusM": 300
   },
   {
    "nameInTerms": "山北",
    "lat": 35.36075,
    "lng": 139.08034,
    "radiusM": 300
   },
   {
    "nameInTerms": "東山北",
    "lat": 35.35768,
    "lng": 139.10765,
    "radiusM": 300
   },
   {
    "nameInTerms": "松田",
    "lat": 35.346,
    "lng": 139.13914,
    "radiusM": 300
   }
  ]
 },
 "jrc_fuji_shimobe": {
  "note": "JR 身延線 富士～下部溫泉",
  "stations": [
   {
    "nameInTerms": "富士",
    "lat": 35.15126,
    "lng": 138.65209,
    "radiusM": 300
   },
   {
    "nameInTerms": "柚木",
    "lat": 35.15731,
    "lng": 138.63911,
    "radiusM": 300
   },
   {
    "nameInTerms": "竪堀",
    "lat": 35.16806,
    "lng": 138.64579,
    "radiusM": 300
   },
   {
    "nameInTerms": "入山瀬",
    "lat": 35.18835,
    "lng": 138.64753,
    "radiusM": 300
   },
   {
    "nameInTerms": "富士根",
    "lat": 35.20527,
    "lng": 138.63561,
    "radiusM": 300
   },
   {
    "nameInTerms": "源道寺",
    "lat": 35.21448,
    "lng": 138.62712,
    "radiusM": 300
   },
   {
    "nameInTerms": "西富士宮",
    "lat": 35.22542,
    "lng": 138.60254,
    "radiusM": 300
   },
   {
    "nameInTerms": "沼久保",
    "lat": 35.19929,
    "lng": 138.58425,
    "radiusM": 300
   },
   {
    "nameInTerms": "芝川",
    "lat": 35.19725,
    "lng": 138.56383,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲子",
    "lat": 35.23054,
    "lng": 138.53693,
    "radiusM": 300
   },
   {
    "nameInTerms": "十島",
    "lat": 35.23019,
    "lng": 138.51587,
    "radiusM": 300
   },
   {
    "nameInTerms": "井出",
    "lat": 35.24746,
    "lng": 138.49099,
    "radiusM": 300
   },
   {
    "nameInTerms": "寄畑",
    "lat": 35.26484,
    "lng": 138.47499,
    "radiusM": 300
   },
   {
    "nameInTerms": "内船",
    "lat": 35.28221,
    "lng": 138.46503,
    "radiusM": 300
   },
   {
    "nameInTerms": "甲斐大島",
    "lat": 35.32817,
    "lng": 138.45214,
    "radiusM": 300
   },
   {
    "nameInTerms": "身延",
    "lat": 35.36145,
    "lng": 138.45306,
    "radiusM": 300
   },
   {
    "nameInTerms": "塩之沢",
    "lat": 35.37967,
    "lng": 138.4539,
    "radiusM": 300
   },
   {
    "nameInTerms": "波高島",
    "lat": 35.41851,
    "lng": 138.4597,
    "radiusM": 300
   },
   {
    "nameInTerms": "下部温泉",
    "lat": 35.42579,
    "lng": 138.47247,
    "radiusM": 300
   }
  ]
 },
 "izuhakone_mishima_shuzenji": {
  "note": "伊豆箱根鐵道 三島～修善寺",
  "stations": [
   {
    "nameInTerms": "三島",
    "lat": 35.12586,
    "lng": 138.91064,
    "radiusM": 300
   },
   {
    "nameInTerms": "三島広小路",
    "lat": 35.11934,
    "lng": 138.91121,
    "radiusM": 300
   },
   {
    "nameInTerms": "三島田町",
    "lat": 35.11623,
    "lng": 138.91851,
    "radiusM": 300
   },
   {
    "nameInTerms": "三島二日町",
    "lat": 35.11103,
    "lng": 138.92593,
    "radiusM": 300
   },
   {
    "nameInTerms": "大場",
    "lat": 35.0922,
    "lng": 138.93938,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆仁田",
    "lat": 35.07876,
    "lng": 138.94156,
    "radiusM": 300
   },
   {
    "nameInTerms": "原木",
    "lat": 35.06549,
    "lng": 138.9437,
    "radiusM": 300
   },
   {
    "nameInTerms": "韮山",
    "lat": 35.05329,
    "lng": 138.94552,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆長岡",
    "lat": 35.03981,
    "lng": 138.94751,
    "radiusM": 300
   },
   {
    "nameInTerms": "田京",
    "lat": 35.01456,
    "lng": 138.94578,
    "radiusM": 300
   },
   {
    "nameInTerms": "大仁",
    "lat": 34.99437,
    "lng": 138.93746,
    "radiusM": 300
   },
   {
    "nameInTerms": "牧之郷",
    "lat": 34.98886,
    "lng": 138.95442,
    "radiusM": 300
   },
   {
    "nameInTerms": "修善寺",
    "lat": 34.97927,
    "lng": 138.95097,
    "radiusM": 300
   }
  ]
 },
 "jrc_nagoya_shiojiri": {
  "note": "JR 中央本線 名古屋～鹽尻",
  "stations": [
   {
    "nameInTerms": "名古屋",
    "lat": 35.17126,
    "lng": 136.88173,
    "radiusM": 300
   },
   {
    "nameInTerms": "金山",
    "lat": 35.14329,
    "lng": 136.90085,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴舞",
    "lat": 35.157,
    "lng": 136.91818,
    "radiusM": 300
   },
   {
    "nameInTerms": "千種",
    "lat": 35.17092,
    "lng": 136.93109,
    "radiusM": 300
   },
   {
    "nameInTerms": "大曽根",
    "lat": 35.18947,
    "lng": 136.93718,
    "radiusM": 300
   },
   {
    "nameInTerms": "新守山",
    "lat": 35.20626,
    "lng": 136.95037,
    "radiusM": 300
   },
   {
    "nameInTerms": "勝川",
    "lat": 35.2299,
    "lng": 136.95646,
    "radiusM": 300
   },
   {
    "nameInTerms": "春日井",
    "lat": 35.24302,
    "lng": 136.98508,
    "radiusM": 300
   },
   {
    "nameInTerms": "神領",
    "lat": 35.2566,
    "lng": 137.01047,
    "radiusM": 300
   },
   {
    "nameInTerms": "高蔵寺",
    "lat": 35.2644,
    "lng": 137.04325,
    "radiusM": 300
   },
   {
    "nameInTerms": "定光寺",
    "lat": 35.27797,
    "lng": 137.08094,
    "radiusM": 300
   },
   {
    "nameInTerms": "古虎渓",
    "lat": 35.30385,
    "lng": 137.10178,
    "radiusM": 300
   },
   {
    "nameInTerms": "多治見",
    "lat": 35.33474,
    "lng": 137.12012,
    "radiusM": 300
   },
   {
    "nameInTerms": "土岐市",
    "lat": 35.35976,
    "lng": 137.18217,
    "radiusM": 300
   },
   {
    "nameInTerms": "瑞浪",
    "lat": 35.36912,
    "lng": 137.25191,
    "radiusM": 300
   },
   {
    "nameInTerms": "釜戸",
    "lat": 35.41124,
    "lng": 137.30523,
    "radiusM": 300
   },
   {
    "nameInTerms": "武並",
    "lat": 35.43793,
    "lng": 137.35412,
    "radiusM": 300
   },
   {
    "nameInTerms": "恵那",
    "lat": 35.45509,
    "lng": 137.4078,
    "radiusM": 300
   },
   {
    "nameInTerms": "美乃坂本",
    "lat": 35.47925,
    "lng": 137.45036,
    "radiusM": 300
   },
   {
    "nameInTerms": "中津川",
    "lat": 35.50015,
    "lng": 137.50281,
    "radiusM": 300
   },
   {
    "nameInTerms": "落合川",
    "lat": 35.52521,
    "lng": 137.53001,
    "radiusM": 300
   },
   {
    "nameInTerms": "坂下",
    "lat": 35.57425,
    "lng": 137.53111,
    "radiusM": 300
   },
   {
    "nameInTerms": "田立",
    "lat": 35.58823,
    "lng": 137.54903,
    "radiusM": 300
   },
   {
    "nameInTerms": "南木曽",
    "lat": 35.59909,
    "lng": 137.60871,
    "radiusM": 300
   },
   {
    "nameInTerms": "十二兼",
    "lat": 35.64542,
    "lng": 137.6176,
    "radiusM": 300
   },
   {
    "nameInTerms": "野尻",
    "lat": 35.67304,
    "lng": 137.63616,
    "radiusM": 300
   },
   {
    "nameInTerms": "大桑",
    "lat": 35.68444,
    "lng": 137.66416,
    "radiusM": 300
   },
   {
    "nameInTerms": "須原",
    "lat": 35.69785,
    "lng": 137.69494,
    "radiusM": 300
   },
   {
    "nameInTerms": "倉本",
    "lat": 35.73294,
    "lng": 137.71433,
    "radiusM": 300
   },
   {
    "nameInTerms": "上松",
    "lat": 35.78408,
    "lng": 137.69327,
    "radiusM": 300
   },
   {
    "nameInTerms": "木曽福島",
    "lat": 35.84373,
    "lng": 137.6934,
    "radiusM": 300
   },
   {
    "nameInTerms": "原野",
    "lat": 35.87127,
    "lng": 137.74153,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮ノ越",
    "lat": 35.88836,
    "lng": 137.76389,
    "radiusM": 300
   },
   {
    "nameInTerms": "藪原",
    "lat": 35.93016,
    "lng": 137.78437,
    "radiusM": 300
   },
   {
    "nameInTerms": "奈良井",
    "lat": 35.96947,
    "lng": 137.81621,
    "radiusM": 300
   },
   {
    "nameInTerms": "木曽平沢",
    "lat": 35.97904,
    "lng": 137.83231,
    "radiusM": 300
   },
   {
    "nameInTerms": "贄川",
    "lat": 36.01398,
    "lng": 137.86094,
    "radiusM": 300
   },
   {
    "nameInTerms": "日出塩",
    "lat": 36.04906,
    "lng": 137.89486,
    "radiusM": 300
   },
   {
    "nameInTerms": "洗馬",
    "lat": 36.08713,
    "lng": 137.91681,
    "radiusM": 300
   },
   {
    "nameInTerms": "塩尻",
    "lat": 36.11481,
    "lng": 137.94788,
    "radiusM": 300
   }
  ]
 },
 "jre_shiojiri_matsumoto": {
  "note": "JR 篠之井線 鹽尻～松本",
  "stations": [
   {
    "nameInTerms": "塩尻",
    "lat": 36.11481,
    "lng": 137.94788,
    "radiusM": 300
   },
   {
    "nameInTerms": "広丘",
    "lat": 36.14794,
    "lng": 137.94959,
    "radiusM": 300
   },
   {
    "nameInTerms": "村井",
    "lat": 36.1743,
    "lng": 137.95605,
    "radiusM": 300
   },
   {
    "nameInTerms": "平田",
    "lat": 36.19167,
    "lng": 137.96254,
    "radiusM": 300
   },
   {
    "nameInTerms": "南松本",
    "lat": 36.21071,
    "lng": 137.96961,
    "radiusM": 300
   },
   {
    "nameInTerms": "松本",
    "lat": 36.23027,
    "lng": 137.96463,
    "radiusM": 300
   }
  ]
 },
 "jre_matsumoto_omachi": {
  "note": "JR 大糸線 松本～信濃大町",
  "stations": [
   {
    "nameInTerms": "松本",
    "lat": 36.23027,
    "lng": 137.96463,
    "radiusM": 300
   },
   {
    "nameInTerms": "北松本",
    "lat": 36.23692,
    "lng": 137.96108,
    "radiusM": 300
   },
   {
    "nameInTerms": "島内",
    "lat": 36.24691,
    "lng": 137.94477,
    "radiusM": 300
   },
   {
    "nameInTerms": "島高松",
    "lat": 36.24633,
    "lng": 137.93162,
    "radiusM": 300
   },
   {
    "nameInTerms": "梓橋",
    "lat": 36.25018,
    "lng": 137.91808,
    "radiusM": 300
   },
   {
    "nameInTerms": "一日市場",
    "lat": 36.26009,
    "lng": 137.90398,
    "radiusM": 300
   },
   {
    "nameInTerms": "中萱",
    "lat": 36.27388,
    "lng": 137.9033,
    "radiusM": 300
   },
   {
    "nameInTerms": "南豊科",
    "lat": 36.29099,
    "lng": 137.90349,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊科",
    "lat": 36.30002,
    "lng": 137.90094,
    "radiusM": 300
   },
   {
    "nameInTerms": "柏矢町",
    "lat": 36.32247,
    "lng": 137.88836,
    "radiusM": 300
   },
   {
    "nameInTerms": "穂高",
    "lat": 36.33905,
    "lng": 137.88193,
    "radiusM": 300
   },
   {
    "nameInTerms": "有明",
    "lat": 36.36001,
    "lng": 137.87825,
    "radiusM": 300
   },
   {
    "nameInTerms": "安曇追分",
    "lat": 36.37186,
    "lng": 137.87277,
    "radiusM": 300
   },
   {
    "nameInTerms": "細野",
    "lat": 36.39707,
    "lng": 137.86579,
    "radiusM": 300
   },
   {
    "nameInTerms": "北細野",
    "lat": 36.40644,
    "lng": 137.86273,
    "radiusM": 300
   },
   {
    "nameInTerms": "信濃松川",
    "lat": 36.42448,
    "lng": 137.85858,
    "radiusM": 300
   },
   {
    "nameInTerms": "安曇沓掛",
    "lat": 36.44781,
    "lng": 137.85476,
    "radiusM": 300
   },
   {
    "nameInTerms": "信濃常盤",
    "lat": 36.46737,
    "lng": 137.84716,
    "radiusM": 300
   },
   {
    "nameInTerms": "南大町",
    "lat": 36.49153,
    "lng": 137.85627,
    "radiusM": 300
   },
   {
    "nameInTerms": "信濃大町",
    "lat": 36.50031,
    "lng": 137.86174,
    "radiusM": 300
   }
  ]
 },
 "chitetsu_toyama_tateyama": {
  "note": "富山地鐵 電鐵富山～立山",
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
    "nameInTerms": "新庄田中",
    "lat": 36.69792,
    "lng": 137.24108,
    "radiusM": 300
   },
   {
    "nameInTerms": "東新庄",
    "lat": 36.6987,
    "lng": 137.25301,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中荏原",
    "lat": 36.69897,
    "lng": 137.26621,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中三郷",
    "lat": 36.70335,
    "lng": 137.29082,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中舟橋",
    "lat": 36.70552,
    "lng": 137.30659,
    "radiusM": 300
   },
   {
    "nameInTerms": "寺田",
    "lat": 36.69884,
    "lng": 137.31909,
    "radiusM": 300
   },
   {
    "nameInTerms": "稚子塚",
    "lat": 36.68657,
    "lng": 137.31754,
    "radiusM": 300
   },
   {
    "nameInTerms": "田添",
    "lat": 36.67978,
    "lng": 137.31777,
    "radiusM": 300
   },
   {
    "nameInTerms": "五百石",
    "lat": 36.66539,
    "lng": 137.31417,
    "radiusM": 300
   },
   {
    "nameInTerms": "榎町",
    "lat": 36.65762,
    "lng": 137.31661,
    "radiusM": 300
   },
   {
    "nameInTerms": "下段",
    "lat": 36.64788,
    "lng": 137.31781,
    "radiusM": 300
   },
   {
    "nameInTerms": "釜ヶ淵",
    "lat": 36.63331,
    "lng": 137.31931,
    "radiusM": 300
   },
   {
    "nameInTerms": "沢中山",
    "lat": 36.62234,
    "lng": 137.321,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩峅寺",
    "lat": 36.60831,
    "lng": 137.31987,
    "radiusM": 300
   },
   {
    "nameInTerms": "横江",
    "lat": 36.58207,
    "lng": 137.33566,
    "radiusM": 300
   },
   {
    "nameInTerms": "千垣",
    "lat": 36.57375,
    "lng": 137.3739,
    "radiusM": 300
   },
   {
    "nameInTerms": "有峰口",
    "lat": 36.57297,
    "lng": 137.38019,
    "radiusM": 300
   },
   {
    "nameInTerms": "本宮",
    "lat": 36.57493,
    "lng": 137.39584,
    "radiusM": 300
   },
   {
    "nameInTerms": "立山",
    "lat": 36.58327,
    "lng": 137.44499,
    "radiusM": 300
   }
  ]
 },
 "tateyama_cable": {
  "note": "立山纜車 立山～美女平",
  "stations": [
   {
    "nameInTerms": "立山",
    "lat": 36.5833,
    "lng": 137.446,
    "radiusM": 300
   },
   {
    "nameInTerms": "美女平",
    "lat": 36.58334,
    "lng": 137.45877,
    "radiusM": 300
   }
  ]
 },
 "kurobe_cable": {
  "note": "黑部纜車 黑部湖～黑部平",
  "stations": [
   {
    "nameInTerms": "黒部湖",
    "lat": 36.56653,
    "lng": 137.65842,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒部平",
    "lat": 36.56705,
    "lng": 137.65058,
    "radiusM": 300
   }
  ]
 },
 "jrc_nagoya_kameyama": {
  "note": "JR 關西線 名古屋～龜山",
  "stations": [
   {
    "nameInTerms": "名古屋",
    "lat": 35.17101,
    "lng": 136.88137,
    "radiusM": 300
   },
   {
    "nameInTerms": "八田",
    "lat": 35.14882,
    "lng": 136.85231,
    "radiusM": 300
   },
   {
    "nameInTerms": "春田",
    "lat": 35.14315,
    "lng": 136.81338,
    "radiusM": 300
   },
   {
    "nameInTerms": "蟹江",
    "lat": 35.14198,
    "lng": 136.79348,
    "radiusM": 300
   },
   {
    "nameInTerms": "永和",
    "lat": 35.13284,
    "lng": 136.76441,
    "radiusM": 300
   },
   {
    "nameInTerms": "弥富",
    "lat": 35.11406,
    "lng": 136.72584,
    "radiusM": 300
   },
   {
    "nameInTerms": "長島",
    "lat": 35.09817,
    "lng": 136.69565,
    "radiusM": 300
   },
   {
    "nameInTerms": "桑名",
    "lat": 35.06667,
    "lng": 136.68374,
    "radiusM": 300
   },
   {
    "nameInTerms": "朝日",
    "lat": 35.03373,
    "lng": 136.658,
    "radiusM": 300
   },
   {
    "nameInTerms": "富田",
    "lat": 35.00816,
    "lng": 136.65316,
    "radiusM": 300
   },
   {
    "nameInTerms": "富田浜",
    "lat": 34.99656,
    "lng": 136.65009,
    "radiusM": 300
   },
   {
    "nameInTerms": "四日市",
    "lat": 34.96222,
    "lng": 136.62993,
    "radiusM": 300
   },
   {
    "nameInTerms": "南四日市",
    "lat": 34.94155,
    "lng": 136.6097,
    "radiusM": 300
   },
   {
    "nameInTerms": "河原田",
    "lat": 34.91108,
    "lng": 136.59893,
    "radiusM": 300
   },
   {
    "nameInTerms": "河曲",
    "lat": 34.89789,
    "lng": 136.56804,
    "radiusM": 300
   },
   {
    "nameInTerms": "加佐登",
    "lat": 34.89032,
    "lng": 136.52999,
    "radiusM": 300
   },
   {
    "nameInTerms": "井田川",
    "lat": 34.86827,
    "lng": 136.49258,
    "radiusM": 300
   },
   {
    "nameInTerms": "亀山",
    "lat": 34.85009,
    "lng": 136.45052,
    "radiusM": 300
   }
  ]
 },
 "jrw_kameyama_namba": {
  "note": "JR 關西線 龜山～JR 難波",
  "stations": [
   {
    "nameInTerms": "亀山",
    "lat": 34.85009,
    "lng": 136.45052,
    "radiusM": 300
   },
   {
    "nameInTerms": "関",
    "lat": 34.84909,
    "lng": 136.39476,
    "radiusM": 300
   },
   {
    "nameInTerms": "加太",
    "lat": 34.84257,
    "lng": 136.34028,
    "radiusM": 300
   },
   {
    "nameInTerms": "柘植",
    "lat": 34.84675,
    "lng": 136.25617,
    "radiusM": 300
   },
   {
    "nameInTerms": "新堂",
    "lat": 34.82103,
    "lng": 136.20671,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐那具",
    "lat": 34.80419,
    "lng": 136.16316,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊賀上野",
    "lat": 34.78913,
    "lng": 136.123,
    "radiusM": 300
   },
   {
    "nameInTerms": "島ヶ原",
    "lat": 34.76763,
    "lng": 136.05408,
    "radiusM": 300
   },
   {
    "nameInTerms": "月ヶ瀬口",
    "lat": 34.76267,
    "lng": 136.02457,
    "radiusM": 300
   },
   {
    "nameInTerms": "大河原",
    "lat": 34.77195,
    "lng": 135.98823,
    "radiusM": 300
   },
   {
    "nameInTerms": "笠置",
    "lat": 34.75913,
    "lng": 135.93451,
    "radiusM": 300
   },
   {
    "nameInTerms": "加茂",
    "lat": 34.75257,
    "lng": 135.8696,
    "radiusM": 300
   },
   {
    "nameInTerms": "木津",
    "lat": 34.7356,
    "lng": 135.82477,
    "radiusM": 300
   },
   {
    "nameInTerms": "平城山",
    "lat": 34.71053,
    "lng": 135.81035,
    "radiusM": 300
   },
   {
    "nameInTerms": "奈良",
    "lat": 34.6805,
    "lng": 135.81885,
    "radiusM": 300
   },
   {
    "nameInTerms": "郡山",
    "lat": 34.64812,
    "lng": 135.79036,
    "radiusM": 300
   },
   {
    "nameInTerms": "大和小泉",
    "lat": 34.62219,
    "lng": 135.76345,
    "radiusM": 300
   },
   {
    "nameInTerms": "法隆寺",
    "lat": 34.60155,
    "lng": 135.7389,
    "radiusM": 300
   },
   {
    "nameInTerms": "三郷",
    "lat": 34.58888,
    "lng": 135.68752,
    "radiusM": 300
   },
   {
    "nameInTerms": "河内堅上",
    "lat": 34.57437,
    "lng": 135.66319,
    "radiusM": 300
   },
   {
    "nameInTerms": "高井田",
    "lat": 34.57144,
    "lng": 135.63903,
    "radiusM": 300
   },
   {
    "nameInTerms": "柏原",
    "lat": 34.58738,
    "lng": 135.62286,
    "radiusM": 300
   },
   {
    "nameInTerms": "志紀",
    "lat": 34.60033,
    "lng": 135.61591,
    "radiusM": 300
   },
   {
    "nameInTerms": "八尾",
    "lat": 34.61726,
    "lng": 135.59701,
    "radiusM": 300
   },
   {
    "nameInTerms": "久宝寺",
    "lat": 34.62233,
    "lng": 135.58443,
    "radiusM": 300
   },
   {
    "nameInTerms": "加美",
    "lat": 34.62688,
    "lng": 135.56675,
    "radiusM": 300
   },
   {
    "nameInTerms": "平野",
    "lat": 34.63091,
    "lng": 135.55103,
    "radiusM": 300
   },
   {
    "nameInTerms": "東部市場前",
    "lat": 34.63809,
    "lng": 135.53768,
    "radiusM": 300
   },
   {
    "nameInTerms": "天王寺",
    "lat": 34.64666,
    "lng": 135.5156,
    "radiusM": 300
   },
   {
    "nameInTerms": "新今宮",
    "lat": 34.64991,
    "lng": 135.50179,
    "radiusM": 300
   },
   {
    "nameInTerms": "今宮",
    "lat": 34.65403,
    "lng": 135.49267,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR難波",
    "lat": 34.66636,
    "lng": 135.49529,
    "radiusM": 300
   }
  ]
 },
 "jrc_kameyama_shingu": {
  "note": "JR 紀勢線 龜山～新宮",
  "stations": [
   {
    "nameInTerms": "亀山",
    "lat": 34.84994,
    "lng": 136.4505,
    "radiusM": 300
   },
   {
    "nameInTerms": "下庄",
    "lat": 34.8143,
    "lng": 136.4796,
    "radiusM": 300
   },
   {
    "nameInTerms": "一身田",
    "lat": 34.76277,
    "lng": 136.49939,
    "radiusM": 300
   },
   {
    "nameInTerms": "津",
    "lat": 34.7344,
    "lng": 136.51072,
    "radiusM": 300
   },
   {
    "nameInTerms": "阿漕",
    "lat": 34.70311,
    "lng": 136.50451,
    "radiusM": 300
   },
   {
    "nameInTerms": "高茶屋",
    "lat": 34.66728,
    "lng": 136.51262,
    "radiusM": 300
   },
   {
    "nameInTerms": "六軒",
    "lat": 34.61763,
    "lng": 136.50759,
    "radiusM": 300
   },
   {
    "nameInTerms": "松阪",
    "lat": 34.57686,
    "lng": 136.53579,
    "radiusM": 300
   },
   {
    "nameInTerms": "徳和",
    "lat": 34.55403,
    "lng": 136.55355,
    "radiusM": 300
   },
   {
    "nameInTerms": "多気",
    "lat": 34.51591,
    "lng": 136.57311,
    "radiusM": 300
   },
   {
    "nameInTerms": "相可",
    "lat": 34.50304,
    "lng": 136.54587,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐奈",
    "lat": 34.47846,
    "lng": 136.53904,
    "radiusM": 300
   },
   {
    "nameInTerms": "栃原",
    "lat": 34.44455,
    "lng": 136.50934,
    "radiusM": 300
   },
   {
    "nameInTerms": "川添",
    "lat": 34.41984,
    "lng": 136.47354,
    "radiusM": 300
   },
   {
    "nameInTerms": "三瀬谷",
    "lat": 34.39475,
    "lng": 136.40904,
    "radiusM": 300
   },
   {
    "nameInTerms": "滝原",
    "lat": 34.36011,
    "lng": 136.41199,
    "radiusM": 300
   },
   {
    "nameInTerms": "阿曽",
    "lat": 34.33129,
    "lng": 136.41112,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊勢柏崎",
    "lat": 34.29958,
    "lng": 136.39568,
    "radiusM": 300
   },
   {
    "nameInTerms": "大内山",
    "lat": 34.27813,
    "lng": 136.35924,
    "radiusM": 300
   },
   {
    "nameInTerms": "梅ヶ谷",
    "lat": 34.25809,
    "lng": 136.35657,
    "radiusM": 300
   },
   {
    "nameInTerms": "三野瀬",
    "lat": 34.16769,
    "lng": 136.28238,
    "radiusM": 300
   },
   {
    "nameInTerms": "船津",
    "lat": 34.14219,
    "lng": 136.22877,
    "radiusM": 300
   },
   {
    "nameInTerms": "相賀",
    "lat": 34.11192,
    "lng": 136.22714,
    "radiusM": 300
   },
   {
    "nameInTerms": "尾鷲",
    "lat": 34.07433,
    "lng": 136.19016,
    "radiusM": 300
   },
   {
    "nameInTerms": "大曽根浦",
    "lat": 34.0619,
    "lng": 136.22301,
    "radiusM": 300
   },
   {
    "nameInTerms": "九鬼",
    "lat": 34.01608,
    "lng": 136.2427,
    "radiusM": 300
   },
   {
    "nameInTerms": "三木里",
    "lat": 34.00147,
    "lng": 136.20255,
    "radiusM": 300
   },
   {
    "nameInTerms": "賀田",
    "lat": 33.97165,
    "lng": 136.18974,
    "radiusM": 300
   },
   {
    "nameInTerms": "二木島",
    "lat": 33.93941,
    "lng": 136.18083,
    "radiusM": 300
   },
   {
    "nameInTerms": "新鹿",
    "lat": 33.92787,
    "lng": 136.14423,
    "radiusM": 300
   },
   {
    "nameInTerms": "波田須",
    "lat": 33.91012,
    "lng": 136.1381,
    "radiusM": 300
   },
   {
    "nameInTerms": "大泊",
    "lat": 33.90224,
    "lng": 136.11807,
    "radiusM": 300
   },
   {
    "nameInTerms": "熊野市",
    "lat": 33.88965,
    "lng": 136.09877,
    "radiusM": 300
   },
   {
    "nameInTerms": "有井",
    "lat": 33.87618,
    "lng": 136.0856,
    "radiusM": 300
   },
   {
    "nameInTerms": "神志山",
    "lat": 33.83977,
    "lng": 136.06235,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊市木",
    "lat": 33.82801,
    "lng": 136.05543,
    "radiusM": 300
   },
   {
    "nameInTerms": "阿田和",
    "lat": 33.80474,
    "lng": 136.04241,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊井田",
    "lat": 33.75996,
    "lng": 136.02396,
    "radiusM": 300
   },
   {
    "nameInTerms": "鵜殿",
    "lat": 33.73672,
    "lng": 136.01551,
    "radiusM": 300
   },
   {
    "nameInTerms": "新宮",
    "lat": 33.72433,
    "lng": 135.99444,
    "radiusM": 300
   }
  ]
 },
 "jrw_shingu_wakayamashi": {
  "note": "JR 紀勢線 新宮～和歌山市",
  "stations": [
   {
    "nameInTerms": "新宮",
    "lat": 33.72433,
    "lng": 135.99444,
    "radiusM": 300
   },
   {
    "nameInTerms": "三輪崎",
    "lat": 33.68953,
    "lng": 135.98494,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊佐野",
    "lat": 33.67984,
    "lng": 135.97048,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇久井",
    "lat": 33.66278,
    "lng": 135.97234,
    "radiusM": 300
   },
   {
    "nameInTerms": "那智",
    "lat": 33.64384,
    "lng": 135.93649,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊天満",
    "lat": 33.63707,
    "lng": 135.9344,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊勝浦",
    "lat": 33.62802,
    "lng": 135.94142,
    "radiusM": 300
   },
   {
    "nameInTerms": "湯川",
    "lat": 33.6096,
    "lng": 135.92514,
    "radiusM": 300
   },
   {
    "nameInTerms": "太地",
    "lat": 33.59138,
    "lng": 135.92755,
    "radiusM": 300
   },
   {
    "nameInTerms": "下里",
    "lat": 33.58212,
    "lng": 135.9221,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊浦神",
    "lat": 33.56048,
    "lng": 135.89403,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊田原",
    "lat": 33.53647,
    "lng": 135.86813,
    "radiusM": 300
   },
   {
    "nameInTerms": "古座",
    "lat": 33.51834,
    "lng": 135.82087,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊姫",
    "lat": 33.4973,
    "lng": 135.79627,
    "radiusM": 300
   },
   {
    "nameInTerms": "串本",
    "lat": 33.47549,
    "lng": 135.78161,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊有田",
    "lat": 33.49094,
    "lng": 135.73626,
    "radiusM": 300
   },
   {
    "nameInTerms": "田並",
    "lat": 33.48808,
    "lng": 135.71913,
    "radiusM": 300
   },
   {
    "nameInTerms": "田子",
    "lat": 33.4903,
    "lng": 135.67753,
    "radiusM": 300
   },
   {
    "nameInTerms": "和深",
    "lat": 33.50115,
    "lng": 135.65492,
    "radiusM": 300
   },
   {
    "nameInTerms": "江住",
    "lat": 33.50948,
    "lng": 135.60327,
    "radiusM": 300
   },
   {
    "nameInTerms": "見老津",
    "lat": 33.5156,
    "lng": 135.57559,
    "radiusM": 300
   },
   {
    "nameInTerms": "周参見",
    "lat": 33.54687,
    "lng": 135.49576,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊日置",
    "lat": 33.5849,
    "lng": 135.45805,
    "radiusM": 300
   },
   {
    "nameInTerms": "椿",
    "lat": 33.60991,
    "lng": 135.40387,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊富田",
    "lat": 33.6525,
    "lng": 135.39346,
    "radiusM": 300
   },
   {
    "nameInTerms": "白浜",
    "lat": 33.67625,
    "lng": 135.38745,
    "radiusM": 300
   },
   {
    "nameInTerms": "朝来",
    "lat": 33.69676,
    "lng": 135.4176,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊新庄",
    "lat": 33.72098,
    "lng": 135.40236,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊田辺",
    "lat": 33.7336,
    "lng": 135.38374,
    "radiusM": 300
   },
   {
    "nameInTerms": "芳養",
    "lat": 33.74724,
    "lng": 135.35536,
    "radiusM": 300
   },
   {
    "nameInTerms": "南部",
    "lat": 33.76754,
    "lng": 135.32437,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩代",
    "lat": 33.78041,
    "lng": 135.27957,
    "radiusM": 300
   },
   {
    "nameInTerms": "切目",
    "lat": 33.79678,
    "lng": 135.24104,
    "radiusM": 300
   },
   {
    "nameInTerms": "印南",
    "lat": 33.8186,
    "lng": 135.21985,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲原",
    "lat": 33.85275,
    "lng": 135.22969,
    "radiusM": 300
   },
   {
    "nameInTerms": "和佐",
    "lat": 33.89712,
    "lng": 135.20693,
    "radiusM": 300
   },
   {
    "nameInTerms": "道成寺",
    "lat": 33.91115,
    "lng": 135.17582,
    "radiusM": 300
   },
   {
    "nameInTerms": "御坊",
    "lat": 33.90774,
    "lng": 135.15873,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊内原",
    "lat": 33.92583,
    "lng": 135.14524,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊由良",
    "lat": 33.96898,
    "lng": 135.12825,
    "radiusM": 300
   },
   {
    "nameInTerms": "広川ビーチ",
    "lat": 34.01282,
    "lng": 135.16373,
    "radiusM": 300
   },
   {
    "nameInTerms": "湯浅",
    "lat": 34.03218,
    "lng": 135.18018,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤並",
    "lat": 34.05768,
    "lng": 135.19715,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊宮原",
    "lat": 34.07795,
    "lng": 135.16998,
    "radiusM": 300
   },
   {
    "nameInTerms": "箕島",
    "lat": 34.08609,
    "lng": 135.12404,
    "radiusM": 300
   },
   {
    "nameInTerms": "初島",
    "lat": 34.10001,
    "lng": 135.1156,
    "radiusM": 300
   },
   {
    "nameInTerms": "下津",
    "lat": 34.10889,
    "lng": 135.14573,
    "radiusM": 300
   },
   {
    "nameInTerms": "加茂郷",
    "lat": 34.12594,
    "lng": 135.16046,
    "radiusM": 300
   },
   {
    "nameInTerms": "冷水浦",
    "lat": 34.14198,
    "lng": 135.19349,
    "radiusM": 300
   },
   {
    "nameInTerms": "海南",
    "lat": 34.15456,
    "lng": 135.21445,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒江",
    "lat": 34.1709,
    "lng": 135.21007,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀三井寺",
    "lat": 34.18771,
    "lng": 135.18759,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮前",
    "lat": 34.21341,
    "lng": 135.18891,
    "radiusM": 300
   },
   {
    "nameInTerms": "和歌山",
    "lat": 34.23248,
    "lng": 135.19139,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀和",
    "lat": 34.24195,
    "lng": 135.18137,
    "radiusM": 300
   },
   {
    "nameInTerms": "和歌山市",
    "lat": 34.2366,
    "lng": 135.16691,
    "radiusM": 300
   }
  ]
 },
 "jrw_tennoji_wakayama": {
  "note": "JR 阪和線 天王寺～和歌山",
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
    "nameInTerms": "長滝",
    "lat": 34.38193,
    "lng": 135.32006,
    "radiusM": 300
   },
   {
    "nameInTerms": "新家",
    "lat": 34.37235,
    "lng": 135.29912,
    "radiusM": 300
   },
   {
    "nameInTerms": "和泉砂川",
    "lat": 34.36024,
    "lng": 135.28119,
    "radiusM": 300
   },
   {
    "nameInTerms": "和泉鳥取",
    "lat": 34.34247,
    "lng": 135.26321,
    "radiusM": 300
   },
   {
    "nameInTerms": "山中渓",
    "lat": 34.32554,
    "lng": 135.26968,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊",
    "lat": 34.26926,
    "lng": 135.24626,
    "radiusM": 300
   },
   {
    "nameInTerms": "六十谷",
    "lat": 34.26265,
    "lng": 135.20738,
    "radiusM": 300
   },
   {
    "nameInTerms": "紀伊中ノ島",
    "lat": 34.24285,
    "lng": 135.19019,
    "radiusM": 300
   },
   {
    "nameInTerms": "和歌山",
    "lat": 34.23248,
    "lng": 135.19139,
    "radiusM": 300
   }
  ]
 },
 "jrw_otori_higashihagoromo": {
  "note": "JR 阪和線 鳳～東羽衣",
  "stations": [
   {
    "nameInTerms": "鳳",
    "lat": 34.5319,
    "lng": 135.45877,
    "radiusM": 300
   },
   {
    "nameInTerms": "東羽衣",
    "lat": 34.535,
    "lng": 135.4428,
    "radiusM": 300
   }
  ]
 },
 "jrc_taki_toba": {
  "note": "JR 參宮線 多氣～鳥羽",
  "stations": [
   {
    "nameInTerms": "多気",
    "lat": 34.51591,
    "lng": 136.57311,
    "radiusM": 300
   },
   {
    "nameInTerms": "外城田",
    "lat": 34.49766,
    "lng": 136.59666,
    "radiusM": 300
   },
   {
    "nameInTerms": "田丸",
    "lat": 34.48845,
    "lng": 136.63401,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮川",
    "lat": 34.50307,
    "lng": 136.67189,
    "radiusM": 300
   },
   {
    "nameInTerms": "山田上口",
    "lat": 34.49583,
    "lng": 136.69426,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊勢市",
    "lat": 34.49133,
    "lng": 136.70966,
    "radiusM": 300
   },
   {
    "nameInTerms": "五十鈴ヶ丘",
    "lat": 34.49588,
    "lng": 136.73984,
    "radiusM": 300
   },
   {
    "nameInTerms": "二見浦",
    "lat": 34.50368,
    "lng": 136.77774,
    "radiusM": 300
   },
   {
    "nameInTerms": "松下",
    "lat": 34.49615,
    "lng": 136.79924,
    "radiusM": 300
   },
   {
    "nameInTerms": "鳥羽",
    "lat": 34.48707,
    "lng": 136.84152,
    "radiusM": 300
   }
  ]
 },
 "jrw_kizu_kyobashi": {
  "note": "JR 片町線 木津～京橋",
  "stations": [
   {
    "nameInTerms": "木津",
    "lat": 34.7356,
    "lng": 135.82477,
    "radiusM": 300
   },
   {
    "nameInTerms": "西木津",
    "lat": 34.73813,
    "lng": 135.80245,
    "radiusM": 300
   },
   {
    "nameInTerms": "祝園",
    "lat": 34.76019,
    "lng": 135.79202,
    "radiusM": 300
   },
   {
    "nameInTerms": "下狛",
    "lat": 34.78057,
    "lng": 135.78856,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR三山木",
    "lat": 34.79847,
    "lng": 135.7845,
    "radiusM": 300
   },
   {
    "nameInTerms": "同志社前",
    "lat": 34.80556,
    "lng": 135.77843,
    "radiusM": 300
   },
   {
    "nameInTerms": "京田辺",
    "lat": 34.82171,
    "lng": 135.76836,
    "radiusM": 300
   },
   {
    "nameInTerms": "大住",
    "lat": 34.8308,
    "lng": 135.7499,
    "radiusM": 300
   },
   {
    "nameInTerms": "松井山手",
    "lat": 34.83319,
    "lng": 135.72757,
    "radiusM": 300
   },
   {
    "nameInTerms": "長尾",
    "lat": 34.82595,
    "lng": 135.71303,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤阪",
    "lat": 34.81444,
    "lng": 135.70275,
    "radiusM": 300
   },
   {
    "nameInTerms": "津田",
    "lat": 34.80141,
    "lng": 135.69797,
    "radiusM": 300
   },
   {
    "nameInTerms": "河内磐船",
    "lat": 34.77652,
    "lng": 135.68465,
    "radiusM": 300
   },
   {
    "nameInTerms": "星田",
    "lat": 34.76735,
    "lng": 135.66345,
    "radiusM": 300
   },
   {
    "nameInTerms": "寝屋川公園",
    "lat": 34.7555,
    "lng": 135.65335,
    "radiusM": 300
   },
   {
    "nameInTerms": "忍ヶ丘",
    "lat": 34.74564,
    "lng": 135.64515,
    "radiusM": 300
   },
   {
    "nameInTerms": "四条畷",
    "lat": 34.7304,
    "lng": 135.63925,
    "radiusM": 300
   },
   {
    "nameInTerms": "野崎",
    "lat": 34.71846,
    "lng": 135.63702,
    "radiusM": 300
   },
   {
    "nameInTerms": "住道",
    "lat": 34.70628,
    "lng": 135.62144,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴻池新田",
    "lat": 34.69886,
    "lng": 135.59764,
    "radiusM": 300
   },
   {
    "nameInTerms": "徳庵",
    "lat": 34.69249,
    "lng": 135.58142,
    "radiusM": 300
   },
   {
    "nameInTerms": "放出",
    "lat": 34.688,
    "lng": 135.56314,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴫野",
    "lat": 34.69274,
    "lng": 135.54509,
    "radiusM": 300
   },
   {
    "nameInTerms": "京橋",
    "lat": 34.69602,
    "lng": 135.53409,
    "radiusM": 300
   }
  ]
 },
 "jrw_kyuhoji_shinosaka": {
  "note": "JR 大阪東線 久寶寺～新大阪",
  "stations": [
   {
    "nameInTerms": "久宝寺",
    "lat": 34.62233,
    "lng": 135.58443,
    "radiusM": 300
   },
   {
    "nameInTerms": "新加美",
    "lat": 34.62724,
    "lng": 135.56813,
    "radiusM": 300
   },
   {
    "nameInTerms": "衣摺加美北",
    "lat": 34.63843,
    "lng": 135.56712,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR長瀬",
    "lat": 34.64996,
    "lng": 135.57034,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR俊徳道",
    "lat": 34.65865,
    "lng": 135.57247,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR河内永和",
    "lat": 34.66433,
    "lng": 135.57232,
    "radiusM": 300
   },
   {
    "nameInTerms": "高井田中央",
    "lat": 34.67883,
    "lng": 135.5724,
    "radiusM": 300
   },
   {
    "nameInTerms": "放出",
    "lat": 34.688,
    "lng": 135.56314,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴫野",
    "lat": 34.69274,
    "lng": 135.54509,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR野江",
    "lat": 34.70684,
    "lng": 135.54139,
    "radiusM": 300
   },
   {
    "nameInTerms": "城北公園通",
    "lat": 34.7237,
    "lng": 135.5306,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR淡路",
    "lat": 34.7408,
    "lng": 135.51981,
    "radiusM": 300
   },
   {
    "nameInTerms": "南吹田",
    "lat": 34.74943,
    "lng": 135.51129,
    "radiusM": 300
   },
   {
    "nameInTerms": "新大阪",
    "lat": 34.73404,
    "lng": 135.50151,
    "radiusM": 300
   }
  ]
 },
 "ise_kawarada_tsu": {
  "note": "伊勢鐵道 河原田～津",
  "stations": [
   {
    "nameInTerms": "河原田",
    "lat": 34.91124,
    "lng": 136.59928,
    "radiusM": 300
   },
   {
    "nameInTerms": "鈴鹿",
    "lat": 34.87847,
    "lng": 136.5888,
    "radiusM": 300
   },
   {
    "nameInTerms": "玉垣",
    "lat": 34.85514,
    "lng": 136.57003,
    "radiusM": 300
   },
   {
    "nameInTerms": "鈴鹿サーキット稲生",
    "lat": 34.8411,
    "lng": 136.55522,
    "radiusM": 300
   },
   {
    "nameInTerms": "徳田",
    "lat": 34.82614,
    "lng": 136.54399,
    "radiusM": 300
   },
   {
    "nameInTerms": "中瀬古",
    "lat": 34.81215,
    "lng": 136.54305,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊勢上野",
    "lat": 34.80034,
    "lng": 136.54248,
    "radiusM": 300
   },
   {
    "nameInTerms": "河芸",
    "lat": 34.78099,
    "lng": 136.53099,
    "radiusM": 300
   },
   {
    "nameInTerms": "東一身田",
    "lat": 34.75874,
    "lng": 136.5121,
    "radiusM": 300
   },
   {
    "nameInTerms": "津",
    "lat": 34.7344,
    "lng": 136.51072,
    "radiusM": 300
   }
  ]
 },
 "wakayama_kishi": {
  "note": "和歌山電鐵 和歌山～貴志",
  "stations": [
   {
    "nameInTerms": "和歌山",
    "lat": 34.23231,
    "lng": 135.19187,
    "radiusM": 300
   },
   {
    "nameInTerms": "田中口",
    "lat": 34.22722,
    "lng": 135.19294,
    "radiusM": 300
   },
   {
    "nameInTerms": "日前宮",
    "lat": 34.22642,
    "lng": 135.20186,
    "radiusM": 300
   },
   {
    "nameInTerms": "神前",
    "lat": 34.21299,
    "lng": 135.2051,
    "radiusM": 300
   },
   {
    "nameInTerms": "竈山",
    "lat": 34.20723,
    "lng": 135.20723,
    "radiusM": 300
   },
   {
    "nameInTerms": "交通センター前",
    "lat": 34.20388,
    "lng": 135.21837,
    "radiusM": 300
   },
   {
    "nameInTerms": "岡崎前",
    "lat": 34.20347,
    "lng": 135.2251,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉礼",
    "lat": 34.20332,
    "lng": 135.23594,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊太祈曽",
    "lat": 34.20412,
    "lng": 135.25173,
    "radiusM": 300
   },
   {
    "nameInTerms": "山東",
    "lat": 34.20576,
    "lng": 135.26218,
    "radiusM": 300
   },
   {
    "nameInTerms": "大池遊園",
    "lat": 34.20463,
    "lng": 135.28532,
    "radiusM": 300
   },
   {
    "nameInTerms": "西山口",
    "lat": 34.20956,
    "lng": 135.29093,
    "radiusM": 300
   },
   {
    "nameInTerms": "甘露寺前",
    "lat": 34.2133,
    "lng": 135.30137,
    "radiusM": 300
   },
   {
    "nameInTerms": "貴志",
    "lat": 34.2094,
    "lng": 135.31185,
    "radiusM": 300
   }
  ]
 },
 "izukyu_all": {
  "note": "伊豆急行 全線",
  "stations": [
   {
    "nameInTerms": "伊東",
    "lat": 34.97483,
    "lng": 139.09211,
    "radiusM": 300
   },
   {
    "nameInTerms": "南伊東",
    "lat": 34.95776,
    "lng": 139.08803,
    "radiusM": 300
   },
   {
    "nameInTerms": "川奈",
    "lat": 34.95088,
    "lng": 139.12484,
    "radiusM": 300
   },
   {
    "nameInTerms": "富戸",
    "lat": 34.91004,
    "lng": 139.13169,
    "radiusM": 300
   },
   {
    "nameInTerms": "城ヶ崎海岸",
    "lat": 34.89012,
    "lng": 139.12188,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆高原",
    "lat": 34.87746,
    "lng": 139.10818,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆大川",
    "lat": 34.84335,
    "lng": 139.07407,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆北川",
    "lat": 34.82728,
    "lng": 139.07572,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆熱川",
    "lat": 34.81708,
    "lng": 139.06929,
    "radiusM": 300
   },
   {
    "nameInTerms": "片瀬白田",
    "lat": 34.80185,
    "lng": 139.06122,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆稲取",
    "lat": 34.77455,
    "lng": 139.03737,
    "radiusM": 300
   },
   {
    "nameInTerms": "今井浜海岸",
    "lat": 34.75371,
    "lng": 139.00467,
    "radiusM": 300
   },
   {
    "nameInTerms": "河津",
    "lat": 34.74744,
    "lng": 138.99591,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲梓",
    "lat": 34.72206,
    "lng": 138.9494,
    "radiusM": 300
   },
   {
    "nameInTerms": "蓮台寺",
    "lat": 34.69947,
    "lng": 138.94129,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆急下田",
    "lat": 34.67969,
    "lng": 138.94429,
    "radiusM": 300
   }
  ]
 },
 "joshin_all": {
  "note": "上信電鐵 全線",
  "stations": [
   {
    "nameInTerms": "高崎",
    "lat": 36.3199,
    "lng": 139.01226,
    "radiusM": 300
   },
   {
    "nameInTerms": "南高崎",
    "lat": 36.31242,
    "lng": 139.01236,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐野のわたし",
    "lat": 36.30252,
    "lng": 139.01829,
    "radiusM": 300
   },
   {
    "nameInTerms": "根小屋",
    "lat": 36.29115,
    "lng": 139.01906,
    "radiusM": 300
   },
   {
    "nameInTerms": "高崎商科大学前",
    "lat": 36.28446,
    "lng": 139.02938,
    "radiusM": 300
   },
   {
    "nameInTerms": "山名",
    "lat": 36.2777,
    "lng": 139.0381,
    "radiusM": 300
   },
   {
    "nameInTerms": "西山名",
    "lat": 36.27082,
    "lng": 139.03207,
    "radiusM": 300
   },
   {
    "nameInTerms": "馬庭",
    "lat": 36.26147,
    "lng": 139.00964,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉井",
    "lat": 36.25609,
    "lng": 138.98437,
    "radiusM": 300
   },
   {
    "nameInTerms": "西吉井",
    "lat": 36.25578,
    "lng": 138.96587,
    "radiusM": 300
   },
   {
    "nameInTerms": "上州新屋",
    "lat": 36.25603,
    "lng": 138.95182,
    "radiusM": 300
   },
   {
    "nameInTerms": "上州福島",
    "lat": 36.25641,
    "lng": 138.92948,
    "radiusM": 300
   },
   {
    "nameInTerms": "東富岡",
    "lat": 36.26082,
    "lng": 138.90168,
    "radiusM": 300
   },
   {
    "nameInTerms": "上州富岡",
    "lat": 36.26051,
    "lng": 138.89193,
    "radiusM": 300
   },
   {
    "nameInTerms": "西富岡",
    "lat": 36.26016,
    "lng": 138.88278,
    "radiusM": 300
   },
   {
    "nameInTerms": "上州七日市",
    "lat": 36.25863,
    "lng": 138.87456,
    "radiusM": 300
   },
   {
    "nameInTerms": "上州一ノ宮",
    "lat": 36.25309,
    "lng": 138.86405,
    "radiusM": 300
   },
   {
    "nameInTerms": "神農原",
    "lat": 36.24259,
    "lng": 138.84384,
    "radiusM": 300
   },
   {
    "nameInTerms": "南蛇井",
    "lat": 36.23817,
    "lng": 138.81388,
    "radiusM": 300
   },
   {
    "nameInTerms": "千平",
    "lat": 36.23002,
    "lng": 138.79854,
    "radiusM": 300
   },
   {
    "nameInTerms": "下仁田",
    "lat": 36.2105,
    "lng": 138.78668,
    "radiusM": 300
   }
  ]
 },
 "monorail_all": {
  "note": "東京單軌電車 全線",
  "stations": [
   {
    "nameInTerms": "モノレール浜松町",
    "lat": 35.65575,
    "lng": 139.75667,
    "radiusM": 300
   },
   {
    "nameInTerms": "天王洲アイル",
    "lat": 35.62287,
    "lng": 139.7509,
    "radiusM": 300
   },
   {
    "nameInTerms": "大井競馬場前",
    "lat": 35.59503,
    "lng": 139.7472,
    "radiusM": 300
   },
   {
    "nameInTerms": "流通センター",
    "lat": 35.58145,
    "lng": 139.74919,
    "radiusM": 300
   },
   {
    "nameInTerms": "昭和島",
    "lat": 35.57062,
    "lng": 139.74991,
    "radiusM": 300
   },
   {
    "nameInTerms": "整備場",
    "lat": 35.5551,
    "lng": 139.75336,
    "radiusM": 300
   },
   {
    "nameInTerms": "天空橋",
    "lat": 35.54836,
    "lng": 139.7546,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽田空港第3ターミナル",
    "lat": 35.54391,
    "lng": 139.7686,
    "radiusM": 300
   },
   {
    "nameInTerms": "新整備場",
    "lat": 35.54282,
    "lng": 139.78682,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽田空港第1ターミナル",
    "lat": 35.54909,
    "lng": 139.78465,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽田空港第2ターミナル",
    "lat": 35.5508,
    "lng": 139.7882,
    "radiusM": 300
   }
  ]
 },
 "aoimori_all": {
  "note": "青森鐵道 全線",
  "stations": [
   {
    "nameInTerms": "目時",
    "lat": 40.35205,
    "lng": 141.28958,
    "radiusM": 300
   },
   {
    "nameInTerms": "三戸",
    "lat": 40.39574,
    "lng": 141.27316,
    "radiusM": 300
   },
   {
    "nameInTerms": "諏訪ノ平",
    "lat": 40.41493,
    "lng": 141.30463,
    "radiusM": 300
   },
   {
    "nameInTerms": "剣吉",
    "lat": 40.44897,
    "lng": 141.34673,
    "radiusM": 300
   },
   {
    "nameInTerms": "苫米地",
    "lat": 40.46692,
    "lng": 141.37499,
    "radiusM": 300
   },
   {
    "nameInTerms": "北高岩",
    "lat": 40.47532,
    "lng": 141.40577,
    "radiusM": 300
   },
   {
    "nameInTerms": "八戸",
    "lat": 40.50919,
    "lng": 141.43141,
    "radiusM": 300
   },
   {
    "nameInTerms": "陸奥市川",
    "lat": 40.56305,
    "lng": 141.43906,
    "radiusM": 300
   },
   {
    "nameInTerms": "下田",
    "lat": 40.59197,
    "lng": 141.40774,
    "radiusM": 300
   },
   {
    "nameInTerms": "向山",
    "lat": 40.63023,
    "lng": 141.37025,
    "radiusM": 300
   },
   {
    "nameInTerms": "三沢",
    "lat": 40.66985,
    "lng": 141.35362,
    "radiusM": 300
   },
   {
    "nameInTerms": "小川原",
    "lat": 40.70979,
    "lng": 141.29995,
    "radiusM": 300
   },
   {
    "nameInTerms": "上北町",
    "lat": 40.73323,
    "lng": 141.26449,
    "radiusM": 300
   },
   {
    "nameInTerms": "乙供",
    "lat": 40.78011,
    "lng": 141.21321,
    "radiusM": 300
   },
   {
    "nameInTerms": "千曳",
    "lat": 40.80451,
    "lng": 141.15303,
    "radiusM": 300
   },
   {
    "nameInTerms": "野辺地",
    "lat": 40.85513,
    "lng": 141.11964,
    "radiusM": 300
   },
   {
    "nameInTerms": "狩場沢",
    "lat": 40.90046,
    "lng": 141.0712,
    "radiusM": 300
   },
   {
    "nameInTerms": "清水川",
    "lat": 40.9217,
    "lng": 141.0248,
    "radiusM": 300
   },
   {
    "nameInTerms": "小湊",
    "lat": 40.92965,
    "lng": 140.95405,
    "radiusM": 300
   },
   {
    "nameInTerms": "西平内",
    "lat": 40.91815,
    "lng": 140.91311,
    "radiusM": 300
   },
   {
    "nameInTerms": "浅虫温泉",
    "lat": 40.89141,
    "lng": 140.86248,
    "radiusM": 300
   },
   {
    "nameInTerms": "野内",
    "lat": 40.84608,
    "lng": 140.8169,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢田前",
    "lat": 40.83378,
    "lng": 140.80711,
    "radiusM": 300
   },
   {
    "nameInTerms": "小柳",
    "lat": 40.81794,
    "lng": 140.7977,
    "radiusM": 300
   },
   {
    "nameInTerms": "東青森",
    "lat": 40.81052,
    "lng": 140.78337,
    "radiusM": 300
   },
   {
    "nameInTerms": "筒井",
    "lat": 40.80572,
    "lng": 140.76946,
    "radiusM": 300
   },
   {
    "nameInTerms": "青森",
    "lat": 40.83032,
    "lng": 140.73465,
    "radiusM": 300
   }
  ]
 },
 "igr_all": {
  "note": "IGR 岩手銀河鐵道 全線",
  "stations": [
   {
    "nameInTerms": "盛岡",
    "lat": 39.70119,
    "lng": 141.13637,
    "radiusM": 300
   },
   {
    "nameInTerms": "青山",
    "lat": 39.72469,
    "lng": 141.11832,
    "radiusM": 300
   },
   {
    "nameInTerms": "厨川",
    "lat": 39.74408,
    "lng": 141.12886,
    "radiusM": 300
   },
   {
    "nameInTerms": "巣子",
    "lat": 39.78351,
    "lng": 141.14872,
    "radiusM": 300
   },
   {
    "nameInTerms": "滝沢",
    "lat": 39.799,
    "lng": 141.14955,
    "radiusM": 300
   },
   {
    "nameInTerms": "渋民",
    "lat": 39.83474,
    "lng": 141.15423,
    "radiusM": 300
   },
   {
    "nameInTerms": "好摩",
    "lat": 39.87416,
    "lng": 141.17368,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩手川口",
    "lat": 39.91924,
    "lng": 141.19937,
    "radiusM": 300
   },
   {
    "nameInTerms": "いわて沼宮内",
    "lat": 39.96059,
    "lng": 141.21708,
    "radiusM": 300
   },
   {
    "nameInTerms": "御堂",
    "lat": 40.00436,
    "lng": 141.23705,
    "radiusM": 300
   },
   {
    "nameInTerms": "奥中山高原",
    "lat": 40.06616,
    "lng": 141.2285,
    "radiusM": 300
   },
   {
    "nameInTerms": "小繋",
    "lat": 40.1231,
    "lng": 141.26042,
    "radiusM": 300
   },
   {
    "nameInTerms": "小鳥谷",
    "lat": 40.17109,
    "lng": 141.30774,
    "radiusM": 300
   },
   {
    "nameInTerms": "一戸",
    "lat": 40.21011,
    "lng": 141.29742,
    "radiusM": 300
   },
   {
    "nameInTerms": "二戸",
    "lat": 40.25983,
    "lng": 141.28598,
    "radiusM": 300
   },
   {
    "nameInTerms": "斗米",
    "lat": 40.2855,
    "lng": 141.29093,
    "radiusM": 300
   },
   {
    "nameInTerms": "金田一温泉",
    "lat": 40.32307,
    "lng": 141.30384,
    "radiusM": 300
   },
   {
    "nameInTerms": "目時",
    "lat": 40.35205,
    "lng": 141.28958,
    "radiusM": 300
   }
  ]
 },
 "sendai_airport": {
  "note": "仙台機場線 全線",
  "stations": [
   {
    "nameInTerms": "名取",
    "lat": 38.1731,
    "lng": 140.88275,
    "radiusM": 300
   },
   {
    "nameInTerms": "杜せきのした",
    "lat": 38.16537,
    "lng": 140.89596,
    "radiusM": 300
   },
   {
    "nameInTerms": "美田園",
    "lat": 38.15969,
    "lng": 140.91744,
    "radiusM": 300
   },
   {
    "nameInTerms": "仙台空港",
    "lat": 38.13728,
    "lng": 140.92976,
    "radiusM": 300
   }
  ]
 },
 "saitama_omiya_museum": {
  "note": "埼玉新都市交通 大宮～鐵道博物館",
  "stations": [
   {
    "nameInTerms": "大宮",
    "lat": 35.9078,
    "lng": 139.62225,
    "radiusM": 300
   },
   {
    "nameInTerms": "鉄道博物館",
    "lat": 35.92027,
    "lng": 139.61783,
    "radiusM": 300
   }
  ]
 }
};
