import type { GeoArea, Pass, TransportRule } from "../types/schema";
import { ADMIN_GEO_AREAS } from "./geo-areas-admin";
import { TRACED_GEO_AREAS } from "./geo-areas-traced";
import { JR_GEO_AREAS } from "./geo-areas-jr";

/**
 * 哪張票的哪條交通規則，範圍對到哪塊地（契約 v3.33，決定 70）。
 *
 * 為什麼不直接改各張票的檔案：那些檔是讀條款產生的（不要手改，重讀會蓋掉），而且契約規定
 * 「規則照記條款原文，範圍對到哪塊地是資料的事」（規則 4 的精神：讀條款的 AI 不判斷地理）。
 * 所以對照表獨立放這裡，組資料時才套上去；原本的範圍說明（note）照留。
 *
 * was：那條規則原本的寫法，用來防呆。票重讀後規則順序或寫法變了就丟錯，不會默默套到別條規則上。
 * certainty：
 *  - "stated"：條款文字已經寫清楚「這塊地裡的這家／這種車都能搭」，原本標沒寫清楚只是因為沒有邊界
 *  - "unclear"＋why：除了邊界還有別的沒寫清楚，維持不確定，原因只留那一個。
 *    這樣仍然有用：站在範圍外可以確定不涵蓋，不會再列進「可能再省」
 */
interface GeoScopeFix {
  rule: number;
  /**
   * all_lines、listed_lines（12-16 加）：條款寫「布達佩斯行政區界內的 BKK 全線、HÉV H5～H9」，
   * 讀的人照記成全線／列出路線，邊界只留在引文裡。HÉV H5 會開出市界到聖安德烈（Szentendre），
   * 不加範圍會把市界外那段也算成涵蓋（太樂觀，API 盲讀核對抓到的）
   */
  was: "map_area" | "listed_stations" | "all_lines" | "listed_lines";
  /** 原規則沒有範圍說明（全線、列出路線）時，geo_area 的 note 用這句（照條款怎麼寫範圍） */
  note?: string;
  areas: string[];
  exceptAreas?: string[];
  certainty: "stated" | "unclear";
  why?: string;
  /** 原規則有一部分範圍裝不進這塊地（例：另含札幌－小樽高速巴士）：把原規則留一份，說明改成這句，照舊算不確定 */
  keepRest?: string;
  /**
   * 拿掉業者條件：條款寫的是總稱（Bayern-Ticket「alle Eisenbahnunternehmen」＝所有鐵路公司），
   * 不是業者名，名稱比對永遠對不上任何一家。有地理範圍後，看地點與交通方式就夠
   */
  dropOperators?: boolean;
}

const HAKONE_BUS = ["geo_jp_hakone_town", "geo_jp_odawara_sta", "geo_jp_gotemba_sta", "geo_jp_mishima_sta"];

const FIXES: Record<string, GeoScopeFix[]> = {
  // ---- 東京：JR「東京 23 區內」 ----
  pass_RAIL_TYO_TOKUNAI: [{ rule: 0, was: "map_area", areas: ["geo_jp_tokyo_23ku"], certainty: "stated" }],
  pass_TRN_TYO_TOKYOFREE: [{ rule: 0, was: "map_area", areas: ["geo_jp_tokyo_23ku"], certainty: "stated" }],
  // ---- 箱根：官方範圍圖是示意圖（箱根町內的巴士線＋通到小田原、御殿場、三島的線）。
  // 用「箱根町＋三個端點站」當範圍：町內的站都算，往三個端點的途中站當範圍外（保守）。伊豆箱根巴士不能搭，靠規則的業者名擋
  ...Object.fromEntries(([["pass_TRN_HKN_FREE_SJK2", 5], ["pass_TRN_HKN_FREE_SJK3", 5], ["pass_TRN_HKN_FREE_ODW2", 4], ["pass_TRN_HKN_FREE_ODW3", 4], ["pass_TRN_HKN_KAMAKURA3", 6], ["pass_TRN_KGC_FUJIHAKONE", 5]] as [string, number][])
    .map(([id, rule]) => [id, [{ rule, was: "map_area" as const, areas: HAKONE_BUS, certainty: "stated" as const }]])),
  // ---- 河口湖：條款寫「河口湖、西湖、鳴澤、精進湖、本栖湖地區的一般路線巴士」「富士五湖地區的一般路線巴士」，對到市町村
  pass_TRN_KGC_LAKEBUS1: [{ rule: 1, was: "map_area", areas: ["geo_jp_kawaguchiko_narusawa"], certainty: "stated" }],
  pass_TRN_KGC_LAKEBUS2: [{ rule: 1, was: "map_area", areas: ["geo_jp_kawaguchiko_narusawa"], certainty: "stated" }],
  pass_TRN_KGC_RAILBUS2: [{ rule: 2, was: "map_area", areas: ["geo_jp_fuji_five_lakes"], certainty: "stated" }],
  // ---- 關西：近鐵 2 日「大阪府、奈良縣、京都府全域的近鐵」 ----
  pass_TRN_KSI_KRP2: [{ rule: 0, was: "map_area", areas: ["geo_jp_osaka_nara_kyoto"], certainty: "stated" }],
  // ---- 北海道 ----
  // 條款分兩句：札幌市內的 JR 北海道巴士、札幌－小樽高速巴士。前一句是一塊地；後一句是一條線，
  // 用「札幌＋小樽」兩塊地會把小樽市內的 JR 巴士也算進去（條款沒說），所以留成原樣算不確定
  pass_RAIL_HOKKAIDO5: [{ rule: 1, was: "map_area", areas: ["geo_jp_sapporo"], certainty: "stated", keepRest: "札幌－小樽的高速巴士（限 JR 北海道巴士）" }],
  pass_TRN_HKD_PASSPORT1: [{ rule: 2, was: "map_area", areas: ["geo_jp_hakodate_6"], certainty: "stated" }],
  // ---- 福岡 ----
  // City Pass 官網只寫「巴士、電車、地鐵、渡輪」，沒列是哪幾家（JR 能不能搭沒寫）→ 範圍內仍不確定
  pass_TRN_FUK_CITYPASS: [{ rule: 0, was: "listed_stations", areas: ["geo_jp_fukuoka_city"], certainty: "unclear", why: "官網只寫「巴士、電車、地鐵、渡輪一日無限搭」，沒列是哪幾家業者能搭（涵蓋路線在沒存到的導覽地圖 PDF）" }],
  pass_TRN_FUK_CITYPASS_DZF: [{ rule: 0, was: "listed_stations", areas: ["geo_jp_fukuoka_city", "geo_jp_dazaifu"], certainty: "unclear", why: "官網只寫「巴士、電車、地鐵、渡輪一日無限搭」，沒列是哪幾家業者能搭（涵蓋路線在沒存到的導覽地圖 PDF）" }],
  pass_TRN_FUK_NT1DAY: [{ rule: 2, was: "map_area", areas: ["geo_jp_nishitetsu_bus_1day"], certainty: "stated" }],
  pass_TRN_FUK_NTBUSCITY: [{ rule: 0, was: "map_area", areas: ["geo_jp_fukuoka_city"], certainty: "stated" }],
  // SUNQ 三張都維持不確定（2026-12-12 程式審查 中3）：這條規則沒有業者條件，標成寫清楚的話範圍內「任何巴士」都算涵蓋，
  // 沒加盟的業者、社區巴士、定期觀光巴士也會被算成免費。契約 v3.33「確定程度」本來就寫 SUNQ 還有別的沒寫清楚、要維持不確定。
  // 補上官網的加盟業者清單當業者條件之後，才能改回寫清楚。現在的好處仍在：站在範圍外可以確定不涵蓋
  pass_TRN_FUK_SUNQN2: [{ rule: 0, was: "listed_stations", areas: ["geo_jp_kyushu_north_shimonoseki_nagato"], certainty: "unclear", why: "官網只寫縣市範圍與「高速巴士、市內路線巴士」，沒列是哪幾家業者與路線能搭；部分高速巴士要預約座位" }],
  // 2026-12-30 重讀核對：熊本縣內的人吉、八代、山都町（大和町）站「不在北部九州票範圍」官網寫得很清楚（SUNQ About 頁，存下的原文有這句），
  // 以前這裡寫「找不到出處」是錯的。維持不確定的真正原因跟 2 日票一樣：沒列哪幾家業者能搭
  pass_TRN_FUK_SUNQN3: [{ rule: 0, was: "listed_stations", areas: ["geo_jp_kyushu_north_shimonoseki"], certainty: "unclear", why: "官網只寫縣市範圍與「高速巴士、市內路線巴士」，沒列是哪幾家業者與路線能搭；熊本縣的人吉、八代、山都町站不在範圍內；部分高速巴士要預約座位" }],
  // ---- 香港：港鐵遊客一日通不能往返羅湖、落馬洲。路線名是「東鐵綫」看不出來，要看上下車站（規則 4.15.12） ----
  pass_TRN_HKG_MTRDAY: [{ rule: 0, was: "all_lines", areas: ["geo_hk_all"], exceptAreas: ["geo_hk_lo_wu", "geo_hk_lok_ma_chau"], certainty: "stated", note: "羅湖、落馬洲以外的港鐵全線" }],
  // ---- 德國：Bayern-Ticket。州界外條款點名的三站另外補（Sonneberg 少用，沒補） ----
  pass_RAIL_BAV_BYT: [{ rule: 0, was: "map_area", areas: ["geo_de_bayern", "geo_at_salzburg_hbf", "geo_at_kufstein", "geo_de_ulm_hbf"], certainty: "unclear", dropOperators: true, why: "條款說有幾條路線與公車不承認這張票，清單在沒存到的 PDF；長途車（ICE、IC）不能搭" }],
  // ---- 高山：官網寫「高山市內所有路線巴士」，只描市區（高山市行政區包含新穗高，太大） ----
  pass_TRN_TKY_NOHI_CITY2: [{ rule: 0, was: "map_area", areas: ["geo_jp_takayama_urban"], certainty: "stated" }],
  // ---- 熊本 ----
  // 縣內版「一部対象外」的區塊只畫在圖上，還沒描 → 範圍內仍不確定
  pass_TRN_KMJ_WK1: [{ rule: 2, was: "map_area", areas: ["geo_jp_kumamoto_wakuwaku1"], certainty: "stated" }],
  pass_TRN_KMJ_WKKEN: [{ rule: 3, was: "map_area", areas: ["geo_jp_kumamoto_pref"], certainty: "unclear", why: "官網寫「熊本縣內幾乎全域（一部分不能用）」，不能用的區塊只畫在地圖上" }],
  pass_TRN_KYU_SUNQS3: [{ rule: 0, was: "listed_stations", areas: ["geo_jp_kyushu_south_3"], certainty: "unclear", why: "官網只寫縣市範圍與「高速巴士、市內路線巴士」，沒列是哪幾家業者與路線能搭；部分高速巴士要預約座位" }],
  // ---- JR 區域票（決定 72：路線圖讀兩次不一致，改照官方範圍圖用 JR 站描成一塊地）----
  // 範圍由 scripts/geo/jr-pass-areas.py 從國土數值情報鐵道資料（N02）的 JR 站點算出；邊界站寧可少圈（規則 3 保守）
  pass_RAIL_KSI_JRMINI: [{ rule: 0, was: "map_area", areas: ["geo_jp_jr_kansai_mini"], certainty: "stated" }],
  pass_RAIL_JRKYUSHU_NORTH3: [{ rule: 0, was: "map_area", areas: ["geo_jp_jr_kyushu_north"], certainty: "stated" }],
  pass_RAIL_JRKYUSHU_NORTH5: [{ rule: 0, was: "map_area", areas: ["geo_jp_jr_kyushu_north"], certainty: "stated" }],
  // 鹿兒島本線熊本～八代在官方圖上有含，但站點太靠北九州範圍的切點，先不圈（保守當自付）
  pass_RAIL_KYU_S3: [{ rule: 0, was: "map_area", areas: ["geo_jp_jr_kyushu_south"], certainty: "stated" }],
  // 官網文字寫範圍含 JR 四國（兒島～高松），但條款的業者只寫 JR-WEST，四國段不圈（保守）
  // 第 2 條是「範圍內的特急對號座」，範圍跟第 0 條同一塊
  pass_RAIL_KSI_JRWIDE: [
    { rule: 0, was: "map_area", areas: ["geo_jp_jr_kansai_wide"], certainty: "stated" },
    { rule: 2, was: "map_area", areas: ["geo_jp_jr_kansai_wide"], certainty: "stated" },
  ],
  // ---- 2026-12-16 JR 西日本 4 張：第 0 條是在來線範圍、另一條是「範圍內的特急對號座」，都對到同一塊（照官方圖端點算） ----
  // 官方圖上的京都丹後鐵道、和歌山電鐵、JR 四國（兒島～高松）只在圖例出現、條款文字沒寫能搭，不圈（保守）
  pass_RAIL_JRW_KH5: [
    { rule: 0, was: "map_area", areas: ["geo_jp_jr_kansai_hiroshima"], certainty: "stated" },
    { rule: 2, was: "map_area", areas: ["geo_jp_jr_kansai_hiroshima"], certainty: "stated" },
  ],
  pass_RAIL_JRW_KK7: [
    { rule: 0, was: "map_area", areas: ["geo_jp_jr_kansai_hokuriku"], certainty: "stated" },
    { rule: 6, was: "map_area", areas: ["geo_jp_jr_kansai_hokuriku"], certainty: "stated" },
  ],
  // 北陸拱型 Pass（2026-12-16）：範圍照 JR 東日本頁有站名的地圖算；第 0 條在來線、第 4 條範圍內特急對號座
  pass_RAIL_JRW_ARCH7: [
    { rule: 0, was: "map_area", areas: ["geo_jp_jr_hokuriku_arch"], certainty: "stated" },
    { rule: 4, was: "map_area", areas: ["geo_jp_jr_hokuriku_arch"], certainty: "stated" },
  ],
  pass_RAIL_JRW_ALL7: [
    { rule: 0, was: "map_area", areas: ["geo_jp_jr_west_all"], certainty: "stated" },
    { rule: 6, was: "map_area", areas: ["geo_jp_jr_west_all"], certainty: "stated" },
  ],
  pass_RAIL_JRW_HY5: [
    { rule: 0, was: "map_area", areas: ["geo_jp_jr_hiroshima_yamaguchi"], certainty: "stated" },
    { rule: 2, was: "map_area", areas: ["geo_jp_jr_hiroshima_yamaguchi"], certainty: "stated" },
  ],
  pass_RAIL_SSNK: [{ rule: 3, was: "map_area", areas: ["geo_jp_jr_ssnk"], certainty: "stated" }],
  // 北海道段是另一條規則（JR 北海道的站名清單），這裡只換 JR 東日本那條
  pass_RAIL_JRT_SHKD: [{ rule: 0, was: "map_area", areas: ["geo_jp_jr_tohoku_south_hokkaido"], certainty: "stated" }],
  // 讀條款記成「JR 東日本全線」，但官方範圍圖寫明輕井澤、熱海、大月在範圍外（長野、松本、甲府也沒塗色）。
  // 全線太樂觀（東京→松本會被算成涵蓋），改用官方圖的範圍（2026-12-16 路線圖核對抓到）
  pass_RAIL_JRE_SHKD: [{ rule: 0, was: "all_lines", areas: ["geo_jp_jr_east_south_hokkaido"], certainty: "stated", note: "輕井澤、熱海、大月以外的 JR 東日本路線（官方範圍圖）" }],
  // ---- 布達佩斯（12-16，API 盲讀核對抓到）：BKK 交通票、Budapest Card 條款都寫「布達佩斯行政區界內」 ----
  // 對話讀把 BKK 記成全線、HÉV 記成 H5～H9，邊界只在引文裡 → HÉV 開到市界外（聖安德烈、格德勒）那段會被算成涵蓋。
  // HÉV 改成「HÉV 業者＋市界內」：H5～H9 就是全部的 HÉV 路線，不會多算
  ...Object.fromEntries(["pass_TRN_BUD_BKK24", "pass_TRN_BUD_BKK72"].map(id => [id, [
    { rule: 0, was: "all_lines" as const, areas: ["geo_hu_budapest"], certainty: "stated" as const, note: "布達佩斯行政區界內（Within the administrative boundaries of Budapest）" },
    { rule: 1, was: "listed_lines" as const, areas: ["geo_hu_budapest"], certainty: "stated" as const, note: "布達佩斯行政區界內的 HÉV H5、H6、H7、H8、H9" },
    { rule: 2, was: "map_area" as const, areas: ["geo_hu_budapest"], certainty: "stated" as const },
    { rule: 3, was: "map_area" as const, areas: ["geo_hu_budapest"], certainty: "unclear" as const, why: "原文只寫「selected suburban buses by VOLÁN」，沒列是哪幾條" },
  ]])),
  ...Object.fromEntries(["pass_ATT_BUD_BC24", "pass_ATT_BUD_BC48", "pass_ATT_BUD_BC72", "pass_ATT_BUD_BC96", "pass_ATT_BUD_BC72P"].map(id => [id, [
    { rule: 0, was: "all_lines" as const, areas: ["geo_hu_budapest"], certainty: "stated" as const, note: "布達佩斯行政區界內的大眾運輸" },
    { rule: 1, was: "map_area" as const, areas: ["geo_hu_budapest"], certainty: "stated" as const },
    { rule: 2, was: "map_area" as const, areas: ["geo_hu_budapest"], certainty: "stated" as const },
  ]])),
  pass_ATT_BUD_BC72F: [{ rule: 0, was: "all_lines", areas: ["geo_hu_budapest"], certainty: "stated", note: "布達佩斯行政區界內的大眾運輸" }],
  // ---- 布拉格：PID 24／72 小時票是「布拉格」票（P、0、B 區）、Prague Visitor Pass 的交通也只限布拉格市內。
  // 用市界當範圍：B 區有一小圈在市界外，那段當範圍外（保守）
  pass_TRN_PRG_PID24: [{ rule: 0, was: "all_lines", areas: ["geo_cz_prague"], certainty: "stated", note: "布拉格（P、0、B 區）" }],
  pass_TRN_PRG_PID72: [{ rule: 0, was: "all_lines", areas: ["geo_cz_prague"], certainty: "stated", note: "布拉格（P、0、B 區）" }],
  ...Object.fromEntries(["pass_ATT_PRG_PVP48", "pass_ATT_PRG_PVP72", "pass_ATT_PRG_PVP120"].map(id => [id, [
    { rule: 0, was: "all_lines" as const, areas: ["geo_cz_prague"], certainty: "stated" as const, note: "布拉格市內的大眾運輸（不含郊區巴士與火車）" },
  ]])),
};

const ALL_AREAS = new Map([...ADMIN_GEO_AREAS, ...TRACED_GEO_AREAS, ...JR_GEO_AREAS].map(a => [a.id, a]));

function noteOf(rule: TransportRule): string {
  const s = rule.scope;
  if (s.kind === "map_area" || s.kind === "geo_area") return s.note;
  if (s.kind === "listed_stations") return s.note ?? s.stations.map(st => st.nameInTerms).join("、");
  return "";
}

/** 對照表上每一筆「哪張票的第幾條規則」。驗收題用它檢查每一筆都真的套上去了（低8） */
export const GEO_FIX_RULES = () => Object.entries(FIXES).flatMap(([passId, fixes]) => fixes.map(f => ({ passId, rule: f.rule })));

/** 把對照表套到通票上，回傳改好的通票與用到的範圍。沒在表上的票原樣回傳（同一個物件） */
export function applyGeoScopes(passes: Pass[]): { passes: Pass[]; geoAreas: GeoArea[]; problems: string[] } {
  const used = new Map<string, GeoArea>();
  const problems: string[] = [];
  const out = passes.map(pass => {
    const fixes = FIXES[pass.id];
    if (!fixes || !pass.transportCoverage) return pass;
    const rules = [...pass.transportCoverage.rules];
    // 對不上就整張票不套、照讀條款原本的樣子用，並記進 problems（程式審查 低8）。
    // 以前是丟錯誤：地區清單在網站載入時讀全部地區，一張票重讀後規則順序變了，整個網站就打不開。
    // 不套是安全的：原本的規則是讀的人標「沒寫清楚」的地圖範圍，引擎當不確定、不算錢。驗收題會檢查 problems 是空的，所以不會默默壞掉
    const bad = fixes.flatMap(fix => {
      const rule = rules[fix.rule];
      if (!rule || rule.scope.kind !== fix.was) return [`${pass.id} 第 ${fix.rule} 條規則不是 ${fix.was}（票重讀過？請對一下 lib/mock/geo-scopes.ts）`];
      return [...fix.areas, ...(fix.exceptAreas ?? [])].filter(id => !ALL_AREAS.has(id)).map(id => `${pass.id} 找不到範圍 ${id}`);
    });
    if (bad.length) { problems.push(...bad); return pass; }
    for (const fix of fixes) {
      const rule = rules[fix.rule];
      for (const id of [...fix.areas, ...(fix.exceptAreas ?? [])]) used.set(id, ALL_AREAS.get(id)!);
      // certainty 與 certaintyNote 一起換：留著舊的「沒列路線」會讓收據說錯原因
      const { certainty: _c, certaintyNote: _n, operators, ...rest } = rule;
      rules[fix.rule] = {
        ...rest,
        ...(operators && !fix.dropOperators ? { operators } : {}),
        scope: { kind: "geo_area", areas: fix.areas, ...(fix.exceptAreas ? { exceptAreas: fix.exceptAreas } : {}), note: noteOf(rule) || fix.note || "" },
        ...(fix.certainty === "unclear" ? { certainty: "unclear" as const, certaintyNote: fix.why } : {}),
      };
      if (fix.keepRest) rules.push({ ...rule, scope: { kind: "map_area", note: fix.keepRest } });
    }
    return { ...pass, transportCoverage: { ...pass.transportCoverage, rules } };
  });
  return { passes: out, geoAreas: [...used.values()], problems };
}
