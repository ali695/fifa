import Link from "next/link";
import { CalendarDays, Newspaper, Radio, Trophy } from "lucide-react";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { sportConfigs } from "@/lib/sports";

export function GenericSportPage({ locale, sport }: { locale: Locale; sport: string }) {
  const config = sportConfigs[sport];
  return (
    <>
      <PageHero kicker={`${config.label} Arena`} title={config.headline}>
        <p>{config.intro} Provider integration is ready, and production pages show clean empty states until verified data is connected.</p>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {[
          ["Live scores", CalendarDays],
          ["News", Newspaper],
          ["Predictor", Trophy],
          ["Watchalong", Radio],
        ].map(([label, Icon]) => (
          <Link key={String(label)} href={localizedPath(locale, sport === "formula-1" ? "/sports" : `/${sport}`)} className="glass rounded-lg p-6 transition hover:-translate-y-1">
            <Icon className="h-7 w-7" style={{ color: config.accent }} />
            <h2 className="mt-4 text-xl font-black text-white">{String(label)}</h2>
            <p className="mt-2 text-sm text-[#D9DEE8]">No fake scores or results are shown until the proper provider is connected.</p>
          </Link>
        ))}
      </section>
      <FAQ />
    </>
  );
}
