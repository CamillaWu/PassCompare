import type { Access } from "../types/schema";

/**
 * 東京 GRUTTO Pass 設施的到達路線（契約 v3.29，決定 65）。2026-12-16 Camilla 選甲：80 處全補。
 * 為什麼要補：GRUTTO 使用者幾乎都搭東京地鐵，NAVITIME 額度用完時沒有到達路線就判斷不了地鐵券涵不涵蓋。
 *
 * 資料規則跟 japan-access.ts 一樣：
 *  - 只抄各設施官網「交通／アクセス」頁寫的；官網網址從 GRUTTO 官方設施清單（rekibun.or.jp/grutto/facilities/）連過去
 *  - 官網只寫路線名、沒寫業者的，從路線名推（丸ノ內線＝東京メトロ、大江戸線＝都營），不另外標
 *  - 「JR 山手線・京浜東北線」這種一行寫好幾條的拆成好幾筆；JR 沒寫路線名的 lineName 留空
 *  - 巴士只放寫了業者的（「都営バス 白61」可以；只寫「錦11」不放）
 *  - 順序照官網，第一筆當主要
 * 業者名用業者對照表的寫法（lib/algorithm/name-match.ts），兩端才比得到同一條線。座標在 access-coords.ts（產生的檔）
 */
type Row = [mode: Access["mode"], operator: string, line: string | undefined, station: string];

export const GRUTTO_ACCESS_ROWS: Record<string, { name: string; url: string; rows: Row[] }> = {
  "001": { name: "したまちミュージアム（舊下町風俗資料館）官網 利用案內", url: "https://www.taitogeibun.net/shitamachi/kannai/riyou/", rows: [
    ["rail", "JR東日本", undefined, "上野駅"],
    ["rail", "京成電鉄", undefined, "京成上野駅"],
    ["subway", "東京メトロ", "千代田線", "湯島駅"],
    ["subway", "東京メトロ", "銀座線", "上野駅"],
    ["subway", "東京メトロ", "日比谷線", "上野駅"],
    ["subway", "東京都交通局", "大江戸線", "上野御徒町駅"],
    ["subway", "東京メトロ", "銀座線", "上野広小路駅"],
  ] },
  "006": { name: "舊東京音樂學校奏樂堂 官網 交通（只寫從 JR 上野站走過來的地圖）", url: "https://www.taitogeibun.net/sougakudou/access/", rows: [
    ["rail", "JR東日本", undefined, "上野駅"],
  ] },
  "012": { name: "書道博物館 官網 交通", url: "https://www.taitogeibun.net/shodou/riyou/access/", rows: [
    ["rail", "JR東日本", undefined, "鶯谷駅"],
  ] },
  "013": { name: "一葉紀念館 官網 交通", url: "https://www.taitogeibun.net/ichiyo/riyou/access/", rows: [
    ["subway", "東京メトロ", "日比谷線", "三ノ輪駅"],
    ["bus", "東京都交通局", "都08", "竜泉"],
    ["rail", "首都圏新都市鉄道", "つくばエクスプレス", "浅草駅"],
  ] },
  "044": { name: "東京都庭園美術館 官網 交通（交通圖）", url: "https://www.teien-art-museum.ne.jp/visit/", rows: [
    ["rail", "JR東日本", "山手線", "目黒駅"],
    ["rail", "東急電鉄", "目黒線", "目黒駅"],
    ["subway", "東京メトロ", "南北線", "白金台駅"],
    ["subway", "東京都交通局", "三田線", "白金台駅"],
  ] },
  "046": { name: "郷さくら美術館 官網 交通", url: "https://www.satosakura.jp/", rows: [
    ["rail", "東急電鉄", "東横線", "中目黒駅"],
    ["subway", "東京メトロ", "日比谷線", "中目黒駅"],
  ] },
  "008": { name: "上野動物園 官網 交通", url: "https://www.tokyo-zoo.net/ueno/visitor-info/access/index.html", rows: [
    ["rail", "JR東日本", undefined, "上野駅"],
    ["rail", "京成電鉄", undefined, "京成上野駅"],
    ["subway", "東京メトロ", "銀座線", "上野駅"],
    ["subway", "東京メトロ", "日比谷線", "上野駅"],
    ["subway", "東京都交通局", "大江戸線", "上野御徒町駅"],
    ["subway", "東京メトロ", "千代田線", "根津駅"],
  ] },
  "010": { name: "舊岩崎邸庭園 官網 交通", url: "https://www.tokyo-park.or.jp/park/kyu-iwasaki-tei/", rows: [
    ["subway", "東京メトロ", "千代田線", "湯島駅"],
    ["subway", "東京メトロ", "銀座線", "上野広小路駅"],
    ["subway", "東京都交通局", "大江戸線", "上野御徒町駅"],
    ["rail", "JR東日本", "山手線", "御徒町駅"],
    ["rail", "JR東日本", "京浜東北線", "御徒町駅"],
  ] },
  "011": { name: "朝倉雕塑館 官網 交通", url: "https://www.taitogeibun.net/asakura/guidance/access/", rows: [
    ["rail", "JR東日本", undefined, "日暮里駅"],
    ["rail", "京成電鉄", undefined, "日暮里駅"],
    ["rail", "東京都交通局", "日暮里・舎人ライナー", "日暮里駅"],
  ] },
  "014": { name: "石洞美術館 官網 交通", url: "https://sekido-museum.jp/access/index.html", rows: [
    ["rail", "京成電鉄", undefined, "千住大橋駅"],
  ] },
  "015": { name: "森鷗外紀念館 官網 交通", url: "https://moriogai-kinenkan.jp/modules/contents/index.php?content_id=38", rows: [
    ["subway", "東京メトロ", "千代田線", "千駄木駅"],
    ["subway", "東京メトロ", "南北線", "本駒込駅"],
    ["subway", "東京都交通局", "三田線", "白山駅"],
    ["rail", "JR東日本", "山手線", "日暮里駅"],
  ] },
  "016": { name: "向島百花園 官網 交通", url: "https://www.tokyo-park.or.jp/park/mukojima-hyakkaen/", rows: [
    ["rail", "東武鉄道", "スカイツリーライン", "東向島駅"],
    ["rail", "京成電鉄", "押上線", "京成曳舟駅"],
    ["bus", "東京都交通局", "里22", "百花園前"],
  ] },
  "017": { name: "濱口陽三美術館 官網 交通", url: "https://www.yamasa.com/musee/access/", rows: [
    ["subway", "東京メトロ", "半蔵門線", "水天宮前駅"],
    ["subway", "東京メトロ", "日比谷線", "人形町駅"],
    ["subway", "東京都交通局", "浅草線", "人形町駅"],
  ] },
  "019": { name: "國立電影資料館 官網 交通", url: "https://www.nfaj.go.jp/visit/access/", rows: [
    ["subway", "東京メトロ", "銀座線", "京橋駅"],
    ["subway", "東京都交通局", "浅草線", "宝町駅"],
    ["subway", "東京メトロ", "有楽町線", "銀座一丁目駅"],
    ["rail", "JR東日本", undefined, "東京駅"],
  ] },
  "021": { name: "小石川後樂園 官網 交通", url: "https://www.tokyo-park.or.jp/park/koishikawakorakuen/", rows: [
    ["rail", "JR東日本", "総武線", "水道橋駅"],
    ["subway", "東京メトロ", "丸ノ内線", "後楽園駅"],
    ["subway", "東京メトロ", "南北線", "後楽園駅"],
    ["subway", "東京都交通局", "三田線", "水道橋駅"],
    ["subway", "東京都交通局", "大江戸線", "飯田橋駅"],
    ["rail", "JR東日本", "総武線", "飯田橋駅"],
    ["subway", "東京メトロ", "東西線", "飯田橋駅"],
    ["subway", "東京メトロ", "有楽町線", "飯田橋駅"],
    ["subway", "東京メトロ", "南北線", "飯田橋駅"],
  ] },
  "022": { name: "野球殿堂博物館 官網 交通", url: "https://baseball-museum.or.jp/", rows: [
    ["rail", "JR東日本", "中央線", "水道橋駅"],
    ["rail", "JR東日本", "総武線", "水道橋駅"],
    ["subway", "東京都交通局", "三田線", "水道橋駅"],
    ["subway", "東京都交通局", "大江戸線", "春日駅"],
    ["subway", "東京メトロ", "丸ノ内線", "後楽園駅"],
    ["subway", "東京メトロ", "南北線", "後楽園駅"],
  ] },
  "024": { name: "日本相機博物館 官網 交通", url: "https://www.jcii-cameramuseum.jp/map", rows: [
    ["subway", "東京メトロ", "半蔵門線", "半蔵門駅"],
    ["subway", "東京メトロ", "有楽町線", "麹町駅"],
    ["bus", "東京都交通局", "宿75", "半蔵門"],
  ] },
  "025": { name: "昭和館 官網 交通", url: "https://www.showakan.go.jp/information/", rows: [
    ["subway", "東京メトロ", "東西線", "九段下駅"],
    ["subway", "東京メトロ", "半蔵門線", "九段下駅"],
    ["subway", "東京都交通局", "新宿線", "九段下駅"],
    ["rail", "JR東日本", undefined, "飯田橋駅"],
  ] },
  "026": { name: "科學技術館 官網 交通", url: "https://www.jsf.or.jp/guide/index.html#post-2539", rows: [
    ["subway", "東京メトロ", "東西線", "竹橋駅"],
    ["subway", "東京メトロ", "東西線", "九段下駅"],
    ["subway", "東京メトロ", "半蔵門線", "九段下駅"],
    ["subway", "東京都交通局", "新宿線", "九段下駅"],
  ] },
  "029": { name: "茶文化創造博物館 官網 交通", url: "https://www.ochamuseum.jp/", rows: [
    ["rail", "JR東日本", undefined, "新橋駅"],
    ["subway", "東京都交通局", "大江戸線", "汐留駅"],
    ["subway", "東京メトロ", "銀座線", "新橋駅"],
    ["subway", "東京都交通局", "浅草線", "新橋駅"],
    ["rail", "ゆりかもめ", "ゆりかもめ", "新橋駅"],
  ] },
  "030": { name: "濱離宮恩賜庭園 官網 交通", url: "https://www.tokyo-park.or.jp/park/hama-rikyu/", rows: [
    ["subway", "東京都交通局", "大江戸線", "築地市場駅"],
    ["subway", "東京都交通局", "大江戸線", "汐留駅"],
    ["rail", "ゆりかもめ", "ゆりかもめ", "汐留駅"],
    ["rail", "JR東日本", undefined, "新橋駅"],
    ["subway", "東京メトロ", "銀座線", "新橋駅"],
    ["subway", "東京都交通局", "浅草線", "新橋駅"],
    ["rail", "JR東日本", undefined, "浜松町駅"],
  ] },
  "031": { name: "舊芝離宮恩賜庭園 官網 交通", url: "https://www.tokyo-park.or.jp/park/kyu-shiba-rikyu/", rows: [
    ["rail", "JR東日本", "山手線", "浜松町駅"],
    ["rail", "JR東日本", "京浜東北線", "浜松町駅"],
    ["subway", "東京都交通局", "大江戸線", "大門駅"],
    ["subway", "東京都交通局", "浅草線", "大門駅"],
    ["rail", "ゆりかもめ", "ゆりかもめ", "竹芝駅"],
  ] },
  "033": { name: "大倉集古館 官網 交通", url: "https://www.shukokan.org/basicinfo/", rows: [
    ["subway", "東京メトロ", "南北線", "六本木一丁目駅"],
    ["subway", "東京メトロ", "日比谷線", "神谷町駅"],
    ["subway", "東京メトロ", "日比谷線", "虎ノ門ヒルズ駅"],
    ["subway", "東京メトロ", "銀座線", "溜池山王駅"],
    ["subway", "東京メトロ", "南北線", "溜池山王駅"],
  ] },
  "034": { name: "智美術館 官網 交通", url: "https://www.musee-tomo.or.jp/information/index.html#access", rows: [
    ["subway", "東京メトロ", "日比谷線", "神谷町駅"],
    ["subway", "東京メトロ", "日比谷線", "虎ノ門ヒルズ駅"],
    ["subway", "東京メトロ", "南北線", "六本木一丁目駅"],
    ["subway", "東京メトロ", "南北線", "溜池山王駅"],
    ["subway", "東京メトロ", "銀座線", "溜池山王駅"],
    ["subway", "東京メトロ", "銀座線", "虎ノ門駅"],
  ] },
  "035": { name: "泉屋博古館東京 官網 交通", url: "https://sen-oku.or.jp/tokyo/facility_t/access_t", rows: [
    ["subway", "東京メトロ", "南北線", "六本木一丁目駅"],
    ["subway", "東京メトロ", "日比谷線", "神谷町駅"],
    ["subway", "東京メトロ", "銀座線", "溜池山王駅"],
    ["subway", "東京メトロ", "南北線", "溜池山王駅"],
  ] },
  "042": { name: "港區立鄉土歷史館 官網 交通", url: "https://www.minato-rekishi.com/access/index.html", rows: [
    ["subway", "東京メトロ", "南北線", "白金台駅"],
    ["subway", "東京都交通局", "三田線", "白金台駅"],
    ["bus", "東京都交通局", undefined, "白金台駅前"],
    ["bus", "東急バス", undefined, "白金台駅前"],
  ] },
  "047": { name: "飾品博物館 官網 交通", url: "https://acce-museum.main.jp/information/", rows: [
    ["rail", "東急電鉄", "東横線", "祐天寺駅"],
  ] },
  "048": { name: "五島美術館 官網 交通", url: "https://www.gotoh-museum.or.jp/", rows: [
    ["rail", "東急電鉄", "大井町線", "上野毛駅"],
  ] },
  "049": { name: "長谷川町子美術館 官網 交通", url: "https://www.hasegawamachiko.jp/", rows: [
    ["rail", "東急電鉄", "田園都市線", "桜新町駅"],
    ["bus", "東急バス", "黒07", "桜新町一丁目"],
    ["bus", "東急バス", "都立01", "桜新町一丁目"],
  ] },
  "050": { name: "世田谷文學館 官網 交通", url: "https://www.setabun.or.jp/", rows: [
    ["rail", "京王電鉄", "京王線", "芦花公園駅"],
    ["rail", "京王電鉄", "京王線", "千歳烏山駅"],
    ["bus", "京王バス", undefined, "芦花恒春園"],
  ] },
  // 官網的巴士沒寫業者，只放走路 17 分的用賀站
  "051": { name: "世田谷美術館 官網 交通", url: "https://www.setagayaartmuseum.or.jp/guide/access/", rows: [
    ["rail", "東急電鉄", "田園都市線", "用賀駅"],
  ] },
  "052": { name: "漱石山房紀念館 官網 交通", url: "https://soseki-museum.jp/user-guide/access/", rows: [
    ["subway", "東京メトロ", "東西線", "早稲田駅"],
    ["subway", "東京メトロ", "東西線", "神楽坂駅"],
    ["subway", "東京都交通局", "大江戸線", "牛込柳町駅"],
    ["bus", "東京都交通局", "白61", "牛込保健センター前"],
  ] },
  "053": { name: "新宿歷史博物館 官網 交通", url: "https://www.regasu-shinjuku.or.jp/rekihaku/guidance/91/", rows: [
    ["rail", "JR東日本", "中央線", "四ツ谷駅"],
    ["rail", "JR東日本", "総武線", "四ツ谷駅"],
    ["subway", "東京メトロ", "南北線", "四ツ谷駅"],
    ["subway", "東京メトロ", "丸ノ内線", "四谷三丁目駅"],
    ["subway", "東京都交通局", "新宿線", "曙橋駅"],
  ] },
  "054": { name: "文化學園服飾博物館 官網 交通", url: "https://museum.bunka.ac.jp/guide/access/", rows: [
    ["rail", "JR東日本", undefined, "新宿駅"],
    ["rail", "京王電鉄", undefined, "新宿駅"],
    ["rail", "小田急電鉄", undefined, "新宿駅"],
    ["subway", "東京都交通局", "新宿線", "新宿駅"],
    ["subway", "東京都交通局", "大江戸線", "新宿駅"],
  ] },
  "055": { name: "日本奧林匹克博物館 官網 交通", url: "https://japan-olympicmuseum.jp/jp/access/", rows: [
    ["subway", "東京メトロ", "銀座線", "外苑前駅"],
    ["subway", "東京都交通局", "大江戸線", "国立競技場駅"],
    ["rail", "JR東日本", "総武線", "千駄ケ谷駅"],
  ] },
  "056": { name: "古賀政男音樂博物館 官網 交通", url: "https://www.koga.or.jp/access/index.html", rows: [
    ["rail", "小田急電鉄", undefined, "代々木上原駅"],
    ["subway", "東京メトロ", "千代田線", "代々木上原駅"],
    ["bus", "京王バス", "笹塚循環", "古賀音楽博物館"],
  ] },
  // 官網的巴士沒寫業者，只放鐵路
  "057": { name: "東京歌劇城藝廊 官網 交通", url: "https://www.operacity.jp/ag/access/", rows: [
    ["rail", "京王電鉄", "京王新線", "初台駅"],
  ] },
  "059": { name: "林芙美子紀念館 官網 交通", url: "https://www.regasu-shinjuku.or.jp/rekihaku/fumiko/101130/", rows: [
    ["subway", "東京都交通局", "大江戸線", "中井駅"],
    ["rail", "西武鉄道", "新宿線", "中井駅"],
    ["subway", "東京メトロ", "東西線", "落合駅"],
    ["bus", "西武バス", undefined, "中井駅"],
  ] },
  "060": { name: "知弘美術館東京 官網 交通", url: "https://chihiro.jp/tokyo/", rows: [
    ["rail", "西武鉄道", "新宿線", "上井草駅"],
    ["bus", "西武バス", "荻14", "上井草駅入口"],
  ] },
  "061": { name: "熊谷守一美術館 官網 交通", url: "https://kumagai-morikazu.jp/information", rows: [
    ["subway", "東京メトロ", "有楽町線", "要町駅"],
    ["subway", "東京メトロ", "副都心線", "要町駅"],
    ["subway", "東京メトロ", "有楽町線", "千川駅"],
    ["subway", "東京メトロ", "副都心線", "千川駅"],
    ["rail", "西武鉄道", "池袋線", "椎名町駅"],
    ["bus", "国際興業バス", "池03・05", "要小学校"],
  ] },
  "062": { name: "永青文庫 官網 交通", url: "https://www.eiseibunko.com/traffic.html", rows: [
    ["bus", "東京都交通局", "白61", "目白台三丁目"],
    ["tram", "東京都交通局", "荒川線", "早稲田駅"],
    ["subway", "東京メトロ", "有楽町線", "江戸川橋駅"],
    ["subway", "東京メトロ", "東西線", "早稲田駅"],
  ] },
  "063": { name: "古代東方博物館 官網 交通", url: "https://aom-tokyo.com/visit.html", rows: [
    ["rail", "JR東日本", undefined, "池袋駅"],
    ["subway", "東京メトロ", "有楽町線", "東池袋駅"],
  ] },
  "064": { name: "紙之博物館 官網 交通", url: "https://papermuseum.jp/ja/access/", rows: [
    ["rail", "JR東日本", "京浜東北線", "王子駅"],
    ["subway", "東京メトロ", "南北線", "西ケ原駅"],
    ["tram", "東京都交通局", "荒川線", "飛鳥山駅"],
    ["bus", "東京都交通局", undefined, "飛鳥山"],
  ] },
  "065": { name: "澀澤史料館 官網 交通", url: "https://www.shibusawa.or.jp/access/index.html", rows: [
    ["rail", "JR東日本", "京浜東北線", "王子駅"],
    ["subway", "東京メトロ", "南北線", "西ケ原駅"],
    ["tram", "東京都交通局", "荒川線", "飛鳥山駅"],
    ["bus", "東京都交通局", undefined, "飛鳥山"],
  ] },
  "066": { name: "舊古河庭園 官網 交通", url: "https://www.tokyo-park.or.jp/park/kyu-furukawa/", rows: [
    ["rail", "JR東日本", "京浜東北線", "上中里駅"],
    ["subway", "東京メトロ", "南北線", "西ケ原駅"],
    ["rail", "JR東日本", "山手線", "駒込駅"],
    ["tram", "東京都交通局", "荒川線", "飛鳥山駅"],
  ] },
  "067": { name: "六義園 官網 交通", url: "https://www.tokyo-park.or.jp/park/rikugien/", rows: [
    ["rail", "JR東日本", "山手線", "駒込駅"],
    ["subway", "東京メトロ", "南北線", "駒込駅"],
    ["subway", "東京都交通局", "三田線", "千石駅"],
  ] },
  "069": { name: "菸草與鹽博物館 官網 交通", url: "https://www.tabashio.jp/info/access/index.html", rows: [
    ["subway", "東京メトロ", "半蔵門線", "押上駅"],
    ["subway", "東京都交通局", "浅草線", "押上駅"],
    ["rail", "京成電鉄", undefined, "押上駅"],
    ["subway", "東京都交通局", "浅草線", "本所吾妻橋駅"],
    ["rail", "東武鉄道", "スカイツリーライン", "とうきょうスカイツリー駅"],
    ["rail", "JR東日本", "総武線", "錦糸町駅"],
  ] },
  "070": { name: "墨田北齋美術館 官網 交通", url: "https://hokusai-museum.jp/modules/Page/pages/view/3570", rows: [
    ["subway", "東京都交通局", "大江戸線", "両国駅"],
    ["rail", "JR東日本", "総武線", "両国駅"],
  ] },
  // 官網的巴士只寫系統（錦11 等）沒寫業者，不放
  "072": { name: "芭蕉紀念館 官網 交通", url: "https://www.kcf.or.jp/basho/access/", rows: [
    ["subway", "東京都交通局", "新宿線", "森下駅"],
    ["subway", "東京都交通局", "大江戸線", "森下駅"],
  ] },
  "073": { name: "清澄庭園 官網 交通", url: "https://www.tokyo-park.or.jp/park/kiyosumi/", rows: [
    ["subway", "東京都交通局", "大江戸線", "清澄白河駅"],
    ["subway", "東京メトロ", "半蔵門線", "清澄白河駅"],
  ] },
  "074": { name: "東京都現代美術館 官網 交通", url: "https://www.mot-art-museum.jp/guide/access/", rows: [
    ["subway", "東京メトロ", "半蔵門線", "清澄白河駅"],
    ["subway", "東京都交通局", "大江戸線", "清澄白河駅"],
    ["subway", "東京メトロ", "東西線", "木場駅"],
    ["subway", "東京都交通局", "新宿線", "菊川駅"],
    ["bus", "東京都交通局", undefined, "東京都現代美術館前"],
  ] },
  "075": { name: "深川江戶資料館 官網 交通", url: "https://www.kcf.or.jp/fukagawa/access/", rows: [
    ["subway", "東京都交通局", "大江戸線", "清澄白河駅"],
    ["subway", "東京メトロ", "半蔵門線", "清澄白河駅"],
    ["bus", "東京都交通局", "門33", "清澄庭園前"],
    ["bus", "東京都交通局", "秋26", "清澄白河駅前"],
  ] },
  "076": { name: "中川船番所資料館 官網 交通", url: "https://www.kcf.or.jp/nakagawa/access/", rows: [
    ["subway", "東京都交通局", "新宿線", "東大島駅"],
  ] },
  "077": { name: "地下鐵博物館 官網", url: "https://www.chikahaku.jp/", rows: [
    ["subway", "東京メトロ", "東西線", "葛西駅"],
  ] },
  "078": { name: "葛西臨海水族園 官網 交通", url: "https://www.tokyo-zoo.net/kasai/visitor-info/access/index.html", rows: [
    ["rail", "JR東日本", "京葉線", "葛西臨海公園駅"],
    ["bus", "東京都交通局", undefined, "葛西臨海公園駅前"],
    ["bus", "京成バス", undefined, "葛西臨海公園駅"],
  ] },
  "079": { name: "夢之島熱帶植物館 官網 交通", url: "https://www.yumenoshima.jp/botanicalhall/access", rows: [
    ["subway", "東京メトロ", "有楽町線", "新木場駅"],
    ["rail", "JR東日本", "京葉線", "新木場駅"],
    ["rail", "東京臨海高速鉄道", "りんかい線", "新木場駅"],
    ["bus", "東京都交通局", undefined, "夢の島"],
  ] },
  "080": { name: "日本科學未來館 官網 交通", url: "https://www.miraikan.jst.go.jp/visit/location-directions/", rows: [
    ["rail", "ゆりかもめ", "ゆりかもめ", "東京国際クルーズターミナル駅"],
    ["rail", "ゆりかもめ", "ゆりかもめ", "テレコムセンター駅"],
    ["rail", "東京臨海高速鉄道", "りんかい線", "東京テレポート駅"],
  ] },
  "081": { name: "吉祥寺美術館 官網", url: "https://www.musashino.or.jp/museum/", rows: [
    ["rail", "JR東日本", undefined, "吉祥寺駅"],
    ["rail", "京王電鉄", "井の頭線", "吉祥寺駅"],
  ] },
  "082": { name: "井之頭自然文化園 官網 交通", url: "https://www.tokyo-zoo.net/inokashira/visitor-info/access/index.html", rows: [
    ["rail", "JR東日本", "中央線", "吉祥寺駅"],
    ["rail", "JR東日本", "総武線", "吉祥寺駅"],
    ["rail", "京王電鉄", "井の頭線", "吉祥寺駅"],
    ["bus", "小田急バス", undefined, "文化園前"],
  ] },
  "087": { name: "神代植物公園 官網 交通", url: "https://www.tokyo-park.or.jp/park/jindai/", rows: [
    ["bus", "小田急バス", undefined, "神代植物公園前"],
    ["bus", "京王バス", undefined, "神代植物公園"],
  ] },
  "093": { name: "殿谷戶庭園 官網 交通", url: "https://www.tokyo-park.or.jp/park/tonogayato/", rows: [
    ["rail", "JR東日本", "中央線", "国分寺駅"],
    ["rail", "西武鉄道", "国分寺線", "国分寺駅"],
    ["rail", "西武鉄道", "多摩湖線", "国分寺駅"],
  ] },
  "095": { name: "多摩動物公園 官網 交通", url: "https://www.tokyo-zoo.net/tama/visitor-info/access/index.html", rows: [
    ["rail", "京王電鉄", undefined, "多摩動物公園駅"],
    ["monorail", "多摩モノレール", "多摩モノレール", "多摩動物公園駅"],
  ] },
  "084": { name: "山本有三紀念館 官網 交通", url: "https://mitaka-sportsandculture.or.jp/yuzo/access/", rows: [
    ["rail", "JR東日本", "中央線", "三鷹駅"],
    ["rail", "JR東日本", "中央線", "吉祥寺駅"],
    ["rail", "京王電鉄", "井の頭線", "吉祥寺駅"],
    ["bus", "小田急バス", undefined, "万助橋"],
  ] },
  "085": { name: "吉村昭書齋 官網 交通", url: "https://mitaka-sportsandculture.or.jp/yoshimura/access/", rows: [
    ["rail", "京王電鉄", "井の頭線", "井の頭公園駅"],
  ] },
  "086": { name: "武者小路實篤紀念館 官網 利用案內", url: "https://www.mushakoji.org/about/info.html", rows: [
    ["rail", "京王電鉄", "京王線", "仙川駅"],
    ["rail", "京王電鉄", "京王線", "つつじヶ丘駅"],
  ] },
  "088": { name: "府中市美術館 官網 交通", url: "https://www.city.fuchu.tokyo.jp/art/goriyou/fam_access.html", rows: [
    ["bus", "京王バス", "武71", "天神町二丁目（府中市美術館）"],
    ["bus", "京王バス", undefined, "天神町幼稚園"],
    ["rail", "京王電鉄", "京王線", "東府中駅"],
  ] },
  "089": { name: "府中市鄉土之森博物館 官網 交通", url: "https://www.fuchu-cpf.or.jp/museum/access/1000442.html", rows: [
    ["rail", "JR東日本", "武蔵野線", "府中本町駅"],
    ["rail", "JR東日本", "南武線", "府中本町駅"],
    ["rail", "京王電鉄", "京王線", "分倍河原駅"],
    ["rail", "JR東日本", "南武線", "分倍河原駅"],
    ["rail", "西武鉄道", "多摩川線", "是政駅"],
  ] },
  "090": { name: "多摩六都科學館 官網 交通（交通圖）", url: "https://www.tamarokuto.or.jp/access/", rows: [
    ["rail", "西武鉄道", "新宿線", "花小金井駅"],
    ["bus", "西武バス", undefined, "新青梅街道"],
    ["bus", "西武バス", "吉64", "科学館南入口"],
    ["bus", "西武バス", "田44", "西原グリーンハイツ"],
    ["bus", "関東バス", "鷹03", "田無橋場"],
  ] },
  "091": { name: "江戶東京建築園 官網 交通（各站都要轉巴士，只放巴士站）", url: "https://www.tatemonoen.jp/raien/access.php", rows: [
    ["bus", "西武バス", undefined, "小金井公園西口"],
  ] },
  "092": { name: "平櫛田中雕刻美術館 官網 交通", url: "https://www.city.kodaira.tokyo.jp/kurashi/061/061410.html", rows: [
    ["rail", "西武鉄道", "多摩湖線", "一橋学園駅"],
    ["bus", "西武バス", undefined, "一橋病院"],
  ] },
  "094": { name: "たましん美術館 官網 交通", url: "https://www.tamashinmuseum.org/blank-5", rows: [
    ["rail", "JR東日本", undefined, "立川駅"],
  ] },
  "098": { name: "吉川英治紀念館 官網 交通", url: "https://ome-yoshikawaeiji.net/about.html#facility-access", rows: [
    ["rail", "JR東日本", "青梅線", "二俣尾駅"],
    ["bus", "東京都交通局", undefined, "柚木"],
  ] },
  "101": { name: "帆船日本丸 官網 交通", url: "https://www.nippon-maru.or.jp/access/", rows: [
    ["rail", "JR東日本", "根岸線", "桜木町駅"],
    ["subway", "横浜市交通局", "ブルーライン", "桜木町駅"],
    ["rail", "横浜高速鉄道", "みなとみらい線", "みなとみらい駅"],
    ["rail", "横浜高速鉄道", "みなとみらい線", "馬車道駅"],
    ["bus", "横浜市交通局", undefined, "日本丸メモリアルパーク"],
  ] },
  "102": { name: "神奈川縣立歷史博物館 官網 利用案內", url: "https://ch.kanagawa-museum.jp/guide", rows: [
    ["rail", "横浜高速鉄道", "みなとみらい線", "馬車道駅"],
    ["subway", "横浜市交通局", undefined, "関内駅"],
    ["rail", "JR東日本", undefined, "桜木町駅"],
  ] },
  "103": { name: "橫濱都市發展紀念館 官網 利用案內", url: "https://tohatsu.yokohama-history.org/visit/info/", rows: [
    ["rail", "横浜高速鉄道", "みなとみらい線", "日本大通り駅"],
    ["rail", "JR東日本", "根岸線", "関内駅"],
    ["subway", "横浜市交通局", undefined, "関内駅"],
    ["bus", "横浜市交通局", undefined, "日本大通り駅県庁前"],
  ] },
  "105": { name: "千葉市美術館 官網 交通", url: "https://www.ccma-net.jp/visit/access/", rows: [
    ["rail", "JR東日本", undefined, "千葉駅"],
    ["bus", "京成バス", undefined, "中央3丁目"],
    ["bus", "京成バス", undefined, "大和橋"],
    ["monorail", "千葉都市モノレール", undefined, "葭川公園駅"],
    ["rail", "京成電鉄", undefined, "京成千葉中央駅"],
  ] },
  "107": { name: "埼玉縣立歷史與民俗博物館 官網 交通", url: "https://saitama-rekimin.spec.ed.jp/access", rows: [
    ["rail", "東武鉄道", "アーバンパークライン", "大宮公園駅"],
  ] },
};
