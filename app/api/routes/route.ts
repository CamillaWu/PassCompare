import { googleTry, personTake } from "@/lib/limits";
import { DEGRADED_PERSON, brakeDegraded } from "@/lib/quota";
import { recordCall } from "@/lib/track";
import { NextResponse, after } from "next/server";
import { z } from "zod";
import { DEGRADED, DEGRADED_NAVITIME, DEGRADED_NAVITIME_BUSY, isQuotaError } from "@/lib/quota";
import { toLegOptions, toLegOptionsNavitime, utcToLocalString } from "@/lib/transport/legs";
import { externalSignal, netReason, recordFailure, type FailureReason, type FailureService } from "@/lib/failure-log";
import { navitimePaused, pauseNavitime } from "@/lib/navitime-pause";
import { sendNavitime } from "@/lib/transport/navitime-429";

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
  // 每人每天上限（程式審查 中2）：超過就不打 Google 也不打 NAVITIME（NAVITIME 整個月只有 500 次），回跟配額用完一樣的形狀，畫面照 degraded 的文字說明
  if (!(await personTake(parsed.data.provider === "navitime" ? "navitime" : "routes", request))) { fail("per_person"); return NextResponse.json({ status: "unavailable", options: [], reason: "quota", degraded: DEGRADED_PERSON }); }

  if (parsed.data.provider === "navitime") {
    return NextResponse.json(await queryNavitime(parsed.data));
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    fail("no_key");
    return NextResponse.json({ status: "unavailable", options: [], reason: "伺服器沒有設定 Routes API 金鑰" });
  }
  // 全站每月煞車（規則 6.16，2026-12-22 Camilla 選甲）：放在每人上限後面，被擋的人不吃全站額度；記帳連不上也不打
  const can = await googleTry("routes");
  if (can !== "ok") { fail(can === "used_up" ? "used_up" : "store_unavailable"); return NextResponse.json({ status: "unavailable", options: [], reason: "quota", degraded: brakeDegraded(can) }); }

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
      signal: externalSignal(),
    });
    const json = await res.json().catch(() => ({})); // 錯誤頁不是 JSON：當空的，下面照 HTTP 碼記，不要被當成連線失敗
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
  } catch (e) {
    fail(netReason(e));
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
  // 不存 NAVITIME 的查詢結果，開發時也不存（2026-12-08 Camilla 選拿掉 12-07 的開發用存檔）：
  // NAVITIME 給 RapidAPI 用戶的利用規約第 5 條第 5 項不准把拿到的資料「キャッシュ等に保存」。
  // 同一段路只在使用者開著的頁面裡重複用（hooks/use-legs.ts），省額度靠路段鍵不看時間、近的當走路、用完就停
  // 本月額度已經用完（丙）：不打出去，直接用跟 429 一樣的退路。失敗記帳記成「暫停中」，/admin 才分得出沒打出去
  if (await navitimePaused()) { fail("paused"); return { status: "unavailable", options: [], reason: "quota", degraded: DEGRADED_NAVITIME }; }
  try {
    const reply = await sendNavitime(() => {
      // 埋點：真的打出去一次就記一次（成本模型、F3），重試也算
      after(() => recordCall("navitime"));
      return fetch(`https://${NAVITIME_HOST}/route_transit?${params}`, {
        headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": NAVITIME_HOST },
        signal: externalSignal(),
      });
    });
    // 只是查太快（規則 6.17）：這一段先估算，不停 12 小時，下一段照常查
    if (reply.kind === "busy") { fail("busy"); return { status: "unavailable", options: [], reason: "busy", degraded: DEGRADED_NAVITIME_BUSY }; }
    // 每月 500 次硬上限用完（不會多收錢）：停 12 小時，降級成估算（規則 6.2）
    if (reply.kind === "quota") { fail("quota"); after(pauseNavitime); return { status: "unavailable", options: [], reason: "quota", degraded: DEGRADED_NAVITIME }; }
    const { res } = reply;
    if (!res.ok) { fail(`http_${res.status}`); return { status: "unavailable", options: [], reason: `NAVITIME ${res.status}` }; }
    const json = await res.json().catch(() => ({})); // 錯誤頁不是 JSON：當空的，下面照 HTTP 碼記，不要被當成連線失敗
    const options = toLegOptionsNavitime(json.items ?? []);
    return { status: options.length ? "ok" : "unavailable", options };
  } catch (e) {
    fail(netReason(e));
    return { status: "unavailable", options: [], reason: "NAVITIME 連線失敗" };
  }
}
