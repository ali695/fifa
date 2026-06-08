import type { Metadata } from "next";
import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { MatchCard } from "@/components/scoreboard/MatchCard";
import { localizedPath, pageCopy } from "@/lib/content";
import { type Locale } from "@/lib/locales";
import { matches } from "@/lib/mockData";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/fixtures", "World Cup 2026 Fixtures and Schedule", pageCopy.fixtures.body);
}

export default async function FixturesPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <PageHero kicker={pageCopy.fixtures.kicker} title={pageCopy.fixtures.title}>
        <p>{pageCopy.fixtures.body}</p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {["All", "Group Stage", "Knockouts", "United States", "England"].map((item) => <button key={item} className="rounded-full border border-white/12 px-4 py-2 text-sm font-bold text-[#D9DEE8]">{item}</button>)}
          <button className="inline-flex items-center gap-2 rounded-full bg-[#32FF8F] px-4 py-2 text-sm font-black text-[#05070D]"><CalendarPlus className="h-4 w-4" /> Add to calendar</button>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {matches.map((match) => <MatchCard key={match.id} match={match} locale={locale} />)}
        </div>
        <Link href={localizedPath(locale, "/live-scores")} className="mt-8 inline-flex rounded-full border border-[#32FF8F]/40 px-5 py-3 font-black text-[#32FF8F]">Open live match pulse</Link>
      </section>
    </>
  );
}
