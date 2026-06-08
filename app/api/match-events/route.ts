import { NextRequest, NextResponse } from "next/server";
import { fetchFootballApi } from "@/lib/apiFootball";
import { findMatch } from "@/lib/mockData";
import { buildTimeline } from "@/lib/matchEngine";

export const revalidate = 15;

export async function GET(request: NextRequest) {
  const matchId = request.nextUrl.searchParams.get("matchId") ?? "usa-eng-2026";
  const match = findMatch(matchId);
  const apiData = await fetchFootballApi("/fixtures/events", { fixture: matchId });
  return NextResponse.json({ source: apiData ? "api-football" : "mock", events: buildTimeline(match), apiData });
}
