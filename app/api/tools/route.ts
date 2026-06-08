import { NextResponse } from "next/server";
export async function GET() { return NextResponse.json({ tools: ["fan-jersey-name-generator", "cricket-kit-name-generator", "hockey-jersey-name-generator", "match-predictor", "score-predictor", "group-table-calculator", "tournament-bracket-predictor", "fan-poster-generator", "fan-chant-generator", "sports-trivia-quiz"] }); }
