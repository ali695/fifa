import type { Locale } from "@/lib/locales";
import { GenericSportPage } from "@/components/sports/GenericSportPage";
export default async function Formula1Page({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <GenericSportPage locale={locale} sport="formula-1" />; }
