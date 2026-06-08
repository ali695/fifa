import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, Mic2, Shirt, Sparkles, Target, Trophy } from "lucide-react";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath, pageCopy } from "@/lib/content";
import { localeProfiles, type Locale } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/tools", "World Cup Fan Tools: Jersey Generator, Predictor and Posters", localeProfiles[locale].toolsIntro);
}

export default async function ToolsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const tools = [
    ["Fan Jersey Name Generator", "Create your World Cup shirt identity with name, number and style.", "/tools/jersey-name-generator", Shirt],
    ["Match Predictor", "Turn your gut feeling into a shareable score prediction.", "/tools/match-predictor", Target],
    ["Matchday Poster Generator", "Build a social card for the fixture mood.", "/tools/matchday-poster-generator", Sparkles],
    ["Penalty Shootout Simulator", "Optional roadmap tool for sudden-death chaos.", "#", Trophy],
    ["Group Table Calculator", "Optional roadmap tool for final-round maths.", "#", Calculator],
    ["Fan Chant Generator", "Optional roadmap tool for matchday voice lines.", "#", Mic2],
  ] as const;
  return (
    <>
      <PageHero kicker={pageCopy.tools.kicker} title={pageCopy.tools.title}><p>{localeProfiles[locale].toolsIntro} SEO themes: World Cup jersey name generator, football shirt name generator, fan jersey maker, create your World Cup shirt, football name and number generator.</p></PageHero>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        {tools.map(([title, body, href, Icon]) => <Link key={title} href={href === "#" ? localizedPath(locale, "/tools") : localizedPath(locale, href)} className="glass rounded-lg p-6 transition hover:-translate-y-1"><Icon className="h-8 w-8 text-[#32FF8F]" /><h2 className="mt-4 text-2xl font-black text-white">{title}</h2><p className="mt-3 text-sm leading-6 text-[#D9DEE8]">{body}</p></Link>)}
      </section>
      <FAQ />
    </>
  );
}
