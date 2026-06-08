"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Download, Share2 } from "lucide-react";
import { teams } from "@/lib/mockData";

const fallbackTeams = [
  { slug: "fan-xi", name: "Fan XI", colors: ["#32FF8F", "#2F80FF"] as [string, string] },
  { slug: "arena-club", name: "Arena Club", colors: ["#F5C542", "#FF315A"] as [string, string] },
];

const styles = {
  Captain: "You lift the room before the first whistle.",
  Striker: "You smell the chance before the keeper moves.",
  Playmaker: "You see the pass before the world sees the goal.",
  Legend: "Big moments seem to find your name.",
  Underdog: "You make belief louder than the odds.",
  Superfan: "Your voice travels even when the match goes quiet.",
};

export function JerseyGenerator({ preselectedTeam }: { preselectedTeam?: string }) {
  const [name, setName] = useState("ALI");
  const options = teams.length ? teams : fallbackTeams;
  const [teamSlug, setTeamSlug] = useState(preselectedTeam ?? options[0].slug);
  const [number, setNumber] = useState(10);
  const [style, setStyle] = useState<keyof typeof styles>("Playmaker");
  const [slogan, setSlogan] = useState("One match can change everything.");

  const team = useMemo(() => options.find((item) => item.slug === teamSlug) ?? options[0], [options, teamSlug]);

  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <div className="glass rounded-lg p-6">
        <div className="grid gap-4">
          <Field label="Fan name"><input value={name} onChange={(event) => setName(event.target.value.toUpperCase().slice(0, 14))} className="Input" /></Field>
          <Field label="Favorite team/country">
            <select value={teamSlug} onChange={(event) => setTeamSlug(event.target.value)} className="Input">
              {options.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </Field>
          <Field label="Jersey number"><input type="number" min={0} max={99} value={number} onChange={(event) => setNumber(Number(event.target.value))} className="Input" /></Field>
          <Field label="Style">
            <select value={style} onChange={(event) => setStyle(event.target.value as keyof typeof styles)} className="Input">
              {Object.keys(styles).map((item) => <option key={item}>{item}</option>)}
            </select>
          </Field>
          <Field label="Optional slogan"><input value={slogan} onChange={(event) => setSlogan(event.target.value)} className="Input" /></Field>
        </div>
      </div>

      <motion.div key={`${name}-${teamSlug}-${number}-${style}`} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="glass overflow-hidden rounded-lg">
        <div className="p-6" style={{ background: `radial-gradient(circle at 50% 0%, ${team.colors[0]}55, transparent 36%), linear-gradient(135deg, ${team.colors[0]}33, ${team.colors[1]}33)` }}>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#32FF8F]">Your Sports Pulse Jersey - fan concept</p>
          <div className="mx-auto mt-6 max-w-md rounded-t-[48px] border border-white/20 bg-[#05070D]/76 p-10 text-center shadow-2xl">
            <div className="mx-auto h-9 w-24 rounded-b-full border-x border-b border-white/20" />
            <p className="mt-8 text-5xl font-black tracking-wide text-white">{name || "FAN"}</p>
            <p className="mono mt-2 text-8xl font-black text-[#F5C542]">{number || 0}</p>
            <p className="mt-4 text-xl font-black text-[#32FF8F]">{style} Energy</p>
            <p className="mt-3 text-[#D9DEE8]">{styles[style]}</p>
            <p className="mt-5 text-sm italic text-white/80">“{slogan}”</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#32FF8F] px-5 py-3 font-black text-[#05070D]"><Share2 className="h-4 w-4" /> Share your jersey with friends</button>
            <button className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-black text-white"><Download className="h-4 w-4" /> Download card</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">{label}{children}</label>;
}
