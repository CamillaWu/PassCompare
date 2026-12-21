import { googleTry, personTake } from "@/lib/limits";
import { DEGRADED_PERSON, brakeDegraded } from "@/lib/quota";
import { recordCall } from "@/lib/track";
import { NextResponse, after } from "next/server";
import { z } from "zod";
import { DEGRADED, isQuotaError } from "@/lib/quota";
import { externalSignal, netReason, recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";

/**
 * 住宿地址轉座標（決定 15）。Google Geocoding API，Essentials，每月 10,000 次免費。
 * 跟 Routes API 共用同一把金鑰（金鑰的 API 限制要勾 Geocoding API）。
 *
 * Geocoding 在日本查得到；查不到的是大眾運輸路線，那是另一件事。
 * 快取放記憶體 30 分鐘，同一個住宿重複輸入不重複付費。
 */

const BodySchema = z.object({
  address: z.string().min(1).max(200),
  /** 偏好的地區，例如 jp、kr，讓同名地點優先找當地的 */
  region: z.string().length(2).optional(),
});

const CACHE_MS = 30 * 60 * 1000;
const cache = new Map<string, { at: number; body: unknown }>();

/** 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者 */
const failLater = (service: FailureService) => (reason: FailureReason) => after(() => recordFailure(service, reason));

export async function POST(request: Request) {
  const fail = failLater("geocode");
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) { fail("no_key"); return NextResponse.json({ found: false, reason: "伺服器沒有設定金鑰" }); }
  // 每人每天上限（程式審查 中2）：超過就不打 Google，回跟配額用完一樣的形狀，畫面照 degraded 的文字說明
  if (!(await personTake("geocode", request))) { fail("per_person"); return NextResponse.json({ found: false, reason: "quota", degraded: DEGRADED_PERSON }); }

  const cacheKey = JSON.stringify(parsed.data);
  const hit = cache.get(cacheKey);
  if (hit && Date.now() - hit.at < CACHE_MS) return NextResponse.json(hit.body);
  // 全站每月煞車（規則 6.16，2026-12-22 Camilla 選甲）：放在每人上限後面，被擋的人不吃全站額度；快取命中不打 Google 所以放在快取後面；記帳連不上也不打
  const can = await googleTry("geocode");
  if (can !== "ok") { fail(can === "used_up" ? "used_up" : "store_unavailable"); return NextResponse.json({ found: false, reason: "quota", degraded: brakeDegraded(can) }); }

  const params = new URLSearchParams({ address: parsed.data.address, key, language: "zh-TW" });
  if (parsed.data.region) params.set("region", parsed.data.region);

  try {
    // 埋點：真的打出去一次就記一次（成本模型、F3）
    after(() => recordCall("geocode"));
    const res = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?${params}`, { signal: externalSignal() });
    const json = await res.json().catch(() => ({})); // 錯誤頁不是 JSON：當空的，下面照 HTTP 碼記，不要被當成連線失敗
    if (isQuotaError(res.status, json)) { fail("quota"); return NextResponse.json({ found: false, reason: "quota", degraded: DEGRADED }); }
    const first = json.results?.[0];
    const body = first
      ? { found: true, lat: first.geometry.location.lat, lng: first.geometry.location.lng, formattedAddress: first.formatted_address }
      : { found: false, reason: json.status ?? "查不到" };
    if (first) cache.set(cacheKey, { at: Date.now(), body });
    return NextResponse.json(body);
  } catch (e) {
    fail(netReason(e));
    return NextResponse.json({ found: false, reason: "Geocoding 連線失敗" });
  }
}
