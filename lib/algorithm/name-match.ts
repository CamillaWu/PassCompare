import type { Attraction, CoverageMatch, NamedTerm, Pass, StationTerm } from "../types/schema";

/**
 * 名稱比對：把條款上寫的設施名稱（nameInTerms）對到票券 id。
 *
 * 這是讀條款之外獨立的一步。F5 發現讀條款的 AI 在名稱對不上時會直接答
 * 「條款沒寫」（「綠色車廂」對「特等車廂」、「一般展望台」對「展望台」），
 * 所以比對不交給它順便做，而是在這裡用看得見的規則做，結果與方法都留下來。
 *
 *  - exact：正規化後名稱相同
 *  - alias：對上景點的別名（2026-11-25）：資料寫的別名（當地語言名稱），加上名稱括號裡的寫法
 *    （「函館山纜車 (Mt. Hakodate Ropeway)」的英文）。一樣要正規化後完全相同，不用「包含」
 *  - unmatched：對不上，引擎會標 NAME_UNMATCHED 並以原價計入
 * 人工指定（manual）由資料端直接寫在 match 裡，這裡不覆蓋。
 */

/**
 * 正規化的結果記起來。引擎試每一種通票組合時，會對同一批業者名、站名反覆正規化，
 * 北海道 8 天的行程一次比價要正規化幾百萬次、花掉 1 秒多，畫面在刪地點時整個卡住（2026-12-02 Camilla 回報）。
 * 正規化是純函式，同樣的字永遠得到同樣的結果，記起來不影響比價結果。
 * 名稱種類有限（票券、業者、站名），設上限只是保險，滿了就清掉重來
 */
const normalized = new Map<string, string>();
const NORMALIZED_MAX = 20000;

/** 去掉括號內容、空白與全形差異，只留比對用的骨幹 */
export function normalizeName(name: string): string {
  const hit = normalized.get(name);
  if (hit !== undefined) return hit;
  const out = name
    .normalize("NFKC")
    .replace(/[（(][^）)]*[）)]/g, "")
    .replace(/[\s　・·]/g, "")
    .toLowerCase();
  if (normalized.size >= NORMALIZED_MAX) normalized.clear();
  normalized.set(name, out);
  return out;
}

export function matchName(nameInTerms: string, attractions: Attraction[]): CoverageMatch {
  const target = normalizeName(nameInTerms);

  for (const attraction of attractions) {
    const attractionName = normalizeName(attraction.name);

    // 1. 景點名＋票種名，或只寫票種名
    for (const ticket of attraction.ticketOptions) {
      const ticketName = normalizeName(ticket.name);
      if (target === attractionName + ticketName || target === ticketName) {
        return { ticketId: ticket.id, method: "exact" };
      }
    }

    // 2. 只寫景點名：景點只有一種票才對得上，有好幾種就不猜
    if (target === attractionName && attraction.ticketOptions.length === 1) {
      return { ticketId: attraction.ticketOptions[0].id, method: "exact" };
    }
  }

  // 3. 別名：規則跟 1、2 一樣（別名＋票種名，或只寫別名而且只有一種票）
  for (const attraction of attractions) {
    for (const alias of attractionAliases(attraction)) {
      const a = normalizeName(alias);
      if (!a) continue;
      for (const ticket of attraction.ticketOptions) {
        if (target === a + normalizeName(ticket.name)) return { ticketId: ticket.id, method: "alias" };
      }
      if (target === a && attraction.ticketOptions.length === 1) return { ticketId: attraction.ticketOptions[0].id, method: "alias" };
    }
  }

  return { ticketId: null, method: "unmatched" };
}

/** 景點的別名：資料寫的，加上名稱括號裡的寫法 */
export function attractionAliases(attraction: Pick<Attraction, "name" | "aliases">): string[] {
  const inBrackets = [...attraction.name.normalize("NFKC").matchAll(/[（(]([^）)]+)[）)]/g)].map(m => m[1]);
  return [...(attraction.aliases ?? []), ...inBrackets];
}

/** 幫每張通票還沒有比對結果的涵蓋項目、折扣與優惠補上 match。已經有的不動 */
export function resolveCoverageMatches(passes: Pass[], attractions: Attraction[]): Pass[] {
  return passes.map(pass => {
    const coverage = pass.coverage.map(c =>
      c.match ? c : { ...c, match: matchName(c.nameInTerms, attractions) }
    );
    // 規則 8.17：同一個折扣可能同時在優惠欄。對到景點、會算錢的，就不要再寫「不計入比價」；
    // 對不到的（餐廳、店家）留著當提示
    const counted = new Set(coverage.filter(c => c.mode === "discount" && c.match?.ticketId).map(c => c.nameInTerms));
    return {
      ...pass,
      coverage,
      perks: (pass.perks ?? []).filter(k => !counted.has(k.nameInTerms)).map(k =>
        k.match ? k : { ...k, match: matchName(k.nameInTerms, attractions) }
      ),
    };
  });
}

/**
 * 業者對照表（2026-12-08 Camilla 選甲）：同一家業者在中文、英文、日文官網的寫法。
 * 為什麼放在程式、不叫 AI 寫成當地名稱：名稱比對跟讀條款分開（F5：AI 會判錯），
 * 這張表看得見、改得到。F4 東京 ④ 的 Tokyo Subway Ticket 兩次分別讀中文頁、英文頁，
 * 「東京Metro地鐵線」對「Tokyo Metro」被判不一致，整張票變成不涵蓋任何路線；
 * 路線資料（NAVITIME）給的是日文名，條款是英文寫法時比價也對不上。
 * 每個新地區要補自己的主要業者。比對用正規化後完全相同，不用「包含」（「東京」不能對到每一家）
 */
const OPERATOR_GROUPS: Record<string, string[]> = {
  // 東京
  "東京メトロ": ["東京メトロ", "東京地下鉄", "Tokyo Metro", "東京Metro", "東京Metro地鐵", "東京地鐵", "東京メトロ地下鉄"],
  "東京都交通局": ["東京都交通局", "都営", "都営地下鉄", "都營", "都營交通", "都營地鐵", "都營地下鐵", "東京都營地鐵", "Toei", "Toei Subway",
    "Bureau of Transportation Tokyo Metropolitan Government", "都営バス", "都營巴士", "Toei Bus", "都電", "東京さくらトラム", "都電荒川線", "日暮里舎人ライナー",
    // 條款把這兩條線當業者寫（都營一日券、東京 Free 車票），路線資料給的公司是東京都交通局（2026-12-31）
    "Tokyo Sakura Tram", "Nippori-Toneri Liner"],
  "JR東日本": ["JR東日本", "東日本旅客鉄道", "JR East", "JR-EAST", "東日本旅客鐵道"],
  // 2026-12-16：SSNK 條款寫「JR-KYUSHU」，沒這筆時 JR 九州的路段一律被當成對不上業者（自付）
  "JR九州": ["JR九州", "九州旅客鉄道", "JR Kyushu", "JR-KYUSHU", "九州旅客鐵道"],
  // 2026-12-31：箱根、江之島、Greater Tokyo 的條款寫「Odakyu」「京王電鐵株式會社」，路線資料給日文名，沒這幾組整家都算自付。
  // 小田急箱根（2024-04 起由箱根登山鐵道、箱根空中纜車、箱根觀光船合併）是另一家公司：只含小田急電車的票不能搭，所以分開列
  "小田急電鉄": ["小田急電鉄", "小田急", "小田急電鐵", "Odakyu", "Odakyu Line", "Odakyu Lines", "Odakyu Railway", "Odakyu Electric Railway"],
  "小田急箱根": ["小田急箱根", "箱根登山鉄道", "箱根登山電車", "箱根登山ケーブルカー", "箱根ロープウェイ", "箱根観光船", "箱根海賊船",
    "Hakone Tozan Train", "Hakone Tozan Railway", "Hakone Tozan Cable Car", "Hakone Ropeway", "Hakone Sightseeing Cruise"],
  "京王電鉄": ["京王電鉄", "京王", "京王電鐵", "Keio", "Keio Corporation"],
  "相模鉄道": ["相模鉄道", "相鉄", "相模鐵道", "相鐵", "Sotetsu", "Sagami Railway"],
  "西武鉄道": ["西武鉄道", "西武", "西武鐵路", "西武鐵道", "Seibu", "Seibu Railway"],
  "東急電鉄": ["東急電鉄", "東急", "東急電鐵", "Tokyu", "Tokyu Railways"],
  "横浜高速鉄道": ["横浜高速鉄道", "横濱高速鐵路", "橫濱高速鐵道", "みなとみらい線", "Yokohama Minatomirai Railway"],
  "横浜市交通局": ["横浜市交通局", "横浜市営地下鉄", "横濱市交通局", "橫濱市交通局", "Transportation Bureau, City of Yokohama", "Yokohama Municipal Subway"],
  "京成電鉄": ["京成電鉄", "京成電鐵", "京成", "Keisei", "Keisei Electric Railway"],
  "京浜急行電鉄": ["京浜急行電鉄", "京急", "京急電鉄", "京濱急行", "京濱急行電鐵", "Keikyu"],
  // 2026-12-30 鎌倉環境手形：江之電一日券條款寫「江ノ電」、路線資料寫「江ノ島電鉄」，互不包含，沒這筆一日券永遠對不上。
  // 電車跟巴士是不同公司，分兩組；京急巴士也不能併進「京急」電車那組
  "江ノ島電鉄": ["江ノ島電鉄", "江ノ電", "江之電", "江之島電鐵", "Enoden", "Enoden Line", "Enoshima Electric Railway", "Enoshima Electric Railway (Enoden)"],
  "江ノ電バス": ["江ノ電バス", "江之電巴士", "Enoden Bus"],
  "京浜急行バス": ["京浜急行バス", "京急バス", "京急巴士", "京濱急行巴士", "Keikyu Bus"],
  "東京モノレール": ["東京モノレール", "Tokyo Monorail", "東京單軌電車"],
  "ゆりかもめ": ["ゆりかもめ", "Yurikamome", "百合海鷗號"],
  "東京臨海高速鉄道": ["東京臨海高速鉄道", "りんかい線", "Rinkai Line", "臨海線", "Tokyo Waterfront Area Rapid Transit"],
  // JR TOKYO Wide Pass、JR 東海周遊券列的地方鐵道（2026-12-31）：條款只有英文名
  "伊豆急行": ["伊豆急行", "伊豆急", "Izu Kyuko", "Izu Kyuko Line", "Izukyu"],
  "上信電鉄": ["上信電鉄", "Joshin Dentetsu"],
  "埼玉新都市交通": ["埼玉新都市交通", "ニューシャトル", "Saitama New Urban Transit"],
  "伊豆箱根鉄道": ["伊豆箱根鉄道", "Izuhakone Railway"],
  "伊勢鉄道": ["伊勢鉄道", "Ise Tetsudo", "Ise Railway"],
  "和歌山電鐵": ["和歌山電鐵", "和歌山電鉄", "Wakayama Electric Railway"],
  "富山地方鉄道": ["富山地方鉄道", "Toyama Chiho Railway"],
  "立山黒部貫光": ["立山黒部貫光", "Alpine Route"],
  // 2026-12-16：JR EAST PASS 條款寫「Tobu Railway」，NAVITIME 回「東武鉄道」，沒這筆直通東武的特急一律對不上
  "東武鉄道": ["東武鉄道", "東武", "東武鐵道", "Tobu", "Tobu Railway"],
  // 2026-12-30 河口湖：條款寫「富士急行線」「Fujikyu Railway」，路線資料是分家後的公司名「富士山麓電気鉄道」，互不包含。
  // 只放電車，富士急巴士是另一家公司，不能併進來
  "富士山麓電気鉄道": ["富士山麓電気鉄道", "富士急行", "富士急行線", "富士急行電車", "Fujikyu Railway", "Fujikyu Railway Line", "Fujikyuko", "Fujikyuko Line", "Fuji Sanroku Electric Railway"],
  // 關西（2026-12-11）：條款有英文、日文、中文寫法，NAVITIME 回公司正式名稱（函館市電回「函館市企業局交通部」那種）。
  // Osaka Metro 的正式名稱是「大阪市高速電気軌道」，市營巴士是「大阪シティバス」，兩家分開：只含地鐵的票不能對到巴士
  "大阪市高速電気軌道": ["大阪市高速電気軌道", "Osaka Metro", "大阪メトロ", "大阪地下鉄", "大阪市営地下鉄", "大阪地鐵", "大阪Metro"],
  "大阪シティバス": ["大阪シティバス", "Osaka City Bus", "大阪市営バス", "大阪市バス", "大阪City Bus", "大阪城市巴士"],
  // 京都市營地鐵與市巴士是同一家（京都市交通局），NAVITIME 兩者都可能回「京都市交通局」：放一組，靠交通方式（subway／bus）區分
  "京都市交通局": ["京都市交通局", "京都市営地下鉄", "京都市交通局地下鉄", "Kyoto City Subway", "Kyoto Municipal Subway", "京都市營地下鐵", "京都地下鐵",
    "京都市営バス", "京都市バス", "Kyoto City Bus", "京都市巴士", "京都市營巴士"],
  "京福電気鉄道": ["京福電気鉄道", "京福電鉄", "嵐電", "Randen", "Keifuku", "京福電氣鐵道", "京福"],
  "阪急電鉄": ["阪急電鉄", "阪急電車", "阪急", "Hankyu", "Hankyu Railway", "阪急電鐵"],
  "阪神電気鉄道": ["阪神電気鉄道", "HANSHIN ELECTRIC RAILWAY", "阪神電車", "阪神", "Hanshin", "Hanshin Railway", "阪神電鐵"],
  "神戸高速鉄道": ["神戸高速鉄道", "KOBE KOSOKU LINE", "Kobe Kosoku", "神戸高速線", "Kobe Rapid Railway", "神戶高速線"],
  "京阪電気鉄道": ["京阪電気鉄道", "京阪電車", "京阪", "Keihan", "Keihan Railway", "Keihan Electric Railway", "京阪電鐵"],
  "近畿日本鉄道": ["近畿日本鉄道", "近鉄", "近鐵", "Kintetsu", "Kintetsu Railway"],
  "南海電気鉄道": ["南海電気鉄道", "Nankai Railway", "南海電鉄", "南海", "Nankai", "Nankai Electric Railway", "南海電鐵"],
  "JR西日本": ["JR西日本", "JR-WEST", "西日本旅客鉄道", "JR West", "JR WEST", "西日本旅客鐵道"],
  "奈良交通": ["奈良交通", "Nara Kotsu", "Nara Kotsu Bus"],
  "神戸市交通局": ["神戸市交通局", "KOBE CITY SUBWAY", "神戸市営地下鉄", "神戸市地下鉄", "Kobe Municipal Subway", "神戶市營地下鐵"],
  "叡山電鉄": ["叡山電鉄", "EIZAN RAILWAY", "叡電", "Eizan Electric Railway", "Eiden", "叡山電鐵"],
  "北大阪急行電鉄": ["北大阪急行電鉄", "KITA-OSAKA KYUKO RAILWAY", "北大阪急行", "北急", "Kita-Osaka Kyuko"],
  "大阪モノレール": ["大阪モノレール", "大阪高速鉄道", "Osaka Monorail", "大阪單軌電車"],
  "神戸新交通": ["神戸新交通", "ポートライナー", "六甲ライナー", "Port Liner", "Rokko Liner", "PORT LINER / ROKKO LINER", "港灣人工島線"],
  "神戸電鉄": ["神戸電鉄", "神鉄", "Shintetsu", "KOBE ELECTRIC RAILWAY (SHINTETSU)", "Kobe Electric Railway"],
  "山陽電気鉄道": ["山陽電気鉄道", "山陽電鉄", "山陽電車", "SANYO ELECTRIC RAILWAY", "Sanyo Electric Railway"],
  "能勢電鉄": ["能勢電鉄", "能勢電車", "NOSE ELECTRIC RAILWAY", "Nose Electric Railway"],
  "阪堺電気軌道": ["阪堺電気軌道", "阪堺電車", "HANKAI TRAMWAY", "Hankai Tramway"],
  "水間鉄道": ["水間鉄道", "MIZUMA RAILWAY", "Mizuma Railway"],
  "伊賀鉄道": ["伊賀鉄道", "Iga Tetsudo", "Iga Railway"],
  "西日本ジェイアールバス": ["西日本ジェイアールバス", "西日本JRバス", "WEST JAPAN JR BUS", "West Japan JR Bus"],
  // 2026-12-16 區域型通票：JR 西日本區域票與 JR EAST PASS 條款寫英文名，路線資料回日文正式名稱
  "JR西日本宮島フェリー": ["JR西日本宮島フェリー", "JR West Miyajima Ferry", "JR宮島フェリー", "宮島渡輪"],
  "IRいしかわ鉄道": ["IRいしかわ鉄道", "IR Ishikawa Railway", "IRいしかわ鐵道"],
  "あいの風とやま鉄道": ["あいの風とやま鉄道", "Ainokaze Toyama Railway", "あいの風とやま鐵道"],
  "ハピラインふくい": ["ハピラインふくい", "Hapi-Line Fukui", "HAPI-LINE FUKUI"],
  "青い森鉄道": ["青い森鉄道", "Aoimori Railway", "青い森鐵道"],
  "IGRいわて銀河鉄道": ["IGRいわて銀河鉄道", "Iwate Galaxy Railway", "IGR", "IGR岩手銀河鐵道"],
  "仙台空港鉄道": ["仙台空港鉄道", "Sendai Airport Transit", "仙台空港アクセス線", "仙台機場鐵道"],
  "三陸鉄道": ["三陸鉄道", "Sanriku Railway", "三陸鐵道"],
  "北越急行": ["北越急行", "Hokuetsu Express", "ほくほく線"],
  "えちごトキめき鉄道": ["えちごトキめき鉄道", "Echigo Tokimeki Railway", "越後心動鐵道"],
  // 韓國（2026-12-16 KORAIL PASS）：Google 路線資料常回「코레일」或「Korail」
  "한국철도공사": ["한국철도공사", "코레일", "KORAIL", "Korail", "Korea Railroad", "Korea Railroad Corporation", "韓國鐵道公社"],
  // 歐洲（2026-12-16 Interrail）：條款寫縮寫或英文名，路線資料常回當地正式名稱或子公司名。
  // 兩個字的縮寫（NS、DB、ČD）不直接當條款名比：業者比對用「包含」，「ns」會包含在 Transport for London 裡
  "Deutsche Bahn": ["Deutsche Bahn", "DB", "DB Fernverkehr", "DB Regio", "DB Regio AG", "S-Bahn Berlin", "S-Bahn München", "S-Bahn Hamburg", "德國鐵路", "德鐵"],
  // 荷蘭、比利時的簡體名是 2027-01-01 實際查到的。認得之後，要補附加費的車靠 lib/transport/legs.ts 的 fixLineName 認出來
  "Nederlandse Spoorwegen": ["Nederlandse Spoorwegen", "NS", "NS International", "荷蘭國鐵", "荷兰铁路", "荷蘭鐵路"],
  "SNCB/NMBS": ["SNCB/NMBS", "SNCB", "NMBS", "SNCB / NMBS", "比利時國鐵", "比利时国家铁路", "比利時國家鐵路"],
  "CFL": ["CFL", "Société Nationale des Chemins de Fer Luxembourgeois", "盧森堡國鐵"],
  "České dráhy": ["České dráhy", "ČD", "Ceske drahy", "Czech Railways", "捷克國鐵"],
  "MÁV": ["MÁV", "MÁV-START", "MAV-START", "MÁV-HÉV", "Hungarian State Railways", "匈牙利國鐵"],
  "GYSEV": ["GYSEV", "Raaberbahn", "GYSEV/Raaberbahn"],
  "ÖBB": ["ÖBB", "OEBB", "Österreichische Bundesbahnen", "ÖBB-Personenverkehr", "奧地利國鐵"],
  // 2026-12-30 交通正確率測驗實際查到：網站問 Google 要中文，它回簡體「意大利列车」「瑞士联邦铁路」，沒列就全部算自付。
  // Trenord 的「北方列車」刻意不列：它跟 Trenitalia 是不同公司，Italia in Tour 不能搭
  "Trenitalia": ["Trenitalia", "Trenitalia Tper", "義大利國鐵", "意大利列车", "意大利列車", "義大利列車"],
  "RENFE": ["RENFE", "Renfe", "Renfe Viajeros", "Rodalies de Catalunya", "Cercanías", "西班牙國鐵"],
  "SNCF": ["SNCF", "SNCF Voyageurs", "TER", "Transilien", "法國國鐵"],
  // 里斯本（2026-12-30，用預覽站實際查過 Google 回傳的名稱）：Google 的中文把 Carris 直譯成「里斯本電力鐵道」、
  // 國鐵給簡體「葡萄牙铁路」、Fertagus 給「塔霍河鐵路」，沒列的話這些路段全部會被當成自付。
  // 郊區的 Carris Metropolitana 是另一家，見 LOOKALIKE_OPERATORS
  "Carris": ["Carris", "里斯本電力鐵道", "Companhia Carris de Ferro de Lisboa"],
  "Fertagus": ["Fertagus", "塔霍河鐵路"],
  // 辛特拉觀光公車：Google 把路線名放在業者欄，實際由 Scotturb 營運
  "Scotturb": ["Scotturb", "Sintra 434", "Sintra 435"],
  "Metropolitano de Lisboa": ["Metropolitano de Lisboa", "Metro de Lisboa", "Lisbon Metro", "里斯本地鐵"],
  "Comboios de Portugal": ["Comboios de Portugal", "CP", "CP-Comboios de Portugal", "CP - Comboios de Portugal", "葡萄牙國鐵", "葡萄牙铁路", "葡萄牙鐵路"],
  "Transtejo Soflusa": ["Transtejo Soflusa", "Transtejo", "TTSL", "TTSL - Transtejo Soflusa"],
  "SBB/CFF/FFS": ["SBB/CFF/FFS", "SBB", "SBB CFF FFS", "CFF", "FFS", "瑞士聯邦鐵路", "瑞士联邦铁路"],
  "Rhätische Bahn": ["Rhätische Bahn", "Rhaetian Railway", "RhB"],
};
const operatorIndex = new Map<string, string>();
for (const [id, names] of Object.entries(OPERATOR_GROUPS)) for (const n of names) operatorIndex.set(normalizeName(n), id);

/** 業者名對到對照表的哪一家；對不上回傳 undefined。結尾的「線」「全線」先去掉（「都營地鐵線」＝「都營地鐵」） */
export function canonicalOperator(name: string): string | undefined {
  const n = normalizeName(name);
  // 官網常寫全名（京成電鐵株式會社、西武鐵路股份公司、Yurikamome Inc.），去掉公司種類再比，不用每家多列一種（2026-12-31）
  const short = n.replace(/(株式會社|株式会社|股份公司|公司|inc\.?)$/, "");
  return operatorIndex.get(n) ?? operatorIndex.get(n.replace(/(全線|線)$/, "")) ?? operatorIndex.get(short);
}

/**
 * 名稱互相包含、其實是不同公司的業者（2026-12-30，接里斯本時發現）。
 * 為什麼要列：業者比對用「包含」，「Carris Metropolitana」（里斯本郊區公車）包含「Carris」（市區公車電車），
 * 不擋的話，只含市區的 24 小時票會把郊區公車也算成免費，結果太樂觀（規則 3）。
 * 前面是短的名稱，後面是包含它、但要分開看的公司
 */
const LOOKALIKE_OPERATORS: [string, string][] = [
  ["Carris", "Carris Metropolitana"],
];
const lookalikes = LOOKALIKE_OPERATORS.map(([a, b]) => [normalizeName(a), normalizeName(b)] as const);
/** 一個名稱含長的那家、另一個只含短的那家：不是同一家 */
function isLookalike(a: string, b: string): boolean {
  return lookalikes.some(([short, long]) => a.includes(long) !== b.includes(long) && a.includes(short) && b.includes(short));
}

/**
 * 業者比對（決定 13）：Routes API 回傳的業者名，對不對得上通票條款寫的業者。
 * 先比條款原名（exact），再比別名（alias）。method 會留下來，F7 要量「不靠別名對上幾成」。
 * 一段路可能有好幾家業者（「A / B」），任何一家對上就算。
 */
export function matchOperator(
  operatorName: string,
  operators: NamedTerm[]
): "exact" | "alias" | "unmatched" {
  const names = operatorName.split(" / ").map(normalizeName).filter(Boolean);
  const same = (a: string, b: string) => a.length > 1 && b.length > 1 && (a === b || a.includes(b) || b.includes(a)) && !isLookalike(a, b);
  for (const n of names) {
    if (operators.some(o => same(n, normalizeName(o.nameInTerms)))) return "exact";
  }
  for (const n of names) {
    if (operators.some(o => (o.aliases ?? []).some(al => same(n, normalizeName(al))))) return "alias";
  }
  // 業者對照表：條款寫「Tokyo Metro」、路線資料給「東京メトロ」，同一家也算對上（記成 alias）
  for (const name of operatorName.split(" / ")) {
    const id = canonicalOperator(name);
    if (id && operators.some(o => [o.nameInTerms, ...(o.aliases ?? [])].some(t => canonicalOperator(t) === id))) return "alias";
  }
  return "unmatched";
}

/**
 * 路線對照表（2026-12-30）：條款寫「Sintra」、路線資料給「Linha de Sintra」，同一條線的不同寫法。
 * 跟業者對照表一樣只認完全相同，不用「包含」。只在業者已經對上之後才比路線，所以「Urbano」不會誤對到別家。
 * 「Urbano」＝Google 給國鐵卡斯卡伊斯線的名稱（實際查過：辛特拉、阿贊布雅、薩度三條都有自己的線名，只有這條寫 Urbano）
 */
const LINE_GROUPS: Record<string, string[]> = {
  "Linha de Sintra": ["Linha de Sintra", "Sintra"],
  "Linha da Azambuja": ["Linha da Azambuja", "Azambuja"],
  "Linha de Cascais": ["Linha de Cascais", "Cascais", "Urbano"],
  "Linha do Sado": ["Linha do Sado", "Sado"],
  "Sintra 434": ["434", "Sintra 434", "Sintra 434 Circular"],
  "Sintra 435": ["435", "Sintra 435", "Sintra 435 Circular"],
  // 北陸（2026-12-30，實際查過 NAVITIME）：JR 路線前面會多「ＪＲ」；七尾～和倉溫泉那段業者是 JR、線名卻是「のと鉄道七尾線」。
  // 富山市電不叫「市内電車」，而是「１系統」「環状線」，前面加公司名（7 系統以後沒有）。富山港線沒查到實際名稱，不猜
  // JR 直通東武的特急（2026-12-31）：條款寫英文車名，路線資料只給車名「日光（…）」，括號比對前會去掉。JR 的「ＪＲ日光線」是另一條線，不會對到
  "特急日光": ["Nikko", "日光", "特急日光"],
  "特急きぬがわ": ["Kinugawa", "きぬがわ", "特急きぬがわ"],
  "特急スペーシアきぬがわ": ["SPACIA Kinugawa", "スペーシアきぬがわ", "特急スペーシアきぬがわ"],
  "七尾線": ["七尾線", "JR七尾線", "のと鉄道七尾線"],
  "城端線": ["城端線", "JR城端線"],
  "氷見線": ["氷見線", "JR氷見線"],
  "越美北線": ["越美北線", "JR越美北線"],
  "小浜線": ["小浜線", "JR小浜線"],
  "富山市内電車": ["市内電車", "市内軌道線", "富山地方鉄道環状線", "環状線", ...[1, 2, 3, 4, 5, 6].flatMap(n => [`富山地方鉄道${n}系統`, `${n}系統`])],
};
const lineIndex = new Map<string, string>();
for (const [id, names] of Object.entries(LINE_GROUPS)) for (const n of names) lineIndex.set(normalizeName(n), id);

/** 車站名去掉「駅、站、역、Station」字尾，「札幌駅」「札幌站」「札幌」才會是同一站 */
export function normalizeStation(name: string): string {
  return normalizeName(name).replace(/(駅|站|역|station)$/u, "");
}

/**
 * 路線、車站比對（v3.1，決定 17、18）。
 *
 * 跟業者不同，這裡**不用「包含」比對**：業者名包含關係大多是同一家（「JR北海道」對「ＪＲ北海道バス」會由交通方式擋掉），
 * 車站卻不是（「札幌」包含在「新札幌」裡，是兩個站）。對錯了會算出過度樂觀的結果，所以只認
 * 正規化後完全相同（exact）或對上別名（alias），其他都當對不上。
 */
export function matchTerm(
  name: string,
  terms: NamedTerm[],
  kind: "line" | "station"
): "exact" | "alias" | "unmatched" {
  const norm = kind === "station" ? normalizeStation : normalizeName;
  const n = norm(name);
  if (!n) return "unmatched";
  if (terms.some(t => norm(t.nameInTerms) === n)) return "exact";
  if (terms.some(t => (t.aliases ?? []).some(a => norm(a) === n))) return "alias";
  const line = kind === "line" ? lineIndex.get(n) : undefined;
  if (line && terms.some(t => [t.nameInTerms, ...(t.aliases ?? [])].some(a => lineIndex.get(norm(a)) === line))) return "alias";
  return "unmatched";
}

/** 預設比對範圍（決定 22）：小於市中心相鄰兩站距離的一半，不容易對到隔壁站 */
export const DEFAULT_STATION_RADIUS_M = 250;

function distanceM(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

export type StationMatch =
  | { method: "coordinate"; station: string; distanceM: number }
  | { method: "exact" | "alias"; station: string }
  | { method: "unmatched" };

/**
 * 上下車站對清單（v3.2，決定 21）：先比座標，沒有座標才比名稱。
 *
 * 實測 Google 回傳的首爾站名，同一條路線就混用簡體、羅馬拼音、繁簡混寫，名稱比對大多對不上。
 * 座標不分語言，所以兩邊都有座標時**只看距離**：就算名稱剛好對得上，距離太遠也不算
 * （同名不同站，例如不同城市的「中央」站）。對到好幾站時取最近的。
 */
export function matchStation(stop: Stop, stations: StationTerm[]): StationMatch {
  // 同一站對同一份清單，答案一定一樣，記著不重算（2027-01-02）：德國全國鐵路票的清單有上百站，
  // 一次比價會問到同一題幾萬次。清單不用了（換地區、算完），WeakMap 會自己清掉
  let known = stationMatches.get(stations);
  if (!known) { known = new Map(); stationMatches.set(stations, known); }
  const key = `${stop.lat},${stop.lng},${stop.name}`;
  let hit = known.get(key);
  if (!hit) { hit = findStation(stop, stations); known.set(key, hit); }
  return hit;
}

type Stop = { name: string; lat?: number; lng?: number };
const stationMatches = new WeakMap<StationTerm[], Map<string, StationMatch>>();

function findStation(stop: Stop, stations: StationTerm[]): StationMatch {
  const hasStopCoord = stop.lat !== undefined && stop.lng !== undefined;
  let best: { station: string; distanceM: number } | undefined;
  for (const st of stations) {
    if (!hasStopCoord || st.lat === undefined || st.lng === undefined) continue;
    const d = distanceM({ lat: stop.lat!, lng: stop.lng! }, { lat: st.lat, lng: st.lng });
    if (d <= (st.radiusM ?? DEFAULT_STATION_RADIUS_M) && (!best || d < best.distanceM)) best = { station: st.nameInTerms, distanceM: Math.round(d) };
  }
  if (best) return { method: "coordinate", ...best };
  // 退回名稱：只比「沒辦法用座標比」的站（任一邊沒座標）
  const byName = stations.filter(st => !hasStopCoord || st.lat === undefined || st.lng === undefined);
  for (const st of byName) {
    const m = matchTerm(stop.name, [st], "station");
    if (m !== "unmatched") return { method: m, station: st.nameInTerms };
  }
  return { method: "unmatched" };
}
