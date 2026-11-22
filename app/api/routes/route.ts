import { NextResponse } from "next/server";
import { z } from "zod";
import { toLegOptions, toLegOptionsNavitime, utcToLocalString } from "@/lib/transport/legs";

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

const CACHE_MS = 30 * 60 * 1000;
const cache = new Map<string, { at: number; body: unknown }>();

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

export async function POST(request: Request) {
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

  const cacheKey = JSON.stringify(parsed.data);
  const hit = cache.get(cacheKey);
  if (hit && Date.now() - hit.at < CACHE_MS) return NextResponse.json(hit.body);

  if (parsed.data.provider === "navitime") {
    const body = await queryNavitime(parsed.data);
    if (body.status === "ok") cache.set(cacheKey, { at: Date.now(), body });
    return NextResponse.json(body);
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    return NextResponse.json({ status: "unavailable", options: [], reason: "伺服器沒有設定 Routes API 金鑰" });
  }

  try {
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
    if (!res.ok) {
      // 配額用完、金鑰限制等都落在這裡。不重試，交給引擎以一趟估算並標示。
      return NextResponse.json({ status: "unavailable", options: [], reason: `Routes API ${res.status}` });
    }
    const options = toLegOptions(json.routes ?? []);
    const body = { status: options.length ? "ok" : "unavailable", options };
    cache.set(cacheKey, { at: Date.now(), body });
    return NextResponse.json(body);
  } catch {
    return NextResponse.json({ status: "unavailable", options: [], reason: "Routes API 連線失敗" });
  }
}

const NAVITIME_HOST = "navitime-route-totalnavi.p.rapidapi.com";

async function queryNavitime(req: z.infer<typeof BodySchema>) {
  const key = process.env.RAPIDAPI;
  if (!key) return { status: "unavailable", options: [], reason: "伺服器沒有設定 NAVITIME（RapidAPI）金鑰" };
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
  try {
    const res = await fetch(`https://${NAVITIME_HOST}/route_transit?${params}`, {
      headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": NAVITIME_HOST },
    });
    // 每月 500 次用完會回錯誤，硬上限不會多收錢。交給引擎以一趟估算並標示
    if (!res.ok) return { status: "unavailable", options: [], reason: `NAVITIME ${res.status}` };
    const json = await res.json();
    const options = toLegOptionsNavitime(json.items ?? []);
    return { status: options.length ? "ok" : "unavailable", options };
  } catch {
    return { status: "unavailable", options: [], reason: "NAVITIME 連線失敗" };
  }
}
