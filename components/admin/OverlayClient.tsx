"use client";

import { useState } from "react";
import { GoalBurst } from "@/components/animations/GoalBurst";
import { findMatch } from "@/lib/mockData";

export function OverlayClient({ matchId = "usa-eng-2026" }: { matchId?: string }) {
  const match = findMatch(matchId);
  const [goal, setGoal] = useState(false);

  return (
    <main className="overlay-transparent relative h-screen w-screen overflow-hidden p-8 text-white">
      <GoalBurst show={goal} team={match.home} score={`${match.homeScore}-${match.awayScore}`} />
      <button aria-label="Preview goal animation" onClick={() => { setGoal(true); setTimeout(() => setGoal(false), 6500); }} className="absolute right-6 top-6 z-10 rounded-full bg-[#32FF8F] px-4 py-2 text-sm font-black text-[#05070D]">Preview goal</button>
      <div className="absolute left-1/2 top-8 w-[1160px] -translate-x-1/2 rounded-lg border border-white/18 bg-[#05070D]/78 p-5 backdrop-blur-xl">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
          <p className="text-right text-4xl font-black">{match.home}</p>
          <div className="rounded-lg bg-white px-8 py-3 text-center text-[#05070D]"><p className="mono text-6xl font-black">{match.homeScore} - {match.awayScore}</p><p className="mono text-sm font-bold">{match.status} {match.minute ? `${match.minute}'` : ""}</p></div>
          <p className="text-left text-4xl font-black">{match.away}</p>
        </div>
      </div>
      <div className="absolute bottom-20 left-1/2 w-[980px] -translate-x-1/2 rounded-full border border-[#32FF8F]/30 bg-[#05070D]/70 px-8 py-4 text-center text-2xl font-black text-[#32FF8F]">Subscribe for watchalong reactions • Sponsor box placeholder • No match footage</div>
    </main>
  );
}
