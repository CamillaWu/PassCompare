/**
 * 交通正確率（歐洲 30 段），2026-12-30 Camilla 同意跑。
 *
 * 題目、及格線、標準答案在 vault《【評測】比價王：交通正確率（歐洲 30 段）》，標準答案先寫好才跑這支。
 * 用網站同一套程式：toLegOptions 解讀 Google 回傳，引擎的 legSupport 判斷每種走法哪張票能搭。
 *
 * 結果只印在畫面上給人比對，不存檔：Google 條款不准保存路線內容，文件只記「對或錯、有沒有票價」。
 *
 * 用量：25 段 × 2 個日期 = 50 次 Compute Routes Essentials，寫死最多 75 次；
 * 每次都先記進網站同一本 Upstash 帳（規則 6.16），超過每月煞車就停。
 * 執行：npm run legs:accuracy（要有 .env.local 的 GOOGLE_MAPS_API_KEY、KV_REST_API_URL、KV_REST_API_TOKEN）
 */
import { readFileSync } from "node:fs";
import { comparePlans } from "../lib/algorithm/pricing-engine";
import { getMockData } from "../lib/mock/data";
import { distanceKm, toLegOptions } from "../lib/transport/legs";
import type { LegInput, LegOption } from "../lib/types/schema";

const env = process.argv.includes("--dry") ? "" : readFileSync(process.env.ENV_FILE ?? ".env.local", "utf8");
const get = (k: string) => env.match(new RegExp(`^${k}=(.+)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "");
const KEY = get("GOOGLE_MAPS_API_KEY"), STORE = get("KV_REST_API_URL"), TOKEN = get("KV_REST_API_TOKEN");
if (!process.argv.includes("--dry") && (!KEY || !STORE || !TOKEN)) throw new Error("缺 GOOGLE_MAPS_API_KEY 或 Upstash 設定，不打 Google");

const MAX_CALLS = 75;
/** 跟 lib/limits.ts、scripts/places-lib.mjs 的 routes 煞車同一個數字 */
const MONTHLY = 9500;

type P = [name: string, lat: number, lng: number];
const WIEN: P = ["Wien Hbf", 48.1852, 16.3762], SZG: P = ["Salzburg Hbf", 47.8128, 13.0456];
const ROMA: P = ["Roma Termini", 41.901, 12.5018], FI: P = ["Firenze SMN", 43.7765, 11.2479], MI: P = ["Milano Centrale", 45.4861, 9.2043];
const ZH: P = ["Zürich HB", 47.3779, 8.5403], LU: P = ["Luzern", 47.0502, 8.3103], IO: P = ["Interlaken Ost", 46.6904, 7.8691];

/** 題號、地區、起點、終點、考的通票（id 開頭） */
const LEGS: [number, "austria" | "italy" | "switzerland", P, P, string][] = [
  [1, "austria", WIEN, SZG, "pass_RAIL_IR_AT"],
  [2, "austria", WIEN, ["Graz Hbf", 47.0725, 15.4165], "pass_RAIL_IR_AT"],
  [3, "austria", SZG, ["Innsbruck Hbf", 47.2633, 11.4009], "pass_RAIL_IR_AT"],
  [4, "austria", WIEN, ["Melk", 48.2264, 15.3318], "pass_RAIL_IR_AT"],
  [5, "austria", WIEN, ["Bratislava hl. st.", 48.1588, 17.1067], "pass_RAIL_IR_AT"],
  [6, "austria", ["Flughafen Wien", 48.1207, 16.5633], ["Wien Mitte", 48.2065, 16.3847], "pass_TRN_VIE_24H"],
  [7, "austria", ["Schönbrunn", 48.1859, 16.3189], ["Stephansplatz", 48.2085, 16.3721], "pass_TRN_VIE_24H"],
  [8, "austria", WIEN, ["Krems a.d. Donau", 48.4094, 15.6036], "pass_RAIL_IR_AT"],
  [9, "austria", SZG, ["Schloss Hellbrunn", 47.7622, 13.0606], "pass_ATT_SZG_"],
  [10, "austria", SZG, ["Berchtesgaden Hbf", 47.6266, 13.0004], "pass_ATT_SZG_"],
  [11, "italy", ROMA, FI, "pass_RAIL_ITA_IIT3"],
  [12, "italy", FI, ["Pisa Centrale", 43.7085, 10.3985], "pass_RAIL_ITA_IIT3"],
  [13, "italy", ROMA, ["Napoli Centrale", 40.8529, 14.2724], "pass_RAIL_ITA_IIT3"],
  [14, "italy", FI, ["Siena", 43.3317, 11.3233], "pass_RAIL_ITA_IIT3"],
  [15, "italy", ["La Spezia Centrale", 44.1113, 9.8137], ["Monterosso", 44.1459, 9.6467], "pass_RAIL_ITA_IIT3"],
  [16, "italy", MI, ["Venezia S. Lucia", 45.4413, 12.3211], "pass_RAIL_ITA_IIT3"],
  [17, "italy", MI, ["Como S. Giovanni", 45.809, 9.0727], "pass_RAIL_ITA_IIT3"],
  [18, "italy", ["Fiumicino Aeroporto", 41.7934, 12.2521], ROMA, "pass_ATT_ROM_RP"],
  [19, "italy", ["Colosseo", 41.8902, 12.4922], ["Musei Vaticani", 41.9065, 12.4536], "pass_ATT_ROM_RP"],
  [20, "italy", ["Venezia S. Lucia", 45.4413, 12.3211], ["Murano Colonna", 45.4532, 12.3513], "pass_TRN_VCE_"],
  [21, "switzerland", ZH, LU, "pass_TRN_CHE_STP"],
  [22, "switzerland", ZH, IO, "pass_TRN_CHE_STP"],
  [23, "switzerland", ["Genève", 46.2102, 6.1424], ["Lausanne", 46.5168, 6.6291], "pass_TRN_CHE_STP"],
  [24, "switzerland", ["Bern", 46.949, 7.4391], ["Zermatt", 46.0242, 7.7482], "pass_TRN_CHE_STP"],
  [25, "switzerland", LU, ["Pilatus Kulm", 46.9794, 8.2547], "pass_TRN_CHE_STP"],
  [26, "switzerland", IO, ["Jungfraujoch", 46.5475, 7.9854], "pass_TRN_CHE_STP"],
  [27, "switzerland", ["Zürich Flughafen", 47.4504, 8.5624], ZH, "pass_TRN_CHE_STP"],
  [28, "switzerland", LU, ["Engelberg", 46.8197, 8.4027], "pass_TRN_CHE_STP"],
  [29, "switzerland", ["Chur", 46.8531, 9.529], ["St. Moritz", 46.498, 9.8464], "pass_TRN_CHE_STP"],
  [30, "switzerland", IO, ["Grindelwald", 46.6242, 8.0331], "pass_TRN_CHE_STP"],
];
/** 近期、兩個月後，都是星期二當地早上 9 點 */
const DATES = ["2027-01-12T08:00:00Z", "2027-03-02T08:00:00Z"];

const FIELD_MASK = ["routes.duration", "routes.travelAdvisory.transitFare", "routes.legs.steps.travelMode", "routes.legs.steps.staticDuration",
  "routes.legs.steps.transitDetails.transitLine", "routes.legs.steps.transitDetails.stopDetails"].join(",");

let calls = 0;
async function google(from: P, to: P, departureTime: string): Promise<LegOption[] | string> {
  if (process.argv.includes("--dry")) return "試跑，沒問 Google";
  if (calls >= MAX_CALLS) return "到 75 次上限，沒問";
  calls++;
  const month = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei" }).format(new Date()).slice(0, 7);
  const k = `gmonth:${month}:routes`;
  const r = await fetch(`${STORE}/pipeline`, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" }, body: JSON.stringify([["INCR", k], ["EXPIRE", k, 40 * 86400]]) });
  const used = r.ok ? Number((await r.json() as { result: number }[])[0]?.result) : NaN;
  if (!(used <= MONTHLY)) throw new Error("記帳連不上或超過每月煞車，停止");
  const point = (p: P) => ({ location: { latLng: { latitude: p[1], longitude: p[2] } } });
  const res = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY!, "X-Goog-FieldMask": FIELD_MASK },
    body: JSON.stringify({ origin: point(from), destination: point(to), travelMode: "TRANSIT", computeAlternativeRoutes: true, departureTime, languageCode: "zh-TW" }),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) return `HTTP ${res.status}`;
  return toLegOptions(((await res.json()) as { routes?: never[] }).routes ?? []);
}

const near = (e: { lat: number; lng: number; radiusKm: number }, p: P) => distanceKm(e, { lat: p[1], lng: p[2] }) <= e.radiusKm;

async function one([n, region, from, to, want]: (typeof LEGS)[number]) {
  const data = getMockData(region);
  const manual = data.manualRoutes?.find(m => near(m.from, from) && near(m.to, to));
  const lines: string[] = [];
  const passes = data.passes.filter(p => p.id.startsWith(want));
  for (const date of manual ? [DATES[0]] : DATES) {
    const got = manual ? manual.options : await google(from, to, date);
    if (typeof got === "string" || got.length === 0) { lines.push(`  ${date.slice(5, 10)} ${typeof got === "string" ? got : "沒有路線"}`); continue; }
    const leg: LegInput = { dayIndex: 1, fromName: from[0], toName: to[0], status: "ok", options: got,
      from: { name: from[0], lat: from[1], lng: from[2] }, to: { name: to[0], lat: to[1], lng: to[2] } };
    const out = comparePlans({ searchResults: data, itinerary: { days: [{ dayIndex: 1, items: [] }], startDate: date.slice(0, 10) }, legs: [leg], userInfo: { language: "zh-TW" } });
    const support = out.legSupport[0]?.options ?? [];
    got.forEach((o, i) => {
      const s = support[i];
      const has = (ids?: string[]) => (ids ?? []).some(id => passes.some(p => p.id === id));
      const { covered, ...rest } = s ?? { covered: [] };
      const others = Object.entries(rest).filter(([, v]) => Array.isArray(v) && has(v as string[])).map(([key]) => key);
      lines.push(`  ${manual ? "手寫" : date.slice(5, 10)} [${has(covered) ? "免費" : others.join("+") || "自付"}] 票價 ${o.fare ?? "沒有"}｜${o.steps.map(t => `${t.operatorName} ${t.lineName.slice(0, 24)}（${t.fromStop?.name ?? ""}→${t.toStop?.name ?? ""}）`).join(" + ")}`);
    });
  }
  return `#${n} ${from[0]} → ${to[0]}｜${passes.length ? passes[0].id : "找不到通票 " + want}\n${lines.join("\n")}`;
}

async function main() {
  const results: string[] = [];
  // 修好一個錯之後只重跑那幾段（--only=23,24），不用整份再花一次 Google 次數
  const only = process.argv.find(a => a.startsWith("--only="))?.slice(7).split(",").map(Number);
  const legs = only ? LEGS.filter(l => only.includes(l[0])) : LEGS;
  // 一次 5 段，免得同時打太多
  for (let i = 0; i < legs.length; i += 5) results.push(...await Promise.all(legs.slice(i, i + 5).map(one)));
  console.log(results.join("\n"));
  console.log(`\nGoogle Routes 用了 ${calls} 次`);
}
main().catch(e => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
