import { NextRequest, NextResponse } from "next/server";
import { getSportEvents, getSportMatch } from "@/lib/sports";

export const revalidate = 15;

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = await getSportMatch("football", id);
  const events = await getSportEvents("football", id);
  return NextResponse.json({ mode: match.mode, match: match.items[0] ?? null, events: events.items, message: match.message, warnings: [...(match.warnings ?? []), ...(events.warnings ?? [])] });
}
