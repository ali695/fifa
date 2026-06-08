import type { Metadata } from "next";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { LiveScoresBoard } from "@/components/scoreboard/LiveScoresBoard";
import { pageCopy } from "@/lib/content";
import { localeProfiles, type Locale } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/live-scores", `World Cup 2026 Live Scores for ${localeProfiles[locale].market}`, localeProfiles[locale].liveIntro);
}

export default async function LiveScoresPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <PageHero kicker={pageCopy.liveScores.kicker} title={pageCopy.liveScores.title}>
        <p>{localeProfiles[locale].liveIntro}</p>
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <LiveScoresBoard locale={locale} />
      </section>
      <SEOBlock title="Live scores built for matchday refreshes" body={pageCopy.liveScores.body} />
      <FAQ />
    </>
  );
}

function SEOBlock({ title, body }: { title: string; body: string }) {
  return <section className="bg-[#080B12] px-4 py-12"><div className="mx-auto max-w-7xl"><h2 className="text-3xl font-black text-white">{title}</h2><p className="mt-4 max-w-4xl text-[#D9DEE8]">{body}</p></div></section>;
}
