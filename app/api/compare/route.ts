import { NextResponse } from "next/server";
import { MOCK_COMPARE_RESPONSE } from "@/lib/mock/data";
import { CompareRequestSchema } from "@/lib/types/schema";
import { PricingEngine } from "@/lib/algorithm/pricing-engine";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body against our Zod schema
    const validation = CompareRequestSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid request body", details: validation.error.format() },
        { status: 400 }
      );
    }

    // Simulate AI processing time (e.g., calling Gemini)
    await new Promise(resolve => setTimeout(resolve, 800));

    // Calculate Real Comparison using Engine
    const comparisonResults = await PricingEngine.calculate(body);

    return NextResponse.json({
      meta: {
        generated_at: new Date().toISOString(),
        source_context: "api_engine_v1"
      },
      comparisonResults
    });
    
  } catch (error) {
    return NextResponse.json(
        { error: "Internal Server Error" },
        { status: 500 }
    );
  }
}
