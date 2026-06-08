import { NextRequest, NextResponse } from "next/server";
import { getSportMatch } from "@/lib/sports";

export const revalidate = 15;

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id") ?? "";
  const data = await getSportMatch("football", id);
  return NextResponse.json({ mode: data.mode, match: data.items[0] ?? null, message: data.message, warnings: data.warnings });
}
