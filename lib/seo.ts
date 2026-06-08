import type { Metadata } from "next";
import { articles } from "./mockData";
import { localeProfiles, locales, type Locale } from "./locales";

const baseUrl = "https://sportspulsearena.example.com";

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const languages = Object.fromEntries([
    ...locales.map((item) => [item, `/${item}${path}`]),
    ["x-default", `/en-us${path}`],
  ]);

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages,
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${path}`,
      siteName: "Sports Pulse Arena",
      type: "website",
      locale: locale.replace("-", "_"),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function articleSchema(locale: Locale, slug: string) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    author: { "@type": "Person", name: article.author },
    datePublished: article.date,
    mainEntityOfPage: `${baseUrl}/${locale}/news/${slug}`,
    publisher: { "@type": "Organization", name: "Sports Pulse Arena" },
  };
}

export function organizationSchema(locale: Locale) {
  const profile = localeProfiles[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Sports Pulse Arena",
    url: `${baseUrl}/${locale}`,
    slogan: "Live scores, matchday stories, fan tools and global sports energy in every language.",
    description: profile.seo.homeDescription,
    sameAs: ["https://www.youtube.com/", "https://x.com/"],
  };
}

export function breadcrumbSchema(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}/${locale}${item.path}`,
    })),
  };
}
