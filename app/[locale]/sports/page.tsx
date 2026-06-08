import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { sportConfigs } from "@/lib/sports";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/sports", "All Sports Directory | Sports Pulse Arena", "Explore football, cricket, hockey, basketball, tennis, Formula 1, combat sports, rugby, American football, baseball and Olympics coverage.");
}

export default async function SportsDirectoryPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const sports = ["football", "cricket", "hockey", "basketball", "tennis", "formula-1", "boxing-ufc", "rugby", "american-football", "olympics"];
  return (
    <>
      <PageHero kicker="All Sports" title="Choose your global sports arena">
        <p>Every sport card links to live scores, news, tools and watchalong architecture. Production pages never invent fixtures or results.</p>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {sports.map((sport) => {
          const config = sportConfigs[sport];
          return (
            <Link key={sport} href={localizedPath(locale, config.path)} className="glass rounded-lg p-6 transition hover:-translate-y-1">
              <div className="h-2 w-24 rounded-full" style={{ background: config.accent }} />
              <h2 className="mt-5 text-2xl font-black text-white">{config.label}</h2>
              <p className="mt-3 text-sm leading-6 text-[#D9DEE8]">{config.intro}</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-[#8E96A8]">
                <span>Live scores</span><span>News</span><span>Tools</span><span>Watchalong</span>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
