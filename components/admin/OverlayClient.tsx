"use client";

import { useState } from "react";
import { GoalBurst } from "@/components/animations/GoalBurst";
import { mockFixtures } from "@/lib/sports/mockSportsData";
import type { Sport } from "@/lib/sports/types";

export function OverlayClient({ matchId = "mock-football-001", sport = "football" }: { matchId?: string; sport?: Sport | "global" }) {
  const match = mockFixtures.find((fixture) => fixture.id === matchId) ?? mockFixtures.find((fixture) => sport === "global" || fixture.sport === sport) ?? mockFixtures[0];
  const [goal, setGoal] = useState(false);
  const score = match.score?.summary ?? `${match.score?.home ?? "-"}-${match.score?.away ?? "-"}`;
  const eventLabel = sport === "cricket" ? "SIX!" : sport === "hockey" ? "GOAL!" : "GOOOOOAAAL!";

  return (
    <main className="overlay-transparent relative h-screen w-screen overflow-hidden p-8 text-white">
      <GoalBurst show={goal} team={match.homeTeam.name} score={score} />
      <button aria-label="Preview goal animation" onClick={() => { setGoal(true); setTimeout(() => setGoal(false), 6500); }} className="absolute right-6 top-6 z-10 rounded-full bg-[#32FF8F] px-4 py-2 text-sm font-black text-[#05070D]">Preview goal</button>
      <div className="absolute left-1/2 top-8 w-[1160px] -translate-x-1/2 rounded-lg border border-white/18 bg-[#05070D]/78 p-5 backdrop-blur-xl">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
            <p className="text-right text-4xl font-black">{match.homeTeam.name}</p>
          <div className="rounded-lg bg-white px-8 py-3 text-center text-[#05070D]"><p className="mono text-6xl font-black">{score}</p><p className="mono text-sm font-bold">{match.status}</p></div>
          <p className="text-left text-4xl font-black">{match.awayTeam.name}</p>
        </div>
      </div>
      <div className="absolute left-1/2 top-52 -translate-x-1/2 rounded-full bg-[#F5C542] px-8 py-4 text-3xl font-black text-[#05070D]">{eventLabel}</div>
      <div className="absolute bottom-20 left-1/2 w-[980px] -translate-x-1/2 rounded-full border border-[#32FF8F]/30 bg-[#05070D]/70 px-8 py-4 text-center text-2xl font-black text-[#32FF8F]">Subscribe for watchalong reactions - Sponsor box placeholder - No match footage</div>
    </main>
  );
}
