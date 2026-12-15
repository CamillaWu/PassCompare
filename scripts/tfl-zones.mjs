// 倫敦車站分區（契約 v3.27 fareZones）：從 TfL 官方開放資料抓地鐵、DLR、Overground、Elizabeth line 車站的分區，寫成 lib/mock/london-zones.ts
// 用法：node scripts/tfl-zones.mjs（要能連 api.tfl.gov.uk；不用金鑰）
//   在有代理的環境（node fetch 不走代理）先用 curl 存成 <資料夾>/<mode>.json，再 TFL_DIR=<資料夾> node scripts/tfl-zones.mjs
// 為什麼不讓 AI 判斷：分區決定封頂上限（1～2 區 £8.90、1～6 區 £16.30），讀錯會直接算錯錢；契約規定只收開放資料或官網
import { readFileSync, writeFileSync } from "fs";

const MODES = ["tube", "dlr", "overground", "elizabeth-line"];
const byName = new Map();
const noZone = [];
for (const m of MODES) {
  let j;
  if (process.env.TFL_DIR) j = JSON.parse(readFileSync(`${process.env.TFL_DIR}/${m}.json`, "utf8"));
  else {
    const res = await fetch(`https://api.tfl.gov.uk/StopPoint/Mode/${m}`);
    if (!res.ok) throw new Error(`${m}：HTTP ${res.status}`);
    j = await res.json();
  }
  for (const s of j.stopPoints ?? j) {
    // 只要車站本身，不要出入口與月台
    if (!["NaptanMetroStation", "NaptanRailStation"].includes(s.stopType)) continue;
    const z = (s.additionalProperties ?? []).find(p => p.key === "Zone")?.value;
    if (!z) { noZone.push(s.commonName); continue; }
    // 「2+3」「2/3」都是交界站：契約 alsoZone，算錢時當比較便宜的那一區
    const parts = z.split(/[+/]/).map(Number);
    if (parts.some(n => !Number.isInteger(n) || n < 1)) throw new Error(`看不懂的分區：${s.commonName} ${z}`);
    if (byName.has(s.commonName)) continue;
    const short = s.commonName.replace(/ (Underground|DLR|Rail) Station$/, "").replace(/ \(London\)$/, "");
    byName.set(s.commonName, {
      name: s.commonName, aliases: short !== s.commonName ? [short] : undefined,
      lat: +s.lat.toFixed(5), lng: +s.lon.toFixed(5),
      zone: Math.max(...parts), ...(parts.length > 1 ? { alsoZone: Math.min(...parts) } : {}),
      source: "tfl_open_data",
    });
  }
}
const list = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
const today = new Date().toISOString().slice(0, 10);
const body = `import type { StationZone } from "../types/schema";

/**
 * 倫敦車站分區（契約 v3.27 fareZones，決定 63）：地鐵、DLR、Overground、Elizabeth line 共 ${list.length} 站。
 * 由 node scripts/tfl-zones.mjs 從 TfL 官方開放資料（api.tfl.gov.uk StopPoint/Mode）產生，${today} 抓取，不要手改。
 * 交界站（官方寫 2+3 或 2/3）zone 填大的、alsoZone 填小的，封頂時當便宜的那一區（TfL 照實際最便宜的路線收）。
 * TfL 沒標分區的 ${noZone.length} 站不收（對不到分區的車站，引擎用最高一級上限，保守）${noZone.length ? `：${[...new Set(noZone)].join("、")}` : ""}。
 */
export const LONDON_ZONES: StationZone[] = ${JSON.stringify(list, null, 1).replace(/\n\s*/g, " ").replace(/\}, \{/g, "},\n  {").replace(/^\[ \{/, "[\n  {").replace(/\} \]$/, "},\n]")};
`;
writeFileSync(new URL("../lib/mock/london-zones.ts", import.meta.url), body);
console.log(`寫入 ${list.length} 站，沒分區 ${noZone.length} 站`);
