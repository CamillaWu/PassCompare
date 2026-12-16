import { NextResponse } from "next/server";
import { z } from "zod";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isAdmin } from "@/lib/limits";
import { setApproved, setBoost, setStatus } from "@/lib/background/queue";

/**
 * 管理者處理冷門地區排隊（2026-12-16 Camilla：先不自動，每區要她同意才讀）。
 * approve＝同意讀這區（排到最前面，等她叫對話中的 Claude 讀）；boost＝插隊；requeue＝沒讀成的重新排隊
 */
export async function POST(request: Request) {
  if (!isAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) return NextResponse.json({ ok: false }, { status: 401 });
  const parsed = z.object({ name: z.string().min(1).max(40), action: z.enum(["approve", "unapprove", "boost", "unboost", "requeue"]) })
    .safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const { name, action } = parsed.data;
  const ok = action === "approve" ? await setApproved(name, true)
    : action === "unapprove" ? await setApproved(name, false)
    : action === "boost" ? await setBoost(name, true)
    : action === "unboost" ? await setBoost(name, false)
    // 重新排隊要再同意一次：上次同意的是上次那一輪
    : (await setStatus(name, "queued")) && (await setApproved(name, false));
  return NextResponse.json({ ok });
}
