/**
 * 幫每個景點找 Google 地點 ID（契約 v3.23，決定 59，2026-12-09 Camilla 選甲）
 *
 * 為什麼只存 ID：Google 條款只准永久存 place_id（服務專屬條款 A.3）；店名、地址不能存（一般條款 3.2.3a），
 * 也不能根據 Google 內容產生內容（3.2.3c）。所以這支腳本查到的名稱、座標、類型只拿來「判斷是不是同一個地方」，
 * 判斷完就丟；結果檔與報告只有我們自己的景點名稱、Google 地點 ID、Google Maps 連結。
 *
 * 費用（2026-12-09 查 Google 價目表）：
 *  - Text Search 只要 ID（field mask 只有 places.id）：Essentials IDs Only，免費、無上限
 *  - Place Details Pro（displayName、location、primaryType）：每月免費 5,000 次，之後每千次 US$17
 * 網站自己用的是 Text Search Pro／Enterprise 與 Place Details Essentials，跟這裡的 SKU 分開算，不搶網站的免費額度。
 * 但主控台的「每日請求數」配額算的是次數，所以一次跑完會吃掉當天一部分配額，挑不測試的時段跑。
 *
 * 執行（要 .env.local 的 GOOGLE_MAPS_API_KEY）：npm run places-ids -- [地區...]
 * 結果寫到 scripts/private/places-ids/result.json（gitignored），再由 --apply 寫進 lib/mock/*.ts
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { getMockData } from "../lib/mock/data";
import { REGIONS } from "../lib/regions";
import { distM, similarToAttraction, NEAR_M, SIMILAR } from "../lib/places/same-place";
import { attractionAliases } from "../lib/algorithm/name-match";
import type { Attraction } from "../lib/types/schema";

/** 一次最多打幾次 Place Details（保險絲：就算景點變多、候選變多，也不會超過每月免費 5,000 次） */
const MAX_DETAILS = 1200;
const CANDIDATES = 3;
const OUT_DIR = "scripts/private/places-ids";
const OUT = `${OUT_DIR}/result.json`;

export interface Result {
  region: string;
  attractionId: string;
  name: string;
  /** auto＝只有一個候選、300 公尺內又名稱像，直接填；review＝要 Camilla 挑；none＝找不到 */
  status: "auto" | "review" | "none";
  placeIds: string[];
  /** 要人挑時，每個候選的 Google Maps 連結（用 ID 組，不呼叫 API） */
  candidates: { id: string; mapsUrl: string; near: boolean; similar: boolean }[];
}

import { googleMapsUrl } from "../lib/places/same-place";
// 跟網站同一種連結（Google Maps URLs 官方格式），用我們的景點名稱＋地點 ID 組，不呼叫 API
const mapsUrl = (id: string, name: string) => googleMapsUrl({ id, name });

function key(): string {
  const k = readFileSync(".env.local", "utf8").match(/^GOOGLE_MAPS_API_KEY=(.+)$/m)?.[1]?.trim();
  if (!k) throw new Error("找不到 GOOGLE_MAPS_API_KEY");
  return k;
}

let detailCalls = 0, searchCalls = 0;

async function searchIds(k: string, q: string, at: { lat: number; lng: number }, radius: number): Promise<string[]> {
  searchCalls++;
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    // field mask 只有 places.id → Essentials (IDs Only)，免費。多加任何欄位都會變成付費的 Pro 以上，不要加
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": k, "X-Goog-FieldMask": "places.id" },
    body: JSON.stringify({ textQuery: q, pageSize: CANDIDATES, locationBias: { circle: { center: { latitude: at.lat, longitude: at.lng }, radius } } }),
  });
  const j = await r.json() as { places?: { id: string }[]; error?: { message: string } };
  if (!r.ok) throw new Error(`Text Search HTTP ${r.status}: ${j.error?.message}`);
  return (j.places ?? []).map(p => p.id);
}

/** 只拿來判斷，不回傳名稱、不存 */
async function details(k: string, id: string): Promise<{ name: string; lat: number; lng: number } | null> {
  if (detailCalls >= MAX_DETAILS) throw new Error(`Place Details 已打 ${detailCalls} 次，超過保險絲 ${MAX_DETAILS}，停止`);
  detailCalls++;
  const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, {
    // displayName 是 Pro；不要加 regularOpeningHours、rating（Enterprise）
    headers: { "X-Goog-Api-Key": k, "X-Goog-FieldMask": "id,displayName,location" },
  });
  const j = await r.json() as { displayName?: { text: string }; location?: { latitude: number; longitude: number }; error?: { message: string } };
  if (!r.ok) throw new Error(`Place Details HTTP ${r.status}: ${j.error?.message}`);
  if (!j.location) return null;
  return { name: j.displayName?.text ?? "", lat: j.location.latitude, lng: j.location.longitude };
}

function anchor(region: string, a: Attraction): { at: { lat: number; lng: number }; radius: number; precise: boolean } {
  if (a.location) return { at: a.location, radius: 2000, precise: true };
  const data = getMockData(region);
  const city = data.cities.find(c => c.cityName === a.cityName) ?? data.cities[0];
  return { at: city.center, radius: 20000, precise: false };
}

async function find(regions: string[]) {
  const k = key();
  const old: Result[] = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : [];
  const done = new Set(old.map(r => r.attractionId));
  const out = [...old];
  for (const region of regions) {
    const data = getMockData(region);
    for (const a of data.attractions) {
      if (a.googlePlaceIds?.length || done.has(a.id)) continue;
      const { at, radius, precise } = anchor(region, a);
      const names = [a.name, ...attractionAliases(a)];
      // 名稱括號裡的英文常讓搜尋變差，先用括號前的名稱
      const q = `${a.name.replace(/\s*[（(].*$/, "")} ${a.cityName ?? ""}`.trim();
      const ids = await searchIds(k, q, at, radius);
      const candidates: Result["candidates"] = [];
      for (const id of ids) {
        const d = await details(k, id);
        // 沒有我們的座標（東京、大阪示範資料）就不算「近」，一律要人挑
        const near = !!d && precise && distM(d, at) <= NEAR_M;
        const similar = !!d && names.some(n => similarToAttraction(d.name, n, a.cityName) >= SIMILAR);
        candidates.push({ id, mapsUrl: mapsUrl(id, a.name), near, similar });
      }
      const ok = candidates.filter(c => c.near && c.similar);
      const status: Result["status"] = !candidates.length ? "none" : ok.length === 1 ? "auto" : "review";
      out.push({ region, attractionId: a.id, name: a.name, status, placeIds: status === "auto" ? [ok[0].id] : [], candidates });
      console.log(`${status.padEnd(6)} ${region} ${a.name}`);
    }
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT, JSON.stringify(out, null, 1));
  console.log(`\n文字搜尋（只要 ID，免費）${searchCalls} 次；Place Details Pro ${detailCalls} 次（每月免費 5,000）`);
  console.log(`自動填 ${out.filter(r => r.status === "auto").length}、要挑 ${out.filter(r => r.status === "review").length}、找不到 ${out.filter(r => r.status === "none").length}`);
}

if (require.main === module) {
  const args = process.argv.slice(2);
  // 沒指定就跑網站上所有地區（lib/regions.ts）；之後新地區合併進來，再跑一次只會補沒做過的
  const regions = args.length ? args : REGIONS.map(r => r.key);
  find(regions).catch(e => { console.error(String(e)); process.exit(1); });
}
