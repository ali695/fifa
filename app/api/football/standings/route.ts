import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ mode: "empty", standings: [], message: "Football standings are not available yet from the configured provider." }); }
