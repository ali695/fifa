import type { Locale } from "@/lib/locales";
import { SportNewsCategory } from "@/components/news/SportNewsCategory";
export default async function CricketNewsPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <SportNewsCategory locale={locale} sport="cricket" />; }
