import { LiveScoresCenter } from "@/components/sports/LiveScoresCenter";
import { PageHero } from "@/components/layout/PageHero";
import type { Locale } from "@/lib/locales";
import { getSportFixtures } from "@/lib/sports";
export default async function CricketLiveScoresPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; const data = await getSportFixtures("cricket"); return <><PageHero kicker="Cricket live scores" title="Every Ball. Every Boundary. Every Wicket."><p>Cricket-specific scorecards for T20, ODI, Test and league formats with overs, wickets, run rate and innings status when real provider data exists.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><LiveScoresCenter locale={locale} initialFixtures={data.items} initialMode={data.mode} initialMessage={data.message} endpoint="/api/cricket/fixtures" initialSport="cricket" /></section></>; }
