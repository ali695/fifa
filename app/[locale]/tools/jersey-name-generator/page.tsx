import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { JerseyGenerator } from "@/components/tools/JerseyGenerator";
import type { Locale } from "@/lib/locales";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "/tools/jersey-name-generator", "Sports Fan Jersey Name Generator", "Create your Sports Pulse fan concept shirt with name, number, style, slogan and shareable fan identity.");
}

export default function JerseyPage() {
  return <><PageHero kicker="Viral fan tool" title="Fan Jersey Name Generator"><p>Enter your name, pick a team concept, choose a number and generate a shareable fan concept jersey identity without official crests or protected marks.</p></PageHero><section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><JerseyGenerator /></section></>;
}
