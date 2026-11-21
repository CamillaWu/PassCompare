import { NextResponse } from "next/server";
import { CompareRequestSchema, CompareResponse, CONTRACT_VERSION } from "@/lib/types/schema";
import { PricingEngine } from "@/lib/algorithm/pricing-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const validation = CompareRequestSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid request body", details: validation.error.format() },
        { status: 400 }
      );
    }

    const { searchResults } = validation.data;
    // 引擎已經搬到前端即時重算（PRD v0.4）。這個 API 保留給沒有前端的呼叫端，跑的是同一個引擎。
    const { results, assumptions, hints } = await PricingEngine.calculate(validation.data);

    const response: CompareResponse = {
      meta: {
        contract_version: CONTRACT_VERSION,
        generated_at: new Date().toISOString(),
        // 沿用搜尋結果的來源數與旗標。比價不會新增來源，也不會讓假資料變真。
        source_count: searchResults.meta.source_count,
        flags: searchResults.meta.flags,
      },
      comparisonResults: results,
      assumptions,
      hints,
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
