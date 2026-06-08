import Link from "next/link";
import { Activity, Clock, MapPin } from "lucide-react";
import type { Locale } from "@/lib/locales";
import { localizedPath } from "@/lib/content";
import { sportConfigs } from "@/lib/sports";
import { formatKickoff } from "@/lib/sports/time";
import type { Fixture } from "@/lib/sports/types";
import { TeamIdentity } from "./TeamIdentity";

function matchPath(locale: Locale, fixture: Fixture) {
  if (fixture.sport === "football") return localizedPath(locale, `/football/matches/${fixture.id}`);
  if (fixture.sport === "cricket") return localizedPath(locale, `/cricket/matches/${fixture.id}`);
  if (fixture.sport === "hockey") return localizedPath(locale, `/hockey/matches/${fixture.id}`);
  return localizedPath(locale, "/live-scores");
}

export function SportsFixtureCard({ fixture, locale, compact = false }: { fixture: Fixture; locale: Locale; compact?: boolean }) {
  const sport = sportConfigs[fixture.sport];
  const isLive = ["Live", "First Half", "Second Half", "Extra Time"].includes(fixture.status);

  return (
    <Link href={matchPath(locale, fixture)} className={`glass group block rounded-lg p-5 transition hover:-translate-y-1 ${isLive ? "goal-pulse" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-black uppercase tracking-[0.16em]" style={{ color: sport?.accent ?? "#32FF8F", background: `${sport?.accent ?? "#32FF8F"}18` }}>
          <Activity className="h-3.5 w-3.5" /> {fixture.status}
        </span>
        <span className="mono text-xs text-[#8E96A8]">{fixture.competition}</span>
      </div>

      <div className="mt-5 grid gap-4">
        <div className="flex items-center justify-between gap-4">
          <TeamIdentity team={fixture.homeTeam} />
          <ScoreBlock fixture={fixture} />
          <TeamIdentity team={fixture.awayTeam} />
        </div>
        {fixture.cricket ? (
          <div className="rounded-lg border border-white/10 bg-white/6 p-4">
            <p className="mono text-xl font-black text-white">{fixture.cricket.homeScore} {fixture.cricket.overs ? `(${fixture.cricket.overs})` : ""}</p>
            <p className="mt-1 text-sm text-[#D9DEE8]">{fixture.cricket.innings} • RR {fixture.cricket.runRate} • RRR {fixture.cricket.requiredRunRate}</p>
          </div>
        ) : null}
      </div>

      {!compact ? (
        <div className="mt-5 flex flex-wrap gap-3 text-xs text-[#8E96A8]">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {formatKickoff(fixture.kickoffUtc, locale)}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {fixture.venue?.name ?? "Venue unavailable"}</span>
        </div>
      ) : null}
    </Link>
  );
}

function ScoreBlock({ fixture }: { fixture: Fixture }) {
  if (fixture.cricket?.homeScore || fixture.cricket?.awayScore) {
    return <p className="mono min-w-24 text-center text-2xl font-black text-white">{fixture.cricket.homeScore}</p>;
  }

  if (fixture.score && (fixture.score.home !== undefined || fixture.score.away !== undefined)) {
    return <p className="mono min-w-24 text-center text-4xl font-black text-white">{fixture.score.home ?? 0} - {fixture.score.away ?? 0}</p>;
  }

  return <p className="mono min-w-24 text-center text-sm font-black uppercase tracking-[0.16em] text-[#8E96A8]">No score</p>;
}
