/**
 * 景點召回率測試（函館）
 *
 * Google 地點資料搜尋「函館的景點」，Camilla 確認的標準答案有幾成出現在結果裡。
 * 比對用地點 ID，不靠名稱：標準答案每個景點先查成地點 ID，再跟搜尋結果比。
 *
 * Google 條款只允許永久存地點 ID（PRD 4.2，2026-11-25），所以存檔只存地點 ID、排名、評論數，
 * 名稱、評論數只印在畫面上給人核對，不寫進檔案。
 *
 * 費用：標準答案查地點 ID（名稱＋ID，Pro 等級，每月免費 5,000）約 18 次；
 *       搜尋 3 種語言 × 最多 3 頁（含評論數，Enterprise 等級，每月免費 1,000）約 9 次。
 * 執行：node scripts/places-recall.mjs
 * 設計見 vault：【評測】比價王：景點召回率（函館）
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const KEY = readFileSync(".env.local", "utf8").match(/^GOOGLE_MAPS_API_KEY=(.+)$/m)?.[1]?.trim();
if (!KEY) throw new Error("找不到 GOOGLE_MAPS_API_KEY");

/** 標準答案（2026-11-25 Camilla 確認）。同一組裡找到任一個就算（函館山＝山頂或纜車） */
const GOLDEN = [
  ["函館山 展望台", "函館山ロープウェイ"],
  ["五稜郭公園"], ["五稜郭タワー"], ["金森赤レンガ倉庫"], ["函館朝市"], ["八幡坂 函館"],
  ["旧函館区公会堂"], ["函館ハリストス正教会"], ["湯の川温泉"], ["函館市熱帯植物園"], ["立待岬"],
  ["旧イギリス領事館 函館"], ["青函連絡船記念館摩周丸"], ["香雪園 見晴公園"], ["トラピスチヌ修道院"],
  ["船魂神社 函館"], ["大沼国定公園"],
];

const QUERIES = [
  ["zh-TW", "函館 觀光景點"],
  ["ja", "函館 観光スポット"],
  ["en", "tourist attractions in Hakodate"],
];

async function searchText(body, fields) {
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": fields },
    body: JSON.stringify(body),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`HTTP ${r.status}: ${j.error?.message}`);
  return j;
}

// 函館附近（含大沼）的範圍，避免查到別的城市的同名地點
const BIAS = { circle: { center: { latitude: 41.85, longitude: 140.73 }, radius: 30000 } };

const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = `.places-runs/recall-${stamp}`;
mkdirSync(dir, { recursive: true });

// 1. 標準答案查成地點 ID（印名稱給人核對對得對不對）
console.log("標準答案 → 地點 ID（請核對查到的是不是那個景點）");
const golden = [];
for (const group of GOLDEN) {
  const ids = [];
  for (const q of group) {
    const j = await searchText({ textQuery: q, languageCode: "ja", pageSize: 1, locationBias: BIAS }, "places.id,places.displayName");
    const p = j.places?.[0];
    console.log(`  ${q} → ${p ? `${p.displayName?.text}（${p.id}）` : "找不到"}`);
    if (p) ids.push(p.id);
  }
  golden.push({ label: group.join(" / "), ids });
}

// 2. 三種語言各搜尋一次，最多 60 筆
const report = [];
for (const [lang, q] of QUERIES) {
  const results = [];
  let pageToken;
  for (let page = 0; page < 3; page++) {
    const j = await searchText({ textQuery: q, languageCode: lang, pageSize: 20, locationBias: BIAS, ...(pageToken ? { pageToken } : {}) },
      "places.id,places.displayName,places.userRatingCount,nextPageToken");
    results.push(...(j.places ?? []));
    pageToken = j.nextPageToken;
    if (!pageToken) break;
  }
  const rankOf = id => results.findIndex(p => p.id === id) + 1;
  const rows = golden.map(g => {
    const ranks = g.ids.map(rankOf).filter(r => r > 0);
    return { label: g.label, rank: ranks.length ? Math.min(...ranks) : 0 };
  });
  const in20 = rows.filter(r => r.rank > 0 && r.rank <= 20).length;
  const in60 = rows.filter(r => r.rank > 0).length;
  console.log(`\n「${q}」（${lang}）：共 ${results.length} 筆；前 20 名 ${in20}/${golden.length}、前 60 名 ${in60}/${golden.length}`);
  for (const r of rows) console.log(`  ${r.rank ? `第 ${r.rank} 名` : "沒找到"}　${r.label}`);
  const extra = results.slice(0, 20).filter(p => !golden.some(g => g.ids.includes(p.id)));
  console.log(`  前 20 名裡不在標準答案的：${extra.map(p => `${p.displayName?.text}（${p.userRatingCount ?? 0}）`).join("、")}`);
  report.push({ lang, query: q, total: results.length, in20, in60, rows,
    top20: results.slice(0, 20).map(p => ({ id: p.id, golden: golden.some(g => g.ids.includes(p.id)) })) });
}

// 存檔只有地點 ID 和排名（條款允許存的只有地點 ID）
writeFileSync(`${dir}/結果.json`, JSON.stringify({ golden: golden.map(g => ({ label: g.label, ids: g.ids })), report }, null, 2));
console.log(`\n存在 ${dir}/結果.json`);
