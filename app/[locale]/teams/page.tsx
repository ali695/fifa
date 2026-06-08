import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath, pageCopy } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { teams } from "@/lib/mockData";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/teams", "World Cup 2026 Teams and Fan Hubs", pageCopy.teams.body);
}

export default async function TeamsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return (
    <>
      <PageHero kicker={pageCopy.teams.kicker} title={pageCopy.teams.title}><p>{pageCopy.teams.body}</p></PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <input aria-label="Search teams" className="Input mb-6 max-w-md" placeholder="Search and filter teams..." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {teams.map((team) => (
            <Link key={team.slug} href={localizedPath(locale, `/teams/${team.slug}`)} className="glass rounded-lg p-5 transition hover:-translate-y-1">
              <span className="block h-24 rounded-lg border border-white/12" style={{ background: `linear-gradient(135deg, ${team.colors[0]}, ${team.colors[1]})` }} />
              <h2 className="mt-4 text-2xl font-black text-white">{team.name}</h2>
              <p className="mono text-sm text-[#32FF8F]">{team.fanCount} fans</p>
              <p className="mt-3 text-sm text-[#D9DEE8]">{team.story}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
