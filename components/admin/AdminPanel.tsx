"use client";

import { useState } from "react";
import { audioArchitecture, generateCommentaryLine, type VoiceStyle } from "@/lib/commentaryEngine";
import { mockWarning } from "@/lib/sports/config";
import { mockFixtures } from "@/lib/sports/mockSportsData";
import type { Sport } from "@/lib/sports/types";

export function AdminPanel() {
  const [sport, setSport] = useState<Sport>("football");
  const fixtures = mockFixtures.filter((fixture) => fixture.sport === sport);
  const [matchId, setMatchId] = useState(mockFixtures[0].id);
  const [ticker, setTicker] = useState("Welcome to Sports Pulse Arena watchalong coverage.");
  const [voice, setVoice] = useState<VoiceStyle>("Stadium Hype");
  const match = mockFixtures.find((item) => item.id === matchId) ?? fixtures[0] ?? mockFixtures[0];
  const legacyMatch = { home: match.homeTeam.name, away: match.awayTeam.name, homeScore: match.score?.home ?? 0, awayScore: match.score?.away ?? 0, status: match.status, stage: match.competition, venue: match.venue?.name ?? "", date: match.kickoffUtc ?? "", id: match.id, hype: "Provider-ready sports commentary." };
  const line = generateCommentaryLine(legacyMatch, undefined, voice);

  return (
    <main className="min-h-screen bg-[#05070D] px-4 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-black uppercase tracking-[0.24em] text-[#32FF8F]">Admin Control Panel</p><h1 className="mt-2 text-4xl font-black">Overlay, assets and voice triggers</h1></div><span className="rounded-full border border-[#F5C542]/35 px-4 py-2 text-sm text-[#F5C542]">Password protection placeholder</span></div>
        <div className="mt-5 rounded-lg border border-[#F5C542]/35 bg-[#F5C542]/10 p-4 text-sm text-[#F8E2A0]">{mockWarning}</div>
        <div className="mt-8 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <section className="glass rounded-lg p-6">
            <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Sport selector<select className="Input" value={sport} onChange={(event) => { const next = event.target.value as Sport; setSport(next); setMatchId(mockFixtures.find((fixture) => fixture.sport === next)?.id ?? mockFixtures[0].id); }}><option value="football">Football</option><option value="cricket">Cricket</option><option value="hockey">Hockey</option></select></label>
            <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Active match<select className="Input" value={matchId} onChange={(event) => setMatchId(event.target.value)}>{fixtures.map((item) => <option key={item.id} value={item.id}>{item.homeTeam.name} vs {item.awayTeam.name}</option>)}</select></label>
            <label className="mt-4 grid gap-2 text-sm font-bold text-[#D9DEE8]">Active overlay<select className="Input"><option>/overlay/global</option><option>/overlay/football/[matchId]</option><option>/overlay/cricket/[matchId]</option><option>/overlay/hockey/[matchId]</option></select></label>
            <div className="mt-5 grid grid-cols-2 gap-3">{["Start auto updates", "Stop auto updates", "Manual score override", "Goal Home", "Goal Away", "Yellow Card", "Red Card", "Half-Time", "Full-Time", "Penalty", "Four", "Six", "Wicket", "Fifty", "Hundred", "Innings Break", "Hockey Goal", "Power Play", "Period Break", "Overtime", "Shootout", "Pause voice", "Clear audio queue"].map((item) => <button key={item} className="rounded-lg border border-white/12 bg-white/6 px-4 py-3 text-sm font-black hover:bg-white/10">{item}</button>)}</div>
          </section>
          <section className="glass rounded-lg p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Ticker text<input className="Input" value={ticker} onChange={(event) => setTicker(event.target.value)} /></label>
              <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Commentary frequency<select className="Input"><option>Quiet</option><option>Balanced</option><option>High Energy</option></select></label>
              <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Voice style<select className="Input" value={voice} onChange={(event) => setVoice(event.target.value as VoiceStyle)}><option>Deep English Host</option><option>Stadium Hype</option><option>Calm Analyst</option><option>Cricket Radio</option><option>Hockey Arena</option></select></label>
              <label className="grid gap-2 text-sm font-bold text-[#D9DEE8]">Custom commentary<textarea className="Input min-h-24" defaultValue={line} /></label>
            </div>
            <button className="mt-5 rounded-full bg-[#32FF8F] px-5 py-3 font-black text-[#05070D]">Trigger AI voice line</button>
            <p className="mt-5 rounded-lg bg-white/6 p-4 text-sm text-[#D9DEE8]">{ticker}</p>
          </section>
        </div>
        <section className="mt-5 glass rounded-lg p-6"><h2 className="text-2xl font-black">Asset rights manager</h2><div className="mt-4 grid gap-3 lg:grid-cols-4">{["Missing logo warning", "Missing flag warning", "Jersey unavailable warning", "Usage rights unknown warning", "API fixture missing warning", "Upload manual licensed logo", "Upload manual licensed jersey", "Verify asset rights", "Clear fake/demo assets", "Regenerate team card preview"].map((item) => <button key={item} className="rounded-lg border border-white/10 bg-white/6 p-3 text-sm font-black text-[#D9DEE8]">{item}</button>)}</div></section>
        <section className="mt-5 glass rounded-lg p-6"><h2 className="text-2xl font-black">AI commentary architecture</h2><div className="mt-4 grid gap-3 lg:grid-cols-5">{audioArchitecture.map((item) => <p key={item} className="rounded-lg border border-white/10 bg-white/6 p-3 text-sm text-[#D9DEE8]">{item}</p>)}</div></section>
      </div>
    </main>
  );
}
