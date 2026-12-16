import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { timingSafeEqual } from "node:crypto";
import { ADMIN_COOKIE, isAdmin } from "@/lib/limits";
import { runMonitor } from "@/lib/monitor/run";

/**
 * 每天比對通票官方頁（PRD 4.2，2026-12-16 Camilla 選甲）。Vercel 排程每天打一次（vercel.json crons）。
 *
 * 誰能觸發：
 *  - Vercel 排程：帶 Authorization: Bearer <CRON_SECRET>（Vercel 自動帶，值是 Camilla 在 Vercel 設的環境變數）
 *  - 登入的管理者：在預覽網址手動跑一次看結果（預覽網址不會跑排程）
 * 其他人一律 401：這支會替我們去打一百多個官網，不能讓任何人隨便觸發。另外每天最多跑 2 次（lib/monitor/run.ts）
 */
export const maxDuration = 300;
export const dynamic = "force-dynamic";

function fromCron(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  const got = request.headers.get("authorization") ?? "";
  const want = `Bearer ${secret}`;
  return !!secret && got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want));
}

export async function GET(request: Request) {
  if (!fromCron(request) && !isAdmin((await cookies()).get(ADMIN_COOKIE)?.value)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const r = await runMonitor();
  if ("refused" in r) return NextResponse.json({ ok: false, reason: r.refused }, { status: 409 });
  return NextResponse.json({ ok: true, date: r.date, ms: r.ms, fetches: r.fetches, counts: r.counts });
}
