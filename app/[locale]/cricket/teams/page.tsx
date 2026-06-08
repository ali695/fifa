import type { Locale } from "@/lib/locales";
import { SportTeams } from "@/components/sports/SportTeams";
export default async function CricketTeamsPage({ params }: { params: Promise<{ locale: Locale }> }) { const { locale } = await params; return <SportTeams locale={locale} sport="cricket" />; }
