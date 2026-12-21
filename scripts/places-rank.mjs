/**
 * C 站 C2 開工前的量測（2026-11-26 Camilla 同意）：「熱門 10 個」用什麼排序？
 *   甲：依評論數（userRatingCount 是 Enterprise 等級，$0.035／次，每月 1,000 次免費）
 *   乙：Google 自己的相關度順序（不拿評論數，Pro 等級，$0.032／次，每月 5,000 次免費）
 * 同一次查詢拿評論數，兩種排序都算得出來，所以只要查一次就能比。
 *
 * 標準答案：沿用景點召回率（函館）存下的地點 ID（Camilla 2026-11-25 確認），
 * 座標用 Place Details 基本欄位現查（Essentials），只在這次執行裡用，不存。
 * Google 條款：存檔只存地點 ID 與排名（PRD 4.2）。
 *
 * 用法：node scripts/places-rank.mjs <召回率結果.json>
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { KEY, searchText, BIAS, isGolden, takeGoogle } from "./places-lib.mjs";

const saved = JSON.parse(readFileSync(process.argv[2], "utf8"));
const LODGING = /lodging|hotel|resort_hotel|inn|hostel|guest_house|bed_and_breakfast|ryokan/;

// 1. 標準答案：存下的 ID → 座標（基本欄位）；名稱用標準答案本身的寫法
const golden = [];
let detailCalls = 0;
for (const g of saved.golden) {
  const names = g.label.split(" / ");
  const locs = [];
  for (const id of g.ids) {
    await takeGoogle("details"); // 只拿 location＝Place Details Essentials，跟網站同一種，記同一本帳（規則 6.16）
    const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, { headers: { "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": "location" } });
    detailCalls++;
    locs.push((await r.json()).location);
  }
  golden.push({ label: g.label, ids: g.ids, locs, names: g.ids.map((_, i) => names[i] ?? names[0]) });
}

// 2. 每種語言查一次（最多 20 筆），跟產品實際會做的一樣：打開一個地區查一次
const QUERIES = [["zh-TW", "函館 觀光景點"], ["ja", "函館 観光スポット"]];
const report = [];
for (const [lang, q] of QUERIES) {
  const j = await searchText({ textQuery: q, languageCode: lang, pageSize: 20, locationBias: BIAS },
    "places.id,places.displayName,places.location,places.types,places.primaryType,places.userRatingCount");
  const all = (j.places ?? []).filter(p => !(p.types ?? []).some(t => LODGING.test(t)));
  const byRelevance = all.slice(0, 10);
  const byReviews = [...all].sort((a, b) => (b.userRatingCount ?? 0) - (a.userRatingCount ?? 0)).slice(0, 10);
  const hits = list => list.filter(p => golden.some(g => isGolden(p, g))).length;
  console.log(`\n「${q}」（${lang}）：回傳 ${j.places?.length ?? 0} 筆，排除住宿後 ${all.length} 筆`);
  console.log(`  乙 相關度前 10：${hits(byRelevance)}/10 是標準答案`);
  byRelevance.forEach((p, i) => console.log(`     ${i + 1}. ${golden.some(g => isGolden(p, g)) ? "✓" : " "} ${p.displayName?.text}`));
  console.log(`  甲 評論數前 10：${hits(byReviews)}/10 是標準答案`);
  byReviews.forEach((p, i) => console.log(`     ${i + 1}. ${golden.some(g => isGolden(p, g)) ? "✓" : " "} ${p.displayName?.text}（${p.userRatingCount ?? 0}）`));
  report.push({ lang, q, relevance: byRelevance.map(p => ({ id: p.id, golden: golden.some(g => isGolden(p, g)) })),
    reviews: byReviews.map(p => ({ id: p.id, golden: golden.some(g => isGolden(p, g)) })) });
}
console.log(`\nGoogle 呼叫：標準答案座標 ${detailCalls} 次（基本欄位）、排序比較 ${QUERIES.length} 次（Enterprise）`);

const dir = `.places-runs/rank-${new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19)}`;
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/結果.json`, JSON.stringify({ report }, null, 2)); // 只存地點 ID 與是否標準答案
console.log(`存檔（只有地點 ID）：${dir}/結果.json`);
