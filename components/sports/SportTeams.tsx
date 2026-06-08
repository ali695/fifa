import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { getSportTeams, sportConfigs } from "@/lib/sports";
import { formatKickoff } from "@/lib/sports/time";
import type { Sport } from "@/lib/sports/types";
import { DataModeBanner } from "./DataModeBanner";
import { EmptyState } from "./EmptyState";
import { TeamIdentity } from "./TeamIdentity";

export async function SportTeams({ locale, sport }: { locale: Locale; sport: Sport }) {
  const config = sportConfigs[sport];
  const teams = await getSportTeams(sport);

  return (
    <>
      <PageHero kicker={`${config.label} teams`} title={`${config.label} Team Cards`}>
        <p>Team cards use verified provider assets or clearly labeled fan concept assets in mock mode. Production never shows fake fan counts or unverified badges.</p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DataModeBanner mode={teams.mode} warnings={teams.warnings} />
        {teams.items.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teams.items.map((team) => (
              <Link key={team.id} href={localizedPath(locale, `/${sport}/teams/${team.slug}`)} className="glass group rounded-lg p-6 transition hover:-translate-y-1">
                <TeamIdentity team={team} size="lg" />
                <p className="mt-5 text-sm leading-6 text-[#D9DEE8]">{team.editorialLine}</p>
                <div className="mt-5 rounded-lg border border-white/10 bg-white/6 p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#8E96A8]">Next match</p>
                  <p className="mt-2 text-sm text-[#D9DEE8]">{formatKickoff(undefined, locale)}</p>
                </div>
                <span className="mt-5 inline-flex rounded-full bg-[#32FF8F] px-4 py-2 text-sm font-black text-[#05070D]">View Team</span>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState title="Team data is being verified" message={teams.message} />
        )}
      </section>
    </>
  );
}
