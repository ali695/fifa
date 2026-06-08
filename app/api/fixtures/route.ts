import { NextResponse } from "next/server";
import { fetchFootballApi } from "@/lib/apiFootball";
import { matches } from "@/lib/mockData";

export const revalidate = 30;

export async function GET() {
  const apiData = await fetchFootballApi("/fixtures", { season: "2026", league: "1" });
  return NextResponse.json({
    source: apiData ? "api-football" : "mock",
    matches,
    apiData,
  });
}
