import { LiveScoresCenter } from "@/components/sports/LiveScoresCenter";
import { PageHero } from "@/components/layout/PageHero";
import type { Locale } from "@/lib/locales";
import { getSportFixtures } from "@/lib/sports";
export default async function FootballFixturesPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; const data = await getSportFixtures("football"); return <><PageHero kicker="Football fixtures" title="Verified football fixture center"><p>Home team, away team, kickoff UTC, localized time, venue, stage and status all come from the data provider or a clean empty state.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><LiveScoresCenter locale={locale} initialFixtures={data.items} initialMode={data.mode} initialMessage={data.message} endpoint="/api/football/fixtures" initialSport="football" /></section></>; }
