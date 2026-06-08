import type { Locale } from "@/lib/locales";
import { SportHub } from "@/components/sports/SportHub";
export default async function CricketPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <SportHub locale={locale} sport="cricket" />; }
