import type { Metadata } from "next";
import Link from "next/link";
import { Bot, PlayCircle, Radio } from "lucide-react";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { EmptyState } from "@/components/sports/EmptyState";
import { SportsFixtureCard } from "@/components/sports/SportsFixtureCard";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { getLiveScores } from "@/lib/sports";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/watchalong", "Sports Watchalong: Live Commentary, Score Reactions and Fan Discussion", "Watchalong hub for football, cricket, hockey and global sports with no match footage or official broadcast audio.");
}

export default async function WatchalongPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const liveScores = await getLiveScores();

  return (
    <>
      <PageHero kicker="Watchalong" title="Live commentary, reactions and fan discussion only">
        <p>No match footage. No official broadcast audio. Live commentary, AI score reactions, scoreboard overlays and rights-safe fan conversation.</p>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <div className="glass grid min-h-80 place-items-center rounded-lg p-8 text-center">
          <PlayCircle className="h-16 w-16 text-[#FF315A]" />
          <h2 className="mt-4 text-3xl font-black text-white">YouTube live placeholder</h2>
          <p className="mt-3 max-w-xl text-[#D9DEE8]">Football, cricket and hockey watchalongs with commentary and score updates only.</p>
          <button className="mt-6 rounded-full bg-[#32FF8F] px-5 py-3 font-black text-[#05070D]">Subscribe for Live Watchalongs</button>
        </div>
        <div className="grid gap-4">
          {liveScores.items[0] ? <SportsFixtureCard fixture={liveScores.items[0]} locale={locale} /> : <EmptyState title="No scheduled watchalong fixtures" message="Upcoming watchalongs will appear when provider fixtures are connected." />}
          <div className="glass rounded-lg p-6">
            <Bot className="h-7 w-7 text-[#F5C542]" />
            <h2 className="mt-3 text-2xl font-black text-white">AI-powered sports host architecture</h2>
            <p className="mt-2 text-[#D9DEE8]">Template-first commentary for football goals, cricket boundaries and wickets, hockey goals and power plays, with TTS queue support.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#080B12] px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black text-white">Featured watchalong sports</h2>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">{["Football", "Cricket", "Hockey"].map((sport) => <div key={sport} className="glass rounded-lg p-5"><Radio className="h-5 w-5 text-[#32FF8F]" /><p className="mt-3 font-black text-white">{sport}</p><p className="text-sm text-[#8E96A8]">Live commentary, reactions and score overlays.</p></div>)}</div>
          <Link href={localizedPath(locale, "/live-scores")} className="mt-6 inline-flex rounded-full border border-[#32FF8F]/40 px-5 py-3 font-black text-[#32FF8F]">Open live scoreboard</Link>
        </div>
      </section>
      <FAQ />
    </>
  );
}
