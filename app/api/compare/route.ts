import { NextResponse } from "next/server";
import { MOCK_COMPARE_RESPONSE } from "@/lib/mock/data";
import { CompareRequestSchema } from "@/lib/types/schema";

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
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Return the mock comparison response
    return NextResponse.json(MOCK_COMPARE_RESPONSE);
    
  } catch (error) {
    return NextResponse.json(
        { error: "Internal Server Error" },
        { status: 500 }
    );
  }
}
