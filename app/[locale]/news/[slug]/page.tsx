import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/news/ArticleCard";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/lib/locales";
import { articles } from "@/lib/mockData";
import { articleSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return pageMetadata(locale, `/news/${slug}`, article.title, article.excerpt);
}

export default async function ArticlePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const related = articles.filter((item) => item.slug !== slug).slice(0, 3);
  return (
    <>
      <article className="stadium-bg border-b border-white/10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#F5C542]">{article.category}</p>
          <h1 className="mt-4 text-balance text-4xl font-black text-white sm:text-6xl">{article.title}</h1>
          <p className="mt-5 text-lg leading-8 text-[#D9DEE8]">{article.excerpt}</p>
          <p className="mt-4 mono text-sm text-[#8E96A8]">{article.author} • {article.date} • {article.readTime}</p>
        </div>
      </article>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[220px_1fr] lg:px-8">
        <aside className="glass h-fit rounded-lg p-5"><h2 className="font-black text-white">Table of contents</h2>{article.body.map((_, index) => <a key={index} href={`#section-${index}`} className="mt-3 block text-sm text-[#D9DEE8]">Section {index + 1}</a>)}</aside>
        <div className="prose prose-invert max-w-3xl prose-p:text-[#D9DEE8] prose-p:leading-8">
          {article.body.map((paragraph, index) => <p id={`section-${index}`} key={paragraph}>{paragraph}</p>)}
          <div className="not-prose mt-8 glass rounded-lg p-6"><h2 className="text-xl font-black text-white">Author</h2><p className="mt-2 text-[#D9DEE8]">{article.author} writes original fan-first sports stories for Sports Pulse Arena.</p></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8"><h2 className="text-3xl font-black text-white">Related articles</h2><div className="mt-5 grid gap-4 lg:grid-cols-3">{related.map((item) => <ArticleCard key={item.slug} article={item} locale={locale} />)}</div></section>
      <JsonLd data={articleSchema(locale, slug)} />
      <JsonLd data={breadcrumbSchema(locale, [{ name: "Home", path: "" }, { name: "News", path: "/news" }, { name: article.title, path: `/news/${slug}` }])} />
    </>
  );
}
