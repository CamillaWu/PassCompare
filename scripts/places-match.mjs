/**
 * 條款名稱對景點（地點資料版）
 *
 * 函館一日券服務店清單上的名稱（條款原文，日文），查成 Google 地點，再判斷是不是使用者行程裡的景點。
 * 如果準，就可以取代人工維護的景點別名（決定 33）。
 *
 * 景點清單兩種：
 *   1. 示範資料的函館景點（函館山纜車、五稜郭塔）：名稱是中文，一樣查成地點
 *   2. 產品之後真的會用的清單：景點召回率第二輪的分類別查詢結果
 * 判斷同一個地方：地點 ID 相同，或 300 公尺內而且名稱像（places-lib.mjs，跟召回率同一套）
 *
 * 標準答案（Claude 2026-11-25 依常識草擬，待 Camilla 確認）：觀光設施要對上；餐廳、咖啡廳不是景點，不能對上任何景點。
 * 陷阱：「五島軒 函館カレー EXPRESS 五稜郭タワー店」在五稜郭塔裡面，距離近、名稱又包含「五稜郭タワー」
 *
 * 費用：查名稱約 12 次（Pro，每月免費 5,000）＋分類別查詢約 16 次（Pro）。存檔只存地點 ID
 * 執行：node scripts/places-match.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { searchText, searchAll, BIAS, samePlace } from "./places-lib.mjs";
import { CATEGORIES } from "./places-lib.mjs";

const src = readFileSync("lib/mock/extracted/hakodate-1day.ts", "utf8");
const perkPart = src.slice(src.indexOf('"perks"'), src.indexOf('"transportCoverage"'));
const TERMS = [...new Set([...perkPart.matchAll(/"nameInTerms":\s*"([^"]+)"/g)].map(m => m[1]))];

/** 標準答案：這個名稱應該對上哪個景點（null＝不是景點，不能對上任何景點） */
const EXPECT = {
  "函館山ロープウェイ": "函館山纜車",
  "五稜郭タワー": "五稜郭塔",
  "函館市青函連絡船記念館 摩周丸": "摩周丸",
  "北海道立函館美術館": "函館美術館",
};
const isAttraction = name => name in EXPECT;

const FIELDS = "places.id,places.displayName,places.location,places.types,places.primaryType,places.userRatingCount";
const one = async (q, lang = "ja") => (await searchText({ textQuery: q, languageCode: lang, pageSize: 1, locationBias: BIAS }, FIELDS)).places?.[0];

// 條款名稱 → 地點
console.log("條款名稱 → 地點（請核對）");
const terms = [];
for (const t of TERMS) {
  const p = await one(t);
  console.log(`  ${t} → ${p ? `${p.displayName?.text}［${(p.types ?? []).slice(0, 2).join(",")}］` : "找不到"}`);
  terms.push({ name: t, place: p });
}

// 清單 1：示範資料的函館景點（名稱用日文查，才跟條款名稱同一種語言比）
const DEMO = [["函館山纜車", "函館山纜車 (Mt. Hakodate Ropeway)"], ["五稜郭塔", "五稜郭塔 (Goryokaku Tower)"]];
const demo = [];
for (const [label, q] of DEMO) { const p = await one(q); demo.push({ label, place: p }); console.log(`  示範景點 ${q} → ${p?.displayName?.text}`); }

// 清單 2：分類別查詢（跟召回率第二輪同樣的 6 類、排除住宿、評論數 100 以上）
const list = [];
for (const q of CATEGORIES) {
  for (const p of await searchAll("ja", q, FIELDS)) {
    if ((p.types ?? []).some(t => /lodging|hotel|inn|hostel|guest_house|bed_and_breakfast|ryokan/.test(t))) continue;
    if (!list.some(m => samePlace(m, p))) list.push(p);
  }
}
const kept = list.filter(p => (p.userRatingCount ?? 0) >= 100);
console.log(`  分類別清單：${kept.length} 個景點`);

// 判斷
const rows = [];
let ok = 0;
for (const t of terms) {
  const demoHit = t.place ? demo.find(d => d.place && samePlace(d.place, t.place)) : undefined;
  const listHit = t.place ? kept.find(p => samePlace(p, t.place)) : undefined;
  const want = EXPECT[t.name] ?? null;
  // 對：觀光設施要在清單裡對上；不是景點的要兩邊都對不上
  const pass = isAttraction(t.name) ? !!listHit : !demoHit && !listHit;
  if (pass) ok++;
  rows.push({ name: t.name, want, demo: demoHit?.label ?? null, list: listHit?.displayName?.text ?? null, pass, sameId: !!listHit && listHit.id === t.place?.id });
}
console.log(`\n| 條款名稱 | 應該對上 | 示範景點 | 分類別清單 | 結果 |\n|---|---|---|---|---|`);
for (const r of rows) console.log(`| ${r.name} | ${r.want ?? "（不是景點）"} | ${r.demo ?? "—"} | ${r.list ? `${r.list}${r.sameId ? "（同 ID）" : "（距離＋名稱）"}` : "—"} | ${r.pass ? "✅" : "❌"} |`);
console.log(`\n合計 ${ok}/${rows.length}`);

const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
mkdirSync(".places-runs", { recursive: true });
writeFileSync(`.places-runs/match-${stamp}.json`, JSON.stringify(terms.map((t, i) => ({ name: t.name, placeId: t.place?.id ?? null, pass: rows[i].pass })), null, 2));
