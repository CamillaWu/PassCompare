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
 * 執行：node scripts/places-recall.mjs                第一輪：三種語言各查一次「觀光景點」
 *       node scripts/places-recall.mjs --categories   第二輪：分類別查、合併重複、評論數門檻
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

// 1. 標準答案查成地點 ID（印名稱給人核對對得對不對）；位置只在這次執行裡用，不存
console.log("標準答案 → 地點 ID（請核對查到的是不是那個景點）");
const golden = [];
for (const group of GOLDEN) {
  const ids = [], locs = [], names = [];
  for (const q of group) {
    const j = await searchText({ textQuery: q, languageCode: "ja", pageSize: 1, locationBias: BIAS }, "places.id,places.displayName,places.location");
    const p = j.places?.[0];
    console.log(`  ${q} → ${p ? `${p.displayName?.text}（${p.id}）` : "找不到"}`);
    if (p) { ids.push(p.id); locs.push(p.location); names.push(p.displayName?.text ?? q); }
  }
  golden.push({ label: group.join(" / "), ids, locs, names });
}

// ───────── 同一個地方：ID 相同，或距離很近而且名稱像（第一輪發現同一景點有好幾個地點 ID） ─────────
const NEAR_M = 300, SIMILAR = 0.5;
function distM(a, b) {
  const r = d => d * Math.PI / 180, dLa = r(b.latitude - a.latitude), dLo = r(b.longitude - a.longitude);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.latitude)) * Math.cos(r(b.latitude)) * Math.sin(dLo / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}
const normName = s => String(s ?? "").normalize("NFKC").replace(/[\s\p{P}\p{S}]/gu, "").replace(/^(函館市?|旧|舊)/, "").toLowerCase();
function similar(a, b) {
  const x = normName(a), y = normName(b);
  if (!x || !y) return 0;
  if (x.includes(y) || y.includes(x)) return 1;
  // 分母用比較長的那個：第一版用短的，「湯の川温泉」對「湯の川観光ホテル祥苑」被算成像（2026-11-25）
  const grams = t => { const g = new Set(); for (let i = 0; i + 1 < t.length; i++) g.add(t.slice(i, i + 2)); return g; };
  const gx = grams(x), gy = grams(y); let hit = 0; for (const g of gx) if (gy.has(g)) hit++;
  return hit / Math.max(gx.size || 1, gy.size || 1);
}
const samePlace = (p, q) => p.id === q.id || (!!p.location && !!q.location && distM(p.location, q.location) <= NEAR_M && similar(p.displayName?.text, q.displayName?.text) >= SIMILAR);
const isGolden = (p, g) => g.ids.includes(p.id) || g.locs.some((loc, i) => loc && p.location && distM(loc, p.location) <= NEAR_M && similar(g.names[i], p.displayName?.text) >= SIMILAR);

async function searchAll(lang, q, fields) {
  const results = [];
  let pageToken;
  for (let page = 0; page < 3; page++) {
    const j = await searchText({ textQuery: q, languageCode: lang, pageSize: 20, locationBias: BIAS, ...(pageToken ? { pageToken } : {}) }, fields + ",nextPageToken");
    results.push(...(j.places ?? []));
    pageToken = j.nextPageToken;
    if (!pageToken) break;
  }
  return results;
}

const report = [];
if (!process.argv.includes("--categories")) {
  // 第一輪：三種語言各搜尋一次，最多 60 筆
  for (const [lang, q] of QUERIES) {
    const results = await searchAll(lang, q, "places.id,places.displayName,places.userRatingCount");
    const rankOf = id => results.findIndex(p => p.id === id) + 1;
    const rows = golden.map(g => { const ranks = g.ids.map(rankOf).filter(r => r > 0); return { label: g.label, rank: ranks.length ? Math.min(...ranks) : 0 }; });
    const in20 = rows.filter(r => r.rank > 0 && r.rank <= 20).length, in60 = rows.filter(r => r.rank > 0).length;
    console.log(`\n「${q}」（${lang}）：共 ${results.length} 筆；前 20 名 ${in20}/${golden.length}、前 60 名 ${in60}/${golden.length}`);
    for (const r of rows) console.log(`  ${r.rank ? `第 ${r.rank} 名` : "沒找到"}　${r.label}`);
    report.push({ lang, query: q, total: results.length, in20, in60, rows });
  }
} else {
  // 第二輪：分類別各查一次（日文，第一輪回傳最多），合併、去重複、依評論數排序、門檻過濾
  const CATEGORIES = [
    "函館 観光スポット", "函館 温泉", "函館 市場 朝市", "函館 神社 寺院 教会 修道院", "函館 公園 自然 景勝地", "函館 近郊 観光 大沼",
  ];
  const MIN_REVIEWS = 100;
  const merged = [];
  for (const q of CATEGORIES) {
    // 住宿排除：「温泉」查到的大多是溫泉旅館（第二輪第一版前 30 名有 9 間飯店）
    const res = (await searchAll("ja", q, "places.id,places.displayName,places.location,places.userRatingCount,places.types"))
      .filter(p => !(p.types ?? []).some(t => /lodging|hotel|resort_hotel|inn|hostel|guest_house|bed_and_breakfast|ryokan/.test(t)));
    let added = 0;
    for (const p of res) {
      const dup = merged.find(m => samePlace(m, p));
      if (!dup) { merged.push(p); added++; }
      else if ((p.userRatingCount ?? 0) > (dup.userRatingCount ?? 0)) Object.assign(dup, p); // 重複的留評論數多的那筆
    }
    console.log(`「${q}」：${res.length} 筆，新增 ${added} 筆`);
  }
  merged.sort((a, b) => (b.userRatingCount ?? 0) - (a.userRatingCount ?? 0));
  const kept = merged.filter(p => (p.userRatingCount ?? 0) >= MIN_REVIEWS);
  console.log(`\n合併去重複後 ${merged.length} 筆；評論數 ${MIN_REVIEWS} 則以上 ${kept.length} 筆（依評論數排序）`);
  const rankIn = list => g => { const i = list.findIndex(p => isGolden(p, g)); return i + 1; };
  const rows = golden.map(g => ({ label: g.label, rank: rankIn(kept)(g), rankAll: rankIn(merged)(g),
    reviews: merged.find(p => isGolden(p, g))?.userRatingCount ?? null }));
  const at = n => rows.filter(r => r.rank > 0 && r.rank <= n).length;
  console.log(`前 20 名 ${at(20)}/${golden.length}、前 40 名 ${at(40)}/${golden.length}、前 60 名 ${at(60)}/${golden.length}、門檻後全部 ${rows.filter(r => r.rank > 0).length}/${golden.length}、門檻前全部 ${rows.filter(r => r.rankAll > 0).length}/${golden.length}`);
  for (const r of rows) console.log(`  ${r.rank ? `第 ${r.rank} 名` : r.rankAll ? `被門檻擋掉（評論 ${r.reviews}）` : "沒找到"}　${r.label}`);
  console.log(`\n前 30 名（✓＝標準答案）：`);
  kept.slice(0, 30).forEach((p, i) => console.log(`  ${i + 1}. ${golden.some(g => isGolden(p, g)) ? "✓" : " "} ${p.displayName?.text}（${p.userRatingCount}）`));
  report.push({ mode: "categories", categories: CATEGORIES, minReviews: MIN_REVIEWS, merged: merged.length, kept: kept.length,
    at20: at(20), at40: at(40), at60: at(60), rows: rows.map(({ label, rank, rankAll }) => ({ label, rank, rankAll })),
    ranked: kept.map(p => ({ id: p.id, golden: golden.some(g => isGolden(p, g)) })) });
}

// 存檔只有地點 ID 和排名（條款允許存的只有地點 ID）
writeFileSync(`${dir}/結果.json`, JSON.stringify({ golden: golden.map(g => ({ label: g.label, ids: g.ids })), report }, null, 2));
console.log(`\n存在 ${dir}/結果.json`);
