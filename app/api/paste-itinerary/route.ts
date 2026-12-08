import { NextResponse, after } from "next/server";
import { recordFailure, type FailureReason } from "@/lib/failure-log";
import { cookies } from "next/headers";
import { z } from "zod";
import { MAX_CHARS, GeminiError, readItinerary, usd } from "@/lib/paste/read";
import { redact, redactText } from "@/lib/paste/redact";
import { MAX_FILES, MAX_FILE_BYTES, base64Bytes, looksLike } from "@/lib/paste/files";
import { googleSearcher, toItinerary } from "@/lib/paste/place";
import { regionData } from "@/lib/multi-region";
import { ADMIN_COOKIE, gsearchTake, checkPaste, isAdmin, pasteRemaining, personKey, recordPaste, refundPaste } from "@/lib/limits";

/**
 * 貼上行程（UJM 入口二，看板 MVP 第 2 張）。網站上唯一呼叫 AI 的地方（PRD 2.3）。
 *
 * 流程：長度、檔案檢查 → 次數檢查 → Gemini 只讀（文字、截圖、PDF 同一次送，算一次） → 記次數 → 程式搜 Google 對地點 → 回傳行程。
 * 行程內容不記在伺服器（資安第 7 條）：log 只記字數、token 用量、費用、結果類型
 */

// Gemini 約 10～30 秒＋地點搜尋，Vercel 預設的時間不夠
export const maxDuration = 60;

// files：截圖、照片（瀏覽器已轉 JPEG）、PDF，2026-12-09 Camilla 選甲。舊版畫面不送 files，當作沒有
const BodySchema = z.object({
  text: z.string(),
  files: z.array(z.object({ mime: z.enum(["image/jpeg", "application/pdf"]), data: z.string().min(1) })).max(MAX_FILES).optional(),
});

/** 每次呼叫記用量與費用（CLAUDE.md、pass-compare skill：網站每次呼叫在伺服器記 token 用量）。不記行程內容 */
function logUsage(fields: Record<string, unknown>) {
  console.log(JSON.stringify({ event: "paste_itinerary", at: new Date().toISOString(), ...fields }));
}

/** 頁面顯示「今天還能讀 N 次」 */
export async function GET(request: Request) {
  const admin = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  const remaining = await pasteRemaining(personKey(request.headers), admin).catch(() => null);
  return NextResponse.json({ remaining, admin, maxChars: MAX_CHARS });
}

export async function POST(request: Request) {
  // 失敗記帳（lib/failure-log.ts，2026-12-07 Camilla 選乙）：回應送出後才記。讀不懂、到上限是使用者那邊的事，不算服務失敗
  const fail = (reason: FailureReason) => after(() => recordFailure("paste", reason));
  const started = Date.now();
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ status: "error", message: "格式不對" }, { status: 400 });
  // 伺服器再遮一次個資（畫面已經遮過，這裡防繞過畫面直接打 API），遮完才交給 Gemini
  const text = redact(parsed.data.text.trim()).text;
  const files = parsed.data.files ?? [];
  // 字數照使用者看到的算（中文一個字算一個）
  const length = [...text].length;
  if (!length && !files.length) return NextResponse.json({ status: "error", message: "還沒有貼上行程或上傳檔案" }, { status: 400 });
  // 檔案大小、檔頭在花次數、花 AI 之前先擋（畫面也擋過，這裡防繞過畫面直接打 API）
  const fileBytes = files.reduce((n, f) => n + base64Bytes(f.data), 0);
  if (fileBytes > MAX_FILE_BYTES) return NextResponse.json({ status: "error", message: "檔案加起來太大了，請少傳幾張或把 PDF 刪掉不需要的頁" }, { status: 400 });
  if (files.some(f => !looksLike(f.mime, f.data))) return NextResponse.json({ status: "error", message: "有檔案讀不出來，請改傳截圖、JPG 或 PDF" }, { status: 400 });
  // log 只記檔案數量與大小，不記內容（資安第 7 條）
  const fileLog = files.length ? { images: files.filter(f => f.mime === "image/jpeg").length, pdfs: files.filter(f => f.mime === "application/pdf").length, fileBytes } : {};
  // 超過不截斷，告訴使用者字數（資安第 6 條：截斷會默默少掉後面幾天）
  if (length > MAX_CHARS) return NextResponse.json({ status: "too_long", length, max: MAX_CHARS });

  const admin = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  const person = personKey(request.headers);
  let limit;
  try { limit = await checkPaste(person, admin); }
  catch { fail("store_unavailable"); return NextResponse.json({ status: "error", message: "暫時不能讀行程，請稍後再試" }); }
  if (!limit.ok) {
    logUsage({ status: `limit_${limit.which}`, chars: length, ...fileLog });
    return NextResponse.json({ status: "limit", which: limit.which });
  }

  let read;
  try {
    read = await readItinerary(text, files);
  } catch (e) {
    // Gemini 出錯不算次數
    fail("gemini_error");
    logUsage({ status: "gemini_error", chars: length, ...fileLog, error: e instanceof GeminiError ? e.message : "unknown" });
    return NextResponse.json({ status: "error", message: "讀行程的服務暫時沒有回應，這次不算次數，請稍後再試" });
  }
  // 記次數失敗（Upstash 出錯）就當作沒記，後面也不退
  const recordedDay = await recordPaste(person).catch(() => undefined);
  const remaining = Math.max(0, limit.remaining - 1);
  /** Gemini 讀完、後面失敗時退回這次（2026-12-07 Camilla 選甲）。回傳退回後的剩餘次數給畫面 */
  const refund = async () => {
    if (!recordedDay) return remaining;
    await refundPaste(person, recordedDay).catch(() => undefined);
    return limit.remaining;
  };
  const cost = { promptTokens: read.usage.promptTokens, outputTokens: read.usage.outputTokens, model: read.usage.model, usd: Number(usd(read.usage).toFixed(5)) };

  // AI 讀完再過濾一次（2026-12-09 Camilla 選甲）：截圖、PDF 裡的電話、代號如果被抄進項目文字，遮掉才回給使用者存
  const out = read.output && {
    ...read.output,
    days: read.output.days.map(d => ({
      ...d,
      stay: d.stay && redactText(d.stay),
      items: d.items.map(it => ({ ...it, text: redactText(it.text), searchName: it.searchName && redactText(it.searchName) })),
    })),
  };
  const itemCount = out?.days.reduce((n, d) => n + d.items.length, 0) ?? 0;
  // 情況 ④ 完全不像行程：沒讀到任何項目。原文留在輸入框，每一行列成草稿卡片（畫面做）
  if (!out || itemCount === 0) {
    logUsage({ status: "unreadable", chars: length, ...fileLog, admin, ...cost });
    return NextResponse.json({ status: "unreadable", reason: out ? "沒找到地點或行程項目" : "讀出來的格式不對", remaining });
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    fail("no_maps_key");
    logUsage({ status: "no_maps_key", chars: length, ...fileLog, ...cost, refunded: true });
    return NextResponse.json({ status: "error", message: "伺服器沒有設定地圖金鑰，這次不算次數", remaining: await refund() });
  }
  // 對地點要在 Vercel 中斷之前結束，才來得及退次數、回訊息。被 Vercel 直接中斷的話，使用者只看到「連線失敗」、次數也退不回來
  const msLeft = PLACE_DEADLINE_MS - (Date.now() - started);
  let stopped = false;
  // 時間到之後還在跑的搜尋不要再打 Google（take 回 false），不白花額度
  const searcher = googleSearcher(key, async () => !stopped && gsearchTake("paste"));
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new PlaceTimeout()), Math.max(0, msLeft)); });
  try {
    // MVP 只做北海道（MVP 完成定義）；搜尋也限北海道範圍
    const result = await Promise.race([toItinerary(out, regionData("hokkaido"), searcher), timeout]);
    logUsage({ status: "ok", chars: length, ...fileLog, admin, days: out.days.length, items: itemCount, googleCalls: result.googleCalls, unsearched: result.summary.unsearched, ...cost });
    return NextResponse.json({ status: "ok", region: "hokkaido", undated: !!out.undated, ...result, remaining });
  } catch (e) {
    stopped = true;
    const slow = e instanceof PlaceTimeout;
    fail(slow ? "place_timeout" : "place_error");
    logUsage({ status: slow ? "place_timeout" : "place_error", chars: length, ...fileLog, ...cost, googleCalls: searcher.calls, ms: Date.now() - started, refunded: true, ...(slow ? {} : { error: String(e).slice(0, 100) }) });
    const message = slow
      // 不建議「分成兩段貼」：每貼一次都開一份新的行程，不會接在一起（2026-12-07 Camilla 指出）
      ? "這份行程的地點比較多，對地點花太久了，這次不算次數。請稍後再試，或用搜尋框一個一個加地點"
      : "對地點時出錯了，這次不算次數，請稍後再試";
    return NextResponse.json({ status: "error", message, remaining: await refund() });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * 從收到請求算起，對地點最晚到第幾毫秒要結束。Vercel 上限 60 秒（maxDuration），
 * 留 5 秒給退次數（Upstash 最多等 5 秒）與回傳
 */
const PLACE_DEADLINE_MS = 55_000;
class PlaceTimeout extends Error {}
