/**
 * 列出日本各地區到達路線的所有下車站（業者、交通方式、路線、站名），給 access-coords.py 找座標。
 * 走 getMockData：japan-access.ts 統一套上的，跟地區檔自己寫的（沖繩）都算進來。
 * 用法：npx tsx scripts/geo/dump-access.ts > /tmp/access-stations.json
 */
import { getMockData } from "../../lib/mock/data";

const JAPAN_REGIONS = ["tokyo", "hokkaido", "kansai", "nagoya", "kumamoto", "okinawa", "fukuoka"];
const seen = new Map<string, { op: string; mode: string; line?: string; station: string }>();
for (const r of JAPAN_REGIONS) {
  const d = getMockData(r);
  const all = [...d.attractions.flatMap(a => a.access ?? []), ...d.cities.flatMap(c => c.hub.access ?? []), ...d.hubs.flatMap(h => h.access ?? [])];
  for (const a of all) {
    const key = `${a.operatorName}|${a.station.name}`;
    if (!seen.has(key)) seen.set(key, { op: a.operatorName, mode: a.mode, line: a.lineName, station: a.station.name });
  }
}
console.log(JSON.stringify([...seen.values()], null, 1));
