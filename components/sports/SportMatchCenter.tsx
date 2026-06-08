import { Share2 } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import type { Locale } from "@/lib/locales";
import { getSportEvents, getSportMatch, sportConfigs } from "@/lib/sports";
import { formatKickoff } from "@/lib/sports/time";
import type { Sport } from "@/lib/sports/types";
import { DataModeBanner } from "./DataModeBanner";
import { EmptyState } from "./EmptyState";
import { TeamIdentity } from "./TeamIdentity";

export async function SportMatchCenter({ locale, sport, matchId }: { locale: Locale; sport: Sport; matchId: string }) {
  const config = sportConfigs[sport];
  const matchResult = await getSportMatch(sport, matchId);
  const match = matchResult.items[0];
  const events = await getSportEvents(sport, matchId);

  if (!match) {
    return (
      <>
        <PageHero kicker={`${config.label} match center`} title="Match data unavailable">
          <p>{matchResult.message ?? "Fixture data is not available yet from the data provider."}</p>
        </PageHero>
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><EmptyState message={matchResult.message} /></section>
      </>
    );
  }

  return (
    <>
      <PageHero kicker={`${config.label} match center`} title={`${match.homeTeam.name} vs ${match.awayTeam.name}`}>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-3"><TeamIdentity team={match.homeTeam} /><TeamIdentity team={match.awayTeam} /></div>
          <div><p className="mono text-5xl font-black text-[#32FF8F]">{match.score?.summary ?? `${match.score?.home ?? "-"} - ${match.score?.away ?? "-"}`}</p><p className="mt-2 text-sm text-[#8E96A8]">{match.status}</p></div>
          <button className="inline-flex h-fit items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-black text-white"><Share2 className="h-4 w-4" /> Share match</button>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DataModeBanner mode={matchResult.mode} warnings={matchResult.warnings} />
        <div className="grid gap-6 lg:grid-cols-[1fr_.7fr]">
          <div className="glass rounded-lg p-6">
            <h2 className="text-2xl font-black text-white">Timeline and events</h2>
            {events.items.length ? (
              <div className="mt-5 grid gap-3">{events.items.map((event) => <div key={event.id} className="rounded-lg border border-white/10 bg-white/6 p-4"><p className="mono text-sm text-[#F5C542]">{event.minute ? `${event.minute} min` : event.over ?? event.type}</p><p className="mt-1 font-bold text-white">{event.text}</p></div>)}</div>
            ) : (
              <EmptyState title="Timeline not released yet" message={events.message} />
            )}
          </div>
          <aside className="grid gap-4">
            <div className="glass rounded-lg p-5"><p className="text-xs uppercase tracking-[0.16em] text-[#8E96A8]">Kickoff</p><p className="mt-2 font-black text-white">{formatKickoff(match.kickoffUtc, locale)}</p></div>
            <div className="glass rounded-lg p-5"><p className="text-xs uppercase tracking-[0.16em] text-[#8E96A8]">Venue</p><p className="mt-2 font-black text-white">{match.venue?.name ?? "Venue unavailable"}</p></div>
            <div className="glass rounded-lg p-5"><p className="text-xs uppercase tracking-[0.16em] text-[#8E96A8]">Lineups and stats</p><p className="mt-2 text-sm text-[#D9DEE8]">Lineups and match statistics will appear when the data provider releases them.</p></div>
          </aside>
        </div>
      </section>
    </>
  );
}
