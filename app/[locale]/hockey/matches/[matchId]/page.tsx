import { SportMatchCenter } from "@/components/sports/SportMatchCenter";
import type { Locale } from "@/lib/locales";
export default async function HockeyMatchPage({ params }: { params: Promise<{ locale: Locale; matchId: string }> }) { const { locale, matchId } = await params; return <SportMatchCenter locale={locale} sport="hockey" matchId={matchId} />; }
