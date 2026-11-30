import { NextResponse } from "next/server";
import { z } from "zod";
import { DEGRADED, isQuotaError } from "@/lib/quota";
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

export async function POST(request: Request) {
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

  if (parsed.data.provider === "navitime") {
    return NextResponse.json(await queryNavitime(parsed.data));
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
    // 配額用完：引擎改用每趟估算（PRD 4.2 降級），多回 degraded 讓畫面說明原因
    if (isQuotaError(res.status, json)) return NextResponse.json({ status: "unavailable", options: [], reason: "quota", degraded: DEGRADED });
    if (!res.ok) {
      // 配額用完、金鑰限制等都落在這裡。不重試，交給引擎以一趟估算並標示。
      return NextResponse.json({ status: "unavailable", options: [], reason: `Routes API ${res.status}` });
    }
    const options = toLegOptions(json.routes ?? []);
    const body = { status: options.length ? "ok" : "unavailable", options };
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
    // RapidAPI 免費方案每月 500 次硬上限，用完回 429：一樣降級成每趟估算
    if (res.status === 429) return { status: "unavailable", options: [], reason: "quota", degraded: DEGRADED };
    if (!res.ok) return { status: "unavailable", options: [], reason: `NAVITIME ${res.status}` };
    const json = await res.json();
    const options = toLegOptionsNavitime(json.items ?? []);
    return { status: options.length ? "ok" : "unavailable", options };
  } catch {
    return { status: "unavailable", options: [], reason: "NAVITIME 連線失敗" };
  }
}
