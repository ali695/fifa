import { NextRequest, NextResponse } from "next/server";
import { getSportMatch } from "@/lib/sports";

export const revalidate = 15;

export async function GET(request: NextRequest) {
  const matchId = request.nextUrl.searchParams.get("matchId") ?? "usa-eng-2026";
  const data = await getSportMatch("football", matchId);
  return NextResponse.json({ mode: data.mode, match: data.items[0] ?? null, message: data.message, warnings: data.warnings });
}
