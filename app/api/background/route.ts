import { NextResponse } from "next/server";
import { z } from "zod";
import { enqueue, regionStatuses, NAME_MAX, PER_REQUEST_MAX } from "@/lib/background/queue";
import { newRegionTake } from "@/lib/limits";

/**
 * 冷門地區排隊（UJM B 站「背景讀取與進度」，2026-12-16 Camilla 選乙）。
 * POST：查到冷門地區，記下「有人要這區」，回排第幾、預計哪天好。不花錢（只寫 Upstash），不呼叫 AI、不抓網頁。
 * 每人每天最多排 5 個新地區（規則 2.16），超過的那幾區回 limit。
 * GET ?name=…&name=…：只看狀態，不加人數（回來打開行程時用）
 */
const Body = z.object({
  // 太多就切掉、不整個退回：退回的話前幾個地區也排不進去
  regions: z.preprocess(v => (Array.isArray(v) ? v.slice(0, PER_REQUEST_MAX) : v), z.array(z.object({
    name: z.string().min(1).max(NAME_MAX),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    placeId: z.string().max(300).optional(),
    // 只用來找附近讀好的資料包，不存（2026-12-16 Camilla 選乙：用座標認城市，不看名字寫法）
    lat: z.number().min(-90).max(90).optional(),
    lng: z.number().min(-180).max(180).optional(),
  })).min(1)),
});

export async function POST(request: Request) {
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ regions: [] }, { status: 400 });
  try {
    return NextResponse.json({ regions: await enqueue(parsed.data.regions, () => newRegionTake(request)) });
  } catch {
    // Upstash 連不上：畫面照舊只說沒資料，不假裝排進去了
    return NextResponse.json({ regions: parsed.data.regions.map(r => ({ name: r.name, status: "unavailable" })) });
  }
}

/** 網址上的 q 不是 JSON（被截斷、亂打）時當成沒帶，不要讓整支回 500 */
function safeJson(text: string): unknown {
  try { return JSON.parse(text || "[]"); } catch { return null; }
}

export async function GET(request: Request) {
  const sp = new URL(request.url).searchParams;
  // q＝JSON：[{name,lat?,lng?}]，有座標就先找附近讀好的資料包；舊的 ?name= 也收
  let reqs: { name: string; lat?: number; lng?: number }[] = sp.getAll("name").map(name => ({ name }));
  const q = sp.get("q");
  if (q) {
    const parsed = z.array(z.object({ name: z.string().min(1).max(NAME_MAX), lat: z.number().min(-90).max(90).optional(), lng: z.number().min(-180).max(180).optional() })).safeParse(safeJson(q.slice(0, 5000)));
    if (parsed.success) reqs = parsed.data;
  }
  reqs = reqs.slice(0, PER_REQUEST_MAX);
  if (!reqs.length) return NextResponse.json({ regions: [] });
  try {
    return NextResponse.json({ regions: await regionStatuses(reqs) });
  } catch {
    return NextResponse.json({ regions: reqs.map(r => ({ name: r.name, status: "unavailable" })) });
  }
}
