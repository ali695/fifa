import Link from "next/link";
import { Newspaper, Radio, Shield, Trophy } from "lucide-react";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { getSportFixtures, sportConfigs } from "@/lib/sports";
import type { Sport } from "@/lib/sports/types";
import { DataModeBanner } from "./DataModeBanner";
import { EmptyState } from "./EmptyState";
import { SportsFixtureCard } from "./SportsFixtureCard";

export async function SportHub({ locale, sport }: { locale: Locale; sport: Sport }) {
  const config = sportConfigs[sport];
  const fixtures = await getSportFixtures(sport);

  return (
    <>
      <PageHero kicker={`${config.label} Arena`} title={config.headline}>
        <p>{config.intro}</p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DataModeBanner mode={fixtures.mode} warnings={fixtures.warnings} />
        <div className="grid gap-4 lg:grid-cols-2">
          {fixtures.items.length ? fixtures.items.map((fixture) => <SportsFixtureCard key={fixture.id} fixture={fixture} locale={locale} />) : <EmptyState message={fixtures.message} />}
        </div>
      </section>
      <section className="bg-[#080B12] py-12">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            ["Live Scores", `${config.path}/live-scores`, Trophy],
            ["Fixtures", `${config.path}/fixtures`, Shield],
            ["Teams", `${config.path}/teams`, Radio],
            [`${config.label} News`, `/news/${sport}`, Newspaper],
          ].map(([label, href, Icon]) => (
            <Link key={String(label)} href={localizedPath(locale, String(href))} className="glass rounded-lg p-6 transition hover:-translate-y-1">
              <Icon className="h-7 w-7" style={{ color: config.accent }} />
              <h2 className="mt-4 text-xl font-black text-white">{String(label)}</h2>
              <p className="mt-2 text-sm text-[#D9DEE8]">Provider-ready data, original stories and fan-first matchday links.</p>
            </Link>
          ))}
        </div>
      </section>
      <FAQ />
    </>
  );
}
