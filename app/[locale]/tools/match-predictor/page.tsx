import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MatchPredictor } from "@/components/tools/MatchPredictor";
import type { Locale } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/tools/match-predictor", "World Cup Match Predictor", "Predict World Cup scores, winners, first scorers and fan confidence.");
}

export default function PredictorPage() {
  return <><PageHero kicker="Prediction tool" title="Match Predictor"><p>Select a match, choose the winner, predict the score and generate a fan confidence card.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><MatchPredictor /></section></>;
}
