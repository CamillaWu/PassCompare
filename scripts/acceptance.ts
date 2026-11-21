/**
 * 模組 5A 驗收
 *
 * 前兩題直接取自 vault 的【評測】比價王：通用 AI 算術對照測試，答案是那份文件寫的，不是看引擎結果回填的。
 * 後面幾題是 5A 新規則的檢查：限定日、條件式涵蓋、票券用不上的提示。
 *
 * 執行：npm run acceptance
 */
import { comparePlans } from "../lib/algorithm/pricing-engine";
import { getMockData } from "../lib/mock/data";
import type { CompareRequest, ItineraryDay, Pass, SearchResults } from "../lib/types/schema";

let failed = 0;
let id = 0;

function check(name: string, ok: boolean, detail = "") {
  if (ok) console.log(`  ✓ ${name}`);
  else {
    failed++;
    console.log(`  ✗ ${name}${detail ? `　→ ${detail}` : ""}`);
  }
}

const ticket = (refId: string) => ({ instanceId: `i${++id}`, type: "ticket" as const, refId });
const rides = (n: number) => Array.from({ length: n }, () => ({ instanceId: `i${++id}`, type: "transport" as const }));

function run(data: SearchResults, days: ItineraryDay[], startDate?: string) {
  const req: CompareRequest = {
    searchResults: data,
    itinerary: { days, ...(startDate ? { startDate } : {}) },
    userInfo: { language: "zh-TW" },
  };
  return comparePlans(req);
}

// ------------------------------------------------------------
console.log("\n題目一：東京三天（正確答案要買通票）");
{
  const out = run(getMockData("tokyo"), [
    { dayIndex: 1, items: [ticket("tkt_SKYTREE_02"), ticket("tkt_TEAMLAB_01"), ...rides(4)] },
    { dayIndex: 2, items: [ticket("tkt_TOWER_01"), ...rides(3)] },
    { dayIndex: 3, items: [...rides(3)] },
  ]);
  const baseline = out.results.find(r => r.planId === "baseline_pay_as_you_go")!;
  const best = out.results.find(r => r.isBestValue)!;
  check("全部單買 ¥9,200", baseline.price_total === 9200, `實際 ${baseline.price_total}`);
  check("最划算是 東京樂享周遊券 ＋ 地鐵 72 小時券", best.planName.includes("樂享") && best.planName.includes("72"), best.planName);
  check("最划算 ¥6,500", best.price_total === 6500, `實際 ${best.price_total}`);
  check("省 ¥2,700", best.savings === 2700, `實際 ${best.savings}`);
}

// ------------------------------------------------------------
console.log("\n題目二：大阪一天（正確答案是都不要買）");
{
  const out = run(getMockData("osaka"), [
    { dayIndex: 1, items: [ticket("tkt_OSACASTLE"), ...rides(3)] },
  ]);
  const best = out.results.find(r => r.isBestValue)!;
  const amazing = out.results.find(r => r.planName.includes("大阪周遊卡"));
  const metro = out.results.find(r => r.planName.includes("1日券") && !r.planName.includes("周遊卡"));
  check("最划算是全部單買 ¥1,230", best.planId === "baseline_pay_as_you_go" && best.price_total === 1230, `${best.planName} ${best.price_total}`);
  check("大阪周遊卡方案 ¥2,800", amazing?.price_total === 2800, `實際 ${amazing?.price_total}`);
  check("地鐵 1 日券方案 ¥1,420", metro?.price_total === 1420, `實際 ${metro?.price_total}`);
}

// ------------------------------------------------------------
console.log("\n5A 規則：限時段免費的設施以原價計入（空中庭園 15:00 前）");
{
  const out = run(getMockData("osaka"), [
    { dayIndex: 1, items: [ticket("tkt_UMEDA_SKY"), ticket("tkt_OSACASTLE"), ...rides(6)] },
  ]);
  const amazing = out.results.find(r => r.planName.includes("大阪周遊卡"))!;
  const umeda = amazing.components.find(c => c.id === "tkt_UMEDA_SKY")!;
  check("空中庭園在周遊卡方案裡以原價 ¥1,500 計", umeda.subtotal === 1500, `實際 ${umeda.subtotal}`);
  check("空中庭園標 RULE_NOT_MODELLED", umeda.flags.includes("RULE_NOT_MODELLED"));
  check("大阪城由周遊卡涵蓋", amazing.components.find(c => c.id === "tkt_OSACASTLE")?.subtotal === 0);
}

// ------------------------------------------------------------
console.log("\n5A 規則：只限週末的票（仿ドニチカキップ）");
{
  const base = getMockData("osaka");
  const weekendPass: Pass = {
    ...base.passes.find(p => p.id === "pass_TRN_OSA_1DAY")!,
    id: "pass_TEST_WEEKEND",
    name: "週末 1 日券（測試用）",
    groupName: undefined,
    price: 300,
    usableOn: { weekdays: [0, 6], holidays: true, extraDateRanges: [{ start: "12-29", end: "01-03" }] },
  };
  const data = { ...base, passes: [weekendPass] };
  const days = [
    { dayIndex: 1, items: [...rides(5)] },
    { dayIndex: 2, items: [...rides(5)] },
  ];

  const noDate = run(data, days);
  const p1 = noDate.results.find(r => r.planName.includes("週末"))!;
  check("沒填日期：方案帶 RULE_NOT_MODELLED", p1.flags.includes("RULE_NOT_MODELLED"));
  check("沒填日期：不列為最划算", !p1.isBestValue);
  check("沒填日期：計算前提有說明", noDate.assumptions.some(a => a.key === "no_start_date"));

  // 2027-10-29 是週五，第 2 天是週六
  const friday = run(data, days, "2027-10-29");
  const p2 = friday.results.find(r => r.planName.includes("週末"))!;
  check("週五出發：只用在第 2 天（週六）", p2.passWindows[0]?.fromDay === 2, JSON.stringify(p2.passWindows));
  check("週五出發：300 ＋ 週五 5 趟單程 1,050 ＝ ¥1,350", p2.price_total === 1350, `實際 ${p2.price_total}`);
  check("週五出發：可以列為最划算", p2.isBestValue);

  // 2027-12-30 是週四，但在年末年始範圍內
  const yearEnd = run(data, [{ dayIndex: 1, items: [...rides(5)] }], "2027-12-30");
  const p3 = yearEnd.results.find(r => r.planName.includes("週末"));
  check("年末年始的平日也能用", p3?.price_total === 300, `實際 ${p3?.price_total}`);
}

// ------------------------------------------------------------
console.log("\n5A 規則：票券用不上的提示");
{
  // 72 小時券，交通排在第 1、2、4 天，跨度 4 天
  const out = run(getMockData("tokyo"), [
    { dayIndex: 1, items: [...rides(4)] },
    { dayIndex: 2, items: [...rides(4)] },
    { dayIndex: 3, items: [] },
    { dayIndex: 4, items: [...rides(4)] },
  ]);
  const best = out.results.find(r => r.isBestValue)!;
  const hint = out.hints.find(h => h.passId === "pass_TRN_TYO_72h");
  check("有提示 72 小時券差一點用得上", !!hint, JSON.stringify(out.hints));
  check("提示說出跨度與能省多少", !!hint && hint.message.includes("第 1 到第 4 天") && hint.potentialSavings === best.price_total - 1500,
    hint?.message);
}

console.log(failed === 0 ? "\n全部通過\n" : `\n${failed} 項沒過\n`);
process.exit(failed === 0 ? 0 : 1);
