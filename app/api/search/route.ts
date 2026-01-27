import { NextResponse } from "next/server";
import { MOCK_SEARCH_RESULTS } from "@/lib/mock/data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");

  // In a real app, we would query the database here.
  // For MVP, we simply return the mock data if the query matches our mock scenario.
  
  if (!q) {
      return NextResponse.json({ error: "Missing query parameter 'q'" }, { status: 400 });
  }

  // Simulate network delay for realism
  await new Promise(resolve => setTimeout(resolve, 800));

  return NextResponse.json(MOCK_SEARCH_RESULTS);
}
