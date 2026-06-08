"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { matches } from "@/lib/mockData";

export function MatchPredictor() {
  const options = useMemo(() => matches.length ? matches : [{ id: "manual", home: "Team A", away: "Team B" }], []);
  const [matchId, setMatchId] = useState(options[0].id);
  const [winner, setWinner] = useState(options[0].home);
  const [score, setScore] = useState("2-1");
  const [scorer, setScorer] = useState("First big-game forward");
  const [confidence, setConfidence] = useState(72);
  const match = useMemo(() => options.find((item) => item.id === matchId) ?? options[0], [matchId, options]);

  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <div className="glass rounded-lg p-6">
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Select match<select className="Input" value={matchId} onChange={(event) => setMatchId(event.target.value)}>{options.map((item) => <option key={item.id} value={item.id}>{item.home} vs {item.away}</option>)}</select></label>
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Winner<select className="Input" value={winner} onChange={(event) => setWinner(event.target.value)}><option>{match.home}</option><option>{match.away}</option><option>Draw</option></select></label>
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Score prediction<input className="Input" value={score} onChange={(event) => setScore(event.target.value)} /></label>
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">First scorer<input className="Input" value={scorer} onChange={(event) => setScorer(event.target.value)} /></label>
          <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Confidence: {confidence}%<input type="range" min={1} max={100} value={confidence} onChange={(event) => setConfidence(Number(event.target.value))} /></label>
        </div>
      </div>
      <motion.div key={`${matchId}-${winner}-${score}-${confidence}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-lg p-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#F5C542]">Prediction Card</p>
        <h2 className="mt-4 text-4xl font-black text-white">{match.home} vs {match.away}</h2>
        <p className="mono mt-5 text-6xl font-black text-[#32FF8F]">{score}</p>
        <p className="mt-4 text-xl font-black text-white">{winner} to own the night</p>
        <p className="mt-2 text-[#D9DEE8]">First scorer: {scorer}</p>
        <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10"><span className="block h-full bg-[#FF315A]" style={{ width: `${confidence}%` }} /></div>
        <p className="mt-3 text-sm text-[#8E96A8]">Fan confidence rating: {confidence}%. Poll comparison placeholder: 54% of fans lean home win.</p>
      </motion.div>
    </div>
  );
}
