import { personTake } from "@/lib/limits";
import { DEGRADED_PERSON } from "@/lib/quota";
import { recordCall } from "@/lib/track";
import { NextResponse, after } from "next/server";
import { z } from "zod";
import { stayKindOf } from "@/lib/places/place-kind";
import { samePlace, type GooglePlace } from "@/lib/places/same-place";
import { DEGRADED, demoPopular, isQuotaError } from "@/lib/quota";
import { gsearchTry } from "@/lib/limits";
import { externalSignal, netReason, recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";

/**
 * 熱門 10 個景點（C 站 C2，PRD 4.2 2026-11-26）：打開一個地區查一次 Google，依評論數排序
 * （中文查詢依評論數 9/10 是標準答案，依相關度只有 4/10）。排除住宿、合併同一個地方。
 * 評論數只拿來排序，不回傳；Google 的內容不存（PRD 4.2），金鑰只在伺服器端。
 */
const QuerySchema = z.object({
  city: z.string().trim().min(1).max(30),
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
});
interface RawPlace { id: string; displayName?: { text: string }; location?: { latitude: number; longitude: number }; types?: string[]; primaryType?: string; userRatingCount?: number }
const LODGING = /lodging|hotel|resort_hotel|inn|hostel|guest_house|bed_and_breakfast|ryokan/;

/** 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者 */
const failLater = (service: FailureService) => (reason: FailureReason) => after(() => recordFailure(service, reason));

export async function GET(request: Request) {
  const fail = failLater("popular");
  const url = new URL(request.url);
  const parsed = QuerySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) return NextResponse.json({ places: [] }, { status: 400 });
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) { fail("no_key"); return NextResponse.json({ places: [], error: "伺服器沒有設定金鑰" }); }
  // 每人每天上限（程式審查 中2）：超過就不打 Google，回跟配額用完一樣的形狀，畫面照 degraded 的文字說明
  // 放在每月煞車前面：被擋的人不該吃掉全站的每月額度
  if (!(await personTake("popular", request))) { fail("per_person"); return NextResponse.json({ places: demoPopular({ lat: parsed.data.lat, lng: parsed.data.lng }), degraded: DEGRADED_PERSON }); }
  const { city, lat, lng } = parsed.data;
  // 每月免費額度（含評論數每月 1,000）：程式在 950 停，跟配額用完走同一條降級路（2026-12-02 晚上 Camilla 選甲）
  // 原因要說對（2026-12-07 失敗對照表缺口四）：DEGRADED 寫的是「今天的配額、明天恢復」，這裡是每月額度或記帳連不上
  const can = await gsearchTry("popular");
  if (can === "used_up") { fail("used_up"); return NextResponse.json({ places: demoPopular({ lat, lng }), degraded: { reason: "monthly", message: "這個月的熱門景點查詢量用完了，先列示範景點；下個月恢復" } }); }
  if (can === "unavailable") { fail("store_unavailable"); return NextResponse.json({ places: demoPopular({ lat, lng }), degraded: { reason: "store", message: "熱門景點暫時查不到，先列示範景點；可以直接用搜尋框加地點" } }); }

  try {
    // 埋點：真的打出去一次就記一次（成本模型、F3）
    after(() => recordCall("popular"));
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "places.id,places.displayName,places.location,places.types,places.primaryType,places.userRatingCount",
      },
      body: JSON.stringify({
        textQuery: `${city} 觀光景點`,
        languageCode: "zh-TW",
        pageSize: 20,
        locationBias: { circle: { center: { latitude: lat, longitude: lng }, radius: 30000 } },
      }),
      signal: externalSignal(),
    });
    const json = await res.json().catch(() => ({})); // 錯誤頁不是 JSON：當空的，下面照 HTTP 碼記，不要被當成連線失敗
    if (isQuotaError(res.status, json)) { fail("quota"); return NextResponse.json({ places: demoPopular({ lat, lng }), degraded: DEGRADED }); }
    if (!res.ok) { fail(`http_${res.status}`); return NextResponse.json({ places: [], error: json.error?.status ?? `HTTP ${res.status}` }); }

    const all = ((json.places ?? []) as RawPlace[])
      .filter(p => p.location && !(p.types ?? []).some(t => LODGING.test(t)))
      .sort((a, b) => (b.userRatingCount ?? 0) - (a.userRatingCount ?? 0))
      .map((p): GooglePlace => ({ id: p.id, name: p.displayName?.text ?? "", lat: p.location!.latitude, lng: p.location!.longitude, primaryType: p.primaryType, stayKind: stayKindOf(p.types) }));
    const places: GooglePlace[] = [];
    for (const p of all) {
      if (places.length >= 10) break;
      if (!places.some(q => samePlace(p, q))) places.push(p); // 五稜郭公園、五稜郭跡是同一個地方
    }
    return NextResponse.json({ places });
  } catch (e) {
    fail(netReason(e));
    return NextResponse.json({ places: [], error: "連線失敗" });
  }
}
