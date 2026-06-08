import { PageHero } from "@/components/layout/PageHero";
import type { Locale } from "@/lib/locales";
import { articles } from "@/lib/mockData";
import { sportConfigs } from "@/lib/sports";
import { ArticleCard } from "./ArticleCard";

export function SportNewsCategory({ locale, sport }: { locale: Locale; sport: string }) {
  const config = sportConfigs[sport];
  return (
    <>
      <PageHero kicker={`${config.label} news`} title={`${config.label} Stories`}>
        <p>Original, editorial sports coverage with internal links to live scores, tools and watchalong pages. No scraped articles.</p>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 lg:grid-cols-3 lg:px-8">
        {articles.map((article, index) => <ArticleCard key={article.slug} article={article} locale={locale} featured={index === 0} />)}
      </section>
    </>
  );
}
