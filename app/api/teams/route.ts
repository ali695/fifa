import { NextResponse } from "next/server";
import { fetchFootballApi } from "@/lib/apiFootball";
import { teams } from "@/lib/mockData";

export const revalidate = 3600;

export async function GET() {
  const apiData = await fetchFootballApi("/teams", { league: "1", season: "2026" });
  return NextResponse.json({ source: apiData ? "api-football" : "mock", teams, apiData });
}
