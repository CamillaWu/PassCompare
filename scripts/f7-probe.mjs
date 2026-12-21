/**
 * F7 探測：Routes API 回傳的業者名稱，對不對得上通票條款寫的業者？
 *
 * 台帳 F7：「Routes API 回傳的大眾運輸路線，業者名稱有九成以上能自動對應到通票條款寫的業者」。
 * 這支腳本只負責把真實回傳的業者名稱抓出來看，不做比對。比對方式看完結果再設計（Schema v3 決定 9）。
 *
 * 費用：20 段路 × 2 種語言 = 40 次 Compute Routes Essentials，在每月 10,000 次免費額度內。
 * 不開即時路況（那是 Pro）。金鑰從 .env.local 讀，不會印出來。
 *
 * 執行：node scripts/f7-probe.mjs
 */
import { readFileSync } from "node:fs";
import { takeGoogle } from "./places-lib.mjs"; // 路線跟網站記同一本帳（規則 6.16）

const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
const KEY = env.match(/^GOOGLE_MAPS_API_KEY=(.+)$/m)?.[1]?.trim();
if (!KEY) {
  console.error("找不到 GOOGLE_MAPS_API_KEY，請確認 .env.local");
  process.exit(1);
}

const LEGS = {
  東京: [
    ["東京駅", "浅草寺"],
    ["新宿駅", "渋谷駅"],
    ["上野駅", "東京スカイツリー"],
    ["品川駅", "羽田空港第3ターミナル駅"],
    ["池袋駅", "東京タワー"],
    ["東京駅", "チームラボプラネッツ TOKYO"],
    ["浅草駅", "お台場海浜公園駅"],
    ["新宿駅", "明治神宮"],
    ["六本木駅", "築地場外市場"],
    ["吉祥寺駅", "東京駅"],
  ],
  大阪: [
    ["大阪駅", "大阪城天守閣"],
    ["なんば駅", "通天閣"],
    ["梅田スカイビル", "道頓堀"],
    ["新大阪駅", "ユニバーサル・スタジオ・ジャパン"],
    ["天王寺駅", "海遊館"],
    ["関西国際空港駅", "なんば駅"],
    ["大阪駅", "京都駅"],
    ["心斎橋駅", "大阪城公園駅"],
    ["梅田駅", "万博記念公園駅"],
    ["なんば駅", "住吉大社"],
  ],
};

/** 下週三上午 10:00（日本時間）。班表平日假日不同，固定用平日 */
function nextWednesday10amJST() {
  const now = new Date();
  const jst = new Date(now.getTime() + 9 * 3600e3);
  const add = ((3 - jst.getUTCDay() + 7) % 7) || 7;
  const d = new Date(Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate() + add, 1, 0, 0)); // 10:00 JST = 01:00 UTC
  return d.toISOString();
}

const FIELD_MASK = [
  "routes.duration",
  "routes.travelAdvisory.transitFare",
  "routes.legs.steps.travelMode",
  "routes.legs.steps.transitDetails.transitLine",
].join(",");

async function computeRoutes(origin, destination, languageCode, departureTime) {
  await takeGoogle("routes");
  const res = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": KEY,
      "X-Goog-FieldMask": FIELD_MASK,
    },
    body: JSON.stringify({
      origin: { address: origin },
      destination: { address: destination },
      travelMode: "TRANSIT",
      computeAlternativeRoutes: true,
      departureTime,
      languageCode,
      regionCode: "JP",
    }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${body.error?.message ?? ""}`);
  return body.routes ?? [];
}

function summarize(routes) {
  return routes.map(r => ({
    minutes: Math.round(parseInt(r.duration) / 60),
    fare: r.travelAdvisory?.transitFare ? `${r.travelAdvisory.transitFare.units ?? 0} ${r.travelAdvisory.transitFare.currencyCode}` : null,
    rides: (r.legs ?? []).flatMap(l => l.steps ?? [])
      .filter(s => s.travelMode === "TRANSIT" && s.transitDetails?.transitLine)
      .map(s => {
        const line = s.transitDetails.transitLine;
        return {
          agencies: (line.agencies ?? []).map(a => a.name),
          line: line.name ?? line.nameShort ?? "",
          vehicle: line.vehicle?.type ?? "",
        };
      }),
  }));
}

const departureTime = nextWednesday10amJST();
console.log(`出發時間：${departureTime}（下週三 10:00 日本時間）\n`);

const agencyNames = { ja: new Map(), "zh-TW": new Map() };
let calls = 0;
let failures = 0;

for (const [city, legs] of Object.entries(LEGS)) {
  console.log(`==== ${city} ====`);
  for (const [o, d] of legs) {
    console.log(`\n${o} → ${d}`);
    for (const lang of ["ja", "zh-TW"]) {
      calls++;
      try {
        const routes = summarize(await computeRoutes(o, d, lang, departureTime));
        if (routes.length === 0) console.log(`  [${lang}] 查不到大眾運輸路線`);
        routes.forEach((r, i) => {
          const rides = r.rides.map(x => `${x.agencies.join("/") || "（無業者）"}｜${x.line}｜${x.vehicle}`).join("  →  ");
          console.log(`  [${lang}] 路線${i + 1}：${r.minutes} 分${r.fare ? `・${r.fare}` : ""}　${rides || "（只有步行）"}`);
          for (const x of r.rides) for (const a of x.agencies) agencyNames[lang].set(a, (agencyNames[lang].get(a) ?? 0) + 1);
        });
      } catch (e) {
        failures++;
        console.log(`  [${lang}] 失敗：${e.message}`);
      }
    }
  }
  console.log("");
}

console.log("==== 出現過的業者名稱 ====");
for (const lang of ["ja", "zh-TW"]) {
  console.log(`\n[${lang}]`);
  for (const [name, n] of [...agencyNames[lang]].sort((a, b) => b[1] - a[1])) console.log(`  ${name}（${n} 次）`);
}
console.log(`\n共呼叫 ${calls} 次，失敗 ${failures} 次`);
