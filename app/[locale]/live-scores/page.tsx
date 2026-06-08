import type { Metadata } from "next";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { LiveScoresCenter } from "@/components/sports/LiveScoresCenter";
import type { Locale } from "@/lib/locales";
import { getLiveScores } from "@/lib/sports";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/live-scores", "Sports Pulse Arena Live Scores", "Global live scores across football, cricket, hockey, basketball, tennis and more with real-data provider architecture.");
}

export default async function GlobalLiveScoresPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const liveScores = await getLiveScores();

  return (
    <>
      <PageHero kicker="Global live center" title="Live scores across every arena">
        <p>All sports in one live center with provider-backed data, sport-specific statuses, manual refresh, auto-refresh for live games and clean empty states when no verified matches exist.</p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <LiveScoresCenter locale={locale} initialFixtures={liveScores.items} initialMode={liveScores.mode} initialMessage={liveScores.message} />
      </section>
      <FAQ />
    </>
  );
}
