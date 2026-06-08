import type { Metadata } from "next";
import { ArticleCard } from "@/components/news/ArticleCard";
import { FAQ } from "@/components/layout/FAQ";
import { PageHero } from "@/components/layout/PageHero";
import { localizedPath, pageCopy } from "@/lib/content";
import { localeProfiles, type Locale } from "@/lib/locales";
import { articles } from "@/lib/mockData";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/news", "World Cup 2026 News, Stories and Fan Culture", pageCopy.news.body);
}

export default async function NewsPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const categories = localeProfiles[locale].categories;
  return (
    <>
      <PageHero kicker={pageCopy.news.kicker} title={pageCopy.news.title}><p>{pageCopy.news.body}</p></PageHero>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">{categories.map((category) => <Link key={category} href={localizedPath(locale, `/news?category=${encodeURIComponent(category)}`)} className="rounded-full border border-white/12 px-4 py-2 text-sm font-bold text-[#D9DEE8]">{category}</Link>)}</div>
        <input aria-label="Search stories" className="Input mb-6 max-w-md" placeholder="Search original stories..." />
        <div className="grid gap-4 lg:grid-cols-3">{articles.map((article, index) => <ArticleCard key={article.slug} article={article} locale={locale} featured={index === 0} />)}</div>
        <div className="mt-8 glass rounded-lg p-6"><h2 className="text-2xl font-black text-white">Newsletter CTA</h2><p className="mt-2 text-[#D9DEE8]">Get previews, predictions, viral fan tools and the biggest matchday stories before kickoff.</p></div>
      </section>
      <FAQ />
    </>
  );
}
