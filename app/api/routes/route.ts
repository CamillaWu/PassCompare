import { recordCall } from "@/lib/track";
import { NextResponse, after } from "next/server";
import { z } from "zod";
import { DEGRADED, DEGRADED_NAVITIME, isQuotaError } from "@/lib/quota";
import { toLegOptions, toLegOptionsNavitime, utcToLocalString, type NavitimeItem } from "@/lib/transport/legs";
import { recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";

/**
 * 查一段路的大眾運輸走法（模組 5B、5C）。
 *
 * 兩個來源，金鑰都只在伺服器端：
 *  - google：Routes API，只用 Compute Routes Essentials（不開即時路況，那是 Pro）
 *  - navitime：日本用。Google 查不到日本的大眾運輸（台帳 F7 補記）。RapidAPI 免費方案每月 500 次、
 *    硬上限；只有鐵路、平均時間，沒有巴士
 *
 * 快取只放在記憶體、30 分鐘就丟：同一段路拖來拖去不要重複付費，
 * 也不長期保存 Google 的路線內容（使用條款限制快取）。
 */

const EndpointSchema = z.union([
  z.object({ address: z.string().min(1).max(200) }),
  z.object({ lat: z.number(), lng: z.number() }),
]);

const BodySchema = z.object({
  origin: EndpointSchema,
  destination: EndpointSchema,
  departureTime: z.string().datetime(),
  provider: z.enum(["google", "navitime"]).default("google"),
  /** 當地時區，NAVITIME 要當地時間 */
  utcOffsetMinutes: z.number().int().default(540),
});

// 不在伺服器快取路線（2026-11-26 Camilla 選乙）：Google 服務條款 3.2.3(b) 不允許快取 Routes 的時間、路線、業者、票價，
// 專屬條款 20.3 只允許座標存 30 天。同一個使用者這次開著的頁面裡已查過的路段由前端 useLegs 保留，關掉頁面就沒了

const FIELD_MASK = [
  "routes.duration",
  "routes.travelAdvisory.transitFare",
  "routes.legs.steps.travelMode",
  "routes.legs.steps.staticDuration",
  "routes.legs.steps.transitDetails.transitLine",
  // v3.1：上下車站，判斷區間、區域型涵蓋用。不在 Pro／Enterprise 的觸發清單裡，仍算 Essentials
  "routes.legs.steps.transitDetails.stopDetails",
].join(",");

function toWaypoint(e: z.infer<typeof EndpointSchema>) {
  return "address" in e ? { address: e.address } : { location: { latLng: { latitude: e.lat, longitude: e.lng } } };
}

/** 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者 */
const failLater = (service: FailureService) => (reason: FailureReason) => after(() => recordFailure(service, reason));

export async function POST(request: Request) {
  const fail = failLater("routes");
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

  if (parsed.data.provider === "navitime") {
    return NextResponse.json(await queryNavitime(parsed.data));
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    fail("no_key");
    return NextResponse.json({ status: "unavailable", options: [], reason: "伺服器沒有設定 Routes API 金鑰" });
  }

  try {
    // 埋點：真的打出去一次就記一次（成本模型、F3）
    after(() => recordCall("routes"));
    const res = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELD_MASK },
      body: JSON.stringify({
        origin: toWaypoint(parsed.data.origin),
        destination: toWaypoint(parsed.data.destination),
        travelMode: "TRANSIT",
        computeAlternativeRoutes: true,
        departureTime: parsed.data.departureTime,
        languageCode: "zh-TW",
      }),
    });
    const json = await res.json();
    // 配額用完：引擎改用每趟估算（PRD 4.2 降級），多回 degraded 讓畫面說明原因
    if (isQuotaError(res.status, json)) { fail("quota"); return NextResponse.json({ status: "unavailable", options: [], reason: "quota", degraded: DEGRADED }); }
    if (!res.ok) {
      fail(`http_${res.status}`);
      // 配額用完、金鑰限制等都落在這裡。不重試，交給引擎以一趟估算並標示。
      return NextResponse.json({ status: "unavailable", options: [], reason: `Routes API ${res.status}` });
    }
    const options = toLegOptions(json.routes ?? []);
    const body = { status: options.length ? "ok" : "unavailable", options };
    return NextResponse.json(body);
  } catch {
    fail("network");
    return NextResponse.json({ status: "unavailable", options: [], reason: "Routes API 連線失敗" });
  }
}

const NAVITIME_HOST = "navitime-route-totalnavi.p.rapidapi.com";

async function queryNavitime(req: z.infer<typeof BodySchema>) {
  const fail = failLater("navitime");
  const key = process.env.RAPIDAPI;
  if (!key) { fail("no_key"); return { status: "unavailable", options: [], reason: "伺服器沒有設定 NAVITIME（RapidAPI）金鑰" }; }
  if (!("lat" in req.origin) || !("lat" in req.destination)) {
    return { status: "unavailable", options: [], reason: "NAVITIME 只能用經緯度查" };
  }
  const params = new URLSearchParams({
    start: `${req.origin.lat},${req.origin.lng}`,
    goal: `${req.destination.lat},${req.destination.lng}`,
    start_time: utcToLocalString(req.departureTime, req.utcOffsetMinutes),
    limit: "5",
    unuse: "domestic_flight",
  });
  // 開發時先讀本機存檔，查過的路段不再打 NAVITIME（2026-12-07 Camilla 選甲）
  const cached = await readDevCache(params);
  if (cached) {
    const options = toLegOptionsNavitime(cached);
    return { status: options.length ? "ok" : "unavailable", options };
  }
  try {
    // 埋點：真的打出去一次就記一次（成本模型、F3）
    after(() => recordCall("navitime"));
    const res = await fetch(`https://${NAVITIME_HOST}/route_transit?${params}`, {
      headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": NAVITIME_HOST },
    });
    // 每月 500 次用完會回錯誤，硬上限不會多收錢。交給引擎以一趟估算並標示
    // RapidAPI 免費方案每月 500 次硬上限，用完回 429：一樣降級成每趟估算
    if (res.status === 429) { fail("quota"); return { status: "unavailable", options: [], reason: "quota", degraded: DEGRADED_NAVITIME }; }
    if (!res.ok) { fail(`http_${res.status}`); return { status: "unavailable", options: [], reason: `NAVITIME ${res.status}` }; }
    const json = await res.json();
    await writeDevCache(params, json.items ?? []);
    const options = toLegOptionsNavitime(json.items ?? []);
    return { status: options.length ? "ok" : "unavailable", options };
  } catch {
    fail("network");
    return { status: "unavailable", options: [], reason: "NAVITIME 連線失敗" };
  }
}

/**
 * NAVITIME 開發用存檔（2026-12-07 Camilla 選甲）。
 *
 * 為什麼：免費方案每月 500 次是硬上限，開發時在畫面上拖景點、重新整理，一週就用完，
 * 輪到真人測試反而查不到。把查過的路段存在本機，開發時重複用，額度留給真人。
 *
 * 為什麼只在開發時：NAVITIME 與 RapidAPI 的公開頁面都找不到「能不能存查詢結果」的規定，
 * 所以只做最保守的版本——只有 `next dev`（NODE_ENV=development）才讀寫，存在本機、
 * 不進 git（.gitignore 排除），不會出現在 Vercel。正式網站照舊每次都問 NAVITIME。
 * 存原始回應而不是轉換後的結果，這樣改了 toLegOptionsNavitime 也不用重查。
 * 要強制重查就刪掉 .navitime-cache 資料夾。
 */
const DEV_CACHE_DIR = ".navitime-cache";

function devCacheOn() {
  return process.env.NODE_ENV === "development";
}

async function devCachePath(params: URLSearchParams) {
  const { createHash } = await import("node:crypto");
  const path = await import("node:path");
  const hash = createHash("sha256").update(params.toString()).digest("hex").slice(0, 32);
  return path.join(process.cwd(), DEV_CACHE_DIR, `${hash}.json`);
}

async function readDevCache(params: URLSearchParams): Promise<NavitimeItem[] | null> {
  if (!devCacheOn()) return null;
  try {
    const { readFile } = await import("node:fs/promises");
    const saved = JSON.parse(await readFile(await devCachePath(params), "utf8"));
    return Array.isArray(saved.items) ? saved.items : null;
  } catch {
    return null; // 沒存過或檔案壞掉，就照常去問 NAVITIME
  }
}

async function writeDevCache(params: URLSearchParams, items: unknown[]) {
  if (!devCacheOn()) return;
  try {
    const { mkdir, writeFile } = await import("node:fs/promises");
    const file = await devCachePath(params);
    await mkdir(`${process.cwd()}/${DEV_CACHE_DIR}`, { recursive: true });
    // 留下查詢條件，之後要看存了哪些路段比較好認
    await writeFile(file, JSON.stringify({ query: params.toString(), savedAt: new Date().toISOString(), items }));
  } catch {
    // 存不了不影響查詢結果
  }
}
