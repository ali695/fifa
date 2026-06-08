import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ mode: "empty", scorecard: null, message: "Cricket scorecard data is not available yet from the configured provider." }); }
