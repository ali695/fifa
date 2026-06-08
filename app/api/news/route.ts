import { NextResponse } from "next/server";
import { articles } from "@/lib/mockData";
export async function GET() { return NextResponse.json({ articles, source: "cms-ready-original-editorial" }); }
