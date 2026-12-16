import { NextResponse } from "next/server";
import { z } from "zod";
import { enqueue, regionStatuses, NAME_MAX, PER_REQUEST_MAX } from "@/lib/background/queue";

/**
 * 冷門地區排隊（UJM B 站「背景讀取與進度」，2026-12-16 Camilla 選乙）。
 * POST：查到冷門地區，記下「有人要這區」，回排第幾、預計哪天好。不花錢（只寫 Upstash），不呼叫 AI、不抓網頁。
 * GET ?name=…&name=…：只看狀態，不加人數（回來打開行程時用）
 */
const Body = z.object({
  regions: z.array(z.object({
    name: z.string().min(1).max(NAME_MAX),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    placeId: z.string().max(300).optional(),
  })).min(1).max(PER_REQUEST_MAX),
});

export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ regions: [] }, { status: 400 });
  try {
    return NextResponse.json({ regions: await enqueue(parsed.data.regions) });
  } catch {
    // Upstash 連不上：畫面照舊只說沒資料，不假裝排進去了
    return NextResponse.json({ regions: parsed.data.regions.map(r => ({ name: r.name, status: "unavailable" })) });
  }
}

export async function GET(request: Request) {
  const names = new URL(request.url).searchParams.getAll("name").slice(0, PER_REQUEST_MAX);
  if (!names.length) return NextResponse.json({ regions: [] });
  try {
    return NextResponse.json({ regions: await regionStatuses(names) });
  } catch {
    return NextResponse.json({ regions: names.map(name => ({ name, status: "unavailable" })) });
  }
}
