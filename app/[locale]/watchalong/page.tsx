import type { Metadata } from "next";
import Link from "next/link";
import { Bot, PlayCircle, Radio } from "lucide-react";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { MatchCard } from "@/components/scoreboard/MatchCard";
import { localizedPath, pageCopy } from "@/lib/content";
import { localeProfiles, type Locale } from "@/lib/locales";
import { matches } from "@/lib/mockData";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/watchalong", "World Cup Watchalong: Live Commentary and Fan Reactions", localeProfiles[locale].watchalongIntro);
}

export default async function WatchalongPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <PageHero kicker={pageCopy.watchalong.kicker} title={pageCopy.watchalong.title}>
        <p>{localeProfiles[locale].watchalongIntro}</p>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
        <div className="glass grid min-h-80 place-items-center rounded-lg p-8 text-center">
          <PlayCircle className="h-16 w-16 text-[#FF315A]" />
          <h2 className="mt-4 text-3xl font-black text-white">YouTube live placeholder</h2>
          <p className="mt-3 max-w-xl text-[#D9DEE8]">No match footage shown. Live commentary, reactions and score updates only.</p>
          <button className="mt-6 rounded-full bg-[#32FF8F] px-5 py-3 font-black text-[#05070D]">Subscribe on YouTube</button>
        </div>
        <div className="grid gap-4">
          <MatchCard match={matches[0]} locale={locale} />
          <div className="glass rounded-lg p-6">
            <Bot className="h-7 w-7 text-[#F5C542]" />
            <h2 className="mt-3 text-2xl font-black text-white">AI-powered match pulse</h2>
            <p className="mt-2 text-[#D9DEE8]">Live score reactions, fan-first commentary templates, TTS-ready queue architecture and manual host triggers.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#080B12] px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black text-white">Upcoming streams</h2>
          <div className="mt-5 grid gap-3 lg:grid-cols-3">{matches.slice(0, 3).map((match) => <div key={match.id} className="glass rounded-lg p-5"><Radio className="h-5 w-5 text-[#32FF8F]" /><p className="mt-3 font-black text-white">{match.home} vs {match.away}</p><p className="text-sm text-[#8E96A8]">{new Date(match.date).toLocaleString()}</p></div>)}</div>
          <Link href={localizedPath(locale, "/live-scores")} className="mt-6 inline-flex rounded-full border border-[#32FF8F]/40 px-5 py-3 font-black text-[#32FF8F]">Open live scoreboard</Link>
        </div>
      </section>
      <FAQ />
    </>
  );
}
