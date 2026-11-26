/**
 * 真實站名測試（PRD 4.2「程式檢查」的一環，2026-11-26）
 *
 * 拿北海道行程真的會搭的路段，向 NAVITIME 查真實路線（真實的業者名、車站名都是日文），
 * 丟進引擎，看每張大範圍通票判成「涵蓋／不涵蓋／不確定」，跟條款對不對得上。
 * 目的：確認英文條款讀出來的合約，對真實資料比得起來（業者別名、車站名）。
 *
 * 費用：每段 1 次 NAVITIME（RapidAPI 免費方案每月 500 次硬上限，超過不收費）。查過的存在
 * .extract-runs/station-test/，重跑不再查。不用 Gemini。
 *
 * 執行：npm run station-test
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";
import { comparePlans } from "../lib/algorithm/pricing-engine";
import { getMockData } from "../lib/mock/data";
import { toLegOptionsNavitime } from "../lib/transport/legs";
import type { LegInput, Pass } from "../lib/types/schema";

const ROOT = process.cwd();
const env = readFileSync(join(ROOT, ".env.local"), "utf8");
const KEY = env.match(/^RAPIDAPI=(.+)$/m)?.[1]?.trim().replace(/^"|"$/g, "");
const HOST = "navitime-route-totalnavi.p.rapidapi.com";
const CACHE = join(ROOT, ".extract-runs", "station-test");

/** [說明, 起點, 終點, 條款上預期（給人對照）] */
const LEGS: [string, string, string, string][] = [
  ["函館 → 大沼公園", "41.7737,140.7264", "41.9718,140.6694", "函館本線，旅するパスポート在函館〜森之間"],
  ["札幌 → 小樽", "43.0687,141.3508", "43.1977,140.9937", "JR 函館本線"],
  ["函館 → 洞爺", "41.7737,140.7264", "42.5506,140.7636", "JR 特急，森以北"],
  ["札幌 → 新千歲機場", "43.0687,141.3508", "42.7875,141.681", "JR 快速エアポート"],
  ["函館站 → 五稜郭公園前", "41.7737,140.7264", "41.7942,140.7539", "市電"],
  ["函館 → 新函館北斗", "41.7737,140.7264", "41.9048,140.6486", "JR はこだてライナー（不是新幹線）"],
];

async function route(label: string, start: string, goal: string): Promise<any> {
  mkdirSync(CACHE, { recursive: true });
  const f = join(CACHE, `${label.replace(/[\s→/]/g, "_")}.json`);
  if (existsSync(f)) return JSON.parse(readFileSync(f, "utf8"));
  if (!KEY) throw new Error("找不到 RAPIDAPI");
  const url = `https://${HOST}/route_transit?start=${start}&goal=${goal}&start_time=2026-12-02T09:00:00&limit=3`;
  const res = await fetch(url, { headers: { "X-RapidAPI-Key": KEY, "X-RapidAPI-Host": HOST } });
  const body = await res.json();
  if (!res.ok) throw new Error(`${label}：HTTP ${res.status}`);
  writeFileSync(f, JSON.stringify(body, null, 2));
  return body;
}

function legLine(pass: Pass, leg: LegInput): string {
  const data = getMockData("hokkaido");
  const out = comparePlans({
    searchResults: { ...data, passes: [pass] },
    itinerary: { days: [{ dayIndex: 1, items: [] }] },
    legs: [leg],
    userInfo: { language: "zh-TW" },
  });
  const plan = out.results.find(r => r.planId !== "baseline_pay_as_you_go");
  const lines = plan?.components.find(x => x.name.startsWith("交通路段"))?.details ?? [];
  return lines.find(l => l.includes("→")) ?? "（沒有列成方案：這張票對這段沒有用）";
}

const verdict = (l: string) => l.includes("無法確定") || l.includes("可能") ? "不確定" : l.includes("涵蓋") && !l.includes("自付") ? "涵蓋" : "不涵蓋";

async function main() {
  const data = getMockData("hokkaido");
  const passes = data.passes.filter(p => p.category === "transport");
  for (const [label, start, goal, expect] of LEGS) {
    const body = await route(label, start, goal);
    const options = toLegOptionsNavitime(body.items ?? []);
    const leg: LegInput = { dayIndex: 1, fromName: label.split(" → ")[0], toName: label.split(" → ")[1], status: options.length ? "ok" : "unavailable", options };
    const first = options[0];
    console.log(`\n## ${label}（條款上：${expect}）`);
    console.log(`真實路線：${first ? first.steps.map(s => `${s.operatorName}｜${s.lineName}｜${s.fromStop?.name ?? ""}→${s.toStop?.name ?? ""}`).join(" ＞ ") : "查不到"}`);
    for (const p of passes) {
      const l = legLine(p, leg);
      console.log(`- ${verdict(l)}　${p.groupName} ${p.name}：${l.slice(0, 120)}`);
    }
  }
}

main().catch(e => { console.error(e.message ?? e); process.exit(1); });
