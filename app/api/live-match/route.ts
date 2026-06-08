import { NextRequest, NextResponse } from "next/server";
import { fetchFootballApi } from "@/lib/apiFootball";
import { findMatch } from "@/lib/mockData";

export const revalidate = 15;

export async function GET(request: NextRequest) {
  const matchId = request.nextUrl.searchParams.get("matchId") ?? "usa-eng-2026";
  const apiData = await fetchFootballApi("/fixtures", { id: matchId });
  return NextResponse.json({ source: apiData ? "api-football" : "mock", match: findMatch(matchId), apiData });
}
