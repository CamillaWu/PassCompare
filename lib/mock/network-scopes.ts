import type { GeoArea, Pass } from "../types/schema";
import { COUNTRY_GEO_AREAS } from "./geo-areas-country";

/**
 * 哪些通票「全路網可用」（契約 v3.36，決定 100，2026-12-30 Camilla 選乙）。
 *
 * 為什麼要逐張標：條款都寫「某業者全線」，但北海道 5 日是真的全線，Berner Oberland Pass 寫 SBB 全線、實際只在伯恩高地一帶，
 * 引擎看字面分不出來，所以預設用適用城市 30 公里擋（決定 60）。對過條款、確定真的全線的才列在這裡；忘了列只會少算，不會算得太樂觀。
 *
 * 為什麼另開對照表、不改讀條款產生的檔：理由同 geo-scopes.ts（重讀會蓋掉）。
 *
 * areas：業者會開出通票範圍時填國界（ÖBB 開到慕尼黑、SNCF 開到布魯塞爾）。空的＝不用限制。
 *
 * 刻意不列：Berner Oberland Pass、JR 東京廣域（寫 JR 東日本線，實際只有關東）、
 * Italia in Tour（高鐵 2026-12-30 已排除，但五漁村、波札諾不能搭是寫地名，引擎比不出來，列了會算得太樂觀）
 */
interface NetworkScope { ids: string[]; areas: string[]; why: string }

const series = (prefix: string, versions: (string | number)[]) => versions.map(v => `${prefix}${v}`);
const ONE_COUNTRY = "使用條款：單國票只能在該國（或該區）內使用；參與業者全線可搭";

export const NETWORK_SCOPES: NetworkScope[] = [
  { ids: series("pass_RAIL_HOKKAIDO", [5, 7, 10]), areas: [], why: "條款：JR 北海道全線無限搭乘（北海道新幹線除外，已在排除項目）" },
  { ids: series("pass_RAIL_KYU_ALL", [3, 5, 7]), areas: [], why: "條款：Can be used throughout Kyushu（小倉～博多新幹線是 JR 西日本，已在排除項目）" },
  { ids: ["pass_RAIL_JRP7"], areas: [], why: "條款：JR 全線（NOZOMI、MIZUHO 除外，已在排除項目）" },
  { ids: series("pass_RAIL_JRE_PASS", [5, 10]), areas: [], why: "條款：JR 東日本全線（東海道新幹線除外，已在排除項目）" },
  { ids: series("pass_RAIL_KORAIL", [2, 3, 4, 5]), areas: [], why: "條款：韓國境內 KORAIL 營運的旅客列車（SRT、地鐵除外，已在排除項目）" },
  { ids: series("pass_RAIL_IR_GL", ["4", "5", "7", "15C"]), areas: [], why: "全歐票本來就跨國，參與業者全線可搭" },
  { ids: series("pass_RAIL_IR_AT", [3, 4, 5, 6, 8]), areas: ["geo_at"], why: ONE_COUNTRY },
  { ids: series("pass_RAIL_IR_DE", [3, 4, 5, 7, 10, 15]), areas: ["geo_de"], why: ONE_COUNTRY },
  { ids: series("pass_RAIL_IR_FR", [3, 4, 5, 6, 7, 8]), areas: ["geo_fr"], why: ONE_COUNTRY },
  { ids: series("pass_RAIL_IR_IT", [3, 4, 5, 6, 8]), areas: ["geo_it"], why: ONE_COUNTRY },
  { ids: series("pass_RAIL_IR_ES", [3, 4, 5, 6, 8]), areas: ["geo_es"], why: ONE_COUNTRY },
  { ids: series("pass_RAIL_IR_BNL", [3, 4, 5, 6, 8]), areas: ["geo_benelux"], why: ONE_COUNTRY },
  { ids: series("pass_RAIL_IR_HU", [3, 4, 5, 6, 8]), areas: ["geo_hu"], why: ONE_COUNTRY },
  { ids: series("pass_RAIL_IR_CZ", [3, 4, 5, 6, 8]), areas: ["geo_cz"], why: ONE_COUNTRY },
  { ids: [...series("pass_TRN_CHE_STP", [3, 4, 6, 8, 15]), ...series("pass_TRN_CHE_STPF", [3, 4, 6, 8, 15])], areas: ["geo_ch"], why: "條款：Travel anywhere in Switzerland by train, bus and boat" },
  { ids: ["pass_TRN_CHE_HFC"], areas: ["geo_ch"], why: "條款：瑞士火車、巴士、船 5 折" },
];

const BY_PASS = new Map(NETWORK_SCOPES.flatMap(s => s.ids.map(id => [id, s] as const)));
const ALL_AREAS = new Map(COUNTRY_GEO_AREAS.map(a => [a.id, a]));

/** 把標記套到通票上，回傳改好的通票與用到的國界。沒列的票原樣回傳 */
export function applyNetworkScopes(passes: Pass[]): { passes: Pass[]; geoAreas: GeoArea[] } {
  const used = new Map<string, GeoArea>();
  const out = passes.map(pass => {
    const scope = BY_PASS.get(pass.id);
    // 沒寫適用城市的票本來就不受 30 公里限制，不用標
    if (!scope || !pass.applicableArea) return pass;
    for (const id of scope.areas) { const a = ALL_AREAS.get(id); if (a) used.set(id, a); }
    return { ...pass, applicableArea: { ...pass.applicableArea, wholeNetwork: { areas: scope.areas } } };
  });
  return { passes: out, geoAreas: [...used.values()] };
}
