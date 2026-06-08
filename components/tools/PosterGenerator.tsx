"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { matches } from "@/lib/mockData";

const moods = ["Battle", "Revenge", "Glory", "Underdog", "Final Night"];

export function PosterGenerator() {
  const options = useMemo(() => matches.length ? matches : [{ id: "manual", home: "Team A", away: "Team B", venue: "Venue from provider" }], []);
  const [matchId, setMatchId] = useState(options[0].id);
  const [fanName, setFanName] = useState("THE PULSE CREW");
  const [mood, setMood] = useState("Glory");
  const match = useMemo(() => options.find((item) => item.id === matchId) ?? options[0], [matchId, options]);

  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <div className="glass rounded-lg p-6">
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Match<select className="Input" value={matchId} onChange={(event) => setMatchId(event.target.value)}>{options.map((item) => <option key={item.id} value={item.id}>{item.home} vs {item.away}</option>)}</select></label>
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Fan name<input className="Input" value={fanName} onChange={(event) => setFanName(event.target.value.toUpperCase())} /></label>
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Match mood<select className="Input" value={mood} onChange={(event) => setMood(event.target.value)}>{moods.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </div>
      <motion.div key={`${matchId}-${fanName}-${mood}`} initial={{ opacity: 0, rotate: -1 }} animate={{ opacity: 1, rotate: 0 }} className="glass rounded-lg p-6">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/15 bg-[#05070D] p-8">
          <div className="absolute inset-0 pitch-lines opacity-30" />
          <div className="absolute -left-16 top-10 h-48 w-48 rounded-full bg-[#32FF8F]/20 blur-3xl" />
          <div className="absolute -right-16 bottom-10 h-48 w-48 rounded-full bg-[#FF315A]/20 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between">
            <p className="mono text-sm font-black uppercase tracking-[0.28em] text-[#F5C542]">{mood}</p>
            <div>
              <h2 className="text-5xl font-black leading-none text-white">{match.home}<br />vs<br />{match.away}</h2>
              <p className="mt-5 text-lg font-bold text-[#D9DEE8]">{match.venue}</p>
            </div>
            <p className="text-2xl font-black text-[#32FF8F]">{fanName}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-[#D9DEE8]">Share text: {fanName} is ready for {match.home} vs {match.away}. {mood} night. No quiet seats.</p>
        <button className="focus-ring mt-4 rounded-full bg-[#32FF8F] px-5 py-3 font-black text-[#05070D]">Download image placeholder</button>
      </motion.div>
    </div>
  );
}
