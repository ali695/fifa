import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, HelpCircle, Mic2, Shirt, Sparkles, Target, Trophy } from "lucide-react";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/tools", "Sports Fan Tools: Jersey, Kit, Predictors, Posters and Trivia", "Viral, SEO-ready sports fan tools for football, cricket, hockey and global matchday sharing.");
}

export default async function ToolsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tools = [
    ["Fan Jersey Name Generator", "Create your Sports Pulse jersey identity with name, number, style and fan concept artwork.", "/tools/fan-jersey-name-generator", Shirt],
    ["Cricket Kit Name Generator", "Build a cricket role identity from opener to finisher with a generic kit card.", "/tools/cricket-kit-name-generator", Trophy],
    ["Hockey Jersey Name Generator", "Create a speedster, goalie or clutch scorer identity for hockey night.", "/tools/hockey-jersey-name-generator", Shirt],
    ["Match Predictor", "Turn your gut feeling into a shareable winner and score prediction.", "/tools/match-predictor", Target],
    ["Score Predictor", "Create a fan score prediction across multiple sports.", "/tools/score-predictor", Calculator],
    ["Group Table Calculator", "Provider-ready tournament table calculator without fake points.", "/tools/group-table-calculator", Calculator],
    ["Tournament Bracket Predictor", "Create bracket predictions once real fixtures are connected.", "/tools/tournament-bracket-predictor", Trophy],
    ["Fan Poster Generator", "Build a matchday poster card for social sharing.", "/tools/fan-poster-generator", Sparkles],
    ["Fan Chant Generator", "Generate original watchalong chant ideas.", "/tools/fan-chant-generator", Mic2],
    ["Sports Trivia Quiz", "CMS-ready quiz framework for original trivia.", "/tools/sports-trivia-quiz", HelpCircle],
  ] as const;

  return (
    <>
      <PageHero kicker="Viral tools hub" title="Tools for fans who feel every minute.">
        <p>Mobile-first, shareable and rights-safe fan tools. No official logos or jersey designs are used unless licensed assets are connected.</p>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {tools.map(([title, body, href, Icon]) => (
          <Link key={title} href={localizedPath(locale, href)} className="glass rounded-lg p-6 transition hover:-translate-y-1">
            <Icon className="h-8 w-8 text-[#32FF8F]" />
            <h2 className="mt-4 text-2xl font-black text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-[#D9DEE8]">{body}</p>
          </Link>
        ))}
      </section>
      <FAQ />
    </>
  );
}
