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
 "osk_hankyu_kanzakigawa": {
  "note": "阪急神戶線 大阪梅田～神崎川（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "大阪梅田",
    "lat": 34.70556,
    "lng": 135.49821,
    "radiusM": 300
   },
   {
    "nameInTerms": "中津",
    "lat": 34.70987,
    "lng": 135.49253,
    "radiusM": 300
   },
   {
    "nameInTerms": "十三",
    "lat": 34.72025,
    "lng": 135.4821,
    "radiusM": 300
   },
   {
    "nameInTerms": "神崎川",
    "lat": 34.73198,
    "lng": 135.47313,
    "radiusM": 300
   }
  ]
 },
 "osk_hankyu_mikuni": {
  "note": "阪急寶塚線 大阪梅田～三國（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "大阪梅田",
    "lat": 34.70562,
    "lng": 135.49858,
    "radiusM": 300
   },
   {
    "nameInTerms": "中津",
    "lat": 34.71,
    "lng": 135.49257,
    "radiusM": 300
   },
   {
    "nameInTerms": "十三",
    "lat": 34.72075,
    "lng": 135.4824,
    "radiusM": 300
   },
   {
    "nameInTerms": "三国",
    "lat": 34.73747,
    "lng": 135.48296,
    "radiusM": 300
   }
  ]
 },
 "osk_hankyu_aikawa": {
  "note": "阪急京都線 十三～相川（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "十三",
    "lat": 34.72075,
    "lng": 135.4824,
    "radiusM": 300
   },
   {
    "nameInTerms": "南方",
    "lat": 34.72571,
    "lng": 135.4993,
    "radiusM": 300
   },
   {
    "nameInTerms": "崇禅寺",
    "lat": 34.73101,
    "lng": 135.51017,
    "radiusM": 300
   },
   {
    "nameInTerms": "淡路",
    "lat": 34.73938,
    "lng": 135.51698,
    "radiusM": 300
   },
   {
    "nameInTerms": "上新庄",
    "lat": 34.75007,
    "lng": 135.53301,
    "radiusM": 300
   },
   {
    "nameInTerms": "相川",
    "lat": 34.75758,
    "lng": 135.53364,
    "radiusM": 300
   }
  ]
 },
 "osk_hankyu_senri": {
  "note": "阪急千里線 天神橋筋六丁目～下新庄（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "天神橋筋六丁目",
    "lat": 34.70986,
    "lng": 135.51075,
    "radiusM": 300
   },
   {
    "nameInTerms": "柴島",
    "lat": 34.72867,
    "lng": 135.51167,
    "radiusM": 300
   },
   {
    "nameInTerms": "淡路",
    "lat": 34.73938,
    "lng": 135.51698,
    "radiusM": 300
   },
   {
    "nameInTerms": "下新庄",
    "lat": 34.74641,
    "lng": 135.5199,
    "radiusM": 300
   }
  ]
 },
 "osk_hanshin_main": {
  "note": "阪神本線 大阪梅田～尼崎（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "大阪梅田",
    "lat": 34.70152,
    "lng": 135.49728,
    "radiusM": 300
   },
   {
    "nameInTerms": "福島",
    "lat": 34.69607,
    "lng": 135.48827,
    "radiusM": 300
   },
   {
    "nameInTerms": "野田",
    "lat": 34.6944,
    "lng": 135.47606,
    "radiusM": 300
   },
   {
    "nameInTerms": "淀川",
    "lat": 34.6962,
    "lng": 135.4652,
    "radiusM": 300
   },
   {
    "nameInTerms": "姫島",
    "lat": 34.70435,
    "lng": 135.45819,
    "radiusM": 300
   },
   {
    "nameInTerms": "千船",
    "lat": 34.71225,
    "lng": 135.44535,
    "radiusM": 300
   },
   {
    "nameInTerms": "杭瀬",
    "lat": 34.71831,
    "lng": 135.43868,
    "radiusM": 300
   },
   {
    "nameInTerms": "大物",
    "lat": 34.71665,
    "lng": 135.42601,
    "radiusM": 300
   },
   {
    "nameInTerms": "尼崎",
    "lat": 34.71851,
    "lng": 135.41732,
    "radiusM": 300
   }
  ]
 },
 "osk_hanshin_namba": {
  "note": "阪神難波線 大阪難波～尼崎（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "大阪難波",
    "lat": 34.66705,
    "lng": 135.4991,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜川",
    "lat": 34.66842,
    "lng": 135.48652,
    "radiusM": 300
   },
   {
    "nameInTerms": "ドーム前",
    "lat": 34.67031,
    "lng": 135.47875,
    "radiusM": 300
   },
   {
    "nameInTerms": "九条",
    "lat": 34.67346,
    "lng": 135.47446,
    "radiusM": 300
   },
   {
    "nameInTerms": "西九条",
    "lat": 34.6824,
    "lng": 135.46583,
    "radiusM": 300
   },
   {
    "nameInTerms": "千鳥橋",
    "lat": 34.68538,
    "lng": 135.45776,
    "radiusM": 300
   },
   {
    "nameInTerms": "伝法",
    "lat": 34.68927,
    "lng": 135.45161,
    "radiusM": 300
   },
   {
    "nameInTerms": "福",
    "lat": 34.69983,
    "lng": 135.44273,
    "radiusM": 300
   },
   {
    "nameInTerms": "出来島",
    "lat": 34.70727,
    "lng": 135.43685,
    "radiusM": 300
   },
   {
    "nameInTerms": "大物",
    "lat": 34.71644,
    "lng": 135.42591,
    "radiusM": 300
   },
   {
    "nameInTerms": "尼崎",
    "lat": 34.71851,
    "lng": 135.41732,
    "radiusM": 300
   }
  ]
 },
 "osk_keihan_main": {
  "note": "京阪本線 淀屋橋～千林（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "淀屋橋",
    "lat": 34.69227,
    "lng": 135.50272,
    "radiusM": 300
   },
   {
    "nameInTerms": "北浜",
    "lat": 34.6915,
    "lng": 135.50759,
    "radiusM": 300
   },
   {
    "nameInTerms": "天満橋",
    "lat": 34.69039,
    "lng": 135.5163,
    "radiusM": 300
   },
   {
    "nameInTerms": "京橋",
    "lat": 34.69702,
    "lng": 135.53242,
    "radiusM": 300
   },
   {
    "nameInTerms": "野江",
    "lat": 34.7073,
    "lng": 135.54334,
    "radiusM": 300
   },
   {
    "nameInTerms": "関目",
    "lat": 34.71263,
    "lng": 135.54699,
    "radiusM": 300
   },
   {
    "nameInTerms": "森小路",
    "lat": 34.71945,
    "lng": 135.55168,
    "radiusM": 300
   },
   {
    "nameInTerms": "千林",
    "lat": 34.72405,
    "lng": 135.55482,
    "radiusM": 300
   }
  ]
 },
 "osk_kintetsu_imazato": {
  "note": "近鐵難波線、大阪線 大阪難波～今里（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "大阪難波",
    "lat": 34.66705,
    "lng": 135.4991,
    "radiusM": 300
   },
   {
    "nameInTerms": "近鉄日本橋",
    "lat": 34.66683,
    "lng": 135.50623,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪上本町",
    "lat": 34.66609,
    "lng": 135.51949,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴橋",
    "lat": 34.66522,
    "lng": 135.53121,
    "radiusM": 300
   },
   {
    "nameInTerms": "今里",
    "lat": 34.66472,
    "lng": 135.54991,
    "radiusM": 300
   }
  ]
 },
 "osk_kintetsu_yata": {
  "note": "近鐵南大阪線 大阪阿部野橋～矢田（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "大阪阿部野橋",
    "lat": 34.64563,
    "lng": 135.51451,
    "radiusM": 300
   },
   {
    "nameInTerms": "河堀口",
    "lat": 34.64103,
    "lng": 135.52425,
    "radiusM": 300
   },
   {
    "nameInTerms": "北田辺",
    "lat": 34.63203,
    "lng": 135.52894,
    "radiusM": 300
   },
   {
    "nameInTerms": "今川",
    "lat": 34.62631,
    "lng": 135.53109,
    "radiusM": 300
   },
   {
    "nameInTerms": "針中野",
    "lat": 34.61704,
    "lng": 135.53305,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢田",
    "lat": 34.6059,
    "lng": 135.53296,
    "radiusM": 300
   }
  ]
 },
 "osk_nankai_sakai": {
  "note": "南海本線 難波～堺（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "難波",
    "lat": 34.66299,
    "lng": 135.50235,
    "radiusM": 300
   },
   {
    "nameInTerms": "今宮戎",
    "lat": 34.65486,
    "lng": 135.50151,
    "radiusM": 300
   },
   {
    "nameInTerms": "新今宮",
    "lat": 34.65057,
    "lng": 135.50037,
    "radiusM": 300
   },
   {
    "nameInTerms": "萩ノ茶屋",
    "lat": 34.64559,
    "lng": 135.49905,
    "radiusM": 300
   },
   {
    "nameInTerms": "天下茶屋",
    "lat": 34.63712,
    "lng": 135.49666,
    "radiusM": 300
   },
   {
    "nameInTerms": "岸里玉出",
    "lat": 34.62838,
    "lng": 135.49515,
    "radiusM": 300
   },
   {
    "nameInTerms": "粉浜",
    "lat": 34.61809,
    "lng": 135.49168,
    "radiusM": 300
   },
   {
    "nameInTerms": "住吉大社",
    "lat": 34.61257,
    "lng": 135.49019,
    "radiusM": 300
   },
   {
    "nameInTerms": "住ノ江",
    "lat": 34.60528,
    "lng": 135.48702,
    "radiusM": 300
   },
   {
    "nameInTerms": "七道",
    "lat": 34.59219,
    "lng": 135.48051,
    "radiusM": 300
   },
   {
    "nameInTerms": "堺",
    "lat": 34.58181,
    "lng": 135.46866,
    "radiusM": 300
   }
  ]
 },
 "osk_nankai_nakamozu": {
  "note": "南海高野線 難波～中百舌鳥（大阪周遊卡官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "難波",
    "lat": 34.66299,
    "lng": 135.50235,
    "radiusM": 300
   },
   {
    "nameInTerms": "今宮戎",
    "lat": 34.65486,
    "lng": 135.50151,
    "radiusM": 300
   },
   {
    "nameInTerms": "新今宮",
    "lat": 34.65057,
    "lng": 135.50037,
    "radiusM": 300
   },
   {
    "nameInTerms": "萩ノ茶屋",
    "lat": 34.64559,
    "lng": 135.49905,
    "radiusM": 300
   },
   {
    "nameInTerms": "天下茶屋",
    "lat": 34.63712,
    "lng": 135.49666,
    "radiusM": 300
   },
   {
    "nameInTerms": "岸里玉出",
    "lat": 34.62838,
    "lng": 135.49515,
    "radiusM": 300
   },
   {
    "nameInTerms": "帝塚山",
    "lat": 34.62195,
    "lng": 135.49835,
    "radiusM": 300
   },
   {
    "nameInTerms": "住吉東",
    "lat": 34.61337,
    "lng": 135.49758,
    "radiusM": 300
   },
   {
    "nameInTerms": "沢ノ町",
    "lat": 34.60632,
    "lng": 135.49687,
    "radiusM": 300
   },
   {
    "nameInTerms": "我孫子前",
    "lat": 34.60002,
    "lng": 135.49691,
    "radiusM": 300
   },
   {
    "nameInTerms": "浅香山",
    "lat": 34.58965,
    "lng": 135.4911,
    "radiusM": 300
   },
   {
    "nameInTerms": "堺東",
    "lat": 34.57586,
    "lng": 135.48503,
    "radiusM": 300
   },
   {
    "nameInTerms": "三国ヶ丘",
    "lat": 34.56538,
    "lng": 135.4925,
    "radiusM": 300
   },
   {
    "nameInTerms": "百舌鳥八幡",
    "lat": 34.56078,
    "lng": 135.49833,
    "radiusM": 300
   },
   {
    "nameInTerms": "中百舌鳥",
    "lat": 34.55624,
    "lng": 135.50428,
    "radiusM": 300
   }
  ]
 },
 "ok3_hankyu_kyoto": {
  "note": "阪急京都線 大阪梅田～京都河原町",
  "stations": [
   {
    "nameInTerms": "京都河原町",
    "lat": 35.00378,
    "lng": 135.76868,
    "radiusM": 300
   },
   {
    "nameInTerms": "烏丸",
    "lat": 35.0037,
    "lng": 135.76038,
    "radiusM": 300
   },
   {
    "nameInTerms": "大宮",
    "lat": 35.00365,
    "lng": 135.74957,
    "radiusM": 300
   },
   {
    "nameInTerms": "西院",
    "lat": 35.00357,
    "lng": 135.73197,
    "radiusM": 300
   },
   {
    "nameInTerms": "西京極",
    "lat": 34.99249,
    "lng": 135.71842,
    "radiusM": 300
   },
   {
    "nameInTerms": "桂",
    "lat": 34.9789,
    "lng": 135.70325,
    "radiusM": 300
   },
   {
    "nameInTerms": "洛西口",
    "lat": 34.96362,
    "lng": 135.70314,
    "radiusM": 300
   },
   {
    "nameInTerms": "東向日",
    "lat": 34.95391,
    "lng": 135.70466,
    "radiusM": 300
   },
   {
    "nameInTerms": "西向日",
    "lat": 34.93994,
    "lng": 135.70272,
    "radiusM": 300
   },
   {
    "nameInTerms": "長岡天神",
    "lat": 34.92488,
    "lng": 135.69246,
    "radiusM": 300
   },
   {
    "nameInTerms": "西山天王山",
    "lat": 34.91289,
    "lng": 135.68855,
    "radiusM": 300
   },
   {
    "nameInTerms": "大山崎",
    "lat": 34.89154,
    "lng": 135.68161,
    "radiusM": 300
   },
   {
    "nameInTerms": "水無瀬",
    "lat": 34.87781,
    "lng": 135.66777,
    "radiusM": 300
   },
   {
    "nameInTerms": "上牧",
    "lat": 34.87203,
    "lng": 135.6617,
    "radiusM": 300
   },
   {
    "nameInTerms": "高槻市",
    "lat": 34.84982,
    "lng": 135.62314,
    "radiusM": 300
   },
   {
    "nameInTerms": "富田",
    "lat": 34.83516,
    "lng": 135.59271,
    "radiusM": 300
   },
   {
    "nameInTerms": "総持寺",
    "lat": 34.82717,
    "lng": 135.58479,
    "radiusM": 300
   },
   {
    "nameInTerms": "茨木市",
    "lat": 34.8165,
    "lng": 135.57568,
    "radiusM": 300
   },
   {
    "nameInTerms": "南茨木",
    "lat": 34.80219,
    "lng": 135.56501,
    "radiusM": 300
   },
   {
    "nameInTerms": "摂津市",
    "lat": 34.78637,
    "lng": 135.55368,
    "radiusM": 300
   },
   {
    "nameInTerms": "正雀",
    "lat": 34.77546,
    "lng": 135.54563,
    "radiusM": 300
   },
   {
    "nameInTerms": "相川",
    "lat": 34.75758,
    "lng": 135.53364,
    "radiusM": 300
   },
   {
    "nameInTerms": "上新庄",
    "lat": 34.75007,
    "lng": 135.53301,
    "radiusM": 300
   },
   {
    "nameInTerms": "淡路",
    "lat": 34.73938,
    "lng": 135.51698,
    "radiusM": 300
   },
   {
    "nameInTerms": "崇禅寺",
    "lat": 34.73101,
    "lng": 135.51017,
    "radiusM": 300
   },
   {
    "nameInTerms": "南方",
    "lat": 34.72571,
    "lng": 135.4993,
    "radiusM": 300
   },
   {
    "nameInTerms": "十三",
    "lat": 34.72075,
    "lng": 135.4824,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪梅田",
    "lat": 34.70556,
    "lng": 135.49821,
    "radiusM": 300
   }
  ]
 },
 "ok3_hankyu_arashiyama": {
  "note": "阪急嵐山線 桂～嵐山",
  "stations": [
   {
    "nameInTerms": "桂",
    "lat": 34.9789,
    "lng": 135.70313,
    "radiusM": 300
   },
   {
    "nameInTerms": "上桂",
    "lat": 34.99003,
    "lng": 135.69621,
    "radiusM": 300
   },
   {
    "nameInTerms": "松尾大社",
    "lat": 35.00017,
    "lng": 135.68829,
    "radiusM": 300
   },
   {
    "nameInTerms": "嵐山",
    "lat": 35.00987,
    "lng": 135.68233,
    "radiusM": 300
   }
  ]
 },
 "ok3_hankyu_senri": {
  "note": "阪急千里線 天神橋筋六丁目～北千里",
  "stations": [
   {
    "nameInTerms": "天神橋筋六丁目",
    "lat": 34.70986,
    "lng": 135.51075,
    "radiusM": 300
   },
   {
    "nameInTerms": "柴島",
    "lat": 34.72867,
    "lng": 135.51167,
    "radiusM": 300
   },
   {
    "nameInTerms": "淡路",
    "lat": 34.73938,
    "lng": 135.51698,
    "radiusM": 300
   },
   {
    "nameInTerms": "下新庄",
    "lat": 34.74641,
    "lng": 135.5199,
    "radiusM": 300
   },
   {
    "nameInTerms": "吹田",
    "lat": 34.7596,
    "lng": 135.51729,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊津",
    "lat": 34.76455,
    "lng": 135.50898,
    "radiusM": 300
   },
   {
    "nameInTerms": "関大前",
    "lat": 34.77095,
    "lng": 135.50605,
    "radiusM": 300
   },
   {
    "nameInTerms": "千里山",
    "lat": 34.77898,
    "lng": 135.50551,
    "radiusM": 300
   },
   {
    "nameInTerms": "南千里",
    "lat": 34.79241,
    "lng": 135.50875,
    "radiusM": 300
   },
   {
    "nameInTerms": "山田",
    "lat": 34.80386,
    "lng": 135.51561,
    "radiusM": 300
   },
   {
    "nameInTerms": "北千里",
    "lat": 34.8199,
    "lng": 135.51103,
    "radiusM": 300
   }
  ]
 },
 "ok3_jr_osaka_kyoto": {
  "note": "JR 京都線 大阪～京都",
  "stations": [
   {
    "nameInTerms": "大阪",
    "lat": 34.70247,
    "lng": 135.4948,
    "radiusM": 300
   },
   {
    "nameInTerms": "新大阪",
    "lat": 34.73404,
    "lng": 135.50176,
    "radiusM": 300
   },
   {
    "nameInTerms": "東淀川",
    "lat": 34.73921,
    "lng": 135.504,
    "radiusM": 300
   },
   {
    "nameInTerms": "吹田",
    "lat": 34.76322,
    "lng": 135.52376,
    "radiusM": 300
   },
   {
    "nameInTerms": "岸辺",
    "lat": 34.77694,
    "lng": 135.54133,
    "radiusM": 300
   },
   {
    "nameInTerms": "千里丘",
    "lat": 34.79149,
    "lng": 135.55145,
    "radiusM": 300
   },
   {
    "nameInTerms": "茨木",
    "lat": 34.81511,
    "lng": 135.56209,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR総持寺",
    "lat": 34.82852,
    "lng": 135.57767,
    "radiusM": 300
   },
   {
    "nameInTerms": "摂津富田",
    "lat": 34.83768,
    "lng": 135.59333,
    "radiusM": 300
   },
   {
    "nameInTerms": "高槻",
    "lat": 34.85124,
    "lng": 135.61711,
    "radiusM": 300
   },
   {
    "nameInTerms": "島本",
    "lat": 34.88038,
    "lng": 135.66252,
    "radiusM": 300
   },
   {
    "nameInTerms": "山崎",
    "lat": 34.89226,
    "lng": 135.67924,
    "radiusM": 300
   },
   {
    "nameInTerms": "長岡京",
    "lat": 34.9235,
    "lng": 135.7009,
    "radiusM": 300
   },
   {
    "nameInTerms": "向日町",
    "lat": 34.95486,
    "lng": 135.70977,
    "radiusM": 300
   },
   {
    "nameInTerms": "桂川",
    "lat": 34.96464,
    "lng": 135.71038,
    "radiusM": 300
   },
   {
    "nameInTerms": "西大路",
    "lat": 34.98106,
    "lng": 135.73163,
    "radiusM": 300
   },
   {
    "nameInTerms": "京都",
    "lat": 34.98568,
    "lng": 135.75852,
    "radiusM": 300
   }
  ]
 },
 "ok3_jr_kyoto_uji": {
  "note": "JR 奈良線 京都～宇治",
  "stations": [
   {
    "nameInTerms": "京都",
    "lat": 34.98517,
    "lng": 135.75932,
    "radiusM": 300
   },
   {
    "nameInTerms": "東福寺",
    "lat": 34.98138,
    "lng": 135.76972,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲荷",
    "lat": 34.96674,
    "lng": 135.77073,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR藤森",
    "lat": 34.94796,
    "lng": 135.77561,
    "radiusM": 300
   },
   {
    "nameInTerms": "桃山",
    "lat": 34.93254,
    "lng": 135.77196,
    "radiusM": 300
   },
   {
    "nameInTerms": "六地蔵",
    "lat": 34.93288,
    "lng": 135.79734,
    "radiusM": 300
   },
   {
    "nameInTerms": "木幡",
    "lat": 34.92481,
    "lng": 135.79892,
    "radiusM": 300
   },
   {
    "nameInTerms": "黄檗",
    "lat": 34.9128,
    "lng": 135.80369,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇治",
    "lat": 34.89038,
    "lng": 135.80081,
    "radiusM": 300
   }
  ]
 },
 "ok3_jr_kyoto_saga": {
  "note": "JR 嵯峨野線 京都～嵯峨嵐山",
  "stations": [
   {
    "nameInTerms": "京都",
    "lat": 34.98568,
    "lng": 135.75852,
    "radiusM": 300
   },
   {
    "nameInTerms": "梅小路京都西",
    "lat": 34.98902,
    "lng": 135.74315,
    "radiusM": 300
   },
   {
    "nameInTerms": "丹波口",
    "lat": 34.99655,
    "lng": 135.74227,
    "radiusM": 300
   },
   {
    "nameInTerms": "二条",
    "lat": 35.01116,
    "lng": 135.74176,
    "radiusM": 300
   },
   {
    "nameInTerms": "円町",
    "lat": 35.01814,
    "lng": 135.73069,
    "radiusM": 300
   },
   {
    "nameInTerms": "花園",
    "lat": 35.0186,
    "lng": 135.71789,
    "radiusM": 300
   },
   {
    "nameInTerms": "太秦",
    "lat": 35.01695,
    "lng": 135.70063,
    "radiusM": 300
   },
   {
    "nameInTerms": "嵯峨嵐山",
    "lat": 35.01878,
    "lng": 135.68131,
    "radiusM": 300
   }
  ]
 },
 "ok3_jr_osaka_kyobashi": {
  "note": "JR 大阪環狀線 大阪～京橋",
  "stations": [
   {
    "nameInTerms": "大阪",
    "lat": 34.70216,
    "lng": 135.49588,
    "radiusM": 300
   },
   {
    "nameInTerms": "天満",
    "lat": 34.70494,
    "lng": 135.51237,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜ノ宮",
    "lat": 34.70504,
    "lng": 135.52095,
    "radiusM": 300
   },
   {
    "nameInTerms": "京橋",
    "lat": 34.69677,
    "lng": 135.53395,
    "radiusM": 300
   }
  ]
 },
 "ok3_jr_shinosaka_noe": {
  "note": "JR 大阪東線 新大阪～JR 野江",
  "stations": [
   {
    "nameInTerms": "新大阪",
    "lat": 34.73404,
    "lng": 135.50151,
    "radiusM": 300
   },
   {
    "nameInTerms": "南吹田",
    "lat": 34.74943,
    "lng": 135.51129,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR淡路",
    "lat": 34.7408,
    "lng": 135.51981,
    "radiusM": 300
   },
   {
    "nameInTerms": "城北公園通",
    "lat": 34.7237,
    "lng": 135.5306,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR野江",
    "lat": 34.70684,
    "lng": 135.54139,
    "radiusM": 300
   }
  ]
 },
 "krp1_namba_nara": {
  "note": "近鐵 大阪難波～近鐵奈良",
  "stations": [
   {
    "nameInTerms": "大阪難波",
    "lat": 34.66705,
    "lng": 135.4991,
    "radiusM": 300
   },
   {
    "nameInTerms": "近鉄日本橋",
    "lat": 34.66683,
    "lng": 135.50623,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪上本町",
    "lat": 34.66609,
    "lng": 135.51949,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴橋",
    "lat": 34.66522,
    "lng": 135.53121,
    "radiusM": 300
   },
   {
    "nameInTerms": "今里",
    "lat": 34.66472,
    "lng": 135.54991,
    "radiusM": 300
   },
   {
    "nameInTerms": "布施",
    "lat": 34.66409,
    "lng": 135.56357,
    "radiusM": 300
   },
   {
    "nameInTerms": "河内永和",
    "lat": 34.66425,
    "lng": 135.57314,
    "radiusM": 300
   },
   {
    "nameInTerms": "河内小阪",
    "lat": 34.66398,
    "lng": 135.58132,
    "radiusM": 300
   },
   {
    "nameInTerms": "八戸ノ里",
    "lat": 34.66372,
    "lng": 135.58942,
    "radiusM": 300
   },
   {
    "nameInTerms": "若江岩田",
    "lat": 34.66311,
    "lng": 135.60836,
    "radiusM": 300
   },
   {
    "nameInTerms": "河内花園",
    "lat": 34.66273,
    "lng": 135.61843,
    "radiusM": 300
   },
   {
    "nameInTerms": "東花園",
    "lat": 34.66237,
    "lng": 135.62679,
    "radiusM": 300
   },
   {
    "nameInTerms": "瓢箪山",
    "lat": 34.662,
    "lng": 135.63914,
    "radiusM": 300
   },
   {
    "nameInTerms": "枚岡",
    "lat": 34.66954,
    "lng": 135.64805,
    "radiusM": 300
   },
   {
    "nameInTerms": "額田",
    "lat": 34.6752,
    "lng": 135.65112,
    "radiusM": 300
   },
   {
    "nameInTerms": "石切",
    "lat": 34.68477,
    "lng": 135.65502,
    "radiusM": 300
   },
   {
    "nameInTerms": "生駒",
    "lat": 34.6931,
    "lng": 135.69806,
    "radiusM": 300
   },
   {
    "nameInTerms": "東生駒",
    "lat": 34.69182,
    "lng": 135.70993,
    "radiusM": 300
   },
   {
    "nameInTerms": "富雄",
    "lat": 34.6942,
    "lng": 135.73473,
    "radiusM": 300
   },
   {
    "nameInTerms": "学園前",
    "lat": 34.69701,
    "lng": 135.74981,
    "radiusM": 300
   },
   {
    "nameInTerms": "菖蒲池",
    "lat": 34.69792,
    "lng": 135.76128,
    "radiusM": 300
   },
   {
    "nameInTerms": "大和西大寺",
    "lat": 34.69365,
    "lng": 135.78307,
    "radiusM": 300
   },
   {
    "nameInTerms": "新大宮",
    "lat": 34.68542,
    "lng": 135.81068,
    "radiusM": 300
   },
   {
    "nameInTerms": "近鉄奈良",
    "lat": 34.68397,
    "lng": 135.82785,
    "radiusM": 300
   }
  ]
 },
 "krp1_kyoto_tsutsui": {
  "note": "近鐵 京都～筒井",
  "stations": [
   {
    "nameInTerms": "京都",
    "lat": 34.98462,
    "lng": 135.75906,
    "radiusM": 300
   },
   {
    "nameInTerms": "東寺",
    "lat": 34.97998,
    "lng": 135.75259,
    "radiusM": 300
   },
   {
    "nameInTerms": "十条",
    "lat": 34.974,
    "lng": 135.75246,
    "radiusM": 300
   },
   {
    "nameInTerms": "上鳥羽口",
    "lat": 34.96502,
    "lng": 135.75273,
    "radiusM": 300
   },
   {
    "nameInTerms": "竹田",
    "lat": 34.95599,
    "lng": 135.75616,
    "radiusM": 300
   },
   {
    "nameInTerms": "伏見",
    "lat": 34.94602,
    "lng": 135.76149,
    "radiusM": 300
   },
   {
    "nameInTerms": "近鉄丹波橋",
    "lat": 34.93811,
    "lng": 135.76643,
    "radiusM": 300
   },
   {
    "nameInTerms": "桃山御陵前",
    "lat": 34.93333,
    "lng": 135.76555,
    "radiusM": 300
   },
   {
    "nameInTerms": "向島",
    "lat": 34.91473,
    "lng": 135.76977,
    "radiusM": 300
   },
   {
    "nameInTerms": "小倉",
    "lat": 34.89301,
    "lng": 135.78188,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊勢田",
    "lat": 34.88216,
    "lng": 135.779,
    "radiusM": 300
   },
   {
    "nameInTerms": "大久保",
    "lat": 34.87463,
    "lng": 135.77706,
    "radiusM": 300
   },
   {
    "nameInTerms": "久津川",
    "lat": 34.86495,
    "lng": 135.77479,
    "radiusM": 300
   },
   {
    "nameInTerms": "寺田",
    "lat": 34.85327,
    "lng": 135.77209,
    "radiusM": 300
   },
   {
    "nameInTerms": "富野荘",
    "lat": 34.84016,
    "lng": 135.77292,
    "radiusM": 300
   },
   {
    "nameInTerms": "新田辺",
    "lat": 34.82071,
    "lng": 135.77282,
    "radiusM": 300
   },
   {
    "nameInTerms": "興戸",
    "lat": 34.80832,
    "lng": 135.77868,
    "radiusM": 300
   },
   {
    "nameInTerms": "三山木",
    "lat": 34.79864,
    "lng": 135.78609,
    "radiusM": 300
   },
   {
    "nameInTerms": "近鉄宮津",
    "lat": 34.79162,
    "lng": 135.78751,
    "radiusM": 300
   },
   {
    "nameInTerms": "狛田",
    "lat": 34.78044,
    "lng": 135.78952,
    "radiusM": 300
   },
   {
    "nameInTerms": "新祝園",
    "lat": 34.76032,
    "lng": 135.79277,
    "radiusM": 300
   },
   {
    "nameInTerms": "木津川台",
    "lat": 34.74665,
    "lng": 135.79605,
    "radiusM": 300
   },
   {
    "nameInTerms": "山田川",
    "lat": 34.73778,
    "lng": 135.79388,
    "radiusM": 300
   },
   {
    "nameInTerms": "高の原",
    "lat": 34.72371,
    "lng": 135.79186,
    "radiusM": 300
   },
   {
    "nameInTerms": "平城",
    "lat": 34.70146,
    "lng": 135.78465,
    "radiusM": 300
   },
   {
    "nameInTerms": "大和西大寺",
    "lat": 34.69365,
    "lng": 135.78307,
    "radiusM": 300
   },
   {
    "nameInTerms": "尼ヶ辻",
    "lat": 34.68111,
    "lng": 135.78352,
    "radiusM": 300
   },
   {
    "nameInTerms": "西ノ京",
    "lat": 34.67065,
    "lng": 135.78317,
    "radiusM": 300
   },
   {
    "nameInTerms": "九条",
    "lat": 34.65941,
    "lng": 135.78296,
    "radiusM": 300
   },
   {
    "nameInTerms": "近鉄郡山",
    "lat": 34.64605,
    "lng": 135.78073,
    "radiusM": 300
   },
   {
    "nameInTerms": "筒井",
    "lat": 34.62024,
    "lng": 135.78066,
    "radiusM": 300
   }
  ]
 },
 "krp1_nagata_ikoma": {
  "note": "近鐵京阪奈線 長田～生駒",
  "stations": [
   {
    "nameInTerms": "長田",
    "lat": 34.67875,
    "lng": 135.59196,
    "radiusM": 300
   },
   {
    "nameInTerms": "荒本",
    "lat": 34.67862,
    "lng": 135.60499,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉田",
    "lat": 34.68033,
    "lng": 135.62452,
    "radiusM": 300
   },
   {
    "nameInTerms": "新石切",
    "lat": 34.6801,
    "lng": 135.64082,
    "radiusM": 300
   },
   {
    "nameInTerms": "生駒",
    "lat": 34.6931,
    "lng": 135.69806,
    "radiusM": 300
   }
  ]
 },
 "krp1_ikoma_cable": {
  "note": "近鐵生駒纜車 鳥居前～生駒山上",
  "stations": [
   {
    "nameInTerms": "鳥居前",
    "lat": 34.69206,
    "lng": 135.69592,
    "radiusM": 300
   },
   {
    "nameInTerms": "宝山寺",
    "lat": 34.68612,
    "lng": 135.68928,
    "radiusM": 300
   },
   {
    "nameInTerms": "梅屋敷",
    "lat": 34.68313,
    "lng": 135.68675,
    "radiusM": 300
   },
   {
    "nameInTerms": "霞ヶ丘",
    "lat": 34.68114,
    "lng": 135.68342,
    "radiusM": 300
   },
   {
    "nameInTerms": "生駒山上",
    "lat": 34.6795,
    "lng": 135.68057,
    "radiusM": 300
   }
  ]
 },
 "kobe_yamate": {
  "note": "神戶市營地鐵西神・山手線 新神戶～新長田",
  "stations": [
   {
    "nameInTerms": "新神戸",
    "lat": 34.70468,
    "lng": 135.19566,
    "radiusM": 300
   },
   {
    "nameInTerms": "三宮",
    "lat": 34.69389,
    "lng": 135.19242,
    "radiusM": 300
   },
   {
    "nameInTerms": "県庁前",
    "lat": 34.69098,
    "lng": 135.18397,
    "radiusM": 300
   },
   {
    "nameInTerms": "大倉山",
    "lat": 34.6847,
    "lng": 135.17468,
    "radiusM": 300
   },
   {
    "nameInTerms": "湊川公園",
    "lat": 34.67881,
    "lng": 135.16663,
    "radiusM": 300
   },
   {
    "nameInTerms": "上沢",
    "lat": 34.6735,
    "lng": 135.15877,
    "radiusM": 300
   },
   {
    "nameInTerms": "長田",
    "lat": 34.6684,
    "lng": 135.1513,
    "radiusM": 300
   },
   {
    "nameInTerms": "新長田",
    "lat": 34.65832,
    "lng": 135.14565,
    "radiusM": 300
   }
  ]
 },
 "kobe_kaigan": {
  "note": "神戶市營地鐵海岸線 全線",
  "stations": [
   {
    "nameInTerms": "三宮・花時計前",
    "lat": 34.69181,
    "lng": 135.19597,
    "radiusM": 300
   },
   {
    "nameInTerms": "旧居留地・大丸前",
    "lat": 34.68949,
    "lng": 135.1904,
    "radiusM": 300
   },
   {
    "nameInTerms": "みなと元町",
    "lat": 34.68585,
    "lng": 135.18391,
    "radiusM": 300
   },
   {
    "nameInTerms": "ハーバーランド",
    "lat": 34.67808,
    "lng": 135.17854,
    "radiusM": 300
   },
   {
    "nameInTerms": "中央市場前",
    "lat": 34.666,
    "lng": 135.17588,
    "radiusM": 300
   },
   {
    "nameInTerms": "和田岬",
    "lat": 34.65793,
    "lng": 135.17605,
    "radiusM": 300
   },
   {
    "nameInTerms": "御崎公園",
    "lat": 34.65472,
    "lng": 135.16526,
    "radiusM": 300
   },
   {
    "nameInTerms": "苅藻",
    "lat": 34.65372,
    "lng": 135.15667,
    "radiusM": 300
   },
   {
    "nameInTerms": "駒ヶ林",
    "lat": 34.65223,
    "lng": 135.14949,
    "radiusM": 300
   },
   {
    "nameInTerms": "新長田",
    "lat": 34.65647,
    "lng": 135.14531,
    "radiusM": 300
   }
  ]
 },
 "kobe_kosoku_hankyu": {
  "note": "神戶高速線 阪急神戶三宮～新開地",
  "stations": [
   {
    "nameInTerms": "神戸三宮",
    "lat": 34.69315,
    "lng": 135.19286,
    "radiusM": 300
   },
   {
    "nameInTerms": "花隈",
    "lat": 34.68646,
    "lng": 135.18124,
    "radiusM": 300
   },
   {
    "nameInTerms": "高速神戸",
    "lat": 34.6799,
    "lng": 135.17547,
    "radiusM": 300
   },
   {
    "nameInTerms": "新開地",
    "lat": 34.67646,
    "lng": 135.16993,
    "radiusM": 300
   }
  ]
 },
 "kobe_kosoku_hanshin": {
  "note": "神戶高速線 阪神神戶三宮～西代",
  "stations": [
   {
    "nameInTerms": "神戸三宮",
    "lat": 34.69386,
    "lng": 135.19533,
    "radiusM": 300
   },
   {
    "nameInTerms": "元町",
    "lat": 34.6889,
    "lng": 135.18694,
    "radiusM": 300
   },
   {
    "nameInTerms": "西元町",
    "lat": 34.68401,
    "lng": 135.17967,
    "radiusM": 300
   },
   {
    "nameInTerms": "高速神戸",
    "lat": 34.6799,
    "lng": 135.17547,
    "radiusM": 300
   },
   {
    "nameInTerms": "新開地",
    "lat": 34.67646,
    "lng": 135.16993,
    "radiusM": 300
   },
   {
    "nameInTerms": "大開",
    "lat": 34.67152,
    "lng": 135.16215,
    "radiusM": 300
   },
   {
    "nameInTerms": "高速長田",
    "lat": 34.6669,
    "lng": 135.15082,
    "radiusM": 300
   },
   {
    "nameInTerms": "西代",
    "lat": 34.6624,
    "lng": 135.14399,
    "radiusM": 300
   }
  ]
 },
 "kobe_portliner": {
  "note": "Port Liner 三宮～神戶機場",
  "stations": [
   {
    "nameInTerms": "三宮",
    "lat": 34.69451,
    "lng": 135.19529,
    "radiusM": 300
   },
   {
    "nameInTerms": "貿易センター",
    "lat": 34.68937,
    "lng": 135.19946,
    "radiusM": 300
   },
   {
    "nameInTerms": "ポートターミナル",
    "lat": 34.68145,
    "lng": 135.20222,
    "radiusM": 300
   },
   {
    "nameInTerms": "中公園",
    "lat": 34.6731,
    "lng": 135.20752,
    "radiusM": 300
   },
   {
    "nameInTerms": "みなとじま",
    "lat": 34.66907,
    "lng": 135.20999,
    "radiusM": 300
   },
   {
    "nameInTerms": "市民広場",
    "lat": 34.66491,
    "lng": 135.21244,
    "radiusM": 300
   },
   {
    "nameInTerms": "医療センター",
    "lat": 34.65852,
    "lng": 135.21641,
    "radiusM": 300
   },
   {
    "nameInTerms": "計算科学センター",
    "lat": 34.65481,
    "lng": 135.22154,
    "radiusM": 300
   },
   {
    "nameInTerms": "神戸空港",
    "lat": 34.63735,
    "lng": 135.22897,
    "radiusM": 300
   }
  ]
 },
 "kobe_portliner_loop": {
  "note": "Port Liner 環狀段",
  "stations": [
   {
    "nameInTerms": "中公園",
    "lat": 34.6731,
    "lng": 135.20752,
    "radiusM": 300
   },
   {
    "nameInTerms": "北埠頭",
    "lat": 34.67356,
    "lng": 135.21451,
    "radiusM": 300
   },
   {
    "nameInTerms": "中埠頭",
    "lat": 34.66929,
    "lng": 135.21717,
    "radiusM": 300
   },
   {
    "nameInTerms": "南公園",
    "lat": 34.66467,
    "lng": 135.21707,
    "radiusM": 300
   },
   {
    "nameInTerms": "市民広場",
    "lat": 34.66491,
    "lng": 135.21244,
    "radiusM": 300
   }
  ]
 },
 "tobu_through": {
  "note": "東武 栗橋～下今市（只限跟 JR 直通的特急）",
  "stations": [
   {
    "nameInTerms": "栗橋",
    "lat": 36.13786,
    "lng": 139.69403,
    "radiusM": 300
   },
   {
    "nameInTerms": "下今市",
    "lat": 36.7256,
    "lng": 139.69277,
    "radiusM": 300
   }
  ]
 },
 "tobu_nikko": {
  "note": "東武日光線 下今市～東武日光",
  "stations": [
   {
    "nameInTerms": "下今市",
    "lat": 36.7256,
    "lng": 139.69277,
    "radiusM": 300
   },
   {
    "nameInTerms": "上今市",
    "lat": 36.72801,
    "lng": 139.68086,
    "radiusM": 300
   },
   {
    "nameInTerms": "東武日光",
    "lat": 36.74812,
    "lng": 139.61989,
    "radiusM": 300
   }
  ]
 },
 "tobu_kinugawa": {
  "note": "東武鬼怒川線 下今市～鬼怒川溫泉",
  "stations": [
   {
    "nameInTerms": "下今市",
    "lat": 36.7256,
    "lng": 139.69277,
    "radiusM": 300
   },
   {
    "nameInTerms": "大谷向",
    "lat": 36.73228,
    "lng": 139.69194,
    "radiusM": 300
   },
   {
    "nameInTerms": "大桑",
    "lat": 36.7608,
    "lng": 139.71357,
    "radiusM": 300
   },
   {
    "nameInTerms": "新高徳",
    "lat": 36.77977,
    "lng": 139.71071,
    "radiusM": 300
   },
   {
    "nameInTerms": "小佐越",
    "lat": 36.80224,
    "lng": 139.7065,
    "radiusM": 300
   },
   {
    "nameInTerms": "東武ワールドスクウェア",
    "lat": 36.80829,
    "lng": 139.709,
    "radiusM": 300
   },
   {
    "nameInTerms": "鬼怒川温泉",
    "lat": 36.82252,
    "lng": 139.71668,
    "radiusM": 300
   }
  ]
 },
 "osk_loop_east": {
  "note": "JR 大阪環狀線 大阪～京橋～天王寺",
  "stations": [
   {
    "nameInTerms": "大阪",
    "lat": 34.70216,
    "lng": 135.49588,
    "radiusM": 300
   },
   {
    "nameInTerms": "天満",
    "lat": 34.70494,
    "lng": 135.51237,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜ノ宮",
    "lat": 34.70504,
    "lng": 135.52095,
    "radiusM": 300
   },
   {
    "nameInTerms": "京橋",
    "lat": 34.69677,
    "lng": 135.53395,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪城公園",
    "lat": 34.68784,
    "lng": 135.53439,
    "radiusM": 300
   },
   {
    "nameInTerms": "森ノ宮",
    "lat": 34.68046,
    "lng": 135.53402,
    "radiusM": 300
   },
   {
    "nameInTerms": "玉造",
    "lat": 34.67352,
    "lng": 135.53287,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴橋",
    "lat": 34.66575,
    "lng": 135.53037,
    "radiusM": 300
   },
   {
    "nameInTerms": "桃谷",
    "lat": 34.65853,
    "lng": 135.528,
    "radiusM": 300
   },
   {
    "nameInTerms": "寺田町",
    "lat": 34.64794,
    "lng": 135.5236,
    "radiusM": 300
   },
   {
    "nameInTerms": "天王寺",
    "lat": 34.64675,
    "lng": 135.51562,
    "radiusM": 300
   }
  ]
 },
 "osk_loop_west": {
  "note": "JR 大阪環狀線 大阪～西九條～天王寺",
  "stations": [
   {
    "nameInTerms": "大阪",
    "lat": 34.70216,
    "lng": 135.49588,
    "radiusM": 300
   },
   {
    "nameInTerms": "福島",
    "lat": 34.69718,
    "lng": 135.48658,
    "radiusM": 300
   },
   {
    "nameInTerms": "野田",
    "lat": 34.68894,
    "lng": 135.47493,
    "radiusM": 300
   },
   {
    "nameInTerms": "西九条",
    "lat": 34.68279,
    "lng": 135.46695,
    "radiusM": 300
   },
   {
    "nameInTerms": "弁天町",
    "lat": 34.67003,
    "lng": 135.46198,
    "radiusM": 300
   },
   {
    "nameInTerms": "大正",
    "lat": 34.66551,
    "lng": 135.48,
    "radiusM": 300
   },
   {
    "nameInTerms": "芦原橋",
    "lat": 34.65857,
    "lng": 135.48919,
    "radiusM": 300
   },
   {
    "nameInTerms": "今宮",
    "lat": 34.65403,
    "lng": 135.49267,
    "radiusM": 300
   },
   {
    "nameInTerms": "新今宮",
    "lat": 34.64991,
    "lng": 135.50179,
    "radiusM": 300
   },
   {
    "nameInTerms": "天王寺",
    "lat": 34.64675,
    "lng": 135.51562,
    "radiusM": 300
   }
  ]
 },
 "osk_sakurajima": {
  "note": "JR 櫻島線 西九條～櫻島",
  "stations": [
   {
    "nameInTerms": "西九条",
    "lat": 34.68279,
    "lng": 135.46695,
    "radiusM": 300
   },
   {
    "nameInTerms": "安治川口",
    "lat": 34.67338,
    "lng": 135.44387,
    "radiusM": 300
   },
   {
    "nameInTerms": "ユニバーサルシティ",
    "lat": 34.66784,
    "lng": 135.43856,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜島",
    "lat": 34.66223,
    "lng": 135.43245,
    "radiusM": 300
   }
  ]
 },
 "osk_tozai": {
  "note": "JR 東西線 京橋～加島",
  "stations": [
   {
    "nameInTerms": "京橋",
    "lat": 34.69602,
    "lng": 135.53409,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪城北詰",
    "lat": 34.69453,
    "lng": 135.52533,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪天満宮",
    "lat": 34.69741,
    "lng": 135.51335,
    "radiusM": 300
   },
   {
    "nameInTerms": "北新地",
    "lat": 34.69837,
    "lng": 135.49706,
    "radiusM": 300
   },
   {
    "nameInTerms": "新福島",
    "lat": 34.69488,
    "lng": 135.48556,
    "radiusM": 300
   },
   {
    "nameInTerms": "海老江",
    "lat": 34.69564,
    "lng": 135.47297,
    "radiusM": 300
   },
   {
    "nameInTerms": "御幣島",
    "lat": 34.71269,
    "lng": 135.45561,
    "radiusM": 300
   },
   {
    "nameInTerms": "加島",
    "lat": 34.72777,
    "lng": 135.45358,
    "radiusM": 300
   }
  ]
 },
 "osk_tokaido": {
  "note": "JR 京都神戶線 塚本～東淀川",
  "stations": [
   {
    "nameInTerms": "塚本",
    "lat": 34.71273,
    "lng": 135.46889,
    "radiusM": 300
   },
   {
    "nameInTerms": "大阪",
    "lat": 34.70247,
    "lng": 135.4948,
    "radiusM": 300
   },
   {
    "nameInTerms": "新大阪",
    "lat": 34.73404,
    "lng": 135.50176,
    "radiusM": 300
   },
   {
    "nameInTerms": "東淀川",
    "lat": 34.73921,
    "lng": 135.504,
    "radiusM": 300
   }
  ]
 },
 "osk_katamachi": {
  "note": "JR 學研都市線 京橋～放出",
  "stations": [
   {
    "nameInTerms": "京橋",
    "lat": 34.69602,
    "lng": 135.53409,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴫野",
    "lat": 34.69274,
    "lng": 135.54509,
    "radiusM": 300
   },
   {
    "nameInTerms": "放出",
    "lat": 34.688,
    "lng": 135.56314,
    "radiusM": 300
   }
  ]
 },
 "osk_yamatoji": {
  "note": "JR 大和路線 JR 難波～加美",
  "stations": [
   {
    "nameInTerms": "JR難波",
    "lat": 34.66636,
    "lng": 135.49529,
    "radiusM": 300
   },
   {
    "nameInTerms": "今宮",
    "lat": 34.65403,
    "lng": 135.49267,
    "radiusM": 300
   },
   {
    "nameInTerms": "新今宮",
    "lat": 34.64991,
    "lng": 135.50179,
    "radiusM": 300
   },
   {
    "nameInTerms": "天王寺",
    "lat": 34.64666,
    "lng": 135.5156,
    "radiusM": 300
   },
   {
    "nameInTerms": "東部市場前",
    "lat": 34.63809,
    "lng": 135.53768,
    "radiusM": 300
   },
   {
    "nameInTerms": "平野",
    "lat": 34.63091,
    "lng": 135.55103,
    "radiusM": 300
   },
   {
    "nameInTerms": "加美",
    "lat": 34.62688,
    "lng": 135.56675,
    "radiusM": 300
   }
  ]
 },
 "osk_higashi": {
  "note": "JR 大阪東線 JR 淡路～新加美",
  "stations": [
   {
    "nameInTerms": "JR淡路",
    "lat": 34.7408,
    "lng": 135.51981,
    "radiusM": 300
   },
   {
    "nameInTerms": "城北公園通",
    "lat": 34.7237,
    "lng": 135.5306,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR野江",
    "lat": 34.70684,
    "lng": 135.54139,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴫野",
    "lat": 34.69274,
    "lng": 135.54509,
    "radiusM": 300
   },
   {
    "nameInTerms": "放出",
    "lat": 34.688,
    "lng": 135.56314,
    "radiusM": 300
   },
   {
    "nameInTerms": "高井田中央",
    "lat": 34.67883,
    "lng": 135.5724,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR河内永和",
    "lat": 34.66433,
    "lng": 135.57232,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR俊徳道",
    "lat": 34.65865,
    "lng": 135.57247,
    "radiusM": 300
   },
   {
    "nameInTerms": "JR長瀬",
    "lat": 34.64996,
    "lng": 135.57034,
    "radiusM": 300
   },
   {
    "nameInTerms": "衣摺加美北",
    "lat": 34.63843,
    "lng": 135.56712,
    "radiusM": 300
   },
   {
    "nameInTerms": "新加美",
    "lat": 34.62724,
    "lng": 135.56813,
    "radiusM": 300
   }
  ]
 },
 "hida_free_area": {
  "note": "JR 高山線 飛驒金山～飛驒古川（自由區間）",
  "stations": [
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
   }
  ]
 },
 "jrc_nagoya_only": {
  "note": "名古屋（自由區間外只有這站能上下車）",
  "stations": [
   {
    "nameInTerms": "名古屋",
    "lat": 35.17119,
    "lng": 136.88177,
    "radiusM": 300
   }
  ]
 },
 "kumaden_kamikumamoto": {
  "note": "熊本電鐵 上熊本～堀川",
  "stations": [
   {
    "nameInTerms": "上熊本",
    "lat": 32.81856,
    "lng": 130.69981,
    "radiusM": 300
   },
   {
    "nameInTerms": "韓々坂",
    "lat": 32.82408,
    "lng": 130.70183,
    "radiusM": 300
   },
   {
    "nameInTerms": "池田",
    "lat": 32.82717,
    "lng": 130.7064,
    "radiusM": 300
   },
   {
    "nameInTerms": "打越",
    "lat": 32.82373,
    "lng": 130.71382,
    "radiusM": 300
   },
   {
    "nameInTerms": "坪井川公園",
    "lat": 32.82142,
    "lng": 130.71905,
    "radiusM": 300
   },
   {
    "nameInTerms": "北熊本",
    "lat": 32.8276,
    "lng": 130.72186,
    "radiusM": 300
   },
   {
    "nameInTerms": "亀井",
    "lat": 32.83774,
    "lng": 130.7223,
    "radiusM": 300
   },
   {
    "nameInTerms": "八景水谷",
    "lat": 32.84127,
    "lng": 130.72298,
    "radiusM": 300
   },
   {
    "nameInTerms": "堀川",
    "lat": 32.849,
    "lng": 130.72533,
    "radiusM": 300
   }
  ]
 },
 "kumaden_fujisaki": {
  "note": "熊本電鐵 藤崎宮前～北熊本",
  "stations": [
   {
    "nameInTerms": "藤崎宮前",
    "lat": 32.80901,
    "lng": 130.71325,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒髪町",
    "lat": 32.81836,
    "lng": 130.71724,
    "radiusM": 300
   },
   {
    "nameInTerms": "北熊本",
    "lat": 32.8276,
    "lng": 130.72186,
    "radiusM": 300
   }
  ]
 },
 "jrh_hakodate_mori": {
  "note": "JR 函館線 函館～森",
  "stations": [
   {
    "nameInTerms": "函館",
    "lat": 41.77402,
    "lng": 140.72646,
    "radiusM": 300
   },
   {
    "nameInTerms": "五稜郭",
    "lat": 41.80353,
    "lng": 140.73356,
    "radiusM": 300
   },
   {
    "nameInTerms": "桔梗",
    "lat": 41.84635,
    "lng": 140.72298,
    "radiusM": 300
   },
   {
    "nameInTerms": "大中山",
    "lat": 41.86478,
    "lng": 140.7135,
    "radiusM": 300
   },
   {
    "nameInTerms": "七飯",
    "lat": 41.88701,
    "lng": 140.68856,
    "radiusM": 300
   },
   {
    "nameInTerms": "大沼",
    "lat": 41.97202,
    "lng": 140.66937,
    "radiusM": 300
   },
   {
    "nameInTerms": "大沼公園",
    "lat": 41.98103,
    "lng": 140.6698,
    "radiusM": 300
   },
   {
    "nameInTerms": "赤井川",
    "lat": 42.00323,
    "lng": 140.64272,
    "radiusM": 300
   },
   {
    "nameInTerms": "駒ヶ岳",
    "lat": 42.03879,
    "lng": 140.61051,
    "radiusM": 300
   },
   {
    "nameInTerms": "森",
    "lat": 42.10889,
    "lng": 140.57403,
    "radiusM": 300
   }
  ]
 },
 "jrh_nanae_hokuto": {
  "note": "JR 函館線 七飯～新函館北斗",
  "stations": [
   {
    "nameInTerms": "七飯",
    "lat": 41.88701,
    "lng": 140.68856,
    "radiusM": 300
   },
   {
    "nameInTerms": "新函館北斗",
    "lat": 41.90481,
    "lng": 140.64894,
    "radiusM": 300
   }
  ]
 },
 "jrh_nanae_niyama": {
  "note": "JR 函館線 七飯～仁山～大沼",
  "stations": [
   {
    "nameInTerms": "七飯",
    "lat": 41.88701,
    "lng": 140.68856,
    "radiusM": 300
   },
   {
    "nameInTerms": "仁山",
    "lat": 41.93004,
    "lng": 140.6352,
    "radiusM": 300
   },
   {
    "nameInTerms": "大沼",
    "lat": 41.97202,
    "lng": 140.66937,
    "radiusM": 300
   }
  ]
 },
 "jrh_onuma_sawara_mori": {
  "note": "JR 函館線 大沼～渡島砂原～森",
  "stations": [
   {
    "nameInTerms": "大沼",
    "lat": 41.97202,
    "lng": 140.66937,
    "radiusM": 300
   },
   {
    "nameInTerms": "鹿部",
    "lat": 42.06436,
    "lng": 140.7714,
    "radiusM": 300
   },
   {
    "nameInTerms": "渡島沼尻",
    "lat": 42.10708,
    "lng": 140.74764,
    "radiusM": 300
   },
   {
    "nameInTerms": "渡島砂原",
    "lat": 42.12169,
    "lng": 140.68952,
    "radiusM": 300
   },
   {
    "nameInTerms": "掛澗",
    "lat": 42.11925,
    "lng": 140.64611,
    "radiusM": 300
   },
   {
    "nameInTerms": "尾白内",
    "lat": 42.11122,
    "lng": 140.61343,
    "radiusM": 300
   },
   {
    "nameInTerms": "東森",
    "lat": 42.10681,
    "lng": 140.59355,
    "radiusM": 300
   },
   {
    "nameInTerms": "森",
    "lat": 42.10889,
    "lng": 140.57403,
    "radiusM": 300
   }
  ]
 },
 "jrh_mori_sapporo": {
  "note": "JR 函館線 森～長萬部～小樽～札幌（官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "森",
    "lat": 42.10889,
    "lng": 140.57403,
    "radiusM": 300
   },
   {
    "nameInTerms": "石倉",
    "lat": 42.17288,
    "lng": 140.45847,
    "radiusM": 300
   },
   {
    "nameInTerms": "落部",
    "lat": 42.18763,
    "lng": 140.4209,
    "radiusM": 300
   },
   {
    "nameInTerms": "野田生",
    "lat": 42.21703,
    "lng": 140.37597,
    "radiusM": 300
   },
   {
    "nameInTerms": "山越",
    "lat": 42.23111,
    "lng": 140.32672,
    "radiusM": 300
   },
   {
    "nameInTerms": "八雲",
    "lat": 42.25337,
    "lng": 140.27337,
    "radiusM": 300
   },
   {
    "nameInTerms": "山崎",
    "lat": 42.31461,
    "lng": 140.27461,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒岩",
    "lat": 42.36835,
    "lng": 140.28818,
    "radiusM": 300
   },
   {
    "nameInTerms": "国縫",
    "lat": 42.43871,
    "lng": 140.32046,
    "radiusM": 300
   },
   {
    "nameInTerms": "長万部",
    "lat": 42.51251,
    "lng": 140.37512,
    "radiusM": 300
   },
   {
    "nameInTerms": "二股",
    "lat": 42.5759,
    "lng": 140.32077,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒松内",
    "lat": 42.66959,
    "lng": 140.30573,
    "radiusM": 300
   },
   {
    "nameInTerms": "熱郛",
    "lat": 42.6757,
    "lng": 140.37514,
    "radiusM": 300
   },
   {
    "nameInTerms": "目名",
    "lat": 42.7614,
    "lng": 140.46568,
    "radiusM": 300
   },
   {
    "nameInTerms": "蘭越",
    "lat": 42.80454,
    "lng": 140.52895,
    "radiusM": 300
   },
   {
    "nameInTerms": "昆布",
    "lat": 42.79799,
    "lng": 140.59627,
    "radiusM": 300
   },
   {
    "nameInTerms": "ニセコ",
    "lat": 42.80874,
    "lng": 140.6846,
    "radiusM": 300
   },
   {
    "nameInTerms": "比羅夫",
    "lat": 42.84855,
    "lng": 140.72266,
    "radiusM": 300
   },
   {
    "nameInTerms": "倶知安",
    "lat": 42.90169,
    "lng": 140.74549,
    "radiusM": 300
   },
   {
    "nameInTerms": "小沢",
    "lat": 42.97194,
    "lng": 140.67756,
    "radiusM": 300
   },
   {
    "nameInTerms": "銀山",
    "lat": 43.04095,
    "lng": 140.71534,
    "radiusM": 300
   },
   {
    "nameInTerms": "然別",
    "lat": 43.12555,
    "lng": 140.73721,
    "radiusM": 300
   },
   {
    "nameInTerms": "仁木",
    "lat": 43.15409,
    "lng": 140.77082,
    "radiusM": 300
   },
   {
    "nameInTerms": "余市",
    "lat": 43.18639,
    "lng": 140.79469,
    "radiusM": 300
   },
   {
    "nameInTerms": "蘭島",
    "lat": 43.19653,
    "lng": 140.85467,
    "radiusM": 300
   },
   {
    "nameInTerms": "塩谷",
    "lat": 43.20243,
    "lng": 140.92451,
    "radiusM": 300
   },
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
   }
  ]
 },
 "jrh_oshamambe_numanohata": {
  "note": "JR 室蘭線＋千歲線 長萬部～洞爺～登別～南千歲（官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "長万部",
    "lat": 42.51251,
    "lng": 140.37512,
    "radiusM": 300
   },
   {
    "nameInTerms": "静狩",
    "lat": 42.58406,
    "lng": 140.46003,
    "radiusM": 300
   },
   {
    "nameInTerms": "小幌",
    "lat": 42.58969,
    "lng": 140.53735,
    "radiusM": 300
   },
   {
    "nameInTerms": "礼文",
    "lat": 42.58044,
    "lng": 140.59502,
    "radiusM": 300
   },
   {
    "nameInTerms": "大岸",
    "lat": 42.5858,
    "lng": 140.63842,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊浦",
    "lat": 42.58024,
    "lng": 140.71546,
    "radiusM": 300
   },
   {
    "nameInTerms": "洞爺",
    "lat": 42.55079,
    "lng": 140.76376,
    "radiusM": 300
   },
   {
    "nameInTerms": "有珠",
    "lat": 42.51323,
    "lng": 140.794,
    "radiusM": 300
   },
   {
    "nameInTerms": "長和",
    "lat": 42.4883,
    "lng": 140.83366,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊達紋別",
    "lat": 42.46941,
    "lng": 140.85569,
    "radiusM": 300
   },
   {
    "nameInTerms": "北舟岡",
    "lat": 42.45055,
    "lng": 140.88032,
    "radiusM": 300
   },
   {
    "nameInTerms": "稀府",
    "lat": 42.42562,
    "lng": 140.89887,
    "radiusM": 300
   },
   {
    "nameInTerms": "黄金",
    "lat": 42.38645,
    "lng": 140.90778,
    "radiusM": 300
   },
   {
    "nameInTerms": "崎守",
    "lat": 42.37398,
    "lng": 140.92722,
    "radiusM": 300
   },
   {
    "nameInTerms": "本輪西",
    "lat": 42.35874,
    "lng": 140.97756,
    "radiusM": 300
   },
   {
    "nameInTerms": "東室蘭",
    "lat": 42.34929,
    "lng": 141.02621,
    "radiusM": 300
   },
   {
    "nameInTerms": "鷲別",
    "lat": 42.35946,
    "lng": 141.04251,
    "radiusM": 300
   },
   {
    "nameInTerms": "幌別",
    "lat": 42.40943,
    "lng": 141.10698,
    "radiusM": 300
   },
   {
    "nameInTerms": "富浦",
    "lat": 42.44187,
    "lng": 141.15655,
    "radiusM": 300
   },
   {
    "nameInTerms": "登別",
    "lat": 42.45207,
    "lng": 141.18088,
    "radiusM": 300
   },
   {
    "nameInTerms": "虎杖浜",
    "lat": 42.46489,
    "lng": 141.21518,
    "radiusM": 300
   },
   {
    "nameInTerms": "竹浦",
    "lat": 42.49294,
    "lng": 141.26031,
    "radiusM": 300
   },
   {
    "nameInTerms": "北吉原",
    "lat": 42.50885,
    "lng": 141.28584,
    "radiusM": 300
   },
   {
    "nameInTerms": "萩野",
    "lat": 42.52145,
    "lng": 141.30618,
    "radiusM": 300
   },
   {
    "nameInTerms": "白老",
    "lat": 42.55468,
    "lng": 141.35991,
    "radiusM": 300
   },
   {
    "nameInTerms": "社台",
    "lat": 42.57905,
    "lng": 141.41778,
    "radiusM": 300
   },
   {
    "nameInTerms": "錦岡",
    "lat": 42.60255,
    "lng": 141.48723,
    "radiusM": 300
   },
   {
    "nameInTerms": "糸井",
    "lat": 42.62259,
    "lng": 141.54627,
    "radiusM": 300
   },
   {
    "nameInTerms": "青葉",
    "lat": 42.63055,
    "lng": 141.56992,
    "radiusM": 300
   },
   {
    "nameInTerms": "苫小牧",
    "lat": 42.63929,
    "lng": 141.59581,
    "radiusM": 300
   },
   {
    "nameInTerms": "沼ノ端",
    "lat": 42.67195,
    "lng": 141.69304,
    "radiusM": 300
   },
   {
    "nameInTerms": "植苗",
    "lat": 42.71362,
    "lng": 141.73529,
    "radiusM": 300
   },
   {
    "nameInTerms": "南千歳",
    "lat": 42.80821,
    "lng": 141.67521,
    "radiusM": 300
   }
  ]
 },
 "jrh_higashimuroran_muroran": {
  "note": "JR 室蘭線 東室蘭～室蘭（官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "東室蘭",
    "lat": 42.34929,
    "lng": 141.02621,
    "radiusM": 300
   },
   {
    "nameInTerms": "輪西",
    "lat": 42.33378,
    "lng": 141.00574,
    "radiusM": 300
   },
   {
    "nameInTerms": "御崎",
    "lat": 42.32895,
    "lng": 140.99386,
    "radiusM": 300
   },
   {
    "nameInTerms": "母恋",
    "lat": 42.3173,
    "lng": 140.98985,
    "radiusM": 300
   },
   {
    "nameInTerms": "室蘭",
    "lat": 42.3179,
    "lng": 140.9758,
    "radiusM": 300
   }
  ]
 },
 "jrh_hokkaido_shinkansen": {
  "note": "北海道新幹線 新青森～新函館北斗（官方範圍圖）",
  "stations": [
   {
    "nameInTerms": "新青森",
    "lat": 40.8281,
    "lng": 140.69347,
    "radiusM": 300
   },
   {
    "nameInTerms": "奥津軽いまべつ",
    "lat": 41.14485,
    "lng": 140.5157,
    "radiusM": 300
   },
   {
    "nameInTerms": "木古内",
    "lat": 41.67848,
    "lng": 140.43415,
    "radiusM": 300
   },
   {
    "nameInTerms": "新函館北斗",
    "lat": 41.90463,
    "lng": 140.64865,
    "radiusM": 300
   }
  ]
 },
 "etr_naoetsu_arai": {
  "note": "越後心動鐵道 直江津～新井",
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
   },
   {
    "nameInTerms": "北新井",
    "lat": 37.0529,
    "lng": 138.25771,
    "radiusM": 300
   },
   {
    "nameInTerms": "新井",
    "lat": 37.02674,
    "lng": 138.25563,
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
 },
 "jre_tokyo_wide": {
  "note": "JR 東日本 東京廣域範圍（JR TOKYO Wide Pass 官方路線圖）",
  "stations": [
   {
    "nameInTerms": "大宮",
    "lat": 35.90625,
    "lng": 139.62306,
    "radiusM": 300
   },
   {
    "nameInTerms": "熊谷",
    "lat": 36.1395,
    "lng": 139.38965,
    "radiusM": 300
   },
   {
    "nameInTerms": "本庄早稲田",
    "lat": 36.21869,
    "lng": 139.17973,
    "radiusM": 300
   },
   {
    "nameInTerms": "高崎",
    "lat": 36.32296,
    "lng": 139.01299,
    "radiusM": 300
   },
   {
    "nameInTerms": "上毛高原",
    "lat": 36.69306,
    "lng": 138.97758,
    "radiusM": 300
   },
   {
    "nameInTerms": "越後湯沢",
    "lat": 36.93544,
    "lng": 138.8095,
    "radiusM": 300
   },
   {
    "nameInTerms": "高崎問屋町",
    "lat": 36.34614,
    "lng": 139.01723,
    "radiusM": 300
   },
   {
    "nameInTerms": "井野",
    "lat": 36.35744,
    "lng": 139.02327,
    "radiusM": 300
   },
   {
    "nameInTerms": "新前橋",
    "lat": 36.379,
    "lng": 139.047,
    "radiusM": 300
   },
   {
    "nameInTerms": "群馬総社",
    "lat": 36.41551,
    "lng": 139.03229,
    "radiusM": 300
   },
   {
    "nameInTerms": "八木原",
    "lat": 36.46379,
    "lng": 139.01925,
    "radiusM": 300
   },
   {
    "nameInTerms": "敷島",
    "lat": 36.53755,
    "lng": 139.03393,
    "radiusM": 300
   },
   {
    "nameInTerms": "津久田",
    "lat": 36.56103,
    "lng": 139.04287,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩本",
    "lat": 36.6022,
    "lng": 139.0476,
    "radiusM": 300
   },
   {
    "nameInTerms": "沼田",
    "lat": 36.6423,
    "lng": 139.03564,
    "radiusM": 300
   },
   {
    "nameInTerms": "後閑",
    "lat": 36.67955,
    "lng": 139.00011,
    "radiusM": 300
   },
   {
    "nameInTerms": "上牧",
    "lat": 36.73563,
    "lng": 138.98456,
    "radiusM": 300
   },
   {
    "nameInTerms": "水上",
    "lat": 36.7791,
    "lng": 138.96925,
    "radiusM": 300
   },
   {
    "nameInTerms": "湯檜曽",
    "lat": 36.80294,
    "lng": 138.98581,
    "radiusM": 300
   },
   {
    "nameInTerms": "土合",
    "lat": 36.83037,
    "lng": 138.96518,
    "radiusM": 300
   },
   {
    "nameInTerms": "土樽",
    "lat": 36.87527,
    "lng": 138.86159,
    "radiusM": 300
   },
   {
    "nameInTerms": "越後中里",
    "lat": 36.91032,
    "lng": 138.84851,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩原スキー場前",
    "lat": 36.92422,
    "lng": 138.83936,
    "radiusM": 300
   },
   {
    "nameInTerms": "越後湯沢",
    "lat": 36.93576,
    "lng": 138.8096,
    "radiusM": 300
   },
   {
    "nameInTerms": "ガーラ湯沢",
    "lat": 36.95016,
    "lng": 138.79949,
    "radiusM": 300
   },
   {
    "nameInTerms": "あしかがフラワーパーク",
    "lat": 36.31517,
    "lng": 139.51846,
    "radiusM": 300
   },
   {
    "nameInTerms": "富田",
    "lat": 36.31618,
    "lng": 139.52879,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐野",
    "lat": 36.31656,
    "lng": 139.5789,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩舟",
    "lat": 36.32657,
    "lng": 139.65792,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊勢崎",
    "lat": 36.32688,
    "lng": 139.19331,
    "radiusM": 300
   },
   {
    "nameInTerms": "足利",
    "lat": 36.33187,
    "lng": 139.45635,
    "radiusM": 300
   },
   {
    "nameInTerms": "大平下",
    "lat": 36.34434,
    "lng": 139.69725,
    "radiusM": 300
   },
   {
    "nameInTerms": "山前",
    "lat": 36.34739,
    "lng": 139.41127,
    "radiusM": 300
   },
   {
    "nameInTerms": "思川",
    "lat": 36.35105,
    "lng": 139.78113,
    "radiusM": 300
   },
   {
    "nameInTerms": "駒形",
    "lat": 36.35411,
    "lng": 139.13954,
    "radiusM": 300
   },
   {
    "nameInTerms": "国定",
    "lat": 36.359,
    "lng": 139.24246,
    "radiusM": 300
   },
   {
    "nameInTerms": "前橋大島",
    "lat": 36.3709,
    "lng": 139.10902,
    "radiusM": 300
   },
   {
    "nameInTerms": "栃木",
    "lat": 36.37194,
    "lng": 139.73102,
    "radiusM": 300
   },
   {
    "nameInTerms": "小俣",
    "lat": 36.37499,
    "lng": 139.37443,
    "radiusM": 300
   },
   {
    "nameInTerms": "前橋",
    "lat": 36.38347,
    "lng": 139.07337,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩宿",
    "lat": 36.39589,
    "lng": 139.29712,
    "radiusM": 300
   },
   {
    "nameInTerms": "桐生",
    "lat": 36.41111,
    "lng": 139.33322,
    "radiusM": 300
   },
   {
    "nameInTerms": "初狩",
    "lat": 35.59434,
    "lng": 138.88373,
    "radiusM": 300
   },
   {
    "nameInTerms": "笹子",
    "lat": 35.60396,
    "lng": 138.82537,
    "radiusM": 300
   },
   {
    "nameInTerms": "梁川",
    "lat": 35.60627,
    "lng": 139.0373,
    "radiusM": 300
   },
   {
    "nameInTerms": "鳥沢",
    "lat": 35.60804,
    "lng": 139.00349,
    "radiusM": 300
   },
   {
    "nameInTerms": "猿橋",
    "lat": 35.61289,
    "lng": 138.96838,
    "radiusM": 300
   },
   {
    "nameInTerms": "大月",
    "lat": 35.61325,
    "lng": 138.94257,
    "radiusM": 300
   },
   {
    "nameInTerms": "四方津",
    "lat": 35.61414,
    "lng": 139.07366,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤野",
    "lat": 35.61599,
    "lng": 139.15133,
    "radiusM": 300
   },
   {
    "nameInTerms": "相模湖",
    "lat": 35.61731,
    "lng": 139.18852,
    "radiusM": 300
   },
   {
    "nameInTerms": "上野原",
    "lat": 35.61844,
    "lng": 139.11541,
    "radiusM": 300
   },
   {
    "nameInTerms": "甲斐大和",
    "lat": 35.63938,
    "lng": 138.78163,
    "radiusM": 300
   },
   {
    "nameInTerms": "高尾",
    "lat": 35.64238,
    "lng": 139.28263,
    "radiusM": 300
   },
   {
    "nameInTerms": "八王子",
    "lat": 35.6555,
    "lng": 139.33882,
    "radiusM": 300
   },
   {
    "nameInTerms": "西八王子",
    "lat": 35.65628,
    "lng": 139.312,
    "radiusM": 300
   },
   {
    "nameInTerms": "石和温泉",
    "lat": 35.65752,
    "lng": 138.63448,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊田",
    "lat": 35.65945,
    "lng": 139.38145,
    "radiusM": 300
   },
   {
    "nameInTerms": "酒折",
    "lat": 35.65959,
    "lng": 138.59933,
    "radiusM": 300
   },
   {
    "nameInTerms": "甲府",
    "lat": 35.66712,
    "lng": 138.56876,
    "radiusM": 300
   },
   {
    "nameInTerms": "竜王",
    "lat": 35.66868,
    "lng": 138.51935,
    "radiusM": 300
   },
   {
    "nameInTerms": "勝沼ぶどう郷",
    "lat": 35.67284,
    "lng": 138.74325,
    "radiusM": 300
   },
   {
    "nameInTerms": "春日居町",
    "lat": 35.67347,
    "lng": 138.65898,
    "radiusM": 300
   },
   {
    "nameInTerms": "日野",
    "lat": 35.67855,
    "lng": 139.39343,
    "radiusM": 300
   },
   {
    "nameInTerms": "信濃町",
    "lat": 35.67995,
    "lng": 139.7211,
    "radiusM": 300
   },
   {
    "nameInTerms": "千駄ヶ谷",
    "lat": 35.6812,
    "lng": 139.71153,
    "radiusM": 300
   },
   {
    "nameInTerms": "山梨市",
    "lat": 35.68501,
    "lng": 138.68297,
    "radiusM": 300
   },
   {
    "nameInTerms": "四ツ谷",
    "lat": 35.68565,
    "lng": 139.73053,
    "radiusM": 300
   },
   {
    "nameInTerms": "塩崎",
    "lat": 35.68772,
    "lng": 138.48782,
    "radiusM": 300
   },
   {
    "nameInTerms": "市ヶ谷",
    "lat": 35.69115,
    "lng": 139.73532,
    "radiusM": 300
   },
   {
    "nameInTerms": "神田",
    "lat": 35.69177,
    "lng": 139.77087,
    "radiusM": 300
   },
   {
    "nameInTerms": "東山梨",
    "lat": 35.69434,
    "lng": 138.70306,
    "radiusM": 300
   },
   {
    "nameInTerms": "国立",
    "lat": 35.6992,
    "lng": 139.44642,
    "radiusM": 300
   },
   {
    "nameInTerms": "西国分寺",
    "lat": 35.69973,
    "lng": 139.46593,
    "radiusM": 300
   },
   {
    "nameInTerms": "国分寺",
    "lat": 35.70014,
    "lng": 139.48086,
    "radiusM": 300
   },
   {
    "nameInTerms": "飯田橋",
    "lat": 35.70014,
    "lng": 139.74364,
    "radiusM": 300
   },
   {
    "nameInTerms": "大久保",
    "lat": 35.70063,
    "lng": 139.69745,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵小金井",
    "lat": 35.70103,
    "lng": 139.50593,
    "radiusM": 300
   },
   {
    "nameInTerms": "東小金井",
    "lat": 35.70156,
    "lng": 139.52376,
    "radiusM": 300
   },
   {
    "nameInTerms": "水道橋",
    "lat": 35.702,
    "lng": 139.75375,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵境",
    "lat": 35.70209,
    "lng": 139.54355,
    "radiusM": 300
   },
   {
    "nameInTerms": "三鷹",
    "lat": 35.70269,
    "lng": 139.56064,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉祥寺",
    "lat": 35.70314,
    "lng": 139.57981,
    "radiusM": 300
   },
   {
    "nameInTerms": "西荻窪",
    "lat": 35.70378,
    "lng": 139.59945,
    "radiusM": 300
   },
   {
    "nameInTerms": "荻窪",
    "lat": 35.70443,
    "lng": 139.62025,
    "radiusM": 300
   },
   {
    "nameInTerms": "阿佐ヶ谷",
    "lat": 35.70488,
    "lng": 139.63586,
    "radiusM": 300
   },
   {
    "nameInTerms": "高円寺",
    "lat": 35.70532,
    "lng": 139.6497,
    "radiusM": 300
   },
   {
    "nameInTerms": "塩山",
    "lat": 35.70537,
    "lng": 138.73476,
    "radiusM": 300
   },
   {
    "nameInTerms": "中野",
    "lat": 35.70575,
    "lng": 139.66576,
    "radiusM": 300
   },
   {
    "nameInTerms": "東中野",
    "lat": 35.70625,
    "lng": 139.68508,
    "radiusM": 300
   },
   {
    "nameInTerms": "韮崎",
    "lat": 35.7096,
    "lng": 138.45143,
    "radiusM": 300
   },
   {
    "nameInTerms": "新府",
    "lat": 35.73686,
    "lng": 138.43316,
    "radiusM": 300
   },
   {
    "nameInTerms": "穴山",
    "lat": 35.75105,
    "lng": 138.41388,
    "radiusM": 300
   },
   {
    "nameInTerms": "日野春",
    "lat": 35.79071,
    "lng": 138.3943,
    "radiusM": 300
   },
   {
    "nameInTerms": "長坂",
    "lat": 35.82717,
    "lng": 138.36646,
    "radiusM": 300
   },
   {
    "nameInTerms": "上総亀山",
    "lat": 35.23319,
    "lng": 140.08951,
    "radiusM": 300
   },
   {
    "nameInTerms": "上総松丘",
    "lat": 35.25821,
    "lng": 140.06403,
    "radiusM": 300
   },
   {
    "nameInTerms": "平山",
    "lat": 35.27429,
    "lng": 140.06466,
    "radiusM": 300
   },
   {
    "nameInTerms": "久留里",
    "lat": 35.29579,
    "lng": 140.0756,
    "radiusM": 300
   },
   {
    "nameInTerms": "俵田",
    "lat": 35.31462,
    "lng": 140.06142,
    "radiusM": 300
   },
   {
    "nameInTerms": "小櫃",
    "lat": 35.32825,
    "lng": 140.05978,
    "radiusM": 300
   },
   {
    "nameInTerms": "下郡",
    "lat": 35.35499,
    "lng": 140.05541,
    "radiusM": 300
   },
   {
    "nameInTerms": "馬来田",
    "lat": 35.36682,
    "lng": 140.05851,
    "radiusM": 300
   },
   {
    "nameInTerms": "木更津",
    "lat": 35.38162,
    "lng": 139.92613,
    "radiusM": 300
   },
   {
    "nameInTerms": "東横田",
    "lat": 35.38616,
    "lng": 140.03594,
    "radiusM": 300
   },
   {
    "nameInTerms": "横田",
    "lat": 35.38621,
    "lng": 140.02013,
    "radiusM": 300
   },
   {
    "nameInTerms": "東清川",
    "lat": 35.39,
    "lng": 139.9859,
    "radiusM": 300
   },
   {
    "nameInTerms": "上総清川",
    "lat": 35.39083,
    "lng": 139.96564,
    "radiusM": 300
   },
   {
    "nameInTerms": "祇園",
    "lat": 35.39162,
    "lng": 139.94839,
    "radiusM": 300
   },
   {
    "nameInTerms": "拝島",
    "lat": 35.72119,
    "lng": 139.34347,
    "radiusM": 300
   },
   {
    "nameInTerms": "東秋留",
    "lat": 35.72593,
    "lng": 139.31167,
    "radiusM": 300
   },
   {
    "nameInTerms": "秋川",
    "lat": 35.72805,
    "lng": 139.28675,
    "radiusM": 300
   },
   {
    "nameInTerms": "熊川",
    "lat": 35.72829,
    "lng": 139.33573,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵引田",
    "lat": 35.72969,
    "lng": 139.27008,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵増戸",
    "lat": 35.73096,
    "lng": 139.2563,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵五日市",
    "lat": 35.73215,
    "lng": 139.22812,
    "radiusM": 300
   },
   {
    "nameInTerms": "千葉みなと",
    "lat": 35.60671,
    "lng": 140.1028,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲毛海岸",
    "lat": 35.62952,
    "lng": 140.07385,
    "radiusM": 300
   },
   {
    "nameInTerms": "舞浜",
    "lat": 35.63616,
    "lng": 139.88372,
    "radiusM": 300
   },
   {
    "nameInTerms": "検見川浜",
    "lat": 35.63717,
    "lng": 140.05909,
    "radiusM": 300
   },
   {
    "nameInTerms": "葛西臨海公園",
    "lat": 35.64417,
    "lng": 139.86148,
    "radiusM": 300
   },
   {
    "nameInTerms": "新木場",
    "lat": 35.64599,
    "lng": 139.82684,
    "radiusM": 300
   },
   {
    "nameInTerms": "海浜幕張",
    "lat": 35.6484,
    "lng": 140.04199,
    "radiusM": 300
   },
   {
    "nameInTerms": "新浦安",
    "lat": 35.64952,
    "lng": 139.91253,
    "radiusM": 300
   },
   {
    "nameInTerms": "幕張豊砂",
    "lat": 35.65816,
    "lng": 140.02707,
    "radiusM": 300
   },
   {
    "nameInTerms": "潮見",
    "lat": 35.65887,
    "lng": 139.81717,
    "radiusM": 300
   },
   {
    "nameInTerms": "市川塩浜",
    "lat": 35.66648,
    "lng": 139.92365,
    "radiusM": 300
   },
   {
    "nameInTerms": "新習志野",
    "lat": 35.6674,
    "lng": 140.01298,
    "radiusM": 300
   },
   {
    "nameInTerms": "越中島",
    "lat": 35.668,
    "lng": 139.7925,
    "radiusM": 300
   },
   {
    "nameInTerms": "八丁堀",
    "lat": 35.67462,
    "lng": 139.77799,
    "radiusM": 300
   },
   {
    "nameInTerms": "東京",
    "lat": 35.67769,
    "lng": 139.76524,
    "radiusM": 300
   },
   {
    "nameInTerms": "南船橋",
    "lat": 35.68167,
    "lng": 139.9957,
    "radiusM": 300
   },
   {
    "nameInTerms": "二俣新町",
    "lat": 35.69132,
    "lng": 139.95955,
    "radiusM": 300
   },
   {
    "nameInTerms": "西船橋",
    "lat": 35.70722,
    "lng": 139.95953,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊東",
    "lat": 34.97483,
    "lng": 139.09211,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇佐美",
    "lat": 35.00563,
    "lng": 139.07978,
    "radiusM": 300
   },
   {
    "nameInTerms": "網代",
    "lat": 35.04349,
    "lng": 139.08111,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊豆多賀",
    "lat": 35.05944,
    "lng": 139.0669,
    "radiusM": 300
   },
   {
    "nameInTerms": "来宮",
    "lat": 35.09872,
    "lng": 139.06557,
    "radiusM": 300
   },
   {
    "nameInTerms": "熱海",
    "lat": 35.10356,
    "lng": 139.07783,
    "radiusM": 300
   },
   {
    "nameInTerms": "磯部",
    "lat": 36.29837,
    "lng": 138.84967,
    "radiusM": 300
   },
   {
    "nameInTerms": "松井田",
    "lat": 36.30916,
    "lng": 138.79765,
    "radiusM": 300
   },
   {
    "nameInTerms": "西松井田",
    "lat": 36.31608,
    "lng": 138.78663,
    "radiusM": 300
   },
   {
    "nameInTerms": "安中",
    "lat": 36.33165,
    "lng": 138.91449,
    "radiusM": 300
   },
   {
    "nameInTerms": "横川",
    "lat": 36.33597,
    "lng": 138.7379,
    "radiusM": 300
   },
   {
    "nameInTerms": "北八王子",
    "lat": 35.66927,
    "lng": 139.3634,
    "radiusM": 300
   },
   {
    "nameInTerms": "小宮",
    "lat": 35.68591,
    "lng": 139.36844,
    "radiusM": 300
   },
   {
    "nameInTerms": "拝島",
    "lat": 35.72133,
    "lng": 139.34373,
    "radiusM": 300
   },
   {
    "nameInTerms": "東福生",
    "lat": 35.74583,
    "lng": 139.3359,
    "radiusM": 300
   },
   {
    "nameInTerms": "箱根ヶ崎",
    "lat": 35.7717,
    "lng": 139.34673,
    "radiusM": 300
   },
   {
    "nameInTerms": "金子",
    "lat": 35.81082,
    "lng": 139.32861,
    "radiusM": 300
   },
   {
    "nameInTerms": "東飯能",
    "lat": 35.85302,
    "lng": 139.32613,
    "radiusM": 300
   },
   {
    "nameInTerms": "毛呂",
    "lat": 35.94074,
    "lng": 139.30934,
    "radiusM": 300
   },
   {
    "nameInTerms": "越生",
    "lat": 35.96287,
    "lng": 139.29926,
    "radiusM": 300
   },
   {
    "nameInTerms": "明覚",
    "lat": 36.00357,
    "lng": 139.28922,
    "radiusM": 300
   },
   {
    "nameInTerms": "小川町",
    "lat": 36.059,
    "lng": 139.26069,
    "radiusM": 300
   },
   {
    "nameInTerms": "竹沢",
    "lat": 36.0755,
    "lng": 139.22995,
    "radiusM": 300
   },
   {
    "nameInTerms": "折原",
    "lat": 36.09618,
    "lng": 139.19532,
    "radiusM": 300
   },
   {
    "nameInTerms": "寄居",
    "lat": 36.11785,
    "lng": 139.19352,
    "radiusM": 300
   },
   {
    "nameInTerms": "用土",
    "lat": 36.15385,
    "lng": 139.20064,
    "radiusM": 300
   },
   {
    "nameInTerms": "松久",
    "lat": 36.17307,
    "lng": 139.1821,
    "radiusM": 300
   },
   {
    "nameInTerms": "児玉",
    "lat": 36.19284,
    "lng": 139.13571,
    "radiusM": 300
   },
   {
    "nameInTerms": "丹荘",
    "lat": 36.21646,
    "lng": 139.10258,
    "radiusM": 300
   },
   {
    "nameInTerms": "群馬藤岡",
    "lat": 36.25032,
    "lng": 139.08346,
    "radiusM": 300
   },
   {
    "nameInTerms": "北藤岡",
    "lat": 36.28213,
    "lng": 139.08146,
    "radiusM": 300
   },
   {
    "nameInTerms": "千倉",
    "lat": 34.97678,
    "lng": 139.95453,
    "radiusM": 300
   },
   {
    "nameInTerms": "千歳",
    "lat": 34.99135,
    "lng": 139.96628,
    "radiusM": 300
   },
   {
    "nameInTerms": "館山",
    "lat": 34.99591,
    "lng": 139.86199,
    "radiusM": 300
   },
   {
    "nameInTerms": "九重",
    "lat": 34.99751,
    "lng": 139.9114,
    "radiusM": 300
   },
   {
    "nameInTerms": "南三原",
    "lat": 35.02119,
    "lng": 139.97907,
    "radiusM": 300
   },
   {
    "nameInTerms": "那古船形",
    "lat": 35.02904,
    "lng": 139.8514,
    "radiusM": 300
   },
   {
    "nameInTerms": "和田浦",
    "lat": 35.04171,
    "lng": 140.01961,
    "radiusM": 300
   },
   {
    "nameInTerms": "富浦",
    "lat": 35.04623,
    "lng": 139.83776,
    "radiusM": 300
   },
   {
    "nameInTerms": "江見",
    "lat": 35.0625,
    "lng": 140.06114,
    "radiusM": 300
   },
   {
    "nameInTerms": "太海",
    "lat": 35.08149,
    "lng": 140.09623,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩井",
    "lat": 35.09305,
    "lng": 139.84987,
    "radiusM": 300
   },
   {
    "nameInTerms": "安房勝山",
    "lat": 35.11406,
    "lng": 139.83341,
    "radiusM": 300
   },
   {
    "nameInTerms": "保田",
    "lat": 35.14146,
    "lng": 139.83816,
    "radiusM": 300
   },
   {
    "nameInTerms": "浜金谷",
    "lat": 35.16819,
    "lng": 139.82226,
    "radiusM": 300
   },
   {
    "nameInTerms": "竹岡",
    "lat": 35.19759,
    "lng": 139.83003,
    "radiusM": 300
   },
   {
    "nameInTerms": "上総湊",
    "lat": 35.22183,
    "lng": 139.87099,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐貫町",
    "lat": 35.25999,
    "lng": 139.87614,
    "radiusM": 300
   },
   {
    "nameInTerms": "大貫",
    "lat": 35.29162,
    "lng": 139.85563,
    "radiusM": 300
   },
   {
    "nameInTerms": "青堀",
    "lat": 35.33056,
    "lng": 139.85888,
    "radiusM": 300
   },
   {
    "nameInTerms": "君津",
    "lat": 35.33359,
    "lng": 139.89572,
    "radiusM": 300
   },
   {
    "nameInTerms": "巌根",
    "lat": 35.41478,
    "lng": 139.93381,
    "radiusM": 300
   },
   {
    "nameInTerms": "袖ヶ浦",
    "lat": 35.43191,
    "lng": 139.95721,
    "radiusM": 300
   },
   {
    "nameInTerms": "長浦",
    "lat": 35.45029,
    "lng": 139.99543,
    "radiusM": 300
   },
   {
    "nameInTerms": "姉ヶ崎",
    "lat": 35.47863,
    "lng": 140.0419,
    "radiusM": 300
   },
   {
    "nameInTerms": "五井",
    "lat": 35.51311,
    "lng": 140.08974,
    "radiusM": 300
   },
   {
    "nameInTerms": "八幡宿",
    "lat": 35.53616,
    "lng": 140.12004,
    "radiusM": 300
   },
   {
    "nameInTerms": "浜野",
    "lat": 35.5521,
    "lng": 140.13218,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐久平",
    "lat": 36.27815,
    "lng": 138.46465,
    "radiusM": 300
   },
   {
    "nameInTerms": "軽井沢",
    "lat": 36.3426,
    "lng": 138.63498,
    "radiusM": 300
   },
   {
    "nameInTerms": "安中榛名",
    "lat": 36.36252,
    "lng": 138.8492,
    "radiusM": 300
   },
   {
    "nameInTerms": "小田栄",
    "lat": 35.51441,
    "lng": 139.70508,
    "radiusM": 300
   },
   {
    "nameInTerms": "川崎新町",
    "lat": 35.51833,
    "lng": 139.69926,
    "radiusM": 300
   },
   {
    "nameInTerms": "八丁畷",
    "lat": 35.52307,
    "lng": 139.69137,
    "radiusM": 300
   },
   {
    "nameInTerms": "尻手",
    "lat": 35.53097,
    "lng": 139.6843,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢向",
    "lat": 35.53936,
    "lng": 139.68042,
    "radiusM": 300
   },
   {
    "nameInTerms": "鹿島田",
    "lat": 35.55146,
    "lng": 139.67498,
    "radiusM": 300
   },
   {
    "nameInTerms": "平間",
    "lat": 35.56056,
    "lng": 139.67109,
    "radiusM": 300
   },
   {
    "nameInTerms": "向河原",
    "lat": 35.57218,
    "lng": 139.66729,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵小杉",
    "lat": 35.57657,
    "lng": 139.6597,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵中原",
    "lat": 35.58056,
    "lng": 139.64214,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵新城",
    "lat": 35.58742,
    "lng": 139.62909,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵溝ノ口",
    "lat": 35.59882,
    "lng": 139.61138,
    "radiusM": 300
   },
   {
    "nameInTerms": "津田山",
    "lat": 35.60365,
    "lng": 139.60072,
    "radiusM": 300
   },
   {
    "nameInTerms": "久地",
    "lat": 35.61011,
    "lng": 139.59307,
    "radiusM": 300
   },
   {
    "nameInTerms": "宿河原",
    "lat": 35.61542,
    "lng": 139.57954,
    "radiusM": 300
   },
   {
    "nameInTerms": "登戸",
    "lat": 35.62069,
    "lng": 139.57026,
    "radiusM": 300
   },
   {
    "nameInTerms": "中野島",
    "lat": 35.63002,
    "lng": 139.55108,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲田堤",
    "lat": 35.63341,
    "lng": 139.53593,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢野口",
    "lat": 35.64173,
    "lng": 139.52043,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲城長沼",
    "lat": 35.64428,
    "lng": 139.50261,
    "radiusM": 300
   },
   {
    "nameInTerms": "南多摩",
    "lat": 35.64922,
    "lng": 139.48955,
    "radiusM": 300
   },
   {
    "nameInTerms": "府中本町",
    "lat": 35.66588,
    "lng": 139.47726,
    "radiusM": 300
   },
   {
    "nameInTerms": "分倍河原",
    "lat": 35.66842,
    "lng": 139.46891,
    "radiusM": 300
   },
   {
    "nameInTerms": "西府",
    "lat": 35.67094,
    "lng": 139.45739,
    "radiusM": 300
   },
   {
    "nameInTerms": "谷保",
    "lat": 35.68138,
    "lng": 139.44678,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢川",
    "lat": 35.68507,
    "lng": 139.43159,
    "radiusM": 300
   },
   {
    "nameInTerms": "西国立",
    "lat": 35.69379,
    "lng": 139.4239,
    "radiusM": 300
   },
   {
    "nameInTerms": "渋川",
    "lat": 36.49123,
    "lng": 139.00879,
    "radiusM": 300
   },
   {
    "nameInTerms": "大前",
    "lat": 36.51358,
    "lng": 138.52902,
    "radiusM": 300
   },
   {
    "nameInTerms": "金島",
    "lat": 36.52958,
    "lng": 138.97642,
    "radiusM": 300
   },
   {
    "nameInTerms": "万座・鹿沢口",
    "lat": 36.53202,
    "lng": 138.5514,
    "radiusM": 300
   },
   {
    "nameInTerms": "祖母島",
    "lat": 36.54074,
    "lng": 138.95706,
    "radiusM": 300
   },
   {
    "nameInTerms": "袋倉",
    "lat": 36.54402,
    "lng": 138.57917,
    "radiusM": 300
   },
   {
    "nameInTerms": "川原湯温泉",
    "lat": 36.54509,
    "lng": 138.69723,
    "radiusM": 300
   },
   {
    "nameInTerms": "長野原草津口",
    "lat": 36.54651,
    "lng": 138.64965,
    "radiusM": 300
   },
   {
    "nameInTerms": "郷原",
    "lat": 36.54873,
    "lng": 138.8011,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽根尾",
    "lat": 36.55016,
    "lng": 138.6055,
    "radiusM": 300
   },
   {
    "nameInTerms": "小野上",
    "lat": 36.55248,
    "lng": 138.92223,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢倉",
    "lat": 36.55275,
    "lng": 138.78425,
    "radiusM": 300
   },
   {
    "nameInTerms": "群馬大津",
    "lat": 36.55381,
    "lng": 138.62809,
    "radiusM": 300
   },
   {
    "nameInTerms": "小野上温泉",
    "lat": 36.5569,
    "lng": 138.90431,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩島",
    "lat": 36.56324,
    "lng": 138.75993,
    "radiusM": 300
   },
   {
    "nameInTerms": "市城",
    "lat": 36.57064,
    "lng": 138.88228,
    "radiusM": 300
   },
   {
    "nameInTerms": "群馬原町",
    "lat": 36.5717,
    "lng": 138.82416,
    "radiusM": 300
   },
   {
    "nameInTerms": "中之条",
    "lat": 36.58541,
    "lng": 138.85148,
    "radiusM": 300
   },
   {
    "nameInTerms": "安房鴨川",
    "lat": 35.10762,
    "lng": 140.10371,
    "radiusM": 300
   },
   {
    "nameInTerms": "行川アイランド",
    "lat": 35.11825,
    "lng": 140.22571,
    "radiusM": 300
   },
   {
    "nameInTerms": "安房天津",
    "lat": 35.12579,
    "lng": 140.15474,
    "radiusM": 300
   },
   {
    "nameInTerms": "安房小湊",
    "lat": 35.12864,
    "lng": 140.18977,
    "radiusM": 300
   },
   {
    "nameInTerms": "上総興津",
    "lat": 35.13721,
    "lng": 140.25047,
    "radiusM": 300
   },
   {
    "nameInTerms": "鵜原",
    "lat": 35.14125,
    "lng": 140.27896,
    "radiusM": 300
   },
   {
    "nameInTerms": "勝浦",
    "lat": 35.15262,
    "lng": 140.31197,
    "radiusM": 300
   },
   {
    "nameInTerms": "御宿",
    "lat": 35.18754,
    "lng": 140.35145,
    "radiusM": 300
   },
   {
    "nameInTerms": "浪花",
    "lat": 35.22263,
    "lng": 140.37914,
    "radiusM": 300
   },
   {
    "nameInTerms": "大原",
    "lat": 35.25101,
    "lng": 140.39103,
    "radiusM": 300
   },
   {
    "nameInTerms": "三門",
    "lat": 35.28292,
    "lng": 140.39145,
    "radiusM": 300
   },
   {
    "nameInTerms": "長者町",
    "lat": 35.29626,
    "lng": 140.38481,
    "radiusM": 300
   },
   {
    "nameInTerms": "太東",
    "lat": 35.32009,
    "lng": 140.38129,
    "radiusM": 300
   },
   {
    "nameInTerms": "東浪見",
    "lat": 35.34677,
    "lng": 140.37665,
    "radiusM": 300
   },
   {
    "nameInTerms": "上総一ノ宮",
    "lat": 35.37468,
    "lng": 140.36552,
    "radiusM": 300
   },
   {
    "nameInTerms": "八積",
    "lat": 35.40395,
    "lng": 140.34535,
    "radiusM": 300
   },
   {
    "nameInTerms": "茂原",
    "lat": 35.42683,
    "lng": 140.30407,
    "radiusM": 300
   },
   {
    "nameInTerms": "新茂原",
    "lat": 35.44943,
    "lng": 140.29971,
    "radiusM": 300
   },
   {
    "nameInTerms": "本納",
    "lat": 35.48216,
    "lng": 140.30757,
    "radiusM": 300
   },
   {
    "nameInTerms": "永田",
    "lat": 35.50324,
    "lng": 140.31127,
    "radiusM": 300
   },
   {
    "nameInTerms": "大網",
    "lat": 35.52243,
    "lng": 140.31109,
    "radiusM": 300
   },
   {
    "nameInTerms": "土気",
    "lat": 35.53092,
    "lng": 140.26977,
    "radiusM": 300
   },
   {
    "nameInTerms": "誉田",
    "lat": 35.547,
    "lng": 140.21379,
    "radiusM": 300
   },
   {
    "nameInTerms": "鎌取",
    "lat": 35.56265,
    "lng": 140.17875,
    "radiusM": 300
   },
   {
    "nameInTerms": "蘇我",
    "lat": 35.58216,
    "lng": 140.13074,
    "radiusM": 300
   },
   {
    "nameInTerms": "本千葉",
    "lat": 35.60062,
    "lng": 140.12142,
    "radiusM": 300
   },
   {
    "nameInTerms": "千葉",
    "lat": 35.61315,
    "lng": 140.11308,
    "radiusM": 300
   },
   {
    "nameInTerms": "小淵沢",
    "lat": 35.8638,
    "lng": 138.31642,
    "radiusM": 300
   },
   {
    "nameInTerms": "甲斐小泉",
    "lat": 35.87955,
    "lng": 138.35939,
    "radiusM": 300
   },
   {
    "nameInTerms": "甲斐大泉",
    "lat": 35.89632,
    "lng": 138.40967,
    "radiusM": 300
   },
   {
    "nameInTerms": "清里",
    "lat": 35.91915,
    "lng": 138.43663,
    "radiusM": 300
   },
   {
    "nameInTerms": "野辺山",
    "lat": 35.95532,
    "lng": 138.47449,
    "radiusM": 300
   },
   {
    "nameInTerms": "信濃川上",
    "lat": 35.97588,
    "lng": 138.52708,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐久広瀬",
    "lat": 36.00368,
    "lng": 138.51939,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐久海ノ口",
    "lat": 36.02119,
    "lng": 138.49082,
    "radiusM": 300
   },
   {
    "nameInTerms": "海尻",
    "lat": 36.04131,
    "lng": 138.47356,
    "radiusM": 300
   },
   {
    "nameInTerms": "松原湖",
    "lat": 36.061,
    "lng": 138.47055,
    "radiusM": 300
   },
   {
    "nameInTerms": "小海",
    "lat": 36.08867,
    "lng": 138.48289,
    "radiusM": 300
   },
   {
    "nameInTerms": "馬流",
    "lat": 36.10184,
    "lng": 138.48598,
    "radiusM": 300
   },
   {
    "nameInTerms": "高岩",
    "lat": 36.11574,
    "lng": 138.47753,
    "radiusM": 300
   },
   {
    "nameInTerms": "八千穂",
    "lat": 36.13332,
    "lng": 138.47742,
    "radiusM": 300
   },
   {
    "nameInTerms": "海瀬",
    "lat": 36.15578,
    "lng": 138.48593,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽黒下",
    "lat": 36.1664,
    "lng": 138.48964,
    "radiusM": 300
   },
   {
    "nameInTerms": "青沼",
    "lat": 36.18131,
    "lng": 138.48919,
    "radiusM": 300
   },
   {
    "nameInTerms": "臼田",
    "lat": 36.194,
    "lng": 138.48824,
    "radiusM": 300
   },
   {
    "nameInTerms": "龍岡城",
    "lat": 36.20422,
    "lng": 138.49072,
    "radiusM": 300
   },
   {
    "nameInTerms": "太田部",
    "lat": 36.22033,
    "lng": 138.48777,
    "radiusM": 300
   },
   {
    "nameInTerms": "中込",
    "lat": 36.23064,
    "lng": 138.4794,
    "radiusM": 300
   },
   {
    "nameInTerms": "滑津",
    "lat": 36.23871,
    "lng": 138.47501,
    "radiusM": 300
   },
   {
    "nameInTerms": "北中込",
    "lat": 36.25491,
    "lng": 138.4767,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩村田",
    "lat": 36.27448,
    "lng": 138.47244,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐久平",
    "lat": 36.27757,
    "lng": 138.46331,
    "radiusM": 300
   },
   {
    "nameInTerms": "中佐都",
    "lat": 36.28088,
    "lng": 138.45361,
    "radiusM": 300
   },
   {
    "nameInTerms": "美里",
    "lat": 36.29229,
    "lng": 138.45024,
    "radiusM": 300
   },
   {
    "nameInTerms": "三岡",
    "lat": 36.30418,
    "lng": 138.44844,
    "radiusM": 300
   },
   {
    "nameInTerms": "乙女",
    "lat": 36.3113,
    "lng": 138.44052,
    "radiusM": 300
   },
   {
    "nameInTerms": "東小諸",
    "lat": 36.31701,
    "lng": 138.43209,
    "radiusM": 300
   },
   {
    "nameInTerms": "小諸",
    "lat": 36.32584,
    "lng": 138.42257,
    "radiusM": 300
   },
   {
    "nameInTerms": "大崎",
    "lat": 35.61995,
    "lng": 139.72825,
    "radiusM": 300
   },
   {
    "nameInTerms": "五反田",
    "lat": 35.62629,
    "lng": 139.72352,
    "radiusM": 300
   },
   {
    "nameInTerms": "品川",
    "lat": 35.62814,
    "lng": 139.73854,
    "radiusM": 300
   },
   {
    "nameInTerms": "目黒",
    "lat": 35.63293,
    "lng": 139.71586,
    "radiusM": 300
   },
   {
    "nameInTerms": "恵比寿",
    "lat": 35.64668,
    "lng": 139.71013,
    "radiusM": 300
   },
   {
    "nameInTerms": "渋谷",
    "lat": 35.65811,
    "lng": 139.70168,
    "radiusM": 300
   },
   {
    "nameInTerms": "原宿",
    "lat": 35.67132,
    "lng": 139.70271,
    "radiusM": 300
   },
   {
    "nameInTerms": "代々木",
    "lat": 35.6838,
    "lng": 139.70221,
    "radiusM": 300
   },
   {
    "nameInTerms": "新宿",
    "lat": 35.68973,
    "lng": 139.70074,
    "radiusM": 300
   },
   {
    "nameInTerms": "新大久保",
    "lat": 35.70093,
    "lng": 139.70025,
    "radiusM": 300
   },
   {
    "nameInTerms": "高田馬場",
    "lat": 35.7129,
    "lng": 139.70383,
    "radiusM": 300
   },
   {
    "nameInTerms": "目白",
    "lat": 35.72039,
    "lng": 139.70628,
    "radiusM": 300
   },
   {
    "nameInTerms": "池袋",
    "lat": 35.73028,
    "lng": 139.71108,
    "radiusM": 300
   },
   {
    "nameInTerms": "大塚",
    "lat": 35.73179,
    "lng": 139.72794,
    "radiusM": 300
   },
   {
    "nameInTerms": "巣鴨",
    "lat": 35.73372,
    "lng": 139.74035,
    "radiusM": 300
   },
   {
    "nameInTerms": "駒込",
    "lat": 35.73686,
    "lng": 139.74805,
    "radiusM": 300
   },
   {
    "nameInTerms": "田端",
    "lat": 35.73748,
    "lng": 139.76157,
    "radiusM": 300
   },
   {
    "nameInTerms": "高麗川",
    "lat": 35.89637,
    "lng": 139.33813,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵高萩",
    "lat": 35.90168,
    "lng": 139.37112,
    "radiusM": 300
   },
   {
    "nameInTerms": "南古谷",
    "lat": 35.90318,
    "lng": 139.51916,
    "radiusM": 300
   },
   {
    "nameInTerms": "川越",
    "lat": 35.90668,
    "lng": 139.4832,
    "radiusM": 300
   },
   {
    "nameInTerms": "笠幡",
    "lat": 35.90758,
    "lng": 139.40626,
    "radiusM": 300
   },
   {
    "nameInTerms": "指扇",
    "lat": 35.91696,
    "lng": 139.56497,
    "radiusM": 300
   },
   {
    "nameInTerms": "的場",
    "lat": 35.91754,
    "lng": 139.43541,
    "radiusM": 300
   },
   {
    "nameInTerms": "西川越",
    "lat": 35.91909,
    "lng": 139.45994,
    "radiusM": 300
   },
   {
    "nameInTerms": "西大宮",
    "lat": 35.92196,
    "lng": 139.5789,
    "radiusM": 300
   },
   {
    "nameInTerms": "日進",
    "lat": 35.93153,
    "lng": 139.60606,
    "radiusM": 300
   },
   {
    "nameInTerms": "日暮里",
    "lat": 35.72787,
    "lng": 139.77133,
    "radiusM": 300
   },
   {
    "nameInTerms": "三河島",
    "lat": 35.73338,
    "lng": 139.77707,
    "radiusM": 300
   },
   {
    "nameInTerms": "南千住",
    "lat": 35.73463,
    "lng": 139.79981,
    "radiusM": 300
   },
   {
    "nameInTerms": "北千住",
    "lat": 35.74885,
    "lng": 139.80464,
    "radiusM": 300
   },
   {
    "nameInTerms": "綾瀬",
    "lat": 35.76216,
    "lng": 139.82493,
    "radiusM": 300
   },
   {
    "nameInTerms": "亀有",
    "lat": 35.76654,
    "lng": 139.84755,
    "radiusM": 300
   },
   {
    "nameInTerms": "金町",
    "lat": 35.76951,
    "lng": 139.87039,
    "radiusM": 300
   },
   {
    "nameInTerms": "松戸",
    "lat": 35.7846,
    "lng": 139.9008,
    "radiusM": 300
   },
   {
    "nameInTerms": "北松戸",
    "lat": 35.80036,
    "lng": 139.91163,
    "radiusM": 300
   },
   {
    "nameInTerms": "馬橋",
    "lat": 35.81168,
    "lng": 139.91732,
    "radiusM": 300
   },
   {
    "nameInTerms": "新松戸",
    "lat": 35.82542,
    "lng": 139.92118,
    "radiusM": 300
   },
   {
    "nameInTerms": "北小金",
    "lat": 35.83317,
    "lng": 139.93075,
    "radiusM": 300
   },
   {
    "nameInTerms": "南柏",
    "lat": 35.84469,
    "lng": 139.95428,
    "radiusM": 300
   },
   {
    "nameInTerms": "柏",
    "lat": 35.8621,
    "lng": 139.97095,
    "radiusM": 300
   },
   {
    "nameInTerms": "天王台",
    "lat": 35.87247,
    "lng": 140.04232,
    "radiusM": 300
   },
   {
    "nameInTerms": "我孫子",
    "lat": 35.87284,
    "lng": 140.01042,
    "radiusM": 300
   },
   {
    "nameInTerms": "北柏",
    "lat": 35.87568,
    "lng": 139.98804,
    "radiusM": 300
   },
   {
    "nameInTerms": "取手",
    "lat": 35.89556,
    "lng": 140.06292,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤代",
    "lat": 35.92056,
    "lng": 140.11815,
    "radiusM": 300
   },
   {
    "nameInTerms": "龍ケ崎市",
    "lat": 35.92991,
    "lng": 140.13801,
    "radiusM": 300
   },
   {
    "nameInTerms": "牛久",
    "lat": 35.97518,
    "lng": 140.14102,
    "radiusM": 300
   },
   {
    "nameInTerms": "ひたち野うしく",
    "lat": 36.00748,
    "lng": 140.15833,
    "radiusM": 300
   },
   {
    "nameInTerms": "荒川沖",
    "lat": 36.0306,
    "lng": 140.16598,
    "radiusM": 300
   },
   {
    "nameInTerms": "土浦",
    "lat": 36.07859,
    "lng": 140.20624,
    "radiusM": 300
   },
   {
    "nameInTerms": "神立",
    "lat": 36.12043,
    "lng": 140.24861,
    "radiusM": 300
   },
   {
    "nameInTerms": "高浜",
    "lat": 36.16349,
    "lng": 140.29449,
    "radiusM": 300
   },
   {
    "nameInTerms": "石岡",
    "lat": 36.19149,
    "lng": 140.27976,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽鳥",
    "lat": 36.24754,
    "lng": 140.28677,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩間",
    "lat": 36.29543,
    "lng": 140.27649,
    "radiusM": 300
   },
   {
    "nameInTerms": "友部",
    "lat": 36.35046,
    "lng": 140.30602,
    "radiusM": 300
   },
   {
    "nameInTerms": "内原",
    "lat": 36.37004,
    "lng": 140.35263,
    "radiusM": 300
   },
   {
    "nameInTerms": "水戸",
    "lat": 36.37086,
    "lng": 140.47721,
    "radiusM": 300
   },
   {
    "nameInTerms": "偕楽園",
    "lat": 36.37303,
    "lng": 140.45634,
    "radiusM": 300
   },
   {
    "nameInTerms": "赤塚",
    "lat": 36.38175,
    "lng": 140.41516,
    "radiusM": 300
   },
   {
    "nameInTerms": "勝田",
    "lat": 36.39408,
    "lng": 140.52421,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐和",
    "lat": 36.43047,
    "lng": 140.54051,
    "radiusM": 300
   },
   {
    "nameInTerms": "東海",
    "lat": 36.4655,
    "lng": 140.56603,
    "radiusM": 300
   },
   {
    "nameInTerms": "大甕",
    "lat": 36.51292,
    "lng": 140.61944,
    "radiusM": 300
   },
   {
    "nameInTerms": "常陸多賀",
    "lat": 36.55212,
    "lng": 140.63271,
    "radiusM": 300
   },
   {
    "nameInTerms": "日立",
    "lat": 36.59032,
    "lng": 140.6618,
    "radiusM": 300
   },
   {
    "nameInTerms": "小木津",
    "lat": 36.63664,
    "lng": 140.6753,
    "radiusM": 300
   },
   {
    "nameInTerms": "十王",
    "lat": 36.67138,
    "lng": 140.68595,
    "radiusM": 300
   },
   {
    "nameInTerms": "高萩",
    "lat": 36.71434,
    "lng": 140.71695,
    "radiusM": 300
   },
   {
    "nameInTerms": "南中郷",
    "lat": 36.75334,
    "lng": 140.72901,
    "radiusM": 300
   },
   {
    "nameInTerms": "磯原",
    "lat": 36.79071,
    "lng": 140.74634,
    "radiusM": 300
   },
   {
    "nameInTerms": "大津港",
    "lat": 36.84606,
    "lng": 140.77801,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐倉",
    "lat": 35.70974,
    "lng": 140.22679,
    "radiusM": 300
   },
   {
    "nameInTerms": "酒々井",
    "lat": 35.73185,
    "lng": 140.2754,
    "radiusM": 300
   },
   {
    "nameInTerms": "松岸",
    "lat": 35.73937,
    "lng": 140.7952,
    "radiusM": 300
   },
   {
    "nameInTerms": "椎柴",
    "lat": 35.7652,
    "lng": 140.75892,
    "radiusM": 300
   },
   {
    "nameInTerms": "成田空港",
    "lat": 35.76573,
    "lng": 140.3863,
    "radiusM": 300
   },
   {
    "nameInTerms": "空港第2ビル",
    "lat": 35.77296,
    "lng": 140.38761,
    "radiusM": 300
   },
   {
    "nameInTerms": "成田",
    "lat": 35.7772,
    "lng": 140.31363,
    "radiusM": 300
   },
   {
    "nameInTerms": "下総豊里",
    "lat": 35.79301,
    "lng": 140.72089,
    "radiusM": 300
   },
   {
    "nameInTerms": "下総松崎",
    "lat": 35.80777,
    "lng": 140.27755,
    "radiusM": 300
   },
   {
    "nameInTerms": "下総橘",
    "lat": 35.81878,
    "lng": 140.70215,
    "radiusM": 300
   },
   {
    "nameInTerms": "小林",
    "lat": 35.83075,
    "lng": 140.1931,
    "radiusM": 300
   },
   {
    "nameInTerms": "久住",
    "lat": 35.83218,
    "lng": 140.33887,
    "radiusM": 300
   },
   {
    "nameInTerms": "安食",
    "lat": 35.83572,
    "lng": 140.24228,
    "radiusM": 300
   },
   {
    "nameInTerms": "木下",
    "lat": 35.83888,
    "lng": 140.14799,
    "radiusM": 300
   },
   {
    "nameInTerms": "笹川",
    "lat": 35.83943,
    "lng": 140.65582,
    "radiusM": 300
   },
   {
    "nameInTerms": "布佐",
    "lat": 35.84935,
    "lng": 140.13297,
    "radiusM": 300
   },
   {
    "nameInTerms": "小見川",
    "lat": 35.84998,
    "lng": 140.6046,
    "radiusM": 300
   },
   {
    "nameInTerms": "新木",
    "lat": 35.8624,
    "lng": 140.10705,
    "radiusM": 300
   },
   {
    "nameInTerms": "湖北",
    "lat": 35.86719,
    "lng": 140.07794,
    "radiusM": 300
   },
   {
    "nameInTerms": "東我孫子",
    "lat": 35.86898,
    "lng": 140.04761,
    "radiusM": 300
   },
   {
    "nameInTerms": "滑河",
    "lat": 35.87706,
    "lng": 140.34787,
    "radiusM": 300
   },
   {
    "nameInTerms": "水郷",
    "lat": 35.88546,
    "lng": 140.57018,
    "radiusM": 300
   },
   {
    "nameInTerms": "大戸",
    "lat": 35.88993,
    "lng": 140.45773,
    "radiusM": 300
   },
   {
    "nameInTerms": "下総神崎",
    "lat": 35.89485,
    "lng": 140.41067,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐原",
    "lat": 35.89493,
    "lng": 140.49377,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴田",
    "lat": 36.53828,
    "lng": 139.8588,
    "radiusM": 300
   },
   {
    "nameInTerms": "鹿沼",
    "lat": 36.57119,
    "lng": 139.76299,
    "radiusM": 300
   },
   {
    "nameInTerms": "文挟",
    "lat": 36.63777,
    "lng": 139.72782,
    "radiusM": 300
   },
   {
    "nameInTerms": "下野大沢",
    "lat": 36.68644,
    "lng": 139.7324,
    "radiusM": 300
   },
   {
    "nameInTerms": "今市",
    "lat": 36.72038,
    "lng": 139.68737,
    "radiusM": 300
   },
   {
    "nameInTerms": "日光",
    "lat": 36.74739,
    "lng": 139.6222,
    "radiusM": 300
   },
   {
    "nameInTerms": "東京",
    "lat": 35.68113,
    "lng": 139.76795,
    "radiusM": 300
   },
   {
    "nameInTerms": "上野",
    "lat": 35.71332,
    "lng": 139.77738,
    "radiusM": 300
   },
   {
    "nameInTerms": "小山",
    "lat": 36.31355,
    "lng": 139.80635,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇都宮",
    "lat": 36.55877,
    "lng": 139.89809,
    "radiusM": 300
   },
   {
    "nameInTerms": "那須塩原",
    "lat": 36.93168,
    "lng": 140.02068,
    "radiusM": 300
   },
   {
    "nameInTerms": "秋葉原",
    "lat": 35.69853,
    "lng": 139.77304,
    "radiusM": 300
   },
   {
    "nameInTerms": "御徒町",
    "lat": 35.70719,
    "lng": 139.77472,
    "radiusM": 300
   },
   {
    "nameInTerms": "上野",
    "lat": 35.71368,
    "lng": 139.77678,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶯谷",
    "lat": 35.72145,
    "lng": 139.77803,
    "radiusM": 300
   },
   {
    "nameInTerms": "西日暮里",
    "lat": 35.73208,
    "lng": 139.76678,
    "radiusM": 300
   },
   {
    "nameInTerms": "尾久",
    "lat": 35.74681,
    "lng": 139.75388,
    "radiusM": 300
   },
   {
    "nameInTerms": "上中里",
    "lat": 35.74708,
    "lng": 139.74593,
    "radiusM": 300
   },
   {
    "nameInTerms": "王子",
    "lat": 35.75232,
    "lng": 139.73821,
    "radiusM": 300
   },
   {
    "nameInTerms": "東十条",
    "lat": 35.76384,
    "lng": 139.72673,
    "radiusM": 300
   },
   {
    "nameInTerms": "北赤羽",
    "lat": 35.787,
    "lng": 139.70578,
    "radiusM": 300
   },
   {
    "nameInTerms": "浮間舟渡",
    "lat": 35.79129,
    "lng": 139.6914,
    "radiusM": 300
   },
   {
    "nameInTerms": "川口",
    "lat": 35.80181,
    "lng": 139.71748,
    "radiusM": 300
   },
   {
    "nameInTerms": "戸田公園",
    "lat": 35.80777,
    "lng": 139.67835,
    "radiusM": 300
   },
   {
    "nameInTerms": "西川口",
    "lat": 35.81552,
    "lng": 139.70436,
    "radiusM": 300
   },
   {
    "nameInTerms": "戸田",
    "lat": 35.81759,
    "lng": 139.66961,
    "radiusM": 300
   },
   {
    "nameInTerms": "北戸田",
    "lat": 35.82676,
    "lng": 139.66145,
    "radiusM": 300
   },
   {
    "nameInTerms": "蕨",
    "lat": 35.82793,
    "lng": 139.69042,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵浦和",
    "lat": 35.84543,
    "lng": 139.64687,
    "radiusM": 300
   },
   {
    "nameInTerms": "南浦和",
    "lat": 35.84834,
    "lng": 139.66861,
    "radiusM": 300
   },
   {
    "nameInTerms": "中浦和",
    "lat": 35.85382,
    "lng": 139.63739,
    "radiusM": 300
   },
   {
    "nameInTerms": "浦和",
    "lat": 35.85856,
    "lng": 139.65715,
    "radiusM": 300
   },
   {
    "nameInTerms": "南与野",
    "lat": 35.86736,
    "lng": 139.63106,
    "radiusM": 300
   },
   {
    "nameInTerms": "北浦和",
    "lat": 35.8722,
    "lng": 139.64575,
    "radiusM": 300
   },
   {
    "nameInTerms": "与野本町",
    "lat": 35.88093,
    "lng": 139.626,
    "radiusM": 300
   },
   {
    "nameInTerms": "与野",
    "lat": 35.88437,
    "lng": 139.63899,
    "radiusM": 300
   },
   {
    "nameInTerms": "北与野",
    "lat": 35.89069,
    "lng": 139.6285,
    "radiusM": 300
   },
   {
    "nameInTerms": "さいたま新都心",
    "lat": 35.89359,
    "lng": 139.6339,
    "radiusM": 300
   },
   {
    "nameInTerms": "土呂",
    "lat": 35.93192,
    "lng": 139.63219,
    "radiusM": 300
   },
   {
    "nameInTerms": "東大宮",
    "lat": 35.94836,
    "lng": 139.64026,
    "radiusM": 300
   },
   {
    "nameInTerms": "蓮田",
    "lat": 35.98117,
    "lng": 139.65296,
    "radiusM": 300
   },
   {
    "nameInTerms": "白岡",
    "lat": 36.01778,
    "lng": 139.66688,
    "radiusM": 300
   },
   {
    "nameInTerms": "新白岡",
    "lat": 36.03825,
    "lng": 139.67189,
    "radiusM": 300
   },
   {
    "nameInTerms": "久喜",
    "lat": 36.06581,
    "lng": 139.67738,
    "radiusM": 300
   },
   {
    "nameInTerms": "東鷲宮",
    "lat": 36.08964,
    "lng": 139.67969,
    "radiusM": 300
   },
   {
    "nameInTerms": "栗橋",
    "lat": 36.13572,
    "lng": 139.69403,
    "radiusM": 300
   },
   {
    "nameInTerms": "古河",
    "lat": 36.19441,
    "lng": 139.70972,
    "radiusM": 300
   },
   {
    "nameInTerms": "野木",
    "lat": 36.22991,
    "lng": 139.7348,
    "radiusM": 300
   },
   {
    "nameInTerms": "間々田",
    "lat": 36.25789,
    "lng": 139.7611,
    "radiusM": 300
   },
   {
    "nameInTerms": "小山",
    "lat": 36.31344,
    "lng": 139.80663,
    "radiusM": 300
   },
   {
    "nameInTerms": "小金井",
    "lat": 36.37448,
    "lng": 139.84228,
    "radiusM": 300
   },
   {
    "nameInTerms": "自治医大",
    "lat": 36.39538,
    "lng": 139.85451,
    "radiusM": 300
   },
   {
    "nameInTerms": "石橋",
    "lat": 36.43624,
    "lng": 139.86651,
    "radiusM": 300
   },
   {
    "nameInTerms": "雀宮",
    "lat": 36.49391,
    "lng": 139.87707,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇都宮",
    "lat": 36.55975,
    "lng": 139.89873,
    "radiusM": 300
   },
   {
    "nameInTerms": "岡本",
    "lat": 36.59826,
    "lng": 139.94425,
    "radiusM": 300
   },
   {
    "nameInTerms": "氏家",
    "lat": 36.68169,
    "lng": 139.96211,
    "radiusM": 300
   },
   {
    "nameInTerms": "蒲須坂",
    "lat": 36.72075,
    "lng": 139.95041,
    "radiusM": 300
   },
   {
    "nameInTerms": "片岡",
    "lat": 36.75468,
    "lng": 139.94554,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢板",
    "lat": 36.80662,
    "lng": 139.93297,
    "radiusM": 300
   },
   {
    "nameInTerms": "野崎",
    "lat": 36.84381,
    "lng": 139.9581,
    "radiusM": 300
   },
   {
    "nameInTerms": "西那須野",
    "lat": 36.88374,
    "lng": 139.98639,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒磯",
    "lat": 36.97012,
    "lng": 140.06015,
    "radiusM": 300
   },
   {
    "nameInTerms": "湯河原",
    "lat": 35.14612,
    "lng": 139.1022,
    "radiusM": 300
   },
   {
    "nameInTerms": "真鶴",
    "lat": 35.15686,
    "lng": 139.1323,
    "radiusM": 300
   },
   {
    "nameInTerms": "根府川",
    "lat": 35.20257,
    "lng": 139.13864,
    "radiusM": 300
   },
   {
    "nameInTerms": "早川",
    "lat": 35.23871,
    "lng": 139.145,
    "radiusM": 300
   },
   {
    "nameInTerms": "小田原",
    "lat": 35.2561,
    "lng": 139.15576,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴨宮",
    "lat": 35.27573,
    "lng": 139.18017,
    "radiusM": 300
   },
   {
    "nameInTerms": "国府津",
    "lat": 35.2814,
    "lng": 139.21495,
    "radiusM": 300
   },
   {
    "nameInTerms": "二宮",
    "lat": 35.29867,
    "lng": 139.25675,
    "radiusM": 300
   },
   {
    "nameInTerms": "大磯",
    "lat": 35.31146,
    "lng": 139.31328,
    "radiusM": 300
   },
   {
    "nameInTerms": "平塚",
    "lat": 35.32755,
    "lng": 139.349,
    "radiusM": 300
   },
   {
    "nameInTerms": "茅ヶ崎",
    "lat": 35.33064,
    "lng": 139.408,
    "radiusM": 300
   },
   {
    "nameInTerms": "辻堂",
    "lat": 35.33684,
    "lng": 139.4459,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤沢",
    "lat": 35.33883,
    "lng": 139.48642,
    "radiusM": 300
   },
   {
    "nameInTerms": "戸塚",
    "lat": 35.40043,
    "lng": 139.53431,
    "radiusM": 300
   },
   {
    "nameInTerms": "東戸塚",
    "lat": 35.42995,
    "lng": 139.5565,
    "radiusM": 300
   },
   {
    "nameInTerms": "保土ヶ谷",
    "lat": 35.44722,
    "lng": 139.60037,
    "radiusM": 300
   },
   {
    "nameInTerms": "横浜",
    "lat": 35.4658,
    "lng": 139.62238,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽沢横浜国大",
    "lat": 35.48123,
    "lng": 139.58613,
    "radiusM": 300
   },
   {
    "nameInTerms": "新子安",
    "lat": 35.48679,
    "lng": 139.65404,
    "radiusM": 300
   },
   {
    "nameInTerms": "川崎",
    "lat": 35.53136,
    "lng": 139.69681,
    "radiusM": 300
   },
   {
    "nameInTerms": "新川崎",
    "lat": 35.55172,
    "lng": 139.67154,
    "radiusM": 300
   },
   {
    "nameInTerms": "蒲田",
    "lat": 35.56248,
    "lng": 139.71603,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵小杉",
    "lat": 35.57467,
    "lng": 139.66342,
    "radiusM": 300
   },
   {
    "nameInTerms": "大森",
    "lat": 35.58892,
    "lng": 139.72815,
    "radiusM": 300
   },
   {
    "nameInTerms": "西大井",
    "lat": 35.6017,
    "lng": 139.72161,
    "radiusM": 300
   },
   {
    "nameInTerms": "大井町",
    "lat": 35.60681,
    "lng": 139.73499,
    "radiusM": 300
   },
   {
    "nameInTerms": "品川",
    "lat": 35.62859,
    "lng": 139.73905,
    "radiusM": 300
   },
   {
    "nameInTerms": "高輪ゲートウェイ",
    "lat": 35.63538,
    "lng": 139.74064,
    "radiusM": 300
   },
   {
    "nameInTerms": "田町",
    "lat": 35.64574,
    "lng": 139.74761,
    "radiusM": 300
   },
   {
    "nameInTerms": "浜松町",
    "lat": 35.65541,
    "lng": 139.75713,
    "radiusM": 300
   },
   {
    "nameInTerms": "新橋",
    "lat": 35.6663,
    "lng": 139.75847,
    "radiusM": 300
   },
   {
    "nameInTerms": "有楽町",
    "lat": 35.67504,
    "lng": 139.76326,
    "radiusM": 300
   },
   {
    "nameInTerms": "東京",
    "lat": 35.68122,
    "lng": 139.76695,
    "radiusM": 300
   },
   {
    "nameInTerms": "大網",
    "lat": 35.52302,
    "lng": 140.31143,
    "radiusM": 300
   },
   {
    "nameInTerms": "福俵",
    "lat": 35.54617,
    "lng": 140.34188,
    "radiusM": 300
   },
   {
    "nameInTerms": "東金",
    "lat": 35.5601,
    "lng": 140.3636,
    "radiusM": 300
   },
   {
    "nameInTerms": "求名",
    "lat": 35.57984,
    "lng": 140.39617,
    "radiusM": 300
   },
   {
    "nameInTerms": "大船",
    "lat": 35.3541,
    "lng": 139.53152,
    "radiusM": 300
   },
   {
    "nameInTerms": "本郷台",
    "lat": 35.36786,
    "lng": 139.55012,
    "radiusM": 300
   },
   {
    "nameInTerms": "港南台",
    "lat": 35.37516,
    "lng": 139.57624,
    "radiusM": 300
   },
   {
    "nameInTerms": "洋光台",
    "lat": 35.37878,
    "lng": 139.59684,
    "radiusM": 300
   },
   {
    "nameInTerms": "新杉田",
    "lat": 35.3868,
    "lng": 139.61944,
    "radiusM": 300
   },
   {
    "nameInTerms": "磯子",
    "lat": 35.40058,
    "lng": 139.61847,
    "radiusM": 300
   },
   {
    "nameInTerms": "根岸",
    "lat": 35.41586,
    "lng": 139.6361,
    "radiusM": 300
   },
   {
    "nameInTerms": "山手",
    "lat": 35.4268,
    "lng": 139.64647,
    "radiusM": 300
   },
   {
    "nameInTerms": "石川町",
    "lat": 35.43874,
    "lng": 139.643,
    "radiusM": 300
   },
   {
    "nameInTerms": "関内",
    "lat": 35.44417,
    "lng": 139.63604,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜木町",
    "lat": 35.4511,
    "lng": 139.63088,
    "radiusM": 300
   },
   {
    "nameInTerms": "横浜",
    "lat": 35.46575,
    "lng": 139.62251,
    "radiusM": 300
   },
   {
    "nameInTerms": "東神奈川",
    "lat": 35.47787,
    "lng": 139.63316,
    "radiusM": 300
   },
   {
    "nameInTerms": "大口",
    "lat": 35.49229,
    "lng": 139.64634,
    "radiusM": 300
   },
   {
    "nameInTerms": "新横浜",
    "lat": 35.50677,
    "lng": 139.61742,
    "radiusM": 300
   },
   {
    "nameInTerms": "小机",
    "lat": 35.50863,
    "lng": 139.59962,
    "radiusM": 300
   },
   {
    "nameInTerms": "菊名",
    "lat": 35.50964,
    "lng": 139.6301,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴨居",
    "lat": 35.51085,
    "lng": 139.56695,
    "radiusM": 300
   },
   {
    "nameInTerms": "中山",
    "lat": 35.51477,
    "lng": 139.53922,
    "radiusM": 300
   },
   {
    "nameInTerms": "十日市場",
    "lat": 35.52626,
    "lng": 139.51649,
    "radiusM": 300
   },
   {
    "nameInTerms": "長津田",
    "lat": 35.53163,
    "lng": 139.49528,
    "radiusM": 300
   },
   {
    "nameInTerms": "成瀬",
    "lat": 35.53542,
    "lng": 139.47291,
    "radiusM": 300
   },
   {
    "nameInTerms": "町田",
    "lat": 35.54154,
    "lng": 139.44659,
    "radiusM": 300
   },
   {
    "nameInTerms": "古淵",
    "lat": 35.55598,
    "lng": 139.41924,
    "radiusM": 300
   },
   {
    "nameInTerms": "淵野辺",
    "lat": 35.56836,
    "lng": 139.3956,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢部",
    "lat": 35.5731,
    "lng": 139.38654,
    "radiusM": 300
   },
   {
    "nameInTerms": "相模原",
    "lat": 35.58148,
    "lng": 139.37064,
    "radiusM": 300
   },
   {
    "nameInTerms": "橋本",
    "lat": 35.59484,
    "lng": 139.3451,
    "radiusM": 300
   },
   {
    "nameInTerms": "相原",
    "lat": 35.60693,
    "lng": 139.33168,
    "radiusM": 300
   },
   {
    "nameInTerms": "八王子みなみ野",
    "lat": 35.63129,
    "lng": 139.33098,
    "radiusM": 300
   },
   {
    "nameInTerms": "片倉",
    "lat": 35.63967,
    "lng": 139.34116,
    "radiusM": 300
   },
   {
    "nameInTerms": "八王子",
    "lat": 35.65505,
    "lng": 139.34025,
    "radiusM": 300
   },
   {
    "nameInTerms": "久里浜",
    "lat": 35.23319,
    "lng": 139.70091,
    "radiusM": 300
   },
   {
    "nameInTerms": "衣笠",
    "lat": 35.25711,
    "lng": 139.66099,
    "radiusM": 300
   },
   {
    "nameInTerms": "横須賀",
    "lat": 35.28422,
    "lng": 139.6549,
    "radiusM": 300
   },
   {
    "nameInTerms": "田浦",
    "lat": 35.29284,
    "lng": 139.63752,
    "radiusM": 300
   },
   {
    "nameInTerms": "逗子",
    "lat": 35.2974,
    "lng": 139.57837,
    "radiusM": 300
   },
   {
    "nameInTerms": "東逗子",
    "lat": 35.29877,
    "lng": 139.60182,
    "radiusM": 300
   },
   {
    "nameInTerms": "鎌倉",
    "lat": 35.31931,
    "lng": 139.55042,
    "radiusM": 300
   },
   {
    "nameInTerms": "北鎌倉",
    "lat": 35.33794,
    "lng": 139.54456,
    "radiusM": 300
   },
   {
    "nameInTerms": "大船",
    "lat": 35.35401,
    "lng": 139.53135,
    "radiusM": 300
   },
   {
    "nameInTerms": "北府中",
    "lat": 35.68086,
    "lng": 139.47179,
    "radiusM": 300
   },
   {
    "nameInTerms": "船橋法典",
    "lat": 35.73046,
    "lng": 139.96672,
    "radiusM": 300
   },
   {
    "nameInTerms": "新小平",
    "lat": 35.73092,
    "lng": 139.4705,
    "radiusM": 300
   },
   {
    "nameInTerms": "市川大野",
    "lat": 35.75541,
    "lng": 139.95128,
    "radiusM": 300
   },
   {
    "nameInTerms": "東松戸",
    "lat": 35.77049,
    "lng": 139.94386,
    "radiusM": 300
   },
   {
    "nameInTerms": "新秋津",
    "lat": 35.77831,
    "lng": 139.49376,
    "radiusM": 300
   },
   {
    "nameInTerms": "新八柱",
    "lat": 35.79129,
    "lng": 139.93856,
    "radiusM": 300
   },
   {
    "nameInTerms": "東所沢",
    "lat": 35.79489,
    "lng": 139.51454,
    "radiusM": 300
   },
   {
    "nameInTerms": "新座",
    "lat": 35.80379,
    "lng": 139.55629,
    "radiusM": 300
   },
   {
    "nameInTerms": "北朝霞",
    "lat": 35.81547,
    "lng": 139.58723,
    "radiusM": 300
   },
   {
    "nameInTerms": "新松戸",
    "lat": 35.82555,
    "lng": 139.92098,
    "radiusM": 300
   },
   {
    "nameInTerms": "南流山",
    "lat": 35.83785,
    "lng": 139.90423,
    "radiusM": 300
   },
   {
    "nameInTerms": "西浦和",
    "lat": 35.84419,
    "lng": 139.62777,
    "radiusM": 300
   },
   {
    "nameInTerms": "三郷",
    "lat": 35.84484,
    "lng": 139.88684,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵浦和",
    "lat": 35.84605,
    "lng": 139.64793,
    "radiusM": 300
   },
   {
    "nameInTerms": "新三郷",
    "lat": 35.85839,
    "lng": 139.86953,
    "radiusM": 300
   },
   {
    "nameInTerms": "東浦和",
    "lat": 35.86403,
    "lng": 139.70447,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉川美南",
    "lat": 35.86809,
    "lng": 139.85812,
    "radiusM": 300
   },
   {
    "nameInTerms": "東川口",
    "lat": 35.87516,
    "lng": 139.74403,
    "radiusM": 300
   },
   {
    "nameInTerms": "南越谷",
    "lat": 35.87605,
    "lng": 139.79115,
    "radiusM": 300
   },
   {
    "nameInTerms": "越谷レイクタウン",
    "lat": 35.87611,
    "lng": 139.82226,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉川",
    "lat": 35.87664,
    "lng": 139.84324,
    "radiusM": 300
   },
   {
    "nameInTerms": "川島",
    "lat": 36.29593,
    "lng": 139.91634,
    "radiusM": 300
   },
   {
    "nameInTerms": "東結城",
    "lat": 36.29662,
    "lng": 139.89141,
    "radiusM": 300
   },
   {
    "nameInTerms": "結城",
    "lat": 36.29807,
    "lng": 139.87304,
    "radiusM": 300
   },
   {
    "nameInTerms": "玉戸",
    "lat": 36.29856,
    "lng": 139.93855,
    "radiusM": 300
   },
   {
    "nameInTerms": "小田林",
    "lat": 36.30079,
    "lng": 139.8536,
    "radiusM": 300
   },
   {
    "nameInTerms": "下館",
    "lat": 36.30412,
    "lng": 139.97818,
    "radiusM": 300
   },
   {
    "nameInTerms": "小山",
    "lat": 36.31224,
    "lng": 139.80641,
    "radiusM": 300
   },
   {
    "nameInTerms": "新治",
    "lat": 36.32796,
    "lng": 140.03921,
    "radiusM": 300
   },
   {
    "nameInTerms": "宍戸",
    "lat": 36.34469,
    "lng": 140.28849,
    "radiusM": 300
   },
   {
    "nameInTerms": "大和",
    "lat": 36.34556,
    "lng": 140.07323,
    "radiusM": 300
   },
   {
    "nameInTerms": "福原",
    "lat": 36.35153,
    "lng": 140.18728,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽黒",
    "lat": 36.3553,
    "lng": 140.143,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩瀬",
    "lat": 36.35941,
    "lng": 140.10874,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲田",
    "lat": 36.36888,
    "lng": 140.21504,
    "radiusM": 300
   },
   {
    "nameInTerms": "笠間",
    "lat": 36.37306,
    "lng": 140.24642,
    "radiusM": 300
   },
   {
    "nameInTerms": "水戸",
    "lat": 36.37101,
    "lng": 140.47647,
    "radiusM": 300
   },
   {
    "nameInTerms": "常陸青柳",
    "lat": 36.38358,
    "lng": 140.48446,
    "radiusM": 300
   },
   {
    "nameInTerms": "常陸津田",
    "lat": 36.40416,
    "lng": 140.48292,
    "radiusM": 300
   },
   {
    "nameInTerms": "後台",
    "lat": 36.42404,
    "lng": 140.49016,
    "radiusM": 300
   },
   {
    "nameInTerms": "下菅谷",
    "lat": 36.43523,
    "lng": 140.49418,
    "radiusM": 300
   },
   {
    "nameInTerms": "中菅谷",
    "lat": 36.44573,
    "lng": 140.49268,
    "radiusM": 300
   },
   {
    "nameInTerms": "上菅谷",
    "lat": 36.45587,
    "lng": 140.49253,
    "radiusM": 300
   },
   {
    "nameInTerms": "常陸鴻巣",
    "lat": 36.47226,
    "lng": 140.4677,
    "radiusM": 300
   },
   {
    "nameInTerms": "南酒出",
    "lat": 36.47705,
    "lng": 140.49829,
    "radiusM": 300
   },
   {
    "nameInTerms": "額田",
    "lat": 36.48574,
    "lng": 140.50334,
    "radiusM": 300
   },
   {
    "nameInTerms": "瓜連",
    "lat": 36.49819,
    "lng": 140.44953,
    "radiusM": 300
   },
   {
    "nameInTerms": "静",
    "lat": 36.50611,
    "lng": 140.4382,
    "radiusM": 300
   },
   {
    "nameInTerms": "河合",
    "lat": 36.50823,
    "lng": 140.51718,
    "radiusM": 300
   },
   {
    "nameInTerms": "谷河原",
    "lat": 36.51975,
    "lng": 140.52506,
    "radiusM": 300
   },
   {
    "nameInTerms": "常陸太田",
    "lat": 36.53129,
    "lng": 140.52767,
    "radiusM": 300
   },
   {
    "nameInTerms": "常陸大宮",
    "lat": 36.54708,
    "lng": 140.41267,
    "radiusM": 300
   },
   {
    "nameInTerms": "玉川村",
    "lat": 36.57925,
    "lng": 140.37452,
    "radiusM": 300
   },
   {
    "nameInTerms": "野上原",
    "lat": 36.60578,
    "lng": 140.38996,
    "radiusM": 300
   },
   {
    "nameInTerms": "山方宿",
    "lat": 36.62447,
    "lng": 140.40107,
    "radiusM": 300
   },
   {
    "nameInTerms": "中舟生",
    "lat": 36.64553,
    "lng": 140.39224,
    "radiusM": 300
   },
   {
    "nameInTerms": "下小川",
    "lat": 36.66902,
    "lng": 140.38714,
    "radiusM": 300
   },
   {
    "nameInTerms": "西金",
    "lat": 36.69549,
    "lng": 140.38652,
    "radiusM": 300
   },
   {
    "nameInTerms": "上小川",
    "lat": 36.71927,
    "lng": 140.37869,
    "radiusM": 300
   },
   {
    "nameInTerms": "袋田",
    "lat": 36.75476,
    "lng": 140.37962,
    "radiusM": 300
   },
   {
    "nameInTerms": "常陸大子",
    "lat": 36.7707,
    "lng": 140.35084,
    "radiusM": 300
   },
   {
    "nameInTerms": "宝積寺",
    "lat": 36.63162,
    "lng": 139.97952,
    "radiusM": 300
   },
   {
    "nameInTerms": "小塙",
    "lat": 36.6431,
    "lng": 140.11664,
    "radiusM": 300
   },
   {
    "nameInTerms": "滝",
    "lat": 36.64857,
    "lng": 140.13824,
    "radiusM": 300
   },
   {
    "nameInTerms": "下野花岡",
    "lat": 36.64999,
    "lng": 140.00867,
    "radiusM": 300
   },
   {
    "nameInTerms": "烏山",
    "lat": 36.65041,
    "lng": 140.1551,
    "radiusM": 300
   },
   {
    "nameInTerms": "大金",
    "lat": 36.65628,
    "lng": 140.0957,
    "radiusM": 300
   },
   {
    "nameInTerms": "仁井田",
    "lat": 36.65727,
    "lng": 140.02963,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴻野山",
    "lat": 36.66644,
    "lng": 140.05168,
    "radiusM": 300
   },
   {
    "nameInTerms": "茅ヶ崎",
    "lat": 35.33068,
    "lng": 139.40702,
    "radiusM": 300
   },
   {
    "nameInTerms": "北茅ヶ崎",
    "lat": 35.33968,
    "lng": 139.40747,
    "radiusM": 300
   },
   {
    "nameInTerms": "香川",
    "lat": 35.3566,
    "lng": 139.39983,
    "radiusM": 300
   },
   {
    "nameInTerms": "寒川",
    "lat": 35.36771,
    "lng": 139.38732,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮山",
    "lat": 35.38222,
    "lng": 139.37966,
    "radiusM": 300
   },
   {
    "nameInTerms": "倉見",
    "lat": 35.39505,
    "lng": 139.37838,
    "radiusM": 300
   },
   {
    "nameInTerms": "門沢橋",
    "lat": 35.4067,
    "lng": 139.38005,
    "radiusM": 300
   },
   {
    "nameInTerms": "社家",
    "lat": 35.42041,
    "lng": 139.37718,
    "radiusM": 300
   },
   {
    "nameInTerms": "厚木",
    "lat": 35.44382,
    "lng": 139.3786,
    "radiusM": 300
   },
   {
    "nameInTerms": "海老名",
    "lat": 35.45423,
    "lng": 139.3893,
    "radiusM": 300
   },
   {
    "nameInTerms": "入谷",
    "lat": 35.47838,
    "lng": 139.39187,
    "radiusM": 300
   },
   {
    "nameInTerms": "相武台下",
    "lat": 35.49278,
    "lng": 139.38632,
    "radiusM": 300
   },
   {
    "nameInTerms": "下溝",
    "lat": 35.51832,
    "lng": 139.38051,
    "radiusM": 300
   },
   {
    "nameInTerms": "原当麻",
    "lat": 35.52899,
    "lng": 139.37536,
    "radiusM": 300
   },
   {
    "nameInTerms": "番田",
    "lat": 35.54536,
    "lng": 139.36313,
    "radiusM": 300
   },
   {
    "nameInTerms": "上溝",
    "lat": 35.55764,
    "lng": 139.36313,
    "radiusM": 300
   },
   {
    "nameInTerms": "南橋本",
    "lat": 35.5804,
    "lng": 139.35242,
    "radiusM": 300
   },
   {
    "nameInTerms": "成東",
    "lat": 35.60854,
    "lng": 140.41028,
    "radiusM": 300
   },
   {
    "nameInTerms": "千葉",
    "lat": 35.61353,
    "lng": 140.11353,
    "radiusM": 300
   },
   {
    "nameInTerms": "東千葉",
    "lat": 35.61712,
    "lng": 140.12242,
    "radiusM": 300
   },
   {
    "nameInTerms": "西千葉",
    "lat": 35.62263,
    "lng": 140.10332,
    "radiusM": 300
   },
   {
    "nameInTerms": "日向",
    "lat": 35.62829,
    "lng": 140.36243,
    "radiusM": 300
   },
   {
    "nameInTerms": "都賀",
    "lat": 35.63602,
    "lng": 140.14918,
    "radiusM": 300
   },
   {
    "nameInTerms": "松尾",
    "lat": 35.63636,
    "lng": 140.45808,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲毛",
    "lat": 35.63731,
    "lng": 140.09256,
    "radiusM": 300
   },
   {
    "nameInTerms": "新検見川",
    "lat": 35.6518,
    "lng": 140.07334,
    "radiusM": 300
   },
   {
    "nameInTerms": "幕張",
    "lat": 35.65955,
    "lng": 140.05782,
    "radiusM": 300
   },
   {
    "nameInTerms": "横芝",
    "lat": 35.66178,
    "lng": 140.49077,
    "radiusM": 300
   },
   {
    "nameInTerms": "四街道",
    "lat": 35.66279,
    "lng": 140.1649,
    "radiusM": 300
   },
   {
    "nameInTerms": "八街",
    "lat": 35.66317,
    "lng": 140.31741,
    "radiusM": 300
   },
   {
    "nameInTerms": "幕張本郷",
    "lat": 35.6729,
    "lng": 140.04207,
    "radiusM": 300
   },
   {
    "nameInTerms": "東京",
    "lat": 35.68173,
    "lng": 139.76539,
    "radiusM": 300
   },
   {
    "nameInTerms": "榎戸",
    "lat": 35.68407,
    "lng": 140.28812,
    "radiusM": 300
   },
   {
    "nameInTerms": "飯倉",
    "lat": 35.68509,
    "lng": 140.52141,
    "radiusM": 300
   },
   {
    "nameInTerms": "物井",
    "lat": 35.68572,
    "lng": 140.20031,
    "radiusM": 300
   },
   {
    "nameInTerms": "新日本橋",
    "lat": 35.68903,
    "lng": 139.7743,
    "radiusM": 300
   },
   {
    "nameInTerms": "津田沼",
    "lat": 35.69137,
    "lng": 140.02022,
    "radiusM": 300
   },
   {
    "nameInTerms": "馬喰町",
    "lat": 35.69338,
    "lng": 139.78243,
    "radiusM": 300
   },
   {
    "nameInTerms": "両国",
    "lat": 35.69575,
    "lng": 139.79335,
    "radiusM": 300
   },
   {
    "nameInTerms": "錦糸町",
    "lat": 35.69672,
    "lng": 139.81432,
    "radiusM": 300
   },
   {
    "nameInTerms": "亀戸",
    "lat": 35.69734,
    "lng": 139.82661,
    "radiusM": 300
   },
   {
    "nameInTerms": "浅草橋",
    "lat": 35.69739,
    "lng": 139.78449,
    "radiusM": 300
   },
   {
    "nameInTerms": "秋葉原",
    "lat": 35.69832,
    "lng": 139.77321,
    "radiusM": 300
   },
   {
    "nameInTerms": "八日市場",
    "lat": 35.69929,
    "lng": 140.55239,
    "radiusM": 300
   },
   {
    "nameInTerms": "御茶ノ水",
    "lat": 35.69961,
    "lng": 139.76503,
    "radiusM": 300
   },
   {
    "nameInTerms": "東船橋",
    "lat": 35.69982,
    "lng": 140.00407,
    "radiusM": 300
   },
   {
    "nameInTerms": "船橋",
    "lat": 35.70173,
    "lng": 139.98467,
    "radiusM": 300
   },
   {
    "nameInTerms": "南酒々井",
    "lat": 35.70429,
    "lng": 140.26793,
    "radiusM": 300
   },
   {
    "nameInTerms": "平井",
    "lat": 35.70645,
    "lng": 139.84239,
    "radiusM": 300
   },
   {
    "nameInTerms": "西船橋",
    "lat": 35.70745,
    "lng": 139.95908,
    "radiusM": 300
   },
   {
    "nameInTerms": "下総中山",
    "lat": 35.71429,
    "lng": 139.94307,
    "radiusM": 300
   },
   {
    "nameInTerms": "新小岩",
    "lat": 35.71679,
    "lng": 139.85765,
    "radiusM": 300
   },
   {
    "nameInTerms": "干潟",
    "lat": 35.71834,
    "lng": 140.60331,
    "radiusM": 300
   },
   {
    "nameInTerms": "本八幡",
    "lat": 35.72085,
    "lng": 139.92741,
    "radiusM": 300
   },
   {
    "nameInTerms": "旭",
    "lat": 35.72183,
    "lng": 140.65469,
    "radiusM": 300
   },
   {
    "nameInTerms": "市川",
    "lat": 35.72887,
    "lng": 139.90817,
    "radiusM": 300
   },
   {
    "nameInTerms": "銚子",
    "lat": 35.72933,
    "lng": 140.82747,
    "radiusM": 300
   },
   {
    "nameInTerms": "飯岡",
    "lat": 35.72938,
    "lng": 140.68335,
    "radiusM": 300
   },
   {
    "nameInTerms": "小岩",
    "lat": 35.73333,
    "lng": 139.88185,
    "radiusM": 300
   },
   {
    "nameInTerms": "倉橋",
    "lat": 35.73775,
    "lng": 140.71399,
    "radiusM": 300
   },
   {
    "nameInTerms": "猿田",
    "lat": 35.74735,
    "lng": 140.73737,
    "radiusM": 300
   },
   {
    "nameInTerms": "板橋",
    "lat": 35.74499,
    "lng": 139.71917,
    "radiusM": 300
   },
   {
    "nameInTerms": "十条",
    "lat": 35.76039,
    "lng": 139.72225,
    "radiusM": 300
   },
   {
    "nameInTerms": "赤羽",
    "lat": 35.77772,
    "lng": 139.72084,
    "radiusM": 300
   },
   {
    "nameInTerms": "立川",
    "lat": 35.69817,
    "lng": 139.41399,
    "radiusM": 300
   },
   {
    "nameInTerms": "西立川",
    "lat": 35.70362,
    "lng": 139.39316,
    "radiusM": 300
   },
   {
    "nameInTerms": "東中神",
    "lat": 35.70627,
    "lng": 139.38459,
    "radiusM": 300
   },
   {
    "nameInTerms": "中神",
    "lat": 35.709,
    "lng": 139.37571,
    "radiusM": 300
   },
   {
    "nameInTerms": "昭島",
    "lat": 35.71322,
    "lng": 139.36164,
    "radiusM": 300
   },
   {
    "nameInTerms": "牛浜",
    "lat": 35.73434,
    "lng": 139.33379,
    "radiusM": 300
   },
   {
    "nameInTerms": "福生",
    "lat": 35.74249,
    "lng": 139.32774,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽村",
    "lat": 35.75794,
    "lng": 139.3163,
    "radiusM": 300
   },
   {
    "nameInTerms": "小作",
    "lat": 35.77605,
    "lng": 139.30228,
    "radiusM": 300
   },
   {
    "nameInTerms": "河辺",
    "lat": 35.78477,
    "lng": 139.28406,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮ノ平",
    "lat": 35.78759,
    "lng": 139.23732,
    "radiusM": 300
   },
   {
    "nameInTerms": "日向和田",
    "lat": 35.78865,
    "lng": 139.22953,
    "radiusM": 300
   },
   {
    "nameInTerms": "東青梅",
    "lat": 35.78982,
    "lng": 139.27281,
    "radiusM": 300
   },
   {
    "nameInTerms": "青梅",
    "lat": 35.79055,
    "lng": 139.25813,
    "radiusM": 300
   },
   {
    "nameInTerms": "石神前",
    "lat": 35.79683,
    "lng": 139.22513,
    "radiusM": 300
   },
   {
    "nameInTerms": "御嶽",
    "lat": 35.80141,
    "lng": 139.18263,
    "radiusM": 300
   },
   {
    "nameInTerms": "二俣尾",
    "lat": 35.80394,
    "lng": 139.21614,
    "radiusM": 300
   },
   {
    "nameInTerms": "沢井",
    "lat": 35.80595,
    "lng": 139.1934,
    "radiusM": 300
   },
   {
    "nameInTerms": "軍畑",
    "lat": 35.80758,
    "lng": 139.20765,
    "radiusM": 300
   },
   {
    "nameInTerms": "奥多摩",
    "lat": 35.80941,
    "lng": 139.09693,
    "radiusM": 300
   },
   {
    "nameInTerms": "白丸",
    "lat": 35.81172,
    "lng": 139.11483,
    "radiusM": 300
   },
   {
    "nameInTerms": "川井",
    "lat": 35.81377,
    "lng": 139.16423,
    "radiusM": 300
   },
   {
    "nameInTerms": "鳩ノ巣",
    "lat": 35.81511,
    "lng": 139.12894,
    "radiusM": 300
   },
   {
    "nameInTerms": "古里",
    "lat": 35.81632,
    "lng": 139.15114,
    "radiusM": 300
   },
   {
    "nameInTerms": "大宮",
    "lat": 35.90644,
    "lng": 139.62437,
    "radiusM": 300
   },
   {
    "nameInTerms": "宮原",
    "lat": 35.94053,
    "lng": 139.60952,
    "radiusM": 300
   },
   {
    "nameInTerms": "上尾",
    "lat": 35.97302,
    "lng": 139.58881,
    "radiusM": 300
   },
   {
    "nameInTerms": "北上尾",
    "lat": 35.98515,
    "lng": 139.57757,
    "radiusM": 300
   },
   {
    "nameInTerms": "桶川",
    "lat": 35.99844,
    "lng": 139.56421,
    "radiusM": 300
   },
   {
    "nameInTerms": "北本",
    "lat": 36.03218,
    "lng": 139.53355,
    "radiusM": 300
   },
   {
    "nameInTerms": "鴻巣",
    "lat": 36.05924,
    "lng": 139.50959,
    "radiusM": 300
   },
   {
    "nameInTerms": "北鴻巣",
    "lat": 36.08549,
    "lng": 139.47695,
    "radiusM": 300
   },
   {
    "nameInTerms": "吹上",
    "lat": 36.10289,
    "lng": 139.4536,
    "radiusM": 300
   },
   {
    "nameInTerms": "行田",
    "lat": 36.11389,
    "lng": 139.43208,
    "radiusM": 300
   },
   {
    "nameInTerms": "熊谷",
    "lat": 36.13981,
    "lng": 139.38993,
    "radiusM": 300
   },
   {
    "nameInTerms": "籠原",
    "lat": 36.17442,
    "lng": 139.33026,
    "radiusM": 300
   },
   {
    "nameInTerms": "深谷",
    "lat": 36.19134,
    "lng": 139.28134,
    "radiusM": 300
   },
   {
    "nameInTerms": "岡部",
    "lat": 36.20573,
    "lng": 139.23749,
    "radiusM": 300
   },
   {
    "nameInTerms": "本庄",
    "lat": 36.2363,
    "lng": 139.18814,
    "radiusM": 300
   },
   {
    "nameInTerms": "神保原",
    "lat": 36.25362,
    "lng": 139.14901,
    "radiusM": 300
   },
   {
    "nameInTerms": "新町",
    "lat": 36.2731,
    "lng": 139.10531,
    "radiusM": 300
   },
   {
    "nameInTerms": "倉賀野",
    "lat": 36.3003,
    "lng": 139.04944,
    "radiusM": 300
   },
   {
    "nameInTerms": "高崎",
    "lat": 36.32227,
    "lng": 139.01235,
    "radiusM": 300
   },
   {
    "nameInTerms": "海芝浦",
    "lat": 35.48613,
    "lng": 139.70067,
    "radiusM": 300
   },
   {
    "nameInTerms": "新芝浦",
    "lat": 35.49192,
    "lng": 139.70013,
    "radiusM": 300
   },
   {
    "nameInTerms": "大川",
    "lat": 35.4954,
    "lng": 139.71138,
    "radiusM": 300
   },
   {
    "nameInTerms": "弁天橋",
    "lat": 35.4958,
    "lng": 139.68948,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴見小野",
    "lat": 35.49702,
    "lng": 139.68127,
    "radiusM": 300
   },
   {
    "nameInTerms": "浅野",
    "lat": 35.49744,
    "lng": 139.69571,
    "radiusM": 300
   },
   {
    "nameInTerms": "安善",
    "lat": 35.49984,
    "lng": 139.70125,
    "radiusM": 300
   },
   {
    "nameInTerms": "国道",
    "lat": 35.50077,
    "lng": 139.67571,
    "radiusM": 300
   },
   {
    "nameInTerms": "扇町",
    "lat": 35.50174,
    "lng": 139.72242,
    "radiusM": 300
   },
   {
    "nameInTerms": "武蔵白石",
    "lat": 35.50193,
    "lng": 139.70653,
    "radiusM": 300
   },
   {
    "nameInTerms": "昭和",
    "lat": 35.50686,
    "lng": 139.72395,
    "radiusM": 300
   },
   {
    "nameInTerms": "鶴見",
    "lat": 35.50794,
    "lng": 139.67579,
    "radiusM": 300
   },
   {
    "nameInTerms": "浜川崎",
    "lat": 35.50966,
    "lng": 139.71353,
    "radiusM": 300
   },
   {
    "nameInTerms": "香取",
    "lat": 35.89789,
    "lng": 140.53241,
    "radiusM": 300
   },
   {
    "nameInTerms": "十二橋",
    "lat": 35.91702,
    "lng": 140.54583,
    "radiusM": 300
   },
   {
    "nameInTerms": "潮来",
    "lat": 35.93745,
    "lng": 140.54969,
    "radiusM": 300
   },
   {
    "nameInTerms": "延方",
    "lat": 35.9581,
    "lng": 140.58881,
    "radiusM": 300
   },
   {
    "nameInTerms": "鹿島神宮",
    "lat": 35.9707,
    "lng": 140.62593,
    "radiusM": 300
   },
   {
    "nameInTerms": "鹿島サッカースタジアム",
    "lat": 35.99307,
    "lng": 140.63591,
    "radiusM": 300
   }
  ]
 },
 "meitetsu_all": {
  "note": "名鐵電車 全線（名鐵一日券官網：名鉄電車全線）",
  "stations": [
   {
    "nameInTerms": "碧南",
    "lat": 34.87401,
    "lng": 136.98562,
    "radiusM": 300
   },
   {
    "nameInTerms": "碧南中央",
    "lat": 34.88731,
    "lng": 136.98944,
    "radiusM": 300
   },
   {
    "nameInTerms": "新川町",
    "lat": 34.89661,
    "lng": 136.99031,
    "radiusM": 300
   },
   {
    "nameInTerms": "北新川",
    "lat": 34.90597,
    "lng": 136.99248,
    "radiusM": 300
   },
   {
    "nameInTerms": "高浜港",
    "lat": 34.92153,
    "lng": 136.98938,
    "radiusM": 300
   },
   {
    "nameInTerms": "三河高浜",
    "lat": 34.93077,
    "lng": 136.98996,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉浜",
    "lat": 34.94671,
    "lng": 136.98944,
    "radiusM": 300
   },
   {
    "nameInTerms": "小垣江",
    "lat": 34.96388,
    "lng": 136.99552,
    "radiusM": 300
   },
   {
    "nameInTerms": "刈谷市",
    "lat": 34.98469,
    "lng": 136.99394,
    "radiusM": 300
   },
   {
    "nameInTerms": "刈谷",
    "lat": 34.99053,
    "lng": 137.00928,
    "radiusM": 300
   },
   {
    "nameInTerms": "重原",
    "lat": 34.99478,
    "lng": 137.02378,
    "radiusM": 300
   },
   {
    "nameInTerms": "三河知立",
    "lat": 35.0057,
    "lng": 137.05507,
    "radiusM": 300
   },
   {
    "nameInTerms": "知立",
    "lat": 35.00623,
    "lng": 137.03967,
    "radiusM": 300
   },
   {
    "nameInTerms": "三河八橋",
    "lat": 35.01094,
    "lng": 137.07724,
    "radiusM": 300
   },
   {
    "nameInTerms": "若林",
    "lat": 35.02631,
    "lng": 137.09584,
    "radiusM": 300
   },
   {
    "nameInTerms": "竹村",
    "lat": 35.04008,
    "lng": 137.11476,
    "radiusM": 300
   },
   {
    "nameInTerms": "土橋",
    "lat": 35.05823,
    "lng": 137.12947,
    "radiusM": 300
   },
   {
    "nameInTerms": "上挙母",
    "lat": 35.07192,
    "lng": 137.15467,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊田市",
    "lat": 35.08726,
    "lng": 137.15624,
    "radiusM": 300
   },
   {
    "nameInTerms": "梅坪",
    "lat": 35.09967,
    "lng": 137.16228,
    "radiusM": 300
   },
   {
    "nameInTerms": "越戸",
    "lat": 35.10767,
    "lng": 137.18013,
    "radiusM": 300
   },
   {
    "nameInTerms": "平戸橋",
    "lat": 35.11454,
    "lng": 137.18459,
    "radiusM": 300
   },
   {
    "nameInTerms": "猿投",
    "lat": 35.12174,
    "lng": 137.17871,
    "radiusM": 300
   },
   {
    "nameInTerms": "新鵜沼",
    "lat": 35.39683,
    "lng": 136.94426,
    "radiusM": 300
   },
   {
    "nameInTerms": "手力",
    "lat": 35.39826,
    "lng": 136.80448,
    "radiusM": 300
   },
   {
    "nameInTerms": "高田橋",
    "lat": 35.3984,
    "lng": 136.81153,
    "radiusM": 300
   },
   {
    "nameInTerms": "新加納",
    "lat": 35.39939,
    "lng": 136.82439,
    "radiusM": 300
   },
   {
    "nameInTerms": "鵜沼宿",
    "lat": 35.39988,
    "lng": 136.93241,
    "radiusM": 300
   },
   {
    "nameInTerms": "三柿野",
    "lat": 35.40008,
    "lng": 136.87617,
    "radiusM": 300
   },
   {
    "nameInTerms": "新那加",
    "lat": 35.40011,
    "lng": 136.83386,
    "radiusM": 300
   },
   {
    "nameInTerms": "二十軒",
    "lat": 35.40017,
    "lng": 136.8893,
    "radiusM": 300
   },
   {
    "nameInTerms": "切通",
    "lat": 35.40028,
    "lng": 136.79562,
    "radiusM": 300
   },
   {
    "nameInTerms": "市民公園前",
    "lat": 35.40057,
    "lng": 136.8419,
    "radiusM": 300
   },
   {
    "nameInTerms": "各務原市役所前",
    "lat": 35.40085,
    "lng": 136.84733,
    "radiusM": 300
   },
   {
    "nameInTerms": "六軒",
    "lat": 35.40107,
    "lng": 136.86158,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽場",
    "lat": 35.4012,
    "lng": 136.92154,
    "radiusM": 300
   },
   {
    "nameInTerms": "細畑",
    "lat": 35.40159,
    "lng": 136.78533,
    "radiusM": 300
   },
   {
    "nameInTerms": "名電各務原",
    "lat": 35.40256,
    "lng": 136.90103,
    "radiusM": 300
   },
   {
    "nameInTerms": "苧ヶ瀬",
    "lat": 35.40332,
    "lng": 136.91228,
    "radiusM": 300
   },
   {
    "nameInTerms": "田神",
    "lat": 35.41128,
    "lng": 136.77216,
    "radiusM": 300
   },
   {
    "nameInTerms": "名鉄岐阜",
    "lat": 35.41156,
    "lng": 136.76102,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊橋",
    "lat": 34.76228,
    "lng": 137.38254,
    "radiusM": 300
   },
   {
    "nameInTerms": "伊奈",
    "lat": 34.80282,
    "lng": 137.35482,
    "radiusM": 300
   },
   {
    "nameInTerms": "小田渕",
    "lat": 34.81476,
    "lng": 137.34562,
    "radiusM": 300
   },
   {
    "nameInTerms": "御油",
    "lat": 34.84606,
    "lng": 137.3215,
    "radiusM": 300
   },
   {
    "nameInTerms": "名電赤坂",
    "lat": 34.85933,
    "lng": 137.31116,
    "radiusM": 300
   },
   {
    "nameInTerms": "名電長沢",
    "lat": 34.87147,
    "lng": 137.28839,
    "radiusM": 300
   },
   {
    "nameInTerms": "本宿",
    "lat": 34.89293,
    "lng": 137.25997,
    "radiusM": 300
   },
   {
    "nameInTerms": "名電山中",
    "lat": 34.89952,
    "lng": 137.24269,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤川",
    "lat": 34.91324,
    "lng": 137.21857,
    "radiusM": 300
   },
   {
    "nameInTerms": "美合",
    "lat": 34.9237,
    "lng": 137.19634,
    "radiusM": 300
   },
   {
    "nameInTerms": "男川",
    "lat": 34.93745,
    "lng": 137.18335,
    "radiusM": 300
   },
   {
    "nameInTerms": "東岡崎",
    "lat": 34.95203,
    "lng": 137.16745,
    "radiusM": 300
   },
   {
    "nameInTerms": "岡崎公園前",
    "lat": 34.95492,
    "lng": 137.15344,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢作橋",
    "lat": 34.96107,
    "lng": 137.13997,
    "radiusM": 300
   },
   {
    "nameInTerms": "宇頭",
    "lat": 34.97132,
    "lng": 137.11811,
    "radiusM": 300
   },
   {
    "nameInTerms": "牛田",
    "lat": 34.99928,
    "lng": 137.06088,
    "radiusM": 300
   },
   {
    "nameInTerms": "一ツ木",
    "lat": 35.0136,
    "lng": 137.02546,
    "radiusM": 300
   },
   {
    "nameInTerms": "富士松",
    "lat": 35.0298,
    "lng": 137.01644,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊明",
    "lat": 35.04113,
    "lng": 137.00824,
    "radiusM": 300
   },
   {
    "nameInTerms": "前後",
    "lat": 35.05208,
    "lng": 136.99592,
    "radiusM": 300
   },
   {
    "nameInTerms": "中京競馬場前",
    "lat": 35.0615,
    "lng": 136.98089,
    "radiusM": 300
   },
   {
    "nameInTerms": "有松",
    "lat": 35.06769,
    "lng": 136.9711,
    "radiusM": 300
   },
   {
    "nameInTerms": "左京山",
    "lat": 35.07052,
    "lng": 136.96038,
    "radiusM": 300
   },
   {
    "nameInTerms": "鳴海",
    "lat": 35.07846,
    "lng": 136.95114,
    "radiusM": 300
   },
   {
    "nameInTerms": "本星崎",
    "lat": 35.08747,
    "lng": 136.93733,
    "radiusM": 300
   },
   {
    "nameInTerms": "本笠寺",
    "lat": 35.09908,
    "lng": 136.93344,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜",
    "lat": 35.10605,
    "lng": 136.93462,
    "radiusM": 300
   },
   {
    "nameInTerms": "呼続",
    "lat": 35.11476,
    "lng": 136.93037,
    "radiusM": 300
   },
   {
    "nameInTerms": "堀田",
    "lat": 35.12023,
    "lng": 136.92,
    "radiusM": 300
   },
   {
    "nameInTerms": "金山",
    "lat": 35.14291,
    "lng": 136.90121,
    "radiusM": 300
   },
   {
    "nameInTerms": "山王",
    "lat": 35.15189,
    "lng": 136.88877,
    "radiusM": 300
   },
   {
    "nameInTerms": "名鉄名古屋",
    "lat": 35.17044,
    "lng": 136.88387,
    "radiusM": 300
   },
   {
    "nameInTerms": "栄生",
    "lat": 35.18379,
    "lng": 136.87306,
    "radiusM": 300
   },
   {
    "nameInTerms": "東枇杷島",
    "lat": 35.18994,
    "lng": 136.87032,
    "radiusM": 300
   },
   {
    "nameInTerms": "二ツ杁",
    "lat": 35.19466,
    "lng": 136.85971,
    "radiusM": 300
   },
   {
    "nameInTerms": "西枇杷島",
    "lat": 35.19509,
    "lng": 136.86528,
    "radiusM": 300
   },
   {
    "nameInTerms": "新川橋",
    "lat": 35.19525,
    "lng": 136.85262,
    "radiusM": 300
   },
   {
    "nameInTerms": "丸ノ内",
    "lat": 35.20421,
    "lng": 136.84214,
    "radiusM": 300
   },
   {
    "nameInTerms": "新清洲",
    "lat": 35.21146,
    "lng": 136.83536,
    "radiusM": 300
   },
   {
    "nameInTerms": "大里",
    "lat": 35.2264,
    "lng": 136.81829,
    "radiusM": 300
   },
   {
    "nameInTerms": "奥田",
    "lat": 35.23503,
    "lng": 136.81115,
    "radiusM": 300
   },
   {
    "nameInTerms": "国府宮",
    "lat": 35.25428,
    "lng": 136.80293,
    "radiusM": 300
   },
   {
    "nameInTerms": "島氏永",
    "lat": 35.2712,
    "lng": 136.80086,
    "radiusM": 300
   },
   {
    "nameInTerms": "妙興寺",
    "lat": 35.28731,
    "lng": 136.79822,
    "radiusM": 300
   },
   {
    "nameInTerms": "今伊勢",
    "lat": 35.31835,
    "lng": 136.78913,
    "radiusM": 300
   },
   {
    "nameInTerms": "石刀",
    "lat": 35.32618,
    "lng": 136.78537,
    "radiusM": 300
   },
   {
    "nameInTerms": "新木曽川",
    "lat": 35.34204,
    "lng": 136.77938,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒田",
    "lat": 35.35019,
    "lng": 136.77751,
    "radiusM": 300
   },
   {
    "nameInTerms": "木曽川堤",
    "lat": 35.36501,
    "lng": 136.77051,
    "radiusM": 300
   },
   {
    "nameInTerms": "岐南",
    "lat": 35.38978,
    "lng": 136.76925,
    "radiusM": 300
   },
   {
    "nameInTerms": "茶所",
    "lat": 35.40208,
    "lng": 136.76892,
    "radiusM": 300
   },
   {
    "nameInTerms": "加納",
    "lat": 35.40517,
    "lng": 136.76611,
    "radiusM": 300
   },
   {
    "nameInTerms": "名鉄岐阜",
    "lat": 35.41092,
    "lng": 136.76023,
    "radiusM": 300
   },
   {
    "nameInTerms": "上飯田",
    "lat": 35.20361,
    "lng": 136.92968,
    "radiusM": 300
   },
   {
    "nameInTerms": "味鋺",
    "lat": 35.22281,
    "lng": 136.93627,
    "radiusM": 300
   },
   {
    "nameInTerms": "味美",
    "lat": 35.23511,
    "lng": 136.93718,
    "radiusM": 300
   },
   {
    "nameInTerms": "春日井",
    "lat": 35.25036,
    "lng": 136.93624,
    "radiusM": 300
   },
   {
    "nameInTerms": "牛山",
    "lat": 35.26406,
    "lng": 136.93134,
    "radiusM": 300
   },
   {
    "nameInTerms": "間内",
    "lat": 35.2716,
    "lng": 136.93119,
    "radiusM": 300
   },
   {
    "nameInTerms": "小牧口",
    "lat": 35.28176,
    "lng": 136.9277,
    "radiusM": 300
   },
   {
    "nameInTerms": "小牧",
    "lat": 35.28896,
    "lng": 136.92799,
    "radiusM": 300
   },
   {
    "nameInTerms": "小牧原",
    "lat": 35.29868,
    "lng": 136.93534,
    "radiusM": 300
   },
   {
    "nameInTerms": "味岡",
    "lat": 35.30938,
    "lng": 136.94034,
    "radiusM": 300
   },
   {
    "nameInTerms": "田県神社前",
    "lat": 35.3174,
    "lng": 136.94378,
    "radiusM": 300
   },
   {
    "nameInTerms": "楽田",
    "lat": 35.33056,
    "lng": 136.95009,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽黒",
    "lat": 35.35161,
    "lng": 136.95252,
    "radiusM": 300
   },
   {
    "nameInTerms": "弥富",
    "lat": 35.11406,
    "lng": 136.72584,
    "radiusM": 300
   },
   {
    "nameInTerms": "五ノ三",
    "lat": 35.12935,
    "lng": 136.71143,
    "radiusM": 300
   },
   {
    "nameInTerms": "佐屋",
    "lat": 35.14755,
    "lng": 136.71668,
    "radiusM": 300
   },
   {
    "nameInTerms": "日比野",
    "lat": 35.16367,
    "lng": 136.7286,
    "radiusM": 300
   },
   {
    "nameInTerms": "町方",
    "lat": 35.1898,
    "lng": 136.72709,
    "radiusM": 300
   },
   {
    "nameInTerms": "六輪",
    "lat": 35.20221,
    "lng": 136.72915,
    "radiusM": 300
   },
   {
    "nameInTerms": "渕高",
    "lat": 35.21395,
    "lng": 136.72735,
    "radiusM": 300
   },
   {
    "nameInTerms": "丸渕",
    "lat": 35.22253,
    "lng": 136.72899,
    "radiusM": 300
   },
   {
    "nameInTerms": "上丸渕",
    "lat": 35.23387,
    "lng": 136.73252,
    "radiusM": 300
   },
   {
    "nameInTerms": "森上",
    "lat": 35.24761,
    "lng": 136.73695,
    "radiusM": 300
   },
   {
    "nameInTerms": "山崎",
    "lat": 35.25644,
    "lng": 136.73944,
    "radiusM": 300
   },
   {
    "nameInTerms": "玉野",
    "lat": 35.26619,
    "lng": 136.7478,
    "radiusM": 300
   },
   {
    "nameInTerms": "萩原",
    "lat": 35.27717,
    "lng": 136.7577,
    "radiusM": 300
   },
   {
    "nameInTerms": "二子",
    "lat": 35.28376,
    "lng": 136.76569,
    "radiusM": 300
   },
   {
    "nameInTerms": "苅安賀",
    "lat": 35.28714,
    "lng": 136.77826,
    "radiusM": 300
   },
   {
    "nameInTerms": "観音寺",
    "lat": 35.28972,
    "lng": 136.78617,
    "radiusM": 300
   },
   {
    "nameInTerms": "名鉄一宮",
    "lat": 35.30208,
    "lng": 136.79698,
    "radiusM": 300
   },
   {
    "nameInTerms": "西一宮",
    "lat": 35.30748,
    "lng": 136.79214,
    "radiusM": 300
   },
   {
    "nameInTerms": "開明",
    "lat": 35.31927,
    "lng": 136.77411,
    "radiusM": 300
   },
   {
    "nameInTerms": "奥町",
    "lat": 35.32435,
    "lng": 136.7611,
    "radiusM": 300
   },
   {
    "nameInTerms": "玉ノ井",
    "lat": 35.33485,
    "lng": 136.75797,
    "radiusM": 300
   },
   {
    "nameInTerms": "多屋",
    "lat": 34.89702,
    "lng": 136.83069,
    "radiusM": 300
   },
   {
    "nameInTerms": "榎戸",
    "lat": 34.90495,
    "lng": 136.8282,
    "radiusM": 300
   },
   {
    "nameInTerms": "蒲池",
    "lat": 34.91528,
    "lng": 136.82565,
    "radiusM": 300
   },
   {
    "nameInTerms": "西ノ口",
    "lat": 34.9246,
    "lng": 136.82676,
    "radiusM": 300
   },
   {
    "nameInTerms": "大野町",
    "lat": 34.93543,
    "lng": 136.8275,
    "radiusM": 300
   },
   {
    "nameInTerms": "新舞子",
    "lat": 34.94973,
    "lng": 136.8286,
    "radiusM": 300
   },
   {
    "nameInTerms": "日長",
    "lat": 34.96166,
    "lng": 136.83217,
    "radiusM": 300
   },
   {
    "nameInTerms": "長浦",
    "lat": 34.9784,
    "lng": 136.84781,
    "radiusM": 300
   },
   {
    "nameInTerms": "古見",
    "lat": 34.98774,
    "lng": 136.85677,
    "radiusM": 300
   },
   {
    "nameInTerms": "朝倉",
    "lat": 34.99386,
    "lng": 136.86345,
    "radiusM": 300
   },
   {
    "nameInTerms": "寺本",
    "lat": 35.0002,
    "lng": 136.87544,
    "radiusM": 300
   },
   {
    "nameInTerms": "尾張横須賀",
    "lat": 35.01001,
    "lng": 136.88555,
    "radiusM": 300
   },
   {
    "nameInTerms": "新日鉄前",
    "lat": 35.03514,
    "lng": 136.89949,
    "radiusM": 300
   },
   {
    "nameInTerms": "聚楽園",
    "lat": 35.04291,
    "lng": 136.90308,
    "radiusM": 300
   },
   {
    "nameInTerms": "名和",
    "lat": 35.06092,
    "lng": 136.91169,
    "radiusM": 300
   },
   {
    "nameInTerms": "柴田",
    "lat": 35.07282,
    "lng": 136.90908,
    "radiusM": 300
   },
   {
    "nameInTerms": "大同町",
    "lat": 35.08028,
    "lng": 136.90935,
    "radiusM": 300
   },
   {
    "nameInTerms": "大江",
    "lat": 35.0933,
    "lng": 136.9128,
    "radiusM": 300
   },
   {
    "nameInTerms": "道徳",
    "lat": 35.1057,
    "lng": 136.90952,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊田本町",
    "lat": 35.11362,
    "lng": 136.91082,
    "radiusM": 300
   },
   {
    "nameInTerms": "神宮前",
    "lat": 35.12557,
    "lng": 136.91262,
    "radiusM": 300
   },
   {
    "nameInTerms": "富岡前",
    "lat": 35.37953,
    "lng": 136.96218,
    "radiusM": 300
   },
   {
    "nameInTerms": "善師野",
    "lat": 35.3898,
    "lng": 136.98005,
    "radiusM": 300
   },
   {
    "nameInTerms": "西可児",
    "lat": 35.40473,
    "lng": 137.01067,
    "radiusM": 300
   },
   {
    "nameInTerms": "可児川",
    "lat": 35.41815,
    "lng": 137.01851,
    "radiusM": 300
   },
   {
    "nameInTerms": "新可児",
    "lat": 35.42327,
    "lng": 137.05568,
    "radiusM": 300
   },
   {
    "nameInTerms": "御嵩",
    "lat": 35.42973,
    "lng": 137.12754,
    "radiusM": 300
   },
   {
    "nameInTerms": "御嵩口",
    "lat": 35.43131,
    "lng": 137.12174,
    "radiusM": 300
   },
   {
    "nameInTerms": "日本ライン今渡",
    "lat": 35.43231,
    "lng": 137.03685,
    "radiusM": 300
   },
   {
    "nameInTerms": "明智",
    "lat": 35.43335,
    "lng": 137.08774,
    "radiusM": 300
   },
   {
    "nameInTerms": "顔戸",
    "lat": 35.43453,
    "lng": 137.10514,
    "radiusM": 300
   },
   {
    "nameInTerms": "河和",
    "lat": 34.77802,
    "lng": 136.91226,
    "radiusM": 300
   },
   {
    "nameInTerms": "河和口",
    "lat": 34.79725,
    "lng": 136.91898,
    "radiusM": 300
   },
   {
    "nameInTerms": "富貴",
    "lat": 34.82932,
    "lng": 136.91676,
    "radiusM": 300
   },
   {
    "nameInTerms": "知多武豊",
    "lat": 34.85062,
    "lng": 136.91654,
    "radiusM": 300
   },
   {
    "nameInTerms": "上ゲ",
    "lat": 34.85833,
    "lng": 136.91645,
    "radiusM": 300
   },
   {
    "nameInTerms": "青山",
    "lat": 34.87867,
    "lng": 136.91726,
    "radiusM": 300
   },
   {
    "nameInTerms": "成岩",
    "lat": 34.8862,
    "lng": 136.92184,
    "radiusM": 300
   },
   {
    "nameInTerms": "知多半田",
    "lat": 34.89398,
    "lng": 136.92588,
    "radiusM": 300
   },
   {
    "nameInTerms": "住吉町",
    "lat": 34.9021,
    "lng": 136.92574,
    "radiusM": 300
   },
   {
    "nameInTerms": "半田口",
    "lat": 34.9091,
    "lng": 136.92547,
    "radiusM": 300
   },
   {
    "nameInTerms": "植大",
    "lat": 34.91743,
    "lng": 136.92345,
    "radiusM": 300
   },
   {
    "nameInTerms": "阿久比",
    "lat": 34.9313,
    "lng": 136.91845,
    "radiusM": 300
   },
   {
    "nameInTerms": "坂部",
    "lat": 34.94097,
    "lng": 136.91672,
    "radiusM": 300
   },
   {
    "nameInTerms": "白沢",
    "lat": 34.95508,
    "lng": 136.91538,
    "radiusM": 300
   },
   {
    "nameInTerms": "巽ヶ丘",
    "lat": 34.96221,
    "lng": 136.91567,
    "radiusM": 300
   },
   {
    "nameInTerms": "八幡新田",
    "lat": 34.97378,
    "lng": 136.91262,
    "radiusM": 300
   },
   {
    "nameInTerms": "南加木屋",
    "lat": 34.98927,
    "lng": 136.90686,
    "radiusM": 300
   },
   {
    "nameInTerms": "加木屋中ノ池",
    "lat": 35.00016,
    "lng": 136.90232,
    "radiusM": 300
   },
   {
    "nameInTerms": "高横須賀",
    "lat": 35.00965,
    "lng": 136.89373,
    "radiusM": 300
   },
   {
    "nameInTerms": "太田川",
    "lat": 35.0203,
    "lng": 136.89257,
    "radiusM": 300
   },
   {
    "nameInTerms": "津島",
    "lat": 35.17803,
    "lng": 136.73107,
    "radiusM": 300
   },
   {
    "nameInTerms": "藤浪",
    "lat": 35.18883,
    "lng": 136.73891,
    "radiusM": 300
   },
   {
    "nameInTerms": "勝幡",
    "lat": 35.19524,
    "lng": 136.75037,
    "radiusM": 300
   },
   {
    "nameInTerms": "木田",
    "lat": 35.1953,
    "lng": 136.78801,
    "radiusM": 300
   },
   {
    "nameInTerms": "七宝",
    "lat": 35.19579,
    "lng": 136.80623,
    "radiusM": 300
   },
   {
    "nameInTerms": "甚目寺",
    "lat": 35.19595,
    "lng": 136.82585,
    "radiusM": 300
   },
   {
    "nameInTerms": "青塚",
    "lat": 35.19871,
    "lng": 136.76693,
    "radiusM": 300
   },
   {
    "nameInTerms": "須ヶ口",
    "lat": 35.19893,
    "lng": 136.84575,
    "radiusM": 300
   },
   {
    "nameInTerms": "栄町",
    "lat": 35.17048,
    "lng": 136.90884,
    "radiusM": 300
   },
   {
    "nameInTerms": "東大手",
    "lat": 35.18345,
    "lng": 136.90848,
    "radiusM": 300
   },
   {
    "nameInTerms": "清水",
    "lat": 35.18709,
    "lng": 136.91394,
    "radiusM": 300
   },
   {
    "nameInTerms": "尼ヶ坂",
    "lat": 35.1878,
    "lng": 136.91917,
    "radiusM": 300
   },
   {
    "nameInTerms": "森下",
    "lat": 35.18824,
    "lng": 136.92929,
    "radiusM": 300
   },
   {
    "nameInTerms": "大曽根",
    "lat": 35.19159,
    "lng": 136.93695,
    "radiusM": 300
   },
   {
    "nameInTerms": "矢田",
    "lat": 35.19366,
    "lng": 136.94799,
    "radiusM": 300
   },
   {
    "nameInTerms": "守山自衛隊前",
    "lat": 35.19619,
    "lng": 136.95757,
    "radiusM": 300
   },
   {
    "nameInTerms": "瓢箪山",
    "lat": 35.19714,
    "lng": 136.96445,
    "radiusM": 300
   },
   {
    "nameInTerms": "小幡",
    "lat": 35.20007,
    "lng": 136.97556,
    "radiusM": 300
   },
   {
    "nameInTerms": "喜多山",
    "lat": 35.20506,
    "lng": 136.98811,
    "radiusM": 300
   },
   {
    "nameInTerms": "大森・金城学院前",
    "lat": 35.20694,
    "lng": 136.99659,
    "radiusM": 300
   },
   {
    "nameInTerms": "印場",
    "lat": 35.21102,
    "lng": 137.01104,
    "radiusM": 300
   },
   {
    "nameInTerms": "旭前",
    "lat": 35.21416,
    "lng": 137.01975,
    "radiusM": 300
   },
   {
    "nameInTerms": "三郷",
    "lat": 35.21623,
    "lng": 137.05237,
    "radiusM": 300
   },
   {
    "nameInTerms": "尾張旭",
    "lat": 35.21676,
    "lng": 137.03625,
    "radiusM": 300
   },
   {
    "nameInTerms": "水野",
    "lat": 35.2242,
    "lng": 137.06942,
    "radiusM": 300
   },
   {
    "nameInTerms": "尾張瀬戸",
    "lat": 35.22489,
    "lng": 137.09674,
    "radiusM": 300
   },
   {
    "nameInTerms": "瀬戸市役所前",
    "lat": 35.22499,
    "lng": 137.08421,
    "radiusM": 300
   },
   {
    "nameInTerms": "新瀬戸",
    "lat": 35.22553,
    "lng": 137.07769,
    "radiusM": 300
   },
   {
    "nameInTerms": "下小田井",
    "lat": 35.20243,
    "lng": 136.87081,
    "radiusM": 300
   },
   {
    "nameInTerms": "中小田井",
    "lat": 35.21475,
    "lng": 136.87685,
    "radiusM": 300
   },
   {
    "nameInTerms": "上小田井",
    "lat": 35.2233,
    "lng": 136.87702,
    "radiusM": 300
   },
   {
    "nameInTerms": "西春",
    "lat": 35.24468,
    "lng": 136.87128,
    "radiusM": 300
   },
   {
    "nameInTerms": "徳重・名古屋芸大",
    "lat": 35.25575,
    "lng": 136.87336,
    "radiusM": 300
   },
   {
    "nameInTerms": "大山寺",
    "lat": 35.26331,
    "lng": 136.87479,
    "radiusM": 300
   },
   {
    "nameInTerms": "岩倉",
    "lat": 35.27797,
    "lng": 136.87357,
    "radiusM": 300
   },
   {
    "nameInTerms": "石仏",
    "lat": 35.29554,
    "lng": 136.87117,
    "radiusM": 300
   },
   {
    "nameInTerms": "布袋",
    "lat": 35.31706,
    "lng": 136.87293,
    "radiusM": 300
   },
   {
    "nameInTerms": "江南",
    "lat": 35.3347,
    "lng": 136.87205,
    "radiusM": 300
   },
   {
    "nameInTerms": "柏森",
    "lat": 35.34482,
    "lng": 136.90025,
    "radiusM": 300
   },
   {
    "nameInTerms": "扶桑",
    "lat": 35.35965,
    "lng": 136.91609,
    "radiusM": 300
   },
   {
    "nameInTerms": "木津用水",
    "lat": 35.36684,
    "lng": 136.92602,
    "radiusM": 300
   },
   {
    "nameInTerms": "犬山口",
    "lat": 35.37423,
    "lng": 136.93997,
    "radiusM": 300
   },
   {
    "nameInTerms": "犬山",
    "lat": 35.3799,
    "lng": 136.94554,
    "radiusM": 300
   },
   {
    "nameInTerms": "犬山遊園",
    "lat": 35.39041,
    "lng": 136.94693,
    "radiusM": 300
   },
   {
    "nameInTerms": "内海",
    "lat": 34.74469,
    "lng": 136.87525,
    "radiusM": 300
   },
   {
    "nameInTerms": "野間",
    "lat": 34.7723,
    "lng": 136.86075,
    "radiusM": 300
   },
   {
    "nameInTerms": "知多奥田",
    "lat": 34.78719,
    "lng": 136.86449,
    "radiusM": 300
   },
   {
    "nameInTerms": "美浜緑苑",
    "lat": 34.80029,
    "lng": 136.86309,
    "radiusM": 300
   },
   {
    "nameInTerms": "上野間",
    "lat": 34.80727,
    "lng": 136.86681,
    "radiusM": 300
   },
   {
    "nameInTerms": "中部国際空港",
    "lat": 34.8599,
    "lng": 136.81598,
    "radiusM": 300
   },
   {
    "nameInTerms": "りんくう常滑",
    "lat": 34.87962,
    "lng": 136.8281,
    "radiusM": 300
   },
   {
    "nameInTerms": "常滑",
    "lat": 34.89117,
    "lng": 136.83511,
    "radiusM": 300
   },
   {
    "nameInTerms": "羽島市役所前",
    "lat": 35.32194,
    "lng": 136.69997,
    "radiusM": 300
   },
   {
    "nameInTerms": "竹鼻",
    "lat": 35.32677,
    "lng": 136.70644,
    "radiusM": 300
   },
   {
    "nameInTerms": "不破一色",
    "lat": 35.33297,
    "lng": 136.72191,
    "radiusM": 300
   },
   {
    "nameInTerms": "須賀",
    "lat": 35.33987,
    "lng": 136.72678,
    "radiusM": 300
   },
   {
    "nameInTerms": "南宿",
    "lat": 35.34788,
    "lng": 136.72866,
    "radiusM": 300
   },
   {
    "nameInTerms": "柳津",
    "lat": 35.36504,
    "lng": 136.73993,
    "radiusM": 300
   },
   {
    "nameInTerms": "西笠松",
    "lat": 35.36883,
    "lng": 136.75777,
    "radiusM": 300
   },
   {
    "nameInTerms": "笠松",
    "lat": 35.37467,
    "lng": 136.76465,
    "radiusM": 300
   },
   {
    "nameInTerms": "東名古屋港",
    "lat": 35.08909,
    "lng": 136.89918,
    "radiusM": 300
   },
   {
    "nameInTerms": "新羽島",
    "lat": 35.31533,
    "lng": 136.68694,
    "radiusM": 300
   },
   {
    "nameInTerms": "江吉良",
    "lat": 35.31544,
    "lng": 136.69972,
    "radiusM": 300
   },
   {
    "nameInTerms": "こどもの国",
    "lat": 34.7886,
    "lng": 137.16274,
    "radiusM": 300
   },
   {
    "nameInTerms": "東幡豆",
    "lat": 34.78955,
    "lng": 137.14593,
    "radiusM": 300
   },
   {
    "nameInTerms": "西浦",
    "lat": 34.78997,
    "lng": 137.17871,
    "radiusM": 300
   },
   {
    "nameInTerms": "西幡豆",
    "lat": 34.79248,
    "lng": 137.12135,
    "radiusM": 300
   },
   {
    "nameInTerms": "三河鳥羽",
    "lat": 34.79331,
    "lng": 137.10505,
    "radiusM": 300
   },
   {
    "nameInTerms": "吉良吉田",
    "lat": 34.7943,
    "lng": 137.07123,
    "radiusM": 300
   },
   {
    "nameInTerms": "形原",
    "lat": 34.79841,
    "lng": 137.18464,
    "radiusM": 300
   },
   {
    "nameInTerms": "三河鹿島",
    "lat": 34.81333,
    "lng": 137.18971,
    "radiusM": 300
   },
   {
    "nameInTerms": "蒲郡",
    "lat": 34.82276,
    "lng": 137.22568,
    "radiusM": 300
   },
   {
    "nameInTerms": "蒲郡競艇場前",
    "lat": 34.82543,
    "lng": 137.20212,
    "radiusM": 300
   },
   {
    "nameInTerms": "上横須賀",
    "lat": 34.83012,
    "lng": 137.07214,
    "radiusM": 300
   },
   {
    "nameInTerms": "福地",
    "lat": 34.84469,
    "lng": 137.04855,
    "radiusM": 300
   },
   {
    "nameInTerms": "西尾",
    "lat": 34.86392,
    "lng": 137.05784,
    "radiusM": 300
   },
   {
    "nameInTerms": "西尾口",
    "lat": 34.87074,
    "lng": 137.0627,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜町前",
    "lat": 34.88024,
    "lng": 137.06245,
    "radiusM": 300
   },
   {
    "nameInTerms": "米津",
    "lat": 34.89285,
    "lng": 137.06108,
    "radiusM": 300
   },
   {
    "nameInTerms": "南桜井",
    "lat": 34.90605,
    "lng": 137.07699,
    "radiusM": 300
   },
   {
    "nameInTerms": "桜井",
    "lat": 34.91752,
    "lng": 137.08837,
    "radiusM": 300
   },
   {
    "nameInTerms": "堀内公園",
    "lat": 34.9277,
    "lng": 137.08966,
    "radiusM": 300
   },
   {
    "nameInTerms": "碧海古井",
    "lat": 34.9372,
    "lng": 137.09084,
    "radiusM": 300
   },
   {
    "nameInTerms": "南安城",
    "lat": 34.95197,
    "lng": 137.09261,
    "radiusM": 300
   },
   {
    "nameInTerms": "北安城",
    "lat": 34.96465,
    "lng": 137.09215,
    "radiusM": 300
   },
   {
    "nameInTerms": "新安城",
    "lat": 34.9869,
    "lng": 137.08551,
    "radiusM": 300
   },
   {
    "nameInTerms": "稲荷口",
    "lat": 34.81842,
    "lng": 137.38773,
    "radiusM": 300
   },
   {
    "nameInTerms": "豊川稲荷",
    "lat": 34.82177,
    "lng": 137.39596,
    "radiusM": 300
   },
   {
    "nameInTerms": "諏訪町",
    "lat": 34.82354,
    "lng": 137.37045,
    "radiusM": 300
   },
   {
    "nameInTerms": "八幡",
    "lat": 34.82908,
    "lng": 137.35206,
    "radiusM": 300
   },
   {
    "nameInTerms": "国府",
    "lat": 34.83745,
    "lng": 137.32814,
    "radiusM": 300
   },
   {
    "nameInTerms": "上豊田",
    "lat": 35.11617,
    "lng": 137.1551,
    "radiusM": 300
   },
   {
    "nameInTerms": "日進",
    "lat": 35.11839,
    "lng": 137.04878,
    "radiusM": 300
   },
   {
    "nameInTerms": "赤池",
    "lat": 35.12103,
    "lng": 137.0182,
    "radiusM": 300
   },
   {
    "nameInTerms": "浄水",
    "lat": 35.12129,
    "lng": 137.13732,
    "radiusM": 300
   },
   {
    "nameInTerms": "米野木",
    "lat": 35.1237,
    "lng": 137.06699,
    "radiusM": 300
   },
   {
    "nameInTerms": "三好ヶ丘",
    "lat": 35.12699,
    "lng": 137.11142,
    "radiusM": 300
   },
   {
    "nameInTerms": "黒笹",
    "lat": 35.12767,
    "lng": 137.09159,
    "radiusM": 300
   }
  ]
 }
};
