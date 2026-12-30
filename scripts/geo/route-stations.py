"""
路線圖展開成站清單（PRD 決定 70：AI 只讀「哪條線、從哪站到哪站」，中間站用公開車站資料補）

為什麼：條款與官方圖只畫主要站（京阪圖註明「圖上只畫主要站，有效路線上每一站都能用」），
讀條款只能記到幾個站名、標不完整，引擎就只能當不確定。路線圖讀兩次都一致的區間，
用國土交通省鐵道資料（N02）把兩端之間的每一站補齊，連座標一起寫進清單，引擎就能確定判斷。

做法：在同業者、指定路線的車站網路上，從起點站找到終點站的最短路徑（同一轉乘站可換線，例如鴨東線接京阪本線），
路徑上每一站都列進清單。座標用 N02 的月台中心，引擎用 radiusM 判斷上下車站是不是這一站。

用法：python3 scripts/geo/route-stations.py <N02 解壓後 UTF-8 資料夾>
輸出：lib/mock/route-stations.ts（產生的檔，不要手改）＋站名清單印在畫面上，給人對官方圖
資料：國土交通省「國土數值情報（鐵道資料）」N02-24，可商用，須標出處（使用條款第七段）
"""
import json, os, sys
from collections import deque
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from n02_graph import load

st, adj, groups = load(sys.argv[1])
RADIUS_M = 300  # 月台中心到 NAVITIME 給的站座標，通常在 100～200 公尺內；300 公尺不會碰到隔壁站

# 每一段：業者、可走的路線、起點、終點（N02 的站名）。依據寫在 note，給人對官方圖
SPECS = {
    # 京阪 KYOTO SIGHTSEEING PASS：官方圖兩次讀取都是「京阪本線 出町柳～石清水八幡宮」（灰色的石清水八幡宮以南不能用）
    "keihan_kyoto_main": {"op": "京阪電気鉄道", "lines": ["鴨東線", "京阪本線"], "from": "出町柳", "to": "石清水八幡宮",
                          "note": "京阪本線 出町柳～石清水八幡宮（官方範圍圖）"},
    # 京阪 KYOTO-OSAKA SIGHTSEEING PASS：中之島線全線（兩次讀取都有，天滿橋～中之島）
    "keihan_nakanoshima": {"op": "京阪電気鉄道", "lines": ["中之島線"], "from": "天満橋", "to": "中之島",
                           "note": "京阪中之島線 天滿橋～中之島（官方範圍圖）"},
    # 江之島鎌倉 Freepass：小田急只有藤澤～片瀨江之島（兩次讀取都是 OE 藤澤～片瀨江之島）
    "odakyu_fujisawa_enoshima": {"op": "小田急電鉄", "lines": ["江ノ島線"], "from": "藤沢", "to": "片瀬江ノ島",
                                 "note": "小田急江之島線 藤澤～片瀨江之島（官方範圍圖）"},
    # 鎌倉フリー環境手形（2026-12-30）：市府頁只寫「鎌倉駅から長谷駅」，中間的和田塚、由比ヶ浜照線序補
    "enoden_kamakura_hase": {"op": "江ノ島電鉄", "lines": ["江ノ島電鉄線"], "from": "鎌倉", "to": "長谷",
                             "note": "江之電 鎌倉～長谷（鎌倉市官網寫的區間）"},
    # JR 北海道 Sapporo-Noboribetsu／Sapporo-Furano Area Pass（2026-12-16 區域型通票補缺口）：手冊「Valid area」圖只畫主要站，
    # 照圖上的線段兩端展開。札幌登別：小樽～岩見澤、札幌～北海道醫療大學、札幌～新千歲機場、南千歲～登別（不含洞爺）
    "jrh_otaru_iwamizawa": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "小樽", "to": "岩見沢",
                            "note": "JR 函館線 小樽～岩見澤（JR 北海道 Area Pass 手冊範圍圖）"},
    "jrh_sapporo_iryodaigaku": {"op": "北海道旅客鉄道", "lines": ["函館線", "札沼線"], "from": "札幌", "to": "北海道医療大学",
                                "note": "JR 函館線＋札沼線 札幌～北海道醫療大學（札幌登別 Area Pass 手冊範圍圖）"},
    "jrh_sapporo_airport": {"op": "北海道旅客鉄道", "lines": ["函館線", "千歳線"], "from": "札幌", "to": "新千歳空港",
                            "note": "JR 函館線＋千歲線 札幌～新千歲機場（JR 北海道 Area Pass 手冊範圍圖）"},
    "jrh_minamichitose_noboribetsu": {"op": "北海道旅客鉄道", "lines": ["千歳線", "室蘭線"], "from": "南千歳", "to": "登別",
                                      "note": "JR 千歲線＋室蘭線 南千歲～登別（札幌登別 Area Pass 手冊範圍圖，不含洞爺）"},
    # 札幌富良野：小樽～旭川、札幌～新千歲機場、瀧川～富良野、旭川～美瑛～富良野（不含 TOMAMU）
    "jrh_otaru_asahikawa": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "小樽", "to": "旭川",
                            "note": "JR 函館線 小樽～旭川（札幌富良野 Area Pass 手冊範圍圖）"},
    "jrh_takikawa_furano": {"op": "北海道旅客鉄道", "lines": ["根室線"], "from": "滝川", "to": "富良野",
                            "note": "JR 根室線 瀧川～富良野（札幌富良野 Area Pass 手冊範圍圖）"},
    "jrh_asahikawa_furano": {"op": "北海道旅客鉄道", "lines": ["富良野線"], "from": "旭川", "to": "富良野",
                             "note": "JR 富良野線 旭川～美瑛～富良野（札幌富良野 Area Pass 手冊範圍圖）"},
    # 金澤（2026-12-30）：條款只寫「A 站～B 站」或「全線」，沒列中間站。用車站資料補齊，跨公司直通的車才判斷得出來
    "ir_kurikara_daishoji": {"op": "IRいしかわ鉄道", "lines": ["IRいしかわ鉄道線"], "from": "倶利伽羅", "to": "大聖寺", "note": "IR 石川鐵道 俱利伽羅～大聖寺（全線）"},
    "ir_kanazawa_kurikara": {"op": "IRいしかわ鉄道", "lines": ["IRいしかわ鉄道線"], "from": "金沢", "to": "倶利伽羅", "note": "IR 石川鐵道 金澤～俱利伽羅"},
    "ir_kanazawa_tsubata": {"op": "IRいしかわ鉄道", "lines": ["IRいしかわ鉄道線"], "from": "金沢", "to": "津幡", "note": "IR 石川鐵道 金澤～津幡"},
    "ainokaze_all": {"op": "あいの風とやま鉄道", "lines": ["あいの風とやま鉄道線"], "from": "倶利伽羅", "to": "越中宮崎", "note": "愛之風富山鐵道 俱利伽羅～越中宮崎"},
    "ainokaze_takaoka_toyama": {"op": "あいの風とやま鉄道", "lines": ["あいの風とやま鉄道線"], "from": "高岡", "to": "富山", "note": "愛之風富山鐵道 高岡～富山"},
    "hapiline_all": {"op": "ハピラインふくい", "lines": ["ハピラインふくい線"], "from": "大聖寺", "to": "南今庄", "append": ("西日本旅客鉄道", "敦賀"), "note": "HAPI-LINE 福井 大聖寺～敦賀（全線）"},
    "etr_ichiburi_naoetsu": {"op": "えちごトキめき鉄道", "lines": ["日本海ひすいライン"], "from": "市振", "to": "直江津", "note": "越後心動鐵道 市振～直江津"},
    "etr_naoetsu_joetsumyoko": {"op": "えちごトキめき鉄道", "lines": ["妙高はねうまライン"], "from": "直江津", "to": "上越妙高", "note": "越後心動鐵道 直江津～上越妙高"},
    "jrw_tsubata_nanao": {"op": "西日本旅客鉄道", "lines": ["七尾線"], "from": "津幡", "to": "七尾", "note": "JR 七尾線 津幡～七尾"},
    "noto_nanao_wakura": {"op": "のと鉄道", "lines": ["七尾線"], "from": "七尾", "to": "和倉温泉", "note": "能登鐵道 七尾～和倉溫泉"},
    "jrw_tsuruga_aonogo": {"op": "西日本旅客鉄道", "lines": ["小浜線"], "from": "敦賀", "to": "青郷", "note": "JR 小濱線 敦賀～青鄉"},
    "jrw_toyama_inotani": {"op": "西日本旅客鉄道", "lines": ["高山線"], "from": "富山", "to": "猪谷", "note": "JR 高山線 富山～豬谷"},
    "jrw_toyama_yatsuo": {"op": "西日本旅客鉄道", "lines": ["高山線"], "from": "富山", "to": "越中八尾", "note": "JR 高山線 富山～越中八尾"},
    "jrw_itoigawa_nakatsuchi": {"op": "西日本旅客鉄道", "lines": ["大糸線"], "from": "糸魚川", "to": "中土", "note": "JR 大糸線 糸魚川～中土"},
    "jrw_hokuriku_shinkansen": {"op": "西日本旅客鉄道", "lines": ["北陸新幹線"], "from": "敦賀", "to": "黒部宇奈月温泉", "note": "北陸新幹線 敦賀～黑部宇奈月溫泉"},
    "manyo_takaoka_yoshihisa": {"op": "万葉線", "lines": ["高岡軌道線"], "from": "高岡駅", "to": "吉久", "note": "萬葉線 高岡站～吉久"},
    "chitetsu_toyama_minamitoyama": {"op": "富山地方鉄道", "lines": ["本線", "不二越線"], "from": "電鉄富山", "to": "南富山", "note": "富山地鐵 電鐵富山～南富山"},
    # 西鐵 FUKUOKA 1DAY PASS（2026-12-30 重讀核對）：條款文字已寫「天神大牟田線 福岡（天神）～柳川之間每一站、太宰府線、甘木線」，
    # 不用讀圖，只差每一站的站名。柳川以南（到大牟田）條款沒寫，不列
    "nishitetsu_tenjin_yanagawa": {"op": "西日本鉄道", "lines": ["天神大牟田線"], "from": "西鉄福岡（天神）", "to": "西鉄柳川",
                                   "note": "西鐵天神大牟田線 福岡（天神）～柳川"},
    "nishitetsu_dazaifu": {"op": "西日本鉄道", "lines": ["天神大牟田線", "太宰府線"], "from": "西鉄二日市", "to": "太宰府",
                           "note": "西鐵太宰府線 全線"},
    "nishitetsu_amagi": {"op": "西日本鉄道", "lines": ["天神大牟田線", "甘木線"], "from": "宮の陣", "to": "甘木",
                         "note": "西鐵甘木線 全線"},
    # 小田急來回票（2026-12-31）：條款只寫「新宿～小田原」「新宿～片瀨江之島」來回，沒說中途能不能上下車，所以只列兩端（保守）
    "odakyu_shinjuku_odawara": {"op": "小田急電鉄", "lines": ["小田原線"], "from": "新宿", "to": "小田原", "ends_only": True,
                                "note": "小田急 新宿～小田原（只算兩端）"},
    "odakyu_shinjuku_enoshima": {"op": "小田急電鉄", "lines": ["小田原線", "江ノ島線"], "from": "新宿", "to": "片瀬江ノ島", "ends_only": True,
                                 "note": "小田急 新宿～片瀨江之島（只算兩端）"},
    # 高山北陸 Pass（2026-12-31）：條款只寫起訖站與經過的線（東海道／高山、北陸／湖西／東海道、阪和／關西空港）
    "jr_nagoya_inotani": {"op": "東海旅客鉄道", "lines": ["東海道線", "高山線"], "from": "名古屋", "to": "猪谷", "note": "JR 東海道線＋高山線 名古屋～豬谷"},
    "jrw_toyama_tsuruga_shinkansen": {"op": "西日本旅客鉄道", "lines": ["北陸新幹線"], "from": "富山", "to": "敦賀", "note": "北陸新幹線 富山～敦賀"},
    "jrw_tsuruga_osaka": {"op": "西日本旅客鉄道", "lines": ["北陸線", "湖西線", "東海道線"], "from": "敦賀", "to": "大阪", "via": "堅田", "note": "JR 北陸線＋湖西線＋東海道線 敦賀～京都～大阪"},
    "jrw_tennoji_kix": {"op": "西日本旅客鉄道", "lines": ["阪和線", "関西空港線"], "from": "天王寺", "to": "関西空港", "note": "JR 阪和線＋關西機場線 天王寺～關西機場"},
    # 京阪（2026-12-31）：條款寫線名（Keihan Main Line、Uji Line、Katano Line），路線資料的線名是日文又帶車種，用車站判斷
    "keihan_main": {"op": "京阪電気鉄道", "lines": ["鴨東線", "京阪本線"], "from": "出町柳", "to": "淀屋橋", "note": "京阪本線 出町柳～淀屋橋"},
    "keihan_uji": {"op": "京阪電気鉄道", "lines": ["宇治線"], "from": "中書島", "to": "宇治", "note": "京阪宇治線 全線"},
    "keihan_katano": {"op": "京阪電気鉄道", "lines": ["交野線"], "from": "枚方市", "to": "私市", "note": "京阪交野線 全線"},
    "keihan_cable": {"op": "京阪電気鉄道", "lines": ["鋼索線"], "from": "ケーブル八幡宮口", "to": "ケーブル八幡宮山上", "note": "石清水八幡宮參道纜車"},
    # JR 東海的三張周遊券（2026-12-31）：條款只寫起訖站與線名
    "jrc_atami_toyohashi": {"op": "東海旅客鉄道", "lines": ["東海道線"], "from": "熱海", "to": "豊橋", "note": "JR 東海道線 熱海～豐橋"},
    "jrc_numazu_matsuda": {"op": "東海旅客鉄道", "lines": ["御殿場線"], "from": "沼津", "to": "松田", "note": "JR 御殿場線 沼津～松田"},
    "jrc_fuji_shimobe": {"op": "東海旅客鉄道", "lines": ["身延線"], "from": "富士", "to": "下部温泉", "note": "JR 身延線 富士～下部溫泉"},
    "izuhakone_mishima_shuzenji": {"op": "伊豆箱根鉄道", "lines": ["駿豆線"], "from": "三島", "to": "修善寺", "note": "伊豆箱根鐵道 三島～修善寺"},
    "jrc_nagoya_shiojiri": {"op": "東海旅客鉄道", "lines": ["中央線"], "from": "名古屋", "to": "塩尻", "note": "JR 中央本線 名古屋～鹽尻"},
    "jre_shiojiri_matsumoto": {"op": "東日本旅客鉄道", "lines": ["篠ノ井線"], "from": "塩尻", "to": "松本", "note": "JR 篠之井線 鹽尻～松本"},
    "jre_matsumoto_omachi": {"op": "東日本旅客鉄道", "lines": ["大糸線"], "from": "松本", "to": "信濃大町", "note": "JR 大糸線 松本～信濃大町"},
    "chitetsu_toyama_tateyama": {"op": "富山地方鉄道", "lines": ["本線", "立山線"], "from": "電鉄富山", "to": "立山", "note": "富山地鐵 電鐵富山～立山"},
    "tateyama_cable": {"op": "立山黒部貫光", "lines": ["鋼索線"], "from": "立山", "to": "美女平", "note": "立山纜車 立山～美女平"},
    "kurobe_cable": {"op": "立山黒部貫光", "lines": ["鋼索線"], "from": "黒部湖", "to": "黒部平", "note": "黑部纜車 黑部湖～黑部平"},
    "jrc_nagoya_kameyama": {"op": "東海旅客鉄道", "lines": ["関西線"], "from": "名古屋", "to": "亀山", "note": "JR 關西線 名古屋～龜山"},
    "jrw_kameyama_namba": {"op": "西日本旅客鉄道", "lines": ["関西線"], "from": "亀山", "to": "JR難波", "note": "JR 關西線 龜山～JR 難波"},
    "jrc_kameyama_shingu": {"op": "東海旅客鉄道", "lines": ["紀勢線"], "from": "亀山", "to": "新宮", "note": "JR 紀勢線 龜山～新宮"},
    "jrw_shingu_wakayamashi": {"op": "西日本旅客鉄道", "lines": ["紀勢線"], "from": "新宮", "to": "和歌山市", "note": "JR 紀勢線 新宮～和歌山市"},
    "jrw_tennoji_wakayama": {"op": "西日本旅客鉄道", "lines": ["阪和線"], "from": "天王寺", "to": "和歌山", "note": "JR 阪和線 天王寺～和歌山"},
    "jrw_otori_higashihagoromo": {"op": "西日本旅客鉄道", "lines": ["阪和線"], "from": "鳳", "to": "東羽衣", "note": "JR 阪和線 鳳～東羽衣"},
    "jrc_taki_toba": {"op": "東海旅客鉄道", "lines": ["参宮線"], "from": "多気", "to": "鳥羽", "note": "JR 參宮線 多氣～鳥羽"},
    "jrw_kizu_kyobashi": {"op": "西日本旅客鉄道", "lines": ["片町線"], "from": "木津", "to": "京橋", "note": "JR 片町線 木津～京橋"},
    "jrw_kyuhoji_shinosaka": {"op": "西日本旅客鉄道", "lines": ["おおさか東線"], "from": "久宝寺", "to": "新大阪", "note": "JR 大阪東線 久寶寺～新大阪"},
    "ise_kawarada_tsu": {"op": "伊勢鉄道", "lines": ["伊勢線"], "from": "河原田", "to": "津", "note": "伊勢鐵道 河原田～津"},
    "wakayama_kishi": {"op": "和歌山電鐵", "lines": ["貴志川線"], "from": "和歌山", "to": "貴志", "note": "和歌山電鐵 和歌山～貴志"},
    # 離適用城市 30 公里以上的地方鐵道：寫「全線」會被規則 4.20 擋掉，要列出每一站才留得出邊界
    "izukyu_all": {"op": "伊豆急行", "lines": ["伊豆急行線"], "from": "伊東", "to": "伊豆急下田", "note": "伊豆急行 全線"},
    "joshin_all": {"op": "上信電鉄", "lines": ["上信線"], "from": "高崎", "to": "下仁田", "note": "上信電鐵 全線"},
    "monorail_all": {"op": "東京モノレール", "lines": ["東京モノレール羽田線"], "from": "モノレール浜松町", "to": "羽田空港第2ターミナル", "note": "東京單軌電車 全線"},
    "aoimori_all": {"op": "青い森鉄道", "lines": ["青い森鉄道線"], "from": "目時", "to": "青森", "note": "青森鐵道 全線"},
    "igr_all": {"op": "アイジーアールいわて銀河鉄道", "lines": ["いわて銀河鉄道線"], "from": "盛岡", "to": "目時", "note": "IGR 岩手銀河鐵道 全線"},
    "sendai_airport": {"op": "仙台空港鉄道", "lines": ["仙台空港線"], "from": "名取", "to": "仙台空港", "note": "仙台機場線 全線"},
    # 大阪周遊卡（2026-12-31）：官網只有範圍圖，圖例列出業者、線上標出兩端的站（2026 年 4 月版；關西機場版 10 月版，市區部分相同）
    "osk_hankyu_kanzakigawa": {"op": "阪急電鉄", "lines": ["神戸線"], "from": "大阪梅田", "to": "神崎川", "note": "阪急神戶線 大阪梅田～神崎川（大阪周遊卡官方範圍圖）"},
    "osk_hankyu_mikuni": {"op": "阪急電鉄", "lines": ["宝塚線"], "from": "大阪梅田", "to": "三国", "note": "阪急寶塚線 大阪梅田～三國（大阪周遊卡官方範圍圖）"},
    "osk_hankyu_aikawa": {"op": "阪急電鉄", "lines": ["京都線"], "from": "十三", "to": "相川", "note": "阪急京都線 十三～相川（大阪周遊卡官方範圍圖）"},
    "osk_hankyu_senri": {"op": "阪急電鉄", "lines": ["千里線"], "from": "天神橋筋六丁目", "to": "下新庄", "note": "阪急千里線 天神橋筋六丁目～下新庄（大阪周遊卡官方範圍圖）"},
    "osk_hanshin_main": {"op": "阪神電気鉄道", "lines": ["本線"], "from": "大阪梅田", "to": "尼崎", "note": "阪神本線 大阪梅田～尼崎（大阪周遊卡官方範圍圖）"},
    "osk_hanshin_namba": {"op": "阪神電気鉄道", "lines": ["阪神なんば線"], "from": "大阪難波", "to": "尼崎", "note": "阪神難波線 大阪難波～尼崎（大阪周遊卡官方範圍圖）"},
    "osk_keihan_main": {"op": "京阪電気鉄道", "lines": ["京阪本線"], "from": "淀屋橋", "to": "千林", "note": "京阪本線 淀屋橋～千林（大阪周遊卡官方範圍圖）"},
    "osk_kintetsu_imazato": {"op": "近畿日本鉄道", "lines": ["難波線", "大阪線"], "from": "大阪難波", "to": "今里", "note": "近鐵難波線、大阪線 大阪難波～今里（大阪周遊卡官方範圍圖）"},
    "osk_kintetsu_yata": {"op": "近畿日本鉄道", "lines": ["南大阪線"], "from": "大阪阿部野橋", "to": "矢田", "note": "近鐵南大阪線 大阪阿部野橋～矢田（大阪周遊卡官方範圍圖）"},
    "osk_nankai_sakai": {"op": "南海電気鉄道", "lines": ["南海本線"], "from": "難波", "to": "堺", "note": "南海本線 難波～堺（大阪周遊卡官方範圍圖）"},
    "osk_nankai_nakamozu": {"op": "南海電気鉄道", "lines": ["南海本線", "高野線"], "from": "難波", "to": "中百舌鳥", "note": "南海高野線 難波～中百舌鳥（大阪周遊卡官方範圍圖）"},
    # ONE KANSAI 京都滿喫 3way（2026-12-31）：條款只寫每段兩端。大阪梅田在車站資料裡屬於神戶線、寶塚線，京都線從十三開始，所以另外補；
    # 中津站京都線的車不停，不列。JR 大阪～京橋走環狀線（官網寫明），不是東西線
    "ok3_hankyu_kyoto": {"op": "阪急電鉄", "lines": ["京都線"], "from": "京都河原町", "to": "十三", "append": ("阪急電鉄", "大阪梅田"), "note": "阪急京都線 大阪梅田～京都河原町"},
    "ok3_hankyu_arashiyama": {"op": "阪急電鉄", "lines": ["嵐山線"], "from": "桂", "to": "嵐山", "note": "阪急嵐山線 桂～嵐山"},
    "ok3_hankyu_senri": {"op": "阪急電鉄", "lines": ["千里線"], "from": "天神橋筋六丁目", "to": "北千里", "note": "阪急千里線 天神橋筋六丁目～北千里"},
    "ok3_jr_osaka_kyoto": {"op": "西日本旅客鉄道", "lines": ["東海道線"], "from": "大阪", "to": "京都", "note": "JR 京都線 大阪～京都"},
    "ok3_jr_kyoto_uji": {"op": "西日本旅客鉄道", "lines": ["奈良線"], "from": "京都", "to": "宇治", "note": "JR 奈良線 京都～宇治"},
    "ok3_jr_kyoto_saga": {"op": "西日本旅客鉄道", "lines": ["山陰線"], "from": "京都", "to": "嵯峨嵐山", "note": "JR 嵯峨野線 京都～嵯峨嵐山"},
    "ok3_jr_osaka_kyobashi": {"op": "西日本旅客鉄道", "lines": ["大阪環状線"], "from": "大阪", "to": "京橋", "note": "JR 大阪環狀線 大阪～京橋"},
    "ok3_jr_shinosaka_noe": {"op": "西日本旅客鉄道", "lines": ["おおさか東線"], "from": "新大阪", "to": "JR野江", "note": "JR 大阪東線 新大阪～JR 野江"},
    # 近鐵周遊券 1 日（2026-12-31）：條款只寫四段的兩端
    "krp1_namba_nara": {"op": "近畿日本鉄道", "lines": ["難波線", "大阪線", "奈良線"], "from": "大阪難波", "to": "近鉄奈良", "note": "近鐵 大阪難波～近鐵奈良"},
    "krp1_kyoto_tsutsui": {"op": "近畿日本鉄道", "lines": ["京都線", "橿原線"], "from": "京都", "to": "筒井", "note": "近鐵 京都～筒井"},
    "krp1_nagata_ikoma": {"op": "近畿日本鉄道", "lines": ["けいはんな線"], "from": "長田", "to": "生駒", "note": "近鐵京阪奈線 長田～生駒"},
    "krp1_ikoma_cable": {"op": "近畿日本鉄道", "lines": ["生駒鋼索線"], "from": "鳥居前", "to": "生駒山上", "note": "近鐵生駒纜車 鳥居前～生駒山上"},
    # 神戶街道漫遊 1day（2026-12-31）：市營地鐵只到新長田（往名谷、西神中央不含）、港灣人工島線全線（同公司的六甲 Liner 不含）；
    # 神戶高速線沒有自己的車，路線資料寫的是開車的那一家（阪急、阪神）
    "kobe_yamate": {"op": "神戸市", "lines": ["山手線"], "from": "新神戸", "to": "新長田", "note": "神戶市營地鐵西神・山手線 新神戶～新長田"},
    "kobe_kaigan": {"op": "神戸市", "lines": ["海岸線"], "from": "三宮・花時計前", "to": "新長田", "note": "神戶市營地鐵海岸線 全線"},
    "kobe_kosoku_hankyu": {"op": "阪急電鉄", "lines": ["神戸高速線"], "from": "神戸三宮", "to": "新開地", "note": "神戶高速線 阪急神戶三宮～新開地"},
    "kobe_kosoku_hanshin": {"op": "阪神電気鉄道", "lines": ["本線", "神戸高速線"], "from": "神戸三宮", "to": "西代", "note": "神戶高速線 阪神神戶三宮～西代"},
    "kobe_portliner": {"op": "神戸新交通", "lines": ["ポートアイランド線"], "from": "三宮", "to": "神戸空港", "note": "Port Liner 三宮～神戶機場"},
    "kobe_portliner_loop": {"op": "神戸新交通", "lines": ["ポートアイランド線"], "from": "中公園", "to": "市民広場", "via": "中埠頭", "note": "Port Liner 環狀段"},
    # JR 直通東武的特急（2026-12-31）：栗橋～下今市只能搭直通特急，只列直通特急會停、又寫在條款裡的站；下今市以後每一站都能搭
    "tobu_through": {"op": "東武鉄道", "lines": ["日光線"], "from": "栗橋", "to": "下今市", "ends_only": True, "note": "東武 栗橋～下今市（只限跟 JR 直通的特急）"},
    "tobu_nikko": {"op": "東武鉄道", "lines": ["日光線"], "from": "下今市", "to": "東武日光", "note": "東武日光線 下今市～東武日光"},
    "tobu_kinugawa": {"op": "東武鉄道", "lines": ["鬼怒川線"], "from": "下今市", "to": "鬼怒川温泉", "note": "東武鬼怒川線 下今市～鬼怒川溫泉"},
    # 大阪周遊卡關西機場版（2026-12-31）：只含機場出發的單程，到堺以後才能下車，中間站不列
    # 伊勢熊野、高山北陸 Pass 的「大阪市內」（2026-12-31）：條款沒列站名，照官方路線圖的大阪放大圖，畫到哪站就到哪站
    "osk_loop_east": {"op": "西日本旅客鉄道", "lines": ["大阪環状線"], "from": "大阪", "to": "天王寺", "via": "京橋", "note": "JR 大阪環狀線 大阪～京橋～天王寺"},
    "osk_loop_west": {"op": "西日本旅客鉄道", "lines": ["大阪環状線"], "from": "大阪", "to": "天王寺", "via": "西九条", "note": "JR 大阪環狀線 大阪～西九條～天王寺"},
    "osk_sakurajima": {"op": "西日本旅客鉄道", "lines": ["桜島線"], "from": "西九条", "to": "桜島", "note": "JR 櫻島線 西九條～櫻島"},
    "osk_tozai": {"op": "西日本旅客鉄道", "lines": ["JR東西線"], "from": "京橋", "to": "加島", "note": "JR 東西線 京橋～加島"},
    "osk_tokaido": {"op": "西日本旅客鉄道", "lines": ["東海道線"], "from": "塚本", "to": "東淀川", "note": "JR 京都神戶線 塚本～東淀川"},
    "osk_katamachi": {"op": "西日本旅客鉄道", "lines": ["片町線"], "from": "京橋", "to": "放出", "note": "JR 學研都市線 京橋～放出"},
    "osk_yamatoji": {"op": "西日本旅客鉄道", "lines": ["関西線"], "from": "JR難波", "to": "加美", "note": "JR 大和路線 JR 難波～加美"},
    # 南吹田在吹田市、不在大阪市，所以從 JR 淡路算起，新大阪由上面的京都神戶線帶進來
    "osk_higashi": {"op": "西日本旅客鉄道", "lines": ["おおさか東線"], "from": "JR淡路", "to": "新加美", "note": "JR 大阪東線 JR 淡路～新加美"},
    # 飛驒區域自由券：自由區間外只有名古屋能上下車（條款：途中下車只限自由區間）
    "hida_free_area": {"op": "東海旅客鉄道", "lines": ["高山線"], "from": "飛騨金山", "to": "飛騨古川", "note": "JR 高山線 飛驒金山～飛驒古川（自由區間）"},
    "jrc_nagoya_only": {"op": "東海旅客鉄道", "lines": ["東海道線"], "from": "名古屋", "to": "名古屋", "note": "名古屋（自由區間外只有這站能上下車）"},
    # 熊本 わくわく1dayパス 區間①：條款寫「上熊本・藤崎宮前－堀川」，兩條線在北熊本相連
    "kumaden_kamikumamoto": {"op": "熊本電気鉄道", "lines": ["菊池線"], "from": "上熊本", "to": "堀川", "note": "熊本電鐵 上熊本～堀川"},
    "kumaden_fujisaki": {"op": "熊本電気鉄道", "lines": ["藤崎線"], "from": "藤崎宮前", "to": "北熊本", "note": "熊本電鐵 藤崎宮前～北熊本"},
    # 2026-12-31 補不齊的資料。函館旅遊護照：函館～森，經大沼公園與經砂原兩條路都含（官網原文「渡島砂原経由も含む」）
    "jrh_hakodate_mori": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "函館", "to": "森", "via": "大沼公園", "note": "JR 函館線 函館～森"},
    # 七飯～大沼有兩條軌道，最短路會走不經新函館北斗的那條，另外補（車站資料的連線會跳站，新函館北斗與仁山各走一次才列得齊）
    "jrh_nanae_hokuto": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "七飯", "to": "新函館北斗", "note": "JR 函館線 七飯～新函館北斗"},
    "jrh_nanae_niyama": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "七飯", "to": "大沼", "via": "仁山", "note": "JR 函館線 七飯～仁山～大沼"},
    "jrh_onuma_sawara_mori": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "大沼", "to": "森", "via": "渡島砂原", "note": "JR 函館線 大沼～渡島砂原～森"},
    # 南北海道兩張：官方範圍圖畫到札幌、南千歲為止，寫明不含旭川、富良野、美瑛；札幌以東圖上沒標站，不列
    "jrh_mori_sapporo": {"op": "北海道旅客鉄道", "lines": ["函館線"], "from": "森", "to": "札幌", "via": "倶知安", "note": "JR 函館線 森～長萬部～小樽～札幌（官方範圍圖）"},
    "jrh_oshamambe_numanohata": {"op": "北海道旅客鉄道", "lines": ["室蘭線", "千歳線"], "from": "長万部", "to": "南千歳", "note": "JR 室蘭線＋千歲線 長萬部～洞爺～登別～南千歲（官方範圍圖）"},
    "jrh_higashimuroran_muroran": {"op": "北海道旅客鉄道", "lines": ["室蘭線"], "from": "東室蘭", "to": "室蘭", "note": "JR 室蘭線 東室蘭～室蘭（官方範圍圖）"},
    "jrh_hokkaido_shinkansen": {"op": "北海道旅客鉄道", "lines": ["北海道新幹線"], "from": "新青森", "to": "新函館北斗", "note": "北海道新幹線 新青森～新函館北斗（官方範圍圖）"},
    "etr_naoetsu_arai": {"op": "えちごトキめき鉄道", "lines": ["妙高はねうまライン"], "from": "直江津", "to": "新井", "note": "越後心動鐵道 直江津～新井"},
    "saitama_omiya_museum": {"op": "埼玉新都市交通", "lines": ["伊奈線"], "from": "大宮", "to": "鉄道博物館", "note": "埼玉新都市交通 大宮～鐵道博物館"},
}

# 一整片範圍（2026-12-31 JR TOKYO Wide Pass）：條款只寫「JR EAST Lines」，範圍畫在官方圖上。線很多、又互相交叉，
# 逐段寫起訖站容易漏支線，所以整條在圖內的線全收，只有一部分在圖內的線用圖上的終點站切（south／east：終點站以南／以東）。
# whole 之外的 JR 東日本路線一律不在圖內
AREAS = {
    "jre_tokyo_wide": {
        "op": "東日本旅客鉄道",
        "whole": ["東海道線", "伊東線", "横須賀線", "根岸線", "横浜線", "南武線", "鶴見線", "相模線", "山手線", "赤羽線", "武蔵野線", "京葉線",
                  "総武線", "成田線", "鹿島線", "東金線", "外房線", "内房線", "久留里線", "青梅線", "五日市線", "八高線", "川越線", "高崎線",
                  "両毛線", "水戸線", "日光線", "烏山線", "吾妻線", "小海線"],
        "cut": {"東北線": ("south", "黒磯"), "東北新幹線": ("south", "那須塩原"), "常磐線": ("south", "大津港"), "水郡線": ("south", "常陸大子"),
                "上越線": ("south", "越後湯沢"), "上越新幹線": ("south", "越後湯沢"), "中央線": ("east", "小淵沢"), "北陸新幹線": ("east", "佐久平"), "信越線": ("south", "横川")},
        "extra": ["ガーラ湯沢"],  # 在越後湯澤北邊一點，圖上有列
        "note": "JR 東日本 東京廣域範圍（JR TOKYO Wide Pass 官方路線圖）",
    },
    # 名鐵全線一日券（2026-12-31）：條款寫「名鉄電車全線」，中部機場離名古屋超過 30 公里，寫全線會被規則 4.20 擋掉
    "meitetsu_all": {"op": "名古屋鉄道", "whole": None, "cut": {}, "extra": [], "note": "名鐵電車 全線（名鐵一日券官網：名鉄電車全線）"},
}

def area(spec):
    stops = [s for s in st.values() if s["op"] == spec["op"]]
    def edge(line, name): return next(s["pt"] for s in stops if s["line"] == line and s["name"] == name)
    def inside(s):
        if spec["whole"] is None: return True  # 這家公司每一條線都算
        if s["line"] in spec["whole"] or s["name"] in spec["extra"]: return True
        if s["line"] not in spec["cut"]: return False
        way, name = spec["cut"][s["line"]]; e = edge(s["line"], name)
        return s["pt"].y <= e.y + 1e-6 if way == "south" else s["pt"].x >= e.x - 1e-6
    picked = {}
    for s in stops:
        # 同名站只差一點點（同站不同線）留一個；離得遠的（東京站京葉線月台）各留一個，座標才對得到
        if inside(s): picked.setdefault((s["name"], round(s["pt"].y, 3), round(s["pt"].x, 3)), s)
    return sorted(picked.values(), key=lambda s: (s["line"], s["pt"].y, s["pt"].x))

def codes(name, spec):
    c = [s["code"] for s in st.values() if s["name"] == name and s["op"] == spec["op"] and s["line"] in spec["lines"]]
    assert c, f"找不到車站：{name}（{spec['op']} {spec['lines']}）"
    return c

def path(spec):
    # 有兩條路可走時（敦賀→京都：湖西線或繞米原），用 via 指定條款寫的那條
    if "via" in spec:
        a = walk({**spec, "to": spec["via"]}); b = walk({**spec, "from": spec["via"]})
        return a + b[1:]
    return walk(spec)

def walk(spec):
    ok = lambda c: st[c]["op"] == spec["op"] and st[c]["line"] in spec["lines"]
    goal = set(codes(spec["to"], spec))
    prev = {c: None for c in codes(spec["from"], spec)}
    q = deque(prev)
    while q:
        c = q.popleft()
        if c in goal:
            out = []
            while c is not None: out.append(c); c = prev[c]
            return out[::-1]
        for d in adj[c]:
            if d not in prev and ok(d): prev[d] = c; q.append(d)
    raise AssertionError(f"{spec['from']}→{spec['to']} 走不到")

out = {}
for key, spec in SPECS.items():
    names, stations = [], []
    for c in path(spec):
        s = st[c]
        if names and names[-1] == s["name"]: continue  # 換線的轉乘站只留一次
        names.append(s["name"])
        stations.append({"nameInTerms": s["name"], "lat": round(s["pt"].y, 5), "lng": round(s["pt"].x, 5), "radiusM": RADIUS_M})
    if spec.get("ends_only"): stations = [stations[0], stations[-1]]
    if "append" in spec:  # N02 裡敦賀站的代碼跟 JR 共用，只算在 JR 名下，HAPI-LINE 走不到最後一站，另外補上
        op, name = spec["append"]
        s = next(x for x in st.values() if x["op"] == op and x["name"] == name)
        names.append(name)
        stations.append({"nameInTerms": name, "lat": round(s["pt"].y, 5), "lng": round(s["pt"].x, 5), "radiusM": RADIUS_M})
    print(f"## {key}：{len(names)} 站\n{'、'.join(names)}\n")
    out[key] = {"note": spec["note"], "stations": stations}

for key, spec in AREAS.items():
    picked = area(spec)
    print(f"## {key}：{len(picked)} 站")
    for line in dict.fromkeys(s["line"] for s in picked): print(f"{line}：{'、'.join(s['name'] for s in picked if s['line'] == line)}")
    out[key] = {"note": spec["note"], "stations": [{"nameInTerms": s["name"], "lat": round(s["pt"].y, 5), "lng": round(s["pt"].x, 5), "radiusM": RADIUS_M} for s in picked]}

ts = '''/**
 * 路線圖展開的站清單（PRD 決定 70）。由 scripts/geo/route-stations.py 產生，不要手改。
 * 站名與座標：國土交通省 國土數值情報（鐵道資料）N02-24
 */
export const ROUTE_STATIONS: Record<string, { note: string; stations: { nameInTerms: string; lat: number; lng: number; radiusM: number }[] }> = ''' + json.dumps(out, ensure_ascii=False, indent=1) + ";\n"
open("lib/mock/route-stations.ts", "w").write(ts)
print("寫好 lib/mock/route-stations.ts")
