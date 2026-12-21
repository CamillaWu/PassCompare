/**
 * F7 正式量測（首爾）
 *
 * 台帳 F7：「Routes API 回傳的大眾運輸路線，業者名稱有九成以上能自動對應到通票條款寫的業者」。
 * 日本查不到資料（台帳 F7 補記），改在首爾量（Schema v3 決定 11）。
 *
 * 這支腳本只做第一步：查 20 段真實路線，列出所有出現過的業者名稱，以及程式自動比對的結果。
 * 「每個業者名稱實際是哪家、該不該被涵蓋」是標準答案，要由人對照官方資料決定，不能拿程式結果當答案。
 *
 * 費用：20 次 Compute Routes Essentials。執行：npm run f7:seoul
 */
import { readFileSync } from "node:fs";
import { toLegOptions } from "../lib/transport/legs";
import { matchOperator } from "../lib/algorithm/name-match";
import { getMockData, SEOUL_METRO_OPERATORS } from "../lib/mock/data";

const env = readFileSync(".env.local", "utf8");
const KEY = env.match(/^GOOGLE_MAPS_API_KEY=(.+)$/m)?.[1]?.trim();
if (!KEY) throw new Error("找不到 GOOGLE_MAPS_API_KEY");

/** 觀光客常走的 20 段。刻意放了機場線、首爾市外、短距離，這些是容易出錯的地方 */
const LEGS: [string, string][] = [
  ["明洞站", "景福宮"],
  ["弘大入口站", "明洞站"],
  ["仁寺洞", "東大門設計廣場"],
  ["江南站", "COEX"],
  ["首爾站", "N首爾塔"],
  ["梨泰院站", "聖水站"],
  ["東大門站", "樂天世界"],
  ["金浦機場", "弘大入口站"],
  ["仁川國際機場第一航廈", "首爾站"],
  ["首爾站", "汝矣島漢江公園"],
  ["汝矣島站", "弘大入口站"],
  ["景福宮", "北村韓屋村"],
  ["樂天世界", "江南站"],
  ["狎鷗亭羅德奧站", "清潭站"],
  ["新村站", "梨大站"],
  ["惠化站", "東大門站"],
  ["蠶室站", "首爾林"],
  ["光化門", "鐘路三街站"],
  ["首爾站", "水原華城"],
  ["明洞站", "南山韓屋村"],
];

const FIELD_MASK = [
  "routes.duration",
  "routes.travelAdvisory.transitFare",
  "routes.legs.steps.travelMode",
  "routes.legs.steps.staticDuration",
  "routes.legs.steps.transitDetails.transitLine",
].join(",");

async function main() {
  // v3.1 起氣候同行卡的地鐵看車站不看業者（決定 18），F7 量的業者名稱改用 SEOUL_METRO_OPERATORS
  const operators = [
    ...SEOUL_METRO_OPERATORS,
    ...getMockData("seoul").passes.find(p => p.id === "pass_TRN_SEL_CC1")!.transportCoverage!.rules.flatMap(r => r.operators ?? []),
  ];
  const departureTime = "2026-11-25T01:00:00Z"; // 週三 10:00 首爾時間
  const agencies = new Map<string, { count: number; lines: Set<string>; modes: Set<string> }>();
  let rides = 0;
  let empty = 0;

  // 規則 6.16：這支一次性探測只打 LEGS 那幾段路線，在網站每月煞車留的 500 次空間內，所以沒接 Upstash 記帳。
  // 要加段數或重複跑很多次，先改成跟 scripts/places-lib.mjs 的 takeGoogle("routes") 記同一本帳
  for (const [o, d] of LEGS) {
    const res = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY!, "X-Goog-FieldMask": FIELD_MASK },
      body: JSON.stringify({
        origin: { address: `${o}, 首爾` },
        destination: { address: `${d}, 首爾` },
        travelMode: "TRANSIT",
        computeAlternativeRoutes: true,
        departureTime,
        languageCode: "zh-TW",
      }),
    });
    const json = await res.json();
    const options = toLegOptions(json.routes ?? []);
    if (options.length === 0) empty++;
    console.log(`\n${o} → ${d}：${options.length} 種走法`);
    for (const opt of options) {
      console.log(`  ${opt.minutes} 分  ${opt.steps.map(s => `${s.operatorName}｜${s.lineName}｜${s.mode}`).join("  →  ")}`);
      for (const s of opt.steps) {
        rides++;
        const a = agencies.get(s.operatorName) ?? { count: 0, lines: new Set<string>(), modes: new Set<string>() };
        a.count++;
        a.lines.add(s.lineName);
        a.modes.add(s.mode);
        agencies.set(s.operatorName, a);
      }
    }
  }

  console.log(`\n==== 出現過的業者（共 ${agencies.size} 個名稱、${rides} 段搭車；${empty} 段查不到）====`);
  for (const [name, a] of [...agencies].sort((x, y) => y[1].count - x[1].count)) {
    console.log(`${name}（${a.count} 次）｜程式比對：${matchOperator(name, operators)}｜${[...a.modes].join("/")}｜${[...a.lines].join("、")}`);
  }
}

main();
