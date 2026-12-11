import type { Attraction, Provenance } from "../types/schema";

// ==========================================
// 東京：GRUTTO Pass 2026 的免費設施當成景點門票（2026-12-11 Camilla 選乙，PRD 4.2）
//
// 為什麼要加：GRUTTO 條款寫 94 處「免費入場」，但景點清單沒有這些設施，名稱比對對不到，GRUTTO 永遠算省 ¥0。
// 加哪些：官方「Participating Facilities & Fees」PDF 上有固定大人票價的免費設施，共 80 處；
//   票價寫「依展覽而定」的不加（沒有價錢可比，加了也只能當價格未查）。
//   東京國立博物館、國立西洋美術館、國立科學博物館等大館在 GRUTTO 只有折 ¥100，照舊不是涵蓋。
// 票價：PDF 的大人價；同一處有好幾種展覽價的，用 GRUTTO 涵蓋的那一種裡最低的（門票放低、通票省的錢少算，CLAUDE.md 規則 3）。
// 座標：維基數據（Wikidata）或國土地理院地址查詢，沒有用 Google（條款不准存 Google 座標）。
// 名稱：中文是我們翻的，括號裡照 PDF 英文原名，名稱比對靠括號裡的英文對到條款。
// Google 地點 ID 還沒補：合併後跑 scripts/private/places-ids/run-places-ids.sh。
// ==========================================

/** GRUTTO 官方設施清單 PDF（2026-12-10 存檔） */
const GRUTTO_FEES: Provenance = {
  source_name: "Grutto Pass 2026 Participating Facilities & Fees（東京都歷史文化財團官方）",
  source_url: "https://www.rekibun.or.jp/pdf/grutto/free-discounted_%20Admission_2026_en.pdf",
  fetched_at: "2026-12-10T00:00:00Z",
  is_official: true,
};

/** 一處設施＝一個景點＋一張大人票。tokyo＝false 的在橫濱、千葉、埼玉，不標城市 */
function g(no: string, zh: string, en: string, price: number, scope: string, lat: number, lng: number, tokyo = true): Attraction {
  return {
    id: `attr_TYO_G${no}`,
    name: `${zh} (${en})`,
    ...(tokyo ? { cityName: "東京" } : {}),
    location: { lat, lng },
    ticketOptions: [{
      id: `tkt_TYO_G${no}`,
      name: `大人入場（${scope}）`,
      price,
      description: "票價照 GRUTTO Pass 官方設施清單的大人價；特展、企畫展可能另計，去之前看設施官網。",
      provenance: GRUTTO_FEES,
      flags: [],
    }],
  };
}

export const TOKYO_GRUTTO_ATTRACTIONS: Attraction[] = [
  g("001", "台東區立下町風俗資料館", "SHITAMACHI MUSEUM", 300, "全部展覽", 35.7102, 139.7726),
  g("006", "舊東京音樂學校奏樂堂", "Sogakudo of the Former Tokyo Music School", 300, "常設展與專題展", 35.718034, 139.773125),
  g("008", "上野動物園", "Ueno Zoological Gardens", 600, "入園", 35.7175, 139.77138889),
  g("010", "舊岩崎邸庭園", "Kyu-Iwasaki-tei Gardens", 400, "開放時間內入園", 35.709722, 139.767778),
  g("011", "台東區立朝倉雕塑館", "ASAKURA Museum of Sculpture, Taito", 500, "全部展覽", 35.72684722, 139.76855),
  g("012", "台東區立書道博物館", "CALLIGRAPHY MUSEUM", 500, "全部展覽", 35.724694, 139.776444),
  g("013", "台東區立一葉紀念館", "Ichiyo Memorial Museum", 300, "全部展覽", 35.725556, 139.792806),
  g("014", "石洞美術館", "Sekido Museum of Art", 500, "專題展", 35.7409386, 139.7958609),
  g("015", "文京區立森鷗外紀念館", "Mori Ogai Memorial Museum", 300, "常設展（特展依展覽另計）", 35.724916666666665, 139.76066666666668),
  g("016", "向島百花園", "Mukojima-Hyakkaen Gardens", 150, "入園", 35.724194, 139.815444),
  g("017", "濱口陽三美術館", "Musée Hamaguchi Yozo: Yamasa Collection", 600, "全部展覽", 35.68169, 139.785934),
  g("019", "國立電影資料館", "National Film Archive of Japan", 250, "常設展與特展（不含電影放映）", 35.675527777778, 139.77061111111),
  g("021", "小石川後樂園", "Koishikawa Korakuen Gardens", 300, "開放時間內入園", 35.70511111, 139.74988889),
  g("022", "野球殿堂博物館", "The Baseball Hall of Fame and Museum", 800, "常設展與專題展", 35.705658333333, 139.75191388889),
  g("023", "印刷博物館", "Printing Museum, Tokyo", 500, "常設展與專題展", 35.70933333, 139.74161111),
  g("024", "JCII 相機博物館", "JCII Camera Museum", 300, "入館", 35.685913, 139.742386),
  g("025", "昭和館", "Showa-kan/ National Showa Memorial Museum", 400, "常設展", 35.69502778, 139.75072222),
  g("026", "科學技術館", "SCIENCE MUSEUM", 950, "常設展與專題展", 35.69158333, 139.75305556),
  g("029", "OCHA CULTURE CREATION MUSEUM", "OCHA CULTURE CREATION MUSEUM", 500, "入館", 35.665634, 139.761398),
  g("030", "濱離宮恩賜庭園", "Hama-rikyu Gardens", 300, "開放時間內入園", 35.66, 139.762),
  g("031", "舊芝離宮恩賜庭園", "Kyu-Shiba-rikyu Gardens", 150, "開放時間內入園", 35.655, 139.759),
  g("033", "大倉集古館", "Okura Museum of Art", 1000, "專題展（特展 ¥1,500）", 35.66697222, 139.74333333),
  g("034", "菊池寬實紀念 智美術館", "Kikuchi Kanjitsu Memorial Tomo Museum", 1100, "專題展", 35.6661, 139.745),
  g("035", "泉屋博古館東京", "SEN-OKU HAKUKOKAN MUSEUM TOKYO", 1200, "專題展（特展 ¥1,500）", 35.664642, 139.740814),
  g("042", "港區立鄉土歷史館", "MINATO CITY LOCAL HISTORY MUSEUM", 300, "常設展（專題、特展依展覽另計）", 35.640083, 139.726889),
  g("044", "東京都庭園美術館", "TOKYO METROPOLITAN TEIEN ART MUSEUM", 1000, "本館展覽", 35.636862, 139.719269),
  g("046", "佐藤櫻美術館", "Sato Sakura Museum", 800, "全部展覽", 35.681722, 139.715),
  g("047", "Accessory Museum 飾品博物館", "Accessory Museum", 1000, "常設展與專題展", 35.640438, 139.688568),
  g("048", "五島美術館", "The Gotoh Museum", 1100, "專題展（特展依展覽另計）", 35.61230556, 139.63555556),
  g("049", "長谷川町子美術館", "The Hasegawa Machiko Art Museum", 900, "入館（含長谷川町子紀念館）", 35.62794444, 139.64358333),
  g("050", "世田谷文學館", "Setagaya Literary Museum", 220, "收藏展", 35.6671, 139.609),
  g("051", "世田谷美術館", "Setagaya Art Museum", 220, "收藏展", 35.63158889, 139.62189722),
  g("052", "新宿區立漱石山房紀念館", "Natsume Soseki Memorial Museum", 300, "常設展（特展依展覽另計）", 35.703916666666665, 139.7254722222222),
  g("053", "新宿歷史博物館", "Shinjuku Historical Museum", 300, "常設展（特展依展覽另計）", 35.689917, 139.725667),
  g("054", "文化學園服飾博物館", "BUNKA GAKUEN COSTUME MUSEUM", 1000, "專題展", 35.685299, 139.694275),
  g("055", "日本奧林匹克博物館", "JAPAN OLYMPIC MUSEUM", 500, "常設展與專題展", 35.674894, 139.715199),
  g("056", "古賀政男音樂博物館", "Koga Masao Museum of Music", 550, "常設展與專題展", 35.667908, 139.679718),
  g("057", "東京歌劇城藝廊", "Tokyo Opera City Art Gallery", 1800, "專題展", 35.683, 139.68680556),
  g("059", "新宿區立林芙美子紀念館", "Hayashi Fumiko Memorial Hall", 150, "入館", 35.715861, 139.68425),
  g("060", "知弘美術館‧東京", "Chihiro Art Museum Tokyo", 1200, "全部展覽", 35.72865, 139.60535),
  g("061", "豐島區立熊谷守一美術館", "Kumagai Morikazu Museum of Art", 500, "專題展", 35.733944, 139.691025),
  g("062", "永青文庫美術館", "Eisei Bunko Museum", 1000, "入館", 35.71319444, 139.72325),
  g("063", "古代東方博物館", "The Ancient Orient Museum, Tokyo", 600, "收藏展（特展依展覽另計）", 35.728534, 139.720785),
  g("064", "紙之博物館", "PAPER MUSEUM", 400, "全部展覽", 35.74986111, 139.73869444),
  g("065", "澀澤史料館", "Shibusawa Memorial Museum", 500, "入館", 35.749139, 139.739222),
  g("066", "舊古河庭園", "Kyu-Furukawa Gardens", 150, "開放時間內入園", 35.742972, 139.746694),
  g("067", "六義園", "Rikugien Gardens", 300, "開放時間內入園", 35.73306, 139.74667),
  g("068", "東洋文庫博物館", "TOYO BUNKO MUSEUM", 1000, "專題展", 35.73133333, 139.74858333),
  g("069", "菸草與鹽博物館", "TABACCO & SALT MUSEUM", 300, "常設展與特展", 35.706, 139.80869),
  g("070", "墨田北齋美術館", "THE SUMIDA HOKUSAI MUSEUM", 400, "常設展示室「北齋學習室」（企畫展不含）", 35.69675, 139.800389),
  g("072", "江東區芭蕉紀念館", "Basho Museum", 200, "常設展與專題展", 35.684419, 139.796262),
  g("073", "清澄庭園", "Kiyosumi Gardens", 150, "入園", 35.67994444, 139.79772222),
  g("074", "東京都現代美術館", "Museum of Contemporary Art Tokyo", 500, "收藏展（MOT Collection）", 35.68, 139.80805556),
  g("075", "江東區深川江戶資料館", "Fukagawa Edo Museum", 400, "常設展與特展", 35.68092, 139.8007),
  g("076", "中川船番所資料館", "Nakagawa Funabansho Museum", 200, "常設、專題與特展", 35.68766667, 139.84627778),
  g("077", "地下鐵博物館", "METRO MUSEUM", 220, "常設展與特展", 35.6635, 139.873861),
  g("078", "葛西臨海水族園", "Tokyo Sea Life Park", 700, "入園", 35.64008333, 139.86216667),
  g("079", "夢之島熱帶植物館", "Yumenoshima Tropical Greenhouse Dome", 250, "入館", 35.6513, 139.829),
  g("080", "日本科學未來館", "Miraikan – The National Museum of Emerging Science and Innovation", 630, "常設展", 35.61916667, 139.77666667),
  g("081", "武藏野市立吉祥寺美術館", "Kichijoji Art Museum", 100, "常設展（專題展 ¥300）", 35.705029, 139.578537),
  g("082", "井之頭自然文化園", "Inokashira Park Zoo", 400, "入園", 35.700833, 139.57275),
  g("084", "三鷹市山本有三紀念館", "Mitaka City Yuzo Yamamoto Memorial Museum", 300, "常設展與專題展", 35.69957222, 139.56766667),
  g("085", "三鷹市吉村昭書齋", "Mitaka City Yoshimura Akira Writing Room", 100, "入館", 35.695965, 139.584183),
  g("086", "調布市武者小路實篤紀念館", "Mushakoji Saneatsu Memorial Museum", 200, "全部展覽", 35.656689, 139.581297),
  g("087", "神代植物公園", "Jindai Botanical Gardens", 500, "入園", 35.67136, 139.54591),
  g("088", "府中市美術館", "Fuchu Art Museum", 200, "收藏展（專題展依展覽另計）", 35.678889, 139.492222),
  g("089", "府中市鄉土之森博物館", "FUCHU MUNICIPAL MUSEUM KYODONOMORI", 300, "博物館（天象館 ¥600 另計）", 35.65666667, 139.47305556),
  g("090", "多摩六都科學館", "Tamarokuto Science Center", 1040, "展示室＋天象館或球幕劇場一次", 35.73480556, 139.52286111),
  g("091", "江戶東京建築園", "Edo-Tokyo Open Air Architectural Museum", 400, "入園", 35.71582222, 139.51261389),
  g("092", "小平市平櫛田中彫刻美術館", "KODAIRA HIRAKUSHI DENCHU ART MUSEUM", 300, "常設展（特展依展覽另計）", 35.71797222, 139.47555556),
  g("093", "殿谷戶庭園", "Tonogayato Gardens", 150, "開放時間內入園", 35.699, 139.482),
  g("094", "多摩信用金庫 Tamashin 美術館", "Tamashin Art Museum", 500, "入館（依展覽可能不同）", 35.700699, 139.414383),
  g("095", "多摩動物公園", "Tama Zoological Park", 600, "入園", 35.64972222, 139.40222222),
  g("098", "吉川英治紀念館", "Yoshikawa Eiji Memorial Museum", 500, "入館", 35.79633333333334, 139.21305555555554),
  g("101", "帆船日本丸・橫濱港博物館", "Sail Training Ship NIPPON MARU / Yokohama Port Museum", 800, "帆船日本丸、博物館常設與專題展", 35.453667, 139.633, false),
  g("102", "神奈川縣立歷史博物館", "Kanagawa Prefectural Museum of Cultural History", 300, "常設展", 35.4492, 139.636, false),
  g("103", "橫濱都市發展紀念館・橫濱歐亞文化館", "Museum of Yokohama Urban History / Yokohama Museum of EurAsian Cultures", 200, "常設展（專題展依展覽另計）", 35.44627111, 139.64325611, false),
  g("104", "橫濱開港資料館", "Yokohama Archives of History", 200, "常設展（專題展依展覽另計）", 35.4475, 139.644, false),
  g("105", "千葉市美術館", "Chiba City Museum of Art", 300, "常設展（專題展依展覽另計）", 35.608986, 140.12465, false),
  g("107", "埼玉縣立歷史與民俗博物館", "Saitama Prefectural Museum of History and Folklore", 300, "常設展（專題展 ¥400、特展 ¥600）", 35.92116667, 139.63008333, false),
];
