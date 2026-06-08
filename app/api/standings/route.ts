import { NextResponse } from "next/server";

export const revalidate = 300;

export async function GET() {
  return NextResponse.json({ mode: "empty", standings: [], message: "Standings are not available yet from the configured provider." });
}
