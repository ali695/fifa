import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PosterGenerator } from "@/components/tools/PosterGenerator";
import type { Locale } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/tools/matchday-poster-generator", "World Cup Matchday Poster Generator", "Create a shareable matchday poster card for fan hype and social posts.");
}

export default function PosterPage() {
  return <><PageHero kicker="Poster generator" title="Fan Matchday Poster Generator"><p>Choose a fixture, fan name and mood to create a custom social poster preview.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><PosterGenerator /></section></>;
}
