import type { Metadata } from "next";
import { Share2 } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import type { Locale } from "@/lib/locales";
import { findMatch, matches } from "@/lib/mockData";
import { buildTimeline } from "@/lib/matchEngine";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return matches.map((match) => ({ matchId: match.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; matchId: string }> }): Promise<Metadata> {
  const { locale, matchId } = await params;
  const match = findMatch(matchId);
  return pageMetadata(locale, `/matches/${matchId}`, `${match.home} vs ${match.away} Match Center`, `${match.home} vs ${match.away} live score, timeline, stats, predictions and watchalong hub.`);
}

export default async function MatchCenterPage({ params }: { params: Promise<{ locale: Locale; matchId: string }> }) {
  const { locale, matchId } = await params;
  const match = findMatch(matchId);
  const timeline = buildTimeline(match);
  const tabs = ["Overview", "Timeline", "Lineups", "Stats", "Fan Poll", "Predictions", "Watchalong"];
  return (
    <>
      <PageHero kicker={`${match.stage} Match Center`} title={`${match.home} vs ${match.away}`}>
        <div className="grid gap-4 sm:grid-cols-3">
          <div><p className="mono text-6xl font-black text-[#32FF8F]">{match.homeScore} - {match.awayScore}</p><p className="text-sm text-[#8E96A8]">{match.status} {match.minute ? `${match.minute} min` : ""}</p></div>
          <div><p className="font-black text-white">{match.venue}</p><p className="text-sm text-[#D9DEE8]">{new Date(match.date).toLocaleString()}</p></div>
          <button className="inline-flex h-fit items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-3 text-sm font-black text-white"><Share2 className="h-4 w-4" /> Share match</button>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mobile-scroll flex gap-2 overflow-x-auto">{tabs.map((tab) => <button key={tab} className="shrink-0 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-sm font-bold text-[#D9DEE8] first:bg-[#32FF8F] first:text-[#05070D]">{tab}</button>)}</div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_.7fr]">
          <div className="glass rounded-lg p-6">
            <h2 className="text-2xl font-black text-white">Timeline</h2>
            <div className="mt-5 grid gap-3">
              {timeline.map((event) => (
                <div key={event.id} className={`rounded-lg border p-4 ${event.type === "goal" ? "goal-pulse border-[#32FF8F]/40 bg-[#32FF8F]/10" : "border-white/10 bg-white/6"}`}>
                  <p className="mono text-sm text-[#F5C542]">{event.minute} min - {event.team}</p>
                  <p className="mt-1 font-bold text-white">{event.text}</p>
                </div>
              ))}
            </div>
          </div>
          <aside className="grid gap-4">
            {["Possession", "Shots", "Fan poll"].map((label, index) => <div key={label} className="glass rounded-lg p-5"><p className="text-sm uppercase tracking-[0.16em] text-[#8E96A8]">{label}</p><p className="mono mt-2 text-3xl font-black text-white">{["52% - 48%", "11 - 8", "54% home"][index]}</p></div>)}
          </aside>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(locale, [{ name: "Home", path: "" }, { name: "Matches", path: "/live-scores" }, { name: `${match.home} vs ${match.away}`, path: `/matches/${match.id}` }])} />
    </>
  );
}
