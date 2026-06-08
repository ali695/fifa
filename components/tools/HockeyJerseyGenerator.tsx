"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const styles = {
  Captain: "You settle the bench before the arena noise hits.",
  Enforcer: "You make every shift feel heavy.",
  Speedster: "You turn open ice into a warning.",
  Playmaker: "You find the pass before the lane exists.",
  Goalie: "You make pressure look personal.",
  "Clutch Scorer": "You arrive when the clock gets cruel.",
};

export function HockeyJerseyGenerator() {
  const [name, setName] = useState("PULSE");
  const [team, setTeam] = useState("Arena XI");
  const [number, setNumber] = useState(88);
  const [style, setStyle] = useState<keyof typeof styles>("Clutch Scorer");

  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <div className="glass rounded-lg p-6">
        <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Fan name<input className="Input" value={name} onChange={(event) => setName(event.target.value.toUpperCase())} /></label>
        <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Team/country<input className="Input" value={team} onChange={(event) => setTeam(event.target.value)} /></label>
        <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Number<input className="Input" type="number" value={number} onChange={(event) => setNumber(Number(event.target.value))} /></label>
        <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Style<select className="Input" value={style} onChange={(event) => setStyle(event.target.value as keyof typeof styles)}>{Object.keys(styles).map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <motion.div key={`${name}-${team}-${number}-${style}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-lg p-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#FF315A]">Your Sports Pulse hockey jersey - fan concept</p>
        <div className="mt-6 rounded-lg border border-white/15 bg-[#05070D] p-8 text-center">
          <p className="text-5xl font-black text-white">{name}</p>
          <p className="mono mt-2 text-8xl font-black text-[#FF315A]">{number}</p>
          <p className="mt-4 text-2xl font-black text-[#F5C542]">{style}</p>
          <p className="mt-3 text-[#D9DEE8]">{styles[style]}</p>
          <p className="mt-5 text-sm text-[#8E96A8]">{team} generic fan concept, not official jersey.</p>
        </div>
      </motion.div>
    </div>
  );
}
