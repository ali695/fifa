import { SportMatchCenter } from "@/components/sports/SportMatchCenter";
import type { Locale } from "@/lib/locales";
export default async function FootballMatchPage({ params }: { params: Promise<{ locale: Locale; matchId: string }> }) { const { locale, matchId } = await params; return <SportMatchCenter locale={locale} sport="football" matchId={matchId} />; }
