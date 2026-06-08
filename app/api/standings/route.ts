import { NextResponse } from "next/server";
import { fetchFootballApi } from "@/lib/apiFootball";
import { standings } from "@/lib/mockData";

export const revalidate = 300;

export async function GET() {
  const apiData = await fetchFootballApi("/standings", { season: "2026", league: "1" });
  return NextResponse.json({ source: apiData ? "api-football" : "mock", standings, apiData });
}
