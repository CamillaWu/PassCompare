/**
 * F9、F10 第三個城市（布拉格）的考試：
 *  ① 搜尋：中文、英文名稱搜尋，Google 第一筆是不是正確地點（F9，門檻每個城市 90%，決定 107）
 *  ② 推薦：「布拉格 觀光景點」依評論數前 10 個，有幾個在標準答案裡（F9，門檻 7 個）
 *  ③ 比對：Prague Visitor Pass 條款上的設施名稱，用網站現在的 matchAttraction 判斷是不是我們的景點（F10，門檻 90%）
 *
 * 為什麼是布拉格：已上線、景點的 Google 地點 ID Camilla 核對過，通票有八十個左右的設施，城堡和猶太區擠了很多容易混的，
 * 一次補到 F9 的第三個城市和 F10 的第三張票。
 * 為什麼 ③ 直接用網站的函式：薩爾斯堡那次用的是評測自己的判斷；之後網站改成先比地點 ID（決定 59），要考的是使用者真的會遇到的。
 *
 * 標準答案在 vault《【評測】比價王：景點召回率（函館）》布拉格那節。Camilla 確認過才能跑；看到分數之後不能改題目。
 *
 * 費用（都在免費額度內）：
 *  - ①③ 文字搜尋只要 ID（免費，不佔網站每月的文字搜尋額度），再用 Place Details 拿名稱與座標（另一種計費，每月免費 5,000 次）
 *  - ② 含評論數的搜尋 1 次，走 places-lib 記在跟網站同一本帳
 *  - 不用 Gemini、Claude。存檔只存地點 ID（Google 條款），名稱只印在畫面上
 * 執行：npm run places-exam（要 .env.local）；補考新加的景點：npm run places-exam -- --extra
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { getMockData } from "../lib/mock/data";
import { PRAGUE_VISITOR_PASS_48H } from "../lib/mock/extracted/prague-visitor-pass-48h";
import { PRAGUE_VISITOR_PASS_72H } from "../lib/mock/extracted/prague-visitor-pass-72h";
import { PRAGUE_VISITOR_PASS_120H } from "../lib/mock/extracted/prague-visitor-pass-120h";
import { distM, matchAttraction, type GooglePlace } from "../lib/places/same-place";

// 網站的 lib 編成 commonjs，places-lib 是 .mjs：用 new Function 包住 import，tsc 才不會把它改寫成 require
const importEsm = new Function("p", "return import(p)") as (p: string) => Promise<{
  KEY: string;
  searchText: (body: object, fields: string) => Promise<{ places?: { id: string; types?: string[]; primaryType?: string; userRatingCount?: number; displayName?: { text: string } }[] }>;
}>;

const REGION = "prague";
const BIAS = { circle: { center: { latitude: 50.0875, longitude: 14.4213 }, radius: 30000 } };
/** 保險絲：Place Details 一次最多幾次。預估 150 次以內，遠低於每月免費 5,000 次 */
const MAX_DETAILS = 300;

/** ① 的標準答案：[中文, 英文, 捷克文正式名稱（拿來查參考地點）] */
const GOLDEN: [string, string, string][] = [
  ["布拉格城堡", "Prague Castle", "Pražský hrad"],
  ["查理大橋", "Charles Bridge", "Karlův most"],
  ["布拉格天文鐘", "Prague Astronomical Clock", "Staroměstský orloj"],
  ["舊城廣場", "Old Town Square", "Staroměstské náměstí"],
  ["聖維特大教堂", "St. Vitus Cathedral", "Katedrála svatého Víta"],
  ["黃金巷", "Golden Lane", "Zlatá ulička"],
  ["瓦茨拉夫廣場", "Wenceslas Square", "Václavské náměstí"],
  ["火藥塔", "Powder Tower", "Prašná brána"],
  ["提恩教堂", "Church of Our Lady before Týn", "Chrám Matky Boží před Týnem"],
  ["跳舞的房子", "Dancing House", "Tančící dům"],
  ["約翰藍儂牆", "Lennon Wall", "Lennonova zeď"],
  ["佩特任瞭望塔", "Petřín Lookout Tower", "Petřínská rozhledna"],
  ["斯特拉霍夫修道院", "Strahov Monastery", "Strahovský klášter"],
  ["高堡", "Vyšehrad", "Vyšehrad"],
  ["舊猶太公墓", "Old Jewish Cemetery", "Starý židovský hřbitov"],
  ["國家博物館", "National Museum", "Národní muzeum"],
  ["布拉格動物園", "Prague Zoo", "Zoo Praha"],
  ["羅瑞塔教堂", "Loreta", "Pražská Loreta"],
];

/**
 * ① 的補考題：Camilla 2026-12-30 看過第一次結果之後才加的景點，只補考這幾個（--extra），原本的題目不重跑。
 * 為什麼不整份重跑：看過分數再重跑，等於挑比較好的一次。她另外加的「聖維特主教座堂」跟聖維特大教堂是同一個地方，不重複算；
 * 改掉的兩個中文寫法（老城廣場、泰恩教堂）跟 Google 回的名稱一樣，換上去會讓題目變簡單，照第一次的寫法計分
 */
const EXTRA: typeof GOLDEN = [
  ["克萊門特學院", "Clementinum", "Klementinum"],
  ["哈維爾市集", "Havel's Market", "Havelské tržiště"],
  // 布拉格有兩座羅布科維茲宮（另一座是德國大使館），參考地點要指明城堡裡這座
  ["洛克維茲宮", "Lobkowicz Palace", "Lobkowiczký palác Pražský hrad"],
  ["西班牙會堂", "Spanish Synagogue", "Španělská synagoga"],
];

/** ③ 的標準答案：條款名稱 → 應該對上的景點。沒列出的＝不該對上任何景點。
 * Prague Jewish Town Route 原本草擬成該對上，Camilla 2026-12-30 看過第一次結果後判不同意，拿掉。
 * Mirror Maze 她原本也沒勾，查到捷克文是 Zrcadlové bludiště na Petříně，就是佩特任的鏡子迷宮，放回來 */
const EXPECT: Record<string, string> = {
  "Prague Castle": "attr_PRG_001",
  "Old Town Hall with Astronomical Clock": "attr_PRG_002",
  "Old Town Bridge Tower": "attr_PRG_003",
  "Powder Gate": "attr_PRG_004",
  "Petrin Lookout Tower": "attr_PRG_005",
  "Mirror Maze": "attr_PRG_006",
  "The Clementinum": "attr_PRG_007",
  "Loreta": "attr_PRG_009",
  "Lobkowicz Palace": "attr_PRG_010",
  "Prague TV tower Zizkov Television Tower": "attr_PRG_011",
  "Prague Zoo": "attr_PRG_012",
};

const attractions = getMockData(REGION).attractions;
/** 條款名稱：48、72、120 小時的設施清單合起來，不挑題。只取涵蓋（免費入場），不取折扣 */
const terms = [...new Set([PRAGUE_VISITOR_PASS_48H, PRAGUE_VISITOR_PASS_72H, PRAGUE_VISITOR_PASS_120H].flatMap(p => p.coverage.map(c => c.nameInTerms)))];

/** 開跑前先檢查考卷：標準答案寫的條款名稱、景點都要真的存在，不然會默默少考一題 */
function checkPaper() {
  const bad = Object.entries(EXPECT).filter(([t, id]) => !terms.includes(t) || !attractions.some(a => a.id === id));
  if (!terms.length || bad.length) throw new Error(`考卷對不上資料：條款 ${terms.length} 個；${bad.map(b => b[0]).join("、")}`);
}

async function main() {
  checkPaper();
  const extra = process.argv.includes("--extra");
  if (process.argv.includes("--paper")) {
    console.log(`① ${GOLDEN.length} 個景點 × 中英文＝${GOLDEN.length * 2} 題\n③ 條款名稱 ${terms.length} 個（該對上 ${Object.keys(EXPECT).length} 個）`);
    for (const t of terms) console.log(`  ${t} → ${attractions.find(a => a.id === EXPECT[t])?.name ?? "（不該對上）"}`);
    return;
  }
  const { KEY, searchText } = await importEsm(`${process.cwd()}/scripts/places-lib.mjs`);

  const firstId = async (q: string, lang: string) =>
    (await searchText({ textQuery: q, languageCode: lang, pageSize: 1, locationBias: BIAS }, "places.id")).places?.[0]?.id;
  let detailCalls = 0;
  const cache = new Map<string, GooglePlace>();
  const details = async (id: string, lang: string): Promise<GooglePlace> => {
    const ck = `${id}|${lang}`;
    const hit = cache.get(ck);
    if (hit) return hit;
    if (detailCalls >= MAX_DETAILS) throw new Error(`Place Details 已打 ${detailCalls} 次，超過保險絲，停止`);
    detailCalls++;
    const r = await fetch(`https://places.googleapis.com/v1/places/${id}?languageCode=${lang}`, {
      headers: { "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": "id,displayName,location,primaryType" },
    });
    const j = await r.json() as { displayName?: { text: string }; location?: { latitude: number; longitude: number }; primaryType?: string; error?: { message: string } };
    if (!r.ok || !j.location) throw new Error(`Place Details HTTP ${r.status}: ${j.error?.message ?? "沒有座標"}`);
    const p = { id, name: j.displayName?.text ?? "", lat: j.location.latitude, lng: j.location.longitude, primaryType: j.primaryType };
    cache.set(ck, p);
    return p;
  };

  // ① 搜尋第一筆
  console.log("| 景點 | 參考地點（捷克文） | 中文第一筆 | 英文第一筆 |\n|---|---|---|---|");
  const search: { query: string; lang: string; refId: string; placeId: string | null; result: string }[] = [];
  const goldIds = new Set<string>();
  for (const [zh, en, cs] of extra ? EXTRA : GOLDEN) {
    const refId = await firstId(`${cs}, Praha`, "cs");
    if (!refId) throw new Error(`${zh} 的參考地點找不到，先修考卷`);
    goldIds.add(refId);
    const ref = await details(refId, "cs");
    const cells: string[] = [];
    for (const [q, lang] of [[zh, "zh-TW"], [en, "en"]]) {
      const id = await firstId(q, lang);
      const p = id ? await details(id, lang) : undefined;
      // 同一景點常有好幾個 ID：ID 不同但 150 公尺內的印「？」請人看，不自動算對
      const far = p ? Math.round(distM(p, ref)) : 0;
      const result = !p ? "找不到" : p.id === refId ? "✅" : far <= 150 ? "？" : "❌";
      search.push({ query: q, lang, refId, placeId: id ?? null, result });
      cells.push(`${result} ${p?.name ?? ""}${p && result !== "✅" ? `（${p.primaryType ?? "-"}，${far}m）` : ""}`);
    }
    console.log(`| ${zh} | ${ref.name}（${ref.primaryType ?? "-"}） | ${cells[0]} | ${cells[1]} |`);
  }
  const n = (r: string) => search.filter(s => s.result === r).length;
  console.log(`\n① 第一筆正確 ${n("✅")}/${search.length}；另有 ${n("？")} 筆「？」要人看（門檻 90%）`);

  const save = (name: string, body: object) => {
    mkdirSync(".places-runs", { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    writeFileSync(`.places-runs/${name}-${REGION}-${stamp}.json`, JSON.stringify(body, null, 2));
  };
  // 補考只考 ①，② ③ 的題目沒變，不重跑
  if (extra) { save("exam-extra", { search }); return; }

  // ② 熱門前 10：排除住宿、依評論數（跟薩爾斯堡同一個量法）
  const LODGING = /lodging|hotel|inn|hostel|guest_house|bed_and_breakfast/;
  const pop = await searchText({ textQuery: "布拉格 觀光景點", languageCode: "zh-TW", pageSize: 20, locationBias: BIAS },
    "places.id,places.displayName,places.types,places.primaryType,places.userRatingCount");
  const top = (pop.places ?? []).filter(p => !(p.types ?? []).some(t => LODGING.test(t)))
    .sort((a, b) => (b.userRatingCount ?? 0) - (a.userRatingCount ?? 0)).slice(0, 10);
  console.log("\n② 「布拉格 觀光景點」依評論數前 10：");
  top.forEach((p, i) => console.log(`  ${i + 1}. ${goldIds.has(p.id) ? "✅" : "　"} ${p.displayName?.text}（${p.primaryType ?? "-"}，${p.userRatingCount ?? 0} 則評論）`));
  console.log(`前 10 個裡標準答案 ${top.filter(p => goldIds.has(p.id)).length} 個（門檻 7）。沒打勾的請人看`);

  // ③ 條款名稱 → 地點 → 網站的比對
  console.log("\n| 條款名稱 | 查到的地點 | 應該對上 | 實際對上 | 結果 |\n|---|---|---|---|---|");
  const match: { term: string; placeId: string | null; want: string | null; got: string | null; pass: boolean }[] = [];
  const label = (id: string | null) => attractions.find(a => a.id === id)?.name ?? "—";
  // 8 個一組同時查，全部跑完約半分鐘；不一次全送，免得撞到 Google 的每分鐘上限
  const found = new Map<string, GooglePlace | undefined>();
  for (let i = 0; i < terms.length; i += 8) {
    await Promise.all(terms.slice(i, i + 8).map(async t => {
      const id = await firstId(`${t} Prague`, "en");
      found.set(t, id ? await details(id, "en") : undefined);
    }));
  }
  for (const t of terms) {
    const p = found.get(t);
    const got = p ? matchAttraction(p, attractions)?.id ?? null : null;
    const want = EXPECT[t] ?? null;
    match.push({ term: t, placeId: p?.id ?? null, want, got, pass: got === want });
    console.log(`| ${t.replace(/\|/g, "／")} | ${p ? `${p.name}（${p.primaryType ?? "-"}）` : "找不到"} | ${want ? label(want) : "（不該對上）"} | ${label(got)} | ${got === want ? "✅" : "❌"} |`);
  }
  // 兩種錯分開報：不該對上的題數多，只看總分會蓋掉「該對上的漏掉」
  const pos = match.filter(m => m.want), neg = match.filter(m => !m.want);
  const ok = (xs: typeof match) => `${xs.filter(m => m.pass).length}/${xs.length}`;
  console.log(`\n③ 合計 ${ok(match)}（門檻 90%）；該對上的 ${ok(pos)}、不該對上的 ${ok(neg)}`);
  console.log(`Place Details ${detailCalls} 次（每月免費 5,000）`);

  save("exam", { search, top10: top.map(p => p.id), match });
}

main().catch(e => { console.error(String(e)); process.exit(1); });
