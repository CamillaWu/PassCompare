import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdmin } from "@/lib/limits";
import { setVerdict } from "@/lib/monitor/verdict";

/** 管理者按「真的有變／誤報」（量每天比對官方頁的誤報率，2026-12-16 Camilla 選甲） */
export async function POST(request: Request) {
  if (!isAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) return NextResponse.json({ ok: false }, { status: 401 });
  const parsed = z.object({ id: z.string().max(40), verdict: z.enum(["real", "false"]) }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  return NextResponse.json({ ok: await setVerdict(parsed.data.id, parsed.data.verdict) });
}
