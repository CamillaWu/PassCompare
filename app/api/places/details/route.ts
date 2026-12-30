import { googleTry, personTake } from "@/lib/limits";
import { DEGRADED_PERSON, brakeDegraded } from "@/lib/quota";
import { recordCall } from "@/lib/track";
import { NextResponse, after } from "next/server";
import { z } from "zod";
import { findRegion } from "@/lib/regions";
import { isFoodOrShop, lodgingKind, stayKindOf } from "@/lib/places/place-kind";
import { DEGRADED, DEMO_PREFIX, demoDetails, isQuotaError } from "@/lib/quota";
import { externalSignal, netReason, recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";

/**
 * 選定建議後查座標，結束 session（PRD 4.2）。**只查基本欄位**（location、types、addressComponents），
 * 查到 Pro 以上的欄位整個 session 會改算最貴的 Enterprise＋Atmosphere。名稱用建議清單裡的。
 * 座標只用來判斷地區、對景點，不存（Google 條款，PRD 4.2）。
 */
const QuerySchema = z.object({
  placeId: z.string().regex(/^[A-Za-z0-9_-]+$/).max(300),
  sessionToken: z.string().uuid(),
});

/** 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者 */
const failLater = (service: FailureService) => (reason: FailureReason) => after(() => recordFailure(service, reason));

export async function GET(request: Request) {
  const fail = failLater("place_details");
  const url = new URL(request.url);
  const parsed = QuerySchema.safeParse({ placeId: url.searchParams.get("placeId"), sessionToken: url.searchParams.get("sessionToken") });
  if (!parsed.success) return NextResponse.json({ found: false }, { status: 400 });
  // 示範地點（配額用完時搜尋框給的）不查 Google
  if (parsed.data.placeId.startsWith(DEMO_PREFIX)) return NextResponse.json(demoDetails(parsed.data.placeId) ?? { found: false });
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) { fail("no_key"); return NextResponse.json({ found: false, error: "伺服器沒有設定金鑰" }); }
  // 每人每天上限（程式審查 中2）：超過就不打 Google，回跟配額用完一樣的形狀，畫面照 degraded 的文字說明
  if (!(await personTake("details", request))) { fail("per_person"); return NextResponse.json({ found: false, error: "quota", degraded: DEGRADED_PERSON }); }
  // 全站每月煞車（規則 6.16，2026-12-22 Camilla 選甲）：放在每人上限後面，被擋的人不吃全站額度；記帳連不上也不打
  const can = await googleTry("details");
  if (can !== "ok") { fail(can === "used_up" ? "used_up" : "store_unavailable"); return NextResponse.json({ found: false, error: "quota", degraded: brakeDegraded(can) }); }

  try {
    // 埋點：真的打出去一次就記一次（成本模型、F3）
    after(() => recordCall("place_details"));
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${parsed.data.placeId}?sessionToken=${parsed.data.sessionToken}&languageCode=zh-TW`,
      { headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "location,types,addressComponents" }, signal: externalSignal() },
    );
    const json = await res.json().catch(() => ({})); // 錯誤頁不是 JSON：當空的，下面照 HTTP 碼記，不要被當成連線失敗
    if (isQuotaError(res.status, json)) { fail("quota"); return NextResponse.json({ found: false, error: "quota", degraded: DEGRADED }); }
    if (!res.ok || !json.location) {
      // 查得到但沒有座標不算服務壞掉，只記 HTTP 錯誤
      if (!res.ok) fail(`http_${res.status}`);
      // 有 error 才是服務出錯，畫面說「地圖服務暫時連不上」；沒有 error 是真的查不到座標，畫面說「換個寫法」（2026-12-10 Camilla 選甲）
      return NextResponse.json(res.ok ? { found: false } : { found: false, error: json.error?.status ?? `HTTP ${res.status}` });
    }
    const at = { lat: json.location.latitude as number, lng: json.location.longitude as number };
    const region = findRegion(at);
    // kind 給住宿搜尋框用（v3.8 決定 42）：types 本來就在基本欄位裡，不多花錢
    // foodShop 給對景點用（2026-12-02 Camilla：商店不對門票）：一樣只看 types，不多花錢
    // 國家給起訖點用（v3.9 決定 43）：addressComponents 跟 location、types 同屬 Essentials，不多花錢
    const country = (json.addressComponents as { shortText?: string; types?: string[] }[] | undefined)
      ?.find(c => c.types?.includes("country"))?.shortText;
    // 冷門地區的城市名（UJM B 站背景讀取，2026-12-16）：不在熱門地區時，用地址裡的城市當排隊的地區名。
    // 跟貼上行程一樣「地區單位用城市」；addressComponents 本來就查了，不多花錢。沒有市就退到郡、縣
    const coldName = region ? undefined : cityOf(json.addressComponents);
    return NextResponse.json({
      found: true, ...at, region: region ? { key: region.key, name: region.name } : null, kind: lodgingKind(json.types), foodShop: isFoodOrShop(json.types),
      // 停留時間的級別（規則 3.5，決定 120）：一樣只看 types，不多花錢
      stayKind: stayKindOf(json.types),
      ...(country ? { countryCode: country } : {}),
      ...(coldName ? { coldName } : {}),
    });
  } catch (e) {
    fail(netReason(e));
    return NextResponse.json({ found: false, error: "連線失敗" });
  }
}

type AddressPart = { longText?: string; types?: string[] };
/** 地址裡的城市：市 → 英國的 postal_town → 郡 → 縣／州 */
function cityOf(parts: AddressPart[] | undefined): string | undefined {
  for (const t of ["locality", "postal_town", "administrative_area_level_2", "administrative_area_level_1"]) {
    const hit = parts?.find(c => c.types?.includes(t))?.longText;
    if (hit) return hit.slice(0, 40);
  }
  return undefined;
}
