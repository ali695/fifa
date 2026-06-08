import type { Locale } from "@/lib/locales";
import { SportNewsCategory } from "@/components/news/SportNewsCategory";
export default async function BasketballNewsPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <SportNewsCategory locale={locale} sport="basketball" />; }
