import { NextResponse } from "next/server";
import { getLiveScores } from "@/lib/sports";

export const revalidate = 30;

export async function GET() {
  const data = await getLiveScores();
  return NextResponse.json({ mode: data.mode, fixtures: data.items, message: data.message, warnings: data.warnings });
}
