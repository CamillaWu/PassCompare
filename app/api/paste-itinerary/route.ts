import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { MAX_CHARS, GeminiError, readItinerary, usd } from "@/lib/paste/read";
import { googleSearcher, toItinerary } from "@/lib/paste/place";
import { regionData } from "@/lib/multi-region";
import { ADMIN_COOKIE, gsearchTake, checkPaste, isAdmin, pasteRemaining, personKey, recordPaste } from "@/lib/limits";

/**
 * 貼上行程（UJM 入口二，看板 MVP 第 2 張）。網站上唯一呼叫 AI 的地方（PRD 2.3）。
 *
 * 流程：長度檢查 → 次數檢查 → Gemini 只讀 → 記次數 → 程式搜 Google 對地點 → 回傳行程。
 * 行程內容不記在伺服器（資安第 7 條）：log 只記字數、token 用量、費用、結果類型
 */

// Gemini 約 10～30 秒＋地點搜尋，Vercel 預設的時間不夠
export const maxDuration = 60;

const BodySchema = z.object({ text: z.string() });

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
  const parsed = BodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ status: "error", message: "格式不對" }, { status: 400 });
  const text = parsed.data.text.trim();
  // 字數照使用者看到的算（中文一個字算一個）
  const length = [...text].length;
  if (!length) return NextResponse.json({ status: "error", message: "還沒有貼上行程" }, { status: 400 });
  // 超過不截斷，告訴使用者字數（資安第 6 條：截斷會默默少掉後面幾天）
  if (length > MAX_CHARS) return NextResponse.json({ status: "too_long", length, max: MAX_CHARS });

  const admin = isAdmin((await cookies()).get(ADMIN_COOKIE)?.value);
  const person = personKey(request.headers);
  let limit;
  try { limit = await checkPaste(person, admin); }
  catch { return NextResponse.json({ status: "error", message: "暫時不能讀行程，請稍後再試" }); }
  if (!limit.ok) {
    logUsage({ status: `limit_${limit.which}`, chars: length });
    return NextResponse.json({ status: "limit", which: limit.which });
  }

  let read;
  try {
    read = await readItinerary(text);
  } catch (e) {
    // Gemini 出錯不算次數
    logUsage({ status: "gemini_error", chars: length, error: e instanceof GeminiError ? e.message : "unknown" });
    return NextResponse.json({ status: "error", message: "讀行程的服務暫時沒有回應，這次不算次數，請稍後再試" });
  }
  await recordPaste(person).catch(() => undefined);
  const remaining = Math.max(0, limit.remaining - 1);
  const cost = { promptTokens: read.usage.promptTokens, outputTokens: read.usage.outputTokens, model: read.usage.model, usd: Number(usd(read.usage).toFixed(5)) };

  const out = read.output;
  const itemCount = out?.days.reduce((n, d) => n + d.items.length, 0) ?? 0;
  // 情況 ④ 完全不像行程：沒讀到任何項目。原文留在輸入框，每一行列成草稿卡片（畫面做）
  if (!out || itemCount === 0) {
    logUsage({ status: "unreadable", chars: length, admin, ...cost });
    return NextResponse.json({ status: "unreadable", reason: out ? "沒找到地點或行程項目" : "讀出來的格式不對", remaining });
  }

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key) return NextResponse.json({ status: "error", message: "伺服器沒有設定地圖金鑰" });
  try {
    // MVP 只做北海道（MVP 完成定義）；搜尋也限北海道範圍
    const result = await toItinerary(out, regionData("hokkaido"), googleSearcher(key, () => gsearchTake("paste")));
    logUsage({ status: "ok", chars: length, admin, days: out.days.length, items: itemCount, googleCalls: result.googleCalls, unsearched: result.summary.unsearched, ...cost });
    return NextResponse.json({ status: "ok", region: "hokkaido", undated: !!out.undated, ...result, remaining });
  } catch (e) {
    logUsage({ status: "place_error", chars: length, ...cost, error: String(e).slice(0, 100) });
    return NextResponse.json({ status: "error", message: "對地點時出錯了，請稍後再試" });
  }
}
