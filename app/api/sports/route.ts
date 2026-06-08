import { NextResponse } from "next/server";
import { sportConfigs } from "@/lib/sports";

export async function GET() {
  return NextResponse.json({ sports: sportConfigs });
}
