import type { Locale } from "@/lib/locales";
import { GenericSportPage } from "@/components/sports/GenericSportPage";
export default async function BoxingUfcPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <GenericSportPage locale={locale} sport="boxing-ufc" />; }
