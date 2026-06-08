import { LiveScoresCenter } from "@/components/sports/LiveScoresCenter";
import { PageHero } from "@/components/layout/PageHero";
import type { Locale } from "@/lib/locales";
import { getSportFixtures } from "@/lib/sports";
export default async function HockeyLiveScoresPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; const data = await getSportFixtures("hockey"); return <><PageHero kicker="Hockey live scores" title="Speed, Ice, Turf and Last-Minute Drama."><p>Hockey scorecards support period, time remaining, power play, penalty and final/OT/SO states when provider data is available.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><LiveScoresCenter locale={locale} initialFixtures={data.items} initialMode={data.mode} initialMessage={data.message} endpoint="/api/hockey/fixtures" initialSport="hockey" /></section></>; }
