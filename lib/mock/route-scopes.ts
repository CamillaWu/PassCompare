import type { Pass, TransportRule } from "../types/schema";
import { ROUTE_STATIONS } from "./route-stations";

/**
 * 路線圖讀出來的範圍，套回通票規則（PRD 決定 70；2026-12-16 路線圖讀兩次一致的那幾張）。
 *
 * 為什麼另開一張對照表、不改讀條款產生的檔：理由同 geo-scopes.ts（重讀會蓋掉；讀條款的 AI 不判斷地理，規則 4）。
 * 讀條款時只記得到圖上的主要站、標「不完整」，引擎只能當不確定；這裡換成兩端之間每一站都有座標的清單，
 * 或（Greater Tokyo）換成「這幾家全線」，引擎就能確定判斷。
 *
 * was：原本的寫法，防呆用。票重讀後規則順序或寫法變了，整張票不套、記進 problems（驗收題會擋）。
 */
interface RouteScopeFix {
  rule: number;
  was: TransportRule["scope"]["kind"];
  /** 換成 route-stations.ts 的哪一段站清單；不給就是換成全線（all_lines） */
  stations?: keyof typeof ROUTE_STATIONS;
  /** 為什麼可以確定：寫給收據與審查看 */
  why: string;
}

const FIXES: Record<string, RouteScopeFix[]> = {
  // 京阪京都觀光一日券／24h：圖上只畫主要站，圖註寫「有效路線上每一站都能用」；兩次讀取都是本線 出町柳～石清水八幡宮
  ...Object.fromEntries(["pass_TRN_KYO_KHK1", "pass_TRN_KYO_KHK24"].map(id => [id, [
    { rule: 0, was: "listed_stations" as const, stations: "keihan_kyoto_main" as const, why: "官方範圍圖：京阪本線出町柳～石清水八幡宮，圖註說有效路線上每一站都能用" },
  ]])),
  // 京阪京都大阪觀光一日券／24h：本線、宇治線、交野線已是第 0 條；第 2 條原本是圖上讀得到的零星站名，實際上多出來的是中之島線
  ...Object.fromEntries(["pass_TRN_KSI_KHKO1", "pass_TRN_KSI_KHKO24"].map(id => [id, [
    { rule: 2, was: "listed_stations" as const, stations: "keihan_nakanoshima" as const, why: "官方範圍圖：中之島線全線（天滿橋～中之島）都是有效路線" },
  ]])),
  // 江之島鎌倉 Freepass：條款只寫「江之島・鎌倉區的電車」，官方範圍圖小田急只畫藤澤～片瀨江之島
  pass_TRN_KMK_ENO_FJS: [{ rule: 0, was: "map_area", stations: "odakyu_fujisawa_enoshima", why: "官方範圍圖：小田急只有藤澤～片瀨江之島" }],
  pass_TRN_KMK_ENO_SJK: [{ rule: 1, was: "map_area", stations: "odakyu_fujisawa_enoshima", why: "官方範圍圖：小田急只有藤澤～片瀨江之島" }],
  // Greater Tokyo Pass：圖上這 12 家的路線（含沒標線名的支線）都畫成有效色，只有 JR 是灰色虛線；兩次讀取都這樣判讀。
  // 北總線圖上也畫成有效，但業者清單沒有北總鐵道，照業者清單不算（保守）
  pass_TRN_TYO_GREATER5D: [{ rule: 2, was: "map_area", why: "官方適用路線圖：這幾家的路線全部畫成可搭，只有 JR 不能搭" }],
};

/** 對照表上每一筆。驗收題用它檢查每一筆都真的套上去了 */
export const ROUTE_FIX_RULES = () => Object.entries(FIXES).flatMap(([passId, fixes]) => fixes.map(f => ({ passId, rule: f.rule, stations: f.stations })));

export function applyRouteScopes(passes: Pass[]): { passes: Pass[]; problems: string[] } {
  const problems: string[] = [];
  const out = passes.map(pass => {
    const fixes = FIXES[pass.id];
    if (!fixes || !pass.transportCoverage) return pass;
    const rules = [...pass.transportCoverage.rules];
    const bad = fixes.flatMap(fix => rules[fix.rule]?.scope.kind === fix.was ? [] : [`${pass.id} 第 ${fix.rule} 條規則不是 ${fix.was}（票重讀過？請對一下 lib/mock/route-scopes.ts）`]);
    if (bad.length) { problems.push(...bad); return pass; }
    for (const fix of fixes) {
      // 舊的「沒寫清楚」原因一起拿掉，換成這次確定的依據，收據才不會說錯原因
      const { certainty: _c, certaintyNote: _n, ...rest } = rules[fix.rule];
      const seg = fix.stations ? ROUTE_STATIONS[fix.stations] : undefined;
      rules[fix.rule] = {
        ...rest,
        scope: seg ? { kind: "listed_stations", label: "section", stations: seg.stations, note: seg.note } : { kind: "all_lines" },
      };
    }
    return { ...pass, transportCoverage: { ...pass.transportCoverage, rules } };
  });
  return { passes: out, problems };
}
