import { googleTry, personTake } from "@/lib/limits";
import { DEGRADED_PERSON, brakeDegraded } from "@/lib/quota";
import { recordCall } from "@/lib/track";
import { NextResponse, after } from "next/server";
import { z } from "zod";
import { DEGRADED, isQuotaError } from "@/lib/quota";
import { dedupeStations } from "@/lib/places/place-kind";
import { externalSignal, netReason, recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";

/**
 * 住宿搜到區域時，找附近的主要車站給使用者選（UJM D 站，資料契約 v3.8 決定 42）。
 * Places API (New) Nearby Search，只要名稱、座標、地點 ID（Pro 等級，每月 5,000 次免費）。
 * 依熱門度排序：Google 沒有搭乘人數，熱門度最接近「主要車站」。抓 10 筆、去掉重複的同一站，取前 3。
 * 配額用完就回空清單，畫面改成直接用區域（標估算），不擋住排行程。
 */
const QuerySchema = z.object({
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
});

/**
 * 半徑 800 公尺：區域裡走路 10 分鐘內的站。1.5 公里實測會把隔壁的大站排第一
 * （すすきの → 札幌車站、明洞 → 首爾站），出發點就偏了（2026-11-30）
 */
const RADIUS_M = 800;

/** 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者 */
// Google Places Nearby Search（New）回應裡這支會讀到的欄位。沒座標或沒名字的會先被濾掉，所以都標成可有可無
interface NearbyPlace {
  id: string;
  displayName?: { text?: string };
  location?: { latitude: number; longitude: number };
}

const failLater = (service: FailureService) => (reason: FailureReason) => after(() => recordFailure(service, reason));

export async function GET(request: Request) {
  const fail = failLater("stations");
  const url = new URL(request.url);
  const parsed = QuerySchema.safeParse({ lat: url.searchParams.get("lat"), lng: url.searchParams.get("lng") });
  if (!parsed.success) return NextResponse.json({ stations: [] }, { status: 400 });
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) { fail("no_key"); return NextResponse.json({ stations: [], error: "伺服器沒有設定金鑰" }); }
  // 每人每天上限（程式審查 中2）：超過就不打 Google，回跟配額用完一樣的形狀，畫面照 degraded 的文字說明
  if (!(await personTake("stations", request))) { fail("per_person"); return NextResponse.json({ stations: [], degraded: DEGRADED_PERSON }); }
  // 全站每月煞車（規則 6.16，2026-12-22 Camilla 選甲）：放在每人上限後面，被擋的人不吃全站額度；記帳連不上也不打
  const can = await googleTry("stations");
  if (can !== "ok") { fail(can === "used_up" ? "used_up" : "store_unavailable"); return NextResponse.json({ stations: [], degraded: brakeDegraded(can) }); }

  try {
    // 埋點：真的打出去一次就記一次（成本模型、F3）
    after(() => recordCall("stations"));
    const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.id,places.displayName,places.location,places.types",
      },
      body: JSON.stringify({
        // 函館市電這類路面電車站 Google 只標 transit_station（湯の川實測，2026-11-30），所以要收；
        // 但公車站也是 transit_station，用 excludedTypes 排掉
        includedTypes: ["train_station", "subway_station", "light_rail_station", "transit_station"],
        excludedTypes: ["bus_stop", "bus_station"],
        maxResultCount: 10,
        rankPreference: "POPULARITY",
        languageCode: "zh-TW",
        locationRestriction: { circle: { center: { latitude: parsed.data.lat, longitude: parsed.data.lng }, radius: RADIUS_M } },
      }),
      signal: externalSignal(),
    });
    const json = await res.json().catch(() => ({})); // 錯誤頁不是 JSON：當空的，下面照 HTTP 碼記，不要被當成連線失敗
    if (isQuotaError(res.status, json)) { fail("quota"); return NextResponse.json({ stations: [], degraded: DEGRADED }); }
    if (!res.ok) { fail(`http_${res.status}`); return NextResponse.json({ stations: [], error: json.error?.status ?? `HTTP ${res.status}` }); }
    const stations = dedupeStations((json.places ?? [])
      .filter((p: NearbyPlace) => p.location && p.displayName?.text)
      .map((p: NearbyPlace) => ({
        placeId: p.id as string,
        name: p.displayName!.text as string,
        lat: p.location!.latitude as number,
        lng: p.location!.longitude as number,
      })));
    return NextResponse.json({ stations });
  } catch (e) {
    fail(netReason(e));
    return NextResponse.json({ stations: [], error: "連線失敗" });
  }
}
