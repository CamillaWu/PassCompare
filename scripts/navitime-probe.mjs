/**
 * NAVITIME 探測（5C 開工前）：北海道行程的路段，查不查得到、有沒有票價、鐵道公司名稱長怎樣。
 *
 * 跟 F7 同樣的做法：先用真實 API 看資料，再設計。
 * 費用：每段 1 次，共 9 次，在 RapidAPI 免費方案每月 500 次內（硬上限，超過不收費）。
 * 金鑰從 .env.local 的 RAPIDAPI 讀，不會印出來。
 *
 * 執行：node scripts/navitime-probe.mjs
 */
import { readFileSync } from "node:fs";

const env = readFileSync(new URL("../.env.local", import.meta.url), "utf8");
const KEY = env.match(/^RAPIDAPI=(.+)$/m)?.[1]?.trim();
if (!KEY) {
  console.error("找不到 RAPIDAPI，請確認 .env.local");
  process.exit(1);
}

const HOST = "navitime-route-totalnavi.p.rapidapi.com";

/** Camilla 北海道行程的路段（【測資】比價王：真實行程 01 北海道） */
const LEGS = [
  ["新千歲機場 → 札幌", "42.7752,141.6923", "43.0687,141.3508"],
  ["札幌 → 函館（JR 北斗）", "43.0687,141.3508", "41.7737,140.7264"],
  ["函館 → 大沼公園", "41.7737,140.7264", "41.9718,140.6694"],
  ["函館 → 洞爺", "41.7737,140.7264", "42.5658,140.7804"],
  ["洞爺 → 札幌", "42.5658,140.7804", "43.0687,141.3508"],
  ["札幌 大通 → 中島公園（地鐵）", "43.0606,141.354", "43.0457,141.3532"],
  ["函館站 → 函館山纜車", "41.7737,140.7264", "41.7598,140.7104"],
  ["洞爺站 → 洞爺湖溫泉（巴士）", "42.5658,140.7804", "42.5654,140.8187"],
  ["札幌 → 定山溪溫泉（巴士）", "43.0687,141.3508", "42.9667,141.1617"],
];

const startTime = "2026-12-02T09:00:00"; // 平日上午，日本時間

for (const [label, start, goal] of LEGS) {
  const url = `https://${HOST}/route_transit?start=${start}&goal=${goal}&start_time=${startTime}&limit=3`;
  const res = await fetch(url, { headers: { "X-RapidAPI-Key": KEY, "X-RapidAPI-Host": HOST } });
  const body = await res.json().catch(() => ({}));
  console.log(`\n${label}：HTTP ${res.status}`);
  if (!res.ok) {
    console.log("  ", JSON.stringify(body).slice(0, 200));
    continue;
  }
  for (const item of body.items ?? []) {
    const m = item.summary?.move ?? {};
    const rides = (item.sections ?? [])
      .filter(s => s.type === "move" && s.transport)
      .map(s => {
        const extra = (s.transport.fare_detail ?? []).filter(f => f.default_extra_fare).map(f => `＋料金${f.fare}`).join("");
        return `${s.transport.company?.name ?? "?"}｜${s.line_name}｜${s.move}｜${s.time}分｜運賃${s.transport.fare?.unit_0 ?? "-"}${extra}`;
      });
    const walkOnly = rides.length === 0;
    console.log(`  ${m.time} 分｜合計 ${m.fare?.unit_0 ?? "-"} 円（參考最低 ${item.summary?.move?.reference_fare?.lowest_total_ticket ?? "-"}）｜${walkOnly ? "只有步行" : rides.join("  →  ")}`);
  }
}
