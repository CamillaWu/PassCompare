import { googleTry, personTake } from "@/lib/limits";
import { DEGRADED_PERSON } from "@/lib/quota";
import { recordCall } from "@/lib/track";
import { NextResponse, after } from "next/server";
import { z } from "zod";
import { DEGRADED, brakeDegraded, demoSuggestions, isQuotaError } from "@/lib/quota";
import { externalSignal, netReason, recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";

/**
 * 搜尋框的自動建議（PRD 4.2，2026-11-26 Camilla 選甲）。
 * 金鑰只在伺服器端（資安清單第 2 條）。瀏覽器帶 session token，選定後由 details 結束 session：
 * 結束在基本欄位時，前 12 次建議計費、之後免費。
 */
const BodySchema = z.object({
  input: z.string().trim().min(1).max(100),
  sessionToken: z.string().uuid(),
});

/** 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記，不拖慢使用者 */
// Google Places Autocomplete（New）回應裡這支會讀到的欄位。只描述用到的，Google 多給的不管；
// 每個欄位都可能沒有（例如只回 queryPrediction），所以全部標成可有可無，跟原本 ?. 的讀法一致
interface PlacePrediction {
  placeId: string;
  text?: { text?: string };
  structuredFormat?: { mainText?: { text?: string }; secondaryText?: { text?: string } };
}
interface AutocompleteSuggestion { placePrediction?: PlacePrediction }

const failLater = (service: FailureService) => (reason: FailureReason) => after(() => recordFailure(service, reason));

export async function POST(request: Request) {
  const fail = failLater("search");
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ suggestions: [] }, { status: 400 });
  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) { fail("no_key"); return NextResponse.json({ suggestions: [], error: "伺服器沒有設定金鑰" }); }
  // 每人每天上限（程式審查 中2）：超過就不打 Google，回跟配額用完一樣的形狀，畫面照 degraded 的文字說明
  if (!(await personTake("autocomplete", request))) { fail("per_person"); return NextResponse.json({ suggestions: demoSuggestions(parsed.data.input), degraded: DEGRADED_PERSON }); }
  // 全站每月煞車（規則 6.16，2026-12-22 Camilla 選甲）：放在每人上限後面，被擋的人不吃全站額度；記帳連不上也不打
  const can = await googleTry("autocomplete");
  if (can !== "ok") { fail(can === "used_up" ? "used_up" : "store_unavailable"); return NextResponse.json({ suggestions: demoSuggestions(parsed.data.input), degraded: brakeDegraded(can) }); }

  try {
    // 埋點：真的打出去一次就記一次（成本模型、F3）
    after(() => recordCall("search"));
    const res = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key },
      body: JSON.stringify({ input: parsed.data.input, sessionToken: parsed.data.sessionToken, languageCode: "zh-TW" }),
      signal: externalSignal(),
    });
    const json = await res.json().catch(() => ({})); // 錯誤頁不是 JSON：當空的，下面照 HTTP 碼記，不要被當成連線失敗
    // 配額用完：改找示範地點（PRD 4.2 降級）
    if (isQuotaError(res.status, json)) { fail("quota"); return NextResponse.json({ suggestions: demoSuggestions(parsed.data.input), degraded: DEGRADED }); }
    if (!res.ok) { fail(`http_${res.status}`); return NextResponse.json({ suggestions: [], error: json.error?.status ?? `HTTP ${res.status}` }); }
    const suggestions = (json.suggestions ?? [])
      .map((s: AutocompleteSuggestion) => s.placePrediction)
      .filter((p: PlacePrediction | undefined): p is PlacePrediction => Boolean(p))
      .map((p: PlacePrediction) => ({
        placeId: p.placeId as string,
        mainText: (p.structuredFormat?.mainText?.text ?? p.text?.text ?? "") as string,
        secondaryText: (p.structuredFormat?.secondaryText?.text ?? "") as string,
      }));
    return NextResponse.json({ suggestions });
  } catch (e) {
    fail(netReason(e));
    return NextResponse.json({ suggestions: [], error: "連線失敗" });
  }
}
