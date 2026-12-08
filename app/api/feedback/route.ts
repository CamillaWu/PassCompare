import { NextResponse } from "next/server";
import { z } from "zod";
import { personKey } from "@/lib/limits";
import { FEEDBACK_KINDS, FEEDBACK_MAX, saveFeedback, type FeedbackKind } from "@/lib/feedback";

/**
 * 結果頁「回報問題」送出（2026-12-09 Camilla 選乙）。
 * 只收表單上看得到的欄位；IP 只拿來算每天次數的雜湊，不跟回報存在一起，所以 /admin 看不到是誰送的
 */
const Body = z.object({
  kind: z.enum(Object.keys(FEEDBACK_KINDS) as [FeedbackKind, ...FeedbackKind[]]),
  text: z.string().trim().max(FEEDBACK_MAX.text),
  email: z.string().trim().max(FEEDBACK_MAX.email).email().optional().or(z.literal("")),
  result: z.string().max(FEEDBACK_MAX.result).optional(),
  trip: z.string().max(FEEDBACK_MAX.trip).optional(),
});

export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  const { kind, text, email, result, trip } = parsed.data;
  // 只選了類型、什麼都沒寫也收：「價格不對」＋自動附的結果，有時就夠查了
  const saved = await saveFeedback({
    at: new Date().toISOString(), kind, text,
    ...(email ? { email } : {}), ...(result ? { result } : {}), ...(trip ? { trip } : {}),
  }, personKey(request.headers));
  if (saved === "ok") return NextResponse.json({ ok: true });
  return NextResponse.json({ ok: false, reason: saved }, { status: saved === "too_many" ? 429 : 503 });
}
