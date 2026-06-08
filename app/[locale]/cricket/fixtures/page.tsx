import { LiveScoresCenter } from "@/components/sports/LiveScoresCenter";
import { PageHero } from "@/components/layout/PageHero";
import type { Locale } from "@/lib/locales";
import { getSportFixtures } from "@/lib/sports";
export default async function CricketFixturesPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; const data = await getSportFixtures("cricket"); return <><PageHero kicker="Cricket fixtures" title="Cricket matchday schedule"><p>International, T20, ODI, Test and league fixtures appear only from provider data or development mock mode.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><LiveScoresCenter locale={locale} initialFixtures={data.items} initialMode={data.mode} initialMessage={data.message} endpoint="/api/cricket/fixtures" initialSport="cricket" /></section></>; }
