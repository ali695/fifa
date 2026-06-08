import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { DataModeBanner } from "@/components/sports/DataModeBanner";
import { EmptyState } from "@/components/sports/EmptyState";
import { SportsFixtureCard } from "@/components/sports/SportsFixtureCard";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { getSportFixtures } from "@/lib/sports";
export default async function WorldCup2026Page({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; const data = await getSportFixtures("football"); return <><PageHero kicker="World Cup 2026 campaign" title="World Cup Arena, inside Sports Pulse Arena"><p>Follow the world&apos;s biggest football month with live scores, emotional stories, fan tools and watchalong energy. Independent fan coverage only, not official tournament branding.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><DataModeBanner mode={data.mode} warnings={data.warnings} />{data.items.length ? <div className="grid gap-4 lg:grid-cols-2">{data.items.map((fixture) => <SportsFixtureCard key={fixture.id} fixture={fixture} locale={locale} />)}</div> : <EmptyState title="World Cup fixture data unavailable" message="Real World Cup fixture data will appear when the configured football provider releases it. No demo match cards are shown in production." />}<div className="mt-8 flex flex-wrap gap-3"><Link href={localizedPath(locale, "/football/fixtures")} className="rounded-full bg-[#32FF8F] px-5 py-3 font-black text-[#05070D]">Open Fixtures</Link><Link href={localizedPath(locale, "/watchalong")} className="rounded-full border border-white/15 px-5 py-3 font-black text-white">Watchalong</Link></div></section></>; }
