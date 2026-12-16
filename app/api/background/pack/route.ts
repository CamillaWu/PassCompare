import { NextResponse } from "next/server";
import { getPackText } from "@/lib/background/queue";
import { SearchResultsSchema } from "@/lib/types/schema";

/**
 * 冷門地區讀好的資料包（UJM B 站背景讀取，2026-12-16）。畫面看到「讀好了」才來拿，拿到就併進比價。
 * 存進去前已經用契約檢查過（scripts/background/read-region.ts）；這裡再檢查一次，壞掉的不給畫面用（資料守門：絕不默默算下去）
 */
export async function GET(request: Request) {
  const name = new URL(request.url).searchParams.get("name") ?? "";
  try {
    const text = await getPackText(name);
    if (!text) return NextResponse.json({ found: false });
    const parsed = SearchResultsSchema.safeParse(JSON.parse(text));
    if (!parsed.success) return NextResponse.json({ found: false, error: "資料格式不對" });
    return NextResponse.json({ found: true, data: parsed.data }, { headers: { "Cache-Control": "public, max-age=300" } });
  } catch {
    return NextResponse.json({ found: false });
  }
}
