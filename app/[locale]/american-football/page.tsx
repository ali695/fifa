import type { Locale } from "@/lib/locales";
import { GenericSportPage } from "@/components/sports/GenericSportPage";
export default async function AmericanFootballPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <GenericSportPage locale={locale} sport="american-football" />; }
