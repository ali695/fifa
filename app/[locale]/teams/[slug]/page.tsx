import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { MatchCard } from "@/components/scoreboard/MatchCard";
import { JerseyGenerator } from "@/components/tools/JerseyGenerator";
import type { Locale } from "@/lib/locales";
import { articles, findTeam, matches, teams } from "@/lib/mockData";
import { pageMetadata } from "@/lib/seo";
import { ArticleCard } from "@/components/news/ArticleCard";

export function generateStaticParams() {
  return teams.map((team) => ({ slug: team.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const team = findTeam(slug);
  if (!team) return {};
  return pageMetadata(locale, `/teams/${slug}`, `${team.name} World Cup 2026 Team Hub`, `${team.name} fixtures, stories, fan tools and World Cup 2026 matchday profile.`);
}

export default async function TeamDetailPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const team = findTeam(slug);
  if (!team) notFound();
  const teamMatches = matches.filter((match) => match.home === team.name || match.away === team.name);
  return (
    <>
      <PageHero kicker={`${team.region} fan hub`} title={team.name}><p>{team.story} Create a team-inspired jersey, follow fixtures and read recent stories.</p></PageHero>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-2">{teamMatches.map((match) => <MatchCard key={match.id} match={match} locale={locale} />)}</div>
        <JerseyGenerator preselectedTeam={team.slug} />
        <div className="grid gap-4 lg:grid-cols-3">{articles.slice(0, 3).map((article) => <ArticleCard key={article.slug} article={article} locale={locale} />)}</div>
      </section>
    </>
  );
}
