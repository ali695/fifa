"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const roles = {
  Opener: "You take the first ball and set the whole mood.",
  Finisher: "You finish games when the pressure is loud.",
  Captain: "You read the field before the over begins.",
  "Fast Bowler": "You make the pitch feel shorter than it is.",
  Spinner: "You turn silence into panic.",
  "All-Rounder": "You give the team options when the match bends.",
  Keeper: "You see every edge before the crowd hears it.",
};

export function CricketKitGenerator() {
  const [name, setName] = useState("ALI");
  const [team, setTeam] = useState("Fan XI");
  const [number, setNumber] = useState(7);
  const [role, setRole] = useState<keyof typeof roles>("Finisher");

  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <div className="glass rounded-lg p-6">
        <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Fan name<input className="Input" value={name} onChange={(event) => setName(event.target.value.toUpperCase())} /></label>
        <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Country/team<input className="Input" value={team} onChange={(event) => setTeam(event.target.value)} /></label>
        <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Number<input className="Input" type="number" value={number} onChange={(event) => setNumber(Number(event.target.value))} /></label>
        <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Role<select className="Input" value={role} onChange={(event) => setRole(event.target.value as keyof typeof roles)}>{Object.keys(roles).map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>
      <motion.div key={`${name}-${team}-${number}-${role}`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-lg p-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-[#00D4FF]">Your Sports Pulse cricket kit - fan concept</p>
        <div className="mt-6 rounded-lg border border-white/15 bg-[#05070D] p-8 text-center">
          <p className="text-5xl font-black text-white">{name}</p>
          <p className="mono mt-2 text-8xl font-black text-[#00D4FF]">{number}</p>
          <p className="mt-4 text-2xl font-black text-[#F5C542]">{role}</p>
          <p className="mt-3 text-[#D9DEE8]">{roles[role]}</p>
          <p className="mt-5 text-sm text-[#8E96A8]">{team} generic fan concept, not official kit.</p>
        </div>
      </motion.div>
    </div>
  );
}
