import type { Locale } from "@/lib/locales";
import { SportHub } from "@/components/sports/SportHub";
export default async function FootballPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <SportHub locale={locale} sport="football" />; }
