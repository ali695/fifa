import { NextResponse } from "next/server";
import { getSportTeams } from "@/lib/sports";
export const revalidate = 300;
export async function GET() { const data = await getSportTeams("football"); return NextResponse.json({ mode: data.mode, teams: data.items, message: data.message, warnings: data.warnings }); }
