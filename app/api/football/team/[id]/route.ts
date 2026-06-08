import { NextResponse } from "next/server";
import { getSportTeams } from "@/lib/sports";
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) { const { id } = await params; const data = await getSportTeams("football"); return NextResponse.json({ mode: data.mode, team: data.items.find((team) => team.id === id || team.slug === id) ?? null, message: data.message, warnings: data.warnings }); }
