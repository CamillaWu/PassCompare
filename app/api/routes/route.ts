import { NextResponse } from "next/server";
import { z } from "zod";
import { toLegOptions } from "@/lib/transport/legs";

/**
 * 查一段路的大眾運輸走法（模組 5B）。
 *
 * 金鑰只在伺服器端，不會送到瀏覽器。只用 Compute Routes Essentials：
 * 不開即時路況（那是 Pro，比較貴），替代路線與出發時間不會改變計費等級。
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
});

const CACHE_MS = 30 * 60 * 1000;
const cache = new Map<string, { at: number; body: unknown }>();

const FIELD_MASK = [
  "routes.duration",
  "routes.travelAdvisory.transitFare",
  "routes.legs.steps.travelMode",
  "routes.legs.steps.staticDuration",
  "routes.legs.steps.transitDetails.transitLine",
].join(",");

function toWaypoint(e: z.infer<typeof EndpointSchema>) {
  return "address" in e ? { address: e.address } : { location: { latLng: { latitude: e.lat, longitude: e.lng } } };
}

export async function POST(request: Request) {
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    return NextResponse.json({ status: "unavailable", options: [], reason: "伺服器沒有設定 Routes API 金鑰" });
  }

  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

  const cacheKey = JSON.stringify(parsed.data);
  const hit = cache.get(cacheKey);
  if (hit && Date.now() - hit.at < CACHE_MS) return NextResponse.json(hit.body);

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
